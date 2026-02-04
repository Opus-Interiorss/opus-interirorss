import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Wrench, Wallet, Shield, Zap, ChevronDown, ChevronUp } from "lucide-react";

const offers = [
    {
        icon: Wrench,
        title: "Our services",
        items: [
            "Modular kitchens",
            "Modular wardrobes",
            "Lighting",
            "Flooring",
            "Electrical work",
            "Civil work",
            "False ceiling",
            "Wall design & painting"
        ]
    },
    {
        icon: Wallet,
        title: "Price benefits",
        items: [
            "Flexible payment options - EMI solutions and payment schemes.",
            "No hidden costs - Transparent costing without last-minute additions."
        ]
    },
    {
        icon: Shield,
        title: "Warranty",
        items: [
            "Flat 10-year warranty - Stay worry-free with our modular products policy.",
            "Up to 1-year on-site service warranty - Painting, electrical, plumbing & more."
        ]
    },
    {
        icon: Zap,
        title: "Technology & science",
        items: [
            "AquaBloc® Technology - Hermetically sealed edges.",
            "AntiBubble® Technology - Super seamless panels.",
            "DuraBuild™ Technology - Robust modular structures.",
            "Design Science - Ergonomic & efficient usage."
        ]
    }
];

const WhatWeOffer = () => {
    const [openMobileIndex, setOpenMobileIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setOpenMobileIndex(openMobileIndex === index ? null : index);
    };

    return (
        <section className="section-padding bg-primary">
            <div className="container-custom">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="text-center md:text-left">
                        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground">
                            What we offer
                        </h2>
                        <p className="text-primary-foreground/80 mt-2 text-lg">
                            Comprehensive interior solutions tailored to your needs
                        </p>
                    </div>
                    <Link to="/contact">
                        <Button className="btn-gold shadow-lg">
                            Get Free Quote
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {offers.map((offer, index) => (
                        <div
                            key={index}
                            className="bg-background rounded-xl p-6 shadow-sm hover:shadow-[0_0_30px_hsl(var(--accent)/0.3)] transition-all duration-300 border border-border hover:border-accent group hover:-translate-y-1 cursor-pointer md:cursor-default"
                            onClick={() => toggleAccordion(index)}
                        >
                            <div className="flex items-center justify-between md:block mb-4 md:mb-0">
                                <div className="flex items-center gap-4 md:block">
                                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center md:mb-4 shrink-0">
                                        <offer.icon className="w-6 h-6 text-accent" />
                                    </div>
                                    <h3 className="font-display text-xl font-bold text-black md:mb-4">
                                        {offer.title}
                                    </h3>
                                </div>
                                <div className="md:hidden text-accent">
                                    {openMobileIndex === index ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
                                </div>
                            </div>

                            <div className={`${openMobileIndex === index ? 'block animate-fade-in' : 'hidden'} md:block`}>
                                <ul className="space-y-3">
                                    {offer.items.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm text-black font-medium">
                                            <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhatWeOffer;
