import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import WhyBangalore from "@/components/WhyBangalore";
import Services from "@/components/Services";
import Benefits from "@/components/Benefits";
import Testimonials from "@/components/Testimonials";
import AppointmentForm from "@/components/AppointmentForm";
import MedicineDelivery from "@/components/MedicineDelivery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <Hero />
        <div id="why-bangalore">
          <WhyBangalore />
        </div>
        <div id="services">
          <Services />
        </div>
        <Benefits />
        <Testimonials />
        <AppointmentForm />
        <div id="medicine">
          <MedicineDelivery />
        </div>
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
