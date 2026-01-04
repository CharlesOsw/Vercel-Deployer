import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import brandLogo from "@assets/generated_images/../LOGO_BIOTERAPIAS_FINAL_1767549110772.jpeg";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Inicio", href: "#hero" },
    { name: "Sobre Nosotros", href: "#about" },
    { name: "Servicios", href: "#services" },
    { name: "Método", href: "#method" },
    { name: "Contacto", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-secondary/95 backdrop-blur-md py-2 shadow-xl" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0">
          {/* Logo Section */}
          <a href="#" className="flex items-center gap-4 group">
            <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden bg-white shadow-2xl group-hover:scale-110 transition-transform duration-500 ring-4 ring-white/20">
               <img 
                 src={brandLogo} 
                 alt="BioTerapias Logo" 
                 className="w-full h-full object-contain p-1"
               />
            </div>
            <div className="flex flex-col">
              <span className={`text-2xl md:text-3xl font-heading font-bold tracking-tight leading-none ${scrolled ? "text-white" : "text-white drop-shadow-2xl"}`}>
                BioTerapias
              </span>
              <span className={`text-[11px] uppercase tracking-[0.3em] font-semibold mt-1.5 ${scrolled ? "text-primary" : "text-white/90"}`}>
                Salud & Equilibrio
              </span>
            </div>
          </a>

          {/* Desktop Menu - Enhanced visibility and spacing */}
          <div className="hidden md:flex items-center gap-10">
            <div className="flex items-center gap-8 bg-black/20 backdrop-blur-xl px-8 py-3 rounded-full border border-white/10 shadow-2xl">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[12px] uppercase tracking-[0.2em] font-bold transition-all hover:text-primary text-white/90 hover:scale-105"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <Button 
              className="bg-primary hover:bg-primary/90 text-white font-bold rounded-full px-10 py-6 text-xs tracking-widest shadow-2xl shadow-primary/40 hover:scale-105 active:scale-95 transition-all"
              onClick={() => window.location.href = "#reservations"}
            >
              RESERVAR AHORA
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-full transition-colors self-end md:self-auto absolute top-4 right-4"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-secondary border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-white/90 hover:text-primary transition-colors font-medium text-xl block py-3 border-b border-white/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <Button 
                className="w-full bg-primary hover:bg-primary/90 text-white font-semibold rounded-full py-6 text-lg mt-4 shadow-xl"
                onClick={() => {
                  setMobileMenuOpen(false);
                  window.location.href = "#reservations";
                }}
              >
                Reservar Cita
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
