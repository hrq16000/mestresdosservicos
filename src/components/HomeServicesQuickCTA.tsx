import { Link } from "react-router-dom";
import { Zap, Droplets, PaintBucket, Wrench, Monitor, Camera, Armchair, Cpu } from "lucide-react";
import { trackWhatsApp } from "@/lib/track";

interface QuickService {
  label: string;
  icon: typeof Zap;
  page: string;
  message: string;
}

const SERVICES: QuickService[] = [
  { label: "Eletricista", icon: Zap, page: "/eletrica", message: "Olá! Preciso de um eletricista. Atende a partir de R$ 99,99 (até 30 min)?" },
  { label: "Encanador", icon: Droplets, page: "/hidraulica", message: "Olá! Preciso de um encanador. Atende a partir de R$ 99,99 (até 30 min)?" },
  { label: "Pintor", icon: PaintBucket, page: "/pintura", message: "Olá! Preciso de pintura. Quanto fica a partir de R$ 99,99?" },
  { label: "Marido de Aluguel", icon: Wrench, page: "/marido-de-aluguel", message: "Olá! Preciso de marido de aluguel a partir de R$ 99,99 (até 30 min)." },
  { label: "Informática / TI", icon: Monitor, page: "/informatica", message: "Olá! Preciso de suporte de informática. Atende a partir de R$ 99,99?" },
  { label: "Câmeras / CFTV", icon: Camera, page: "/cftv", message: "Olá! Quero orçamento de câmeras CFTV a partir de R$ 99,99." },
  { label: "Montagem de Móveis", icon: Armchair, page: "/montagem-moveis", message: "Olá! Preciso de montagem de móveis a partir de R$ 99,99." },
  { label: "Assistência Premium", icon: Cpu, page: "/assistencia-premium", message: "Olá! Quero orçamento de reparo Apple/GPU." },
];

const HomeServicesQuickCTA = () => {
  return (
    <section
      data-cta="home-quick-services"
      aria-label="Serviços com preço fixo a partir de R$ 99,99"
      className="py-10 md:py-14 bg-background"
    >
      <div className="container">
        <div className="text-center mb-8">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
            Serviços a partir de <span className="text-primary">R$ 99,99</span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-base">
            Toque no serviço e fale agora no WhatsApp — atendimento em até 30 minutos
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-w-5xl mx-auto">
          {SERVICES.map(({ label, icon: Icon, page, message }) => {
            const href = `https://wa.me/5541997452053?text=${encodeURIComponent(message)}`;
            return (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsApp({ surface: "home_quick_services", label, service: label })}
                className="group flex flex-col items-center justify-between gap-2 rounded-xl border border-border/60 bg-card p-4 text-center hover:border-secondary/60 hover:shadow-card transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-secondary/15 flex items-center justify-center group-hover:bg-secondary/25 transition-colors">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm font-semibold text-foreground leading-tight">
                  {label}
                </span>
                <span className="text-[11px] text-muted-foreground">
                  a partir de <strong className="text-primary">R$ 99,99</strong>
                </span>
                <Link
                  to={page}
                  onClick={(e) => e.stopPropagation()}
                  className="text-[11px] text-muted-foreground/80 underline hover:text-primary"
                >
                  ver detalhes
                </Link>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomeServicesQuickCTA;
