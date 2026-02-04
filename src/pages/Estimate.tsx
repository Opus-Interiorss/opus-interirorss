import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CostCalculator from "@/components/CostCalculator";
import { Check } from "lucide-react";

const Estimate = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="section-padding bg-muted">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Get Your <span className="text-gradient">Estimate</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8">
                Use our interactive calculators to get an instant estimate for your home interiors.
              </p>
              
              {/* Trust Points */}
              <div className="flex flex-wrap justify-center gap-4">
                {["Transparent Pricing", "No Hidden Costs", "Instant Quote"].map((point) => (
                  <div key={point} className="flex items-center gap-2 text-sm text-foreground">
                    <div className="w-5 h-5 rounded-full bg-trust/20 flex items-center justify-center">
                      <Check className="w-3 h-3 text-trust" />
                    </div>
                    {point}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Calculator */}
        <CostCalculator />

        {/* FAQ */}
        <section className="section-padding bg-muted">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-display text-3xl font-bold text-foreground mb-8 text-center">
                Frequently Asked Questions
              </h2>
              
              <div className="space-y-4">
                {[
                  {
                    q: "How accurate is the estimate?",
                    a: "Our calculator provides a close approximation based on standard requirements. The final quote may vary by ±10% based on detailed measurements and specific material choices.",
                  },
                  {
                    q: "What's included in the estimate?",
                    a: "The estimate includes design, materials, hardware, labor, and installation. It covers all components of the selected rooms and package tier.",
                  },
                  {
                    q: "Can I customize the packages?",
                    a: "Absolutely! Our packages serve as starting points. We'll work with you to customize every aspect to match your preferences and budget.",
                  },
                  {
                    q: "How long does the project take?",
                    a: "Most projects are completed within 45 days from design approval. We provide a detailed timeline during the consultation phase.",
                  },
                ].map((faq, index) => (
                  <div key={index} className="card-elevated p-6">
                    <h3 className="font-semibold text-foreground mb-2">{faq.q}</h3>
                    <p className="text-muted-foreground text-sm">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Estimate;
