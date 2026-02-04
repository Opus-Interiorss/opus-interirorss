import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "sonner";
import { Loader2, Plus, Trash2, LogOut, Upload, Image as ImageIcon, MapPin as MapPinIcon } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import LeadsManager from "@/components/admin/LeadsManager";

interface Project {
    id: number;
    title: string;
    description: string;
    status: "Ongoing" | "Completed";
    location: string;
    thumbnail_url: string;
}

interface ProjectMedia {
    id: number;
    media_type: "image" | "video";
    media_url: string;
    caption: string;
}

const Admin = () => {
    const [session, setSession] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [authLoading, setAuthLoading] = useState(false);

    // Projects State
    const [projects, setProjects] = useState<Project[]>([]);
    const [projectsLoading, setProjectsLoading] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    // Leads State
    const [activeTab, setActiveTab] = useState<"projects" | "leads">("projects");

    // Form State
    const [currentProject, setCurrentProject] = useState<Partial<Project>>({
        status: "Ongoing"
    });
    const [isEditing, setIsEditing] = useState(false);
    const [formLoading, setFormLoading] = useState(false);

    // Media State
    const [projectMedia, setProjectMedia] = useState<ProjectMedia[]>([]);
    const [mediaLoading, setMediaLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [viewingMediaProject, setViewingMediaProject] = useState<Project | null>(null);

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setLoading(false);
            if (session) fetchProjects();
        });

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            if (session) fetchProjects();
            else setProjects([]);
        });

        return () => subscription.unsubscribe();
    }, []);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setAuthLoading(true);
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            toast.error(error.message);
        } else {
            toast.success("Logged in successfully");
        }
        setAuthLoading(false);
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        toast.success("Logged out");
    };

    const fetchProjects = async () => {
        setProjectsLoading(true);
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        const { data, error } = await supabase
            .from("projects")
            .select("*")
            .eq("client_id", user.id)
            .order("created_at", { ascending: false });

        if (error) {
            toast.error("Error fetching projects: " + error.message);
        } else {
            setProjects(data || []);
        }
        setProjectsLoading(false);
    };

    const fetchProjectMedia = async (projectId: number) => {
        setMediaLoading(true);
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        const { data, error } = await supabase
            .from("project_media")
            .select("*")
            .eq("client_id", user.id)
            .eq("project_id", projectId)
            .order("created_at", { ascending: false });

        if (error) {
            toast.error("Error fetching media: " + error.message);
        } else {
            setProjectMedia(data || []);
        }
        setMediaLoading(false);
    };

    const handleDeleteProject = async (id: number) => {
        if (!confirm("Are you sure you want to delete this project?")) return;

        const { error } = await supabase
            .from("projects")
            .delete()
            .eq("id", id);

        if (error) {
            toast.error("Error deleting project: " + error.message);
        } else {
            toast.success("Project deleted");
            fetchProjects();
        }
    };

    const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);

    const handleSaveProject = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormLoading(true);

        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            toast.error("User not authenticated");
            setFormLoading(false);
            return;
        }

        let finalThumbnailUrl = currentProject.thumbnail_url || "";

        // Handle Thumbnail Upload
        if (thumbnailFile) {
            const formData = new FormData();
            formData.append("file", thumbnailFile);
            formData.append("upload_preset", import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET);

            try {
                const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
                const uploadURL = `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`;

                console.log("Uploading to:", uploadURL); // DEBUG

                const response = await fetch(uploadURL, { method: "POST", body: formData });
                const data = await response.json();

                if (data.secure_url) {
                    finalThumbnailUrl = data.secure_url;
                } else {
                    console.error("Cloudinary Error Details:", data); // DEBUG: Show exact error
                    toast.error(`Upload Failed: ${data.error?.message || "Unknown error"}`);
                    setFormLoading(false);
                    return;
                }
            } catch (error) {
                console.error("Thumbnail upload network error:", error);
                toast.error("Network error during upload");
                setFormLoading(false);
                return;
            }
        }

        const projectData = {
            ...currentProject,
            thumbnail_url: finalThumbnailUrl,
            client_id: user.id
        };

        let error;
        if (isEditing && currentProject.id) {
            const { error: updateError } = await supabase
                .from("projects")
                .update(projectData)
                .eq("id", currentProject.id);
            error = updateError;
        } else {
            const { error: insertError } = await supabase
                .from("projects")
                .insert(projectData);
            error = insertError;
        }

        if (error) {
            toast.error("Error saving project: " + error.message);
        } else {
            toast.success(isEditing ? "Project updated" : "Project created");
            setIsDialogOpen(false);
            resetForm();
            fetchProjects();
        }
        setFormLoading(false);
    };

    const resetForm = () => {
        setCurrentProject({ status: "Ongoing" });
        setThumbnailFile(null);
        setIsEditing(false);
    };


    const openNewProjectDialog = () => {
        resetForm();
        setIsDialogOpen(true);
    };

    const openEditProjectDialog = (project: Project) => {
        setCurrentProject(project);
        setIsEditing(true);
        setIsDialogOpen(true);
    };

    const openMediaManager = (project: Project) => {
        setViewingMediaProject(project);
        fetchProjectMedia(project.id);
    };

    // Cloudinary Upload Logic
    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0 || !viewingMediaProject) return;

        setUploading(true);
        const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
        const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const formData = new FormData();
            formData.append("file", file);
            formData.append("upload_preset", uploadPreset);

            try {
                const response = await fetch(
                    `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`,
                    {
                        method: "POST",
                        body: formData,
                    }
                );
                const data = await response.json();

                if (data.secure_url) {
                    // Determine media type
                    const mediaType = data.resource_type === "video" ? "video" : "image";

                    // Save to Supabase
                    const { data: { user } } = await supabase.auth.getUser();
                    if (user) {
                        await supabase.from("project_media").insert({
                            client_id: user.id,
                            project_id: viewingMediaProject.id,
                            media_type: mediaType,
                            media_url: data.secure_url,
                            caption: file.name
                        });
                    }
                } else {
                    console.error("Upload failed", data);
                    toast.error(`Failed to upload ${file.name}`);
                }
            } catch (error) {
                console.error("Error uploading file:", error);
                toast.error("Error uploading file");
            }
        }

        setUploading(false);
        toast.success("Uploads processed");
        fetchProjectMedia(viewingMediaProject.id);
    };

    const handleDeleteMedia = async (mediaId: number) => {
        if (!confirm("Delete this media?")) return;
        const { error } = await supabase.from("project_media").delete().eq("id", mediaId);
        if (error) toast.error("Failed to delete media");
        else {
            toast.success("Media deleted");
            if (viewingMediaProject) fetchProjectMedia(viewingMediaProject.id);
        }
    };


    if (loading) {
        return <div className="flex justify-center items-center h-screen"><Loader2 className="animate-spin" /></div>;
    }

    if (!session) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gray-50">
                <Card className="w-full max-w-md mx-4">
                    <CardHeader>
                        <CardTitle className="text-2xl text-center">Admin Login</CardTitle>
                        <CardDescription className="text-center">Enter your credentials to access the dashboard</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="admin@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                            <Button type="submit" className="w-full" disabled={authLoading}>
                                {authLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : "Login"}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        );
    }

    if (viewingMediaProject) {
        return (
            <div className="container mx-auto p-6 space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="outline" onClick={() => setViewingMediaProject(null)}>Back to Projects</Button>
                        <h2 className="text-2xl font-bold">Media: {viewingMediaProject.title}</h2>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Upload Media</CardTitle>
                        <CardDescription>Upload images or videos to this project via Cloudinary</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-4">
                            <Input
                                type="file"
                                multiple
                                accept="image/*,video/*"
                                onChange={handleFileUpload}
                                disabled={uploading}
                            />
                            {uploading && <Loader2 className="animate-spin" />}
                        </div>
                    </CardContent>
                </Card>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {mediaLoading ? (
                        <div className="col-span-full text-center py-8">Loading media...</div>
                    ) : projectMedia.length === 0 ? (
                        <div className="col-span-full text-center py-8 text-muted-foreground">No media found. Upload some!</div>
                    ) : (
                        projectMedia.map((media) => (
                            <Card key={media.id} className="overflow-hidden group relative">
                                <div className="aspect-square relative bg-gray-100">
                                    {media.media_type === 'video' ? (
                                        <video src={media.media_url} className="w-full h-full object-cover" controls />
                                    ) : (
                                        <img src={media.media_url} alt={media.caption || 'Project Media'} className="w-full h-full object-cover" />
                                    )}
                                    <Button
                                        variant="destructive"
                                        size="icon"
                                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                                        onClick={() => handleDeleteMedia(media.id)}
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </div>
                                <div className="p-2 text-xs truncate text-center text-gray-500">
                                    {media.caption || 'No caption'}
                                </div>
                            </Card>
                        ))
                    )}
                </div>
            </div>
        )
    }

    return (
        <div className="container mx-auto p-6 space-y-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                <div className="flex gap-4">
                    <Button variant="outline" onClick={handleLogout}>
                        <LogOut className="w-4 h-4 mr-2" />
                        Logout
                    </Button>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex space-x-1 border-b">
                <button
                    onClick={() => setActiveTab("projects")}
                    className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === "projects"
                            ? "border-primary text-primary"
                            : "border-transparent text-muted-foreground hover:text-foreground"
                        }`}
                >
                    Projects
                </button>
                <button
                    onClick={() => setActiveTab("leads")}
                    className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === "leads"
                            ? "border-primary text-primary"
                            : "border-transparent text-muted-foreground hover:text-foreground"
                        }`}
                >
                    Leads
                </button>
            </div>

            {activeTab === "projects" ? (
                <>
                    <div className="flex justify-end">
                        <Button onClick={openNewProjectDialog}>
                            <Plus className="w-4 h-4 mr-2" />
                            Add Project
                        </Button>
                    </div>

                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                        <DialogContent className="max-w-2xl">
                            <DialogHeader>
                                <DialogTitle>{isEditing ? "Edit Project" : "Create New Project"}</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleSaveProject} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="title">Title</Label>
                                        <Input
                                            id="title"
                                            value={currentProject.title || ""}
                                            onChange={(e) => setCurrentProject({ ...currentProject, title: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="status">Status</Label>
                                        <select
                                            id="status"
                                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                            value={currentProject.status || "Ongoing"}
                                            onChange={(e: any) => setCurrentProject({ ...currentProject, status: e.target.value })}
                                        >
                                            <option value="Ongoing">Ongoing</option>
                                            <option value="Completed">Completed</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="location">Location</Label>
                                    <Input
                                        id="location"
                                        value={currentProject.location || ""}
                                        onChange={(e) => setCurrentProject({ ...currentProject, location: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="description">Description</Label>
                                    <Textarea
                                        id="description"
                                        value={currentProject.description || ""}
                                        onChange={(e) => setCurrentProject({ ...currentProject, description: e.target.value })}
                                        rows={4}
                                    />
                                </div>

                                <div className="space-y-4 border p-4 rounded-md">
                                    <h3 className="font-semibold text-sm">Project Cover Image</h3>

                                    <div className="space-y-2">
                                        <Label htmlFor="thumbnail_file">Option 1: Upload Image</Label>
                                        <Input
                                            id="thumbnail_file"
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => setThumbnailFile(e.target.files ? e.target.files[0] : null)}
                                        />
                                    </div>

                                    <div className="text-center text-sm text-gray-400">- OR -</div>

                                    <div className="space-y-2">
                                        <Label htmlFor="thumbnail_url">Option 2: Paste Image URL</Label>
                                        <Input
                                            id="thumbnail_url"
                                            placeholder="https://..."
                                            value={currentProject.thumbnail_url || ""}
                                            onChange={(e) => setCurrentProject({ ...currentProject, thumbnail_url: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end gap-2 pt-4">
                                    <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                                    <Button type="submit" disabled={formLoading}>
                                        {formLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                                        Save Project
                                    </Button>
                                </div>
                            </form>
                        </DialogContent>
                    </Dialog>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projectsLoading ? (
                            <div className="col-span-full flex justify-center py-12">
                                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                            </div>
                        ) : projects.length === 0 ? (
                            <div className="col-span-full text-center py-12 bg-gray-50 rounded-lg border border-dashed text-gray-500">
                                No projects found. Create your first one!
                            </div>
                        ) : (
                            projects.map((project) => (
                                <Card key={project.id} className="hover:shadow-lg transition-shadow">
                                    <div className="relative h-48 bg-gray-200">
                                        {project.thumbnail_url ? (
                                            <img src={project.thumbnail_url} alt={project.title} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="flex items-center justify-center h-full text-gray-400">
                                                <ImageIcon className="w-12 h-12" />
                                            </div>
                                        )}
                                        <Badge className="absolute top-2 right-2" variant={project.status === "Completed" ? "default" : "secondary"}>
                                            {project.status}
                                        </Badge>
                                    </div>
                                    <CardHeader>
                                        <CardTitle className="truncate">{project.title}</CardTitle>
                                        <CardDescription className="line-clamp-2">{project.description}</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="flex items-center text-sm text-gray-500">
                                            <MapPinIcon className="w-4 h-4 mr-1" />
                                            {project.location || "No location"}
                                        </div>
                                        <div className="flex gap-2">
                                            <Button size="sm" variant="outline" className="flex-1" onClick={() => openEditProjectDialog(project)}>
                                                Edit Details
                                            </Button>
                                            <Button size="sm" className="flex-1" onClick={() => openMediaManager(project)}>
                                                <ImageIcon className="w-4 h-4 mr-2" />
                                                Gallery
                                            </Button>
                                            <Button size="sm" variant="destructive" onClick={() => handleDeleteProject(project.id)}>
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))
                        )}
                    </div>
                </>
            ) : (
                <LeadsManager />
            )}
        </div>
    );
};

export default Admin;
