import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Helmet } from "@/lib/helmet-compat";

const faqs = [
  {
    q: "Quanto custa o serviço a partir de R$ 99,99?",
    a: "R$ 99,99 cobre a visita + até 20 minutos de mão de obra em Curitiba e Região Metropolitana. Peças e tempo extra são orçados antes, com aprovação por escrito (CDC). Em outras cidades do Brasil, atendemos via parceiros locais — valores podem variar conforme a região.",
  },
  {
    q: "O que cabe nos 20 minutos?",
    a: "Fixação, montagem simples ou diagnóstico rápido. Elétrica rápida: R$ 149,99 por ponto; demais mínimo R$ 300. Se passar dos 20 min, paramos e enviamos orçamento antes de continuar.",
  },
  {
    q: "Atendem meu bairro?",
    a: "Atendimento presencial em todos os bairros de Curitiba (Batel, Portão, Água Verde, Santa Felicidade, Boqueirão, CIC, Cajuru…), São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo — normalmente no mesmo dia. Demais cidades do Brasil: rede de parceiros e suporte remoto (TI, eletrônicos), com preços ajustados à região.",
  },
  {
    q: "Tem garantia? E posso desistir?",
    a: "Sim — garantia de mão de obra em todo serviço executado, conforme o CDC. A taxa de diagnóstico só é cobrada quando aplicável e está descrita nos Termos de Orçamento Pré-Aprovado, sempre informada antes do atendimento.",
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
            Tudo o que você precisa saber sobre os R$ 99,99 e o atendimento de até 20 minutos.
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