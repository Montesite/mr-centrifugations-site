import { Wrench, Package, Settings, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const Services = () => {
  const services = [
    {
      icon: Package,
      title: "Venda de equipamentos",
      description: "Centrífugas e decanters de alta qualidade de diversas marcas, novos e seminovos, com garantia e suporte técnico completo.",
      features: ["Equipamentos novos", "Seminovos certificados", "Garantia estendida"]
    },
    {
      icon: Settings,
      title: "Aluguel de equipamentos",
      description: "Soluções flexíveis de locação para atender demandas temporárias ou projetos específicos com equipamentos revisados.",
      features: ["Contratos flexíveis", "Manutenção incluída", "Suporte técnico"]
    },
    {
      icon: Wrench,
      title: "Manutenção técnica",
      description: "Serviços especializados de manutenção preventiva e corretiva para centrífugas e decanters de qualquer marca ou procedência.",
      features: ["Manutenção preventiva", "Reparos especializados", "Visita técnica"]
    },
    {
      icon: FileText,
      title: "Orçamento completo",
      description: "Análise detalhada das necessidades do seu projeto com orçamento transparente e inclusão total de serviços e peças.",
      features: ["Orçamento detalhado", "Sem custos ocultos", "Consultoria gratuita"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Nossos serviços
          </h2>
          <p className="text-lg text-muted-foreground">
            Soluções completas para todas as necessidades do seu parque industrial
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-xl hover:-translate-y-2"
              >
                <div className="mb-4 p-4 bg-primary/10 rounded-lg w-fit group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-foreground">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Button 
            size="lg"
            className="group"
            asChild
          >
            <a href="https://wa.me/5511956606930">
              Solicitar orçamento gratuito
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
