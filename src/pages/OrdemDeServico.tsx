import { useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import OsOpenForm from "@/components/os/OsOpenForm";
import OsLookupPanel from "@/components/os/OsLookupPanel";
import { FileSignature } from "lucide-react";

type Tab = "abrir" | "consultar";

const OrdemDeServico = () => {
  const [tab, setTab] = useState<Tab>("abrir");

  return (
    <>
      <Helmet>
        <title>Ordem de Serviço | Abrir e acompanhar | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Abra sua Ordem de Serviço em um minuto: escolha o serviço, aceite as regras de visita técnica ou coleta e envie tudo pelo WhatsApp. Consulte também o status pelo protocolo."
        />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/ordem-de-servico" />
        <meta name="robots" content="noindex,follow" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1 bg-muted/40 py-10 md:py-14">
          <div className="container max-w-2xl">
            <div className="mb-6 text-center">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                <FileSignature className="h-7 w-7 text-primary" aria-hidden="true" />
              </div>
              <h1 className="font-display text-3xl font-bold text-primary md:text-4xl">Ordem de Serviço</h1>
              <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
                Um formulário único para qualquer serviço. Você aceita as regras, recebe o protocolo na hora e envia as
                fotos obrigatórias pelo WhatsApp.
              </p>
            </div>

            <div role="tablist" aria-label="Ordem de Serviço" className="mb-4 grid grid-cols-2 gap-1 rounded-xl border border-border bg-card p-1">
              {([
                ["abrir", "Abrir OS"],
                ["consultar", "Consultar OS"],
              ] as [Tab, string][]).map(([id, label]) => (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={tab === id}
                  onClick={() => setTab(id)}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                    tab === id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-border/50 bg-card p-5 shadow-card md:p-7">
              {tab === "abrir" ? <OsOpenForm /> : <OsLookupPanel />}
            </div>
          </div>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default OrdemDeServico;
