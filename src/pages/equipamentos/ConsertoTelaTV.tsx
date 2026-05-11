import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Tv, Check, Clock, Shield, AlertTriangle, MessageCircle, Phone, MapPin, Wrench, DollarSign, Truck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import { Button } from "@/components/ui/button";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";

const SITE = "https://www.mestredosservicos.com.br";
const URL = `${SITE}/conserto-tela-tv`;

const DEFEITOS = [
  { titulo: "Tela trincada ou quebrada", desc: "Impacto, queda ou pressão pontual no painel. A maioria dos casos exige troca da tela completa." },
  { titulo: "Manchas escuras (mancha de tinta)", desc: "Pancada interna no painel LCD/LED. Não tem reparo localizado — é necessária troca da tela." },
  { titulo: "Linhas verticais ou horizontais", desc: "Falha no T-CON, no flat cable ou no painel. Em alguns casos resolve trocando o cabo, em outros, a tela." },
  { titulo: "Tela preta com som", desc: "Backlight (LEDs internos) queimados ou inversor com defeito. Reparo possível sem trocar o painel." },
  { titulo: "Imagem 'fantasma' ou queimada", desc: "Comum em TVs OLED e plasmas antigas. Em LED é falha do painel — orçamento direto da peça." },
  { titulo: "Listras coloridas, pixels mortos", desc: "Defeito do painel ou do conversor. Avaliamos se compensa o reparo ou substituição." },
  { titulo: "Touch sem resposta (Smart TV touch)", desc: "Digitalizador descalibrado ou trincado. Fazemos a troca do digitalizador quando disponível." },
  { titulo: "Tela acende e apaga (piscando)", desc: "Geralmente fonte ou capacitor da placa de potência. Não envolve troca de tela na maioria dos casos." },
];

const MARCAS = ["Samsung", "LG", "Sony", "Philips", "TCL", "AOC", "Philco", "Panasonic", "Toshiba", "Semp", "Multilaser", "JVC"];

const PRECOS = [
  { servico: "Coleta + diagnóstico + orçamento", preco: "R$ 90,00", obs: "Sem compromisso. Se aprovar o conserto, este valor entra como entrada." },
  { servico: "Reparo mínimo pré-aprovado", preco: "A partir de R$ 300,00", obs: "Cobre mão de obra básica + revisão. Peças orçadas separadamente." },
  { servico: "Troca de backlight (LEDs)", preco: "R$ 450 – R$ 900", obs: "Varia por polegada (32\" a 75\") e marca." },
  { servico: "Troca de placa T-CON / fonte", preco: "R$ 350 – R$ 700", obs: "Placa nova ou recondicionada testada." },
  { servico: "Troca de tela (painel completo)", preco: "Sob orçamento", obs: "Em geral só compensa em TVs acima de 55\" ou modelos premium. Avaliamos custo-benefício honestamente." },
];

