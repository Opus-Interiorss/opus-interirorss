import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-interior.jpg";
import LeadForm from "./LeadForm";

const HeroSection = () => {
  return (
    <section className="relative flex flex-col lg:block">

      {/* Mobile: Top Section (Image + Text) | Desktop: Full Background + Text overlay */}
      <div className="relative w-full min-h-[85vh] lg:min-h-screen flex items-start pt-20 pb-12 lg:pt-32 lg:pb-0 overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />

        {/* Top Shade for Text Visibility */}
        <div className="absolute top-0 left-0 w-full h-[50vh] lg:h-[60vh] bg-gradient-to-b from-black/90 via-black/40 to-transparent pointer-events-none" />

        {/* Text Content */}
        <div className="relative z-10 container-custom px-4 w-full h-full flex items-start">
          <div className="grid grid-cols-1 w-full">
            <div className="max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight shadow-sm flex flex-col items-center lg:items-start">
                <span className="typewriter max-w-full">Home interiors in <span className="text-accent">Hyderabad</span>,</span>
                <span className="opacity-100 md:opacity-0 md:animate-fade-in fill-mode-forwards" style={{ animationDelay: "3s" }}>made easy.</span>
              </h1>
              <p className="text-base md:text-lg text-gray-100 mb-0 max-w-xl mx-auto lg:mx-0 animate-fade-in font-medium drop-shadow-md" style={{ animationDelay: "0.2s" }}>
                From design to delivery, we manage everything with transparent pricing and guaranteed timelines.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: Bottom Section (Form) | Desktop: Absolute Overlay */}
      <div className="w-full bg-background lg:bg-transparent py-12 lg:py-0 px-4 lg:px-0 lg:absolute lg:inset-y-0 lg:right-0 lg:flex lg:items-center lg:container-custom lg:justify-end z-20 pointer-events-none">
        <div className="w-full max-w-md mx-auto lg:mx-0 pointer-events-auto animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-0.5">
            <LeadForm />
          </div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;
