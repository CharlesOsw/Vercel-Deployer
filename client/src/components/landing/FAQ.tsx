import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "¿En cuánto tiempo se notan los resultados?",
    answer: "Depende de cada caso. Algunos pacientes sienten alivio desde la primera sesión, mientras que procesos crónicos pueden requerir un plan de varias semanas. En tu valoración inicial te daremos una estimación honesta."
  },
  {
    question: "¿Cuántas sesiones necesito?",
    answer: "No hay un número fijo. Diseñamos un plan personalizado según tu necesidad. Nuestro objetivo es que recuperes tu bienestar lo antes posible, no mantenerte en terapia indefinidamente."
  },
  {
    question: "¿Puedo combinar terapias?",
    answer: "Sí, muchas veces combinamos biomagnetismo con desintoxicación o terapia emocional para potenciar los resultados. Esto se decide en tu valoración."
  },
  {
    question: "¿Atienden a domicilio?",
    answer: "Sí, cubrimos gran parte de Quito y valles cercanos. El servicio a domicilio tiene un recargo por transporte y llevamos todo lo necesario para tu comodidad."
  },
  {
    question: "¿Es para todos?",
    answer: "La mayoría de terapias son seguras para todos. Sin embargo, hay restricciones específicas (ej. marcapasos para biomagnetismo). Por eso la valoración previa es indispensable."
  },
  {
    question: "¿Reemplaza al médico?",
    answer: "No. Nuestras terapias son complementarias. Trabajamos en conjunto con tu tratamiento médico convencional, no en su lugar."
  }
];

export default function FAQ() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container px-4 mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-heading font-bold text-secondary mb-4">Preguntas Frecuentes</h2>
          <p className="text-muted-foreground">Resolvemos tus dudas antes de empezar.</p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="bg-white border border-border/50 rounded-lg px-4 shadow-sm">
              <AccordionTrigger className="text-left font-medium text-lg hover:no-underline hover:text-primary transition-colors py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
