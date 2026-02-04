import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, Trash2, Mail, Phone, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

interface Lead {
    id: number;
    created_at: string;
    name: string;
    email: string;
    phone: string;
    property_type: string;
    message: string;
    status: string;
    source: string;
}

const LeadsManager = () => {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchLeads();
    }, []);

    const fetchLeads = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from("leads")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            toast.error("Error fetching leads: " + error.message);
        } else {
            setLeads(data || []);
        }
        setLoading(false);
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this lead?")) return;

        const { error } = await supabase.from("leads").delete().eq("id", id);
        if (error) {
            toast.error("Error deleting lead");
        } else {
            toast.success("Lead deleted");
            setLeads(leads.filter(lead => lead.id !== id));
        }
    };

    const handleStatusUpdate = async (id: number, newStatus: string) => {
        const { error } = await supabase.from("leads").update({ status: newStatus }).eq("id", id);
        if (error) {
            toast.error("Failed to update status");
        } else {
            toast.success("Status updated");
            setLeads(leads.map(l => l.id === id ? { ...l, status: newStatus } : l));
        }
    }

    if (loading) return <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Leads ({leads.length})</h2>
                <Button variant="outline" onClick={fetchLeads} size="sm">Refresh</Button>
            </div>

            <div className="border rounded-md">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Contact</TableHead>
                            <TableHead>Details</TableHead>
                            <TableHead>Message</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {leads.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                                    No leads found yet.
                                </TableCell>
                            </TableRow>
                        ) : (
                            leads.map((lead) => (
                                <TableRow key={lead.id}>
                                    <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                                        {format(new Date(lead.created_at), "MMM d, yyyy")} <br />
                                        {format(new Date(lead.created_at), "h:mm a")}
                                    </TableCell>
                                    <TableCell className="font-medium">
                                        {lead.name}
                                        <div className="text-xs text-muted-foreground">{lead.source}</div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-col gap-1 text-sm">
                                            <a href={`mailto:${lead.email}`} className="flex items-center gap-1 hover:text-primary">
                                                <Mail className="w-3 h-3" /> {lead.email}
                                            </a>
                                            {lead.phone && (
                                                <a href={`tel:${lead.phone}`} className="flex items-center gap-1 hover:text-primary">
                                                    <Phone className="w-3 h-3" /> {lead.phone}
                                                </a>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        {lead.property_type && <Badge variant="outline">{lead.property_type}</Badge>}
                                    </TableCell>
                                    <TableCell className="max-w-xs truncate" title={lead.message}>
                                        {lead.message}
                                    </TableCell>
                                    <TableCell>
                                        <select
                                            className="text-xs border rounded p-1 bg-transparent"
                                            value={lead.status}
                                            onChange={(e) => handleStatusUpdate(lead.id, e.target.value)}
                                        >
                                            <option value="NEW">New</option>
                                            <option value="CONTACTED">Contacted</option>
                                            <option value="CONVERTED">Converted</option>
                                            <option value="LOST">Lost</option>
                                        </select>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" onClick={() => handleDelete(lead.id)} className="text-destructive hover:bg-destructive/10">
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
};

export default LeadsManager;
