import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, Truck, Shield, Clock } from "lucide-react";
import medicineImage from "@/assets/medicine.jpg";

const features = [
  {
    icon: Package,
    title: "Quality Medicines",
    description: "Authentic tablets, injections, and medical supplies from India"
  },
  {
    icon: Truck,
    title: "International Shipping",
    description: "Secure delivery to your country with proper documentation"
  },
  {
    icon: Shield,
    title: "Verified Products",
    description: "All medicines are verified and from licensed pharmacies"
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    description: "Fast processing and reliable shipping to your doorstep"
  }
];

const MedicineDelivery = () => {
  const scrollToAppointment = () => {
    document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
            Medicine Delivery from India
          </h2>
          <div className="h-1 w-24 bg-primary mx-auto mb-6" />
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Access quality medications at affordable prices with secure international delivery
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div>
            <img 
              src={medicineImage} 
              alt="Medicine and Healthcare Products" 
              className="rounded-2xl shadow-xl w-full"
            />
          </div>

          <div className="space-y-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 border-none bg-gradient-to-r from-card to-secondary/20">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2 text-foreground">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </Card>
              );
            })}

            <div className="pt-6">
              <Button 
                size="lg"
                onClick={scrollToAppointment}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg py-6"
              >
                Order Medicines
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MedicineDelivery;
