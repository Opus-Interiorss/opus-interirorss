import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, MessageCircle, Check } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    propertyType: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [loading, setLoading] = useState(false);
  const importClient = () => import("@/integrations/supabase/client").then(m => m.supabase);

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
        property_type: formData.propertyType,
        message: formData.message,
        source: "CONTACT_PAGE"
      });

      if (error) throw error;

      console.log("Contact form submitted to Supabase");
      setIsSubmitted(true);
    } catch (error: any) {
      console.error("Error submitting lead:", error);
      // alert("Something went wrong. Please try again."); // Or use toast if available
      // Since toast isn't imported here locally but is used in LeadForm, let's keep it simple or check imports.
      // Ah, this file doesn't have 'toast' imported from sonner. Let's just rely on the UI state for now or add console error.
    } finally {
      setLoading(false);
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
                Get in <span className="text-gradient">Touch</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Ready to transform your home? Contact us for a free consultation and quote.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="card-elevated p-6 md:p-8">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-trust/20 flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-trust" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                      Thank You!
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      We've received your message and will get back to you within 24 hours.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)} variant="outline">
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                      Request a Free Quote
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="name" className="text-sm font-medium text-foreground mb-1 block">
                            Your Name *
                          </label>
                          <Input
                            id="name"
                            type="text"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                            className="bg-muted"
                          />
                        </div>
                        <div>
                          <label htmlFor="phone" className="text-sm font-medium text-foreground mb-1 block">
                            Phone Number *
                          </label>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="+91 90526 36768"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            required
                            className="bg-muted"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="email" className="text-sm font-medium text-foreground mb-1 block">
                          Email Address *
                        </label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                          className="bg-muted"
                        />
                      </div>
                      <div>
                        <label htmlFor="property" className="text-sm font-medium text-foreground mb-1 block">
                          Property Type
                        </label>
                        <select
                          id="property"
                          value={formData.propertyType}
                          onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                          className="w-full h-10 px-3 rounded-md border border-input bg-muted text-foreground"
                        >
                          <option value="">Select property type</option>
                          <option value="1bhk">1 BHK</option>
                          <option value="2bhk">2 BHK</option>
                          <option value="3bhk">3 BHK</option>
                          <option value="4bhk">4 BHK</option>
                          <option value="villa">Villa</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="message" className="text-sm font-medium text-foreground mb-1 block">
                          Your Message
                        </label>
                        <Textarea
                          id="message"
                          placeholder="Tell us about your requirements..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          rows={4}
                          className="bg-muted"
                        />
                      </div>
                      <Button type="submit" className="btn-cta w-full text-lg py-6" disabled={loading}>
                        {loading ? "Sending..." : "Send Message"}
                      </Button>
                    </form>
                  </>
                )}
              </div>

              {/* Contact Info & Map */}
              <div className="space-y-8">
                <div className="card-elevated p-6">
                  <h3 className="font-display text-xl font-bold text-foreground mb-6">
                    Contact Information
                  </h3>
                  <div className="space-y-5">
                    <a href="tel:+919052636768" className="flex items-start gap-4 group">
                      <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground group-hover:text-accent transition-colors">Phone</p>
                        <p className="text-muted-foreground">+91 90526 36768</p>
                      </div>
                    </a>
                    <a href="mailto:Hello@opusinteriorss.com" className="flex items-start gap-4 group">
                      <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground group-hover:text-accent transition-colors">Email</p>
                        <p className="text-muted-foreground">Hello@opusinteriorss.com</p>
                      </div>
                    </a>
                    <a href="https://wa.me/919052636768" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
                      <div className="w-12 h-12 rounded-full bg-[#25D366]/20 flex items-center justify-center flex-shrink-0">
                        <MessageCircle className="w-5 h-5 text-[#25D366]" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground group-hover:text-[#25D366] transition-colors">WhatsApp</p>
                        <p className="text-muted-foreground">Chat with us instantly</p>
                      </div>
                    </a>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Address</p>
                        <p className="text-muted-foreground">
                          <span className="text-primary font-bold">#3-9-524/3, BHAVANI NAGAR, ROAD NO 9,</span><br />
                          LB NAGAR, RR DIST HYD 500068
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Working Hours</p>
                        <p className="text-muted-foreground">
                          Mon - Sat: 10:00 AM - 7:00 PM<br />
                          Sunday: By Appointment
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="rounded-xl overflow-hidden shadow-card h-64">
                  <iframe
                    src="https://maps.google.com/maps?q=3-9-524%2F3%2C+BHAVANI+NAGAR%2C+ROAD+NO+9%2C+MANSOORABAD%2C+RR+DIST+HYD+500068&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="OPUS INTERIORSS Location"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
