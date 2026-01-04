import { motion } from "framer-motion";
import { Check, User } from "lucide-react";

const aboutImage = "https://res.cloudinary.com/dtqrmtxpo/image/upload/v1767564198/patocert3_zptal0.jpg";

export default function About() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-4">
              Sobre Nosotros
            </div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-6 leading-tight">
              Salud Integral basada en resultados, no en soluciones temporales.
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed mb-8">
              <p>
                <strong className="text-secondary font-medium">BioTerapias</strong> nace para ofrecer un enfoque de restauración biológica donde lo principal es escucharte, aplicar protocolos de seguridad y acompañarte con un abordaje personalizado.
              </p>
              <p>
                Aquí no vendemos "milagros": trabajamos con procesos técnicos, seguimiento riguroso y atención humana. Nuestro objetivo es tu recuperación real utilizando terapias complementarias bajo estándares de excelencia.
              </p>
            </div>

            <div className="space-y-3 mb-8">
              {[
                "Diagnóstico de raíz para planes a tu medida",
                "Terapias con sustento técnico y protocolos de seguridad",
                "Sanación en la comodidad y privacidad de tu hogar",
                "Reserva simple por WhatsApp"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent-foreground shrink-0">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-secondary/80 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-8 border-t border-border pt-8">
              <div>
                <h4 className="text-3xl font-bold text-primary">5+</h4>
                <p className="text-sm text-muted-foreground">Hitos de confianza clínica</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-primary">500+</h4>
                <p className="text-sm text-muted-foreground">Sesiones realizadas</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-primary">100%</h4>
                <p className="text-sm text-muted-foreground">Atención humana</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            <motion.div 
              className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative z-10"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
               <img src={aboutImage} alt="BioTerapias Profesional" className="w-full h-full object-cover" />
            </motion.div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-primary/20 rounded-2xl z-0 hidden lg:block"></div>
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl z-0"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
