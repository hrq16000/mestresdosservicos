import { ReactNode } from "react";
import { SearchCheck, AlertTriangle, ClipboardCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export type CalloutVariant = "verificamos" | "limites" | "autorizar";

const PRESETS: Record<CalloutVariant, { title: string; icon: typeof SearchCheck; classes: string }> = {
  verificamos: {
    title: "O que verificamos",
    icon: SearchCheck,
    classes: "border-secondary/40 bg-secondary/10",
  },
  limites: {
    title: "Limites técnicos",
    icon: AlertTriangle,
    classes: "border-amber-500/40 bg-amber-500/10",
  },
  autorizar: {
    title: "Antes de autorizar",
    icon: ClipboardCheck,
    classes: "border-primary/30 bg-primary/5",
  },
};

interface Props {
  variant: CalloutVariant;
  title?: string;
  children: ReactNode;
  className?: string;
}

/** Caixa editorial reutilizável para destacar conteúdo já existente na página. */
const EditorialCallout = ({ variant, title, children, className }: Props) => {
  const preset = PRESETS[variant];
  const Icon = preset.icon;
  return (
    <aside className={cn("rounded-xl border p-4 md:p-5", preset.classes, className)}>
      <p className="flex items-center gap-2 font-semibold text-foreground mb-2">
        <Icon className="h-4 w-4 text-secondary" aria-hidden />
        {title ?? preset.title}
      </p>
      <div className="text-sm text-foreground/85 leading-relaxed space-y-2">{children}</div>
    </aside>
  );
};

export default EditorialCallout;