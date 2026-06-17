import { MessageCircle, Copy, Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { TriagemMessageBuilt } from "@/lib/triagemMessage";

interface Props {
  built: TriagemMessageBuilt;
  mediaCount: number;
}

/**
 * Mostra ao cliente a mensagem EXATA que será enviada ao WhatsApp,
 * incluindo nome, telefone, equipamento, defeito, prazo e mídias.
 * Acessível: heading h3, foco visível em botão de copiar.
 */
export const WhatsAppMessagePreview = ({ built, mediaCount }: Props) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(built.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  };

  return (
    <section
      aria-labelledby="wa-preview-title"
      className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4"
    >
      <div className="flex items-center justify-between gap-3 mb-2">
        <h3
          id="wa-preview-title"
          className="inline-flex items-center gap-2 text-sm font-semibold text-foreground"
        >
          <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          Prévia da mensagem do WhatsApp
        </h3>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={handleCopy}
          aria-label="Copiar prévia da mensagem"
          className="h-8"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 mr-1" /> Copiado
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 mr-1" /> Copiar
            </>
          )}
        </Button>
      </div>
      <p className="text-xs text-muted-foreground mb-2">
        Esta é exatamente a mensagem que abrirá no WhatsApp ({mediaCount}{" "}
        {mediaCount === 1 ? "mídia anexada" : "mídias anexadas"}).
      </p>
      <pre
        className="whitespace-pre-wrap text-xs leading-relaxed text-foreground bg-background/70 rounded-lg p-3 max-h-72 overflow-auto border border-border/50"
        tabIndex={0}
        aria-label="Conteúdo da mensagem do WhatsApp"
      >
        {built.text}
      </pre>
    </section>
  );
};

export default WhatsAppMessagePreview;