import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { Clock, Wallet, ShieldCheck, ClipboardCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import InformaticaClusterLinks from "@/components/InformaticaClusterLinks";

const SITE = "https://www.mestredosservicos.com.br";
const URL = `${SITE}/como-escolher-tecnico-preco-prazo`;

const CRITERIOS = [
  {
    icon: Wallet,
    title: "Preço: compare escopo, não só o número",
    body: [
      "Orçamento baixo sem escopo escrito costuma virar aditivo no meio do serviço. Antes de comparar valores, exija a mesma lista de itens: diagnóstico, mão de obra, peças, deslocamento e garantia.",
      "Na nossa tabela, serviços rápidos partem de R$ 99,99 por 30 minutos e reparos com bancada são orçados após triagem, sempre com autorização prévia.",
    ],
    link: { to: "/precos", label: "Ver tabela de preços" },
  },
  {
    icon: Clock,
    title: "Prazo: pergunte pelo prazo de diagnóstico",
    body: [
      "Prazo de conclusão depende de peça. O que dá para prometer com honestidade é o prazo de diagnóstico — quanto tempo até você receber escopo e valor.",
      "Serviços em domicílio costumam ser resolvidos na mesma visita; casos de bancada seguem coleta com diagnóstico e retorno por escrito.",
    ],
    link: { to: "/como-funciona", label: "Como funciona o atendimento" },
  },
  {
    icon: ShieldCheck,
    title: "Garantia e responsabilidade",
    body: [
      "Peça a garantia por escrito e verifique se ela cobre a peça, a mão de obra ou ambas. Serviço sem ordem de serviço registrada é serviço sem rastreio.",
      "Toda execução aqui gera ordem de serviço consultável, com escopo autorizado e histórico do atendimento.",
    ],
    link: { to: "/acompanhar-os", label: "Acompanhar ordem de serviço" },
  },
  {
    icon: ClipboardCheck,
    title: "Triagem antes do orçamento",
    body: [
      "Profissional que dá preço fechado sem ver o equipamento está chutando. Fotos e vídeos do cenário reduzem erro de orçamento e evitam visita perdida.",
      "Por isso a triagem por WhatsApp com mídia é obrigatória: encurta o diagnóstico e mantém o valor previsível.",
    ],
    link: { to: "/guia-tecnico-informatica", label: "Guia técnico de diagnóstico" },
  },
];

const COMPARATIVO = [
  { criterio: "Orçamento", ruim: "Valor verbal, sem escopo", bom: "Escopo escrito com peças, mão de obra e garantia" },
  { criterio: "Prazo", ruim: "“Amanhã fica pronto”", bom: "Prazo de diagnóstico definido e prazo de peça informado" },
  { criterio: "Registro", ruim: "Sem ordem de serviço", bom: "OS numerada e consultável" },
  { criterio: "Dados", ruim: "Formata sem backup", bom: "Backup verificado antes de qualquer instalação" },
  { criterio: "Peças", ruim: "Origem não informada", bom: "Peça identificada e garantia declarada" },
];

const FAQ = [
  {
    q: "Como comparar orçamentos de técnicos de informática?",
    a: "Coloque os orçamentos na mesma base: diagnóstico, mão de obra, peça, deslocamento, prazo e garantia. Diferenças grandes quase sempre aparecem porque um dos orçamentos deixou algum desses itens de fora.",
  },
  {
    q: "O mais barato costuma sair mais caro?",
    a: "Sai mais caro quando o valor inicial não inclui diagnóstico ou peça e vira aditivo depois. Um orçamento levemente maior com escopo completo e garantia declarada normalmente custa menos no total.",
  },
  {
    q: "Qual prazo é razoável para um conserto?",
    a: "Serviços em domicílio, como formatação, limpeza e configuração de rede, costumam ser resolvidos na mesma visita. Reparos de bancada dependem de peça e devem ter, no mínimo, prazo de diagnóstico informado por escrito.",
  },
  {
    q: "Preciso pagar pelo diagnóstico?",
    a: "Depende do tipo de serviço. Casos resolvidos na visita entram no valor do atendimento; casos de bancada com coleta têm diagnóstico orçado antes, e você autoriza ou não a continuidade.",
  },
  {
    q: "Como saber se o técnico é confiável?",
    a: "Procure registro do atendimento, garantia por escrito, endereço e canal de contato estáveis e disposição para explicar o problema. Recusa em registrar a ordem de serviço é o principal sinal de alerta.",
  },
];

const ComoEscolherTecnico = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE },
      { "@type": "ListItem", position: 2, name: "TI & Informática", item: `${SITE}/informatica` },
      { "@type": "ListItem", position: 3, name: "Como escolher o profissional pelo preço e prazo", item: URL },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "Como escolher o profissional pelo preço e prazo",
    description:
      "Guia comparativo para avaliar orçamento, prazo, garantia e registro antes de contratar um técnico em Curitiba e região.",
    inLanguage: "pt-BR",
    author: { "@type": "Organization", name: "Mestre dos Serviços", url: SITE },
    publisher: {
      "@type": "Organization",
      name: "Mestre dos Serviços",
      logo: { "@type": "ImageObject", url: `${SITE}/logo.jpg` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": URL },
  };

  return (
    <>
      <Helmet>
        <title>Como Escolher o Profissional pelo Preço e Prazo | Guia</title>
        <meta
          name="description"
          content="Guia comparativo para escolher técnico em Curitiba: como comparar orçamento, prazo de diagnóstico, garantia por escrito e registro de ordem de serviço antes de contratar."
        />
        <meta
          name="keywords"
          content="como escolher tecnico de informatica, comparar orcamento conserto, prazo de conserto, garantia de servico curitiba"
        />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content="Como escolher o profissional pelo preço e prazo" />
        <meta
          property="og:description"
          content="Compare orçamento, prazo, garantia e registro antes de contratar um técnico."
        />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={URL} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          <section className="bg-primary text-primary-foreground py-12 md:py-16">
            <div className="container">
              <PageBreadcrumbs
                tone="inverted"
                className="mb-4"
                items={[
                  { name: "Início", href: "/" },
                  { name: "TI & Informática", href: "/informatica" },
                  { name: "Como escolher pelo preço e prazo" },
                ]}
              />
              <h1 className="font-display text-3xl md:text-5xl font-bold max-w-3xl">
                Como escolher o profissional pelo preço e prazo
              </h1>
              <p className="mt-4 text-primary-foreground/85 max-w-2xl">
                Um comparativo objetivo dos critérios que realmente separam um orçamento honesto de um orçamento que
                cresce no meio do serviço — aplicável a informática, elétrica, hidráulica e reparos em geral.
              </p>
              <div className="mt-6">
                <WhatsAppCTAButton
                  placement="hero"
                  defaultService="Orçamento comparativo"
                  variant="hero"
                  size="lg"
                  noticeClassName="text-primary-foreground/70"
                />
              </div>
            </div>
          </section>

          <section className="py-12 bg-background">
            <div className="container max-w-4xl grid gap-10">
              {CRITERIOS.map((c) => (
                <article key={c.title}>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-3 flex items-center gap-2">
                    <c.icon className="h-6 w-6" /> {c.title}
                  </h2>
                  {c.body.map((p) => (
                    <p key={p} className="text-muted-foreground leading-relaxed mb-3">
                      {p}
                    </p>
                  ))}
                  <Link to={c.link.to} className="text-sm text-primary font-semibold hover:underline">
                    {c.link.label} →
                  </Link>
                </article>
              ))}
            </div>
          </section>

          <section className="py-12 bg-muted/40 border-y border-border">
            <div className="container max-w-4xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4">
                Comparativo rápido: sinal de alerta x boa prática
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-lg overflow-hidden bg-card">
                  <caption className="sr-only">
                    Comparação entre práticas de risco e boas práticas na contratação de serviço técnico
                  </caption>
                  <thead className="bg-muted">
                    <tr>
                      <th scope="col" className="text-left p-3 font-semibold">Critério</th>
                      <th scope="col" className="text-left p-3 font-semibold">Sinal de alerta</th>
                      <th scope="col" className="text-left p-3 font-semibold">Boa prática</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARATIVO.map((row) => (
                      <tr key={row.criterio} className="border-t border-border align-top">
                        <th scope="row" className="p-3 text-left font-medium">{row.criterio}</th>
                        <td className="p-3 text-muted-foreground">{row.ruim}</td>
                        <td className="p-3 text-foreground">{row.bom}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="py-12 bg-background">
            <div className="container max-w-4xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4">Perguntas frequentes</h2>
              <div className="grid gap-4">
                {FAQ.map((f) => (
                  <details key={f.q} className="rounded-lg border border-border bg-card p-4">
                    <summary className="cursor-pointer font-semibold text-foreground">{f.q}</summary>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
              <div className="mt-8">
                <WhatsAppCTAButton
                  placement="final"
                  defaultService="Orçamento comparativo"
                  showNotice
                />
              </div>
            </div>
          </section>

          <InformaticaClusterLinks currentPath="/como-escolher-tecnico-preco-prazo" limit={6} />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default ComoEscolherTecnico;
