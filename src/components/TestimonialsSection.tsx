import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    project: "3 BHK in Gachibowli",
    rating: 5,
    text: "OPUS INTERIORSS transformed our apartment beyond expectations. The team was professional, and the 45-day timeline was met perfectly. Highly recommend!",
  },
  {
    name: "Rajesh Kumar",
    project: "4 BHK Villa in Jubilee Hills",
    rating: 5,
    text: "From concept to completion, everything was handled seamlessly. The pricing was transparent with no hidden costs. Our home looks stunning!",
  },
  {
    name: "Anitha Reddy",
    project: "2 BHK in Kondapur",
    rating: 5,
    text: "Best decision we made for our first home. The designer understood our style perfectly and created interiors that feel truly ours.",
  },
  {
    name: "Vikram Singh",
    project: "Modular Kitchen in Madhapur",
    rating: 5,
    text: "The modular kitchen they designed is both beautiful and functional. Excellent quality materials and great attention to detail.",
  },
  {
    name: "Sneha Patel",
    project: "3 BHK in Banjara Hills",
    rating: 5,
    text: "Working with OPUS INTERIORSS was a pleasure. They managed everything efficiently and the end result exceeded our expectations. Thank you!",
  },
];

const TestimonialsSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 380;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="section-padding bg-muted overflow-hidden">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Be our next happy customer
          </h2>
          <p className="text-muted-foreground text-lg">
            with satisfied budgets and beautiful homes
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="marquee-container w-full">
            <div className="marquee-content py-4 flex gap-6" style={{ animationDuration: "10s" }}>
              {[...testimonials, ...testimonials].map((testimonial, index) => (
                <div
                  key={`${testimonial.name}-${index}`}
                  className="flex-shrink-0 w-80 md:w-96 bg-background border border-border/50 p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 whitespace-normal"
                >
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-foreground/80 mb-6 italic leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground text-sm">{testimonial.name}</h4>
                      <p className="text-xs text-muted-foreground">{testimonial.project}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
