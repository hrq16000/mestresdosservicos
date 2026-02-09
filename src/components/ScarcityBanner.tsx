import { useState, useEffect } from "react";
import { Clock, Info } from "lucide-react";

const ScarcityBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const [isBusinessHours, setIsBusinessHours] = useState(true);

  // Mensagens informativas e juridicamente seguras
  const informativeMessages = [
    {
      icon: Clock,
      text: "A disponibilidade de profissionais pode variar conforme a região",
      subtext: "Consulte-nos para verificar horários disponíveis"
    },
    {
      icon: Info,
      text: "Em horários de pico, o tempo de resposta pode aumentar",
      subtext: "Recomendamos agendamento prévio para maior conveniência"
    },
    {
      icon: Clock,
      text: "Atendimento de segunda a sábado, das 8h às 18h",
      subtext: "Sábados até 12h • Plantão emergencial disponível"
    }
  ];

  useEffect(() => {
    // Verificar horário comercial
    const checkBusinessHours = () => {
      const now = new Date();
      const hour = now.getHours();
      const dayOfWeek = now.getDay();
      
      if (dayOfWeek === 0) {
        setIsBusinessHours(false);
        return false;
      }
      if (dayOfWeek === 6) {
        setIsBusinessHours(hour >= 8 && hour < 12);
        return hour >= 8 && hour < 12;
      }
      setIsBusinessHours(hour >= 8 && hour < 18);
      return hour >= 8 && hour < 18;
    };

    // Mostrar após 25 segundos para visitantes
    const checkVisitorStatus = () => {
      const hasVisited = sessionStorage.getItem("hasSeenInfoBanner");
      
      if (!hasVisited) {
        const timeout = setTimeout(() => {
          checkBusinessHours();
          setIsVisible(true);
          sessionStorage.setItem("hasSeenInfoBanner", "true");
        }, 25000);
        
        return () => clearTimeout(timeout);
      } else {
        checkBusinessHours();
        setIsVisible(true);
      }
    };

    checkVisitorStatus();

    // Rotacionar mensagens a cada 10 segundos
    const interval = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % informativeMessages.length);
    }, 10000);
    
    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  const currentMessage = informativeMessages[messageIndex];
  const IconComponent = currentMessage.icon;

  return (
    <div className="bg-muted/50 border-y border-border/50">
      <div className="container py-3">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center">
          <div className="flex items-center gap-2">
            <IconComponent className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-foreground">
              {currentMessage.text}
            </span>
          </div>
          
          <span className="hidden sm:inline text-muted-foreground">•</span>
          
          <span className="text-xs text-muted-foreground">
            {currentMessage.subtext}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ScarcityBanner;
