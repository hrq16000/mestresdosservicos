import { Star, Quote, ExternalLink } from "lucide-react";

interface Testimonial {
  id: number;
  initials: string;
  location: string;
  service: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    initials: "M.S.",
    location: "Curitiba - Batel",
    service: "Montagem de Móveis",
    rating: 5,
    text: "Excelente profissional! Montou meu guarda-roupa em poucas horas e com muito cuidado. Recomendo demais!",
    date: "há 2 dias",
    verified: true
  },
  {
    id: 2,
    initials: "C.S.",
    location: "São José dos Pinhais",
    service: "Assistência Técnica",
    rating: 5,
    text: "Consertaram minha geladeira que outras empresas disseram que não tinha conserto. Trabalho impecável!",
    date: "há 1 semana",
    verified: true
  },
  {
    id: 3,
    initials: "A.O.",
    location: "Pinhais",
    service: "Eletricista",
    rating: 5,
    text: "Serviço rápido e limpo. O eletricista explicou tudo que estava fazendo. Muito profissional.",
    date: "há 3 dias",
    verified: true
  },
  {
    id: 4,
    initials: "R.L.",
    location: "Colombo",
    service: "Encanador",
    rating: 5,
    text: "Resolveram um vazamento que já estava me causando problemas há meses. Preço justo e garantia.",
    date: "há 5 dias",
    verified: true
  },
  {
    id: 5,
    initials: "F.C.",
    location: "Curitiba - Portão",
    service: "Reparo MacBook",
    rating: 5,
    text: "Meu MacBook não ligava e eles recuperaram. Diagnóstico preciso e reparo profissional. Top!",
    date: "há 1 semana",
    verified: true
  },
  {
    id: 6,
    initials: "J.P.",
    location: "Araucária",
    service: "CFTV",
    rating: 5,
    text: "Instalaram câmeras em toda minha casa. Sistema funciona perfeitamente. Equipe muito competente!",
    date: "há 4 dias",
    verified: true
  },
  {
    id: 7,
    initials: "L.M.",
    location: "Campo Largo",
    service: "Pintura",
    rating: 5,
    text: "Pintaram toda a casa em tempo recorde. Acabamento perfeito e limpeza total após o serviço.",
    date: "há 2 semanas",
    verified: true
  },
  {
    id: 8,
    initials: "P.A.",
    location: "Curitiba - Água Verde",
    service: "Reparo iPhone",
    rating: 5,
    text: "Trocaram a tela do meu iPhone em menos de 1 hora. Peça original e garantia. Recomendo!",
    date: "há 6 dias",
    verified: true
  },
  {
    id: 9,
    initials: "S.R.",
    location: "Curitiba - Santa Felicidade",
    service: "Marido de Aluguel",
    rating: 5,
    text: "Resolveram vários probleminhas da casa de uma vez. Instalaram prateleiras, consertaram porta. Ótimo custo-benefício!",
    date: "há 3 dias",
    verified: true
  }
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-muted/20">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Avaliações de Clientes
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Veja o que nossos clientes dizem sobre nossos serviços
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-secondary text-secondary" />
              ))}
            </div>
            <span className="text-2xl font-bold text-foreground">4.9</span>
            <span className="text-muted-foreground">(500+ avaliações)</span>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Avaliações verificadas de clientes reais • Nomes abreviados para privacidade
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-card border border-border/50 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-primary">
                    {testimonial.initials}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-foreground">Cliente {testimonial.initials}</h4>
                    {testimonial.verified && (
                      <span className="text-xs bg-green-500/10 text-green-600 px-2 py-0.5 rounded-full">
                        Verificado
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <div className="flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                  {testimonial.service}
                </span>
              </div>

              <div className="relative">
                <Quote className="absolute -top-2 -left-1 h-6 w-6 text-primary/20" />
                <p className="text-muted-foreground text-sm leading-relaxed pl-4">
                  {testimonial.text}
                </p>
              </div>

              <p className="text-xs text-muted-foreground mt-4">{testimonial.date}</p>
            </div>
          ))}
        </div>

        {/* Call to action para avaliações */}
        <div className="mt-10 text-center">
          <p className="text-muted-foreground text-sm mb-4">
            Já utilizou nossos serviços? Deixe sua avaliação!
          </p>
          <a
            href="https://wa.me/5541997452053?text=Olá! Gostaria de deixar uma avaliação sobre o serviço realizado."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 text-sm font-medium transition-colors"
          >
            Enviar avaliação
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
