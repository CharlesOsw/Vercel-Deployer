import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "María Fernanda T.",
    text: "Llegué con mucho estrés de espalda y el biomagnetismo me ayudó muchísimo a relajarme. El trato es muy amable y profesional.",
    stars: 5
  },
  {
    name: "Carlos E.",
    text: "Excelente servicio a domicilio. Fue muy cómodo para mi madre que no puede movilizarse fácilmente. Muy recomendados.",
    stars: 5
  },
  {
    name: "Andrea S.",
    text: "La terapia emocional me dio mucha paz. Me sentí escuchada y el ambiente es súper tranquilo.",
    stars: 5
  },
  {
    name: "Ricardo M.",
    text: "La limpieza intestinal cambió mi energía por completo. Me liberé de la pesadez crónica y ahora tengo mucha más claridad mental. Profesionales de verdad.",
    stars: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="container px-4 mx-auto text-center">
        <h2 className="text-3xl font-heading font-bold text-secondary mb-12">Lo que dicen nuestros pacientes</h2>
        
        <div className="max-w-4xl mx-auto">
          <Carousel className="w-full">
            <CarouselContent>
              {testimonials.map((t, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 p-2">
                  <Card className="h-full border-none shadow-lg bg-muted/20">
                    <CardContent className="flex flex-col items-center justify-center p-6 h-full text-center">
                      <div className="flex gap-1 mb-4">
                        {[...Array(t.stars)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <p className="text-muted-foreground italic mb-6">"{t.text}"</p>
                      <h4 className="font-bold text-secondary">{t.name}</h4>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:block">
              <CarouselPrevious />
              <CarouselNext />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
