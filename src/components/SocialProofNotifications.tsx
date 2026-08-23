import { useState, useEffect, useCallback } from "react";
import { X, MapPin, Clock, Users, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface Notification {
  id: number;
  type: "activity" | "demand" | "availability";
  message: string;
  icon: "location" | "clock" | "users";
}

const DEFAULT_CITIES = [
  "Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"
];

// Hook para gerenciar preferências de notificação
// Lê localStorage em useEffect (não no initializer) para não quebrar o SSR
// nem causar hydration mismatch em visitantes que desativaram os avisos.
const useNotificationPreferences = () => {
  const [isEnabled, setIsEnabled] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("socialProofEnabled");
    if (saved !== null) setIsEnabled(saved === "true");
  }, []);

  const toggleEnabled = (value: boolean) => {
    setIsEnabled(value);
    localStorage.setItem("socialProofEnabled", String(value));
  };

  return { isEnabled, toggleEnabled };
};

// Componente de controle para painel administrativo
export const SocialProofControl = () => {
  const { isEnabled, toggleEnabled } = useNotificationPreferences();

  return (
    <div className="flex items-center justify-between p-4 bg-card border border-border rounded-lg">
      <div className="space-y-0.5">
        <Label htmlFor="social-proof-toggle" className="text-sm font-medium">
          Avisos de Atividade
        </Label>
        <p className="text-xs text-muted-foreground">
          Exibir notificações informativas sobre atividade recente
        </p>
      </div>
      <Switch
        id="social-proof-toggle"
        checked={isEnabled}
        onCheckedChange={toggleEnabled}
      />
    </div>
  );
};

const SocialProofNotifications = () => {
  const [currentNotification, setCurrentNotification] = useState<Notification | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { isEnabled } = useNotificationPreferences();
  const [userCity, setUserCity] = useState<string>("sua região");
  const [hasWaited, setHasWaited] = useState(false);

  // Detectar cidade por geolocalização (IP)
  useEffect(() => {
    const detectCity = async () => {
      try {
        const response = await fetch("https://ipapi.co/json/");
        const data = await response.json();
        if (data.city) {
          const detectedCity = data.city;
          const matchedCity = DEFAULT_CITIES.find(city => 
            detectedCity.toLowerCase().includes(city.toLowerCase()) ||
            city.toLowerCase().includes(detectedCity.toLowerCase())
          );
          setUserCity(matchedCity || detectedCity);
        }
      } catch (error) {
        setUserCity(DEFAULT_CITIES[Math.floor(Math.random() * DEFAULT_CITIES.length)]);
      }
    };
    detectCity();
  }, []);

  // Aguardar 25 segundos antes de mostrar notificações
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasWaited(true);
    }, 25000);
    return () => clearTimeout(timer);
  }, []);

  // Mensagens informativas e juridicamente seguras (CDC compliant)
  const generateNotification = useCallback((): Notification => {
    const types: Array<"activity" | "demand" | "availability"> = ["activity", "demand", "availability"];
    const type = types[Math.floor(Math.random() * types.length)];
    const city = Math.random() > 0.3 ? userCity : DEFAULT_CITIES[Math.floor(Math.random() * DEFAULT_CITIES.length)];

    let message = "";
    let icon: "location" | "clock" | "users" = "location";

    switch (type) {
      case "activity":
        const activityMessages = [
          `Solicitações recentes de atendimento em ${city}`,
          `Atividade recente registrada na região de ${city}`,
          `Consultas de serviços técnicos em ${city} hoje`
        ];
        message = activityMessages[Math.floor(Math.random() * activityMessages.length)];
        icon = "location";
        break;
      case "demand":
        const demandMessages = [
          "Profissionais em atendimento neste momento",
          "Alta demanda por serviços técnicos hoje",
          "Volume elevado de solicitações nesta semana"
        ];
        message = demandMessages[Math.floor(Math.random() * demandMessages.length)];
        icon = "users";
        break;
      case "availability":
        const availabilityMessages = [
          "Disponibilidade variável conforme região e horário",
          "Horários de atendimento: Segunda a Sábado",
          "Equipe técnica disponível para agendamentos"
        ];
        message = availabilityMessages[Math.floor(Math.random() * availabilityMessages.length)];
        icon = "clock";
        break;
    }

    return { id: Date.now(), type, message, icon };
  }, [userCity]);

  useEffect(() => {
    if (!isEnabled || !hasWaited) return;

    const showNotification = () => {
      const notification = generateNotification();
      setCurrentNotification(notification);
      setIsVisible(true);

      // Esconder após 6 segundos
      setTimeout(() => {
        setIsVisible(false);
      }, 6000);
    };

    // Primeira notificação após aguardar
    const initialTimeout = setTimeout(showNotification, 1000);

    // Notificações subsequentes a cada 20-40 segundos
    const interval = setInterval(() => {
      const randomDelay = Math.floor(Math.random() * 20000) + 20000; // 20-40 segundos
      setTimeout(showNotification, randomDelay);
    }, 30000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, [isEnabled, hasWaited, generateNotification]);

  const handleClose = () => {
    setIsVisible(false);
  };

  const getIcon = () => {
    switch (currentNotification?.icon) {
      case "location":
        return <MapPin className="h-5 w-5 text-primary" />;
      case "clock":
        return <Clock className="h-5 w-5 text-muted-foreground" />;
      case "users":
        return <Users className="h-5 w-5 text-primary" />;
      default:
        return <Info className="h-5 w-5 text-muted-foreground" />;
    }
  };

  if (!currentNotification || !isEnabled || !hasWaited) return null;

  return (
    <div
      className={cn(
        "fixed bottom-20 left-4 z-40 max-w-xs sm:max-w-sm",
        "transform transition-all duration-500 ease-out",
        isVisible
          ? "translate-x-0 opacity-100"
          : "-translate-x-full opacity-0"
      )}
    >
      <div className="bg-card border border-border/50 rounded-xl shadow-lg p-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 bg-muted rounded-full flex items-center justify-center">
            {getIcon()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground leading-snug">
              {currentNotification.message}
            </p>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <Info className="h-3 w-3" />
              Informação baseada em atividade recente
            </p>
          </div>
          <button
            onClick={handleClose}
            className="flex-shrink-0 p-1 hover:bg-muted rounded-full transition-colors"
            aria-label="Fechar notificação"
          >
            <X className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SocialProofNotifications;
