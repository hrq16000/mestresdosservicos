import { Shield, Clock, BadgeCheck, Users, Wrench, ThumbsUp, Star, ArrowRight } from "lucide-react";

const WhyChooseUs = () => {
  const features = [
    {
      icon: BadgeCheck,
      title: "Profissionais Especializados",
      description: "Equipe qualificada e avaliada para cada tipo de serviço",
    },
    {
      icon: Clock,
      title: "Atendimento Rápido",
      description: "Agilidade no agendamento e execução dos serviços",
    },
    {
      icon: Shield,
      title: "Garantia no Serviço",
      description: "Todos os trabalhos com garantia de qualidade",
    },
    {
      icon: ThumbsUp,
      title: "Preço Justo",
      description: "Valores competitivos a partir de R$ 99,99",
    },
    {
      icon: Wrench,
      title: "Equipamentos Profissionais",
      description: "Ferramentas adequadas e boas práticas de segurança",
    },
    {
      icon: Users,
      title: "Atendimento Humanizado",
      description: "Comunicação clara, organizada e de confiança",
    },
  ];

  return (
    <section id="por-que-escolher" className="py-8 md:py-12 bg-background scroll-mt-20">
      <div className="container max-w-4xl">
        <div className="text-center mb-5 md:mb-6">
          <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold mb-2">
            Diferenciais
          </span>
          <h2 className="font-display text-xl md:text-3xl font-bold text-foreground mb-2">
            Por Que Escolher a Mestre dos Serviços?
          </h2>
        </div>

        {/* Lista compacta em coluna */}
        <ul className="flex flex-col divide-y divide-border/40 bg-card border border-border/50 rounded-2xl overflow-hidden">
          {features.map((feature, index) => (
            <li
              key={index}
              className="flex items-center gap-3 px-4 py-3 hover:bg-muted/40 transition-colors"
            >
              <div className="shrink-0 w-9 h-9 bg-secondary/10 rounded-lg flex items-center justify-center">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display font-semibold text-sm md:text-base text-foreground leading-tight">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-xs md:text-sm leading-snug">
                  {feature.description}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* Rating compacto */}
        <div className="flex items-center justify-center gap-2 mt-4 text-xs md:text-sm text-muted-foreground">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-secondary text-secondary" />
            ))}
          </div>
          <span><strong className="text-foreground">4.9</strong> · 500+ avaliações verificadas</span>
        </div>

        {/* CTA para avaliações */}
        <div className="mt-3 flex justify-center">
          <a
            href="#avaliacoes"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 bg-primary/5 hover:bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 transition-colors"
          >
            Ver mais avaliações <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
