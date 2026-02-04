import { useState } from "react";
import { Download, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import guideImage from "@/assets/living_space.png";

const FreeGuideSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    whatsappOptIn: true,
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Guide requested:", formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setIsSubmitted(false);
      setFormData({ name: "", email: "", phone: "", whatsappOptIn: true });
    }, 2000);
  };

  return (
    <>
      <section className="section-padding bg-card">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative animate-fade-in order-2 lg:order-1">
              <div className="relative w-full max-w-md mx-auto">
                <img
                  src={guideImage}
                  alt="Modern Living Space Interior"
                  className="w-full h-auto rounded-xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-accent rounded-full flex items-center justify-center shadow-lg border-4 border-card animate-pulse">
                  <span className="text-accent-foreground font-bold text-sm text-center leading-tight">
                    FREE<br />Download<br />Guide
                  </span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6 order-1 lg:order-2">
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
                Free Home Interior Guide
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Get our comprehensive guide packed with interior design tips, budget planning advice, and inspiration for every room in your home. Perfect for anyone planning their dream home in <span className="text-primary font-bold">Hyderabad</span>.
              </p>
              <ul className="space-y-3">
                {[
                  "Room-by-room design inspiration",
                  "Budget planning templates",
                  "Material selection guide",
                  "Common mistakes to avoid",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-foreground">
                    <div className="w-6 h-6 rounded-full bg-trust/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-trust" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => setIsModalOpen(true)}
                className="btn-cta text-lg px-8 py-6"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Home Interior Guide
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-foreground/50 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          />
          <div className="relative bg-card rounded-2xl shadow-elevated max-w-md w-full p-6 md:p-8 animate-scale-in">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 hover:bg-muted rounded-full transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>

            {isSubmitted ? (
              <div className="text-center py-8">
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button className="btn-gold px-8 py-6 text-lg">
                    Download Now
                  </Button>
                  <Button variant="outline" className="px-8 py-6 text-lg border-accent text-accent hover:bg-accent hover:text-white" onClick={() => window.location.href = 'tel:+919052636768'}>
                    Call Experct: +91 90526 36768
                  </Button>
                </div>    <p className="text-muted-foreground">
                  Your guide is on its way to your inbox.
                </p>
              </div>
            ) : (
              <>
                <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                  Download Your Free Guide
                </h3>
                <p className="text-muted-foreground mb-6">
                  Enter your details and we'll send you the guide instantly.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="text-sm font-medium text-foreground mb-1 block">
                      Your Name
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
                    <label htmlFor="guide-email" className="text-sm font-medium text-foreground mb-1 block">
                      Email Address
                    </label>
                    <Input
                      id="guide-email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="bg-muted"
                    />
                  </div>
                  <div>
                    <label htmlFor="guide-phone" className="text-sm font-medium text-foreground mb-1 block">
                      Phone Number
                    </label>
                    <Input
                      id="guide-phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="bg-muted"
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="whatsapp"
                      checked={formData.whatsappOptIn}
                      onCheckedChange={(checked) =>
                        setFormData({ ...formData, whatsappOptIn: checked as boolean })
                      }
                    />
                    <label htmlFor="whatsapp" className="text-sm text-muted-foreground">
                      Send me updates on WhatsApp
                    </label>
                  </div>
                  <Button type="submit" className="btn-cta w-full">
                    Download Guide
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default FreeGuideSection;
