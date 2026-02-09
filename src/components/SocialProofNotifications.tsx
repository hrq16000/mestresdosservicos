import { useState, useEffect, useCallback } from "react";
import { X, MapPin, Clock, Users } from "lucide-react";
import { cn } from "@/lib/utils";

interface Notification {
  id: number;
  type: "purchase" | "request" | "urgency" | "scarcity";
  message: string;
  icon: "user" | "location" | "clock" | "users";
}

const NAMES = [
  "Carlos", "Ana", "Marcos", "Fernanda", "João", "Maria", "Pedro", "Juliana",
  "Lucas", "Beatriz", "Rafael", "Camila", "Gabriel", "Amanda", "Thiago", "Larissa",
  "Bruno", "Patricia", "Rodrigo", "Mariana"
];

const DEFAULT_CITIES = [
  "Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"
];

const SERVICES = [
  "montagem de móveis", "assistência técnica", "reparo de geladeira",
  "serviço de eletricista", "encanador", "conserto de TV", "instalação de câmeras"
];

const SocialProofNotifications = () => {
  const [currentNotification, setCurrentNotification] = useState<Notification | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isEnabled, setIsEnabled] = useState(true);
  const [userCity, setUserCity] = useState<string>("sua região");

  // Detectar cidade por geolocalização (IP)
  useEffect(() => {
    const detectCity = async () => {
      try {
        const response = await fetch("https://ipapi.co/json/");
        const data = await response.json();
        if (data.city) {
          // Verificar se a cidade detectada está na nossa lista de cidades atendidas
          const detectedCity = data.city;
          const matchedCity = DEFAULT_CITIES.find(city => 
            detectedCity.toLowerCase().includes(city.toLowerCase()) ||
            city.toLowerCase().includes(detectedCity.toLowerCase())
          );
          setUserCity(matchedCity || detectedCity);
        }
      } catch (error) {
        // Fallback para uma cidade aleatória da lista
        setUserCity(DEFAULT_CITIES[Math.floor(Math.random() * DEFAULT_CITIES.length)]);
      }
    };
    detectCity();
  }, []);

  const generateNotification = useCallback((): Notification => {
    const types: Array<"purchase" | "request" | "urgency" | "scarcity"> = ["purchase", "request", "urgency", "scarcity"];
    const type = types[Math.floor(Math.random() * types.length)];
    const name = NAMES[Math.floor(Math.random() * NAMES.length)];
    const city = Math.random() > 0.3 ? userCity : DEFAULT_CITIES[Math.floor(Math.random() * DEFAULT_CITIES.length)];
    const service = SERVICES[Math.floor(Math.random() * SERVICES.length)];
    const minutes = Math.floor(Math.random() * 15) + 2;

    let message = "";
    let icon: "user" | "location" | "clock" | "users" = "user";

    switch (type) {
      case "purchase":
        message = `${name} contratou ${service} há ${minutes} minutos`;
        icon = "user";
        break;
      case "request":
        message = `Alguém de ${city} acabou de solicitar um técnico`;
        icon = "location";
        break;
      case "urgency":
        message = `Alta demanda em ${city} – ${Math.floor(Math.random() * 3) + 2} técnicos disponíveis`;
        icon = "users";
        break;
      case "scarcity":
        message = `Última vaga disponível hoje na região de ${city}`;
        icon = "clock";
        break;
    }

    return { id: Date.now(), type, message, icon };
  }, [userCity]);

  useEffect(() => {
    if (!isEnabled) return;

    const showNotification = () => {
      const notification = generateNotification();
      setCurrentNotification(notification);
      setIsVisible(true);

      // Esconder após 5 segundos
      setTimeout(() => {
        setIsVisible(false);
      }, 5000);
    };

    // Primeira notificação após 8 segundos
    const initialTimeout = setTimeout(showNotification, 8000);

    // Notificações subsequentes a cada 15-30 segundos
    const interval = setInterval(() => {
      const randomDelay = Math.floor(Math.random() * 15000) + 15000; // 15-30 segundos
      setTimeout(showNotification, randomDelay);
    }, 25000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, [isEnabled, generateNotification]);

  const handleClose = () => {
    setIsVisible(false);
  };

  const getIcon = () => {
    switch (currentNotification?.icon) {
      case "location":
        return <MapPin className="h-5 w-5 text-primary" />;
      case "clock":
        return <Clock className="h-5 w-5 text-amber-500" />;
      case "users":
        return <Users className="h-5 w-5 text-green-500" />;
      default:
        return <Users className="h-5 w-5 text-primary" />;
    }
  };

  if (!currentNotification || !isEnabled) return null;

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
      <div className="bg-card border border-border/50 rounded-xl shadow-lg p-4 flex items-start gap-3">
        <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
          {getIcon()}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground leading-snug">
            {currentNotification.message}
          </p>
          <p className="text-xs text-muted-foreground mt-1">Agora mesmo</p>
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
  );
};

export default SocialProofNotifications;
