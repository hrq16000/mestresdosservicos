import { useState, useEffect } from "react";
import { AlertTriangle, Clock, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const ScarcityBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [techniciansCount, setTechniciansCount] = useState(3);
  const [waitTime, setWaitTime] = useState(15);
  const [isBusinessHours, setIsBusinessHours] = useState(true);

  useEffect(() => {
    // Verificar horário comercial
    const checkBusinessHours = () => {
      const now = new Date();
      const hour = now.getHours();
      const dayOfWeek = now.getDay();
      
      // Segunda a Sexta: 8h-18h, Sábado: 8h-12h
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

    // Calcular escassez baseado no horário
    const calculateScarcity = () => {
      const now = new Date();
      const hour = now.getHours();
      
      // Horários de pico: 9-11h e 14-16h
      const isPeakHour = (hour >= 9 && hour <= 11) || (hour >= 14 && hour <= 16);
      
      if (isPeakHour) {
        setTechniciansCount(Math.floor(Math.random() * 2) + 1); // 1-2 técnicos
        setWaitTime(Math.floor(Math.random() * 20) + 25); // 25-45 min
      } else {
        setTechniciansCount(Math.floor(Math.random() * 3) + 2); // 2-4 técnicos
        setWaitTime(Math.floor(Math.random() * 15) + 10); // 10-25 min
      }
    };

    // Verificar se é visitante novo ou está há mais de 20 segundos
    const checkVisitorStatus = () => {
      const hasVisited = sessionStorage.getItem("hasSeenScarcity");
      
      if (!hasVisited) {
        // Mostrar após 20 segundos para visitantes novos
        const timeout = setTimeout(() => {
          if (checkBusinessHours()) {
            calculateScarcity();
            setIsVisible(true);
            sessionStorage.setItem("hasSeenScarcity", "true");
          }
        }, 20000);
        
        return () => clearTimeout(timeout);
      }
    };

    checkVisitorStatus();

    // Atualizar escassez periodicamente
    const interval = setInterval(calculateScarcity, 60000);
    
    return () => clearInterval(interval);
  }, []);

  if (!isVisible || !isBusinessHours) return null;

  return (
    <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-red-500/10 border-y border-amber-500/20">
      <div className="container py-3">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-amber-600 animate-pulse" />
            <span className="text-sm font-medium text-foreground">
              Somente <span className="text-amber-600 font-bold">{techniciansCount}</span> técnico{techniciansCount > 1 ? "s" : ""} disponíve{techniciansCount > 1 ? "is" : "l"} na sua região
            </span>
          </div>
          
          <div className="hidden sm:block w-px h-6 bg-border" />
          
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-orange-500" />
            <span className="text-sm text-muted-foreground">
              Alta demanda – tempo médio de espera: <span className="font-semibold text-foreground">{waitTime} min</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScarcityBanner;
