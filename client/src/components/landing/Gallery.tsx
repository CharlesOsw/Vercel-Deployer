import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import heroImg from "@assets/generated_images/zen_clinic_therapy_room_with_plants_and_light.png";
import magnetsImg from "@assets/generated_images/close_up_of_magnetic_therapy_magnets_on_skin.png";
import consultImg from "@assets/generated_images/therapist_consulting_with_patient_friendly.png";
import { ZoomIn } from "lucide-react";

const images = [
  { src: magnetsImg, alt: "Terapia con imanes", span: "col-span-1 row-span-1" },
  { src: heroImg, alt: "Consultorio Relax", span: "col-span-1 md:col-span-2 row-span-2" },
  { src: consultImg, alt: "Atención Personalizada", span: "col-span-1 row-span-1" },
  { src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800", alt: "Bienestar", span: "col-span-1 row-span-1" },
  { src: "https://images.unsplash.com/photo-1544367563-12123d8965cd?auto=format&fit=crop&q=80&w=800", alt: "Relajación", span: "col-span-1 row-span-1" },
];

export default function Gallery() {
  return (
    <section className="py-20 bg-white">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-heading font-bold text-secondary mb-4">Nuestras Instalaciones</h2>
          <p className="text-muted-foreground">Un ambiente diseñado para tu calma y seguridad.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {images.map((img, i) => (
            <Dialog key={i}>
              <DialogTrigger asChild>
                <motion.div 
                  className={`relative rounded-2xl overflow-hidden cursor-pointer group ${img.span}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <ZoomIn className="text-white w-8 h-8 drop-shadow-lg" />
                  </div>
                </motion.div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl bg-transparent border-none p-0 shadow-none">
                <img src={img.src} alt={img.alt} className="w-full h-auto rounded-lg shadow-2xl" />
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
