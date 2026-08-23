import { Helmet } from "@/lib/helmet-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ServiceOrderForm from "@/components/ServiceOrderForm";
import { FileSignature } from "lucide-react";

const OrdemDeServico = () => (
  <>
    <Helmet>
      <title>Abrir Ordem de Serviço | Mestre dos Serviços</title>
      <meta
        name="description"
        content="Registre sua Ordem de Serviço formal: dados, mídia obrigatória, ciência de valores (R$ 99,99 / R$ 299,99 após 24h) e aceite dos termos."
      />
      <link rel="canonical" href="https://www.mestredosservicos.com.br/ordem-de-servico" />
      <meta name="robots" content="noindex,follow" />
    </Helmet>

    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1 py-10 md:py-14 bg-muted/40">
        <div className="container max-w-2xl">
          <div className="text-center mb-6">
            <div className="w-14 h-14 mx-auto mb-3 bg-primary/10 rounded-2xl flex items-center justify-center">
              <FileSignature className="h-7 w-7 text-primary" />
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-primary">Ordem de Serviço</h1>
            <p className="text-sm text-muted-foreground mt-2 max-w-lg mx-auto">
              Registro formal do atendimento. Preencha os dados, envie mídia obrigatória pelo WhatsApp e assine o aceite dos termos.
            </p>
          </div>
          <div className="bg-card rounded-2xl border border-border/50 shadow-card p-5 md:p-7">
            <ServiceOrderForm />
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  </>
);

export default OrdemDeServico;
