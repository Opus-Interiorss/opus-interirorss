import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const services = [
  {
    name: "2D & 3D Designs",
    image: "/projects/haythnagar_bommalagudi/HAYTHNAGAR BOMMALAGUDI_image01.png",
    description: "Visualize your space before execution with detailed 2D floor plans and stunning 3D renders."
  },
  {
    name: "Modular Kitchen",
    image: "/images/modular-kitchen.png",
    description: "Sleek, functional modular kitchens with premium hardware and finishes."
  },
  {
    name: "Wardrobe Design",
    image: "/images/wardrobe-design.png",
    description: "Custom wardrobes maximizing storage with elegant sliding or swing doors."
  },
  {
    name: "Living Room Interiors",
    image: "/images/living-room.png",
    description: "Create stunning living spaces with TV units, sofas, and accent walls."
  },
  {
    name: "Bedroom Interiors",
    image: "/images/master-bedroom.png",
    description: "Cozy bedrooms with comfortable beds, storage solutions, and ambient lighting."
  },
  {
    name: "Civil Work",
    image: "/projects/haythnagar_bommalagudi/HAYTHNAGAR BOMMALAGUDI_image20.png",
    description: "Complete civil work including flooring, tiling, and structural modifications."
  },
  {
    name: "Electrical Work",
    image: "/projects/nsl_interiors/NSL INTERIORS_image12.png",
    description: "Safe, efficient electrical solutions with modern switches and lighting."
  },
  {
    name: "Painting Services",
    image: "/images/painting-service.png",
    description: "Premium wall finishes, textures, and color consultations."
  },
  {
    name: "Gypsum Ceiling",
    image: "/projects/haythnagar_bommalagudi/HAYTHNAGAR BOMMALAGUDI_image10.png",
    description: "Elegant false ceilings with cove lighting and modern designs."
  },
  {
    name: "Home Theatre",
    image: "/images/home-theater.png",
    description: "Immersive entertainment setups with acoustic treatment and seating."
  },
  {
    name: "Commercial Offices",
    image: "/images/commercial-office.png",
    description: "Professional office interiors that boost productivity and impress clients."
  },
  {
    name: "Wall Arts & Decor",
    image: "/projects/nsl_interiors/NSL INTERIORS_image10.png",
    description: "Custom wall art, murals, and decorative elements."
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="section-padding bg-muted">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Our <span className="text-gradient">Services</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Comprehensive interior solutions from design to delivery. Everything you need under one roof.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div
                  key={service.name}
                  className="card-elevated overflow-hidden group animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
                    <h3 className="absolute bottom-4 left-4 right-4 font-display text-xl font-bold text-primary-foreground">
                      {service.name}
                    </h3>
                  </div>
                  <div className="p-5">
                    <p className="text-muted-foreground text-sm mb-4">
                      {service.description}
                    </p>
                    <Link to="/contact" className="inline-flex items-center text-accent font-medium text-sm hover:underline">
                      Get Quote
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-primary">
          <div className="container-custom text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Need a Custom Solution?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
              We create bespoke interiors tailored to your unique requirements.
            </p>
            <Link to="/contact">
              <Button className="btn-gold text-lg px-8 py-6">
                Discuss Your Project
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;
