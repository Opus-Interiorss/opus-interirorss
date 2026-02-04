import { MapPin, Phone, Clock } from "lucide-react";

const LocationSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Home interior designers in <span className="text-primary font-bold">Hyderabad</span>
            <span className="text-gradient"> you can trust</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Visit our experience center to explore designs in person
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map */}
          <div className="rounded-xl overflow-hidden shadow-card h-80 lg:h-96">
            <iframe
              src="https://maps.google.com/maps?q=3-9-524%2F3%2C+BHAVANI+NAGAR%2C+ROAD+NO+9%2C+MANSOORABAD%2C+RR+DIST+HYD+500068&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="OPUS INTERIORSS Location"
            />
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center space-y-6">
            <div className="card-elevated p-6">
              <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                OPUS INTERIORSS – Hyderabad
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Address</p>
                    <p className="text-muted-foreground">
                      #3-9-524/3, BHAVANI NAGAR, ROAD NO 9,<br />
                      LB NAGAR, RR DIST HYD 500068
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                    <a href="tel:+919052636768" className="text-muted-foreground hover:text-accent transition-colors">
                      +91 90526 36768
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Working Hours</p>
                    <p className="text-muted-foreground">
                      Mon - Sat: 10:00 AM - 7:00 PM<br />
                      Sunday: By Appointment
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
