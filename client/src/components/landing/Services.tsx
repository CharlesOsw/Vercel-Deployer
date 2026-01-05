import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { MessageCircle, Clock, CheckCircle2, AlertCircle } from "lucide-react";

const services = [
  {
    id: "biomagnetismo",
    title: "Biomagnetismo",
    category: "body",
    description: "Equilibrio avanzado del pH y eliminación de cargas virales o bacterianas para restaurar la armonía biológica.",
    idealFor: ["Tensión física", "Cansancio mental", "Estrés sostenido"],
    duration: "45-60 min",
    valuation: false
  },
  {
    id: "emocional",
    title: "Terapia Emocional",
    category: "stress",
    description: "Acompañamiento humano para liberar bloqueos energéticos y restaurar la paz mental.",
    idealFor: ["Sobrecarga emocional", "Ansiedad situacional", "Agotamiento"],
    duration: "60 min",
    valuation: false
  },
  {
    id: "detox",
    title: "Desintoxicación Iónica",
    category: "body",
    description: "Eliminación efectiva de metales pesados y residuos metabólicos mediante ósmosis controlada.",
    idealFor: ["Semana intensa", "Estrés", "Residuos metabólicos"],
    duration: "30-40 min",
    valuation: false
  },
  {
    id: "colon",
    title: "Limpieza Intestinal",
    category: "digestive",
    description: "Desintoxicación profunda del colon para restaurar la microbiota y eliminar la pesadez crónica. Nuestro servicio estrella.",
    idealFor: ["Pesadez", "Mala digestión", "Cansancio crónico"],
    duration: "Variable",
    valuation: true
  },
  {
    id: "conoterapia",
    title: "Conoterapia",
    category: "body",
    description: "Higiene y alivio auditivo mediante termoterapia controlada para una limpieza profunda y segura.",
    idealFor: ["Higiene auditiva", "Relajación", "Tapones de cerumen"],
    duration: "30 min",
    valuation: false,
    note: "Ante dolor o infección, se recomienda médico."
  },
  {
    id: "neural",
    title: "Terapia Neural",
    category: "pain",
    description: "La alternativa científica para el alivio de dolores crónicos y tratamiento de cicatrices interferentes.",
    idealFor: ["Dolor crónico", "Cicatrices", "Inflamación"],
    duration: "Variable",
    valuation: true
  }
];

export default function Services() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredServices = activeTab === "all" 
    ? services 
    : services.filter(s => s.category === activeTab);

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-4">
            Nuestros Servicios
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-secondary mb-6">
            Terapias diseñadas para ti
          </h2>
          <p className="text-muted-foreground text-lg">
            Cada sesión es un espacio seguro. Selecciona el enfoque que necesitas o contáctanos para asesorarte.
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full mb-12" onValueChange={setActiveTab}>
          <div className="flex justify-center mb-8">
            <TabsList className="bg-muted p-1 rounded-full h-auto flex flex-wrap justify-center gap-1 md:gap-0">
              <TabsTrigger value="all" className="rounded-full px-4 md:px-6 py-2 text-xs md:text-sm data-[state=active]:bg-white data-[state=active]:shadow-sm">Todas</TabsTrigger>
              <TabsTrigger value="stress" className="rounded-full px-4 md:px-6 py-2 text-xs md:text-sm data-[state=active]:bg-white data-[state=active]:shadow-sm">Estrés & Descanso</TabsTrigger>
              <TabsTrigger value="body" className="rounded-full px-4 md:px-6 py-2 text-xs md:text-sm data-[state=active]:bg-white data-[state=active]:shadow-sm">Bienestar Corporal</TabsTrigger>
              <TabsTrigger value="digestive" className="rounded-full px-4 md:px-6 py-2 text-xs md:text-sm data-[state=active]:bg-white data-[state=active]:shadow-sm">Digestivo</TabsTrigger>
              <TabsTrigger value="pain" className="rounded-full px-4 md:px-6 py-2 text-xs md:text-sm data-[state=active]:bg-white data-[state=active]:shadow-sm">Dolor & Recuperación</TabsTrigger>
            </TabsList>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="h-full border-border/50 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 duration-300 flex flex-col">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                       <Badge variant="outline" className="font-normal text-muted-foreground bg-gray-50">
                         {service.duration}
                       </Badge>
                       {service.valuation && (
                         <Badge className="bg-accent text-white hover:bg-accent/90">
                           Valoración Previa
                         </Badge>
                       )}
                    </div>
                    <CardTitle className="text-xl font-bold text-secondary">{service.title}</CardTitle>
                    <CardDescription className="text-base mt-2">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <div className="space-y-3">
                      <p className="text-sm font-semibold text-secondary/80">Ideal si sientes:</p>
                      <ul className="space-y-2">
                        {service.idealFor.map((item, i) => (
                          <li key={i} className="flex items-center text-sm text-muted-foreground">
                            <CheckCircle2 className="w-4 h-4 text-primary mr-2 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                      {service.note && (
                        <div className="mt-4 flex items-start gap-2 text-xs text-amber-600 bg-amber-50 p-2 rounded">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{service.note}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="pt-4 border-t border-border/40">
                    <Button 
                      className="w-full bg-secondary hover:bg-secondary/90 text-white group"
                      onClick={() => window.open(`https://wa.me/593982083340?text=Hola, me interesa reservar una sesión de ${service.title}`, "_blank")}
                    >
                      <MessageCircle className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                      Reservar
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </Tabs>

        <div className="mt-16 text-center bg-muted/30 rounded-2xl p-8 max-w-4xl mx-auto border border-border/50">
          <p className="text-muted-foreground flex items-center justify-center gap-2">
            <AlertCircle className="w-5 h-5 text-primary" />
            <span className="font-medium text-secondary">Nota Importante:</span> 
            Estas terapias son complementarias y no sustituyen atención médica.
          </p>
        </div>
      </div>
    </section>
  );
}
