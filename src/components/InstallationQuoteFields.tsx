import { useId } from "react";
import { INSTALLATION_PRICING, formatInstallationCents } from "@/lib/installationQuote";
import { INSTALLATION_ITEMS, INSTALLATION_SURFACES, draftEstimate, validInstallationScope, installationSummary, type InstallationDraft } from "@/lib/installationQuoteDraft";

interface Props { value: InstallationDraft; onChange: (value: InstallationDraft) => void; }
export function InstallationQuoteReview({ value }: { value: InstallationDraft }) {
  if (value.mode === "none" || !validInstallationScope(value)) return null;
  return (
    <section className="rounded-lg border border-primary/30 bg-primary/5 p-3 text-sm" aria-label="Revisão da estimativa">
      <p className="font-semibold">Sua estimativa de mão de obra</p>
      <p className="mt-1 break-words text-xs leading-relaxed">{installationSummary(value)}</p>
    </section>
  );
}
export default function InstallationQuoteFields({ value, onChange }: Props) {
  const id = useId();
  const update = (patch: Partial<InstallationDraft>) => onChange({ ...value, ...patch });
  const quote = draftEstimate(value);
  const scopeOk = validInstallationScope(value);
  const number = (raw: string, max: number) => {
    const n = Number(raw);
    return Number.isSafeInteger(n) && n >= 0 && n <= max ? n : 0;
  };
  return (
    <fieldset className="space-y-3 rounded-lg border border-border bg-card p-3">
      <legend className="px-1 text-sm font-semibold">Calcular valor estimado da mão de obra</legend>
      <p className="text-xs text-muted-foreground">Calcule por quantidade ou tempo. Se ainda não souber os detalhes, escolha avaliação técnica. O valor final será confirmado antes de contratar.</p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {([{ key: "holes", label: "Por furo" }, { key: "time", label: "Por tempo" }, { key: "none", label: "Avaliação técnica" }] as const).map((mode) => (
          <button key={mode.key} type="button" aria-pressed={value.mode === mode.key}
            className={`min-h-11 rounded-md border px-2 py-2 text-xs font-semibold focus-visible:ring-2 focus-visible:ring-ring ${value.mode === mode.key ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}`}
            onClick={() => update({ mode: mode.key })}>{mode.label}</button>
        ))}
      </div>
      {value.mode === "none" && <p className="text-xs text-muted-foreground">Referência inicial: mínimo de {formatInstallationCents(INSTALLATION_PRICING.minimumVisitCents)} até {INSTALLATION_PRICING.timeBlockMinutes} min, com visita incluída. Não é o valor fechado do serviço. Cidade, horário, materiais e condições de execução podem alterar o mínimo aplicável e o valor final.</p>}
      {value.mode === "holes" && (
        <>
          <div className="space-y-1">
            <label className="text-xs font-medium" htmlFor={id + "-surface"}>Tipo de parede</label>
            <select id={id + "-surface"} value={value.surface} onChange={(e) => update({ surface: e.target.value as InstallationDraft["surface"] })}
              className="min-h-11 w-full rounded-md border border-input bg-background px-2 text-sm">
              {INSTALLATION_SURFACES.map((surface) => <option key={surface.key} value={surface.key}>{surface.label}</option>)}
            </select>
          </div>
          {INSTALLATION_ITEMS.map(({ key, label }) => (
            <div key={key} className="space-y-1 rounded-md border border-border p-2">
              <p className="text-xs font-medium">{label}</p>
              <div className="grid grid-cols-2 gap-2">
                <label className="min-w-0 text-xs">Quantidade
                  <input aria-label={label + " — quantidade"} type="number" min={0} max={1000} step={1} inputMode="numeric"
                    value={value.quantities[key] || ""} placeholder="0"
                    onChange={(e) => update({ quantities: { ...value.quantities, [key]: number(e.target.value, 1000) } })}
                    className="mt-1 min-h-11 w-full rounded-md border border-input bg-background px-2 text-sm" />
                </label>
                <label className="min-w-0 text-xs">Furos por item
                  <input aria-label={label + " — furos por item"} type="number" min={1} max={100} step={1} inputMode="numeric"
                    value={value.holesPerItem[key] || ""} placeholder="1"
                    onChange={(e) => update({ holesPerItem: { ...value.holesPerItem, [key]: number(e.target.value, 100) } })}
                    className="mt-1 min-h-11 w-full rounded-md border border-input bg-background px-2 text-sm" />
                </label>
              </div>
            </div>
          ))}
          <label className="block text-xs font-medium">Outros furos
            <input aria-label="Outros furos" type="number" min={0} max={1000} step={1} inputMode="numeric"
              value={value.extraHoles || ""} placeholder="0" onChange={(e) => update({ extraHoles: number(e.target.value, 1000) })}
              className="mt-1 min-h-11 w-full rounded-md border border-input bg-background px-2 text-sm" />
          </label>
          <p className="text-xs text-muted-foreground">Furos por item são sugestões editáveis. Alvenaria: {formatInstallationCents(INSTALLATION_PRICING.masonryHoleCents)} por furo. Outros materiais precisam de avaliação.</p>
        </>
      )}
      {value.mode === "time" && (
        <label className="block text-xs font-medium">Tempo estimado, em minutos
          <input aria-label="Tempo estimado em minutos" type="number" min={1} max={1440} step={1} inputMode="numeric"
            value={value.minutes || ""} placeholder="20" onChange={(e) => update({ minutes: number(e.target.value, 1440) })}
            className="mt-1 min-h-11 w-full rounded-md border border-input bg-background px-2 text-sm" />
          <span className="mt-1 block text-muted-foreground">{formatInstallationCents(INSTALLATION_PRICING.timeBlockCents)} por bloco de {INSTALLATION_PRICING.timeBlockMinutes} min. Excedente de 1 a 10 min = meia fração ({formatInstallationCents(INSTALLATION_PRICING.halfBlockCents)}); de 11 a 19 min = bloco cheio. Não somado ao preço por furo.</span>
        </label>
      )}
      {value.mode !== "none" && (
        <div aria-live="polite" role="status" className="rounded-md border border-primary/30 bg-primary/5 p-3">
          {!scopeOk ? <p className="text-xs">Informe uma quantidade válida para calcular ou escolha avaliação técnica.</p> :
            quote?.status === "estimate" ? <>
              <p className="text-xs text-muted-foreground">Subtotal estimado de mão de obra</p>
              <p className="text-xl font-bold tabular-nums">{formatInstallationCents(quote.cents)}</p>
              <p className="text-xs">{quote.mode === "holes" ? `${quote.holes} furos estimados` : `${quote.blocks} bloco(s) de ${INSTALLATION_PRICING.timeBlockMinutes} min${quote.halfFraction ? " + meia fração" : ""}`}</p>
            </> : <p className="text-sm font-medium">Valor sob avaliação — material sem tarifa definida.</p>}
          <p className="mt-1 text-xs text-muted-foreground">Materiais, acesso, deslocamento e demais condições serão confirmados antes de contratar.</p>
        </div>
      )}
    </fieldset>
  );
}
