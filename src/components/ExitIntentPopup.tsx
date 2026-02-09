import { useState, useEffect } from "react";
import { AlertTriangle, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ExitIntentPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    // Verificar se já foi mostrado nesta sessão
    const alreadyShown = sessionStorage.getItem("exitIntentShown");
    if (alreadyShown) {
      setHasShown(true);
      return;
    }

    const handleMouseLeave = (e: MouseEvent) => {
      // Detectar quando o mouse sai pela parte superior da página
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true);
        setHasShown(true);
        sessionStorage.setItem("exitIntentShown", "true");
      }
    };

    // Também detectar no mobile com o evento beforeunload
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!hasShown) {
        setIsVisible(true);
        setHasShown(true);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    
    // Adicionar delay para não aparecer imediatamente
    const timeout = setTimeout(() => {
      document.addEventListener("mouseleave", handleMouseLeave);
    }, 10000); // Esperar 10 segundos antes de ativar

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
      "https://wa.me/5541997452053?text=Olá! Gostaria de garantir meu atendimento. Estou interessado nos serviços!",
      "_blank"
    );
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div
        className={cn(
          "relative w-full max-w-md bg-card rounded-2xl shadow-2xl overflow-hidden",
          "animate-scale-in"
        )}
      >
        {/* Header com gradiente */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-6 text-white">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-1 hover:bg-white/20 rounded-full transition-colors"
            aria-label="Fechar"
          >
            <X className="h-5 w-5" />
          </button>
          
          <div className="flex items-center gap-3 mb-3">
            <AlertTriangle className="h-8 w-8" />
            <span className="text-lg font-bold">Atenção!</span>
          </div>
          
          <h2 className="text-xl font-bold leading-tight">
            Técnicos na sua região estão sendo contratados agora!
          </h2>
        </div>

        {/* Conteúdo */}
        <div className="p-6">
          <p className="text-muted-foreground mb-6">
            Se sair agora, pode não haver disponibilidade imediata. 
            Garanta seu atendimento antes que outros clientes reservem os técnicos disponíveis.
          </p>

          <div className="space-y-3">
            <Button
              onClick={handleCTA}
              variant="hero"
              size="xl"
              className="w-full gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              Quero garantir meu atendimento agora
            </Button>
            
            <button
              onClick={handleClose}
              className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
            >
              Não, obrigado. Vou arriscar.
            </button>
          </div>
        </div>

        {/* Badge de urgência */}
        <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
          URGENTE
        </div>
      </div>
    </div>
  );
};

export default ExitIntentPopup;
