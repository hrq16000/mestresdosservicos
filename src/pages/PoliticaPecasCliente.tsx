import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { PackageCheck, ShieldCheck, Clock, AlertTriangle, Scale, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const CANONICAL = "https://www.mestredosservicos.com.br/politica-pecas-do-cliente";
const WA = "https://wa.me/5541997452053?text=" + encodeURIComponent("Olá! Li a política de peças do cliente e quero um orçamento.");

const blocos = [
  {
    icon: PackageCheck,
    t: "Compatibilidade",
    d: "Conferimos a lista completa antes de montar: placa-mãe, processador, memória, armazenamento, placa de vídeo, dimensionamento da fonte e espaço do gabinete para a refrigeração. Se algo for incompatível, paramos a montagem e avisamos — nunca substituímos uma peça por conta própria.",
  },
  {
    icon: Scale,
    t: "Procedência",
    d: "Aceitamos peças novas ou usadas, de qualquer loja ou marketplace. Não exigimos nota fiscal, mas registramos em foto o estado de cada item no recebimento. Peças com indício de violação, lacre rompido ou reparo anterior são anotadas na Ordem de Serviço antes da montagem.",
  },
  {
    icon: AlertTriangle,
    t: "Integridade",
    d: "Componentes com dano visível (pinos tortos, trilhas queimadas, capacitores estufados, conectores quebrados) são fotografados e comunicados antes de qualquer instalação. Só prosseguimos com sua autorização expressa por escrito no WhatsApp.",
  },
  {
    icon: Clock,
    t: "Prazos de troca",
    d: "O prazo de troca de peça fornecida por você é o do fornecedor onde comprou (CDC: 7 dias para arrependimento em compra online, 90 dias para vício em produto durável, salvo garantia contratual maior). Emitimos laudo técnico descrevendo o defeito para você acionar a loja.",
  },
];

const faqs = [
  {
    q: "Qual a diferença entre garantia da peça e garantia da mão de obra?",
    a: "Peça fornecida por você: a garantia da peça é do fornecedor onde comprou. Nossa responsabilidade cobre exclusivamente a montagem e a configuração que executamos. Peça adquirida através da Mestre dos Serviços: garantia da peça e da mão de obra ficam conosco.",
  },
  {
    q: "Vocês aceitam peças usadas ou compradas em marketplace?",
    a: "Sim. Aceitamos peças novas ou usadas de qualquer procedência. Registramos em foto o estado de cada item no recebimento e informamos qualquer dano visível antes de montar.",
  },
  {
    q: "Se a peça que eu forneci queimar depois da montagem, quem responde?",
    a: "A garantia é do fornecedor da peça. Emitimos laudo técnico gratuito descrevendo o defeito para apoiar sua troca. Nossa garantia responde apenas se o defeito decorrer comprovadamente de erro de montagem ou de configuração feita por nós.",
  },
  {
    q: "O que não está coberto pela garantia de montagem?",
    a: "Overclock de qualquer componente, uso inadequado, violação de lacre, abertura por terceiros, danos por rede elétrica, líquidos ou transporte feito pelo cliente, e desempenho em jogos ou benchmarks.",
  },
  {
    q: "Como é calculado o valor do meu equipamento em caso de sinistro?",
    a: "O valor declarado por você serve de referência. Em caso de sinistro, seguro ou venda no estado, a indenização é apurada por avaliação técnica de mercado do bem usado, considerando idade, desgaste e estado — podendo ser inferior a 1/3 do valor declarado.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
        { "@type": "ListItem", position: 2, name: "Montagem de PC", item: "https://www.mestredosservicos.com.br/servicos/montagem-de-pc" },
        { "@type": "ListItem", position: 3, name: "Política de peças do cliente", item: CANONICAL },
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

const PoliticaPecasCliente = () => (
  <>
    <Helmet>
      <title>Política de peças do cliente | Mestre dos Serviços</title>
      <meta
        name="description"
        content="Regras para peças fornecidas pelo cliente: compatibilidade, procedência, integridade, prazos de troca e diferença entre garantia da peça e da mão de obra."
      />
      <link rel="canonical" href={CANONICAL} />
      <meta property="og:title" content="Política de peças do cliente | Mestre dos Serviços" />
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
              Política de peças fornecidas pelo cliente
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Compatibilidade, procedência, integridade, prazos de troca e o que cobre cada garantia — regras válidas
              para montagem de desktops, PC Gamer e reparos de eletrônicos.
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
            <div className="flex items-center justify-center gap-2 mb-6">
              <ShieldCheck className="h-6 w-6 text-secondary" />
              <h2 className="font-display text-2xl md:text-3xl font-bold text-center">Peça x mão de obra</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="rounded-xl border bg-card p-5">
                <h3 className="font-semibold mb-2">Garantia de montagem</h3>
                <p className="text-sm text-muted-foreground">Encaixe, fixação, cabeamento interno, pasta térmica e instalação da refrigeração executados por nós.</p>
              </div>
              <div className="rounded-xl border bg-card p-5">
                <h3 className="font-semibold mb-2">Garantia de configuração</h3>
                <p className="text-sm text-muted-foreground">BIOS/UEFI, sistema e drivers oficiais. Reconfiguramos sem custo se algo que ajustamos deixar de funcionar.</p>
              </div>
              <div className="rounded-xl border bg-card p-5">
                <h3 className="font-semibold mb-2">Garantia da peça</h3>
                <p className="text-sm text-muted-foreground">Peça sua: garantia do fornecedor. Peça adquirida conosco: garantia de peça e de mão de obra nossa.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <div className="flex items-center gap-2 mb-4">
              <Scale className="h-6 w-6 text-secondary" />
              <h2 className="font-display text-2xl md:text-3xl font-bold">Valor do equipamento e depreciação</h2>
            </div>
            <div className="rounded-xl border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-5 text-sm text-amber-900 dark:text-amber-100 space-y-3">
              <p>
                Para eletrônicos, informática, som, placas e componentes eletrônicos, o valor declarado pelo cliente é
                apenas uma <strong>referência de mensuração</strong> — não é valor de indenização garantido.
              </p>
              <p>
                Em caso de <strong>eventual sinistro, dano ou venda do equipamento no estado</strong>, o valor pago pela
                seguradora ou apurado em avaliação técnica <strong>poderá ser inferior a 1/3 do valor declarado</strong>,
                considerando idade do bem, desgaste, disponibilidade de peças e cotação de mercado de usados.
              </p>
              <p>
                Essa mesma declaração está disponível dentro do formulário de Ordem de Serviço e do quiz de orçamento,
                com aceite registrado junto aos{" "}
                <Link to="/termos-orcamento-pre-aprovado" className="underline">Termos, Condições, Valores e Prazos</Link>.
              </p>
            </div>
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
            <div className="text-center mt-8">
              <Button asChild variant="whatsapp" size="lg">
                <a href={WA} target="_blank" rel="noopener">
                  <MessageCircle className="h-4 w-4 mr-2" /> Enviar lista de peças pelo WhatsApp
                </a>
              </Button>
              <p className="text-xs text-muted-foreground mt-3">
                Veja também:{" "}
                <Link to="/servicos/montagem-de-pc" className="underline">montagem de PC e PC Gamer</Link>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  </>
);

export default PoliticaPecasCliente;
