import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { FileText, Image as ImageIcon, Megaphone, Scale, ShieldCheck, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const CANONICAL = "https://www.mestredosservicos.com.br/termos-de-uso";
const WA =
  "https://wa.me/5541997452053?text=" +
  encodeURIComponent("Olá! Tenho uma dúvida sobre os Termos de Uso do site.");

const blocos = [
  {
    icon: FileText,
    t: "Objeto e aceite",
    d: "Estes Termos regem o uso do site mestredosservicos.com.br, incluindo consulta de conteúdo, envio de solicitações de orçamento e acompanhamento de Ordem de Serviço. Ao navegar ou enviar uma solicitação, você declara ter lido e aceito estas condições.",
  },
  {
    icon: Scale,
    t: "Conteúdo informativo e orçamento",
    d: "Textos, tabelas de preço e prazos publicados são estimativas informativas para orientar o consumidor. O valor final só é firmado após triagem com fotos/vídeos e confirmação por escrito no WhatsApp, conforme os Termos, Condições e Valores.",
  },
  {
    icon: ImageIcon,
    t: "Propriedade intelectual e imagens",
    d: "Marca, textos, layout e fotografias são de titularidade do Mestre dos Serviços ou usados sob licença. As fotos exibidas nas páginas locais são registros reais de atendimento (sem geração por inteligência artificial) e trazem crédito e licença visíveis. É vedada a reprodução comercial sem autorização escrita.",
  },
  {
    icon: Megaphone,
    t: "Publicidade e conteúdo patrocinado",
    d: "O site pode exibir espaços publicitários e conteúdo patrocinado. Todo bloco desse tipo é identificado com o rótulo “Publicidade” ou “Conteúdo patrocinado” e não interfere na avaliação técnica, no diagnóstico nem no valor cobrado pelo serviço.",
  },
  {
    icon: ShieldCheck,
    t: "Uso permitido",
    d: "É proibido raspar o site em massa, burlar limites de requisição, enviar conteúdo ilícito ou de terceiros sem autorização, e usar os canais de contato para spam. Podemos suspender o atendimento em caso de abuso, fraude ou risco à segurança da equipe.",
  },
  {
    icon: Scale,
    t: "Responsabilidade e foro",
    d: "Respondemos pelos serviços efetivamente contratados e executados, nos limites do Código de Defesa do Consumidor. Não respondemos por indisponibilidade momentânea do site, por conteúdo de sites de terceiros linkados nem por danos decorrentes de intervenção prévia de terceiros no equipamento. Foro: Comarca de Curitiba/PR.",
  },
];

const faqs = [
  {
    q: "Os preços do site são fixos?",
    a: "Não. São referências a partir de valores mínimos. O preço fechado depende da triagem com fotos e vídeos e é confirmado por escrito antes da execução.",
  },
  {
    q: "As fotos do site são reais ou geradas por IA?",
    a: "São fotos reais de atendimentos e de acervo licenciado. Não utilizamos imagens geradas por inteligência artificial nas páginas de cidade, bairro e serviço, e cada foto exibe crédito e licença.",
  },
  {
    q: "O site exibe anúncios?",
    a: "Pode exibir espaços publicitários e conteúdo patrocinado, sempre com rótulo visível de “Publicidade”. Anúncios não influenciam diagnóstico técnico nem valores de serviço.",
  },
  {
    q: "Como faço uma reclamação ou exerço meus direitos?",
    a: "Fale pelo WhatsApp (41) 99745-2053 informando o número da Ordem de Serviço. Pedidos relacionados a dados pessoais seguem o prazo e o procedimento da Política de Privacidade.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
        { "@type": "ListItem", position: 2, name: "Termos de Uso", item: CANONICAL },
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

const TermosDeUso = () => (
  <>
    <Helmet>
      <title>Termos de Uso | Mestre dos Serviços</title>
      <meta
        name="description"
        content="Termos de Uso do site Mestre dos Serviços: aceite, orçamento, propriedade intelectual e licença das fotos, publicidade identificada, limites de responsabilidade e foro."
      />
      <link rel="canonical" href={CANONICAL} />
      <meta property="og:title" content="Termos de Uso | Mestre dos Serviços" />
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
              Termos de Uso
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Regras de uso do site, licenciamento das fotos publicadas, identificação de publicidade e limites de
              responsabilidade no atendimento em Curitiba e Região Metropolitana.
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
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">Créditos e licenças de imagem</h2>
            <p className="text-sm text-muted-foreground">
              Todas as fotografias exibidas nas páginas de serviço, cidade e bairro pertencem ao acervo próprio de
              atendimentos do Mestre dos Serviços, sob uso proprietário autorizado, ou são licenciadas livres de
              royalties. O crédito é exibido junto à imagem e replicado no marcador estruturado
              <span className="font-mono"> ImageObject</span>. Nenhuma imagem do portal é gerada por inteligência
              artificial. Solicitações de uso, correção de crédito ou remoção podem ser feitas pelo WhatsApp.
            </p>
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
                  <MessageCircle className="h-4 w-4 mr-2" /> Falar sobre os Termos de Uso
                </a>
              </Button>
              <p className="text-xs text-muted-foreground mt-3">
                Veja também:{" "}
                <Link to="/politica-de-privacidade" className="underline">Política de Privacidade e LGPD</Link>
                {" · "}
                <Link to="/termos-orcamento-pre-aprovado" className="underline">Termos, Condições e Valores</Link>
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

export default TermosDeUso;
