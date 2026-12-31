import { estimateInstallation } from "@/lib/installationQuote";
import { estimateInformatica, INFORMATICA_LOOSE_COPY, INFORMATICA_PACKAGE_COPY } from "@/config/informaticaPricing";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import { INSTALLATION_PRICE_COPY } from "@/lib/installationQuote";
import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Calculator, MessageCircle, Info } from "lucide-react";
import { trackEstimator, trackWhatsApp } from "@/lib/track";

/**
 * Estimador genérico de preço por categoria + tempo.
 * Política base: visita técnica/serviço inicial a partir de R$ 99,99 (até 20 min).
 * Diagnóstico de R$ 99,99 abatido se o serviço for aprovado.
 */

type Category = {
  slug: string;
  label: string;
  /** Faixa em R$ por 20 min (mínimo a média) — para dar transparência. */
  per20min: [number, number];
  /** Custo deslocamento padrão em Curitiba/SJP. */
  baseTrip: number;
};

const CATEGORIES: Category[] = [
  { slug: "eletrica", label: "Elétrica", per20min: [99.9, 160], baseTrip: 0 },
  { slug: "hidraulica", label: "Hidráulica", per20min: [99.9, 180], baseTrip: 0 },
  { slug: "marido", label: "Marido de Aluguel", per20min: [99.9, 140], baseTrip: 0 },
  { slug: "montagem", label: "Montagem de Móveis", per20min: [99.9, 150], baseTrip: 0 },
  { slug: "informatica", label: "Informática / Redes", per20min: [99.9, 170], baseTrip: 0 },
  { slug: "eletronicos", label: "Conserto de Eletrônicos", per20min: [120, 220], baseTrip: 0 },
  { slug: "cftv", label: "CFTV (Câmeras)", per20min: [120, 200], baseTrip: 0 },
  { slug: "pintura", label: "Pintura (pequenos reparos)", per20min: [99.9, 140], baseTrip: 0 },
  { slug: "ar", label: "Ar-condicionado (manutenção)", per20min: [180, 260], baseTrip: 0 },
];

const DURATIONS = [
  { value: "20", label: "Até 20 min", units: 1 },
  { value: "60", label: "Até 1 hora", units: 3 },
  { value: "120", label: "Até 2 horas", units: 6 },
  { value: "240", label: "Meio período (4 h)", units: 12 },
];

const fmt = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2 });

const PHONE = "5541997452053";

