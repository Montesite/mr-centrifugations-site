import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      label: "Telefone",
      value: "(11) 5660-6930",
      link: "tel:1156606930"
    },
    {
      icon: Mail,
      label: "E-mail",
      value: "contato@mrcentrifugas.com.br",
      link: "mailto:contato@mrcentrifugas.com.br"
    },
    {
      icon: MapPin,
      label: "Endereço",
      value: "Rua Manuel de Teffé, 417 - Interlagos, São Paulo - SP"
    },
    {
      icon: Clock,
      label: "Horário",
      value: "Segunda a sexta das 08:00 às 18:00"
    }
  ];

  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Entre em contato
          </h2>
          <p className="text-lg text-muted-foreground">
            Estamos prontos para atender suas necessidades. Entre em contato conosco!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex items-start gap-4 p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all group"
              >
                <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-1">
                    {item.label}
                  </h3>
                  {item.link ? (
                    <a 
                      href={item.link}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-muted-foreground">{item.value}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 md:p-12 text-center max-w-4xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Solicite um orçamento sem compromisso
          </h3>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Nossa equipe está pronta para analisar suas necessidades e fornecer a melhor solução para o seu negócio
          </p>
          <Button 
            size="lg"
            variant="secondary"
            className="group bg-white text-primary hover:bg-white/90"
            asChild
          >
            <a href="https://wa.me/5511956606930">
              <Phone className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
              Falar com especialista
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
