import { useEffect, useState } from "react";
import { MapPin, Loader2, Locate, Check } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  detectByGPS,
  detectByIP,
  getUserLocation,
  setUserLocation,
  type UserLocation,
} from "@/lib/userLocation";
import { trackLocation } from "@/lib/track";

const CITIES = [
  "Curitiba",
  "São José dos Pinhais",
  "Pinhais",
  "Colombo",
  "Araucária",
  "Campo Largo",
  "Outra",
];

interface Props {
  variant?: "compact" | "full";
  className?: string;
  autoOpen?: boolean;
}

const LocationSelector = ({ variant = "compact", className = "", autoOpen = false }: Props) => {
  const [loc, setLoc] = useState<UserLocation | null>(null);
  const [city, setCity] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (autoOpen) setOpen(true);
  }, [autoOpen]);

  useEffect(() => {
    const cur = getUserLocation();
    setLoc(cur);
    if (cur) {
      setCity(cur.city);
      setNeighborhood(cur.neighborhood || "");
    }
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as UserLocation | null;
      setLoc(detail);
      if (detail) {
        setCity(detail.city);
        setNeighborhood(detail.neighborhood || "");
      }
    };
    window.addEventListener("mds-location-change", handler);
    return () => window.removeEventListener("mds-location-change", handler);
  }, []);

  const detect = async () => {
    setBusy(true);
    try {
      let r = await detectByGPS();
      if (!r) {
        toast.message("GPS indisponível, usando localização por IP…");
        r = await detectByIP();
      }
      if (r) {
        toast.success(`Local detectado: ${r.city}${r.neighborhood ? " — " + r.neighborhood : ""}`);
      } else {
        toast.error("Não foi possível detectar. Selecione manualmente.");
      }
    } finally {
      setBusy(false);
    }
  };

  const save = () => {
    if (!city.trim()) {
      toast.error("Informe a cidade.");
      return;
    }
    setUserLocation({
      city: city.trim(),
      neighborhood: neighborhood.trim() || undefined,
      source: "manual",
    });
    trackLocation("manual_set", {
      city: city.trim(),
      neighborhood: neighborhood.trim() || undefined,
      surface: "location_selector",
    });
    toast.success("Local salvo. Suas mensagens serão personalizadas.");
    setOpen(false);
  };

  const label =
    loc?.city
      ? `${loc.city}${loc.neighborhood ? " · " + loc.neighborhood : ""}`
      : "Definir bairro";

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={`inline-flex items-center gap-1.5 text-xs md:text-sm font-medium text-foreground/80 hover:text-primary bg-card/60 hover:bg-card border border-border/60 rounded-full px-3 py-1.5 transition-colors max-w-full ${className}`}
          aria-label="Selecionar bairro e cidade"
        >
          <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
          <span className="truncate max-w-[160px]">{label}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="space-y-3">
          <div>
            <h4 className="font-display font-semibold text-sm">Sua localização</h4>
            <p className="text-xs text-muted-foreground">
              Personaliza o atendimento e o texto do WhatsApp por bairro.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-full gap-2"
            onClick={detect}
            disabled={busy}
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Locate className="h-4 w-4" />}
            Detectar automaticamente
          </Button>

          <div className="text-[10px] text-muted-foreground text-center">— ou preencha —</div>

          <div className="space-y-2">
            <div>
              <Label htmlFor="loc-city" className="text-xs">Cidade</Label>
              <Input
                id="loc-city"
                list="loc-cities"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Ex: Curitiba"
                className="h-9"
              />
              <datalist id="loc-cities">
                {CITIES.map((c) => <option key={c} value={c} />)}
              </datalist>
            </div>
            <div>
              <Label htmlFor="loc-bairro" className="text-xs">Bairro</Label>
              <Input
                id="loc-bairro"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                placeholder="Ex: Batel, Centro, Boqueirão…"
                className="h-9"
              />
            </div>
          </div>

          <Button type="button" className="w-full gap-2" onClick={save}>
            <Check className="h-4 w-4" /> Salvar local
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default LocationSelector;
