import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    country: "United States",
    treatment: "Cardiac Surgery",
    review:
      "The team guided me through every step - from documents to hospital transfer. The doctors in Bangalore were exceptional, and I received world-class care at a fraction of the cost. They even delivered my post-surgery medicines directly to my home!",
    rating: 5,
  },
  {
    name: "Mohammed Al-Rashid",
    country: "Saudi Arabia",
    treatment: "Orthopedic Treatment",
    review:
      "From the moment I arrived in India, I was in good hands. The hospital transfer was seamless, and the medical team was professional and caring. The document assistance made everything stress-free.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    country: "Nigeria",
    treatment: "Cancer Treatment",
    review:
      "Benjamin's Global Healthcare Connect changed my life. They arranged everything - visa documents, hospital admission, and even accommodation. The follow-up care and medicine delivery service is outstanding!",
    rating: 5,
  },
  {
    name: "David Chen",
    country: "Canada",
    treatment: "Neurological Consultation",
    review:
      "Excellent service from start to finish. The online consultation was convenient, and when I traveled to India for treatment, everything was perfectly organized. Highly recommend their services!",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 px-4 bg-secondary/10">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-foreground">
            Our Patients Speak
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real stories from patients we've helped access world-class
            healthcare in India
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="relative overflow-hidden hover:shadow-lg transition-all duration-300 bg-card border-primary/20"
            >
              <CardContent className="p-6">
                <Quote className="h-10 w-10 text-primary/20 mb-4" />

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-primary text-primary"
                    />
                  ))}
                </div>

                <p className="text-foreground/90 mb-6 italic">
                  "{testimonial.review}"
                </p>

                <div className="border-t border-primary/10 pt-4">
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.country}
                  </p>
                  <p className="text-sm text-primary font-medium mt-1">
                    {testimonial.treatment}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
