import { Shield, Clock, BadgeCheck, Users, Wrench, ThumbsUp, Star } from "lucide-react";

const miniReviews = [
  { name: "M.S. — Batel", text: "Atendimento rápido, montou o guarda-roupa em poucas horas." },
  { name: "C.S. — São José dos Pinhais", text: "Consertaram a geladeira no mesmo dia. Recomendo!" },
  { name: "A.O. — Pinhais", text: "Eletricista profissional e cuidadoso. Preço justo." },
];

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
    <section id="por-que-escolher" className="py-10 md:py-14 bg-background scroll-mt-20">
      <div className="container">
        <div className="text-center mb-6 md:mb-8">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Diferenciais
          </span>
          <h2 className="font-display text-2xl md:text-4xl font-bold text-foreground mb-3">
            Por Que Escolher a Mestre dos Serviços?
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">
            Compromisso com excelência, tecnologia, segurança e profissionalismo.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group text-center p-4 md:p-5 rounded-2xl bg-card border border-border/50 hover:border-secondary/50 hover:shadow-card transition-all duration-300"
            >
              <div className="w-12 h-12 mx-auto mb-3 bg-secondary/10 rounded-2xl flex items-center justify-center group-hover:bg-secondary group-hover:scale-110 transition-all duration-300">
                <feature.icon className="h-6 w-6 text-primary group-hover:text-secondary-foreground transition-colors" />
              </div>
              <h3 className="font-display font-bold text-base md:text-lg text-foreground mb-1">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Faixa de depoimentos curtos */}
        <div className="mt-8 md:mt-10">
          <div className="flex items-center justify-center gap-2 mb-4 text-sm text-muted-foreground">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
              ))}
            </div>
            <span><strong className="text-foreground">4.9</strong> · 500+ avaliações verificadas</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
            {miniReviews.map((r, i) => (
              <blockquote
                key={i}
                className="bg-muted/40 border border-border/40 rounded-xl p-4 text-sm text-muted-foreground leading-relaxed"
              >
                <div className="flex mb-2">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-3.5 w-3.5 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="mb-2">"{r.text}"</p>
                <footer className="text-xs font-semibold text-foreground">{r.name}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
