import { Users, FileCheck, Send, Wrench, Truck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    icon: Users,
    title: "Meet a designer",
    description: "Connect with our expert designers to discuss your vision and requirements.",
  },
  {
    icon: FileCheck,
    title: "(5% payment) Book OPUS INTERIORSS",
    description: "Finalize your design proposal and book your order with a small advance.",
  },
  {
    icon: Send,
    title: "(60% payment) Execution begins",
    description: "We start manufacturing your premium modular products at our factory.",
  },
  {
    icon: Wrench,
    title: "(100% payment) Final installations",
    description: "Delivery and professional installation of all furniture and decor.",
  },
  {
    icon: Truck,
    title: "Move in and enjoy!",
    description: "Your dream home is ready for you to make memories.",
  },
];

const HowItWorks = () => {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            How it works
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative items-start">
          {/* Dotted Line connector (Desktop) */}
          <div className="hidden lg:block absolute top-[2.5rem] left-0 w-full px-20">
            <div className="w-full border-t-2 border-dashed border-accent/30 h-1"></div>
          </div>

          {steps.map((step, index) => (
            <div
              key={step.title}
              className="relative animate-fade-in z-10"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex flex-col items-center text-center group">
                {/* Icon Circle */}
                <div className="relative mb-6 transition-transform duration-300 group-hover:-translate-y-2">
                  <div className="w-20 h-20 rounded-full bg-background border-2 border-dashed border-accent flex items-center justify-center shadow-lg group-hover:shadow-accent/20 group-hover:border-solid">
                    <step.icon className="w-8 h-8 text-accent" />
                  </div>
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                    Step {index + 1}
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-display text-lg font-bold text-foreground mb-3 px-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed px-2">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <Button className="btn-cta text-lg px-10 py-6 rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all">
            BOOK A CONSULTATION
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
