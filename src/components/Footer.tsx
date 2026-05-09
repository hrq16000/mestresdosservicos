import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle, Clock, Shield, Award } from "lucide-react";
import logo from "@/assets/logo.jpg";
import WhatsAppQuizDialog from "./WhatsAppQuizDialog";

const Footer = () => {
  const [waOpen, setWaOpen] = useState(false);
  const services = [
    { href: "/eletrica", label: "Elétrica" },
    { href: "/hidraulica", label: "Hidráulica" },
    { href: "/pintura", label: "Pintura" },
    { href: "/marido-de-aluguel", label: "Marido de Aluguel" },
    { href: "/informatica", label: "TI & Informática" },
    { href: "/cftv", label: "CFTV & Segurança" },
    { href: "/contato", label: "Agendar Serviço" },
  ];

  const locations = [
    { href: "/curitiba", label: "Curitiba" },
    { href: "/sao-jose-dos-pinhais", label: "São José dos Pinhais" },
    { href: "/pinhais", label: "Pinhais" },
    { href: "/colombo", label: "Colombo" },
    { href: "/araucaria", label: "Araucária" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* CTA Section */}
      <div className="bg-secondary py-5">
        <div className="container text-center">
          <h3 className="font-display text-xl md:text-2xl font-bold text-secondary-foreground mb-2">
            Precisa de um serviço? Chame agora!
          </h3>
          <p className="text-secondary-foreground/80 mb-4 text-sm">
            Serviços a partir de <strong>R$ 99,99</strong> (até 30 minutos)
          </p>
          <button
            onClick={() => setWaOpen(true)}
            className="inline-flex items-center gap-2 bg-[#25D366] text-primary-foreground px-6 py-3 rounded-xl font-display font-bold text-base shadow-lg hover:bg-[#128C7E] transition-all hover:scale-105"
          >
            <MessageCircle className="h-5 w-5" />
            WhatsApp: (41) 99745-2053
          </button>
          <p className="text-secondary-foreground/70 text-xs mt-2">
            Ao prosseguir você aceita os{" "}
            <Link to="/termos-orcamento-pre-aprovado" className="underline font-semibold">
              Termos e Condições
            </Link>.
          </p>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-3">
              <img src={logo} alt="Mestre dos Serviços" className="h-12 w-12 rounded-lg" />
            </Link>
            <p className="text-primary-foreground/80 text-sm mb-3">
              Sua casa e sua empresa nas mãos dos melhores profissionais. Qualidade, segurança e atendimento rápido.
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <Shield className="h-4 w-4" />
                <span>Garantia</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <Award className="h-4 w-4" />
                <span>Qualidade</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Serviços</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    to={service.href}
                    className="text-primary-foreground/80 hover:text-secondary transition-colors text-sm"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Regiões</h4>
            <ul className="space-y-2">
              {locations.map((location) => (
                <li key={location.href}>
                  <Link
                    to={location.href}
                    className="text-primary-foreground/80 hover:text-secondary transition-colors text-sm"
                  >
                    {location.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-secondary" />
                <a href="tel:+5541997452053" className="hover:text-secondary transition-colors">
                  (41) 99745-2053
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <MessageCircle className="h-4 w-4 text-secondary" />
                <a
                  href="https://wa.me/5541997452053"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-secondary" />
                <span>contato@mestredosservicos.com.br</span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="h-4 w-4 text-secondary mt-0.5" />
                <span>Curitiba e Região Metropolitana</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Clock className="h-4 w-4 text-secondary" />
                <span>Seg-Sáb: 8h às 18h</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/20 mt-6 pt-5 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} Mestre dos Serviços. Todos os direitos reservados.
          </p>
          <p className="text-primary-foreground/70 text-sm mt-1 font-semibold">
            CNPJ: 41.723.708/0001-58
          </p>
          <p className="text-primary-foreground/40 text-xs mt-2">
            www.mestredosservicos.com.br
          </p>
          <p className="text-primary-foreground/40 text-xs mt-1">
            Última atualização: 09/05/2026
          </p>
          {/* Disclaimer CDC */}
          <p className="text-primary-foreground/30 text-xs mt-4 max-w-2xl mx-auto leading-relaxed">
            Avisos de atividade exibidos com base em volume médio de solicitações e dados agregados. 
            Disponibilidade de profissionais sujeita a confirmação. Preços e prazos variam conforme 
            o serviço solicitado e podem ser consultados previamente sem compromisso.
          </p>
        </div>
      </div>
      <WhatsAppQuizDialog open={waOpen} onOpenChange={setWaOpen} />
    </footer>
  );
};

export default Footer;
