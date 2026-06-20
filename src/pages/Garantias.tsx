import { ShieldCheck, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import FacilitiesNav from "@/components/FacilitiesNav";
import GarantiaBadge from "@/components/GarantiaBadge";
import B2BWhatsAppCTA from "@/components/B2BWhatsAppCTA";

const SITE = "https://www.mestredosservicos.com.br";
const URL = `${SITE}/garantias`;

const TIERS: {
  anos: 1 | 3 | 5 | 15 | 30;
  titulo: string;
  descricao: string;
  exemplos: string[];
}[] = [
  {
    anos: 1,
    titulo: "Garantia padrão (CDC + estendida)",
    descricao:
      "Pequenos reparos, instalações simples e visitas técnicas. Supera o mínimo legal de 90 dias do Código de Defesa do Consumidor.",
    exemplos: [
      "Reparos elétricos pontuais (tomadas, disjuntores, interruptores)",
      "Conserto de vazamentos simples e troca de torneiras",
      "Montagem de móveis e fixações em geral",
      "Pequenos serviços de marido de aluguel",
    ],
  },
  {
    anos: 3,
    titulo: "Garantia técnica",
    descricao:
      "Serviços técnicos com diagnóstico, peças homologadas com nota fiscal e relatório fotográfico.",
    exemplos: [
      "Conserto de eletrodomésticos (geladeira, máquina de lavar, micro-ondas)",
      "Reparo de placas eletrônicas e equipamentos",
      "Pintura profissional com tintas premium",
      "Instalação de ar-condicionado split com vácuo",
    ],
  },
  {
    anos: 5,
    titulo: "Garantia de instalação nova (NBR 5410 / NBR 5626)",
    descricao:
      "Instalações elétricas e hidráulicas novas, executadas conforme normas técnicas brasileiras, com ART quando aplicável.",
    exemplos: [
      "Quadro de distribuição novo com DR e DPS",
      "Rede hidráulica nova em PEX ou PPR",
      "Sistema CFTV com cabeamento estruturado",
      "Instalação de gerador e nobreak comercial",
    ],
  },
  {
    anos: 15,
    titulo: "Garantia de impermeabilização (NBR 15575)",
    descricao:
      "Sistemas de impermeabilização e revestimentos especiais executados conforme a Norma de Desempenho da ABNT (NBR 15575). Inclui laudo técnico.",
    exemplos: [
      "Impermeabilização de lajes e terraços",
      "Tratamento de infiltração em paredes externas",
      "Reforma estrutural não-portante (drywall, forros, divisórias)",
      "Revestimentos cerâmicos e porcelanatos profissionais",
    ],
  },
  {
    anos: 30,
    titulo: "Garantia estrutural via parceiros de engenharia",
    descricao:
      "Para obras estruturais e de fundação atendemos via parceiros engenheiros responsáveis (CREA-PR) com ART e cobertura de 30 anos prevista pela NBR 15575 para sistema estrutural.",
    exemplos: [
      "Reforço estrutural com laudo de engenheiro",
      "Recuperação de pilares e vigas",
      "Fundações novas e contenção",
      "Projetos estruturais com ART",
    ],
  },
];

const FAQS = [
  {
    q: "Vocês emitem nota fiscal e termo de garantia por escrito?",
    a: "Sim. Toda execução é acompanhada de nota fiscal de serviço e de um termo escrito descrevendo escopo, peças (com marca), prazo e cobertura da garantia, conforme exige o Código de Defesa do Consumidor.",
  },
  {
    q: "Como a garantia de 15 anos para impermeabilização funciona?",
    a: "Seguimos os prazos previstos na NBR 15575 (Norma de Desempenho). A garantia exige uso normal, manutenção preventiva mínima recomendada em laudo e nenhuma intervenção de terceiros sobre a área impermeabilizada — tudo registrado no termo entregue no fim do serviço.",
  },
  {
    q: "A garantia cobre mau uso, vandalismo ou intervenção de outro profissional?",
    a: "Não. Mau uso, modificações por terceiros, intempéries fora do comum e vandalismo não são cobertos — em linha com a prática do mercado e a NBR 15575. Avaliamos cada caso com laudo técnico antes de qualquer acionamento.",
  },
  {
    q: "Para condomínios e imobiliárias a garantia muda?",
    a: "Para contratos recorrentes B2B emitimos termo de garantia mensal por chamado executado, com SLA de retorno acordado em contrato. Atendimentos pontuais seguem a mesma matriz desta página.",
  },
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE },
      { "@type": "ListItem", position: 2, name: "Garantias", item: URL },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

const Garantias = () => (
  <>
    <Helmet>
      <title>Garantias de 1, 5, 15 e 30 anos | Mestre dos Serviços Curitiba</title>
      <meta
        name="description"
        content="Conheça nossas garantias por categoria: 1 ano (reparos), 5 anos (instalações novas), 15 anos (impermeabilização NBR 15575) e 30 anos (estrutural com engenheiro parceiro). Tudo por escrito, com nota fiscal."
      />
      <meta name="keywords" content="garantia de serviço, garantia eletricista curitiba, garantia obra, NBR 15575, garantia impermeabilização" />
      <link rel="canonical" href={URL} />
      <meta property="og:title" content="Garantias de 1, 5, 15 e 30 anos | Mestre dos Serviços" />
      <meta property="og:description" content="Garantias por categoria de serviço, com nota fiscal e termo escrito. Conforme CDC e NBR 15575." />
      <meta property="og:url" content={URL} />
      {SCHEMAS.map((s, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
      ))}
    </Helmet>
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-hero py-16 md:py-20">
          <div className="container max-w-4xl text-center">
            <div className="w-16 h-16 mx-auto mb-5 bg-secondary/20 rounded-2xl flex items-center justify-center">
              <ShieldCheck className="h-8 w-8 text-secondary" />
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
              Garantias de 1, 5, 15 e até 30 anos
            </h1>
            <p className="text-primary-foreground/80 text-lg">
              Transparência por categoria de serviço. Tudo entregue com nota fiscal e termo escrito, conforme o
              <strong> Código de Defesa do Consumidor</strong> e a <strong>NBR 15575</strong>.
            </p>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="container max-w-5xl">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TIERS.map((t) => (
                <GarantiaBadge key={t.anos} anos={t.anos} cobertura={t.titulo} />
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-secondary/40 bg-secondary/10 p-4 text-sm text-foreground/85 max-w-3xl mx-auto">
              <strong>Importante:</strong> as garantias estendidas (5, 15 e 30 anos) são válidas
              <strong> somente com contrato de manutenção preventiva</strong> ativo no escopo correspondente
              (inspeção fotográfica, limpeza, termografia e/ou laudo estrutural anual). Detalhes em
              {" "}<Link to="/facilities/garantia-15-anos" className="underline text-primary">15 anos (impermeabilização)</Link>
              {" "}e <Link to="/facilities/garantia-30-anos" className="underline text-primary">30 anos (estrutural)</Link>.
            </div>
          </div>
        </section>

        <section className="py-12 bg-muted/30">
          <div className="container max-w-4xl space-y-8">
            {TIERS.map((t) => (
              <article key={t.anos} className="rounded-xl bg-card border border-border/60 p-6 shadow-card">
                <div className="flex items-start gap-4 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                    <span className="font-display font-bold">{t.anos}a</span>
                  </div>
                  <div>
                    <h2 className="font-display text-xl md:text-2xl font-bold text-foreground">{t.titulo}</h2>
                    <p className="text-sm text-foreground/70 mt-1">{t.descricao}</p>
                  </div>
                </div>
                <ul className="grid sm:grid-cols-2 gap-2 mt-4">
                  {t.exemplos.map((e) => (
                    <li key={e} className="flex items-start gap-2 text-sm text-foreground/85">
                      <Check className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="container max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">Perguntas frequentes</h2>
            <div className="space-y-3">
              {FAQS.map((f) => (
                <details key={f.q} className="group rounded-xl border border-border/50 bg-card p-4">
                  <summary className="cursor-pointer font-semibold text-foreground">{f.q}</summary>
                  <p className="mt-3 text-foreground/80 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-secondary">
          <div className="container text-center max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
              Solicite seu orçamento com garantia escrita
            </h2>
            <p className="text-secondary-foreground/85 mb-5">
              A partir de <strong>R$ 99,99</strong> (até 30 min). Visita técnica: R$ 99,99 mínimo + valor do serviço.{" "}
              <Link to="/termos-orcamento-pre-aprovado" className="underline">Veja os termos</Link>.
            </p>
            <div className="flex flex-col items-center gap-3">
              <WhatsAppCTAButton placement="final" variant="default" size="xl" noticeClassName="text-secondary-foreground/80" />
              <B2BWhatsAppCTA segment="garantia" label="WhatsApp B2B (garantia estendida)" variant="outline" size="default" noticeClassName="text-secondary-foreground/80" />
            </div>
          </div>
        </section>
      </main>
      <FacilitiesNav currentPath="/garantias" />
      <Footer />
      <WhatsAppFloat />
    </div>
  </>
);

export default Garantias;