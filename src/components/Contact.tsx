import { Card } from "@/components/ui/card";
import { Phone, Mail, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-background to-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">Contact Us</h2>
          <div className="h-1 w-24 bg-primary mx-auto mb-6" />
          <p className="text-xl text-muted-foreground">
            Get in touch with our healthcare coordination team
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card className="p-8 text-center hover:shadow-lg transition-all duration-300 border-none" style={{ boxShadow: 'var(--shadow-soft)' }}>
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Phone className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-foreground">Phone</h3>
            <a 
              href="tel:+919008477637" 
              className="text-primary hover:text-primary/80 transition-colors text-lg font-medium"
            >
              +91 9008477637
            </a>
          </Card>

          <Card className="p-8 text-center hover:shadow-lg transition-all duration-300 border-none" style={{ boxShadow: 'var(--shadow-soft)' }}>
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-foreground">Email</h3>
            <a 
              href="mailto:info@benjaminshealthcare.com" 
              className="text-primary hover:text-primary/80 transition-colors break-all"
            >
              info@benjaminshealthcare.com
            </a>
          </Card>

          <Card className="p-8 text-center hover:shadow-lg transition-all duration-300 border-none" style={{ boxShadow: 'var(--shadow-soft)' }}>
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <MapPin className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-foreground">Location</h3>
            <p className="text-muted-foreground">
              Bangalore, India
            </p>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-muted-foreground">
            Available 24/7 for your healthcare needs
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
