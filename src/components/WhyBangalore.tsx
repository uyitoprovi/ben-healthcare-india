import { Hospital, Users, DollarSign, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";

const benefits = [
  {
    icon: Hospital,
    title: "Top International Hospitals",
    description: "With cutting-edge facilities"
  },
  {
    icon: Users,
    title: "Expert Doctors & Surgeons",
    description: "With proven success rates"
  },
  {
    icon: DollarSign,
    title: "60-80% Lower Costs",
    description: "Than Western countries"
  },
  {
    icon: Heart,
    title: "Specialized Care",
    description: "In cancer, heart, orthopedics, fertility, neurology & more"
  }
];

const WhyBangalore = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-secondary to-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-primary">
          Why Choose Bangalore for Treatment?
        </h2>
        <div className="h-1 w-24 bg-primary mx-auto mb-12" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card 
                key={index}
                className="p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card border-none"
                style={{ boxShadow: 'var(--shadow-soft)' }}
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyBangalore;
