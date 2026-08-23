import { Helmet } from "@/lib/helmet-compat";
import { Navigate } from "@/lib/router-compat";
import { TriagemFlow } from "@/components/triagem/TriagemFlow";
import { isTriageEnabled } from "@/lib/featureFlags";

const TriagemPreview = () => {
  if (!isTriageEnabled({ previewRoute: true })) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <Helmet>
        <title>Triagem Premium — Mestre dos Serviços</title>
        <meta name="robots" content="noindex,nofollow" />
        <meta
          name="description"
          content="Fluxo de triagem premium com diagnóstico em laboratório, coleta e entrega, orçamento pré-aprovado de R$ 300 a R$ 500."
        />
      </Helmet>
      <main id="main-content" className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30">
        <TriagemFlow />
      </main>
    </>
  );
};

export default TriagemPreview;