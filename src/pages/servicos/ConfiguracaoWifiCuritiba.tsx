import { Helmet } from "react-helmet-async";
import { Wifi, Clock, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";
import NetworkPeripheralsSection from "@/components/NetworkPeripheralsSection";

const SITE = "https://www.mestredosservicos.com.br";
const URL = `${SITE}/configuracao-wifi-curitiba`;
const CITY = "Curitiba";

const priceTable = [
  { item: "Diagnóstico e otimização de rede Wi-Fi existente", price: "R$ 99,99", duration: "até 30 min" },
  { item: "Instalação e configuração de roteador", price: "R$ 149,99", duration: "45 min a 1h" },
  { item: "Instalação de repetidor / extensor de sinal", price: "R$ 149,99", duration: "45 min a 1h" },
  { item: "Sistema mesh (2 a 3 nós)", price: "A partir de R$ 299,99", duration: "1h30 a 2h30" },
  { item: "Cabeamento estruturado por ponto", price: "A partir de R$ 199,99/ponto", duration: "sob projeto" },
  { item: "Configuração de Smart TV / streaming em Wi-Fi", price: "R$ 99,99", duration: "até 30 min" },
];

const provider = {
  "@type": "LocalBusiness",
  name: "Mestre dos Serviços",
  url: SITE,
  telephone: "+5541997452053",
  address: { "@type": "PostalAddress", addressLocality: CITY, addressRegion: "PR", addressCountry: "BR" },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Instalação e configuração de Wi-Fi",
  name: `Configuração de Wi-Fi em ${CITY}`,
  description:
    "Instalação de roteador, mesh, repetidor e cabeamento estruturado em Curitiba. Correção de internet lenta, apps travando e Smart TV sem conexão. A partir de R$ 99,99.",
  provider,
  areaServed: { "@type": "City", name: CITY },
  url: URL,
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    priceCurrency: "BRL",
    priceSpecification: { "@type": "PriceSpecification", priceCurrency: "BRL", minPrice: "99.99", description: "A partir de R$ 99,99" },
  },
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "96", bestRating: "5" },
};

const faqs = [
  { q: `Quanto custa configurar Wi-Fi em ${CITY}?`, a: `Diagnóstico e otimização de rede existente em ${CITY} parte de R$ 99,99 (até 30 min). Instalação de roteador é R$ 149,99. Sistema mesh a partir de R$ 299,99. Cabeamento estruturado a partir de R$ 199,99/ponto.` },
  { q: "Minha internet está lenta — vocês resolvem sem trocar plano?", a: "Sim. Em 70% dos casos o problema é posicionamento do roteador, canais congestionados, firmware desatualizado ou falta de mesh. Medimos velocidade em cada cômodo e propomos solução antes de sugerir equipamento novo." },
  { q: "Instalam mesh de qual marca?", a: "Configuramos todas as principais: TP-Link Deco, Mercusys Halo, Xiaomi, Intelbras Twibi, Asus ZenWiFi e outras. Se você já comprou o kit, configuramos. Se ainda vai comprar, indicamos o mais adequado ao tamanho da residência." },
  { q: "Vocês fazem cabeamento estruturado (rede cabeada)?", a: `Sim, em ${CITY} e RMC. Fazemos passagem de cabo, crimpagem, patch panel e organização de rack para residências e escritórios. Ideal para home office, streaming 4K e câmeras IP.` },
  { q: "Configuração de Smart TV no Wi-Fi entra nesse preço?", a: `Sim, R$ 99,99 (até 30 min) para configurar Wi-Fi, contas Netflix/YouTube/Prime e reset de firmware em qualquer Smart TV (Samsung Tizen, LG webOS, Android TV, Roku).` },
  { q: `Vocês configuram impressora em rede em ${CITY}?`, a: `Sim, quando a impressora já está funcional: instalamos o driver oficial, colocamos o equipamento na rede Wi-Fi ou cabeada, definimos IP fixo, liberamos o compartilhamento entre os computadores e destravamos a fila de impressão. Também reconfiguramos tudo depois de troca de roteador ou de provedor.` },
  { q: "Vocês consertam a impressora nessa visita de rede?", a: "Não. Nesta página o atendimento de impressoras e periféricos se limita à configuração, comunicação e compartilhamento em rede. Defeitos mecânicos ou eletrônicos (roletes, fusor, cabeçote, placa lógica) dependem de assistência específica para o equipamento." },
];
const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Informática Curitiba", item: `${SITE}/informatica-curitiba` },
    { "@type": "ListItem", position: 3, name: "Configuração de Wi-Fi Curitiba", item: URL },
  ],
};

const ConfiguracaoWifiCuritiba = () => (
  <>
    <Helmet>
      <title>Configuração de Wi-Fi em Curitiba | Roteador, Mesh e Cabeamento | R$ 99,99</title>
      <meta name="description" content="Instalação e configuração de Wi-Fi em Curitiba: roteador, mesh, repetidor e cabeamento estruturado. Corrige internet lenta e Smart TV sem conexão. A partir de R$ 99,99. WhatsApp (41) 99745-2053." />
      <link rel="canonical" href={URL} />
      <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>
    </Helmet>
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <section className="bg-hero py-16 md:py-24">
          <div className="container max-w-3xl mx-auto text-center">
            <div className="w-20 h-20 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center">
              <Wifi className="h-10 w-10 text-secondary" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Configuração de Wi-Fi em Curitiba</h1>
            <p className="text-xl text-secondary font-semibold mb-4">Roteador, mesh e cabeamento — a partir de R$ 99,99</p>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Corrigimos internet lenta, Wi-Fi que não alcança cômodos, Smart TV que não conecta e apps travando. Diagnóstico com medição de sinal em cada ambiente antes de propor solução.
            </p>
            <WhatsAppCTAButton placement="hero" variant="hero" size="xl" noticeClassName="text-primary-foreground/70" />
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">Preços e duração estimada</h2>
            <div className="rounded-xl border bg-card overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-muted/50"><tr><th className="p-4 text-sm font-semibold">Serviço</th><th className="p-4 text-sm font-semibold">Preço</th><th className="p-4 text-sm font-semibold">Duração</th></tr></thead>
                <tbody>
                  {priceTable.map((r) => (
                    <tr key={r.item} className="border-t">
                      <td className="p-4">{r.item}</td>
                      <td className="p-4 font-semibold text-primary">{r.price}</td>
                      <td className="p-4 text-muted-foreground flex items-center gap-2"><Clock className="h-4 w-4" />{r.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted-foreground mt-3">Equipamentos (roteador, mesh, cabo, patch panel) orçados à parte ou fornecidos pelo cliente.</p>
          </div>
        </section>

        <NetworkPeripheralsSection city={CITY} />

        <section className="py-16 bg-muted/50">
          <div className="container max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">Perguntas frequentes</h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <details key={f.q} className="bg-card rounded-xl border p-5">
                  <summary className="cursor-pointer font-semibold">{f.q}</summary>
                  <p className="mt-3 text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-secondary">
          <div className="container text-center">
            <ShieldCheck className="h-10 w-10 text-secondary-foreground mx-auto mb-3" />
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-2">Atendimento no mesmo dia em Curitiba</h2>
            <p className="text-secondary-foreground/80 mb-6">Descreva o problema pelo WhatsApp e receba orçamento antes da visita.</p>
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

export default ConfiguracaoWifiCuritiba;