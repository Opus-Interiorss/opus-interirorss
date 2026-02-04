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
    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.654-.698c.99.511 2.016.92 2.806.92 3.181 0 5.767-2.586 5.767-5.766.001-3.182-2.585-5.767-5.767-5.767zm0 10.332c-.895 0-1.895-.453-2.617-.92l-1.636.429.444-1.593c-.569-.974-.867-1.815-.865-2.48.001-2.52 2.048-4.567 4.568-4.567 2.52 0 4.567 2.046 4.567 4.567 0 2.52-2.047 4.567-4.461 4.564zm2.59-3.414c-.143-.07-1.121-.555-1.295-.618-.173-.064-.298-.095-.424.094-.125.188-.485.617-.595.742-.11.125-.219.14-.361.07-.464-.23-1.026-.534-1.652-1.092-.486-.432-.816-.967-.912-1.132-.095-.164-.01-.253.061-.324.066-.065.143-.17.214-.253.072-.085.097-.144.145-.24.049-.095.025-.178-.011-.252-.038-.074-.325-7.83-.445-1.071-.118-.235-.241-.205-.327-.208l-.279-.004c-.097 0-.253.036-.386.182-.132.146-.505.493-.505 1.201 0 .709.516 1.393.587 1.489.073.095 2.548 3.89 5.341 5.095 1.868.806 2.25.646 2.66.607.41-.038 1.312-.536 1.498-1.054.186-.519.186-.964.13-1.055-.055-.093-.205-.152-.35-.224z" />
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
