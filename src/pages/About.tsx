import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Users, Award, Clock, Shield, Target, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const values = [
  {
    icon: Target,
    title: "Customer-First Approach",
    description: "Every decision we make starts with understanding your needs and exceeding your expectations.",
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "We use only premium materials and rigorous quality checks at every stage of execution.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "Our 45-day move-in guarantee ensures you get your dream home without delays.",
  },
  {
    icon: Heart,
    title: "Transparent Pricing",
    description: "No hidden costs, no surprises. What we quote is what you pay.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="section-padding bg-muted">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                About <span className="text-gradient">OPUS INTERIORSS</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Founded with a vision to make beautiful home interiors accessible to everyone in <span className="text-primary font-bold">Hyderabad</span>, we've helped 500+ families transform their houses into dream homes.
              </p>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Our Story
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    My journey into the world of interior design didn't begin in a classroom; it began in my father’s workshop. Growing up as the son of a master carpenter, I learned the language of wood, the precision of a measurement, and the value of honest labor long before I ever drew my first floor plan.
                  </p>
                  <p>
                    <strong>The Foundation:</strong> Watching my father transform raw materials into functional art taught me that good design is nothing without impeccable execution. I spent years navigating the steep learning curve of the industry—balancing the delicate art of aesthetic design with the gritty reality of on-site technical challenges.
                  </p>
                  <p>
                    <strong>Precision at Scale:</strong> Today, as the Founder and CEO, I bridge the gap between visionary design and structural integrity. I currently oversee the simultaneous execution of over 10 high-stakes projects, ensuring that the creative vision is never diluted.
                  </p>
                  <p>
                    <strong>Accountability:</strong> To me, being a CEO isn't just about leadership; it’s about extreme responsibility. I treat every project as a personal commitment to the client's investment.
                  </p>
                  <p className="font-display font-semibold text-foreground pt-4">
                    - Vinod Sankoju, Founder & CEO
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="card-elevated p-6 text-center">
                  <div className="font-display text-4xl font-bold text-accent mb-2">500+</div>
                  <div className="text-sm text-muted-foreground">Homes Delivered</div>
                </div>
                <div className="card-elevated p-6 text-center">
                  <div className="font-display text-4xl font-bold text-accent mb-2">15+</div>
                  <div className="text-sm text-muted-foreground">Expert Designers</div>
                </div>
                <div className="card-elevated p-6 text-center">
                  <div className="font-display text-4xl font-bold text-accent mb-2">10+</div>
                  <div className="text-sm text-muted-foreground">Years Warranty</div>
                </div>
                <div className="card-elevated p-6 text-center">
                  <div className="font-display text-4xl font-bold text-accent mb-2">4.8</div>
                  <div className="text-sm text-muted-foreground">Customer Rating</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-muted">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Our Values
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                These principles guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <div key={value.title} className="card-elevated p-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-primary">
          <div className="container-custom text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Transform Your Home?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
              Let's discuss your project and bring your dream home to life.
            </p>
            <Link to="/contact">
              <Button className="btn-gold text-lg px-8 py-6">
                Get Free Quote
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
