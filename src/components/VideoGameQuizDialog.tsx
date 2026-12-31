import RequestIntentFields from "@/components/RequestIntentFields";
import NeighborhoodSuggestions from "@/components/NeighborhoodSuggestions";
import { RESOLUTION_DEADLINES, FAST_DIAGNOSIS_NOTICE, normalizeIntent, requestIntentLine } from "@/lib/requestTiming";
import { getUserLocation, detectByIP } from "@/lib/userLocation";
import { cityHasNoEmergency } from "@/config/cityMinimums";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { ArrowLeft, ArrowRight, Gamepad2, MessageCircle } from "lucide-react";
import MediaRequiredNotice from "./MediaRequiredNotice";

interface Props {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  contextLabel?: string; // e.g. "Conserto de videogame no Batel, Curitiba"
}

const CONSOLES = [
  "PlayStation 5 / PS5 Slim / PS5 Pro",
  "PlayStation 4 (Fat / Slim / Pro)",
  "PlayStation 3",
  "Xbox Series X / S",
  "Xbox One (Fat / S / X)",
  "Xbox 360",
  "Nintendo Switch (OLED / Lite / V2)",
  "Outro / Retro (Wii, PSP, etc.)",
];

const DEFEITOS = [
  "Não liga (BLOD / YLOD / RROD / brick)",
  "Esquenta e desliga sozinho",
  "Leitor não puxa o disco",
  "HDMI sem imagem",
  "Lentidão / travamentos (quero SSD)",
  "Joy-Con / Dualsense ‘drift’",
  "Outro defeito",
];

const PRAZOS = RESOLUTION_DEADLINES;

const VideoGameQuizDialog = ({ open, onOpenChange, contextLabel }: Props) => {
  const [step, setStep] = useState(0);
  const [intent, setIntent] = useState("");
  const [intentSeen, setIntentSeen] = useState(false);
  const [city, setCity] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  useEffect(() => { if (!open) return; let cancelled = false; void detectByIP().then(loc => { if (!cancelled && loc) { setCity(c => c || loc.city); setNeighborhood(n => n || loc.neighborhood || ""); } }); return () => { cancelled = true; }; }, [open]);
  const [console, setConsole] = useState("");
  const [defeito, setDefeito] = useState("");
  const [prazo, setPrazo] = useState("");
  const [nome, setNome] = useState("");

  const reset = () => {
    setStep(0);
    setIntent(""); setIntentSeen(false);
    setConsole("");
    setDefeito("");
    setPrazo("");
    setNome("");
  };

  const close = () => {
    onOpenChange(false);
    setTimeout(reset, 300);
  };

  const send = () => {
    const lines = [
      "Olá! Preciso de atendimento para meu videogame.",
      requestIntentLine(intent),
      `Local: ${neighborhood}, ${city}`,
      contextLabel ? `Página de origem: ${contextLabel}` : null,
      nome ? `Meu nome: ${nome}` : null,
      `Console: ${console}`,
      `Defeito: ${defeito}`,
      `Prazo desejado: ${prazo}`,
    ].filter(Boolean);
    const url = `https://wa.me/5541997452053?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    close();
  };

  const canNext =
    (step === 0 && !!console) ||
    (step === 1 && !!defeito) ||
    (step === 2 && !!prazo);

  return (
    <Dialog open={open} onOpenChange={(o) => (o ? onOpenChange(o) : close())}>
      <DialogContent className="max-w-md max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Gamepad2 className="h-5 w-5 text-secondary" />
            Conserto de Videogame — {intentSeen ? step + 2 : 1}/4
          </DialogTitle>
          <DialogDescription>
            Conte o problema e confira o pedido antes de enviar.
          </DialogDescription>
        </DialogHeader>

        <MediaRequiredNotice step="quiz" />

        {/* progress */}
        <div className="flex gap-1 mb-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded ${i <= step ? "bg-secondary" : "bg-muted"}`}
            />
          ))}
        </div>

        {!intentSeen && <RequestIntentFields id="vg-intent" value={intent} onChange={setIntent} />}
        {intentSeen && step === 0 && (
          <div className="space-y-2">
            <Label className="text-sm">Qual é o seu console?</Label>
            <div className="grid gap-2">
              {CONSOLES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setConsole(c)}
                  className={`text-left text-sm px-3 py-2 rounded-lg border transition-colors ${
                    console === c
                      ? "bg-secondary text-secondary-foreground border-secondary"
                      : "bg-card hover:bg-muted"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        {intentSeen && step === 1 && (
          <div className="space-y-2">
            <Label className="text-sm">Qual é o defeito principal?</Label>
            <div className="grid gap-2">
              {DEFEITOS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDefeito(d)}
                  className={`text-left text-sm px-3 py-2 rounded-lg border transition-colors ${
                    defeito === d
                      ? "bg-secondary text-secondary-foreground border-secondary"
                      : "bg-card hover:bg-muted"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        )}

        {intentSeen && step === 2 && (
          <div className="space-y-3">
            <div>
              <Label className="text-sm">Em quanto tempo quer resolver?</Label>
              <div className="grid gap-2 mt-2">
                {PRAZOS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPrazo(p)}
                    className={`text-left text-sm px-3 py-2 rounded-lg border transition-colors ${
                      prazo === p
                        ? "bg-secondary text-secondary-foreground border-secondary"
                        : "bg-card hover:bg-muted"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            {prazo === RESOLUTION_DEADLINES[0] && <p className="text-xs text-muted-foreground">{cityHasNoEmergency(city) ? `Em ${city}, somente com agendamento. Não atendemos emergência.` : FAST_DIAGNOSIS_NOTICE}</p>}
            <div><Label htmlFor="vg-city">Cidade</Label><Input id="vg-city" value={city} onChange={e => { setCity(e.target.value); setNeighborhood(""); }} maxLength={120} /></div>
            <div><Label htmlFor="vg-neighborhood">Bairro</Label><Input id="vg-neighborhood" value={neighborhood} onChange={e => setNeighborhood(e.target.value)} maxLength={120} /><NeighborhoodSuggestions city={city} value={neighborhood} onChange={setNeighborhood} /></div>
            <div>
              <Label htmlFor="vg-nome" className="text-sm">
                Seu nome (opcional)
              </Label>
              <Input
                id="vg-nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Ex.: João"
                className="mt-1"
              />
            </div>
          </div>
        )}

        <DialogFooter className="flex-row justify-between gap-2 mt-2">
          {intentSeen ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => { if (step === 0) setIntentSeen(false); else setStep(s => s - 1); }}
              className="gap-1"
            >
              <ArrowLeft className="h-4 w-4" /> Voltar
            </Button>
          ) : (
            <span />
          )}
          {!intentSeen || step < 2 ? (
            <Button
              size="sm"
              disabled={intentSeen ? !canNext : !normalizeIntent(intent)}
              onClick={() => { if (!intentSeen) setIntentSeen(true); else setStep(s => s + 1); }}
              className="gap-1"
            >
              Próximo <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button size="sm" disabled={!prazo || !city.trim() || !neighborhood.trim()} onClick={send} className="gap-2">
              <MessageCircle className="h-4 w-4" /> Enviar no WhatsApp
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default VideoGameQuizDialog;