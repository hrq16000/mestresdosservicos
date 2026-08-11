import { ShieldCheck, Check, X, Wrench, AlertTriangle, FileText } from "lucide-react";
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
  anos: 1 | 3 | 5 | 10 | 15 | 30;
  titulo: string;
  descricao: string;
  exemplos: string[];
  cobertos: string[];
  naoCobertos: string[];
  manutencaoPreventiva: string | null;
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
    cobertos: [
      "Mão de obra do reparo realizado",
      "Peças trocadas com nota fiscal e marca declarada",
      "Retorno técnico gratuito dentro do escopo executado",
    ],
    naoCobertos: [
      "Mau uso, vandalismo ou intervenção de terceiros",
      "Itens não declarados na ordem de serviço",
      "Problemas em pontos da instalação não tocados pela equipe",
    ],
    manutencaoPreventiva: null,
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
    cobertos: [
      "Componentes substituídos pela equipe (compressor, placa, motor, etc.)",
      "Mão de obra de retorno em caso de falha do reparo",
      "Acompanhamento via WhatsApp B2B com protocolo",
    ],
    naoCobertos: [
      "Falha em componente não trocado pela equipe",
      "Sobretensão da rede elétrica (sem DPS/estabilizador)",
      "Mau uso ou intervenção de outro técnico no equipamento",
    ],
    manutencaoPreventiva:
      "Recomendada: revisão anual do equipamento (limpeza, calibração e teste).",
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
    cobertos: [
      "Cabos, conexões, soldas e fixações executados pela equipe",
      "Substituição de quadros, DR e DPS instalados",
      "Refazimento de trecho hidráulico com vazamento confirmado",
    ],
    naoCobertos: [
      "Equipamentos do cliente (eletrodomésticos, máquinas)",
      "Surtos elétricos atmosféricos sem proteção contratada",
      "Reformas posteriores que alterem o circuito instalado",
    ],
    manutencaoPreventiva:
      "Obrigatória: inspeção anual com termografia (elétrica) ou teste de pressão (hidráulica). Sem o contrato preventivo a garantia cai para 1 ano padrão.",
  },
  {
    anos: 10,
    titulo: "Garantia de revestimentos e instalações comerciais",
    descricao:
      "Revestimentos cerâmicos profissionais, contrapisos, climatização comercial e sistemas de combate a incêndio executados conforme normas técnicas e mantidos por contrato preventivo.",
    exemplos: [
      "Revestimento cerâmico/porcelanato em áreas molhadas",
      "Climatização comercial (chiller, fancoil) com PMOC ativo",
      "Sistema de combate a incêndio com manutenção mensal",
      "Pisos elevados, forros minerais e divisórias acústicas",
    ],
    cobertos: [
      "Descolamento ou trinca em revestimento causada por execução",
      "Falhas estruturais do sistema de climatização instalado",
      "Reparo de drywall acústico instalado pela equipe",
    ],
    naoCobertos: [
      "Movimentação estrutural fora do projeto original",
      "Falta de PMOC (climatização) ou inspeção mensal (combate a incêndio)",
      "Produtos químicos abrasivos não previstos em manual",
    ],
    manutencaoPreventiva:
      "Obrigatória: contrato preventivo conforme escopo (PMOC, inspeção do sistema, limpeza técnica). A interrupção do contrato encerra a garantia estendida de 10 anos — a garantia legal CDC de 90 dias permanece.",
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
    cobertos: [
      "Membrana impermeabilizante e regularização aplicadas",
      "Refazimento integral em caso de infiltração no escopo executado",
      "Laudo técnico para acionamento (CREA-PR/CFT)",
    ],
    naoCobertos: [
      "Áreas adjacentes não tratadas pela equipe",
      "Furos posteriores na membrana (instalação de antenas, decks, jardins)",
      "Falta de inspeção fotográfica anual prevista no contrato",
    ],
    manutencaoPreventiva:
      "Obrigatória: inspeção fotográfica + limpeza de ralos e juntas anual. Sem o preventivo a garantia estendida cai para 5 anos.",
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
    cobertos: [
      "Elementos estruturais executados (pilares, vigas, lajes, fundação)",
      "ART do engenheiro responsável e memorial de cálculo",
      "Acompanhamento de patologias com laudo do engenheiro parceiro",
    ],
    naoCobertos: [
      "Sobrecargas fora do projeto original (piscinas, pisos pesados)",
      "Modificações estruturais por terceiros sem novo projeto",
      "Eventos extraordinários (sismos, enchentes catastróficas)",
    ],
    manutencaoPreventiva:
      "Obrigatória: inspeção estrutural a cada 24 meses, com laudo do engenheiro responsável. Sem o preventivo a garantia estendida cai para 5 anos.",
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
  {
    q: "O que acontece se eu cancelar o contrato de manutenção preventiva?",
    a: "A garantia estendida (5, 10, 15 ou 30 anos) cai para a garantia padrão proporcional ao escopo (1 a 5 anos) e a garantia legal de 90 dias do CDC continua válida. Isso fica registrado no termo entregue após o serviço.",
  },
  {
    q: "Como aciono a garantia?",
    a: "Pelo WhatsApp B2B (41) 9 9745-2053 ou abrindo um chamado em /facilities/abrir-chamado citando o número de protocolo do serviço original. Em até 24h úteis (B2C) ou conforme SLA contratado (B2B) enviamos técnico ou laudo.",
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
      <title>Garantias de 1, 3, 5, 10, 15 e 30 anos | Mestre dos Serviços Curitiba</title>
      <meta
        name="description"
        content="Garantias por categoria: 1 ano (reparos), 3 anos (técnica), 5 anos (instalação nova NBR 5410), 10 anos (revestimentos e climatização comercial), 15 anos (impermeabilização NBR 15575) e 30 anos (estrutural com ART). Tudo por escrito, com manutenção preventiva."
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
      <main id="main-content" className="flex-1">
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
                <p className="text-xs font-semibold text-foreground/70 mt-3 mb-1 uppercase tracking-wide">Aplicações típicas</p>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {t.exemplos.map((e) => (
                    <li key={e} className="flex items-start gap-2 text-sm text-foreground/85">
                      <Check className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
                <div className="grid sm:grid-cols-2 gap-3 mt-4">
                  <div className="rounded-lg border border-secondary/40 bg-secondary/5 p-3">
                    <div className="text-xs font-bold text-secondary mb-1 inline-flex items-center gap-1">
                      <Check className="h-3.5 w-3.5" /> O que está coberto
                    </div>
                    <ul className="space-y-1 text-xs text-foreground/85">
                      {t.cobertos.map((c) => <li key={c}>• {c}</li>)}
                    </ul>
                  </div>
                  <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-3">
                    <div className="text-xs font-bold text-destructive mb-1 inline-flex items-center gap-1">
                      <X className="h-3.5 w-3.5" /> O que NÃO está coberto
                    </div>
                    <ul className="space-y-1 text-xs text-foreground/85">
                      {t.naoCobertos.map((c) => <li key={c}>• {c}</li>)}
                    </ul>
                  </div>
                </div>
                {t.manutencaoPreventiva && (
                  <div className="mt-3 rounded-lg border border-primary/30 bg-primary/5 p-3 text-xs text-foreground/85 flex items-start gap-2">
                    <Wrench className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span><strong className="text-primary">Manutenção preventiva:</strong> {t.manutencaoPreventiva}</span>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="container max-w-4xl">
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-6 md:p-8">
              <div className="flex items-start gap-3 mb-3">
                <AlertTriangle className="h-6 w-6 text-primary flex-shrink-0" />
                <div>
                  <h2 className="font-display text-xl md:text-2xl font-bold text-primary">
                    Cláusula essencial: manutenção preventiva obrigatória
                  </h2>
                  <p className="text-sm text-foreground/80 mt-1">
                    Por integridade técnica e em linha com a NBR 15575 e a NBR 5410, garantias estendidas só
                    permanecem válidas com <strong>contrato de manutenção preventiva ativo</strong> no escopo
                    correspondente. Sem o contrato:
                  </p>
                </div>
              </div>
              <ul className="grid sm:grid-cols-2 gap-2 text-sm text-foreground/85 mt-3">
                <li className="flex items-start gap-2"><Check className="h-4 w-4 text-secondary mt-0.5" /> Garantia estendida cai para o tier padrão (1 a 5 anos)</li>
                <li className="flex items-start gap-2"><Check className="h-4 w-4 text-secondary mt-0.5" /> Garantia legal CDC (90 dias) <strong>permanece</strong></li>
                <li className="flex items-start gap-2"><Check className="h-4 w-4 text-secondary mt-0.5" /> Termo escrito entregue ao cliente/síndico</li>
                <li className="flex items-start gap-2"><Check className="h-4 w-4 text-secondary mt-0.5" /> Possibilidade de reativar mediante nova vistoria</li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <Link to="/facilities/garantia-15-anos" className="inline-flex items-center gap-1 underline text-primary"><FileText className="h-3.5 w-3.5" /> Detalhes 15 anos</Link>
                <Link to="/facilities/garantia-30-anos" className="inline-flex items-center gap-1 underline text-primary"><FileText className="h-3.5 w-3.5" /> Detalhes 30 anos</Link>
                <Link to="/facilities/checklist-pmoc" className="inline-flex items-center gap-1 underline text-primary"><FileText className="h-3.5 w-3.5" /> Checklist PMOC</Link>
                <Link to="/cases-b2b" className="inline-flex items-center gap-1 underline text-primary"><FileText className="h-3.5 w-3.5" /> Cases B2B reais</Link>
              </div>
            </div>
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