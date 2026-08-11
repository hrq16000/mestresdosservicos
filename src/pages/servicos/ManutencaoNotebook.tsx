import { Helmet } from "react-helmet-async";
import { Laptop, Check, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";
import TrustStrip from "@/components/TrustStrip";
import PageTableOfContents from "@/components/PageTableOfContents";
import EditorialCallout from "@/components/EditorialCallout";

const TOC = [
  { id: "servicos", label: "Problemas atendidos" },
  { id: "diagnostico", label: "Diagnóstico" },
  { id: "reparos-fisicos", label: "Reparos físicos" },
  { id: "marcas", label: "Marcas atendidas" },
  { id: "sintomas", label: "Quando pedir suporte" },
];

const REPAIRS = [
  "Tela",
  "Teclado",
  "Bateria",
  "Conector de carga",
  "Carcaça",
  "Dobradiça",
  "Refrigeração",
  "SSD",
  "Memória",
  "Placa-mãe mediante avaliação",
  "Contato com líquido mediante avaliação",
];

const SYMPTOMS = [
  "Notebook lento ou travando",
  "Aquecimento e desligamento repentino",
  "Não liga ou não carrega",
  "Tela com manchas, linhas ou trincada",
  "Teclas sem resposta",
  "Bateria com autonomia muito curta",
];

const ManutencaoNotebook = () => {
  const services = [
    "Formatação e instalação de Windows",
    "Troca de tela de notebook",
    "Troca de teclado",
    "Substituição de bateria",
    "Upgrade de memória RAM",
    "Troca de HD por SSD",
    "Limpeza interna e troca de pasta térmica",
    "Reparo de placa-mãe",
    "Troca de dobradiças",
    "Conserto de entrada de carregador",
  ];

  const brands = [
    "Dell", "HP", "Lenovo", "Asus", "Acer", "Samsung",
    "LG", "Apple MacBook", "Sony Vaio", "Positivo",
  ];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Manutenção de Notebook",
    "description": "Serviço de manutenção e conserto de notebook em Curitiba. Troca de tela, teclado, bateria, upgrade de SSD e RAM.",
    "url": "https://www.mestredosservicos.com.br/manutencao-notebook",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Mestre dos Serviços",
      "telephone": "+5541997452053",
    },
    "areaServed": [
      { "@type": "City", "name": "Curitiba" },
      { "@type": "City", "name": "São José dos Pinhais" },
      { "@type": "City", "name": "Pinhais" },
      { "@type": "City", "name": "Colombo" },
    ],
    "offers": {
      "@type": "Offer",
      "price": "99.99",
      "priceCurrency": "BRL",
    },
  };

  return (
    <>
      <Helmet>
        <title>Manutenção de Notebook Curitiba | Conserto e Upgrade | Mestre dos Serviços</title>
        <meta name="description" content="Manutenção de notebook em Curitiba. Troca de tela, teclado, bateria, upgrade SSD e RAM. Dell, HP, Lenovo, Asus. Atendimento em domicílio. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/manutencao-notebook" />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          {/* Hero */}
          <section className="bg-hero py-16 md:py-24">
            <div className="container">
              <div className="max-w-3xl mx-auto text-center">
                <div className="w-20 h-20 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center">
                  <Laptop className="h-10 w-10 text-secondary" />
                </div>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                  Manutenção de Notebook e Computador
                </h1>
                <p className="text-xl text-secondary font-semibold mb-4">Notebooks e desktops · todas as marcas e modelos</p>
                <p className="text-primary-foreground/80 text-lg mb-8">
                  Conserto e manutenção de notebook em Curitiba. Troca de tela, teclado, bateria, upgrade de SSD e memória RAM. Atendimento em domicílio.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <WhatsAppCTAButton placement="hero" variant="hero" size="xl" noticeClassName="text-primary-foreground/70" />
                </div>
                <TrustStrip tone="onDark" className="mt-8 text-left" />
              </div>
            </div>
          </section>

          <section className="py-6 bg-background">
            <div className="container max-w-4xl">
              <PageTableOfContents items={TOC} />
            </div>
          </section>

          {/* Serviços */}
          <section id="servicos" className="scroll-mt-24 py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  Nossos Serviços
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {services.map((service, index) => (
                    <div key={index} className="flex items-center gap-3 bg-muted/50 rounded-xl p-4 border border-border/50">
                      <div className="w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-foreground">{service}</span>
                    </div>
                  ))}
                </div>

                <div id="diagnostico" className="scroll-mt-24 grid gap-4 md:grid-cols-2 mt-10">
                  <EditorialCallout variant="verificamos">
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Alimentação, carga e estado da bateria.</li>
                      <li>Temperatura e sistema de refrigeração.</li>
                      <li>Saúde do disco e memória instalada.</li>
                      <li>Tela, teclado, conectores e dobradiças.</li>
                    </ul>
                  </EditorialCallout>
                  <EditorialCallout variant="limites">
                    <p>
                      Reparos em placa-mãe e casos de contato com líquido dependem de avaliação em
                      bancada e da disponibilidade da peça específica do modelo.
                    </p>
                  </EditorialCallout>
                  <EditorialCallout variant="autorizar" className="md:col-span-2">
                    <p>
                      O valor é informado antes da execução. Peças entram no atendimento somente após
                      sua autorização, com garantia conforme o serviço realizado.
                    </p>
                  </EditorialCallout>
                </div>

                <div className="mt-10 text-center">
                  <WhatsAppCTAButton placement="mid" size="xl" label="Descrever meu problema" />
                </div>

                <div id="reparos-fisicos" className="scroll-mt-24 mt-14">
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-6">
                    Reparos físicos atendidos
                  </h2>
                  <ul className="flex flex-wrap justify-center gap-2">
                    {REPAIRS.map((r) => (
                      <li
                        key={r}
                        className="rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm text-foreground"
                      >
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                <div id="sintomas" className="scroll-mt-24 mt-14 max-w-[68ch] mx-auto">
                  <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
                    Quando pedir suporte
                  </h2>
                  <p className="text-muted-foreground mb-4">
                    Se algum destes sinais aparece com frequência, vale acionar avaliação técnica
                    antes que o problema evolua:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-foreground/85">
                    {SYMPTOMS.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm text-muted-foreground">
                    Notebook ou computador lento?{" "}
                    <a href="/problemas/computador-lento" className="underline text-secondary">
                      Veja sinais e causas possíveis
                    </a>
                    .
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Notebook não liga ou a tela fica preta?{" "}
                    <a href="/problemas/notebook-nao-liga" className="underline text-secondary">
                      Veja sinais e causas possíveis
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Marcas */}
          <section id="marcas" className="scroll-mt-24 py-16 bg-muted/50">
            <div className="container">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">Marcas que Atendemos</h2>
                <div className="flex flex-wrap justify-center gap-4">
                  {brands.map((brand, index) => (
                    <span key={index} className="bg-card px-4 py-2 rounded-full text-foreground font-medium border border-border/50">
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-16 bg-secondary">
            <div className="container text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
                Notebook com problema?
              </h2>
              <p className="text-secondary-foreground/80 mb-6">
                Orçamento gratuito e sem compromisso
              </p>
              <WhatsAppCTAButton placement="final" variant="default" size="xl" noticeClassName="text-secondary-foreground/80" />
            </div>
          </section>
        </main>
        <PriceWhatsAppCTA />
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default ManutencaoNotebook;
