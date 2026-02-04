import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

const LeadForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        whatsappUpdates: true,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleCheckboxChange = (checked: boolean) => {
        setFormData((prev) => ({ ...prev, whatsappUpdates: checked }));
    };

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { supabase } = await import("@/integrations/supabase/client");

            const { error } = await supabase.from("leads").insert({
                client_id: import.meta.env.VITE_CLIENT_ID,
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                message: formData.whatsappUpdates ? "Opted in for WhatsApp updates" : "",
                source: "LEAD_FORM_POPUP"
            });

            if (error) throw error;

            toast.success("Thanks! We'll contact you shortly.");
            setFormData({
                name: "",
                phone: "",
                email: "",
                whatsappUpdates: true,
            });
        } catch (error: any) {
            console.error("Error submitting lead:", error);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-2xl p-5 md:p-6 w-full max-w-md mx-auto animate-fade-in border border-border/50">
            <div className="mb-2">
                <h3 className="font-display text-xl font-bold text-gray-900">
                    Designs for Every Budget
                </h3>
                <p className="text-gray-500 text-xs mt-0.5">
                    Get started with your dream interior
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
                <div className="space-y-1.5">
                    <Label htmlFor="name" className="sr-only">Name</Label>
                    <Input
                        id="name"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="h-10 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                    />
                </div>

                <div className="space-y-1.5">
                    <Label htmlFor="phone" className="sr-only">Phone number</Label>
                    <div className="flex">
                        <div className="flex items-center justify-center px-3 border border-r-0 border-gray-200 bg-gray-50 rounded-l-md text-gray-500 font-medium h-10">
                            <span>+91</span>
                        </div>
                        <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            placeholder="Phone number"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="h-10 rounded-l-none bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                        />
                    </div>
                </div>

                <div className="space-y-1.5">
                    <Label htmlFor="email" className="sr-only">Email ID</Label>
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Email ID"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="h-10 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                    />
                </div>

                <div className="flex items-center space-x-2 py-1">
                    <Checkbox
                        id="whatsapp"
                        checked={formData.whatsappUpdates}
                        onCheckedChange={handleCheckboxChange}
                        className="data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500"
                    />
                    <Label htmlFor="whatsapp" className="text-xs text-gray-600 font-normal cursor-pointer select-none">
                        Send me updates on WhatsApp
                    </Label>
                </div>

                <Button
                    type="submit"
                    disabled={loading}
                    className="w-full h-11 text-base font-bold btn-cta text-white shadow-lg"
                >
                    {loading ? "Sending..." : "Get Free Quote"}
                </Button>

                <p className="text-[10px] text-center text-gray-400 mt-2 leading-relaxed">
                    By submitting this form, you agree to the <a href="#" className="text-primary hover:underline">privacy policy</a> & <a href="#" className="text-primary hover:underline">terms and conditions</a>
                </p>
            </form>
        </div>
    );
};

export default LeadForm;
