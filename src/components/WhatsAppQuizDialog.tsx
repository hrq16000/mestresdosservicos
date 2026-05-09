import { useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, ArrowRight, ArrowLeft, ShieldCheck } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { supabase } from "@/integrations/supabase/client";

interface WhatsAppQuizDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultService?: string;
  defaultCity?: string;
  defaultNeighborhood?: string;
}

const SERVICES = [
  "Elétrica",
  "Hidráulica",
  "Marido de Aluguel",
  "Montagem de Móveis",
  "Pintura",
  "TI / Informática",
  "Assistência Técnica (eletrodomésticos)",
  "Reparo MacBook / iPhone / Placa de Vídeo",
  "CFTV / Câmeras",
  "Outro",
];

const URGENCIES = [
  "Hoje (emergência)",
  "Nas próximas 24h",
  "Esta semana",
  "Sem pressa, só orçamento",
];

const PROPERTY_TYPES = ["Casa", "Apartamento", "Comércio", "Condomínio", "Outro"];

const CITIES = [
  "Curitiba",
  "São José dos Pinhais",
  "Pinhais",
  "Colombo",
  "Araucária",
  "Campo Largo",
  "Outra",
];

const WhatsAppQuizDialog = ({
  open,
  onOpenChange,
  defaultService,
  defaultCity,
  defaultNeighborhood,
}: WhatsAppQuizDialogProps) => {
  const [step, setStep] = useState(1);
  const [service, setService] = useState(defaultService || "");
  const [problem, setProblem] = useState("");
  const [urgency, setUrgency] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [city, setCity] = useState(defaultCity || "");
  const [neighborhood, setNeighborhood] = useState(defaultNeighborhood || "");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [accepted, setAccepted] = useState(false);

  const reset = () => {
    setStep(1);
    setService(defaultService || "");
    setProblem("");
    setUrgency("");
    setPropertyType("");
    setCity(defaultCity || "");
    setNeighborhood(defaultNeighborhood || "");
    setName("");
    setPhone("");
    setAccepted(false);
  };

  const buildMessage = () => {
    return [
      "*Nova solicitação via site — Mestre dos Serviços*",
      "",
      `*Serviço:* ${service}`,
      `*Descrição do problema/necessidade:* ${problem}`,
      `*Urgência:* ${urgency}`,
      `*Tipo de imóvel:* ${propertyType}`,
      `*Cidade:* ${city}${neighborhood ? ` — Bairro: ${neighborhood}` : ""}`,
      "",
      `*Nome:* ${name}`,
      `*Telefone:* ${phone}`,
      "",
      "_Cliente leu e aceitou os Termos de Orçamento Pré-Aprovado (R$ 300,00 diagnóstico / R$ 90,00 desistência) — /termos-orcamento-pre-aprovado_",
      `_Aceite registrado em: ${new Date().toLocaleString("pt-BR")}_`,
    ].join("\n");
  };

  const handleSubmit = async () => {
    try {
      await supabase.from("terms_acceptance").insert({
        nome: name,
        telefone: phone,
        servico: service,
      });
    } catch (e) {
      // não bloqueia o envio
    }
    // UTM tracking — registra origem (serviço, cidade, bairro, página)
    const path = typeof window !== "undefined" ? window.location.pathname : "";
    const utm = new URLSearchParams({
      utm_source: "site",
      utm_medium: "whatsapp_cta",
      utm_campaign: (defaultService || service || "geral").toLowerCase().replace(/\s+/g, "-"),
      utm_content: (defaultNeighborhood || neighborhood || defaultCity || city || "").toLowerCase().replace(/\s+/g, "-"),
      utm_term: path,
    }).toString();
    try {
      // dispara evento p/ GA4/GTM se existir
      // @ts-ignore
      window.dataLayer && window.dataLayer.push({
        event: "whatsapp_click",
        service, city, neighborhood, page: path,
      });
    } catch {}
    const text = encodeURIComponent(buildMessage());
    window.open(`https://wa.me/5541997452053?text=${text}&${utm}`, "_blank", "noopener,noreferrer");
    onOpenChange(false);
    setTimeout(reset, 400);
  };

  const canNext1 = service && problem.trim().length >= 5;
  const canNext2 = urgency && propertyType && city;
  const canSubmit = name.trim().length >= 2 && phone.trim().length >= 8 && accepted;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            Atendimento via WhatsApp — Etapa {step} de 3
          </DialogTitle>
          <DialogDescription>
            Responda 30 segundos para que o técnico já chegue com o contexto certo.
          </DialogDescription>
        </DialogHeader>

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <Label className="mb-2 block">Qual serviço você precisa?</Label>
              <RadioGroup value={service} onValueChange={setService} className="grid grid-cols-2 gap-2">
                {SERVICES.map((s) => (
                  <Label
                    key={s}
                    className="flex items-center gap-2 border border-border rounded-lg p-2 cursor-pointer hover:bg-muted text-sm"
                  >
                    <RadioGroupItem value={s} />
                    {s}
                  </Label>
                ))}
              </RadioGroup>
            </div>
            <div>
              <Label htmlFor="problem">Descreva o problema ou o que precisa</Label>
              <Textarea
                id="problem"
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder="Ex: tomada da cozinha não funciona, pia entupida, montar guarda-roupa de 6 portas..."
                rows={3}
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <Label className="mb-2 block">Qual a urgência?</Label>
              <RadioGroup value={urgency} onValueChange={setUrgency} className="space-y-1">
                {URGENCIES.map((u) => (
                  <Label key={u} className="flex items-center gap-2 cursor-pointer text-sm">
                    <RadioGroupItem value={u} />
                    {u}
                  </Label>
                ))}
              </RadioGroup>
            </div>
            <div>
              <Label className="mb-2 block">Tipo de imóvel</Label>
              <RadioGroup value={propertyType} onValueChange={setPropertyType} className="flex flex-wrap gap-2">
                {PROPERTY_TYPES.map((p) => (
                  <Label key={p} className="flex items-center gap-2 border border-border rounded-lg px-3 py-1.5 cursor-pointer hover:bg-muted text-sm">
                    <RadioGroupItem value={p} />
                    {p}
                  </Label>
                ))}
              </RadioGroup>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="mb-2 block">Cidade</Label>
                <select
                  className="w-full border border-input rounded-md h-10 px-3 bg-background text-sm"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                >
                  <option value="">Selecione...</option>
                  {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <Label htmlFor="bairro">Bairro</Label>
                <Input id="bairro" value={neighborhood} onChange={(e) => setNeighborhood(e.target.value)} placeholder="Opcional" />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div>
              <Label htmlFor="nome">Seu nome</Label>
              <Input id="nome" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="tel">Telefone / WhatsApp</Label>
              <Input id="tel" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(41) 9 9999-9999" />
            </div>

            <div className="bg-muted/50 border border-border rounded-lg p-3 space-y-2">
              <div className="flex items-start gap-2 text-sm">
                <ShieldCheck className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold mb-1">Antes de prosseguir</p>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    Ao continuar você declara ter lido e aceito os{" "}
                    <Link to="/termos-orcamento-pre-aprovado" target="_blank" className="text-primary underline font-medium">
                      Termos de Orçamento Pré-Aprovado
                    </Link>
                    , incluindo a autorização de R$ 300,00 para diagnóstico técnico e R$ 90,00 em caso de desistência.
                  </p>
                </div>
              </div>
              <Label className="flex items-center gap-2 cursor-pointer text-sm">
                <Checkbox checked={accepted} onCheckedChange={(v) => setAccepted(v === true)} />
                Li e aceito os Termos e Condições
              </Label>
            </div>
          </div>
        )}

        <DialogFooter className="flex-col sm:flex-row gap-2">
          {step > 1 && (
            <Button variant="outline" onClick={() => setStep(step - 1)} className="gap-2">
              <ArrowLeft className="h-4 w-4" /> Voltar
            </Button>
          )}
          {step < 3 && (
            <Button
              onClick={() => setStep(step + 1)}
              disabled={(step === 1 && !canNext1) || (step === 2 && !canNext2)}
              className="gap-2"
            >
              Continuar <ArrowRight className="h-4 w-4" />
            </Button>
          )}
          {step === 3 && (
            <Button
              onClick={handleSubmit}
              disabled={!canSubmit}
              className="gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white"
            >
              <MessageCircle className="h-4 w-4" /> Enviar pelo WhatsApp
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default WhatsAppQuizDialog;