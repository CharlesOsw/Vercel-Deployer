import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import About from "@/components/landing/About";
import Services from "@/components/landing/Services";
import Method from "@/components/landing/Method";
import Gallery from "@/components/landing/Gallery";
import Reservations from "@/components/landing/Reservations";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Method />
      <Gallery />
      <Testimonials />
      <Reservations />
      <FAQ />
      <Footer />
    </div>
  );
}
