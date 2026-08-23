import { useState, useEffect, ReactNode } from "react";
import { Link } from "@/lib/router-compat";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import WhatsAppQuizDialog from "./LazyWhatsAppQuizDialog";
import { cn } from "@/lib/utils";
import { trackWhatsApp, trackQuizOpen } from "@/lib/track";
import { startingCopyFor } from "@/config/serviceStartingCopy";

type ButtonProps = React.ComponentProps<typeof Button>;

/**
 * Posicionamento do CTA na página — controla o texto exibido
 * (curto/longo) e a intensidade visual do halo.
 * - "hero": topo da página (texto longo, glow forte)
 * - "mid":  no meio do conteúdo (texto curto, glow padrão)
 * - "final": último CTA antes do footer (texto longo, glow forte)
 */
export type CTAPlacement = "hero" | "mid" | "final";

const PLACEMENT_DEFAULTS: Record<CTAPlacement, { label: string }> = {
  hero:  { label: "Solicitar contato pelo WhatsApp" },
  mid:   { label: "Agendar via WhatsApp" },
  final: { label: "Solicitar contato pelo WhatsApp" },
};

/**
 * Inferência de "page glow" a partir do pathname — usado para variar
 * cor + velocidade do halo do CTA por contexto. Mantém a UX consistente
 * sem exigir prop em cada call site.
 */
const inferPageGlow = (pathname: string): string => {
  const p = pathname.toLowerCase();
  if (p.includes("premium") || p.includes("macbook") || p.includes("iphone") || p.includes("placa-de-video")) return "premium";
  if (p.includes("eletrica") || p.includes("eletricista")) return "eletrica";
  if (p.includes("hidraulic") || p.includes("encanador")) return "hidraulica";
  if (p.includes("pintura") || p.includes("pintor")) return "pintura";
  if (p.includes("informatica") || p.includes("formatacao") || p.includes("notebook") || p.includes("rede-wifi") || p.includes("backup") || p.includes("recuperacao")) return "informatica";
  if (p.includes("cftv") || p.includes("camera") || p.includes("alarme")) return "cftv";
  if (p.includes("marido")) return "marido";
  if (p.includes("montagem")) return "montagem";
  if (p.includes("conserto") || p.includes("equipament") || p.includes("videogame") || p.includes("tv-")) return "equipamentos";
  return "local";
};

interface WhatsAppCTAButtonProps {
  defaultService?: string;
  defaultCity?: string;
  defaultNeighborhood?: string;
  /** Tipo de equipamento (TV, Notebook, Câmera, Geladeira…) — propagado para tracking. */
  equipmentType?: string;
  label?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
  noticeClassName?: string;
  /** Override de cor do microcopy de valor inicial ("price hint"). Sem override
   *  ele herda o --foreground do ancestral — em seções escuras (bg-hero) fica
   *  ilegível. Passe text-primary-foreground/80 nesses contextos. */
  priceHintClassName?: string;
  containerClassName?: string;
  icon?: ReactNode;
  showNotice?: boolean;
  fullWidth?: boolean;
  /** Posição do CTA na página — controla label padrão + intensidade do halo. */
  placement?: CTAPlacement;
  /** Sobrescreve manualmente a cor de glow. Se ausente, é inferido pela rota. */
  pageGlow?: string;
  /** Sobrescreve a "surface" usada nos eventos de tracking. Default: "cta_button". */
  surface?: string;
  /**
   * Exibe o microcopy de valor inicial + janela de atendimento do serviço.
   * Ativo por padrão sempre que `defaultService` casar com o catálogo.
   */
  showPriceHint?: boolean;
}

/**
 * Botão padrão para qualquer CTA de WhatsApp do site.
 * - Abre o quiz de 3 etapas (popup responsivo)
 * - Mostra microcopy de aceite dos Termos abaixo do botão
 * - Garante que o aceite seja registrado antes do redirecionamento
 * - Halo (glow pulse) varia automaticamente conforme a rota atual
 */
