import { Button } from "@/components/ui/button";
import { ArrowDown, CheckCircle, Calendar, Home } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/zen_clinic_therapy_room_with_plants_and_light.png";
import brandLogo from "@assets/generated_images/../LOGO_BIOTERAPIAS_FINAL_1767549110772.jpeg";

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={heroImage}
          alt="BioTerapias Clinic"
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
      </div>

      <div className="container relative z-10 px-4 pt-20 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8 relative"
        >
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white p-2 shadow-2xl ring-4 ring-white/10 mx-auto">
            <img 
              src={brandLogo} 
              alt="BioTerapias Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <div className="absolute inset-0 rounded-full animate-ping-slow bg-white/20 -z-10"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 leading-tight drop-shadow-lg">
            Equilibrio para tu cuerpo. <br />
            <span className="text-primary/90">Calma para tu mente.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-100 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Terapias complementarias en Quito para aliviar tensión, recuperar bienestar y acompañarte con un plan claro y responsable.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-primary/20 transition-all w-full sm:w-auto"
              onClick={() => window.open("https://wa.me/593982083340", "_blank")}
            >
              Reservar por WhatsApp
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="bg-transparent border-white text-white hover:bg-white hover:text-black font-semibold px-8 py-6 text-lg rounded-full w-full sm:w-auto transition-all"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Ver terapias
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-white/90 text-sm md:text-base font-medium">
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md">
              <Home className="w-4 h-4 text-primary" />
              <span>Consultorio + A domicilio</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md">
              <CheckCircle className="w-4 h-4 text-primary" />
              <span>Valoración previa</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md">
              <Calendar className="w-4 h-4 text-primary" />
              <span>Agenda rápida</span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce cursor-pointer"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <ArrowDown className="w-8 h-8" />
      </motion.div>

      <div className="absolute bottom-2 right-4 text-white/30 text-xs text-right hidden md:block">
        Terapias complementarias. <br/>No sustituyen atención médica.
      </div>
    </section>
  );
}
