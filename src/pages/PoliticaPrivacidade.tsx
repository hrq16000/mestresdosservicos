import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Shield, Database, Clock, UserCheck, Lock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const CANONICAL = "https://www.mestredosservicos.com.br/politica-de-privacidade";
const WA =
  "https://wa.me/5541997452053?text=" +
  encodeURIComponent("Olá! Quero exercer um direito de titular (LGPD) sobre meus dados.");

const blocos = [
  {
    icon: Database,
    t: "Quais dados coletamos",
    d: "Nome de contato, telefone de WhatsApp, e-mail (quando informado), cidade/bairro e endereço de atendimento, descrição do defeito, fotos e vídeos do equipamento, além de dados técnicos de navegação (IP, dispositivo, rota acessada) para segurança e prevenção a fraude.",
  },
  {
    icon: Shield,
    t: "Para que usamos",
    d: "Elaborar orçamento, agendar e executar o serviço, comprovar garantia, emitir Ordem de Serviço e comunicar você pelo WhatsApp. Também usamos dados agregados e anônimos para medir desempenho do site. Não vendemos dados e não fazemos perfilamento publicitário com dados de atendimento.",
  },
  {
    icon: Lock,
    t: "Base legal e compartilhamento",
    d: "Tratamos dados com base em execução de contrato (art. 7º, V da LGPD), cumprimento de obrigação legal e consentimento para fotos/vídeos e publicação de avaliações. Compartilhamos apenas com o técnico designado ao seu chamado e com provedores de infraestrutura (hospedagem, banco de dados e mensageria) sob dever de confidencialidade.",
  },
  {
    icon: Clock,
    t: "Retenção",
    d: "Dados de atendimento e Ordens de Serviço ficam retidos por 5 anos (prazo do Código de Defesa do Consumidor). Fotos e vídeos ficam em armazenamento restrito por 12 meses após a conclusão, salvo se necessários a garantia em aberto ou disputa. Registros de aceite de termos são mantidos pelo prazo legal como prova.",
  },
];

const direitos = [
  "Confirmar a existência de tratamento e acessar seus dados",
  "Corrigir dados incompletos, inexatos ou desatualizados",
  "Solicitar anonimização, bloqueio ou eliminação de dados desnecessários",
  "Solicitar a exclusão de fotos, vídeos e demais arquivos anexados",
  "Revogar o consentimento de publicação de avaliação a qualquer momento",
  "Obter informação sobre com quem compartilhamos seus dados",
];

const faqs = [
  {
    q: "Como solicito a exclusão dos meus dados e arquivos?",
    a: "Envie a solicitação pelo WhatsApp (41) 99745-2053 informando o número da Ordem de Serviço. Confirmamos o atendimento em até 15 dias, com registro do que foi excluído e do que deve ser retido por obrigação legal.",
  },
  {
    q: "As fotos e vídeos que eu enviar podem ser publicados?",
    a: "Não. Fotos e vídeos do atendimento são usados apenas para diagnóstico, execução e comprovação de garantia. Publicamos apenas depoimentos e imagens com autorização expressa marcada por você na página de avaliação.",
  },
  {
    q: "Por que o envio de fotos e vídeos é obrigatório?",
    a: "É requisito operacional universal: sem as mídias não conseguimos triar o defeito, estimar tempo e valor nem registrar o estado do equipamento na chegada. Isso protege você e o técnico.",
  },
  {
    q: "Vocês usam cookies?",
    a: "Usamos cookies essenciais de funcionamento e cookies de medição de audiência, aceitos pelo banner de consentimento. Também podemos exibir anúncios de terceiros (incluindo Google), que usam cookies próprios — os detalhes e as formas de recusa estão na Política de Cookies e Anúncios. Você pode recusar os não essenciais sem perder acesso ao site.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
        { "@type": "ListItem", position: 2, name: "Política de Privacidade e LGPD", item: CANONICAL },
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

const PoliticaPrivacidade = () => (
  <>
    <Helmet>
      <title>Política de Privacidade e LGPD | Mestre dos Serviços</title>
      <meta
        name="description"
        content="Como coletamos, usamos, armazenamos e excluímos seus dados e arquivos: bases legais, prazos de retenção e como exercer seus direitos de titular pela LGPD."
      />
      <link rel="canonical" href={CANONICAL} />
      <meta property="og:title" content="Política de Privacidade e LGPD | Mestre dos Serviços" />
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
              Política de Privacidade e LGPD
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Coleta, uso, compartilhamento, retenção e exclusão dos seus dados e arquivos — e como exercer seus
              direitos de titular a qualquer momento.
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
            <div className="flex items-center gap-2 mb-4">
              <UserCheck className="h-6 w-6 text-secondary" />
              <h2 className="font-display text-2xl md:text-3xl font-bold">Seus direitos como titular</h2>
            </div>
            <ul className="grid md:grid-cols-2 gap-2 text-sm text-muted-foreground">
              {direitos.map((d) => (
                <li key={d} className="rounded-lg border bg-card p-3">{d}</li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-5 text-sm text-amber-900 dark:text-amber-100">
              Pedidos de exclusão são atendidos em até 15 dias. Documentos fiscais e registros de aceite de termos podem
              ser mantidos pelo prazo legal mesmo após a exclusão dos arquivos de mídia — nesse caso informamos
              exatamente o que permanece retido e por quê.
            </div>
          </div>
        </section>

        <section className="py-14 bg-background">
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
                  <MessageCircle className="h-4 w-4 mr-2" /> Solicitar exclusão ou acesso aos dados
                </a>
              </Button>
              <p className="text-xs text-muted-foreground mt-3">
                Veja também:{" "}
                <Link to="/termos-orcamento-pre-aprovado" className="underline">Termos, Condições e Valores</Link>
                {" · "}
                <Link to="/politica-pecas-do-cliente" className="underline">Política de peças do cliente</Link>
                {" · "}
                <Link to="/politica-de-cookies-e-anuncios" className="underline">Cookies e Anúncios</Link>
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

export default PoliticaPrivacidade;
