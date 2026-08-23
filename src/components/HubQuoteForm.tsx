import { useMemo, useRef, useState } from "react";
import { Link } from "@/lib/router-compat";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { MessageCircle, Building2 } from "lucide-react";
import { CAPITAIS_POR_REGIAO } from "@/data/capitaisBrasil";
import { trackWhatsApp } from "@/lib/track";
import { validateAttempt, markRateLimit, honeypotStyle } from "@/lib/antiSpam";
import MediaRequiredNotice from "@/components/MediaRequiredNotice";

const SERVICES = [
  "Elétrica",
  "Hidráulica",
  "Pintura",
  "Marido de Aluguel",
  "Montagem de Móveis",
  "TI / Informática",
  "Assistência Técnica (eletrodomésticos)",
  "Reparo MacBook / iPhone / Placa de Vídeo",
  "CFTV / Câmeras",
  "Reformas / Pequenas obras",
  "Empreitada / Mestre de obras",
  "Projeto comercial / industrial",
  "Outro",
];

const PAYMENTS = [
  "Pix",
  "Cartão",
  "Boleto",
  "Faturado (corporativo)",
  "Combinar com o prestador",
];

const ALL_CITIES = CAPITAIS_POR_REGIAO.flatMap((r) =>
  r.capitais.map((c) => `${c.nome} (${c.uf})`)
);

const onlyDigits = (s: string) => s.replace(/\D/g, "");

interface Props {
  defaultService?: string;
  className?: string;
}

