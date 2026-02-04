const ComicCalendar = () => (
    <svg viewBox="0 0 64 64" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="12" width="48" height="44" rx="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
        <path d="M8 24H56" stroke="#1E293B" strokeWidth="3" />
        <path d="M18 6V18" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
        <path d="M46 6V18" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
        <path d="M22 40L28 46L42 32" stroke="#10B981" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const ComicBadge = () => (
    <svg viewBox="0 0 64 64" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Ribbons */}
        <path d="M20 54L32 46L44 54V32H20V54Z" fill="#F97316" stroke="#C2410C" strokeWidth="3" strokeLinejoin="round" />
        {/* Medal */}
        <circle cx="32" cy="28" r="16" fill="#FCD34D" stroke="#B45309" strokeWidth="3" />
        <path d="M32 20L34 26H40L35 30L37 36L32 32L27 36L29 30L24 26H30L32 20Z" fill="#FFF" stroke="#B45309" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
);

const ComicTag = () => (
    <svg viewBox="0 0 64 64" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 12H56V52H20L4 32L20 12Z" fill="#3B82F6" stroke="#1E40AF" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="14" cy="32" r="4" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="3" />
        <text x="38" y="32" dy=".35em" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="bold">%</text>
    </svg>
);

const WhyChooseUs = () => {
    const features = [
        {
            Icon: ComicCalendar,
            title: "35 days move-in guarantee",
        },
        {
            Icon: ComicBadge,
            title: "Flat 12-year warranty",
        },
        {
            Icon: ComicTag,
            title: "No Hidden Cost",
        },
    ];

    return (
        <section className="bg-background border-b border-border/40 overflow-hidden">
            <div className="container-custom py-12 px-4">
                <div className="text-center mb-10">
                    <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                        Why Choose <span className="text-accent">OPUS INTERIORSS</span> for Your Interiors?
                    </h2>
                </div>
                <div className="grid grid-cols-3 gap-2 md:gap-8 justify-items-center max-w-5xl mx-auto">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center justify-center text-center group p-2 md:p-6 rounded-xl hover:bg-accent/5 transition-colors duration-300 w-full"
                        >
                            {/* Reduced size for mobile */}
                            <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center mb-2 md:mb-4 animate-float" style={{ animationDelay: `${index * 0.5}s` }}>
                                <feature.Icon />
                            </div>
                            <h3 className="text-xs md:text-lg font-semibold text-foreground mb-2 leading-tight">
                                {feature.title}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
