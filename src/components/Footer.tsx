import { useState } from "react";
import { Link } from "@/lib/router-compat";
import MidiaKitDownloadButton from "@/components/MidiaKitDownloadButton";
import { CalendarCheck, MapPin, MessageCircle, Clock, Shield, Award, Instagram, Facebook } from "lucide-react";
import logo from "@/assets/logo.webp";
import WhatsAppQuizDialog from "./LazyWhatsAppQuizDialog";
import { trackCommunity } from "@/lib/track";

interface FooterProps {
  /** Experiência de campanha: sem CTA de WhatsApp; CTA leva ao funil. */
  hideWhatsAppCtas?: boolean;
  funnelHref?: string;
}

const Footer = ({ hideWhatsAppCtas = false, funnelHref = "/orcamento-quiz" }: FooterProps) => {
  const [waOpen, setWaOpen] = useState(false);
  const [waService, setWaService] = useState<string | undefined>(undefined);

  const openWa = (service?: string) => {
    setWaService(service);
    setWaOpen(true);
  };

  /**
   * Move o foco visivelmente para a seção alvo após o smooth scroll,
   * sem sobrepor o sticky header no mobile.
   */
  const handleAnchorClick =
    (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      el.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
      // foco acessível: torna a seção focável temporariamente
      const prevTabIndex = el.getAttribute("tabindex");
      el.setAttribute("tabindex", "-1");
      window.setTimeout(() => {
        el.focus({ preventScroll: true });
        if (prevTabIndex === null) el.removeAttribute("tabindex");
      }, reduceMotion ? 0 : 450);
      // atualiza hash sem disparar novo scroll
      history.replaceState(null, "", `#${id}`);
    };

  const quickServices = [
    "Elétrica",
    "Hidráulica",
    "Pintura",
    "Marido de Aluguel",
    "Assistência Técnica",
    "TI & Informática",
  ];
  const services = [
    { href: "/eletrica", label: "Elétrica" },
    { href: "/hidraulica", label: "Hidráulica" },
    { href: "/pintura", label: "Pintura" },
    { href: "/marido-de-aluguel", label: "Marido de Aluguel" },
    { href: "/informatica", label: "TI & Informática" },
    { href: "/cftv", label: "CFTV & Segurança" },
    { href: "/alarmes-pilar", label: "Alarmes" },
    { href: "/interfones", label: "Interfones" },
    { href: "/drywall", label: "Drywall" },
    { href: "/fechaduras", label: "Fechaduras" },
    { href: "/ar-condicionado", label: "Ar-condicionado" },
    { href: "/comunidade", label: "Faça parte da comunidade" },
    { href: "/tabela-de-precos", label: "Tabela de preços" },
    { href: "/contato", label: "Agendar Serviço" },
  ];

  const locations = [
    { href: "/curitiba", label: "Curitiba" },
    { href: "/sao-jose-dos-pinhais", label: "São José dos Pinhais" },
    { href: "/pinhais", label: "Pinhais" },
    { href: "/colombo", label: "Colombo" },
    { href: "/araucaria", label: "Araucária" },
  ];

  const b2b = [
    { href: "/facilities", label: "Facilities (B2B)" },
    { href: "/facilities/condominios", label: "Condomínios" },
    { href: "/facilities/imobiliarias", label: "Imobiliárias" },
    { href: "/facilities/alto-padrao", label: "Alto padrão" },
    { href: "/garantias", label: "Garantias 1–30 anos" },
    { href: "/facilities/cases", label: "Cases prediais" },
    { href: "/facilities/abrir-chamado", label: "Abrir chamado B2B" },
    { href: "/chamado/consulta", label: "Consultar status" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* CTA Section */}
      <div id="chame-agora" className="bg-secondary py-5 scroll-mt-20">
        <div className="container text-center">
          <h3 className="font-display text-lg md:text-2xl font-bold text-secondary-foreground mb-2">
            Precisa de um serviço? Chame agora!
          </h3>
          <p className="text-secondary-foreground/80 mb-3 text-xs md:text-sm">
            {hideWhatsAppCtas ? (
              <>
                Mínimo/visita <strong>R$ 99,99</strong> (até 20 minutos) · orçamento grátis
                por escrito após o cadastro
              </>
            ) : (
              <>
                Serviços a partir de <strong>R$ 99,99</strong> (até 30 minutos)
              </>
            )}
          </p>
          {hideWhatsAppCtas ? (
            <Link
              to={funnelHref}
              className="cta-shine inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-display font-bold text-sm md:text-base shadow-lg transition-all hover:scale-105"
            >
              <CalendarCheck className="h-5 w-5" />
              <span>Pedir orçamento pelo cadastro</span>
            </Link>
          ) : (
            <button
              onClick={() => openWa()}
              className="cta-shine inline-flex items-center gap-2 bg-[#0d7a56] text-primary-foreground px-6 py-3 rounded-xl font-display font-bold text-sm md:text-base shadow-lg hover:bg-[#075E54] transition-all hover:scale-105"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Solicitar contato pelo WhatsApp</span>
            </button>
          )}
          {/* Chips de serviço — pré-seleciona o serviço no quiz */}
          {!hideWhatsAppCtas && (
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {quickServices.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => openWa(s)}
                className="text-[11px] md:text-xs bg-secondary-foreground/10 hover:bg-secondary-foreground/20 text-secondary-foreground px-3 py-1.5 rounded-full transition-colors border border-secondary-foreground/15"
              >
                {s}
              </button>
            ))}
          </div>
          )}
          <p className="text-secondary-foreground text-xs mt-2">
            Ao prosseguir você aceita os{" "}
            <Link to="/termos-orcamento-pre-aprovado" className="underline font-semibold">
              Termos e Condições
            </Link>{" "}
            e a{" "}
            <Link to="/politica-de-privacidade" className="underline font-semibold">
              Política de Privacidade
            </Link>{" "}
            ·{" "}
            <Link to="/excluir-meus-dados" className="underline font-semibold">
              Excluir meus dados
            </Link>{" "}
            ·{" "}
            <Link to="/termos-de-uso" className="underline font-semibold">
              Termos de Uso
            </Link>{" "}
            ·{" "}
            <Link to="/politica-de-cookies-e-anuncios" className="underline font-semibold">
              Cookies e Anúncios
            </Link>{" "}
            ·{" "}
            <Link to="/status-anuncios" className="underline font-semibold">
              Status de anúncios
            </Link>{" "}
            ·{" "}
            <Link to="/sobre" className="underline font-semibold">
              Sobre nós
            </Link>{" "}
            ·{" "}
            <Link to="/publicidade" className="underline font-semibold">
              Publicidade e patrocínio
            </Link>.
          </p>
          <p className="mt-2 flex flex-wrap items-center justify-center gap-3 text-xs text-secondary-foreground">
            <Link to="/areas-atendidas" className="underline font-semibold">
              Áreas atendidas
            </Link>
            <Link to="/diretorio-de-localidades" className="underline font-semibold">
              Diretório de localidades
            </Link>
            <Link to="/ajuda-urgente" className="underline font-semibold">
              Ajuda urgente agora
            </Link>
            <Link to="/precos-e-politicas" className="underline font-semibold">
              Preços e políticas
            </Link>
            <Link to="/mapa-do-site" className="underline font-semibold">
              Mapa do site
            </Link>
            <Link to="/modelos-whatsapp" className="underline font-semibold">
              Modelos de mensagem
            </Link>
            <Link to="/como-escolher-tecnico-preco-prazo" className="underline font-semibold">
              Como escolher o técnico
            </Link>
            <MidiaKitDownloadButton surface="footer_midiakit" label="Mídia kit (PDF)" className="text-xs" />
          </p>
          {/* Atalhos do site */}
          <nav className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-secondary-foreground/80">
            <a href="/#servicos" onClick={handleAnchorClick("servicos")} className="hover:underline focus:outline-hidden focus-visible:ring-2 focus-visible:ring-secondary-foreground/60 rounded px-1">Serviços</a>
            <span aria-hidden>·</span>
            <a href="/#regioes" onClick={handleAnchorClick("regioes")} className="hover:underline focus:outline-hidden focus-visible:ring-2 focus-visible:ring-secondary-foreground/60 rounded px-1">Áreas de atuação</a>
            <span aria-hidden>·</span>
            <a href="/#faq" onClick={handleAnchorClick("faq")} className="hover:underline focus:outline-hidden focus-visible:ring-2 focus-visible:ring-secondary-foreground/60 rounded px-1">Dúvidas</a>
            <span aria-hidden>·</span>
            <a href="#chame-agora" onClick={handleAnchorClick("chame-agora")} className="hover:underline focus:outline-hidden focus-visible:ring-2 focus-visible:ring-secondary-foreground/60 rounded px-1">Chame agora</a>
          </nav>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-3">
              <img
                src={logo}
                alt="Mestre dos Serviços"
                className="h-16 md:h-20 w-auto object-contain bg-background rounded-lg p-2"
                width={280}
                height={96}
                loading="lazy"
                decoding="async"
              />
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
            {/* Redes sociais */}
            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://www.instagram.com/mestresDosServicos"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @mestresDosServicos"
                className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-primary-foreground/10 hover:bg-secondary hover:text-secondary-foreground transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com/mestresDosServicos"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook @mestresDosServicos"
                className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-primary-foreground/10 hover:bg-secondary hover:text-secondary-foreground transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <span className="text-xs text-primary-foreground/60">@mestresDosServicos</span>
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
                    onClick={
                      service.href === "/comunidade"
                        ? () => trackCommunity({ surface: "footer", label: "footer_link" })
                        : undefined
                    }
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

          {/* B2B / Facilities */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Para Empresas</h4>
            <ul className="space-y-2">
              {b2b.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-primary-foreground/80 hover:text-secondary transition-colors text-sm"
                  >
                    {item.label}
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
                <CalendarCheck className="h-4 w-4 text-secondary" />
                {hideWhatsAppCtas ? (
                  <Link to={funnelHref} className="hover:text-secondary transition-colors text-left">
                    Pedir orçamento pelo cadastro
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => openWa()}
                    className="hover:text-secondary transition-colors text-left"
                  >
                    Solicitar contato
                  </button>
                )}
              </li>
              {!hideWhatsAppCtas && (
                <li className="flex items-center gap-3 text-sm">
                  <MessageCircle className="h-4 w-4 text-secondary" />
                  <button
                    type="button"
                    onClick={() => openWa()}
                    className="hover:text-secondary transition-colors text-left"
                  >
                    WhatsApp (via quiz)
                  </button>
                </li>
              )}
              <li className="flex items-center gap-3 text-sm">
                <MessageCircle className="h-4 w-4 text-secondary" />
                <span>Atendimento 100% pela triagem guiada</span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="h-4 w-4 text-secondary mt-0.5" />
                <span>Curitiba, RM e parceiros em todo o Brasil</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Clock className="h-4 w-4 text-secondary" />
                <span>{hideWhatsAppCtas ? "Praticamente 24h, com agendamento" : "Seg-Sáb: 8h às 18h"}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/20 mt-6 pt-5 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} Mestre dos Serviços. Todos os direitos reservados.
          </p>
          <p className="text-primary-foreground/75 text-xs mt-2">
            www.mestredosservicos.com.br
          </p>
          {/* Disclaimer CDC */}
          <p className="text-primary-foreground/70 text-xs mt-4 max-w-2xl mx-auto leading-relaxed">
            Avisos de atividade exibidos com base em volume médio de solicitações e dados agregados. 
            Disponibilidade de profissionais sujeita a confirmação. Preços e prazos variam conforme 
            o serviço solicitado e podem ser consultados previamente sem compromisso.
          </p>
        </div>
      </div>
      {!hideWhatsAppCtas && (
      <WhatsAppQuizDialog
        key={waService || "geral"}
        open={waOpen}
        onOpenChange={setWaOpen}
        defaultService={waService}
      />
      )}
    </footer>
  );
};

export default Footer;