const ServicePriceEstimator = ({
  defaultCategory,
  defaultCity = "Curitiba",
  className = "",
}: {
  defaultCategory?: string;
  defaultCity?: string;
  className?: string;
}) => {
  const [cat, setCat] = useState(defaultCategory === "marido-de-aluguel" ? "marido" : defaultCategory || CATEGORIES[0].slug);
  const [dur, setDur] = useState("20");
  const [city, setCity] = useState(defaultCity);
  const installationActive = cat === "marido" || defaultCategory === "marido-de-aluguel" && cat === defaultCategory;

  const result = useMemo(() => {
    const c = CATEGORIES.find((x) => x.slug === cat) ?? CATEGORIES[0];
    const d = DURATIONS.find((x) => x.value === dur) ?? DURATIONS[0];
    let min = c.per20min[0] * d.units + c.baseTrip;
    let max = c.per20min[1] * d.units + c.baseTrip;
    if (cat === "informatica") min = max = (estimateInformatica(Number(dur), "avulso") ?? 0) / 100;
    if (cat === "montagem") { const est = estimateInstallation({ mode: "time", minutes: Number(dur) }); min = max = est.status === "estimate" ? est.cents / 100 : 0; }
    return { c, d, min, max };
  }, [cat, dur]);

  const message = `Olá! Quero confirmar o valor do serviço de *${result.c.label}* em *${city}*.%0A%0AEstimativa de tempo: *${result.d.label}*.%0AFaixa estimada no site: *${fmt(result.min)} – ${fmt(result.max)}*.%0A%0AConfirmo a política de diagnóstico: R$ 99,99 cobrado apenas se eu cancelar ou não aprovar o serviço.`;
  const wppUrl = `https://wa.me/${PHONE}?text=${message}`;

  return (
    <Card className={`p-5 md:p-6 ${className}`}>
      <header className="flex items-center gap-2 mb-4">
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary/10 text-primary">
          <Calculator className="h-5 w-5" />
        </span>
        <div>
          <h2 className="font-display text-lg md:text-xl font-bold text-primary">Estimador de preço</h2>
          <p className="text-xs text-muted-foreground">{installationActive ? INSTALLATION_PRICE_COPY : "A partir de R$ 99,99 (até 20 min) — valor final confirmado após diagnóstico."}</p>
        </div>
      </header>

      {cat === "informatica" && <p className="mb-3 text-sm">{INFORMATICA_LOOSE_COPY} {INFORMATICA_PACKAGE_COPY}</p>}
      <div className="grid sm:grid-cols-3 gap-3 mb-4">
        <div className="space-y-1">
          <Label className="text-xs">Serviço</Label>
          <Select value={cat} onValueChange={next => { setCat(next); if (next === "informatica" && Number(dur) > 120) setDur("20"); }}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent className="bg-background z-50">
              {CATEGORIES.map((c) => (
                <SelectItem key={c.slug} value={c.slug}>{c.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {!installationActive && <div className="space-y-1">
          <Label className="text-xs">Tempo estimado</Label>
          <Select value={dur} onValueChange={setDur}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent className="bg-background z-50">
              {DURATIONS.filter(d => cat !== "informatica" || Number(d.value) <= 120).map((d) => (
                <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>}
        <div className="space-y-1">
          <Label className="text-xs">Cidade</Label>
          <Select value={city} onValueChange={setCity}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent className="bg-background z-50">
              {["Curitiba","São José dos Pinhais","Pinhais","Colombo","Araucária","Campo Largo"].map((x) => (
                <SelectItem key={x} value={x}>{x}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {installationActive ? <div className="rounded-lg border border-border/60 bg-muted/40 p-4 mb-4">
        <p className="font-semibold">{INSTALLATION_PRICE_COPY}</p>
        <p className="text-sm text-muted-foreground mt-1">Calcule quantidades e material da parede no atendimento, sem repetir informações.</p>
      </div> : <div className="rounded-lg border border-border/60 bg-muted/40 p-4 mb-4">
        <div className="text-xs text-muted-foreground uppercase font-semibold tracking-wide">Faixa estimada</div>
        <div className="font-display text-2xl md:text-3xl font-bold text-primary tabular-nums mt-1">
          {fmt(result.min)} <span className="text-muted-foreground text-base font-normal">a</span> {fmt(result.max)}
        </div>
        <p className="text-[11px] text-muted-foreground mt-2 flex items-start gap-1.5">
          <Info className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />
          Valor de referência. Materiais, peças e deslocamentos especiais (acima de 4º andar sem elevador, distância acima de 30 km, fim de semana e feriados) podem alterar o preço final, sempre confirmado por escrito antes da execução.
        </p>
      </div>}

      <div className="rounded-lg border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-3 text-[12px] text-amber-900 dark:text-amber-200 mb-4">
        <strong>Diagnóstico R$ 99,99:</strong> cobrado <em>apenas</em> se o serviço for cancelado pelo cliente ou se o serviço não for aprovado. Se aprovado, o valor é abatido do total.
      </div>

      <div className="flex flex-wrap gap-2">
        {installationActive ? <WhatsAppCTAButton defaultService="Marido de Aluguel" defaultCity={city} label="Calcular valor das fixações" placement="mid" surface="service_estimator" showPriceHint={false} /> : <Button
          asChild
          variant="hero"
          size="lg"
          onClick={() => {
            trackEstimator({ category: result.c.label, label: `${result.d.label}`, value: Math.round(result.min) });
            trackWhatsApp({ surface: "service_estimator", service: result.c.label, city });
          }}
        >
          <a href={wppUrl} target="_blank" rel="noopener">
            <MessageCircle className="h-4 w-4 mr-2" /> Confirmar valor no WhatsApp
          </a>
        </Button>}
        <Button asChild variant="outline" size="lg">
          <a href="/agendar-diagnostico">Agendar diagnóstico</a>
        </Button>
      </div>
    </Card>
  );
};

export default ServicePriceEstimator;