import { Shield, Clock, BadgeCheck, Users, Wrench, ThumbsUp } from "lucide-react";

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
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Diferenciais
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Por Que Escolher a Mestre dos Serviços?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Compromisso com excelência, tecnologia, segurança e profissionalismo.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group text-center p-6 rounded-2xl bg-card border border-border/50 hover:border-secondary/50 hover:shadow-card transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-2xl flex items-center justify-center group-hover:bg-secondary group-hover:scale-110 transition-all duration-300">
                <feature.icon className="h-8 w-8 text-primary group-hover:text-secondary-foreground transition-colors" />
              </div>
              <h3 className="font-display font-bold text-lg text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
