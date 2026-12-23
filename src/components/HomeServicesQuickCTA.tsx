import { ArrowUpRight, Zap, Droplets, PaintBucket, Wrench, Monitor, Camera, Armchair, Cpu } from "lucide-react";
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
      id="home-servicos-rapidos"
      data-cta="home-quick-services"
      aria-label="Serviços com preço fixo a partir de R$ 99,99"
      className="scroll-mt-32 py-6 md:py-12 bg-background"
    >
      <div className="container">
        <div className="mb-5 md:mb-7">
          <h2 className="font-display text-xl md:text-3xl font-bold text-foreground mb-1 md:mb-2">
            Qual serviço você precisa <span className="text-primary">agora</span>?
          </h2>
          <p className="text-muted-foreground text-sm md:text-base">
            Toque e fale direto no WhatsApp — atendimento em até 30 min
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-px overflow-hidden rounded-xl border border-border bg-border">
          {SERVICES.map(({ label, icon: Icon, message }) => {
            const href = `https://wa.me/5541997452053?text=${encodeURIComponent(message)}`;
            return (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsApp({ surface: "home_quick_services", label, service: label })}
                className="group flex min-h-[76px] min-w-0 items-center gap-2 bg-card px-3 py-3 md:px-4 text-left hover:bg-secondary/10 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
              >
                <div className="h-9 w-9 shrink-0 rounded-lg bg-secondary/15 flex items-center justify-center">
                  <Icon className="h-3.5 w-3.5 md:h-[18px] md:w-[18px] text-primary" />
                </div>
                <span className="min-w-0 flex-1 text-xs md:text-sm font-semibold text-foreground leading-snug">
                  {label}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-primary motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 transition-transform duration-150" aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomeServicesQuickCTA;
