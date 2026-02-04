import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InteriorSolutions from "@/components/InteriorSolutions";
import CostCalculator from "@/components/CostCalculator";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";

const packages = [
  {
    name: "Essentials",
    price: "₹₹",
    description: "Quality basics for budget-conscious homeowners",
    features: [
      "Basic modular kitchen",
      "Standard wardrobes",
      "Basic false ceiling",
      "Standard hardware",
      "5 Years Warranty",
    ],
  },
  {
    name: "Premium",
    price: "₹₹₹",
    description: "Premium materials with refined finishes",
    features: [
      "Premium modular kitchen",
      "Designer wardrobes",
      "Elegant false ceiling",
      "Premium hardware (Hettich/Hafele)",
      "Luxury finishes",
      "8 Years Warranty",
    ],
    popular: true,
  },
  {
    name: "Luxe",
    price: "₹₹₹₹",
    description: "Top-tier materials and bespoke designs",
    features: [
      "Bespoke modular kitchen",
      "Walk-in wardrobes",
      "Designer false ceiling with cove lighting",
      "International hardware",
      "Italian finishes",
      "Smart home integration",
      "10+ Years Warranty",
    ],
  },
];

const InteriorSolutionsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="section-padding bg-muted">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Interior <span className="text-gradient">Solutions</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Choose from our curated packages designed for every budget and style preference.
              </p>
            </div>
          </div>
        </section>

        {/* Solutions Carousel */}
        <InteriorSolutions />

        {/* Packages */}
        <section className="section-padding bg-muted">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Choose Your Package
              </h2>
              <p className="text-muted-foreground text-lg">
                Three tiers designed to match your budget and aspirations
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {packages.map((pkg) => (
                <div
                  key={pkg.name}
                  className={`card-elevated p-6 relative flex flex-col h-full ${pkg.popular ? "ring-2 ring-accent" : ""
                    }`}
                >
                  {pkg.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-accent-foreground text-sm font-medium rounded-full">
                      Most Popular
                    </div>
                  )}
                  <div className="text-center mb-6">
                    <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                      {pkg.name}
                    </h3>
                    <div className="text-3xl font-bold text-accent mb-2">{pkg.price}</div>
                    <p className="text-sm text-muted-foreground">{pkg.description}</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm">
                        <Check className="w-5 h-5 text-trust flex-shrink-0" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/estimate" className="mt-auto">
                    <Button className={`w-full ${pkg.popular ? "btn-cta" : ""}`} variant={pkg.popular ? "default" : "outline"}>
                      Get Quote
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Calculator */}
        <CostCalculator />
      </main>
      <Footer />
    </div>
  );
};

export default InteriorSolutionsPage;
