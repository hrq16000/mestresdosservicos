import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Helmet } from "react-helmet-async";

const faqs = [
  {
    q: "Por que os serviços começam em R$ 99,99?",
    a: "Esse é o valor mínimo para visitas técnicas e pequenos reparos de até 30 minutos (mão de obra). Inclui deslocamento dentro de Curitiba e região, diagnóstico e execução do serviço quando possível no tempo. Peças, materiais e serviços adicionais são orçados separadamente, sempre com aprovação prévia conforme o CDC.",
  },
  {
    q: "O que está incluso nos 30 minutos?",
    a: "Atendimento técnico para tarefas rápidas como troca de tomada/interruptor, conserto de torneira, fixação de prateleira, montagem simples ou diagnóstico. Se o serviço exigir mais tempo, apresentamos um orçamento pré-aprovado antes de continuar.",
  },
  {
    q: "Em quanto tempo vocês atendem?",
    a: "Para Curitiba e região metropolitana (SJP, Pinhais, Colombo, Araucária e Campo Largo), o atendimento normalmente é agendado para o mesmo dia ou no dia seguinte, conforme a disponibilidade do profissional especializado.",
  },
  {
    q: "Como funciona o orçamento?",
    a: "O orçamento é gratuito e sem compromisso pelo WhatsApp. Para serviços que precisam de visita, cobramos a taxa de R$ 99,99 (até 30 min) que pode ser abatida do serviço final caso a execução seja aprovada no mesmo atendimento.",
  },
  {
    q: "Os serviços têm garantia?",
    a: "Sim. Todos os serviços executados possuem garantia de mão de obra conforme o tipo de serviço, em conformidade com o Código de Defesa do Consumidor.",
  },
];

const HomeFAQ = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="faq" className="py-12 md:py-20 bg-muted/30 scroll-mt-20">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <div className="container max-w-3xl">
        <div className="text-center mb-8">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold mb-3">
            Dúvidas Frequentes
          </span>
          <h2 className="font-display text-2xl md:text-4xl font-bold text-foreground mb-2">
            Perguntas Comuns sobre Preços e Atendimento
          </h2>
          <p className="text-muted-foreground text-sm md:text-base">
            Tudo o que você precisa saber sobre os R$ 99,99 e o atendimento de até 30 minutos.
          </p>
        </div>
        <Accordion type="single" collapsible className="bg-card rounded-2xl border border-border/50 px-4 md:px-6">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-border/40">
              <AccordionTrigger className="text-left font-display font-semibold text-base md:text-lg">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm md:text-base leading-relaxed">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default HomeFAQ;