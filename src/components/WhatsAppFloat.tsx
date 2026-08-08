import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import WhatsAppQuizDialog from "./LazyWhatsAppQuizDialog";
import { trackWhatsApp, trackPhone } from "@/lib/track";
import { isHojeAvailableBrasilia } from "@/lib/urgencyWindow";

const WhatsAppFloat = () => {
  const [open, setOpen] = useState(false);
  const [hojeOn, setHojeOn] = useState(false);
  useEffect(() => {
    setHojeOn(isHojeAvailableBrasilia());
    const t = setInterval(() => setHojeOn(isHojeAvailableBrasilia()), 60_000);
    return () => clearInterval(t);
  }, []);
  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-1">
        {hojeOn && (
          <span className="hidden sm:inline-flex items-center gap-1 bg-background/95 backdrop-blur text-[10px] font-semibold text-foreground border border-border/60 rounded-full px-2 py-0.5 shadow-sm">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#25D366]" />
            </span>
            Atendendo agora
          </span>
        )}
        {/* Ligação direta — só no desktop, onde não há barra fixa inferior. */}
        <a
          href="tel:+5541997452053"
          data-cta-surface="float_desktop"
          data-cta-placement="float"
          onClick={() => trackPhone({ surface: "float_desktop", label: "Ligar agora", placement: "float" })}
          className="hidden md:inline-flex items-center gap-2 bg-background text-foreground border border-border px-4 py-3 rounded-full shadow-lg hover:bg-muted transition-all hover:scale-105"
          aria-label="Ligar agora para (41) 9 9745-2053"
        >
          <Phone className="h-5 w-5" />
          <span className="font-semibold">Ligar agora</span>
        </a>
        <button
          onClick={() => {
            trackWhatsApp({ surface: "float", label: "Fale agora — resposta em minutos", placement: "float" });
            setOpen(true);
          }}
          className="cta-shine flex items-center gap-2 bg-[#25D366] text-primary-foreground px-5 py-4 rounded-full shadow-lg hover:bg-[#128C7E] transition-all hover:scale-110 animate-pulse-glow"
          aria-label="Falar agora no WhatsApp — orçamento rápido"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="hidden sm:inline font-semibold">Fale agora</span>
        </button>
      </div>
      <WhatsAppQuizDialog open={open} onOpenChange={setOpen} />
    </>
  );
};

export default WhatsAppFloat;
