import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FacilitiesNav from "@/components/FacilitiesNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import InternalLinkHub from "@/components/InternalLinkHub";

const CANONICAL = "https://www.mestredosservicos.com.br/como-funciona";

const STEPS = [
  {
    name: "Encontre o preço de referência",
    text: "Consulte a tabela de preços e as páginas de cada serviço para ver valores de referência, o que está incluso e as condições de orçamento antes de qualquer contato.",
  },
  {
    name: "Confirme a cobertura no seu bairro",
    text: "Verifique em áreas atendidas se o seu bairro ou cidade já tem atendimento confirmado em Curitiba e Região Metropolitana.",
  },
  {
    name: "Envie fotos ou vídeos na triagem",
    text: "A triagem com mídia é obrigatória. Ela evita visita desnecessária, acelera o diagnóstico e deixa o orçamento mais preciso.",
  },
  {
    name: "Receba escopo, prazo e valor por escrito",
    text: "Enviamos pelo WhatsApp o escopo do serviço, a janela de atendimento e o valor de referência. Só há deslocamento após o seu aceite.",
  },
  {
    name: "Execução e garantia",
    text: "O profissional executa o serviço aprovado e você recebe o registro do atendimento, com garantia conforme o escopo contratado.",
  },
];

const FAQ = [
  {
    q: "Como vocês definem o preço do meu atendimento?",
    a: "Partimos do valor de referência da modalidade (serviço rápido de até 20 minutos a partir de R$ 99,99) e ajustamos conforme escopo, materiais e distância. Qualquer variação é informada por escrito antes do agendamento.",
  },
  {
    q: "Preciso mesmo enviar fotos ou vídeos antes?",
    a: "Sim. A triagem com mídia é obrigatória em todos os pedidos, porque é ela que permite diagnóstico preliminar, escolha do profissional certo e orçamento sem surpresas.",
  },
  {
    q: "Em quanto tempo consigo atendimento?",
    a: "Depende da agenda do dia, do tipo de serviço e da distância. Após a triagem informamos a janela possível antes de fechar o orçamento — nunca prometemos prazo sem confirmar disponibilidade.",
  },
  {
    q: "Como escolho entre serviço rápido e orçamento sob medida?",
    a: "Ajustes pontuais costumam caber na janela de até 20 minutos. Serviços mais longos, projetos e reparos técnicos avançados entram como orçamento aprovado previamente.",
  },
  {
    q: "Vocês atendem empresas e condomínios?",
    a: "Sim. Além do atendimento residencial, há rotina com síndicos e gestores prediais, com manutenção preventiva e contratos recorrentes.",
  },
];

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HowTo",
      "@id": `${CANONICAL}#howto`,
      name: "Como funciona o atendimento da Mestre dos Serviços",
      description:
        "Passo a passo para consultar preços, confirmar cobertura por bairro, fazer a triagem com fotos e aprovar o orçamento antes do atendimento.",
      totalTime: "PT15M",
      step: STEPS.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: step.name,
        text: step.text,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${CANONICAL}#faq`,
      mainEntity: FAQ.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
        { "@type": "ListItem", position: 2, name: "Como funciona", item: CANONICAL },
      ],
    },
  ],
};

const ComoFunciona = () => (
  <>
    <Helmet>
      <title>Como funciona: preços, triagem e agendamento | Mestre dos Serviços</title>
      <meta
        name="description"
        content="Passo a passo do atendimento em Curitiba e região: consulta de preços de referência, confirmação de bairro, triagem com fotos, orçamento por escrito e garantia."
      />
      <link rel="canonical" href={CANONICAL} />
      <meta property="og:title" content="Como funciona o atendimento | Mestre dos Serviços" />
      <meta
        property="og:description"
        content="Preços de referência, cobertura por bairro, triagem obrigatória com fotos e orçamento aprovado antes do deslocamento."
      />
      <meta property="og:url" content={CANONICAL} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json">{JSON.stringify(SCHEMA)}</script>
    </Helmet>

    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1">
        <section className="border-b border-border bg-muted/30">
          <div className="container mx-auto max-w-4xl px-4 py-10 md:py-14">
            <PageBreadcrumbs className="mb-4" items={[{ name: "Início", href: "/" }, { name: "Como funciona" }]} />
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Processo</p>
            <h1 className="mt-2 font-display text-2xl font-bold leading-tight text-foreground md:text-4xl">
              Como funciona o atendimento, do preço ao serviço executado
            </h1>
            <p className="mt-3 max-w-3xl text-sm text-muted-foreground md:text-base">
              Um fluxo simples e transparente: você consulta os valores de referência, confirma a cobertura
              no seu bairro, envia fotos ou vídeos na triagem e só aprova depois de receber escopo, prazo e
              valor por escrito.
            </p>
            <div className="mt-5">
              <WhatsAppCTAButton
                placement="hero"
                surface="como_funciona_hero"
                label="Começar minha triagem pelo WhatsApp"
                showNotice
              />
            </div>
          </div>
        </section>

        <section className="container mx-auto max-w-4xl px-4 py-10">
          <h2 className="font-display text-xl font-bold text-foreground md:text-2xl">Passo a passo</h2>
          <ol className="mt-6 space-y-4">
            {STEPS.map((step, index) => (
              <li key={step.name} className="flex gap-4 rounded-lg border border-border bg-card p-4">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-card-foreground">{step.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 rounded-lg border border-border bg-muted/20 p-4 text-sm text-muted-foreground">
            Comece por{" "}
            <Link to="/precos" className="font-semibold underline underline-offset-2">
              preços de serviços em Curitiba
            </Link>
            ,{" "}
            <Link to="/tabela-de-precos" className="font-semibold underline underline-offset-2">
              tabela de preços completa
            </Link>{" "}
            ou confira{" "}
            <Link to="/areas-atendidas" className="font-semibold underline underline-offset-2">
              áreas atendidas em Curitiba e região
            </Link>
            . Para voltar ao início, acesse a{" "}
            <Link to="/" className="font-semibold underline underline-offset-2">
              página inicial
            </Link>
            .
          </div>
        </section>

        <section className="border-t border-border bg-muted/20">
          <div className="container mx-auto max-w-4xl px-4 py-10">
            <h2 className="font-display text-xl font-bold text-foreground md:text-2xl">Perguntas frequentes</h2>
            <div className="mt-6 divide-y divide-border rounded-lg border border-border bg-card">
              {FAQ.map((item) => (
                <details key={item.q} className="group px-4 py-3">
                  <summary className="cursor-pointer list-none text-sm font-semibold text-card-foreground md:text-base">
                    {item.q}
                  </summary>
                  <p className="mt-2 text-sm text-muted-foreground">{item.a}</p>
                </details>
              ))}
            </div>
            <div className="mt-6">
              <WhatsAppCTAButton
                placement="final"
                surface="como_funciona_faq"
                label="Solicitar orçamento pelo WhatsApp"
                showNotice
              />
            </div>
          </div>
        </section>

        <section className="container mx-auto max-w-4xl px-4 py-10">
          <InternalLinkHub />
        </section>
      </main>
      <FacilitiesNav currentPath="/como-funciona" />
      <Footer />
      <WhatsAppFloat />
    </div>
  </>
);

export default ComoFunciona;
