import { useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { MapPin, Send, ShieldCheck, Clock, Globe2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { setUserLocation } from "@/lib/userLocation";
import { trackLocation } from "@/lib/track";
import { toast } from "sonner";

const URL = "https://www.mestredosservicos.com.br/outra-cidade";

const OutraCidade = () => {
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [service, setService] = useState("");
  const [details, setDetails] = useState("");

  const submit = () => {
    if (!city.trim()) {
      toast.error("Informe a cidade.");
      return;
    }
    setUserLocation({ city: city.trim(), region: state.trim() || undefined, source: "manual" });
    trackLocation("manual_set", { city: city.trim(), surface: "outra_cidade" });
    const msg = `Olá! Estou em ${city}${state ? "/" + state : ""}. Preciso de ${service || "um serviço"}. ${details}`.trim();
    const wa = `https://wa.me/5541997452053?text=${encodeURIComponent(msg)}`;
    window.location.href = wa;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Atendimento em outra cidade do Brasil | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Está fora de Curitiba e Região Metropolitana? Solicite atendimento via Hub Nacional Mestre dos Serviços com prestadores parceiros pelo Brasil."
        />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content="Atendimento em outra cidade — Mestre dos Serviços" />
        <meta property="og:description" content="Hub Nacional para atendimento fora de Curitiba e RM." />
        <meta property="og:url" content={URL} />
        <meta property="og:type" content="website" />
      </Helmet>
      <Header />
      <main id="main-content" className="flex-1">
        <section className="bg-hero py-12 md:py-20">
          <div className="container max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-semibold mb-3">
              <Globe2 className="h-3 w-3" /> Cobertura Nacional
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
              Você está em outra cidade?
            </h1>
            <p className="text-primary-foreground/80 text-base md:text-lg">
              Atendemos diretamente em Curitiba e Região Metropolitana. Para outras cidades do Brasil,
              acionamos o <strong>Hub Nacional</strong> com prestadores parceiros pré-qualificados.
            </p>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="container max-w-2xl">
            <div className="bg-card border border-border/60 rounded-2xl p-6 md:p-8 shadow-card">
              <h2 className="font-display text-2xl font-bold mb-2">Solicitar atendimento</h2>
              <p className="text-sm text-foreground/70 mb-6">
                Preencha os dados e enviamos sua solicitação ao parceiro mais próximo. Sem custo de cadastro.
              </p>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <Label htmlFor="oc-city">Cidade *</Label>
                    <Input id="oc-city" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Ex.: Florianópolis" />
                  </div>
                  <div>
                    <Label htmlFor="oc-state">UF</Label>
                    <Input id="oc-state" value={state} onChange={(e) => setState(e.target.value.toUpperCase().slice(0, 2))} placeholder="SC" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="oc-svc">Serviço desejado</Label>
                  <Input id="oc-svc" value={service} onChange={(e) => setService(e.target.value)} placeholder="Ex.: Conserto de interfone, montagem de móveis…" />
                </div>
                <div>
                  <Label htmlFor="oc-det">Detalhes</Label>
                  <Textarea id="oc-det" value={details} onChange={(e) => setDetails(e.target.value)} rows={4} placeholder="Descreva o que precisa, melhor horário e endereço aproximado…" />
                </div>
                <Button onClick={submit} variant="whatsapp" size="lg" className="w-full gap-2">
                  <Send className="h-4 w-4" />
                  Enviar pelo WhatsApp
                </Button>
                <p className="text-[11px] text-foreground/60 text-center">
                  Ao prosseguir você aceita os{" "}
                  <Link to="/termos-orcamento-pre-aprovado" className="underline">Termos</Link>.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-muted/30">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
              Como funciona o Hub Nacional
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: MapPin, title: "Localizamos parceiros", text: "Buscamos profissionais validados na sua cidade ou região mais próxima." },
                { icon: Clock, title: "Resposta rápida", text: "Em geral respondemos em até 1 hora útil com a estimativa do parceiro." },
                { icon: ShieldCheck, title: "Garantia & nota", text: "Parceiros emitem nota fiscal e respeitam o CDC para mão de obra e peças." },
              ].map((b) => (
                <div key={b.title} className="bg-card border border-border/50 rounded-xl p-5">
                  <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center mb-3">
                    <b.icon className="h-5 w-5 text-secondary" />
                  </div>
                  <h3 className="font-semibold mb-1">{b.title}</h3>
                  <p className="text-sm text-foreground/70">{b.text}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-6">
              <Link to="/hub-prestadores" className="underline text-sm text-foreground/80 font-medium">
                Conheça o Hub de Prestadores →
              </Link>
            </div>
          </div>
        </section>

        <section className="py-12 bg-secondary">
          <div className="container max-w-2xl text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
              Prefere falar direto no WhatsApp?
            </h2>
            <div className="flex justify-center">
              <WhatsAppCTAButton
                surface="outra_cidade_final"
                label="Falar no WhatsApp"
                variant="default"
                size="xl"
                placement="final"
                noticeClassName="text-secondary-foreground/80"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default OutraCidade;
