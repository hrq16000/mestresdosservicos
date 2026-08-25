import { useEffect, useRef } from "react";
import { Link } from "@/lib/router-compat";
import type { LucideIcon } from "lucide-react";
import { prefetchRoute } from "@/lib/routePrefetch";
import {
  Zap,
  Droplet,
  Wrench,
  PaintRoller,
  Monitor,
  Armchair,
  MapPin,
  Building2,
  Sparkles,
  HelpCircle,
  BookOpen,
  Briefcase,
  Home,
  ShieldCheck,
  Camera,
  ClipboardList,
} from "lucide-react";

/**
 * Bloco de navegação cruzada ("Facilities") que interliga todas as
 * páginas-pilares: serviços, cidades, bairros, premium, FAQ e blog.
 * Renderizado em /cidades-atendidas, /bairros-atendidos e em outros
 * hubs para criar uma rede densa de links internos (SEO + UX).
 */
type FacilityLink = {
  to: string;
  label: string;
  desc: string;
  Icon: LucideIcon;
};

const FACILITIES: FacilityLink[] = [
  // Hubs B2B / Facilities (prioridade comercial)
  { to: "/facilities", label: "Facilities (B2B)", desc: "Manutenção predial, PMOC e gestão de serviços", Icon: Briefcase },
  { to: "/facilities/o-que-e-facilities", label: "O que é Facilities", desc: "Guia 2026: hard, soft, contrato e garantias", Icon: HelpCircle },
  { to: "/facilities/manutencao-predial-curitiba", label: "Manutenção predial Curitiba", desc: "Corretiva, preventiva e preditiva", Icon: Wrench },
  { to: "/facilities/zeladoria-predial-curitiba", label: "Zeladoria predial", desc: "Rotina, pequenos reparos e relatório", Icon: Sparkles },
  { to: "/facilities/condominios", label: "Condomínios", desc: "Síndicos, PMOC, plantão 24h e laudos", Icon: Building2 },
  { to: "/facilities/imobiliarias", label: "Imobiliárias", desc: "Vistoria, reparos e chave em mãos", Icon: Briefcase },
  { to: "/facilities/alto-padrao", label: "Alto padrão", desc: "Premium, sigilo e garantia estendida", Icon: Home },
  { to: "/facilities/abrir-chamado", label: "Abrir chamado B2B", desc: "Funil estilo ticket: escopo, urgência e protocolo", Icon: ClipboardList },
  { to: "/facilities/cases", label: "Cases (antes/depois)", desc: "Casos reais em Curitiba e São José dos Pinhais", Icon: Camera },
  { to: "/facilities/checklist-pmoc", label: "Checklist PMOC", desc: "Pré-cadastro para receber no lançamento", Icon: ClipboardList },
  { to: "/facilities/garantia-15-anos", label: "Garantia 15 anos", desc: "Impermeabilização NBR 15575 — escopo e critérios", Icon: ShieldCheck },
  { to: "/facilities/garantia-30-anos", label: "Garantia 30 anos", desc: "Estrutural via engenheiro CREA-PR + ART", Icon: ShieldCheck },
  { to: "/garantias", label: "Garantias 1–30 anos", desc: "Tabela CDC + NBR 15575 por categoria", Icon: ShieldCheck },
  { to: "/eletrica", label: "Eletricista", desc: "Disjuntores, tomadas, quadros e emergência 24h", Icon: Zap },
  { to: "/hidraulica", label: "Hidráulica", desc: "Vazamentos, desentupimento, caixas d'água", Icon: Droplet },
  { to: "/marido-de-aluguel", label: "Marido de aluguel", desc: "Pequenos reparos e manutenção residencial", Icon: Wrench },
  { to: "/pintura", label: "Pintura", desc: "Internas, externas e retoques", Icon: PaintRoller },
  { to: "/informatica", label: "Informática / TI", desc: "Computadores, redes, suporte empresarial", Icon: Monitor },
  { to: "/cftv", label: "CFTV / Câmeras", desc: "Instalação e manutenção de câmeras de segurança", Icon: Camera },
  { to: "/montagem-moveis", label: "Montagem de móveis", desc: "Guarda-roupas, camas, planejados", Icon: Armchair },
  { to: "/assistencia-premium", label: "Assistência Premium", desc: "Reparos avançados de Apple e GPUs", Icon: Sparkles },
  { to: "/cidades-atendidas", label: "Cidades atendidas", desc: "Curitiba, SJP, Pinhais, Colombo, Araucária…", Icon: MapPin },
  { to: "/bairros-atendidos", label: "Bairros atendidos", desc: "Mais de 100 bairros da RMC", Icon: Building2 },
  { to: "/blog", label: "Blog técnico", desc: "Guias, dicas e tutoriais", Icon: BookOpen },
  { to: "/contato", label: "FAQ e contato", desc: "Tire dúvidas e fale com a equipe", Icon: HelpCircle },
];

type Props = {
  /** Rota atual — omitida da grade para evitar auto-link redundante. */
  currentPath?: string;
  title?: string;
  subtitle?: string;
};

const FacilitiesNav = ({
  currentPath,
  title = "Explore todos os serviços e atendimentos",
  subtitle = "Navegue rapidamente entre nossos pilares, cidades e bairros — tudo conectado para você encontrar o atendimento certo em segundos.",
}: Props) => {
  const items = FACILITIES.filter((f) => f.to !== currentPath);
  const containerRef = useRef<HTMLElement | null>(null);

  // Prefetch dos chunks das rotas visíveis (IntersectionObserver) — warmup leve
  // que reduz o tempo até a próxima rota sem custo no carregamento inicial.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || !containerRef.current) return;
    const root = containerRef.current;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const path = (entry.target as HTMLElement).dataset.prefetch;
          if (path) prefetchRoute(path);
        }
      },
      { rootMargin: "200px" },
    );
    root.querySelectorAll<HTMLElement>("[data-prefetch]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [items.length]);

  return (
    <section
      ref={containerRef as unknown as React.RefObject<HTMLElement>}
      className="py-12 bg-background border-t border-border/60"
      aria-labelledby="facilities-nav-title"
      id="facilities-nav"
    >
      <div className="container">
        <header className="text-center max-w-2xl mx-auto mb-8">
          <h2 id="facilities-nav-title" className="font-display text-2xl md:text-3xl font-bold mb-2">
            {title}
          </h2>
          <p className="text-sm md:text-base text-foreground/70">{subtitle}</p>
        </header>

        <nav aria-label="Mapa de serviços, cidades e atendimentos">
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3" role="list">
            {items.map(({ to, label, desc, Icon }) => (
              <li key={to}>
                <Link
                  to={to}
                  data-prefetch={to}
                  onMouseEnter={() => prefetchRoute(to)}
                  onFocus={() => prefetchRoute(to)}
                  onTouchStart={() => prefetchRoute(to)}
                  aria-label={`${label} — ${desc}`}
                  className="group flex h-full flex-col gap-1 rounded-xl border border-border bg-card p-4 hover:border-primary/40 hover:shadow-sm transition focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex items-center gap-2">
                    <span className="inline-flex w-8 h-8 items-center justify-center rounded-lg bg-secondary/15 text-primary">
                      <Icon className="w-4 h-4" aria-hidden={true} />
                    </span>
                    <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {label}
                    </span>
                  </span>
                  <span className="text-xs text-foreground/80 leading-snug">{desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
};

export default FacilitiesNav;