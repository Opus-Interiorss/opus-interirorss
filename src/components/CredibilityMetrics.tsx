import { Home, Users, Star } from "lucide-react";
import { useEffect, useState, useRef } from "react";

const useCounter = (end: number, duration: number = 2000, decimals: number = 0) => {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);

      const easeOutQuart = 1 - Math.pow(1 - percentage, 4);
      const currentCount = easeOutQuart * end;

      setCount(Number(currentCount.toFixed(decimals)));

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isVisible, decimals]);

  return { count, countRef };
};

const MetricItem = ({ icon: Icon, value, suffix, label, delay, decimals = 0 }: { icon: any, value: number, suffix: string, label: React.ReactNode, delay: number, decimals?: number }) => {
  const { count, countRef } = useCounter(value, 2000, decimals); // Pass decimals here

  return (
    <div
      className="flex flex-col items-center justify-center text-center gap-2 md:gap-4 animate-fade-in w-full"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
        <Icon className="w-4 h-4 md:w-6 md:h-6 text-accent" />
      </div>
      <div>
        <div className="font-display text-lg md:text-3xl font-bold text-accent leading-none md:leading-normal">
          <span ref={countRef}>{decimals > 0 ? count.toFixed(decimals) : count}</span>{suffix}
        </div>
        <div className="text-[10px] md:text-sm text-muted-foreground mt-1 leading-tight">
          {label}
        </div>
      </div>
    </div>
  );
};

const CredibilityMetrics = () => {
  const metrics = [
    {
      id: "homes",
      icon: Home,
      value: 500,
      suffix: "+",
      label: (<span>Homes Delivered in <span className="text-primary font-bold">Hyderabad</span></span>),
      decimals: 0
    },
    {
      id: "designers",
      icon: Users,
      value: 15,
      suffix: "+",
      label: "Expert Designers",
      decimals: 0
    },
    {
      id: "rating",
      icon: Star,
      value: 4.8,
      suffix: " / 5", // added space for readability
      label: "Customer Satisfaction",
      decimals: 1 // Specify exactly 1 decimal place
    },
  ];

  return (
    <section className="bg-card border-y border-border overflow-hidden">
      <div className="container-custom py-8 md:py-12 px-2 md:px-4">
        <div className="grid grid-cols-3 gap-2 md:gap-8 justify-items-center max-w-5xl mx-auto divide-x divide-border md:divide-none">
          {metrics.map((metric, index) => (
            <div key={metric.id} className="flex justify-center w-full">
              <MetricItem
                icon={metric.icon}
                value={metric.value}
                suffix={metric.suffix}
                label={metric.label}
                delay={index * 0.1}
                decimals={metric.decimals}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CredibilityMetrics;