const FAQ = [
  { q: "Quanto custa a coleta da TV em Curitiba?", a: "A coleta + diagnóstico + orçamento custa R$ 90,00 e é sem compromisso. Se você aprovar o conserto, esse valor é abatido na entrada do serviço." },
  { q: "Qual o valor mínimo do conserto?", a: "O reparo mínimo pré-aprovado é de R$ 300,00. Esse valor cobre a mão de obra básica e a revisão. Peças (backlight, T-CON, fonte, painel) são orçadas à parte e só são compradas após sua aprovação." },
  { q: "Quanto tempo leva o conserto?", a: "O prazo padrão é de 15 a 60 dias úteis, dependendo da disponibilidade da peça (especialmente painel/tela e backlight de modelos antigos)." },
  { q: "Vale a pena trocar a tela da TV?", a: "Na maioria das TVs LED de 32\" a 50\", o painel custa próximo a uma TV nova. Em TVs OLED, 4K acima de 55\" e modelos premium pode compensar. Damos o orçamento real e você decide com transparência." },
  { q: "Vocês dão garantia no serviço?", a: "Sim. 90 dias de garantia em mão de obra (CDC) e a garantia da peça conforme o fornecedor (geralmente 90 dias)." },
  { q: "Atendem qual região?", a: "Coleta e entrega em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo. Outras cidades sob consulta." },
  { q: "E se eu não aprovar o orçamento?", a: "Você paga apenas os R$ 90,00 da coleta + diagnóstico e devolvemos a TV nas mesmas condições, sem cobrar mão de obra." },
];

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Assistência Técnica", item: `${SITE}/assistencia-tecnica` },
    { "@type": "ListItem", position: 3, name: "Conserto de Tela de TV", item: URL },
  ],
};

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Conserto de Tela de TV (LED, LCD, OLED, Smart TV)",
  serviceType: "Conserto de TV — tela, display, backlight e placas",
  provider: {
    "@type": "LocalBusiness",
    name: "Mestre dos Serviços",
    telephone: "+5541997452053",
    address: { "@type": "PostalAddress", addressLocality: "Curitiba", addressRegion: "PR", addressCountry: "BR" },
  },
  areaServed: ["Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"],
  offers: {
    "@type": "Offer",
    priceCurrency: "BRL",
    price: "90.00",
    description: "Coleta + diagnóstico + orçamento sem compromisso. Reparo mínimo pré-aprovado a partir de R$ 300,00.",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const wppMsg = encodeURIComponent(
  "Olá! Preciso de orçamento para conserto de tela/display de TV. Modelo, marca e defeito:"
);
const wppUrl = `https://wa.me/5541997452053?text=${wppMsg}`;

const ConsertoTelaTV = () => {
  return (
    <>
      <Helmet>
        <title>Conserto de Tela de TV Curitiba | LED, LCD, Smart TV — R$ 90 diagnóstico</title>
        <meta name="description" content="Conserto de tela e display de TV em Curitiba e região. Diagnóstico R$ 90, reparo a partir de R$ 300. Prazo 15 a 60 dias úteis. LED, LCD, OLED, Smart TV." />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content="Conserto de Tela de TV Curitiba | Diagnóstico R$ 90" />
        <meta property="og:description" content="Tela trincada, manchas, linhas, backlight, T-CON. Orçamento sem compromisso e garantia escrita." />
        <meta property="og:url" content={URL} />
        <script type="application/ld+json">{JSON.stringify(service)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>
      </Helmet>

      <Header />

      <main>
        {/* Hero */}
        <section className="bg-hero py-12 md:py-20">
          <div className="container max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full text-secondary mb-4">
              <Tv className="h-4 w-4" />
              <span className="text-sm font-medium">Assistência Técnica de TV</span>
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
              Conserto de Tela e Display de TV em Curitiba
            </h1>
            <p className="text-primary-foreground/90 text-lg mb-6 max-w-2xl mx-auto">
              Tela trincada, manchas escuras, linhas, backlight queimado, T-CON ou fonte com defeito.
              Diagnóstico honesto, orçamento <strong className="text-secondary">sem compromisso (R$ 90)</strong> e
              reparo a partir de <strong className="text-secondary">R$ 300</strong>.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <WhatsAppCTAButton
                defaultService="Assistência Técnica (eletrodomésticos)"
                label="Pedir orçamento no WhatsApp"
                size="lg"
                noticeClassName="text-primary-foreground/70"
              />
              <a href="tel:+5541997452053">
                <Button variant="outline" size="lg" className="cta-shine gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <Phone className="h-5 w-5" />(41) 99745-2053
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Cards de destaque */}
        <section className="py-10 bg-muted/30">
          <div className="container max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-card p-5 rounded-xl border text-center card-lift">
                <Truck className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Coleta + diagnóstico</h3>
                <p className="text-sm text-muted-foreground">R$ 90,00 — sem compromisso. Abatido se aprovar o conserto.</p>
              </div>
              <div className="bg-card p-5 rounded-xl border text-center card-lift">
                <Wrench className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Reparo a partir de R$ 300</h3>
                <p className="text-sm text-muted-foreground">Mínimo pré-aprovado de mão de obra. Peças orçadas à parte.</p>
              </div>
              <div className="bg-card p-5 rounded-xl border text-center card-lift">
                <Clock className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Prazo: 15 a 60 dias úteis</h3>
                <p className="text-sm text-muted-foreground">Depende da disponibilidade da peça (painel, backlight, T-CON).</p>
              </div>
            </div>
          </div>
        </section>

        {/* Defeitos comuns */}
        <section id="defeitos" className="py-12 bg-background scroll-mt-20">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">Defeitos comuns em telas de TV que consertamos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {DEFEITOS.map((d) => (
                <div key={d.titulo} className="flex items-start gap-3 p-4 bg-muted/40 rounded-xl border card-lift">
                  <AlertTriangle className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-sm md:text-base">{d.titulo}</h3>
                    <p className="text-xs md:text-sm text-muted-foreground mt-0.5">{d.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Preços */}
        <section id="precos" className="py-12 bg-muted/30 scroll-mt-20">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">Preços e prazos do conserto de TV</h2>
            <p className="text-muted-foreground mb-6 text-sm">
              Valores de referência para Curitiba e região. O orçamento final é fechado após o diagnóstico
              e <strong>sempre aprovado por você antes da execução</strong>, conforme o Código de Defesa do Consumidor.
            </p>
            <div className="bg-card rounded-xl border overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-muted/60">
                  <tr>
                    <th className="text-left p-3">Serviço</th>
                    <th className="text-left p-3">Valor</th>
                    <th className="text-left p-3 hidden md:table-cell">Observação</th>
                  </tr>
                </thead>
                <tbody>
                  {PRECOS.map((p) => (
                    <tr key={p.servico} className="border-t">
                      <td className="p-3 font-medium">{p.servico}</td>
                      <td className="p-3 text-secondary font-semibold whitespace-nowrap">{p.preco}</td>
                      <td className="p-3 text-muted-foreground hidden md:table-cell">{p.obs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex items-start gap-2 text-xs bg-secondary/10 border border-secondary/30 rounded-lg p-3">
              <DollarSign className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
              <p className="text-foreground/80">
                <strong>Política transparente:</strong> nenhuma peça é trocada sem sua aprovação por escrito (WhatsApp).
                Se desistir do conserto após o diagnóstico, você paga apenas os R$ 90 da coleta. Veja os{" "}
                <Link to="/termos-orcamento-pre-aprovado" className="underline font-medium">Termos completos</Link>.
              </p>
            </div>
          </div>
        </section>

        {/* Marcas */}
        <section className="py-10 bg-background">
          <div className="container max-w-4xl">
            <h2 className="font-display text-xl md:text-2xl font-bold mb-4">Atendemos todas as marcas</h2>
            <div className="flex flex-wrap gap-2">
              {MARCAS.map((m) => (
                <span key={m} className="px-3 py-1.5 bg-muted rounded-full text-sm">{m}</span>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-12 bg-muted/30 scroll-mt-20">
          <div className="container max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">Perguntas frequentes — Conserto de tela de TV</h2>
            <div className="space-y-3">
              {FAQ.map((f) => (
                <details key={f.q} className="border rounded-xl p-4 bg-card">
                  <summary className="font-semibold cursor-pointer">{f.q}</summary>
                  <p className="mt-2 text-muted-foreground text-sm">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Área atendida */}
        <section className="py-10 bg-background">
          <div className="container max-w-4xl">
            <h2 className="font-display text-xl md:text-2xl font-bold mb-3 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-secondary" /> Área de coleta e entrega
            </h2>
            <p className="text-muted-foreground mb-3 text-sm">
              Atendemos em domicílio para coleta e entrega da TV em:
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { c: "Curitiba", to: "/conserto-tv-curitiba" },
                { c: "São José dos Pinhais", to: "/conserto-tv-sao-jose-dos-pinhais" },
                { c: "Pinhais", to: "/conserto-tv-pinhais" },
                { c: "Colombo", to: "/conserto-tv-colombo" },
                { c: "Araucária", to: "/araucaria" },
                { c: "Campo Largo", to: "/campo-largo" },
              ].map((x) => (
                <Link key={x.c} to={x.to} className="px-3 py-1.5 bg-muted hover:bg-secondary/30 transition-colors rounded-full text-sm">
                  📍 {x.c}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="py-12 bg-secondary">
          <div className="container text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
              Sua TV com tela trincada, manchada ou apagando?
            </h2>
            <p className="text-secondary-foreground/80 mb-5">
              Diagnóstico em até 24h após a coleta. Orçamento sem compromisso por R$ 90,00.
            </p>
            <a href={wppUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="default" size="xl" className="cta-shine gap-2">
                <MessageCircle className="h-5 w-5" /> Pedir orçamento agora
              </Button>
            </a>
          </div>
        </section>
      </main>

      <PriceWhatsAppCTA />

      <Footer />
      <WhatsAppFloat />
    </>
  );
};

export default ConsertoTelaTV;