const HubQuoteForm = ({ defaultService = "", className = "" }: Props) => {
  const [service, setService] = useState(defaultService);
  const [city, setCity] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [docType, setDocType] = useState<"cpf" | "cnpj" | "na">("cpf");
  const [doc, setDoc] = useState("");
  const [needNF, setNeedNF] = useState<"sim" | "nao" | "tanto-faz">("tanto-faz");
  const [payment, setPayment] = useState<string>("Combinar com o prestador");
  const [details, setDetails] = useState("");
  const [accept, setAccept] = useState(false);
  const [hp, setHp] = useState(""); // honeypot
  const mountedAt = useRef<number>(Date.now());
  const [blocked, setBlocked] = useState<string | null>(null);

  const message = useMemo(() => {
    const lines: string[] = [];
    lines.push("Olá! Vim pelo *Hub Nacional de Prestadores* do site.");
    if (name) lines.push(`*Nome:* ${name}`);
    if (phone) lines.push(`*Telefone:* ${phone}`);
    if (service) lines.push(`*Serviço:* ${service}`);
    if (city) lines.push(`*Cidade:* ${city}${neighborhood ? ` — ${neighborhood}` : ""}`);
    if (docType !== "na" && doc) {
      lines.push(`*${docType.toUpperCase()}:* ${doc}`);
    } else if (docType === "na") {
      lines.push(`*Cadastro:* sem CPF/CNPJ informado`);
    }
    lines.push(`*Nota fiscal:* ${needNF === "sim" ? "Sim, preciso de NF" : needNF === "nao" ? "Não preciso" : "Tanto faz"}`);
    lines.push(`*Pagamento preferido:* ${payment}`);
    if (details) lines.push(`\n*Detalhes:* ${details}`);
    lines.push(
      "\n_Entendi que valores, prazos, emissão de NF e condições variam conforme escopo, deslocamento, cidade e prestador parceiro, e que vou receber orçamento pré-aprovado antes de qualquer execução._"
    );
    return lines.join("\n");
  }, [name, phone, service, city, neighborhood, docType, doc, needNF, payment, details]);

  const canSend =
    service.trim().length > 0 &&
    city.trim().length > 0 &&
    name.trim().length >= 2 &&
    onlyDigits(phone).length >= 8 &&
    accept;

  const waUrl = `https://wa.me/5541997452053?text=${encodeURIComponent(message)}`;

  return (
    <Card className={`p-5 md:p-6 ${className}`}>
      <MediaRequiredNotice step="contato" className="mb-4" />
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-primary/10 rounded-xl p-3">
          <Building2 className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h3 className="font-display text-xl font-bold text-foreground">
            Solicitar orçamento — Hub Nacional
          </h3>
          <p className="text-sm text-muted-foreground">
            Preencha os campos. A mensagem do WhatsApp será gerada automaticamente.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* honeypot — não exibido para usuários reais */}
        <div aria-hidden="true" style={honeypotStyle}>
          <label>
            Não preencher
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={hp}
              onChange={(e) => setHp(e.target.value)}
            />
          </label>
        </div>
        <div>
          <Label className="text-xs uppercase tracking-wide text-muted-foreground">Serviço *</Label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-1 w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="">Selecione o serviço</option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <Label className="text-xs uppercase tracking-wide text-muted-foreground">Cidade / UF *</Label>
          <input
            list="hub-cities"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Ex.: São Paulo (SP)"
            className="mt-1 w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          />
          <datalist id="hub-cities">
            {ALL_CITIES.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </div>

        <div>
          <Label className="text-xs uppercase tracking-wide text-muted-foreground">Bairro (opcional)</Label>
          <Input value={neighborhood} onChange={(e) => setNeighborhood(e.target.value)} placeholder="Bairro / referência" maxLength={120} />
        </div>

        <div>
          <Label className="text-xs uppercase tracking-wide text-muted-foreground">Nome *</Label>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Seu nome" maxLength={120} />
        </div>

        <div>
          <Label className="text-xs uppercase tracking-wide text-muted-foreground">WhatsApp *</Label>
          <Input
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(DDD) 9xxxx-xxxx"
            maxLength={20}
          />
        </div>

        <div>
          <Label className="text-xs uppercase tracking-wide text-muted-foreground">Cadastro</Label>
          <RadioGroup
            value={docType}
            onValueChange={(v) => setDocType(v as "cpf" | "cnpj" | "na")}
            className="flex flex-wrap gap-3 mt-2"
          >
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem value="cpf" id="hub-cpf" /> CPF
            </label>
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem value="cnpj" id="hub-cnpj" /> CNPJ
            </label>
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem value="na" id="hub-na" /> Não informar agora
            </label>
          </RadioGroup>
          {docType !== "na" && (
            <Input
              className="mt-2"
              value={doc}
              onChange={(e) => setDoc(e.target.value)}
              placeholder={docType === "cpf" ? "000.000.000-00" : "00.000.000/0000-00"}
              maxLength={20}
            />
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div>
          <Label className="text-xs uppercase tracking-wide text-muted-foreground">Precisa de Nota Fiscal?</Label>
          <RadioGroup
            value={needNF}
            onValueChange={(v) => setNeedNF(v as "sim" | "nao" | "tanto-faz")}
            className="flex flex-wrap gap-3 mt-2"
          >
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem value="sim" id="hub-nf-sim" /> Sim
            </label>
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem value="nao" id="hub-nf-nao" /> Não
            </label>
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem value="tanto-faz" id="hub-nf-tf" /> Tanto faz
            </label>
          </RadioGroup>
        </div>

        <div>
          <Label className="text-xs uppercase tracking-wide text-muted-foreground">Forma de pagamento (opcional)</Label>
          <select
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
            className="mt-1 w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            {PAYMENTS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <Label className="text-xs uppercase tracking-wide text-muted-foreground">Detalhes do serviço</Label>
        <Textarea
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Descreva o que precisa, quantidade, prazo, equipamento, marca/modelo, etc."
          maxLength={1500}
          rows={4}
          className="mt-1"
        />
      </div>

      <div className="mt-4 rounded-lg bg-muted/40 border border-border/40 p-3">
        <p className="text-xs font-semibold text-muted-foreground mb-1">Prévia da mensagem</p>
        <pre className="text-xs whitespace-pre-wrap font-sans text-foreground/90">{message}</pre>
      </div>

      <label className="flex items-start gap-2 mt-4 text-xs text-muted-foreground">
        <Checkbox checked={accept} onCheckedChange={(v) => setAccept(v === true)} className="mt-0.5" />
        <span>
          Li e aceito os{" "}
          <Link to="/termos-orcamento-pre-aprovado" target="_blank" rel="noopener" className="underline font-medium">
            Termos
          </Link>
          . Entendo que valores, prazos e emissão de NF dependem do escopo, cidade e prestador parceiro,
          e que receberei orçamento pré-aprovado antes de qualquer execução.
        </span>
      </label>

      <a
        href={canSend ? waUrl : undefined}
        target="_blank"
        rel="noopener noreferrer"
        aria-disabled={!canSend}
        onClick={(e) => {
          if (!canSend) {
            e.preventDefault();
            return;
          }
          const v = validateAttempt({
            honeypot: hp,
            mountedAt: mountedAt.current,
            scope: "hub_form",
            intervalMs: 15_000,
          });
          if (!v.ok) {
            e.preventDefault();
            if (v.reason === "rate_limited") {
              setBlocked(`Aguarde ${Math.ceil((v.waitMs ?? 0) / 1000)}s antes de reenviar.`);
            } else {
              setBlocked("Não foi possível enviar agora. Recarregue a página e tente novamente.");
            }
            return;
          }
          markRateLimit("hub_form");
          setBlocked(null);
          trackWhatsApp({ surface: "hub_form", service, city, label: "hub_quote_submit" });
        }}
      >
        <Button
          type="button"
          size="lg"
          variant="whatsapp"
          disabled={!canSend}
          className="cta-shine w-full mt-4 gap-2"
        >
          <MessageCircle className="h-5 w-5" />
          Enviar para o WhatsApp
        </Button>
      </a>
      {!canSend && (
        <p className="text-[11px] text-muted-foreground text-center mt-2">
          Preencha serviço, cidade, nome, WhatsApp e aceite os Termos para liberar o envio.
        </p>
      )}
      {blocked && (
        <p className="text-[11px] text-destructive text-center mt-2" role="alert">
          {blocked}
        </p>
      )}
    </Card>
  );
};

export default HubQuoteForm;