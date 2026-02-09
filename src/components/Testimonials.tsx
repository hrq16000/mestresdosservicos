import { Star, Quote } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  location: string;
  service: string;
  rating: number;
  text: string;
  date: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Maria Silva",
    location: "Curitiba - Batel",
    service: "Montagem de Móveis",
    rating: 5,
    text: "Excelente profissional! Montou meu guarda-roupa em poucas horas e com muito cuidado. Recomendo demais!",
    date: "há 2 dias"
  },
  {
    id: 2,
    name: "Carlos Santos",
    location: "São José dos Pinhais",
    service: "Assistência Técnica",
    rating: 5,
    text: "Consertaram minha geladeira que outras empresas disseram que não tinha conserto. Trabalho impecável!",
    date: "há 1 semana"
  },
  {
    id: 3,
    name: "Ana Oliveira",
    location: "Pinhais",
    service: "Eletricista",
    rating: 5,
    text: "Serviço rápido e limpo. O eletricista explicou tudo que estava fazendo. Muito profissional.",
    date: "há 3 dias"
  },
  {
    id: 4,
    name: "Roberto Lima",
    location: "Colombo",
    service: "Encanador",
    rating: 5,
    text: "Resolveram um vazamento que já estava me causando problemas há meses. Preço justo e garantia.",
    date: "há 5 dias"
  },
  {
    id: 5,
    name: "Fernanda Costa",
    location: "Curitiba - Portão",
    service: "Reparo MacBook",
    rating: 5,
    text: "Meu MacBook não ligava e eles recuperaram. Diagnóstico preciso e reparo profissional. Top!",
    date: "há 1 semana"
  },
  {
    id: 6,
    name: "João Pedro",
    location: "Araucária",
    service: "CFTV",
    rating: 5,
    text: "Instalaram câmeras em toda minha casa. Sistema funciona perfeitamente. Equipe muito competente!",
    date: "há 4 dias"
  }
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-muted/20">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            O Que Nossos Clientes Dizem
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Mais de 500 clientes satisfeitos em Curitiba e região metropolitana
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
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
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
      </div>
    </section>
  );
};

export default Testimonials;
