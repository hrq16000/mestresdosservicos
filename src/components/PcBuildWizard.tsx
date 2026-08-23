import { useMemo, useRef, useState } from "react";
import { Link } from "@/lib/router-compat";
import {
  Cpu,
  FileDown,
  MessageCircle,
  ArrowLeft,
  ArrowRight,
  Loader2,
  CheckCircle2,
  Camera,
  X,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { locationLine } from "@/lib/whatsappTemplates";
import { getUserLocation } from "@/lib/userLocation";
import {
  trackWhatsApp,
  trackQuizOpen,
  trackQuizSubmit,
  trackPdfDownload,
  trackMediaUpload,
} from "@/lib/track";
import { uploadQuizMedia } from "@/lib/quizUpload";
import { generatePcChecklistPdf } from "@/lib/pcChecklistPdf";
import { generatePcOrderPdf, buildPcProtocol } from "@/lib/pcOrderPdf";

const PHONE = "5541997452053";

const USOS = [
  "Jogos (PC Gamer)",
  "Trabalho / escritório",
  "Edição de vídeo e imagem",
  "Projetos 3D / CAD / workstation",
  "Estudo e uso doméstico",
] as const;

const PECAS_OPCOES = [
  { v: "cliente", l: "Eu forneço todas as peças" },
  { v: "parcial", l: "Tenho parte das peças" },
  { v: "orientacao", l: "Quero orientação para comprar" },
] as const;

type Pecas = (typeof PECAS_OPCOES)[number]["v"];

const TOTAL_STEPS = 6;
const DONE_STEP = TOTAL_STEPS;

/** Realce pulsante aplicado ao campo pendente quando o usuário tenta avançar. */
const invalidRing = "ring-2 ring-destructive ring-offset-2 ring-offset-background animate-pulse rounded-lg";

interface Props {
  triggerClassName?: string;
  defaultCity?: string;
  defaultNeighborhood?: string;
}

/**
 * Mini-wizard de orçamento para montagem de PC / PC Gamer.
 * Coleta uso, modelo/lista de peças, origem das peças, cidade/bairro e o aceite
 * de termos, monta a mensagem já formatada e abre o WhatsApp preenchido.
 */
const PcBuildWizard = ({ triggerClassName, defaultCity, defaultNeighborhood }: Props) => {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [showError, setShowError] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const cached = typeof window !== "undefined" ? getUserLocation() : null;
  const [uso, setUso] = useState<string>("");
  const [modelo, setModelo] = useState("");
  const [pecas, setPecas] = useState<Pecas | "">("");
  const [listaPecas, setListaPecas] = useState("");
  const [city, setCity] = useState(defaultCity || cached?.city || "");
  const [neighborhood, setNeighborhood] = useState(defaultNeighborhood || cached?.neighborhood || "");
  const [aceite, setAceite] = useState(false);
  const [lgpd, setLgpd] = useState(false);
  const [anexos, setAnexos] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadErro, setUploadErro] = useState("");
  const [protocolo, setProtocolo] = useState("");
  const [osLoading, setOsLoading] = useState(false);

  const pecasLabel = PECAS_OPCOES.find((p) => p.v === pecas)?.l || "";

  const message = useMemo(() => {
    const linhas = [
      "Olá! Quero um orçamento de *montagem de computador*.",
      "",
      ...(protocolo ? [`*Protocolo da pré-OS:* ${protocolo}`, ""] : []),
      `*Uso pretendido:* ${uso || "não informado"}`,
      `*Configuração / modelo desejado:* ${modelo || "a definir com o técnico"}`,
      `*Peças:* ${pecasLabel || "não informado"}`,
    ];
    if (listaPecas.trim()) linhas.push(`*Lista de peças:* ${listaPecas.trim()}`);
    const loc = locationLine(city, neighborhood || undefined);
    if (loc) linhas.push(loc);
    if (anexos.length) {
      linhas.push("", `*Fotos/vídeos enviados (${anexos.length}):*`, ...anexos.map((u, i) => `${i + 1}. ${u}`));
    }
    linhas.push(
      "",
      "Li e aceito os Termos e Condições, a tabela de preços e a política de peças do cliente.",
      "Autorizo o tratamento dos meus dados e arquivos para orçamento, execução e garantia (LGPD).",
      "Vou enviar fotos e vídeos das peças/equipamento para iniciar o atendimento.",
    );
    return linhas.join("\n");
  }, [uso, modelo, pecasLabel, listaPecas, city, neighborhood, protocolo, anexos]);

  const stepValid = [
    !!uso,
    modelo.trim().length >= 3,
    !!pecas,
    anexos.length > 0,
    city.trim().length >= 2,
    aceite && lgpd,
  ];
  const canAdvance = stepValid[step] === true;

  const pendingMsg = [
    "Escolha uma opção de uso para continuar.",
    "Descreva a configuração desejada (mínimo 3 caracteres).",
    "Selecione quem fornece as peças.",
    "Envie pelo menos 1 foto ou vídeo — é obrigatório para iniciar o atendimento.",
    "Informe a cidade do atendimento.",
    "Marque o aceite dos termos e o consentimento LGPD.",
  ][step];

  const next = () => {
    if (!canAdvance) {
      setShowError(true);
      return;
    }
    setShowError(false);
    setStep((s) => s + 1);
  };

  const onFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploadErro("");
    setUploading(true);
    try {
      for (const file of Array.from(files).slice(0, 6)) {
        const { url } = await uploadQuizMedia(file);
        setAnexos((a) => (a.includes(url) ? a : [...a, url]));
        trackMediaUpload({ surface: "pc_build_wizard", service: "montagem-de-pc", label: file.type });
      }
      setShowError(false);
    } catch (e) {
      setUploadErro(
        e instanceof Error ? e.message : "Não foi possível enviar o arquivo. Tente novamente ou envie pelo WhatsApp.",
      );
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const enviar = () => {
    const proto = protocolo || buildPcProtocol();
    setProtocolo(proto);
    const texto = message.includes("Protocolo da pré-OS")
      ? message
      : message.replace(
          "Olá! Quero um orçamento de *montagem de computador*.\n",
          `Olá! Quero um orçamento de *montagem de computador*.\n\n*Protocolo da pré-OS:* ${proto}\n`,
        );
    trackQuizSubmit({ surface: "pc_build_wizard", service: "montagem-de-pc", city, neighborhood });
    trackWhatsApp({
      surface: "pc_build_wizard",
      label: "Enviar orçamento de montagem",
      service: "montagem-de-pc",
      city,
      neighborhood,
    });
    // quiz-allowed: envio final do wizard, já com dados e consentimento coletados nas etapas
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
    setStep(DONE_STEP);
  };

  const baixarOs = async () => {
    setOsLoading(true);
    try {
      trackPdfDownload({ surface: "pc_build_wizard", label: "pre_os", service: "montagem-de-pc", city, neighborhood });
      await generatePcOrderPdf({
        protocolo: protocolo || buildPcProtocol(),
        uso,
        modelo,
        pecas: pecasLabel,
        listaPecas,
        cidade: city,
        bairro: neighborhood,
        aceite,
        lgpd,
        anexos,
      });
    } finally {
      setOsLoading(false);
    }
  };

  const baixarPdf = async () => {
    setPdfLoading(true);
    try {
      trackPdfDownload({ surface: "pc_build_wizard", label: "checklist", service: "montagem-de-pc", city });
      await generatePcChecklistPdf({
        cidade: city || undefined,
        uso: uso || undefined,
        pecasCliente: pecas === "cliente" || pecas === "parcial",
      });
    } finally {
      setPdfLoading(false);
    }
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-3 justify-center w-full">
        <Button
          size="lg"
          className={`w-full sm:w-auto min-h-11 ${triggerClassName ?? ""}`}
          onClick={() => {
            trackQuizOpen({ surface: "pc_build_wizard", service: "montagem-de-pc" });
            setStep(0);
            setShowError(false);
            setOpen(true);
          }}
        >
          <Cpu className="h-5 w-5" />
          Montar meu orçamento em 1 minuto
        </Button>
        <Button size="lg" variant="outline" className="w-full sm:w-auto min-h-11" onClick={baixarPdf} disabled={pdfLoading}>
          {pdfLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <FileDown className="h-5 w-5" />}
          Baixar checklist de entrega (PDF)
        </Button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-[calc(100vw-1.5rem)] max-w-lg max-h-[88vh] overflow-y-auto p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle className="text-base sm:text-lg">
              {step === DONE_STEP
                ? "Pré-Ordem de Serviço aberta"
                : `Orçamento de montagem — etapa ${step + 1} de ${TOTAL_STEPS}`}
            </DialogTitle>
            <DialogDescription className="text-sm">
              {step === DONE_STEP
                ? "Baixe o PDF e anexe no WhatsApp junto com as fotos e vídeos."
                : "Responda em segundos e a mensagem chega no WhatsApp já preenchida."}
            </DialogDescription>
          </DialogHeader>

          {step < DONE_STEP && (
            <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden" aria-hidden="true">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
              />
            </div>
          )}

          {showError && step < DONE_STEP && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-destructive/50 bg-destructive/10 p-2.5 text-sm text-destructive"
            >
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
              <span>{pendingMsg}</span>
            </div>
          )}

          {step === 0 && (
            <div className={`space-y-2 ${showError ? invalidRing : ""}`}>
              <Label>Para que você vai usar o computador?</Label>
              <div className="grid gap-2">
                {USOS.map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUso(u)}
                    className={`text-left rounded-lg border px-3 py-2.5 text-sm transition-colors ${
                      uso === u ? "border-primary bg-primary/10 font-medium" : "border-border hover:bg-muted"
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-2">
              <Label htmlFor="pcw-modelo">Modelo ou configuração desejada</Label>
              <Input
                id="pcw-modelo"
                value={modelo}
                maxLength={140}
                onChange={(e) => {
                  setModelo(e.target.value);
                  if (e.target.value.trim().length >= 3) setShowError(false);
                }}
                aria-invalid={showError}
                className={showError ? invalidRing : ""}
                placeholder="Ex.: Ryzen 5 7600 + RTX 4060 + 32GB"
              />
              <p className="text-xs text-muted-foreground">
                Não sabe ainda? Escreva o orçamento aproximado e o que pretende rodar.
              </p>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <Label>As peças são fornecidas por você?</Label>
              <div className={`grid gap-2 ${showError ? invalidRing : ""}`}>
                {PECAS_OPCOES.map((p) => (
                  <button
                    key={p.v}
                    type="button"
                    onClick={() => {
                      setPecas(p.v);
                      setShowError(false);
                    }}
                    className={`text-left rounded-lg border px-3 py-2.5 text-sm transition-colors ${
                      pecas === p.v ? "border-primary bg-primary/10 font-medium" : "border-border hover:bg-muted"
                    }`}
                  >
                    {p.l}
                  </button>
                ))}
              </div>
              <Textarea
                value={listaPecas}
                maxLength={600}
                onChange={(e) => setListaPecas(e.target.value)}
                placeholder="Opcional: cole aqui a lista de peças que já tem."
                rows={3}
              />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3">
              <Label>Fotos e vídeos das peças / equipamento <span className="text-destructive">*</span></Label>
              <p className="text-xs text-muted-foreground">
                Obrigatório para iniciar o atendimento. Envie fotos das peças, etiquetas/modelo e vídeo do defeito
                quando houver. Os arquivos entram na pré-OS e no PDF, evitando retrabalho.
              </p>
              <input
                ref={fileRef}
                type="file"
                accept="image/*,video/*"
                multiple
                capture="environment"
                className="sr-only"
                onChange={(e) => onFiles(e.target.files)}
              />
              <Button
                type="button"
                variant="outline"
                className={`w-full min-h-11 ${showError && !anexos.length ? invalidRing : ""}`}
                disabled={uploading}
                onClick={() => fileRef.current?.click()}
              >
                {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />}
                {uploading ? "Enviando..." : "Adicionar fotos / vídeos"}
              </Button>
              {uploadErro && (
                <p className="text-xs text-destructive" role="alert">
                  {uploadErro}
                </p>
              )}
              {anexos.length > 0 && (
                <ul className="grid grid-cols-3 gap-2">
                  {anexos.map((url, i) => (
                    <li key={url} className="relative rounded-lg border border-border overflow-hidden bg-muted">
                      <img
                        src={url}
                        alt={`Anexo ${i + 1} das peças enviadas`}
                        loading="lazy"
                        width={120}
                        height={90}
                        className="h-20 w-full object-cover"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.display = "none";
                        }}
                      />
                      <button
                        type="button"
                        aria-label={`Remover anexo ${i + 1}`}
                        onClick={() => setAnexos((a) => a.filter((u) => u !== url))}
                        className="absolute top-1 right-1 rounded-full bg-background/90 p-1 border border-border"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="pcw-city">Cidade</Label>
                <Input
                  id="pcw-city"
                  value={city}
                  maxLength={60}
                  onChange={(e) => {
                    setCity(e.target.value);
                    if (e.target.value.trim().length >= 2) setShowError(false);
                  }}
                  aria-invalid={showError}
                  className={showError ? invalidRing : ""}
                  placeholder="Curitiba"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="pcw-bairro">Bairro (opcional)</Label>
                <Input
                  id="pcw-bairro"
                  value={neighborhood}
                  maxLength={60}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  placeholder="Batel"
                />
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-3">
              <div className="rounded-lg border border-border bg-muted/40 p-3 text-xs whitespace-pre-wrap max-h-40 overflow-y-auto">
                {message}
              </div>
              <label className={`flex items-start gap-2 text-sm p-1 ${showError && !aceite ? invalidRing : ""}`}>
                <Checkbox
                  checked={aceite}
                  onCheckedChange={(v) => {
                    setAceite(v === true);
                    if (v === true && lgpd) setShowError(false);
                  }}
                  className="mt-0.5"
                  aria-label="Aceitar termos e políticas"
                />
                <span>
                  Li e aceito os{" "}
                  <Link to="/termos-orcamento-pre-aprovado" target="_blank" rel="noopener" className="underline">
                    Termos, Condições, Valores e Prazos
                  </Link>
                  , a{" "}
                  <Link to="/tabela-de-precos" target="_blank" rel="noopener" className="underline">
                    tabela de preços
                  </Link>{" "}
                  e a{" "}
                  <Link to="/politica-pecas-do-cliente" target="_blank" rel="noopener" className="underline">
                    política de peças do cliente
                  </Link>
                  , além dos{" "}
                  <Link to="/termos-eletronicos-e-informatica" target="_blank" rel="noopener" className="underline">
                    termos específicos para eletrônicos e informática
                  </Link>
                  , incluindo a regra de valoração do equipamento em caso de seguro ou sinistro (valor pode ser inferior
                  a 1/3 do declarado).
                </span>
              </label>
              <label className={`flex items-start gap-2 text-sm p-1 ${showError && !lgpd ? invalidRing : ""}`}>
                <Checkbox
                  checked={lgpd}
                  onCheckedChange={(v) => {
                    setLgpd(v === true);
                    if (v === true && aceite) setShowError(false);
                  }}
                  className="mt-0.5"
                  aria-label="Consentimento LGPD"
                />
                <span>
                  Autorizo, nos termos da LGPD, o tratamento dos meus dados (nome de contato, cidade/bairro, telefone do
                  WhatsApp) e dos arquivos enviados para elaborar o orçamento, executar o serviço e comprovar garantia.
                  Os arquivos ficam em armazenamento restrito e podem ser excluídos a qualquer momento mediante
                  solicitação pelo WhatsApp. Detalhes nos{" "}
                  <Link to="/termos-orcamento-pre-aprovado" target="_blank" rel="noopener" className="underline">
                    Termos e Condições
                  </Link>
                  {" e na "}
                  <Link to="/politica-de-privacidade" target="_blank" rel="noopener" className="underline">
                    Política de Privacidade e LGPD
                  </Link>
                  .
                </span>
              </label>
              <p className="text-xs text-muted-foreground">
                O envio de fotos e vídeos das peças ou do equipamento é obrigatório para iniciar o atendimento.
              </p>
            </div>
          )}

          {step === DONE_STEP && (
            <div className="space-y-3">
              <div className="flex items-start gap-2 rounded-lg border border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/30 p-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 shrink-0" />
                <div className="text-sm">
                  <p className="font-semibold">Protocolo {protocolo}</p>
                  <p className="text-muted-foreground">
                    A mensagem foi aberta no WhatsApp com o protocolo. O PDF abaixo é a prova de abertura do
                    atendimento, com os dados que você informou e as condições aceitas.
                  </p>
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <Button variant="outline" className="min-h-11" onClick={baixarOs} disabled={osLoading}>
                  {osLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileDown className="h-4 w-4" />}
                  Baixar pré-OS (PDF)
                </Button>
                <Button variant="outline" className="min-h-11" onClick={baixarPdf} disabled={pdfLoading}>
                  {pdfLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileDown className="h-4 w-4" />}
                  Checklist de entrega (PDF)
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Não abriu o WhatsApp?{" "}
                <a
                  href={`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noopener"
                  className="underline"
                >
                  Reabrir a conversa preenchida
                </a>
                .
              </p>
            </div>
          )}

          {step < DONE_STEP && (
          <div className="flex items-center justify-between gap-2 pt-2">
            <Button
              variant="ghost"
              size="sm"
              className="min-h-11"
              onClick={() => {
                setShowError(false);
                setStep((s) => Math.max(0, s - 1));
              }}
              disabled={step === 0}
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </Button>
            {step < TOTAL_STEPS - 1 ? (
              <Button size="sm" className="min-h-11 flex-1 sm:flex-none" onClick={next}>
                Continuar
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                size="sm"
                variant="whatsapp"
                className="min-h-11 flex-1 sm:flex-none"
                onClick={() => (canAdvance ? enviar() : setShowError(true))}
              >
                <MessageCircle className="h-4 w-4" />
                Enviar no WhatsApp
              </Button>
            )}
          </div>
          )}
          {step === DONE_STEP && (
            <div className="flex justify-end pt-2">
              <Button size="sm" variant="ghost" className="min-h-11" onClick={() => setOpen(false)}>Fechar</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default PcBuildWizard;
