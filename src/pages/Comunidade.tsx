import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import {
  MessageCircle,
  Users,
  MapPin,
  ShieldCheck,
  Sparkles,
  Handshake,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { trackCommunity } from "@/lib/track";

const COMMUNITY_URL = "https://chat.whatsapp.com/Kfhxluk8mb7BRGNIuMoLdt";

const FAQ = [
  {
    q: "Como funcionam os prestadores parceiros pelo Brasil?",
    a: "Em Curitiba e Região Metropolitana o atendimento é direto pela nossa equipe. Em outras cidades acionamos um prestador parceiro avaliado da nossa rede, que te atende com o mesmo padrão de qualidade.",
  },
  {
    q: "Os valores são iguais em todas as cidades?",
    a: "Não. Em Curitiba e RM os preços partem de R$ 99,99 (até 30 minutos). Fora dessa região, os valores variam conforme o parceiro local, custo de deslocamento e complexidade do serviço — você sempre recebe o orçamento antes de aprovar.",
  },
  {
    q: "Qual o prazo de atendimento?",
    a: "Em Curitiba/RM atendemos no mesmo dia para urgências (sujeito à agenda). Em outras cidades, o prazo depende da disponibilidade do parceiro local — normalmente entre 24h e 72h.",
  },
  {
    q: "Como é garantida a qualidade do parceiro?",
    a: "Cada parceiro passa por validação de cadastro e é avaliado pelos clientes. Se o serviço não for entregue conforme combinado, abrimos uma mediação direta no grupo de suporte.",
  },
  {
    q: "Como entro na comunidade?",
    a: "Basta clicar no botão acima — você será direcionado ao grupo do WhatsApp. Não compartilhamos seu número fora do grupo.",
  },
  {
    q: "Quero ser prestador parceiro. Como funciona?",
    a: "Faça o cadastro rápido em /cadastro-prestador (3 etapas). Após enviar, o link da comunidade é liberado. Importante: sair da comunidade encerra automaticamente a parceria.",
  },
];

const Comunidade = () => {
  const handleJoin = (surface: string) =>
    trackCommunity({ surface, label: "join_whatsapp_group" });

  return (
    <main id="main-content" className="min-h-screen bg-background">
      <Helmet>
        <title>Faça Parte da Nossa Comunidade | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Entre na comunidade do Mestre dos Serviços no WhatsApp. Clientes, prestadores parceiros em todo o Brasil, dicas, ofertas e atendimento rápido."
        />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/comunidade" />
      </Helmet>

      {/* Hero */}
      <section className="container py-12 md:py-16 max-w-3xl">
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-2 bg-secondary/20 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <Users className="h-4 w-4" /> Comunidade
          </span>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Faça parte da nossa comunidade
          </h1>
          <p className="text-muted-foreground text-base md:text-lg">
            Clientes e prestadores parceiros em <strong>todo o Brasil</strong>.
            Receba dicas, promoções e atendimento direto pelo WhatsApp.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 mb-8">
          {[
            { icon: Sparkles, title: "Ofertas exclusivas", desc: "Promoções e descontos para membros." },
            { icon: MapPin, title: "Cobertura nacional", desc: "Curitiba/RM + parceiros pelo Brasil." },
            { icon: ShieldCheck, title: "Atendimento confiável", desc: "Profissionais avaliados, Termos claros." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-xl border border-border/60 bg-card p-4">
              <Icon className="h-5 w-5 text-primary mb-2" />
              <h3 className="font-semibold text-sm mb-1">{title}</h3>
              <p className="text-xs text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        {/* Resumo de termos antes de entrar no grupo */}
        <div className="rounded-2xl border border-border/60 bg-muted/40 p-4 md:p-5 mb-6">
          <div className="flex items-start gap-3 mb-3">
            <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display font-bold text-foreground text-base">
                Termos e regras de uso do grupo
              </h2>
              <p className="text-xs text-muted-foreground">
                Ao entrar no grupo você concorda com as regras abaixo.
              </p>
            </div>
          </div>
          <ul className="text-sm text-muted-foreground space-y-1.5 list-disc pl-5">
            <li>
              <strong className="text-foreground">Atendimento:</strong> dúvidas e
              orçamentos rápidos. Solicitações urgentes pelo nosso WhatsApp oficial.
            </li>
            <li>
              <strong className="text-foreground">Responsabilidade:</strong> serviços
              fora de Curitiba/RM são executados por parceiros locais — valores e prazos
              variam conforme a região e a disponibilidade do prestador.
            </li>
            <li>
              <strong className="text-foreground">Privacidade:</strong> não
              compartilhamos seu número fora do grupo.
            </li>
            <li>
              <strong className="text-foreground">Conduta:</strong> proibido spam,
              ofensas ou divulgação de serviços de terceiros sem autorização.
            </li>
          </ul>
          <p className="text-xs text-muted-foreground mt-3">
            Leia os{" "}
            <Link to="/termos-orcamento-pre-aprovado" className="underline text-primary">
              Termos e Condições completos
            </Link>
            .
          </p>
        </div>

        <div className="flex flex-col items-center gap-3">
          <Button asChild variant="whatsapp" size="lg" className="gap-2 cta-shine">
            <a
              href={COMMUNITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleJoin("comunidade_hero")}
            >
              <MessageCircle className="h-5 w-5" /> Entrar na comunidade no WhatsApp
            </a>
          </Button>
          <p className="text-[11px] text-muted-foreground text-center max-w-md">
            Ao entrar você confirma a leitura das regras acima e dos{" "}
            <Link to="/termos-orcamento-pre-aprovado" className="underline">
              Termos
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Quero ser parceiro — agora aponta para /cadastro-prestador */}
      <section className="bg-muted/30 border-y border-border/50 py-12">
        <div className="container max-w-3xl">
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-semibold mb-3">
              <Handshake className="h-4 w-4" /> Para profissionais
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
              Quero ser parceiro
            </h2>
            <p className="text-muted-foreground text-sm md:text-base">
              Cadastre-se para análise de cobertura na sua cidade. Sem mensalidade —
              comissão por serviço executado.
            </p>
          </div>

          <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3 mb-5 flex items-start gap-2 text-sm text-amber-900">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
            <p>
              <strong>Atenção:</strong> sair da comunidade no WhatsApp encerra
              automaticamente a parceria.
            </p>
          </div>

          <div className="text-center space-y-3">
            <Button asChild size="lg" className="gap-2">
              <Link to="/cadastro-prestador">
                <Handshake className="h-5 w-5" /> Quero ser parceiro — fazer cadastro
              </Link>
            </Button>
            <p className="text-[11px] text-muted-foreground max-w-md mx-auto">
              Quiz rápido em 3 etapas. Após enviar, o link da comunidade é liberado.
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Já é parceiro?{" "}
              <Link to="/meu-cadastro-prestador" className="underline text-primary">
                Ver status e atualizar meus dados
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container py-12 max-w-3xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2 text-center">
          Perguntas frequentes
        </h2>
        <p className="text-muted-foreground text-sm text-center mb-6">
          Tudo sobre comunidade, parceiros e cobertura nacional.
        </p>
        <Accordion type="single" collapsible className="bg-card border border-border rounded-2xl px-2">
          {FAQ.map((item, i) => (
            <AccordionItem key={i} value={`q-${i}`}>
              <AccordionTrigger className="text-left text-sm md:text-base px-3">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground px-3">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-8">
          <Button asChild variant="whatsapp" size="lg" className="gap-2">
            <a
              href={COMMUNITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleJoin("comunidade_faq")}
            >
              <MessageCircle className="h-5 w-5" /> Entrar na comunidade
            </a>
          </Button>
        </div>
      </section>
    </main>
  );
};

export default Comunidade;