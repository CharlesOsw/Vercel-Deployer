import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

export default function Reservations() {
  const [formData, setFormData] = useState({
    name: "",
    service: "",
    mode: "",
    date: "",
    phone: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to backend.
    // For now, let's construct a WhatsApp message.
    
    const message = `Hola BioTerapias, quisiera reservar una cita:%0A%0A👤 Nombre: ${formData.name}%0A💆 Servicio: ${formData.service || 'Por definir'}%0A📍 Modalidad: ${formData.mode || 'Consultorio'}%0A📅 Fecha preferida: ${formData.date}%0A📱 Teléfono: ${formData.phone}`;
    
    window.open(`https://wa.me/593982083340?text=${message}`, "_blank");
    
    toast({
      title: "Redirigiendo a WhatsApp...",
      description: "Continúa tu reserva enviando el mensaje pre-cargado.",
    });
  };

  return (
    <section id="reservations" className="py-20 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-4">
                Agenda tu Cita
              </div>
              <h2 className="text-4xl font-heading font-bold text-secondary mb-4">
                Tu bienestar comienza con una decisión.
              </h2>
              <p className="text-muted-foreground text-lg">
                Reserva de forma sencilla. Puedes llenar el formulario para generar tu mensaje o contactarnos directamente.
              </p>
            </div>

            <div className="space-y-6">
              <Card className="border-none shadow-md">
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-secondary text-lg">WhatsApp Directo</h3>
                    <p className="text-muted-foreground text-sm mb-2">Respuesta rápida en horarios de atención</p>
                    <Button 
                      variant="outline" 
                      className="border-green-600 text-green-600 hover:bg-green-50"
                      onClick={() => window.open("https://wa.me/593982083340", "_blank")}
                    >
                      Chat 0982083340
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-md">
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-secondary text-lg">Ubicación</h3>
                    <p className="text-muted-foreground text-sm">
                      Quito, Sector Caupicho<br/>
                      Calle E5 y S52B (a 2 cuadras de la iglesia)
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Form */}
          <Card className="border-border/50 shadow-xl overflow-hidden">
            <div className="h-2 bg-primary w-full"></div>
            <CardHeader>
              <CardTitle>Solicitar Reserva</CardTitle>
              <CardDescription>Completa tus datos y te llevaremos a WhatsApp para confirmar.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre Completo</Label>
                  <Input 
                    id="name" 
                    placeholder="Tu nombre" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Servicio</Label>
                    <Select onValueChange={(val) => setFormData({...formData, service: val})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Biomagnetismo">Biomagnetismo</SelectItem>
                        <SelectItem value="Terapia Emocional">Terapia Emocional</SelectItem>
                        <SelectItem value="Detox Ionico">Detox Iónico</SelectItem>
                        <SelectItem value="Limpieza Intestinal">Limpieza Intestinal</SelectItem>
                        <SelectItem value="Otro">Otro / Asesoría</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Modalidad</Label>
                    <Select onValueChange={(val) => setFormData({...formData, mode: val})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Consultorio">En Consultorio</SelectItem>
                        <SelectItem value="Domicilio">A Domicilio</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Fecha Tentativa</Label>
                    <Input 
                      id="date" 
                      type="date" 
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="phone">Teléfono</Label>
                    <Input 
                      id="phone" 
                      type="tel" 
                      placeholder="099..." 
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white text-lg py-6 mt-4">
                  <Send className="w-4 h-4 mr-2" />
                  Confirmar en WhatsApp
                </Button>
                
                <p className="text-xs text-center text-muted-foreground mt-2">
                  No pedimos pagos online. Todo se coordina personalmente.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
