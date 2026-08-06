import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import { cn } from "@/lib/utils";

interface Props {
  title: string;
  description: string;
  label: string;
  service: string;
  className?: string;
}

/** Chamada empresarial intermediária, usando a triagem central existente. */
const BusinessInlineCTA = ({ title, description, label, service, className }: Props) => (
  <aside className={cn("rounded-2xl border border-border bg-muted/40 p-6 md:flex md:items-center md:justify-between md:gap-6", className)}>
    <div className="mb-4 md:mb-0">
      <p className="font-display text-lg font-bold text-foreground">{title}</p>
      <p className="text-sm text-muted-foreground max-w-xl">{description}</p>
    </div>
    <WhatsAppCTAButton placement="mid" size="lg" label={label} defaultService={service} defaultCity="Curitiba" />
  </aside>
);

export default BusinessInlineCTA;
