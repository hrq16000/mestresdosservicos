import { useEffect, useState } from "react";
import { QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { trackQrOpen } from "@/lib/track";

interface Props {
  /** URL final (já com UTM) que o QR deve abrir. */
  value: string;
  label?: string;
  /** contexto para o GA4: whatsapp | telefone | avaliacao */
  kind?: string;
  surface?: string;
  service?: string;
  city?: string;
  neighborhood?: string;
}

/**
 * Botão discreto que abre o QR code de um CTA (WhatsApp, ligação ou avaliação).
 * O `qrcode` é carregado sob demanda para não pesar no bundle inicial.
 */
const CtaQrCode = ({ value, label = "Abrir QR code", kind = "whatsapp", surface, service, city, neighborhood }: Props) => {
  const [open, setOpen] = useState(false);
  const [dataUrl, setDataUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!open || dataUrl) return;
    let alive = true;
    (async () => {
      try {
        const QR = (await import("qrcode")).default;
        const url = await QR.toDataURL(value, { width: 320, margin: 1, errorCorrectionLevel: "M" });
        if (alive) setDataUrl(url);
      } catch {
        /* silencioso — o link textual continua disponível */
      }
    })();
    return () => {
      alive = false;
    };
  }, [open, value, dataUrl]);

  return (
    <Popover
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        if (v) trackQrOpen({ label: kind, surface, service, city, neighborhood });
      }}
    >
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon" aria-label={label} className="min-h-11 min-w-11 shrink-0">
          <QrCode className="h-5 w-5" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-3 text-center">
        {dataUrl ? (
          <img src={dataUrl} alt={`QR code para ${label}`} width={200} height={200} className="mx-auto rounded" />
        ) : (
          <div className="h-[200px] w-[200px] animate-pulse rounded bg-muted" aria-hidden />
        )}
        <p className="mt-2 max-w-[200px] text-xs text-muted-foreground">
          Aponte a câmera do celular para abrir o atendimento.
        </p>
      </PopoverContent>
    </Popover>
  );
};

export default CtaQrCode;
