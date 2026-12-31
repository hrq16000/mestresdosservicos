import { useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { format } from "date-fns";
import { CalendarIcon, MessageCircle, ShieldCheck, ParkingCircle, Loader2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { z } from "zod";
import ServicePriceEstimator from "@/components/ServicePriceEstimator";
import MediaRequiredNotice from "@/components/MediaRequiredNotice";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { trackLeadSubmit, trackWhatsApp } from "@/lib/track";

const SITE = "https://www.mestredosservicos.com.br";
const PHONE = "5541997452053";

const SERVICES = [
  "Elétrica","Hidráulica","Marido de Aluguel","Montagem de Móveis","Informática / Redes",
  "Conserto de Eletrônicos","CFTV (Câmeras)","Pintura","Ar-condicionado","Outro",
];
const CITIES = ["Curitiba","São José dos Pinhais","Pinhais","Colombo","Araucária","Campo Largo"];
const PERIODS: Array<{ value: "manha"|"tarde"|"noite"|"flexivel"; label: string }> = [
  { value: "manha", label: "Manhã (08h–12h)" },
  { value: "tarde", label: "Tarde (13h–18h)" },
  { value: "noite", label: "Noite (18h–21h)" },
  { value: "flexivel", label: "Flexível" },
];

const Schema = z.object({
  nome: z.string().trim().min(2).max(120),
  telefone: z.string().trim().refine((v) => v.replace(/\D/g, "").length >= 10, "Telefone inválido"),
  servico: z.string().min(2),
  cidade: z.string().min(2),
  bairro: z.string().max(80).optional().or(z.literal("")),
  endereco: z.string().max(200).optional().or(z.literal("")),
  parking_info: z.string().max(200).optional().or(z.literal("")),
  observacoes: z.string().max(1000).optional().or(z.literal("")),
  preferred_date: z.date(),
  preferred_period: z.enum(["manha","tarde","noite","flexivel"]),
  terms_accepted: z.literal(true, { errorMap: () => ({ message: "Você precisa aceitar os termos." }) }),
});

const AgendarDiagnostico = () => {
  const [date, setDate] = useState<Date | undefined>();
  const [period, setPeriod] = useState<"manha"|"tarde"|"noite"|"flexivel">("flexivel");
  const [terms, setTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = Schema.safeParse({
      nome: String(fd.get("nome") || ""),
      telefone: String(fd.get("telefone") || ""),
      servico: String(fd.get("servico") || ""),
      cidade: String(fd.get("cidade") || ""),
      bairro: String(fd.get("bairro") || ""),
      endereco: String(fd.get("endereco") || ""),
      parking_info: String(fd.get("parking_info") || ""),
      observacoes: String(fd.get("observacoes") || ""),
      preferred_date: date as Date,
      preferred_period: period,
      terms_accepted: terms as true,
    });
    if (!parsed.success) {
      const first = Object.values(parsed.error.flatten().fieldErrors)[0]?.[0] || "Verifique os dados.";
      toast.error(first);
      return;
    }
    setLoading(true);
    const data = parsed.data;
    const { error } = await supabase.from("diagnostic_appointments").insert({
      nome: data.nome,
      telefone: data.telefone,
      servico: data.servico,
      cidade: data.cidade,
      bairro: data.bairro || null,
      endereco: data.endereco || null,
      parking_info: data.parking_info || null,
      observacoes: data.observacoes || null,
      preferred_date: format(data.preferred_date, "yyyy-MM-dd"),
      preferred_period: data.preferred_period,
      terms_accepted: true,
      source: "web_form",
      user_agent: navigator.userAgent.slice(0, 300),
    });
    setLoading(false);
    if (error) {
      toast.error("Não foi possível agendar agora. Tente pelo WhatsApp.");
      return;
    }
    trackLeadSubmit({ surface: "diagnostic_scheduling", service: data.servico, city: data.cidade });
    toast.success("Agendamento enviado! Vamos confirmar pelo WhatsApp em breve.");

    const periodLabel = PERIODS.find((p) => p.value === data.preferred_period)?.label || data.preferred_period;
    const msg =
      `Olá! Acabei de agendar um *diagnóstico* pelo site.%0A%0A` +
      `*Nome:* ${data.nome}%0A` +
      `*Serviço:* ${data.servico}%0A` +
      `*Cidade/Bairro:* ${data.cidade}${data.bairro ? " — " + data.bairro : ""}%0A` +
      `*Data preferida:* ${format(data.preferred_date, "dd/MM/yyyy")} (${periodLabel})%0A` +
      (data.endereco ? `*Endereço:* ${data.endereco}%0A` : "") +
      (data.parking_info ? `*Estacionamento:* ${data.parking_info}%0A` : "") +
      `%0AConfirmo a *política de diagnóstico R$ 99,99*: cobrado apenas se eu cancelar ou não aprovar o orçamento. Se aprovado, é abatido do total.`;
    const wpp = `https://wa.me/${PHONE}?text=${msg}`;
    trackWhatsApp({ surface: "diagnostic_scheduling_confirm", service: data.servico, city: data.cidade });
    window.open(wpp, "_blank", "noopener");
  };

  const canonical = `${SITE}/agendar-diagnostico`;

  return (
    <>
      <Helmet>
        <title>Agendar diagnóstico técnico em Curitiba e SJP — Mestre dos Serviços</title>
        <meta name="description" content="Agende a visita técnica de diagnóstico (R$ 90, cobrado apenas se cancelar ou não aprovar). Atendemos Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo." />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Agendar diagnóstico técnico — Mestre dos Serviços" />
        <meta property="og:description" content="Visita técnica de diagnóstico R$ 90, abatida se aprovar o orçamento. Curitiba e região metropolitana." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1 container py-10">
          <header className="max-w-3xl mx-auto text-center mb-8">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-3">
              Agendar diagnóstico técnico
            </h1>
            <p className="text-base md:text-lg text-muted-foreground">
              Inspeção presencial com técnico especializado em Curitiba, São José dos Pinhais e região.
              Diagnóstico claro, fotos e orçamento escrito por etapas.
            </p>
          </header>

          <div className="max-w-3xl mx-auto mb-4">
            <MediaRequiredNotice step="agendamento" />
          </div>

          <div className="max-w-3xl mx-auto grid md:grid-cols-3 gap-3 mb-6 text-sm">
            <Card className="p-3 flex items-start gap-2 border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-950/20">
              <ShieldCheck className="h-4 w-4 text-emerald-600 mt-0.5" />
              <div>
                <strong>R$ 99,99 só se cancelar/não aprovar.</strong> Aprovou? Abatido do total.
              </div>
            </Card>
            <Card className="p-3 flex items-start gap-2">
              <CalendarIcon className="h-4 w-4 text-primary mt-0.5" />
              <div>Janela de chegada de até 60 min antes do horário confirmado.</div>
            </Card>
            <Card className="p-3 flex items-start gap-2">
              <ParkingCircle className="h-4 w-4 text-primary mt-0.5" />
              <div>Em condomínios sem vaga de visita, informe ponto de estacionamento próximo.</div>
            </Card>
          </div>

          <div className="max-w-3xl mx-auto mb-6">
            <ServicePriceEstimator />
          </div>

          <Card className="max-w-3xl mx-auto p-5 md:p-7">
            <form onSubmit={onSubmit} className="grid md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label htmlFor="nome">Nome completo *</Label>
                <Input id="nome" name="nome" required maxLength={120} />
              </div>
              <div className="space-y-1">
                <Label htmlFor="telefone">WhatsApp *</Label>
                <Input id="telefone" name="telefone" required placeholder="(41) 99999-9999" maxLength={20} inputMode="tel" />
              </div>

              <div className="space-y-1">
                <Label>Serviço *</Label>
                <Select name="servico" defaultValue="Elétrica">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-background z-50">
                    {SERVICES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
                <input type="hidden" name="_servico_helper" />
              </div>
              <div className="space-y-1">
                <Label>Cidade *</Label>
                <Select name="cidade" defaultValue="Curitiba">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-background z-50">
                    {CITIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1">
                <Label htmlFor="bairro">Bairro</Label>
                <Input id="bairro" name="bairro" maxLength={80} />
              </div>
              <div className="space-y-1">
                <Label htmlFor="endereco">Endereço (rua e número)</Label>
                <Input id="endereco" name="endereco" maxLength={200} />
              </div>

              <div className="space-y-1">
                <Label>Data preferida *</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}
                    >
                      <CalendarIcon className="h-4 w-4 mr-2" />
                      {date ? format(date, "dd/MM/yyyy") : "Escolher data"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-background z-50" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      disabled={(d) => d < new Date(new Date().setHours(0,0,0,0))}
                      initialFocus
                      className={cn("p-3 pointer-events-auto")}
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-1">
                <Label>Período preferido *</Label>
                <Select value={period} onValueChange={(v) => setPeriod(v as typeof period)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-background z-50">
                    {PERIODS.map((p) => <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1 md:col-span-2">
                <Label htmlFor="parking_info">Informações de estacionamento</Label>
                <Input id="parking_info" name="parking_info" placeholder="Vaga de visita, rua livre, zona azul, etc." maxLength={200} />
              </div>

              <div className="space-y-1 md:col-span-2">
                <Label htmlFor="observacoes">Descreva o problema</Label>
                <Textarea id="observacoes" name="observacoes" rows={4} maxLength={1000} placeholder="Ex.: disjuntor desarma toda vez que ligo o chuveiro." />
              </div>

              <div className="md:col-span-2 rounded-lg border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-3 text-[12px] text-amber-900 dark:text-amber-200">
                <p>
                  <strong>Política do diagnóstico (CDC):</strong> a visita técnica de R$ 99,99 é cobrada
                  somente se você <em>cancelar a visita já agendada</em> ou <em>não aprovar o orçamento</em>.
                  Aprovando o serviço, esse valor é integralmente abatido do total. Materiais, peças e
                  deslocamentos especiais entram em orçamento escrito antes da execução.
                </p>
              </div>

              <div className="md:col-span-2 flex items-start gap-2">
                <Checkbox id="terms" checked={terms} onCheckedChange={(v) => setTerms(Boolean(v))} />
                <Label htmlFor="terms" className="text-sm font-normal leading-snug cursor-pointer">
                  Li e aceito a política de diagnóstico (R$ 99,99 cobrado apenas em caso de cancelamento
                  ou não-aprovação do orçamento) e autorizo o contato pelo WhatsApp informado.
                </Label>
              </div>

              <div className="md:col-span-2 flex flex-wrap gap-2">
                <Button type="submit" variant="hero" size="lg" disabled={loading}>
                  {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <MessageCircle className="h-4 w-4 mr-2" />}
                  Confirmar agendamento e abrir WhatsApp
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={`https://wa.me/${PHONE}?text=Ol%C3%A1!%20Quero%20agendar%20um%20diagn%C3%B3stico.`} target="_blank" rel="noopener">
                    Falar agora no WhatsApp
                  </a>
                </Button>
              </div>
            </form>
          </Card>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default AgendarDiagnostico;