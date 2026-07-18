import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, Search, CheckCircle2, Truck, FlaskConical, Send, XCircle, MessageCircle } from "lucide-react";
import { toast } from "sonner";

type Status = "recebida" | "em_diagnostico" | "enviada_parceiro" | "concluida" | "cancelada";
type Result = {
  protocol: string;
  status: Status;
  status_label: string;
  created_at: string;
  status_updated_at: string;
  admin_notes: string | null;
};

const STEPS: { key: Status; label: string; icon: React.ElementType }[] = [
  { key: "recebida", label: "Recebida", icon: CheckCircle2 },
  { key: "em_diagnostico", label: "Em diagnóstico", icon: FlaskConical },
  { key: "enviada_parceiro", label: "Enviada ao parceiro", icon: Send },
  { key: "concluida", label: "Concluída", icon: Truck },
];

const rankOf = (s: Status) => STEPS.findIndex((x) => x.key === s);

const AcompanharOS = () => {
  const [protocol, setProtocol] = useState("");
  const [wpp, setWpp] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [notFound, setNotFound] = useState(false);

  const lookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setNotFound(false);
    try {
      const { data, error } = await supabase.rpc("lookup_service_order_status", {
        _protocol: protocol.trim(),
        _wpp_last4: wpp.replace(/\D/g, "").slice(-4),
      });
      if (error) throw error;
      const row = Array.isArray(data) ? data[0] : data;
      if (!row) setNotFound(true);
      else setResult(row as Result);
    } catch (err) {
      console.error(err);
      toast.error("Não foi possível consultar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const rank = result ? rankOf(result.status) : -1;
  const cancelled = result?.status === "cancelada";
  const waLink = result
    ? `https://wa.me/5541997452053?text=${encodeURIComponent(`Olá! Quero saber sobre a OS ${result.protocol}.`)}`
    : "https://wa.me/5541997452053";

  return (
    <>
      <Helmet>
        <title>Acompanhar Ordem de Serviço — Mestre dos Serviços</title>
        <meta name="description" content="Consulte o status da sua Ordem de Serviço informando o protocolo e os últimos 4 dígitos do WhatsApp." />
        <meta name="robots" content="noindex,follow" />
        <link rel="canonical" href="https://mestredosservicos.com.br/acompanhar-os" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-10">
          <div className="container max-w-2xl">
            <h1 className="font-display text-2xl md:text-3xl font-bold text-primary mb-2">Acompanhar Ordem de Serviço</h1>
            <p className="text-muted-foreground mb-6 text-sm">
              Informe o número da OS e os últimos 4 dígitos do WhatsApp usado na abertura para ver o status atual.
            </p>

            <Card className="p-5 md:p-6 mb-6">
              <form onSubmit={lookup} className="space-y-3">
                <div>
                  <Label htmlFor="ac-protocol">Protocolo (ex.: OS-20260718-A1B2C)</Label>
                  <Input
                    id="ac-protocol"
                    value={protocol}
                    onChange={(e) => setProtocol(e.target.value.toUpperCase())}
                    placeholder="OS-YYYYMMDD-XXXXX"
                    maxLength={30}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="ac-wpp">Últimos 4 dígitos do WhatsApp</Label>
                  <Input
                    id="ac-wpp"
                    value={wpp}
                    onChange={(e) => setWpp(e.target.value)}
                    placeholder="2053"
                    inputMode="numeric"
                    maxLength={4}
                    required
                  />
                </div>
                <Button type="submit" disabled={loading || protocol.length < 8 || wpp.replace(/\D/g, "").length < 4}>
                  {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Search className="h-4 w-4 mr-2" />}
                  Consultar status
                </Button>
              </form>
            </Card>

            {notFound && (
              <Card className="p-5 border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-100 text-sm">
                Não encontramos uma OS com esses dados. Verifique o protocolo e os últimos 4 dígitos do WhatsApp — ou{" "}
                <a href={waLink} className="underline font-medium" target="_blank" rel="noopener">
                  fale conosco no WhatsApp
                </a>
                .
              </Card>
            )}

            {result && (
              <Card className="p-5 md:p-6 space-y-5">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Protocolo</p>
                    <p className="font-display text-lg font-bold text-primary">{result.protocol}</p>
                  </div>
                  <div className={`px-3 py-1.5 rounded-full text-xs font-semibold ${cancelled ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"}`}>
                    {result.status_label}
                  </div>
                </div>

                {cancelled ? (
                  <div className="rounded-lg border border-destructive/40 bg-destructive/5 p-4 text-sm flex gap-2">
                    <XCircle className="h-4 w-4 mt-0.5 text-destructive" />
                    <p>Esta ordem de serviço foi cancelada. Se acredita que houve um engano, entre em contato pelo WhatsApp.</p>
                  </div>
                ) : (
                  <ol className="space-y-3">
                    {STEPS.map((step, i) => {
                      const done = i <= rank;
                      const current = i === rank;
                      const Icon = step.icon;
                      return (
                        <li key={step.key} className="flex items-start gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="flex-1 pt-1">
                            <p className={`text-sm font-medium ${done ? "text-foreground" : "text-muted-foreground"}`}>
                              {step.label}
                            </p>
                            {current && (
                              <p className="text-xs text-muted-foreground mt-0.5">
                                Atualizado em {new Date(result.status_updated_at).toLocaleString("pt-BR")}
                              </p>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                )}

                {result.admin_notes && (
                  <div className="rounded-lg border border-border bg-muted/40 p-3 text-sm">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Observação da equipe</p>
                    <p className="text-foreground whitespace-pre-line">{result.admin_notes}</p>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <Button asChild variant="whatsapp">
                    <a href={waLink} target="_blank" rel="noopener">
                      <MessageCircle className="h-4 w-4 mr-2" /> Falar no WhatsApp
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/termos-orcamento-pre-aprovado">Ver termos</Link>
                  </Button>
                </div>

                <p className="text-[11px] text-muted-foreground">
                  Aberta em {new Date(result.created_at).toLocaleString("pt-BR")}.
                </p>
              </Card>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AcompanharOS;
