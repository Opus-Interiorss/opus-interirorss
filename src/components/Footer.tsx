import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-display text-2xl font-bold">
              OPUS <span className="text-accent">INTERIORSS</span>
            </h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Home interiors in <span className="text-white font-bold">Hyderabad</span>, made easy. From design to delivery, we manage everything with transparent pricing and guaranteed timelines.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="https://www.instagram.com/opus_interiorss/?e=b84d975b-4b1e-4519-a394-a7e504a7dce2&g=5" className="hover:text-accent transition-colors" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/about" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">About Us</Link>
              <Link to="/services" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">Our Services</Link>
              <Link to="/projects" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">Projects</Link>
              <Link to="/estimate" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">Get Estimate</Link>
              <Link to="/contact" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">Contact Us</Link>
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Services</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/services" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">Modular Kitchen</Link>
              <Link to="/services" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">Wardrobes</Link>
              <Link to="/services" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">Living Room Interiors</Link>
              <Link to="/services" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">Bedroom Interiors</Link>
              <Link to="/services" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">False Ceiling</Link>
              <Link to="/services" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">Home Theatre</Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Contact Us</h4>
            <div className="space-y-3">
              <a href="tel:+919052636768" className="flex items-start gap-3 text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                +91 90526 36768
              </a>
              <a href="mailto:Hello@opusinteriorss.com" className="flex items-start gap-3 text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                Hello@opusinteriorss.com
              </a>
              <div className="flex items-start gap-3 text-sm text-primary-foreground/80">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>#3-9-524/3, BHAVANI NAGAR, ROAD NO 9,<br />LB NAGAR, RR DIST HYD 500068</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
            <p>© 2025 OPUS INTERIORSS. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
