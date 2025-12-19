import { Card } from "@/components/ui/card";
import { Video, FileText, Building2, Pill, Plane, PhoneCall } from "lucide-react";

const services = [
  {
    icon: Video,
    title: "Online Consultations",
    description: "Connect with experienced doctors from anywhere in the world through secure video calls. Get expert medical advice before your travel."
  },
  {
    icon: FileText,
    title: "Document Guidance",
    description: "Complete assistance with all required documents including visa processing, medical records, travel permits, and insurance documentation for your India visit."
  },
  {
    icon: Building2,
    title: "Hospital Transfer Coordination",
    description: "When you're in your country and need transfer to India, we handle everything. From booking flights to arranging airport pickup and direct hospital admission in Bangalore."
  },
  {
    icon: Plane,
    title: "Arrival Services in India",
    description: "From the moment you land, you're in good hands. We provide 24/7 support, accommodation arrangements, local transportation, and dedicated care coordinators."
  },
  {
    icon: Pill,
    title: "Medicine Delivery Worldwide",
    description: "Authentic Indian medications (tablets, injections, and all prescriptions) delivered safely to your country. Quality guaranteed at affordable prices."
  },
  {
    icon: PhoneCall,
    title: "Call for Medical Help",
    description: "24/7 emergency medical helpline. Get immediate guidance and support whenever you need it, before, during, and after your treatment."
  }
];

const Services = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">Our Services</h2>
          <div className="h-1 w-24 bg-primary mx-auto mb-6" />
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive healthcare solutions tailored to your needs
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index}
                className="p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-gradient-to-br from-card to-secondary/30 border-none group"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center mb-6 transition-colors duration-300">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
