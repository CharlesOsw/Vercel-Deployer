import { motion } from "framer-motion";
import { ClipboardList, Stethoscope, Sparkles, Activity } from "lucide-react";

export default function Method() {
  const steps = [
    {
      icon: <ClipboardList className="w-6 h-6 text-primary" />,
      title: "1. Evaluación de Perfil Terapéutico",
      desc: "Entendemos tu objetivo, antecedentes y necesidades en una sesión de diagnóstico profesional.",
      color: "bg-blue-50"
    },
    {
      icon: <Stethoscope className="w-6 h-6 text-primary" />,
      title: "2. Diseño de Hoja de Ruta Personalizada",
      desc: "Elegimos la terapia adecuada y trazamos una ruta realista para tu restauración biológica.",
      color: "bg-green-50"
    },
    {
      icon: <Sparkles className="w-6 h-6 text-primary" />,
      title: "3. Aplicación bajo Estándares de Bioseguridad",
      desc: "Realizamos la terapia con máximo rigor técnico, higiene y protocolos seguros.",
      color: "bg-purple-50"
    },
    {
      icon: <Activity className="w-6 h-6 text-primary" />,
      title: "4. Control de Evolución y Resultados",
      desc: "Medimos tu progreso, ajustamos el plan y aseguramos el mantenimiento de tus resultados.",
      color: "bg-orange-50"
    }
  ];

  return (
    <section id="method" className="py-20 bg-secondary text-white relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-white blur-[100px]"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary blur-[100px]"></div>
      </div>

      <div className="container px-4 mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Nuestro Método</h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Un proceso estructurado para garantizar tu seguridad y maximizar los beneficios de cada sesión.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-white/20 -z-10"></div>

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex flex-col items-center text-center"
            >
              <div className={`w-16 h-16 rounded-full bg-white flex items-center justify-center mb-6 shadow-xl relative z-10`}>
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed max-w-[250px]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
