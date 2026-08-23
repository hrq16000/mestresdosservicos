import { useEffect, useState } from "react";
import { useSearchParams, Link } from "@/lib/router-compat";
import { CheckCircle2, Download, Loader2, ShieldAlert, MessageCircle } from "lucide-react";
import FacilitiesPageShell from "@/components/facilities/FacilitiesPageShell";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { downloadPmocFullPdf } from "@/lib/pmocChecklistFullPdf";
import { trackB2B } from "@/lib/trackB2B";

const PATH = "/pmoc/verificar";

interface Confirmed {
  id: string;
  nome: string;
  organizacao: string | null;
  cidade: string | null;
  unidades: number | null;
  email: string;
  policyVersion: string;
  confirmedAt: string;
  alreadyConfirmed: boolean;
}

const PmocVerificar = () => {
  const [params] = useSearchParams();
  const token = params.get("token")?.trim() ?? "";
  const [state, setState] = useState<"loading" | "ok" | "invalid" | "missing">(
    token ? "loading" : "missing",
  );
  const [data, setData] = useState<Confirmed | null>(null);

  useEffect(() => {
    if (!token) return;
    let active = true;
    (async () => {
      const { data: rows, error } = await supabase.rpc("confirm_pmoc_optin", { _token: token });
      if (!active) return;
      if (error || !rows || rows.length === 0) {
        setState("invalid");
        return;
      }
      const r = rows[0] as {
        id: string;
        nome: string;
        organizacao: string | null;
        cidade: string | null;
        unidades: number | null;
        email: string;
        lgpd_policy_version: string;
        confirmed_at: string;
        already_confirmed: boolean;
      };
      setData({
        id: r.id,
        nome: r.nome,
        organizacao: r.organizacao,
        cidade: r.cidade,
        unidades: r.unidades,
        email: r.email,
        policyVersion: r.lgpd_policy_version,
        confirmedAt: r.confirmed_at,
        alreadyConfirmed: r.already_confirmed,
      });
      setState("ok");
      trackB2B({
        event: "pmoc_signup",
        segment: "condominio",
        metadata: { stage: "confirmed", already: r.already_confirmed },
      });
    })();
    return () => {
      active = false;
    };
  }, [token]);

  return (
    <FacilitiesPageShell
      path={PATH}
      title="Confirmação do checklist PMOC | Mestre dos Serviços"
      description="Confirme seu cadastro e baixe o checklist PMOC completo (Lei 13.589/2018) para condomínios em Curitiba e RMC."
      keywords="PMOC condomínio, checklist PMOC, manutenção predial Curitiba"
      schemas={[]}
    >
      <section className="bg-hero py-14 md:py-20">
        <div className="container max-w-3xl text-center">
          <h1 className="font-display text-2xl md:text-4xl font-bold text-primary-foreground mb-3">
            Confirmação do checklist PMOC
          </h1>
          <p className="text-primary-foreground/85">
            Estamos validando seu cadastro (double opt-in LGPD) para liberar o checklist completo.
          </p>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container max-w-2xl">
          {state === "missing" && (
            <div className="rounded-xl border border-destructive/40 bg-destructive/5 p-6 text-center">
              <ShieldAlert className="h-8 w-8 text-destructive mx-auto mb-2" />
              <h2 className="font-display text-lg font-bold mb-1">Link inválido</h2>
              <p className="text-sm text-foreground/75 mb-4">
                Faltou o token de confirmação. Verifique no e-mail que enviamos ou refaça o pré-cadastro.
              </p>
              <Button asChild variant="hero">
                <Link to="/facilities/checklist-pmoc">Refazer cadastro</Link>
              </Button>
            </div>
          )}

          {state === "loading" && (
            <div className="text-center py-10">
              <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
              <p className="text-sm text-foreground/65 mt-3">Validando seu token…</p>
            </div>
          )}

          {state === "invalid" && (
            <div className="rounded-xl border border-destructive/40 bg-destructive/5 p-6 text-center">
              <ShieldAlert className="h-8 w-8 text-destructive mx-auto mb-2" />
              <h2 className="font-display text-lg font-bold mb-1">Token não encontrado</h2>
              <p className="text-sm text-foreground/75 mb-4">
                Esse link pode ter expirado ou já ter sido usado em outro dispositivo. Refaça o pré-cadastro
                para receber um novo link de confirmação.
              </p>
              <Button asChild variant="hero">
                <Link to="/facilities/checklist-pmoc">Refazer cadastro</Link>
              </Button>
            </div>
          )}

          {state === "ok" && data && (
            <div className="rounded-xl border border-secondary/50 bg-secondary/10 p-6">
              <div className="flex items-center gap-2 mb-3 text-secondary font-semibold">
                <CheckCircle2 className="h-6 w-6" />{" "}
                {data.alreadyConfirmed ? "Cadastro já confirmado" : "Cadastro confirmado!"}
              </div>
              <p className="text-sm text-foreground/85 mb-4">
                Olá <strong>{data.nome.split(" ")[0]}</strong>, seu opt-in foi registrado conforme LGPD.
                Agora você pode baixar o <strong>checklist PMOC completo</strong> (multi-página, Lei
                13.589/2018) personalizado com os dados do seu condomínio.
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  variant="hero"
                  size="lg"
                  className="gap-2"
                  onClick={() => {
                    void downloadPmocFullPdf({
                      nome: data.nome,
                      organizacao: data.organizacao,
                      cidade: data.cidade,
                      unidades: data.unidades,
                      email: data.email,
                      policyVersion: data.policyVersion,
                      confirmedAt: data.confirmedAt,
                    }).catch((err) => console.error("PMOC full PDF failed", err));
                    trackB2B({
                      event: "pmoc_pdf_download",
                      segment: "condominio",
                      metadata: { variant: "full" },
                    });
                  }}
                >
                  <Download className="h-5 w-5" /> Baixar checklist completo (PDF)
                </Button>
                <Button asChild variant="outline" size="lg" className="gap-2">
                  <Link to="/facilities/abrir-chamado?segment=condominio&scroll=1">
                    <MessageCircle className="h-5 w-5" /> Quero um orçamento de PMOC
                  </Link>
                </Button>
              </div>
              <p className="text-[11px] text-foreground/60 mt-3">
                Confirmação registrada em{" "}
                {new Date(data.confirmedAt).toLocaleString("pt-BR")} · LGPD versão {data.policyVersion}.
              </p>
            </div>
          )}
        </div>
      </section>
    </FacilitiesPageShell>
  );
};

export default PmocVerificar;