const WhatsAppCTAButton = ({
  defaultService,
  defaultCity,
  defaultNeighborhood,
  equipmentType,
  label,
  variant = "whatsapp",
  size = "lg",
  className,
  noticeClassName,
  priceHintClassName,
  containerClassName,
  icon,
  showNotice = false,
  showPriceHint = true,
  fullWidth = false,
  placement = "hero",
  pageGlow,
  surface = "cta_button",
}: WhatsAppCTAButtonProps) => {
  const [open, setOpen] = useState(false);
  const resolvedLabel = label ?? PLACEMENT_DEFAULTS[placement].label;

  // Aplica data-page-glow no <html> (uma vez por mount) para que o CSS
  // possa selecionar a variante correta sem precisar de prop em todo lugar.
  useEffect(() => {
    if (typeof document === "undefined") return;
    const glow = pageGlow || inferPageGlow(window.location.pathname);
    const root = document.documentElement;
    if (!root.dataset.pageGlow) root.dataset.pageGlow = glow;
  }, [pageGlow]);

  const priceHint = startingCopyFor(defaultService);

  return (
    <div className={cn("group flex max-w-full flex-col items-center gap-1.5", fullWidth && "w-full", containerClassName)}>
      <Button
        variant={variant}
        size={size}
        data-testid="whatsapp-cta-button"
        data-cta-placement={placement}
        className={cn(
          // max-w-full + wrap evitam overflow horizontal em telas de 360/390px,
          // onde o rótulo longo do CTA estourava a viewport.
          "gap-2 cta-shine cta-glow interactive max-w-full whitespace-normal text-balance h-auto min-h-11 py-3",
          placement === "mid" && "shadow-md",
          fullWidth && "w-full",
          className
        )}

        onClick={() => {
          trackWhatsApp({
            surface,
            label: resolvedLabel,
            service: defaultService,
            city: defaultCity,
            neighborhood: defaultNeighborhood,
            equipmentType,
            placement,
          });
          trackQuizOpen({
            surface,
            label: resolvedLabel,
            service: defaultService,
            city: defaultCity,
            neighborhood: defaultNeighborhood,
            equipmentType,
            placement,
          });
          setOpen(true);
        }}
      >
        {icon ?? <MessageCircle className="h-5 w-5 shrink-0" />}
        <span className="min-w-0">{resolvedLabel}</span>
      </Button>
      {showPriceHint && priceHint && (
        <p
          className={cn(
            // Cor explícita (token) em vez de herdar o --foreground do ancestral:
            // em seções escuras a herança deixava o texto ilegível. `cn` usa
            // tailwind-merge, então `priceHintClassName` sempre vence o padrão.
            // Chip com superfície própria (bg-card opaco): garante contraste AA
            // em qualquer seção — clara, escura (bg-hero) ou amarela — sem
            // depender do que o ancestral define. Hover/focus/loading apenas
            // reforçam a superfície (ver [data-price-hint] em styles.css).
            "text-[11px] leading-tight text-center max-w-xs rounded-md bg-card px-2 py-0.5 text-card-foreground shadow-sm",
            priceHintClassName
          )}
          data-testid="cta-price-hint"
          data-price-hint="true"
          data-loading={open ? "true" : "false"}
        >
          {priceHint.line}. Valor final varia conforme complexidade, deslocamento e materiais.
        </p>
      )}

      {showNotice && (
        <p
          className={cn(
            "text-[11px] leading-tight opacity-80 text-center max-w-xs",
            noticeClassName
          )}
        >
          Ao prosseguir você aceita os{" "}
          <Link
            to="/termos-orcamento-pre-aprovado"
            target="_blank"
            rel="noopener"
            className="underline font-medium"
          >
            Termos e Condições
          </Link>
          .
        </p>
      )}
      <WhatsAppQuizDialog
        open={open}
        onOpenChange={setOpen}
        defaultService={defaultService}
        defaultCity={defaultCity}
        defaultNeighborhood={defaultNeighborhood}
      />
    </div>
  );
};

export default WhatsAppCTAButton;