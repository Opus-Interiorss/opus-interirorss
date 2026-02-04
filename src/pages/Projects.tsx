import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { MapPin, Eye, User, X, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import projectsData from "@/data/projects.json";
import { supabase } from "@/integrations/supabase/client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

interface Project {
  id: number | string;
  title: string;
  description: string;
  status: string;
  location: string;
  thumbnail_url: string;
  images: string[]; // We will construct this from project_media
  owner?: string; // Optional for compatibility
  coverImage?: string; // For compatibility
}

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    whatsappUpdates: true,
  });

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      const clientId = import.meta.env.VITE_CLIENT_ID;

      // Start with static data mapped to our interface
      const staticProjects: Project[] = projectsData.map(p => ({
        ...p,
        id: `static-${p.id}`, // Ensure unique IDs to avoid collision with DB IDs
        description: "", // Static JSON might not have description
        status: "Completed", // Assume static are completed
        thumbnail_url: p.coverImage,
        images: p.images || [p.coverImage]
      }));

      if (!clientId) {
        setProjects(staticProjects);
        setLoading(false);
        return;
      }

      // 1. Fetch Projects
      const { data: projectsDataSupabase, error: projectsError } = await supabase
        .from("projects")
        .select("*")
        .eq("client_id", clientId)
        .order("created_at", { ascending: false });

      if (projectsError) {
        console.error("Error fetching projects:", projectsError);
        toast.error("Failed to load new projects");
        setProjects(staticProjects);
        setLoading(false);
        return;
      }

      if (!projectsDataSupabase || projectsDataSupabase.length === 0) {
        setProjects(staticProjects);
        setLoading(false);
        return;
      }

      // 2. Fetch Media for these projects
      const projectIds = projectsDataSupabase.map(p => p.id);
      const { data: mediaData, error: mediaError } = await supabase
        .from("project_media")
        .select("project_id, media_url")
        .eq("client_id", clientId)
        .in("project_id", projectIds);

      if (mediaError) {
        console.error("Error fetching media:", mediaError);
      }

      // 3. Combine Data
      const fetchedProjects = projectsDataSupabase.map(project => {
        const projectImages = mediaData
          ? mediaData
            .filter(m => m.project_id === project.id)
            .map(m => m.media_url)
          : [];

        // Add thumbnail to images list if distinct, or just use it as cover
        let allImages = [...projectImages];
        if (project.thumbnail_url && !allImages.includes(project.thumbnail_url)) {
          allImages.unshift(project.thumbnail_url);
        }

        return {
          ...project,
          images: allImages.length > 0 ? allImages : [project.thumbnail_url || "/placeholder.svg"],
          coverImage: project.thumbnail_url || "/placeholder.svg"
        };
      });

      // Show Newest (Supabase) first, then Static
      setProjects([...fetchedProjects, ...staticProjects]);
      setLoading(false);
    };

    fetchProjects();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    console.log("Form Submitted:", { project: "General Inquiry", ...formData });

    toast.success("Details submitted successfully! We will contact you shortly.");

    // Reset form
    setFormData({
      name: "",
      mobile: "",
      email: "",
      whatsappUpdates: true,
    });
  };

  const openProjectGallery = (project: Project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    setLightboxOpen(true);
  };

  const navigateLightbox = (direction: "prev" | "next") => {
    if (!selectedProject) return;

    if (direction === "prev") {
      setCurrentImageIndex((prev) => (prev === 0 ? selectedProject.images.length - 1 : prev - 1));
    } else {
      setCurrentImageIndex((prev) => (prev === selectedProject.images.length - 1 ? 0 : prev + 1));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="section-padding bg-muted">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Our <span className="text-gradient">Projects</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Explore our portfolio of premium homes across <span className="text-primary font-bold">Hyderabad</span>.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="section-padding bg-background">
          <div className="container-custom">

            {loading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
              </div>
            ) : projects.length === 0 ? (
              <div className="text-center py-20 bg-muted/30 rounded-lg">
                <h3 className="text-xl font-semibold mb-2">Coming Soon</h3>
                <p className="text-muted-foreground">Our latest projects are currently being updated.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    onClick={() => openProjectGallery(project)}
                    className="group relative rounded-xl overflow-hidden shadow-card border border-border/50 bg-card transition-all hover:shadow-lg cursor-pointer"
                  >
                    {/* Image */}
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <img
                        src={project.thumbnail_url
                          ? project.thumbnail_url.replace(/(\.[\w\d_-]+)$/i, '_thumb$1')
                          : "/placeholder.svg"}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/placeholder.svg";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className="font-display text-xl font-bold text-foreground mb-2 line-clamp-1">
                        {project.title}
                      </h3>

                      <div className="space-y-2">
                        {/* We use location generally, owner is optional */}
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span className="font-medium text-foreground">Location:</span> {project.location || "Hyderabad"}
                        </div>
                      </div>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-white font-display text-lg font-semibold border-b-2 border-primary pb-1">
                        View Full Project
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* View More Projects Button (Triggers Popup) */}
            <div className="mt-12 text-center">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="btn-gold text-lg px-10 py-6 h-auto shadow-lg hover:shadow-xl transition-all">
                    View More Projects
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Unlock Our Complete Portfolio</DialogTitle>
                    <DialogDescription>
                      Share your details to receive our exclusive project catalog and updates.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="mobile">Mobile Number</Label>
                      <Input
                        id="mobile"
                        name="mobile"
                        type="tel"
                        placeholder="Enter your mobile number"
                        value={formData.mobile}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="flex items-center space-x-2 mt-2">
                      <Checkbox
                        id="whatsapp"
                        checked={formData.whatsappUpdates}
                        onCheckedChange={(checked) =>
                          setFormData(prev => ({ ...prev, whatsappUpdates: checked as boolean }))
                        }
                      />
                      <Label htmlFor="whatsapp" className="text-sm font-normal cursor-pointer">
                        Receive updates on WhatsApp
                      </Label>
                    </div>
                    <Button type="submit" className="mt-2 text-white bg-[#D4AF37] hover:bg-[#C5A028] w-full">
                      Submit & View Projects
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-black/90">
          <div className="container-custom text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Start Your Dream Project?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Contact us today for a free consultation and quote.
            </p>
            <Link to="/contact">
              <Button className="bg-[#D4AF37] hover:bg-[#C5A028] text-white text-lg px-8 py-6 h-auto">
                Start Your Project
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />

      {/* Lightbox for Project Images */}
      {lightboxOpen && selectedProject && (
        <div className="fixed inset-0 z-50 bg-foreground/95 flex items-center justify-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxOpen(false);
            }}
            className="absolute top-4 right-4 p-2 text-primary-foreground hover:text-accent transition-colors"
            aria-label="Close"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateLightbox("prev");
            }}
            className="absolute left-4 p-2 text-primary-foreground hover:text-accent transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateLightbox("next");
            }}
            className="absolute right-4 p-2 text-primary-foreground hover:text-accent transition-colors"
            aria-label="Next"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          <div className="max-w-5xl max-h-[80vh] px-12" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedProject.images[currentImageIndex]}
              alt={`${selectedProject.title} - Image ${currentImageIndex + 1} `}
              loading="lazy"
              decoding="async"
              className="max-h-[80vh] w-auto mx-auto rounded-lg select-none"
            />
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center text-primary-foreground">
            <p className="font-display text-lg font-semibold">{selectedProject.title}</p>
            <p className="text-sm opacity-80">{currentImageIndex + 1} / {selectedProject.images.length}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
