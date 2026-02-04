import { useState } from "react";
import { X, Phone, Mail, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.48 2 2 6.48 2 12c0 2.17.7 4.19 1.94 5.86L3 22l4.23-1.04C8.79 21.6 10.35 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.48 0-2.9-.38-4.16-1.05l-.3-.16-3.09.76.84-2.99-.19-.32C4.38 15.1 4 13.6 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8zm4.27-6.24c-.23-.12-1.39-.68-1.6-.76-.22-.08-.38-.12-.53.12-.15.24-.6.76-.74.92-.14.15-.28.17-.51.05-.23-.11-.98-.36-1.87-1.15-.69-.61-1.15-1.36-1.29-1.59-.13-.23-.01-.35.1-.46.11-.1.23-.26.35-.39.11-.13.15-.22.23-.37.08-.15.04-.28-.02-.39-.06-.11-.53-1.28-.73-1.75-.19-.46-.38-.39-.52-.4-.14-.01-.29-.01-.44-.01-.15 0-.39.06-.59.28-.2.22-.76.74-.76 1.8s.78 2.08.89 2.23c.11.15 1.53 2.34 3.71 3.28 1.52.65 2.11.72 2.87.61.85-.12 1.39-.57 1.59-1.12.2-.55.2-.1.15-.19-.05-.09-.18-.14-.41-.26z"
    />
  </svg>
);

const FloatingContact = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({ phone: "", email: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    setIsFormOpen(false);
    setFormData({ phone: "", email: "" });
  };

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
    if (isFormOpen) setIsFormOpen(false);
  };

  return (
    <>
      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">

        {/* Expanded Icons */}
        {isExpanded && (
          <div className="flex flex-col gap-3 mb-2 animate-in fade-in zoom-in duration-200">
            {/* Email */}
            <button
              onClick={() => setIsFormOpen(!isFormOpen)}
              className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </button>

            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-[#E1306C] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>

            {/* Call */}
            <a
              href="tel:+919052636768"
              className="w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
              aria-label="Call us"
            >
              <Phone className="w-5 h-5" />
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919052636768"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon className="w-7 h-7" />
            </a>
          </div>
        )}

        {/* Main Toggle Button (WhatsApp Style) */}
        <button
          onClick={toggleExpand}
          className="w-16 h-16 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl hover:scale-105 transition-transform"
          aria-label="Contact Options"
        >
          {isExpanded ? <X className="w-8 h-8" /> : <WhatsAppIcon className="w-10 h-10" />}
        </button>
      </div>

      {/* Floating Contact Form */}
      {isFormOpen && (
        <div className="fixed bottom-28 right-20 z-40 w-80 card-elevated p-6 animate-scale-in origin-bottom-right">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                Get a Quick Callback
              </h3>
              <a href="mailto:Hello@opusinteriorss.com" className="text-xs text-accent hover:underline">
                or email: Hello@opusinteriorss.com
              </a>
            </div>
            <button onClick={() => setIsFormOpen(false)} className="text-muted-foreground hover:text-foreground">
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="phone" className="text-sm font-medium text-muted-foreground mb-1 block">
                Contact Number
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
            <div>
              <label htmlFor="email" className="text-sm font-medium text-muted-foreground mb-1 block">
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="bg-muted"
              />
            </div>
            <Button type="submit" className="btn-cta w-full">
              Request Callback
            </Button>
          </form>
        </div>
      )}
    </>
  );
};

export default FloatingContact;
