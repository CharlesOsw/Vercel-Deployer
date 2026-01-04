import { Button } from "@/components/ui/button";
import { ArrowDown, CheckCircle, Calendar, Home } from "lucide-react";
import { motion } from "framer-motion";
import brandLogo from "@assets/generated_images/../LOGO_BIOTERAPIAS_FINAL_1767549110772.jpeg";

const heroImage = "https://res.cloudinary.com/dtqrmtxpo/image/upload/v1767562599/land1_uejzh1.jpg";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden py-20 md:py-0">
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
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px]"></div>
      </div>

      <div className="container relative z-10 px-4 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-10 relative"
        >
          <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-white p-3 shadow-2xl ring-8 ring-white/10 mx-auto flex items-center justify-center overflow-hidden">
            <img 
              src={brandLogo} 
              alt="BioTerapias Logo" 
              className="w-full h-full object-contain scale-110"
            />
          </div>
          <div className="absolute inset-0 rounded-full animate-ping-slow bg-white/5 -z-10 scale-150"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="max-w-5xl w-full text-center"
        >
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-heading font-bold text-white mb-8 leading-[1] drop-shadow-2xl">
            Recupera tu salud y <br className="hidden md:block" />
            <span className="text-primary">libérate del dolor</span> <br className="hidden md:block" />
            <span className="text-white text-4xl md:text-6xl lg:text-7xl block mt-4">sin efectos secundarios</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-white/90 max-w-3xl mx-auto mb-10 md:mb-14 leading-relaxed font-light drop-shadow-md">
            Sanación profunda a través de Biomagnetismo, Desintoxicación Iónica y Terapia Neural. Resultados reales para una salud integral.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center mb-12 md:mb-20">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white font-bold px-10 py-7 md:py-8 text-lg md:text-xl rounded-full shadow-2xl shadow-primary/40 transition-all hover:scale-105 active:scale-95 w-full sm:w-auto"
              onClick={() => window.open("https://wa.me/593982083340", "_blank")}
            >
              Reservar por WhatsApp
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="bg-white/5 border-white/30 text-white hover:bg-white hover:text-black font-bold px-10 py-7 md:py-8 text-lg md:text-xl rounded-full w-full sm:w-auto transition-all backdrop-blur-md hover:scale-105 active:scale-95"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Descubre cómo sanar
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-3 md:gap-6 text-white text-sm md:text-base font-semibold">
            <div className="flex items-center gap-2 bg-white/10 border border-white/20 px-5 py-2.5 rounded-full backdrop-blur-xl shadow-xl">
              <Home className="w-5 h-5 text-primary" />
              <span>Consultorio + A domicilio</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 border border-white/20 px-5 py-2.5 rounded-full backdrop-blur-xl shadow-xl">
              <CheckCircle className="w-5 h-5 text-primary" />
              <span>Valoración previa</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 border border-white/20 px-5 py-2.5 rounded-full backdrop-blur-xl shadow-xl">
              <Calendar className="w-5 h-5 text-primary" />
              <span>Agenda rápida</span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 animate-bounce cursor-pointer hidden md:block"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <ArrowDown className="w-10 h-10" />
      </motion.div>

      <div className="absolute bottom-2 right-4 text-white/30 text-xs text-right hidden md:block">
        Terapias complementarias. <br/>No sustituyen atención médica.
      </div>
    </section>
  );
}
