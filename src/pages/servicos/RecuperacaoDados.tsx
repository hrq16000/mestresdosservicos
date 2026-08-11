import { Helmet } from "react-helmet-async";
import { Database, Check, Shield, Clock, Award, Users } from "lucide-react";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";
import TrustStrip from "@/components/TrustStrip";
import PageTableOfContents from "@/components/PageTableOfContents";
import EditorialCallout from "@/components/EditorialCallout";

const TOC = [
  { id: "parar-de-usar", label: "Quando parar de usar" },
  { id: "tipos", label: "Tipos de recuperação" },
  { id: "chances", label: "O que influencia as chances" },
  { id: "relacionados", label: "Serviços relacionados" },
];

const RecuperacaoDados = () => {
  const services = [
    "Recuperação de HD com defeito",
    "Recuperação de SSD",
    "Recuperação de pendrive",
    "Recuperação de cartão de memória",
    "Recuperação de fotos apagadas",
    "Recuperação de documentos",
    "Recuperação de vídeos",
    "Recuperação após formatação",
    "Recuperação de HD externo",
    "Recuperação de RAID",
    "Diagnóstico de mídia danificada",
    "Recuperação de partições",
  ];

  const benefits = [
    { icon: Shield, title: "Diagnóstico Preciso", description: "Avaliação completa antes do serviço" },
    { icon: Clock, title: "Atendimento Rápido", description: "Urgências atendidas em até 24h" },
    { icon: Award, title: "Tentativa Transparente", description: "Informamos o que é possível antes de tentar" },
    { icon: Users, title: "Sigilo Total", description: "Seus dados tratados com confidencialidade" },
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Recuperação de Dados",
    "description": "Serviço especializado em recuperação de dados em Curitiba. HD, SSD, pendrive, cartão de memória. Diagnóstico gratuito.",
    "url": "https://www.mestredosservicos.com.br/recuperacao-dados",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Mestre dos Serviços",
      "telephone": "+5541997452053"
    },
    "areaServed": "Curitiba e Região Metropolitana",
    "offers": {
      "@type": "Offer",
      "price": "149.99",
      "priceCurrency": "BRL"
    }
  };

  return (
    <>
      <Helmet>
        <title>Recuperação de Dados Curitiba | HD, SSD, Pendrive | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Recuperação de dados em Curitiba. Recuperamos arquivos de HD, SSD, pendrive, cartão de memória. Fotos, documentos, vídeos. Diagnóstico gratuito. WhatsApp: (41) 99745-2053"
        />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/recuperacao-dados" />
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          {/* Hero */}
          <section className="bg-hero py-16 md:py-24">
            <div className="container">
              <div className="max-w-3xl mx-auto text-center">
                <div className="w-20 h-20 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center">
                  <Database className="h-10 w-10 text-secondary" />
                </div>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                  Recuperação de Dados
                </h1>
                <p className="text-xl text-secondary font-semibold mb-4">Não perca seus arquivos importantes</p>
                <p className="text-primary-foreground/80 text-lg mb-8">
                  Serviço especializado em recuperação de arquivos de HD, SSD, pendrive e cartão de memória. Diagnóstico gratuito e sigilo total.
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

          {/* Alerta de interrupção do uso — precede as instruções gerais */}
          <section id="parar-de-usar" className="scroll-mt-24 pt-10 pb-2 bg-background">
            <div className="container max-w-4xl">
              <EditorialCallout variant="limites" title="Quando parar de usar o equipamento">
                <p>
                  Desligue e não continue usando a mídia se houver ruído incomum, falhas que aumentam
                  com o tempo, desconexão durante a cópia, mídia não reconhecida, arquivos sumindo ou
                  sinal de dano físico. Cada nova gravação pode sobrescrever o que ainda existe.
                  Também evite programas de recuperação automática antes do diagnóstico.
                </p>
              </EditorialCallout>
            </div>
          </section>

          {/* Services */}
          <section id="tipos" className="scroll-mt-24 py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  Tipos de Recuperação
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

                <div id="chances" className="scroll-mt-24 grid gap-4 md:grid-cols-2 mt-10">
                  <EditorialCallout variant="verificamos" title="O que influencia a possibilidade de recuperação">
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Tipo da mídia (HD, SSD, pendrive, cartão) e a causa da falha.</li>
                      <li>Se houve gravação depois da perda dos arquivos.</li>
                      <li>Tentativas anteriores com programas ou desmontagem.</li>
                      <li>Estado físico do dispositivo e da controladora.</li>
                    </ul>
                  </EditorialCallout>
                  <EditorialCallout variant="autorizar" title="Limites técnicos">
                    <p>
                      Recuperação de dados é tentativa técnica, sem garantia de resultado, prazo fixo
                      ou integridade total dos arquivos. O diagnóstico indica o cenário e o valor
                      antes de qualquer execução, e seus dados são tratados com sigilo. Depois da
                      recuperação, organize uma rotina de{" "}
                      <a href="/backup-dados" className="underline">backup</a>.
                    </p>
                  </EditorialCallout>
                </div>

                <div className="mt-10 text-center">
                  <WhatsAppCTAButton placement="mid" size="xl" label="Descrever meu problema" />
                </div>
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section className="py-16 bg-muted/50">
            <div className="container">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
                Por Que Nos Escolher?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                {benefits.map((benefit, index) => (
                  <div key={index} className="bg-card rounded-xl p-6 text-center shadow-card border border-border/50">
                    <div className="w-12 h-12 mx-auto mb-4 bg-secondary/20 rounded-xl flex items-center justify-center">
                      <benefit.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Related Links */}
          <section id="relacionados" className="scroll-mt-24 py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  Serviços Relacionados
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <a href="/informatica" className="bg-muted/50 rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground font-medium">TI & Informática</span>
                  </a>
                  <a href="/backup-dados" className="bg-muted/50 rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground font-medium">Backup de Dados</span>
                  </a>
                  <a href="/formatacao-computador" className="bg-muted/50 rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground font-medium">Formatação de Computador</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-16 bg-secondary">
            <div className="container text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
                Perdeu arquivos importantes?
              </h2>
              <p className="text-secondary-foreground/80 mb-6">
                Diagnóstico gratuito! Serviços a partir de <strong>R$ 149,99</strong>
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

export default RecuperacaoDados;
