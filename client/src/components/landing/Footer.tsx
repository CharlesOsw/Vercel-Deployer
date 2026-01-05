import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Sparkles, ArrowRight } from "lucide-react";
import brandLogo from "@assets/generated_images/../LOGO_BIOTERAPIAS_FINAL_1767549110772.jpeg";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer id="contact" className="bg-secondary text-white pt-20 pb-8 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -mr-48 -mt-48 pointer-events-none"></div>
      
      <div className="container px-4 mx-auto relative z-10">
        <div className="grid md:grid-cols-12 gap-12 mb-16">
          
          {/* Brand */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4">
               <div className="w-16 h-16 rounded-full bg-white p-1 shadow-2xl ring-2 ring-white/10">
                 <img 
                   src={brandLogo} 
                   alt="BioTerapias Logo" 
                   className="w-full h-full object-contain"
                 />
               </div>
               <div>
                 <span className="text-2xl font-heading font-bold block leading-none">BioTerapias</span>
                 <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold mt-1 block">Salud & Equilibrio</span>
               </div>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed max-w-md mx-auto sm:mx-0 text-center sm:text-left">
              “El poder curativo de los imanes”. <br/>
              Centro especializado en terapias complementarias con un enfoque humano y responsable en el sector de Caupicho, Quito.
            </p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-4 pt-4">
              <Button 
                variant="outline"
                className="bg-primary/20 border-primary text-white hover:bg-primary transition-all rounded-full flex items-center gap-2 px-6 w-full sm:w-auto"
                onClick={() => window.open("https://drive.google.com/file/d/14wD0M3J_FmJ3UPiLzPz26tPp2UlO9In1/view?usp=drive_link", "_blank")}
              >
                <Sparkles className="w-4 h-4" />
                Guía Gratuita de Terapias
              </Button>
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-2 space-y-6">
            <h4 className="text-xl font-bold relative inline-block">
              Enlaces
              <span className="absolute bottom-[-8px] left-0 w-8 h-1 bg-primary rounded-full"></span>
            </h4>
            <ul className="space-y-3 text-gray-400 text-base">
              <li><a href="#hero" className="hover:text-primary transition-colors flex items-center gap-2"><span>•</span> Inicio</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors flex items-center gap-2"><span>•</span> Sobre Nosotros</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors flex items-center gap-2"><span>•</span> Terapias</a></li>
              <li><a href="#method" className="hover:text-primary transition-colors flex items-center gap-2"><span>•</span> Nuestro Método</a></li>
              <li><a href="#reservations" className="hover:text-primary transition-colors flex items-center gap-2"><span>•</span> Reservar Cita</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 space-y-6">
            <h4 className="text-xl font-bold relative inline-block">
              Contacto Directo
              <span className="absolute bottom-[-8px] left-0 w-8 h-1 bg-primary rounded-full"></span>
            </h4>
            <div className="rounded-xl overflow-hidden h-48 w-full border border-white/10 mb-6 grayscale hover:grayscale-0 transition-all duration-500 shadow-2xl">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d498.7190414438285!2d-78.53609616997946!3d-0.3295313666836254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d5a3006e3077ed%3A0x14dd775ed83c71ee!2sBiomagnetismo!5e0!3m2!1ses-419!2sus!4v1767570768446!5m2!1ses-419!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <ul className="space-y-5 text-gray-400 text-base">
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div className="flex flex-col gap-2">
                  <span className="group-hover:text-white transition-colors">Quito, Sector Caupicho, calle E5 y S52B. (A 2 cuadras de la iglesia)</span>
                </div>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <span className="group-hover:text-white transition-colors">098 208 3340</span>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <span className="group-hover:text-white transition-colors font-medium">L-V: 08:00 - 17:00 | Sáb: 08:00 - 14:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-6">
          <p>&copy; {new Date().getFullYear()} BioTerapias. Todos los derechos reservados.</p>
          <div className="flex gap-8 items-center">
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos</a>
            <div className="flex gap-2 grayscale opacity-50">
              {/* Payment icons placeholders */}
              <div className="w-8 h-5 bg-white/20 rounded"></div>
              <div className="w-8 h-5 bg-white/20 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
