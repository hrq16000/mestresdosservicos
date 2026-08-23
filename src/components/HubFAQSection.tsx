import { Helmet } from "@/lib/helmet-compat";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { HubFaq } from "@/data/hubFaqs";

interface HubFAQSectionProps {
  faqs: HubFaq[];
  title?: string;
  subtitle?: string;
  /** Ancora usada por sumários e links internos. */
  id?: string;
}

/** Seção de FAQ reutilizável com JSON-LD FAQPage correspondente 1:1 ao visível. */
const HubFAQSection = ({ faqs, title = "Perguntas frequentes", subtitle, id = "faq" }: HubFAQSectionProps) => {
  if (faqs.length === 0) return null;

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
    <section id={id} className="py-12 md:py-16 bg-muted/30 scroll-mt-20" aria-labelledby={`${id}-heading`}>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <div className="container max-w-3xl">
        <h2 id={`${id}-heading`} className="font-display text-2xl md:text-3xl font-bold text-center mb-2">
          {title}
        </h2>
        {subtitle && <p className="text-center text-sm text-muted-foreground mb-8">{subtitle}</p>}
        <Accordion type="single" collapsible className="bg-card rounded-2xl border border-border/50 px-4 md:px-6">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`} className="border-border/40">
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

export default HubFAQSection;
