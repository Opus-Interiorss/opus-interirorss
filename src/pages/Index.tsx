import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import CredibilityMetrics from "@/components/CredibilityMetrics";
import InteriorSolutions from "@/components/InteriorSolutions";
import CostCalculator from "@/components/CostCalculator";
import HowItWorks from "@/components/HowItWorks";
import FreeGuideSection from "@/components/FreeGuideSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import LocationSection from "@/components/LocationSection";
import WhatWeOffer from "@/components/WhatWeOffer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <WhyChooseUs />
        <CredibilityMetrics />
        <InteriorSolutions />
        <WhatWeOffer />
        <CostCalculator />
        <HowItWorks />
        <FreeGuideSection />
        <TestimonialsSection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
