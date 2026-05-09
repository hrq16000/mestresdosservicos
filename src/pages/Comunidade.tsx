import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { MessageCircle, Users, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const COMMUNITY_URL = "https://chat.whatsapp.com/Kfhxluk8mb7BRGNIuMoLdt";

const Comunidade = () => {
  return (
    <main className="min-h-screen bg-background">
      <Helmet>
        <title>Faça Parte da Nossa Comunidade | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Entre na comunidade do Mestre dos Serviços no WhatsApp. Clientes, prestadores parceiros em todo o Brasil, dicas, ofertas e atendimento rápido."
        />
        <link rel="canonical" href="https://mestredosservicos.com.br/comunidade" />
      </Helmet>

      <section className="container py-12 md:py-20 max-w-3xl">
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-2 bg-secondary/20 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <Users className="h-4 w-4" /> Comunidade
          </span>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Faça parte da nossa comunidade
          </h1>
          <p className="text-muted-foreground text-base md:text-lg">
            Clientes e prestadores parceiros em <strong>todo o Brasil</strong>. Receba dicas,
            promoções e atendimento direto pelo WhatsApp — em Curitiba, Região Metropolitana
            e demais cidades via nossa rede de parceiros.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 mb-8">
          {[
            { icon: Sparkles, title: "Ofertas exclusivas", desc: "Promoções e descontos para membros." },
            { icon: MapPin, title: "Cobertura nacional", desc: "Curitiba/RM + parceiros pelo Brasil." },
            { icon: ShieldCheck, title: "Atendimento confiável", desc: "Profissionais avaliados e Termos claros." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-xl border border-border/60 bg-card p-4">
              <Icon className="h-5 w-5 text-primary mb-2" />
              <h3 className="font-semibold text-sm mb-1">{title}</h3>
              <p className="text-xs text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-3">
          <Button asChild variant="whatsapp" size="lg" className="gap-2 cta-shine">
            <a href={COMMUNITY_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-5 w-5" /> Entrar na comunidade no WhatsApp
            </a>
          </Button>
          <p className="text-[11px] text-muted-foreground text-center max-w-md">
            Ao entrar você aceita os{" "}
            <Link to="/termos-orcamento-pre-aprovado" className="underline">
              Termos e Condições
            </Link>
            . Valores em cidades fora de Curitiba e RM podem variar conforme o parceiro local.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Comunidade;