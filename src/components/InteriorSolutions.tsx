import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

import bhk2Image from "@/assets/2bhk-interior.jpg";
import bhk3Image from "@/assets/3bhk-interior.jpg";
import villaImage from "@/assets/villa-interior.jpg";
import pergolaImage from "@/assets/pergola-design.jpg";
import homeTheatreImage from "@/assets/home-theatre.jpg";
import smartHomeImage from "@/assets/smart-home-curtains.jpg";

const solutions = [
  {
    type: "2 BHK",
    price: "Starting at ₹8L*",
    image: bhk2Image,
    description: "Complete home interiors for compact living",
  },
  {
    type: "3 BHK",
    price: "Starting at ₹14L*",
    image: bhk3Image,
    description: "Spacious designs for growing families",
  },
  {
    type: "Villa",
    price: "Starting at ₹30L*",
    image: villaImage,
    description: "Premium interiors for luxury homes",
  },
  {
    type: "Pergola",
    price: "Starting at ₹6L*",
    image: pergolaImage,
    description: "Stylish outdoor living spaces",
  },
  {
    type: "Home Theatre",
    price: "Starting at ₹5.5L*",
    image: homeTheatreImage,
    description: "Cinematic experience at home",
  },
  {
    type: "Smart Home & Motorized Curtains",
    price: "Starting at ₹2L*",
    image: smartHomeImage,
    description: "Automated comfort and control",
  },
];

const ContactForm = ({ onClose }: { onClose?: () => void }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted");
    if (onClose) onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 py-4">
      <div className="space-y-2">
        <Input placeholder="Name" className="h-12" required />
      </div>
      <div className="space-y-2">
        <div className="flex gap-2">
          <div className="w-16 h-12 flex items-center justify-center border rounded-lg bg-muted text-sm font-medium">
            🇮🇳 +91
          </div>
          <Input type="tel" placeholder="Phone number" className="h-12 flex-1" required />
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="whatsapp" />
        <Label htmlFor="whatsapp" className="text-sm font-normal text-muted-foreground">
          Send me updates on WhatsApp
        </Label>
      </div>
      <Button type="submit" className="w-full h-12 bg-[#EF4444] hover:bg-[#DC2626] text-white font-bold text-lg rounded-full">
        NEXT
      </Button>
      <div className="text-center text-xs text-muted-foreground pt-2">
        By submitting this form, you agree to the <a href="#" className="text-[#EF4444]">privacy policy</a> & <a href="#" className="text-[#EF4444]">terms and conditions</a>
      </div>
    </form>
  );
};

const InteriorSolutions = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkScroll, 300);
    }
  };

  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Interior solutions for every home <br className="hidden md:block" />
            <span className="text-gradient">and every budget</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose interior solutions based on your home type, room, and budget with clear starting prices.
          </p>
        </div>

        {/* Carousel / Marquee */}
        <div className="relative">
          {/* Marquee Container */}
          <div className="marquee-container w-full">
            <div className="marquee-content py-4">
              {[...solutions, ...solutions].map((solution, index) => (
                <div
                  key={`${solution.type}-${index}`}
                  className="flex-shrink-0 w-80 md:w-96"
                >
                  <Dialog>
                    <DialogTrigger asChild>
                      <div className="card-elevated overflow-hidden group h-[28rem] relative cursor-pointer mx-2">
                        {/* Image */}
                        <img
                          src={solution.image}
                          alt={`${solution.type} interior design`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                        {/* Price Tag (Top Left) */}
                        <div className="absolute top-4 left-4 right-4">
                          <span className="inline-block bg-[#4A3B5C] text-white text-sm font-semibold px-4 py-1.5 rounded-full shadow-md">
                            {solution.price}
                          </span>
                        </div>

                        {/* Content (Bottom) */}
                        <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-2">
                          <h3 className="text-white font-display text-2xl font-bold mb-1">
                            {solution.type}
                          </h3>
                          <Button size="sm" className="bg-[#EF4444] hover:bg-[#DC2626] text-white text-xs px-3 h-8 rounded-full">
                            Get Free Quote
                          </Button>
                        </div>
                      </div>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px] flex flex-col gap-6 p-8">
                      <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-center">
                          Designs for Every Budget
                        </DialogTitle>
                      </DialogHeader>
                      <ContactForm />
                    </DialogContent>
                  </Dialog>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteriorSolutions;
