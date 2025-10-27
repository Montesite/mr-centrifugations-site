import { Target, Eye, Award, History } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Nossa missão",
      description: "Fornecer soluções completas e inovadoras para manutenção e fabricação de peças para centrífugas e decanters industriais, garantindo a máxima eficiência e durabilidade dos equipamentos de nossos clientes."
    },
    {
      icon: Eye,
      title: "Nossa visão",
      description: "Ser referência nacional em soluções para centrífugas industriais, reconhecida pela qualidade, inovação e compromisso com o cliente."
    },
    {
      icon: Award,
      title: "Nossos valores",
      description: "Qualidade, compromisso, inovação, transparência e respeito são os princípios que guiam nosso trabalho e relacionamento com clientes."
    },
    {
      icon: History,
      title: "Nossa história",
      description: "A MR Centrifugas iniciou suas atividades em 2016, direcionada pelo nosso CEO, Marcelo Rezende, que possui mais de 25 anos de experiência no ramo industrial. Estamos localizados na Zona Sul de São Paulo, na região de Interlagos, onde realizamos as manutenções solicitadas pelos nossos clientes após uma visita técnica à organização ou envio de seus equipamentos."
    }
  ];

  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Sobre a MR Centrifugas
          </h2>
          <p className="text-lg text-muted-foreground">
            Conheça mais sobre nossa trajetória, missão e valores que nos tornam referência no mercado
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {values.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group p-8 bg-card rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-lg hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-3 text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
