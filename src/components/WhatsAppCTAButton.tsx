import { useState, ReactNode } from "react";
import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import WhatsAppQuizDialog from "./LazyWhatsAppQuizDialog";
import { cn } from "@/lib/utils";
import { trackWhatsApp, trackQuizOpen } from "@/lib/track";

type ButtonProps = React.ComponentProps<typeof Button>;

interface WhatsAppCTAButtonProps {
  defaultService?: string;
  defaultCity?: string;
  defaultNeighborhood?: string;
  label?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
  noticeClassName?: string;
  containerClassName?: string;
  icon?: ReactNode;
  showNotice?: boolean;
  fullWidth?: boolean;
}

/**
 * Botão padrão para qualquer CTA de WhatsApp do site.
 * - Abre o quiz de 3 etapas (popup responsivo)
 * - Mostra microcopy de aceite dos Termos abaixo do botão
 * - Garante que o aceite seja registrado antes do redirecionamento
 */
const WhatsAppCTAButton = ({
  defaultService,
  defaultCity,
  defaultNeighborhood,
  label = "Chamar no WhatsApp",
  variant = "whatsapp",
  size = "lg",
  className,
  noticeClassName,
  containerClassName,
  icon,
  showNotice = true,
  fullWidth = false,
}: WhatsAppCTAButtonProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn("flex flex-col items-center gap-1.5", fullWidth && "w-full", containerClassName)}>
      <Button
        variant={variant}
        size={size}
        className={cn("gap-2 cta-shine", fullWidth && "w-full", className)}
        onClick={() => {
          trackWhatsApp({
            surface: "cta_button",
            label,
            service: defaultService,
            city: defaultCity,
            neighborhood: defaultNeighborhood,
          });
          trackQuizOpen({
            surface: "cta_button",
            label,
            service: defaultService,
            city: defaultCity,
            neighborhood: defaultNeighborhood,
          });
          setOpen(true);
        }}
      >
        {icon ?? <MessageCircle className="h-5 w-5" />}
        {label}
      </Button>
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