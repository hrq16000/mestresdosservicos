import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QUICK_CHECKLISTS, generateQuickChecklistPdf } from "@/lib/quickChecklistPdf";
import { trackPdfDownload } from "@/lib/track";
import { cn } from "@/lib/utils";

interface Props {
  /** Slug do checklist em QUICK_CHECKLISTS (ex: "notebook-nao-liga"). */
  slug: keyof typeof QUICK_CHECKLISTS | string;
  surface: string;
  className?: string;
}

/**
 * Bloco com o resumo do checklist rápido do sintoma + download em PDF
 * (jsPDF carregado sob demanda). Rastreia o download no GA4.
 */
const QuickChecklistDownload = ({ slug, surface, className }: Props) => {
  const data = QUICK_CHECKLISTS[slug];
  const [loading, setLoading] = useState(false);
  if (!data) return null;

  const handle = async () => {
    trackPdfDownload({ surface, label: `checklist_${data.slug}`, category: "informatica" });
    setLoading(true);
    try {
      await generateQuickChecklistPdf(data.slug);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className={cn("rounded-2xl border border-border bg-card p-5 md:p-6", className)}
      aria-labelledby={`checklist-${data.slug}`}
    >
      <h2 id={`checklist-${data.slug}`} className="font-display text-xl md:text-2xl font-bold mb-2">
        Checklist rápido — {data.titulo}
      </h2>
      <p className="text-sm text-foreground/80 max-w-[68ch] mb-4">{data.resumo}</p>
      <ul className="grid gap-2 sm:grid-cols-2 mb-5">
        {data.itens.slice(0, 6).map((i) => (
          <li key={i.t} className="text-sm text-foreground/85 flex gap-2">
            <span aria-hidden="true" className="text-secondary">✓</span>
            <span>
              <strong className="font-semibold text-foreground">{i.t}:</strong> {i.d}
            </span>
          </li>
        ))}
      </ul>
      <Button onClick={handle} disabled={loading} variant="secondary" className="gap-2">
        {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Download className="h-4 w-4" aria-hidden="true" />}
        {loading ? "Gerando PDF…" : "Baixar checklist em PDF"}
      </Button>
    </section>
  );
};

export default QuickChecklistDownload;
