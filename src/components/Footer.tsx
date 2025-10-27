import { Phone, Mail, MapPin, Clock } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Início", href: "#hero" },
    { label: "Sobre", href: "#about" },
    { label: "Serviços", href: "#services" },
    { label: "Contato", href: "#contact" },
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo e Descrição */}
          <div>
            <img src={logo} alt="MR CENTRIFUGAS" className="h-16 w-auto mb-4" />
            <p className="text-secondary-foreground/80 text-sm leading-relaxed">
              Especialistas em manutenção técnica industrial de centrífugas e decanters com mais de 25 anos de experiência.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="font-bold text-lg mb-4">Links rápidos</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-secondary-foreground/80 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <Phone className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                <a href="tel:1156606930" className="text-secondary-foreground/80 hover:text-primary transition-colors">
                  (11) 5660-6930
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Mail className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                <a href="mailto:contato@mrcentrifugas.com.br" className="text-secondary-foreground/80 hover:text-primary transition-colors break-all">
                  contato@mrcentrifugas.com.br
                </a>
              </li>
            </ul>
          </div>

          {/* Horário e Endereço */}
          <div>
            <h3 className="font-bold text-lg mb-4">Localização</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <MapPin className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                <span className="text-secondary-foreground/80">
                  Rua Manuel de Teffé, 417<br />
                  Interlagos, São Paulo - SP
                </span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Clock className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                <span className="text-secondary-foreground/80">
                  Segunda a sexta<br />
                  08:00 às 18:00
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-secondary-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-secondary-foreground/60">
            <p>
              © {currentYear} MR CENTRIFUGAS. Todos os direitos reservados.
            </p>
            <p>
              CNPJ: 26.672.920/0001-40
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
