import { Zap, Droplets, PaintBucket, Wrench, Monitor, Camera, Armchair, Cpu } from "lucide-react";
import { trackWhatsApp } from "@/lib/track";

interface QuickService {
  label: string;
  icon: typeof Zap;
  page: string;
  message: string;
}

const SERVICES: QuickService[] = [
  { label: "Eletricista", icon: Zap, page: "/eletrica", message: "Olá! Preciso de um eletricista. Chuveiro, tomada, interruptor ou lâmpada: a partir de R$ 149,99 por ponto; demais mínimo R$ 300?" },
  { label: "Encanador", icon: Droplets, page: "/hidraulica", message: "Olá! Preciso de um encanador. Atende a partir de R$ 99,99 (até 20 min)?" },
  { label: "Pintor", icon: PaintBucket, page: "/pintura", message: "Olá! Preciso de pintura. Quanto fica a partir de R$ 99,99?" },
  { label: "Marido de Aluguel", icon: Wrench, page: "/marido-de-aluguel", message: "Olá! Preciso de marido de aluguel a partir de R$ 99,99 (até 20 min)." },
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
      className="py-6 md:py-12 bg-background"
    >
      <div className="container">
        <div className="text-center mb-5 md:mb-8">
          <h2 className="font-display text-xl md:text-3xl font-bold text-foreground mb-1 md:mb-2">
            Qual serviço você precisa <span className="text-primary">agora</span>?
          </h2>
          <p className="text-muted-foreground text-xs md:text-base">
            Toque e fale direto no WhatsApp — atendimento em até 20 min
          </p>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-4 gap-1.5 md:gap-2 max-w-4xl mx-auto">
          {SERVICES.map(({ label, icon: Icon, message }) => {
            const href = `https://wa.me/5541997452053?text=${encodeURIComponent(message)}`;
            return (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsApp({ surface: "home_quick_services", label, service: label })}
                className="group h-full min-h-[88px] md:min-h-[112px] flex flex-col items-center justify-center gap-1 md:gap-1.5 rounded-md md:rounded-lg border border-border/50 bg-card px-1.5 py-2 md:px-2 md:py-3 text-center hover:border-secondary/60 hover:bg-secondary/5 transition-colors"
              >
                <div className="w-7 h-7 md:w-9 md:h-9 rounded-md md:rounded-lg bg-secondary/15 flex items-center justify-center group-hover:bg-secondary/25 transition-colors">
                  <Icon className="h-3.5 w-3.5 md:h-[18px] md:w-[18px] text-primary" />
                </div>
                <span className="text-[11px] md:text-sm font-semibold text-foreground leading-tight line-clamp-2">
                  {label}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomeServicesQuickCTA;
