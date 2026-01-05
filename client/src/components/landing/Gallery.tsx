import { motion } from "framer-motion";
import { ZoomIn } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

const images = [
  {
    url: "https://res.cloudinary.com/dtqrmtxpo/image/upload/v1767564513/terapiapato1_sn4qbr.jpg",
    title: "Terapia Profesional",
    span: "md:col-span-2 md:row-span-2"
  },
  {
    url: "https://res.cloudinary.com/dtqrmtxpo/image/upload/v1767573675/WhatsApp_Image_2026-01-04_at_7.36.00_PM_vwiqrx.jpg",
    title: "Nuestro Consultorio",
    span: "md:col-span-2 md:row-span-1"
  },
  {
    url: "https://res.cloudinary.com/dtqrmtxpo/image/upload/v1767564513/ionic3_ctpq31.jpg",
    title: "Desintoxicación Iónica",
    span: "md:col-span-1 md:row-span-1"
  },
  {
    url: "https://res.cloudinary.com/dtqrmtxpo/image/upload/v1767564513/conoterapia1_n7v7lv.jpg",
    title: "Conoterapia",
    span: "md:col-span-1 md:row-span-1"
  },
  {
    url: "https://res.cloudinary.com/dtqrmtxpo/image/upload/v1767564513/energiamujer1_cmlc3v.jpg",
    title: "Equilibrio Energético",
    span: "md:col-span-1 md:row-span-1"
  },
  {
    url: "https://res.cloudinary.com/dtqrmtxpo/image/upload/v1767564513/imanes2_utvqit.jpg",
    title: "Biomagnetismo",
    span: "md:col-span-1 md:row-span-1"
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-black">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-bold rounded-full mb-4 tracking-widest uppercase"
          >
            Nuestras Instalaciones & Terapias
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Espacios diseñados para tu <span className="text-primary">sanación</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Un ambiente de paz y profesionalismo donde cada detalle está pensado para tu comodidad y bienestar integral.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[800px]">
          {images.map((img, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative group overflow-hidden rounded-2xl bg-secondary/50 cursor-pointer min-h-[250px] md:min-h-0 ${img.span}`}
                >
                  <img
                    src={img.url}
                    alt={img.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                    <ZoomIn className="text-white w-8 h-8 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150" />
                    <h3 className="text-white font-bold text-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      {img.title}
                    </h3>
                    <p className="text-primary text-sm font-medium tracking-widest uppercase mt-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                      BioTerapias Quito
                    </p>
                  </div>
                </motion.div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl bg-black/90 border-white/10 p-0 overflow-hidden">
                <img src={img.url} alt={img.title} className="w-full h-auto object-contain" />
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
