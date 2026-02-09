import { useState, useEffect } from "react";
import { MessageCircle, X, Clock, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ExitIntentPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem("exitIntentShown");
    if (alreadyShown) {
      setHasShown(true);
      return;
    }

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true);
        setHasShown(true);
        sessionStorage.setItem("exitIntentShown", "true");
      }
    };

    // Adicionar delay para não aparecer imediatamente
    const timeout = setTimeout(() => {
      document.addEventListener("mouseleave", handleMouseLeave);
    }, 15000);

    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
      clearTimeout(timeout);
    };
  }, [hasShown]);

  const handleClose = () => {
    setIsVisible(false);
  };

  const handleCTA = () => {
    setIsVisible(false);
    window.open(
      "https://wa.me/5541997452053?text=Olá! Gostaria de mais informações sobre os serviços disponíveis.",
      "_blank"
    );
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div
        className={cn(
          "relative w-full max-w-md bg-card rounded-2xl shadow-2xl overflow-hidden",
          "animate-scale-in"
        )}
      >
        {/* Header institucional */}
        <div className="bg-primary p-6 text-primary-foreground">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-1 hover:bg-white/20 rounded-full transition-colors"
            aria-label="Fechar"
          >
            <X className="h-5 w-5" />
          </button>
          
          <div className="flex items-center gap-3 mb-3">
            <Clock className="h-7 w-7" />
            <span className="text-lg font-semibold">Antes de sair...</span>
          </div>
          
          <h2 className="text-xl font-bold leading-tight">
            Precisa de um serviço técnico?
          </h2>
        </div>

        {/* Conteúdo informativo */}
        <div className="p-6">
          <p className="text-muted-foreground mb-4">
            Nossa equipe está disponível para esclarecer dúvidas e agendar atendimentos 
            conforme sua necessidade e disponibilidade.
          </p>
          
          <div className="bg-muted/50 rounded-lg p-3 mb-6">
            <div className="flex items-start gap-2">
              <Info className="h-4 w-4 text-muted-foreground mt-0.5" />
              <p className="text-xs text-muted-foreground">
                Atendimento de segunda a sábado. A disponibilidade pode variar 
                conforme a região e demanda do dia.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <Button
              onClick={handleCTA}
              variant="default"
              size="lg"
              className="w-full gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              Falar com um atendente
            </Button>
            
            <button
              onClick={handleClose}
              className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
            >
              Continuar navegando
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExitIntentPopup;
