import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { trackClick } from "@/lib/track";

const SEGMENTOS = [
  "Materiais de construção",
  "Distribuidor / atacado",
  "Imobiliária / administradora",
  "Condomínio",
  "Indústria / facilities",
  "Outro",
];

const TIPOS = [
  "Display responsivo",
  "Patrocínio de seção",
  "Presença por localidade",
  "Publieditorial no blog",
];

/**
 * Formulário curto de solicitação de proposta de mídia. Não cria backend novo:
 * monta a mensagem e abre o WhatsApp comercial já preenchido.
 * GA4: evento `publicidade_lead` (respeita o Consent Mode v2 via trackClick).
 */
const PublicidadeLeadForm = () => {
  const [segmento, setSegmento] = useState(SEGMENTOS[0]);
  const [tipo, setTipo] = useState(TIPOS[0]);
  const [local, setLocal] = useState("");
  const [empresa, setEmpresa] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    trackClick({
      event: "publicidade_lead",
      surface: "publicidade_form",
      label: "solicitar_proposta",
      category: segmento,
      city: local,
    });
    const msg = [
      "Olá! Quero solicitar uma proposta de mídia no portal Mestre dos Serviços.",
      `Empresa: ${empresa || "(não informado)"}`,
      `Segmento: ${segmento}`,
      `Cidade/bairro de interesse: ${local || "(não informado)"}`,
      `Tipo de anúncio: ${tipo}`,
    ].join("\n");
    // quiz-allowed: envio explícito do formulário de proposta de mídia (B2B), não é fluxo de serviço técnico com triagem de fotos.
    window.open(`https://wa.me/5541997452053?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  return (
    <form onSubmit={submit} className="mt-5 grid gap-4 rounded-lg border border-border bg-card p-5 md:grid-cols-2">
      <div className="md:col-span-2">
        <Label htmlFor="pub-empresa">Empresa</Label>
        <Input
          id="pub-empresa"
          value={empresa}
          onChange={(e) => setEmpresa(e.target.value)}
          placeholder="Ex.: Casa das Tintas Curitiba"
          maxLength={80}
        />
        <p className="mt-1 text-xs text-muted-foreground">Nome fantasia ou razão social. Ex.: “Casa das Tintas Curitiba”.</p>
      </div>
      <div>
        <Label htmlFor="pub-segmento">Segmento</Label>
        <select
          id="pub-segmento"
          value={segmento}
          onChange={(e) => setSegmento(e.target.value)}
          className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
        >
          {SEGMENTOS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <p className="mt-1 text-xs text-muted-foreground">Escolha o setor mais próximo do seu negócio.</p>
      </div>
      <div>
        <Label htmlFor="pub-tipo">Tipo de anúncio</Label>
        <select
          id="pub-tipo"
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
          className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
        >
          {TIPOS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <p className="mt-1 text-xs text-muted-foreground">Detalhes de cada formato estão na seção acima.</p>
      </div>
      <div className="md:col-span-2">
        <Label htmlFor="pub-local">Cidade / bairro de interesse</Label>
        <Input
          id="pub-local"
          value={local}
          onChange={(e) => setLocal(e.target.value)}
          placeholder="Ex.: Curitiba - Batel"
          maxLength={80}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Formato “Cidade - Bairro”. Ex.: “Curitiba - Batel” ou “São José dos Pinhais - Centro”.
        </p>
      </div>
      <div className="md:col-span-2">
        <Button type="submit" size="lg" data-cta-surface="publicidade_form">
          <MessageCircle className="mr-2 h-4 w-4" /> Solicitar proposta pelo WhatsApp
        </Button>
        <p className="mt-2 text-xs text-muted-foreground">
          Nenhum dado é armazenado nesta etapa: a mensagem é montada e enviada pelo seu próprio WhatsApp.
        </p>
      </div>
    </form>
  );
};

export default PublicidadeLeadForm;