import { invokeFunction } from "@/lib/invokeFunction";
import { useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import {
  Search,
  Loader2,
  CheckCircle2,
  Clock,
  XCircle,
  Save,
  Handshake,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

type Reg = {
  id: string;
  nome: string;
  telefone: string;
  cidade: string;
  uf: string;
  especialidade: string;
  experiencia: string | null;
  observacoes: string | null;
  status: string;
  confirmed_location: boolean;
  created_at: string;
};

const formatPhoneBR = (raw: string) => {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 3)} ${d.slice(3, 7)}-${d.slice(7)}`;
};

const STATUS_LABEL: Record<string, { label: string; icon: any; cls: string }> = {
  pending: { label: "Em análise", icon: Clock, cls: "text-amber-700 bg-amber-500/10 border-amber-500/40" },
  approved: { label: "Aprovado", icon: CheckCircle2, cls: "text-green-700 bg-green-500/10 border-green-500/40" },
  rejected: { label: "Recusado", icon: XCircle, cls: "text-red-700 bg-red-500/10 border-red-500/40" },
};

const MeuCadastroPrestador = () => {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [reg, setReg] = useState<Reg | null>(null);
  const [notFound, setNotFound] = useState(false);

  const [cidade, setCidade] = useState("");
  const [uf, setUf] = useState("");
  const [observacoes, setObservacoes] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [saving, setSaving] = useState(false);

  const lookup = async () => {
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) return toast.error("Informe seu WhatsApp com DDD.");
    setLoading(true);
    setNotFound(false);
    setReg(null);
    try {
      const { data, error } = await invokeFunction("partner-self-service", {
        body: { action: "lookup", phone: digits },
      });
      if (error) throw error;
      if (!data?.found) {
        setNotFound(true);
      } else {
        const r: Reg = data.registration;
        setReg(r);
        setCidade(r.cidade);
        setUf(r.uf);
        setObservacoes(r.observacoes || "");
        setConfirmed(!!r.confirmed_location);
      }
    } catch (e: any) {
      toast.error(e?.message || "Erro ao consultar cadastro.");
    } finally {
      setLoading(false);
    }
  };

  const save = async () => {
    if (!reg) return;
    if (cidade.trim().length < 2 || !/^[A-Z]{2}$/.test(uf)) {
      return toast.error("Confirme cidade e UF (2 letras).");
    }
    const digits = reg.telefone.replace(/\D/g, "");
    const last4 = digits.slice(-4);
    setSaving(true);
    try {
      const { data, error } = await invokeFunction("partner-self-service", {
        body: {
          action: "update",
          phone: digits,
          last4,
          cidade: cidade.trim(),
          uf: uf.trim().toUpperCase(),
          observacoes,
          confirmed_location: confirmed,
        },
      });
      if (error) throw error;
      if (data?.registration) {
        setReg(data.registration);
        toast.success("Dados atualizados.");
      }
    } catch (e: any) {
      toast.error(e?.message || "Não foi possível salvar.");
    } finally {
      setSaving(false);
    }
  };

  const StatusBox = () => {
    if (!reg) return null;
    const s = STATUS_LABEL[reg.status] || STATUS_LABEL.pending;
    const Icon = s.icon;
    return (
      <div className={`rounded-xl border p-3 flex items-center gap-2 text-sm ${s.cls}`}>
        <Icon className="h-4 w-4" />
        <span className="font-semibold">Status da candidatura: {s.label}</span>
      </div>
    );
  };

  return (
    <main id="main-content" className="min-h-screen bg-background">
      <Helmet>
        <title>Meu cadastro de prestador | Mestre dos Serviços</title>
        <meta name="robots" content="noindex,nofollow" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/meu-cadastro-prestador" />
      </Helmet>

      <section className="container py-10 md:py-16 max-w-2xl">
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-semibold mb-3">
            <Handshake className="h-4 w-4" /> Área do parceiro
          </span>
          <h1 className="font-display text-2xl md:text-4xl font-bold text-foreground mb-2">
            Meu cadastro de prestador
          </h1>
          <p className="text-muted-foreground text-sm md:text-base">
            Consulte o status da sua candidatura e atualize seus dados de cidade,
            UF e observações.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 md:p-6 space-y-5">
          <div>
            <Label htmlFor="telefone-lookup">WhatsApp cadastrado</Label>
            <div className="flex gap-2">
              <Input
                id="telefone-lookup"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(formatPhoneBR(e.target.value))}
                placeholder="(41) 9 9999-9999"
                maxLength={20}
              />
              <Button onClick={lookup} disabled={loading} className="gap-2 shrink-0">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                Consultar
              </Button>
            </div>
            <p className="text-[11px] text-muted-foreground mt-1">
              Use o mesmo número informado no cadastro inicial.
            </p>
          </div>

          {notFound && (
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-900">
              Não encontramos um cadastro com esse WhatsApp. Você pode{" "}
              <Link to="/cadastro-prestador" className="underline font-semibold">
                fazer o cadastro agora
              </Link>
              .
            </div>
          )}

          {reg && (
            <div className="space-y-4 pt-2 border-t border-border">
              <StatusBox />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-muted-foreground text-xs">Nome</p>
                  <p className="font-medium">{reg.nome}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">Especialidade</p>
                  <p className="font-medium">{reg.especialidade}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">Experiência</p>
                  <p className="font-medium">{reg.experiencia || "—"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">Cadastro em</p>
                  <p className="font-medium">{new Date(reg.created_at).toLocaleDateString("pt-BR")}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <Label htmlFor="cidade-edit">Cidade</Label>
                  <Input
                    id="cidade-edit"
                    value={cidade}
                    onChange={(e) => setCidade(e.target.value)}
                    maxLength={120}
                  />
                </div>
                <div>
                  <Label htmlFor="uf-edit">UF</Label>
                  <Input
                    id="uf-edit"
                    value={uf}
                    onChange={(e) =>
                      setUf(e.target.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 2))
                    }
                    maxLength={2}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="obs-edit">Observações</Label>
                <Textarea
                  id="obs-edit"
                  value={observacoes}
                  onChange={(e) => setObservacoes(e.target.value.slice(0, 1000))}
                  rows={3}
                  placeholder="Bairros que atende, ferramentas próprias, veículo…"
                />
              </div>

              <Label className="flex items-center gap-2 cursor-pointer text-sm">
                <Checkbox checked={confirmed} onCheckedChange={(v) => setConfirmed(v === true)} />
                Confirmo que cidade e UF acima estão corretas.
              </Label>

              <div className="flex items-start gap-2 text-xs text-muted-foreground bg-muted/40 rounded-lg p-3">
                <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <p>
                  Para confirmar a alteração, validamos os 4 últimos dígitos do seu WhatsApp.
                  Para mudanças de nome, telefone ou especialidade, fale com o suporte.
                </p>
              </div>

              <Button onClick={save} disabled={saving} className="gap-2 w-full sm:w-auto">
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Salvar alterações
              </Button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default MeuCadastroPrestador;