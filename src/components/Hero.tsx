import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-medical.jpg";

const Hero = () => {
  const scrollToAppointment = () => {
    document
      .getElementById("appointment")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(46, 35, 31, 0.45), rgba(66, 25, 31, 0.88)), url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="container mx-auto px-4 relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="flex justify-center mb-8"></div>

          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
            Connecting Patients Worldwide to World-Class Hospitals in Bangalore,
            India
          </h1>

          <p className="text-xl md:text-2xl text-white/95 font-light max-w-3xl mx-auto">
            To make world-class medical care accessible to everyone through
            trusted global connections and compassionate guidance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <Button
              size="lg"
              onClick={scrollToAppointment}
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg text-lg px-8 py-6 font-semibold"
            >
              Book Consultation
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="text-lg px-8 py-6 font-semibold"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
