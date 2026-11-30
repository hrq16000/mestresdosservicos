import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { CheckCircle2, XCircle, ShieldCheck, Receipt } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";

const SITE = "https://www.mestredosservicos.com.br";
const URL = `${SITE}/precos-e-politicas`;

const ACEITE = [
  "Equipamento com defeito descrito e comprovado por fotos ou vídeo curto enviados na triagem.",
  "Endereço dentro da área atendida: Curitiba e região metropolitana (São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo, Piraquara).",
  "Escopo autorizado por escrito antes de qualquer execução, com valor e prazo de diagnóstico informados.",
  "Acesso seguro ao local e ao ponto de energia/rede necessário para o serviço.",
  "Responsável presente (maior de 18 anos) durante a visita técnica.",
];

const RECUSA = [
  "Pedido sem foto ou vídeo do problema — a triagem com mídia é obrigatória para evitar visita perdida.",
  "Equipamento com intervenção anterior malfeita cujo risco de perda total não pode ser assumido; nesses casos o diagnóstico é informativo, sem garantia.",
  "Peça fornecida pelo cliente sem procedência comprovada (a garantia passa a cobrir apenas a mão de obra).",
  "Local sem condições mínimas de segurança elétrica, estrutural ou de acesso.",
  "Solicitação de execução sem aprovação prévia do orçamento ou sem registro de ordem de serviço.",
  "Serviço fora do escopo técnico atendido — nesse caso indicamos a especialidade correta sem cobrar nada.",
];

const GARANTIA = [
  "90 dias de garantia sobre o serviço executado, contados da data de conclusão registrada na ordem de serviço.",
  "Peças substituídas seguem a garantia do fabricante, comprovada por nota ou registro na ordem de serviço.",
  "A garantia cobre a reincidência do mesmo defeito, no mesmo equipamento e no mesmo escopo autorizado.",
  "Não cobre: mau uso, queda, líquidos, surto elétrico posterior, violação por terceiros ou desgaste natural.",
  "Acionamento da garantia é gratuito: basta informar o protocolo da ordem de serviço pelo WhatsApp.",
];

const COBRANCA = [
  "Orçamento pelo WhatsApp: 100% gratuito, sem compromisso.",
  "Visita técnica presencial: R$ 99,99 por até 30 minutos — abatida integralmente do valor final se o serviço for aprovado.",
  "Reparos de bancada: taxa de diagnóstico de R$ 99,99, também abatida na aprovação; conserto autorizado a partir de R$ 299,99.",
  "Ar-condicionado: instalação a partir de R$ 600,00; manutenção/limpeza a partir de R$ 350,00. BTUs e acesso definem o orçamento; se precisar de escada ou andaime, o valor inicial do serviço dobra, com confirmação antes da execução.",
  "NÃO TRABALHAMOS COM LEILÃO DO MENOR PREÇO. Se você já tem orçamento ou está comparando propostas, não garantimos o menor valor; avaliamos escopo, acesso e execução profissional.",
  "Nenhum valor adicional é cobrado sem nova autorização por escrito.",
];

const FAQS = [
  {
    q: "Quando o serviço pode ser recusado?",
    a: "Quando não há mídia do problema na triagem, quando o local não oferece condições de segurança, quando a peça fornecida pelo cliente não tem procedência ou quando o serviço está fora da nossa especialidade. Nesses casos explicamos o motivo e, quando possível, indicamos o caminho correto sem custo.",
  },
  {
    q: "Vocês cobrem o menor orçamento?",
    a: "Não trabalhamos com leilão do menor preço. Mesmo que você já tenha uma proposta ou queira apenas comparar orçamentos, não garantimos o menor valor. Envie os detalhes para uma avaliação do serviço e do acesso.",
  },
  {
    q: "Quanto custa instalar ou limpar um ar-condicionado?",
    a: "Instalação de split a partir de R$ 600,00 e manutenção/limpeza a partir de R$ 350,00. O valor depende dos BTUs e das condições de acesso às unidades. Se o serviço precisar de escada ou andaime, o valor inicial dobra; o total é confirmado por escrito antes da execução.",
  },
  {
    q: "O orçamento é cobrado?",
    a: "Orçamento pelo WhatsApp é 100% gratuito. Só existe cobrança quando há deslocamento: a visita técnica custa R$ 99,99 por até 30 minutos e é abatida integralmente do valor final caso o serviço seja aprovado.",
  },
  {
    q: "Qual é o prazo de garantia?",
    a: "São 90 dias de garantia sobre o serviço executado, contados da conclusão registrada na ordem de serviço. Peças trocadas mantêm a garantia do fabricante.",
  },
  {
    q: "A garantia cobre qualquer problema que aparecer depois?",
    a: "A garantia cobre a reincidência do mesmo defeito, no mesmo equipamento e dentro do escopo autorizado. Não cobre mau uso, queda, contato com líquidos, surto elétrico posterior, violação por terceiros ou desgaste natural.",
  },
  {
    q: "Como aciono a garantia?",
    a: "Informe o protocolo da ordem de serviço pelo WhatsApp. O acionamento é gratuito e o retorno é priorizado na agenda técnica.",
  },
  {
    q: "Posso fornecer a peça?",
    a: "Pode. Nesse caso a garantia cobre apenas a mão de obra, porque não temos como responder pela procedência e pela qualidade da peça fornecida pelo cliente.",
  },
];

