import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import WhatsAppQuizDialog from "./LazyWhatsAppQuizDialog";
import { trackWhatsApp, trackQuizOpen } from "@/lib/track";

/**
 * Barra fixa inferior no mobile com CTA permanente do WhatsApp.
 * - Aparece somente em telas < md
 * - Aparece após 200px de scroll para não competir com o Hero
 * - Adiciona padding inferior no <body> via classe utilitária para não cobrir conteúdo
 */
const MobileStickyCTA = () => {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 200);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.classList.toggle("has-mobile-cta", visible);
    return () => document.body.classList.remove("has-mobile-cta");
  }, [visible]);

  return (
    <>
      <div
        aria-hidden={!visible}
        className={`md:hidden fixed inset-x-0 bottom-0 z-40 transition-transform duration-300 ${
          visible ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="bg-background/95 backdrop-blur border-t border-border/60 shadow-2xl px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={() => {
              const surface = "mobile_sticky_bar";
              const label = "Falar no WhatsApp";
              trackWhatsApp({ surface, label, placement: "sticky_mobile" });
              trackQuizOpen({ surface, label, placement: "sticky_mobile" });
              setOpen(true);
            }}
            className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-primary-foreground font-semibold py-3 rounded-full shadow-lg cta-shine"
            aria-label="Falar agora no WhatsApp"
          >
            <MessageCircle className="h-5 w-5" />
            Falar no WhatsApp
          </button>
          <p className="text-[10px] leading-tight text-muted-foreground text-center mt-1">
            Resposta em minutos • Aceito{" "}
            <Link to="/termos-orcamento-pre-aprovado" className="underline">Termos</Link>
          </p>
        </div>
      </div>
      <WhatsAppQuizDialog open={open} onOpenChange={setOpen} />
    </>
  );
};

export default MobileStickyCTA;
