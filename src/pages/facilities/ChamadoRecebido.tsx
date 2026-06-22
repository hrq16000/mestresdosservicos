import { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { CheckCircle2, MessageCircle, Copy, ArrowLeft, Clock } from "lucide-react";
import FacilitiesPageShell from "@/components/facilities/FacilitiesPageShell";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { trackB2B } from "@/lib/trackB2B";
import { buildB2BWhatsAppLink, type B2BSegment } from "@/lib/whatsappB2B";

const PATH = "/facilities/chamado-recebido";

const ChamadoRecebido = () => {
  const [sp] = useSearchParams();
  const { toast } = useToast();
  const protocol = sp.get("protocol") || "";
  const segment = (sp.get("segment") as B2BSegment) || "condominio";
  const surface = sp.get("surface") || "facilities_intake_success";
  const organization = sp.get("org") || undefined;
  const city = sp.get("city") || undefined;

  const waUrl = useMemo(() => {
    return buildB2BWhatsAppLink({
      segment,
      city,
      organization,
      extra: protocol ? `Protocolo: ${protocol}` : undefined,
    });
  }, [segment, city, organization, protocol]);

  useEffect(() => {
    trackB2B({
      event: "b2b_intake_submit",
      segment,
      protocol: protocol || null,
      metadata: { surface, stage: "confirmation_view" },
    });
  }, [protocol, segment, surface]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(protocol);
      toast({ title: "Protocolo copiado", description: protocol });
    } catch {
      toast({ title: "Não foi possível copiar", variant: "destructive" });
    }
  };

  return (
    <FacilitiesPageShell
      path={PATH}
      title="Chamado B2B recebido | Mestre dos Serviços"
      description="Seu chamado B2B foi registrado. Continue o atendimento no WhatsApp B2B com o protocolo único."
      keywords="protocolo chamado b2b, facilities curitiba, manutenção predial"
      noindex
    >
      <Helmet>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <section className="bg-hero py-16">
        <div className="container max-w-2xl text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-secondary/20 flex items-center justify-center">
            <CheckCircle2 className="h-8 w-8 text-secondary" />
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-3">
            Chamado recebido com sucesso
          </h1>
          <p className="text-primary-foreground/85 text-base md:text-lg">
            Nosso time B2B vai responder no WhatsApp em até 30 minutos no horário comercial.
          </p>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container max-w-2xl">
          {protocol ? (
            <div className="rounded-2xl border border-border bg-card p-6 mb-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-foreground/60 mb-1">
                Protocolo do chamado
              </p>
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <code className="font-mono text-lg md:text-xl font-bold text-primary">{protocol}</code>
                <Button variant="outline" size="sm" onClick={copy} className="gap-2">
                  <Copy className="h-4 w-4" />
                  Copiar
                </Button>
              </div>
              <p className="text-xs text-foreground/60 mt-3 flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                Guarde este número — ele identifica seu chamado em qualquer canal.
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-card p-6 mb-6">
              <p className="text-sm text-foreground/80">
                Recebemos sua solicitação. Continue o atendimento no WhatsApp B2B abaixo.
              </p>
            </div>
          )}

          <div className="flex flex-col gap-3">
            <Button asChild variant="whatsapp" size="lg" className="gap-2 cta-shine">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackB2B({
                    event: "b2b_whatsapp_click",
                    segment,
                    protocol: protocol || null,
                    metadata: { surface: `${surface}_continue`, stage: "confirmation_cta" },
                  });
                }}
              >
                <MessageCircle className="h-5 w-5" />
                Continuar no WhatsApp B2B
              </a>
            </Button>
            <Button asChild variant="ghost" size="sm" className="gap-2">
              <Link to="/facilities">
                <ArrowLeft className="h-4 w-4" />
                Voltar para Facilities
              </Link>
            </Button>
          </div>

          <div className="mt-10 rounded-xl border border-border/60 bg-muted/30 p-5 text-sm text-foreground/75">
            <p className="font-semibold text-foreground mb-2">Próximos passos</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>Você receberá uma confirmação por e-mail com o protocolo.</li>
              <li>Nosso time B2B contata via WhatsApp para validar o escopo.</li>
              <li>Enviamos proposta com SLA, garantia e NFS-e.</li>
            </ol>
          </div>
        </div>
      </section>
    </FacilitiesPageShell>
  );
};

export default ChamadoRecebido;