const PrecosEPoliticas = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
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
      { "@type": "ListItem", position: 2, name: "Preços", item: `${SITE}/precos` },
      { "@type": "ListItem", position: 3, name: "Preços e políticas", item: URL },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Preços e Políticas: Aceite, Recusa e Garantia | Mestre</title>
        <meta
          name="description"
          content="Critérios de aceite e recusa de serviço, política de cobrança e escopo da garantia de 90 dias em Curitiba e região — tudo claro antes de você chamar pelo WhatsApp."
        />
        <meta
          name="keywords"
          content="politica de garantia assistencia tecnica curitiba, criterios de aceite de servico, taxa de visita tecnica, orcamento gratuito whatsapp"
        />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content="Preços e políticas: aceite, recusa e garantia" />
        <meta
          property="og:description"
          content="Critérios de aceite e recusa, cobrança transparente e escopo da garantia de 90 dias."
        />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={URL} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <LocalBusinessSchema
        name="Mestre dos Serviços"
        description="Políticas de atendimento, critérios de aceite e recusa e escopo de garantia dos serviços técnicos em Curitiba e região metropolitana."
        city="Curitiba"
        url={URL}
      />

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
                  { name: "Preços", href: "/precos" },
                  { name: "Preços e políticas", href: "/precos-e-politicas" },
                ]}
              />
              <h1 className="text-3xl md:text-4xl font-bold max-w-3xl">
                Preços e políticas: critérios de aceite, recusa e garantia
              </h1>
              <p className="mt-4 max-w-2xl text-primary-foreground/85">
                Tudo o que define se aceitamos o serviço, quanto custa e o que a garantia cobre —
                por escrito, antes de você mandar a primeira mensagem.
              </p>
              <div className="mt-6">
                <WhatsAppCTAButton
                  placement="hero"
                  defaultService="Orçamento com política de garantia"
                  variant="hero"
                  size="lg"
                  showNotice
                />
              </div>
            </div>
          </section>

          <section className="py-12 md:py-16">
            <div className="container grid gap-6 md:grid-cols-2">
              <article className="rounded-xl border bg-card p-6">
                <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
                  <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden="true" />
                  Critérios de aceite
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                  {ACEITE.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden="true" className="mt-1 text-primary">
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="rounded-xl border bg-card p-6">
                <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
                  <XCircle className="h-5 w-5 text-destructive" aria-hidden="true" />
                  Critérios de recusa
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                  {RECUSA.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden="true" className="mt-1 text-destructive">
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="rounded-xl border bg-card p-6">
                <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
                  <Receipt className="h-5 w-5 text-primary" aria-hidden="true" />
                  Como funciona a cobrança
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                  {COBRANCA.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden="true" className="mt-1 text-primary">
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm">
                  <Link to="/precos" className="underline font-semibold">
                    Ver a tabela de preços completa
                  </Link>
                </p>
              </article>

              <article className="rounded-xl border bg-card p-6">
                <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
                  <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
                  Escopo da garantia
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                  {GARANTIA.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden="true" className="mt-1 text-primary">
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm">
                  <Link to="/acompanhar-os" className="underline font-semibold">
                    Acompanhar ordem de serviço
                  </Link>
                </p>
              </article>
            </div>
          </section>

          <section className="py-12 md:py-16 bg-muted/30">
            <div className="container max-w-3xl">
              <h2 className="text-2xl font-bold text-foreground">Perguntas frequentes</h2>
              <div className="mt-6 space-y-5">
                {FAQS.map((f) => (
                  <div key={f.q} className="rounded-lg border bg-card p-5">
                    <h3 className="font-semibold text-foreground">{f.q}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <WhatsAppCTAButton
                  placement="final"
                  defaultService="Orçamento com política de garantia"
                  showNotice
                />
              </div>
            </div>
          </section>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default PrecosEPoliticas;