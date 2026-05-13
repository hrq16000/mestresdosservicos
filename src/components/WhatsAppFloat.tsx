import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import WhatsAppQuizDialog from "./LazyWhatsAppQuizDialog";
import { trackWhatsApp } from "@/lib/track";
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
        <p className="text-[10px] leading-tight text-foreground/70 bg-background/90 backdrop-blur px-2 py-0.5 rounded shadow-sm max-w-[180px] text-right">
          Ao prosseguir você aceita os{" "}
          <Link to="/termos-orcamento-pre-aprovado" className="underline font-medium">Termos</Link>.
        </p>
      </div>
      <WhatsAppQuizDialog open={open} onOpenChange={setOpen} />
    </>
  );
};

export default WhatsAppFloat;
