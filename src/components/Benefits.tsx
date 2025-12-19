import { Card } from "@/components/ui/card";
import { Shield, BadgeCheck, Heart } from "lucide-react";

const benefits = [
  {
    icon: Shield,
    title: "Trusted Partners",
    description: "With leading Bangalore hospitals"
  },
  {
    icon: BadgeCheck,
    title: "Transparent Pricing",
    description: "No hidden costs"
  },
  {
    icon: Heart,
    title: "Compassionate Support",
    description: "Patient-centered care"
  }
];

const Benefits = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-primary">
          Why We Help
        </h2>
        <div className="h-1 w-24 bg-primary mx-auto mb-12" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card 
                key={index}
                className="p-8 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card border-none"
                style={{ boxShadow: 'var(--shadow-soft)' }}
              >
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-foreground">{benefit.title}</h3>
                <p className="text-muted-foreground text-lg">{benefit.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
