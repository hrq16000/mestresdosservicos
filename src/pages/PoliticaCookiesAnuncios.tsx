import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { Cookie, Megaphone, SlidersHorizontal, ExternalLink } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const CANONICAL = "https://www.mestredosservicos.com.br/politica-de-cookies-e-anuncios";

const blocos = [
  {
    icon: Cookie,
    t: "Cookies que usamos",
    d: "Cookies essenciais (funcionamento do site, preferência de cidade/bairro e sessão do funil de atendimento) e cookies de medição de audiência first-party, usados para contar visitas, aberturas de triagem e cliques no WhatsApp. Os não essenciais só são ativados após aceite no banner de consentimento.",
  },
  {
    icon: Megaphone,
    t: "Anúncios de terceiros",
    d: "Este site pode exibir anúncios veiculados por redes de terceiros, incluindo o Google. Fornecedores terceiros, como o Google, usam cookies para exibir anúncios com base em visitas anteriores do usuário a este e/ou a outros sites. O cookie DoubleClick DART permite ao Google e a seus parceiros veicular anúncios a partir dessas visitas.",
  },
  {
    icon: SlidersHorizontal,
    t: "Como recusar ou personalizar",
    d: "Você pode desativar a personalização de anúncios do Google nas Configurações de anúncios, gerenciar fornecedores terceiros em www.aboutads.info/choices e bloquear ou apagar cookies diretamente nas configurações do seu navegador. Recusar cookies não essenciais não impede o uso do site nem o atendimento pelo WhatsApp.",
  },
  {
    icon: ExternalLink,
    t: "Separação entre conteúdo e publicidade",
    d: "Espaços publicitários, quando existirem, são identificados como publicidade e ficam visualmente separados do conteúdo editorial e dos botões de atendimento. Nunca posicionamos anúncios de forma a induzir clique acidental sobre CTAs de serviço.",
  },
];

const faqs = [
  {
    q: "Vocês usam dados do meu atendimento para publicidade?",
    a: "Não. Dados de chamado (nome, telefone, endereço, fotos e descrição do defeito) são usados apenas para orçar, agendar, executar e comprovar garantia. Não vendemos dados e não fazemos perfilamento publicitário com informações de atendimento.",
  },
  {
    q: "Como desativo anúncios personalizados?",
    a: "Acesse as Configurações de anúncios do Google (google.com/settings/ads) e desative a personalização, ou use www.aboutads.info/choices para gerenciar fornecedores terceiros. Você continuará vendo anúncios, porém sem personalização baseada em navegação.",
  },
  {
    q: "Como revogo o consentimento de cookies neste site?",
    a: "Limpe os cookies do site nas configurações do navegador: o banner de consentimento voltará a aparecer na próxima visita e você poderá escolher novamente aceitar ou recusar os cookies não essenciais.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${CANONICAL}#webpage`,
      url: CANONICAL,
      name: "Política de Cookies e Anúncios",
      publisher: { "@id": "https://www.mestredosservicos.com.br/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
        { "@type": "ListItem", position: 2, name: "Política de Cookies e Anúncios", item: CANONICAL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const PoliticaCookiesAnuncios = () => (
  <>
    <Helmet>
      <title>Política de Cookies e Anúncios | Mestre dos Serviços</title>
      <meta
        name="description"
        content="Quais cookies usamos, como funcionam os anúncios de terceiros (incluindo Google e cookie DART) e como recusar ou personalizar a publicidade exibida neste site."
      />
      <link rel="canonical" href={CANONICAL} />
      <meta property="og:title" content="Política de Cookies e Anúncios | Mestre dos Serviços" />
      <meta property="og:url" content={CANONICAL} />
      <meta property="og:type" content="article" />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>

    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <section className="bg-hero py-14">
          <div className="container max-w-4xl text-center">
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
              Política de Cookies e Anúncios
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Transparência sobre cookies, medição de audiência e publicidade de terceiros exibida neste site.
            </p>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl grid md:grid-cols-2 gap-4">
            {blocos.map(({ icon: Icon, t, d }) => (
              <div key={t} className="rounded-xl border bg-card p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="h-5 w-5 text-secondary" />
                  <h2 className="font-semibold">{t}</h2>
                </div>
                <p className="text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-14 bg-muted/40">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-6">Perguntas frequentes</h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <div key={f.q} className="rounded-xl border bg-card p-5">
                  <h3 className="font-semibold mb-2">{f.q}</h3>
                  <p className="text-sm text-muted-foreground">{f.a}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground text-center mt-8">
              Veja também:{" "}
              <Link to="/politica-de-privacidade" className="underline">Política de Privacidade e LGPD</Link>
              {" · "}
              <Link to="/termos-de-uso" className="underline">Termos de Uso</Link>
              {" · "}
              <Link to="/sobre" className="underline">Sobre nós</Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  </>
);

export default PoliticaCookiesAnuncios;