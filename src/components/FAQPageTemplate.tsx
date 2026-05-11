import { LucideIcon, MessageCircle, Phone, ChevronDown } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQPageTemplateProps {
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  faqs: FAQItem[];
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  serviceName: string;
}

const FAQPageTemplate = ({
  title,
  subtitle,
  description,
  icon: Icon,
  faqs,
  metaTitle,
  metaDescription,
  canonicalUrl,
  serviceName,
}: FAQPageTemplateProps) => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Início",
        "item": "https://mestredosservicos.com.br",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": serviceName,
        "item": `https://mestredosservicos.com.br/${serviceName.toLowerCase().replace(/\s+/g, "-")}`,
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Perguntas Frequentes",
        "item": canonicalUrl,
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero */}
          <section className="bg-hero py-16 md:py-20">
            <div className="container">
              <div className="max-w-3xl mx-auto text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center">
                  <Icon className="h-8 w-8 text-secondary" />
                </div>
                <h1 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                  {title}
                </h1>
                <p className="text-xl text-secondary font-semibold mb-3">{subtitle}</p>
                <p className="text-primary-foreground/80 text-lg">{description}</p>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-16 bg-background">
            <div className="container">
              <div className="max-w-3xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  Perguntas Frequentes
                </h2>
                <Accordion type="single" collapsible className="space-y-4">
                  {faqs.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`item-${index}`}
                      className="bg-card rounded-xl border border-border/50 px-6 shadow-sm"
                    >
                      <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline py-5">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-16 bg-secondary">
            <div className="container text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
                Ainda tem dúvidas?
              </h2>
              <p className="text-secondary-foreground/80 mb-6">
                Entre em contato conosco pelo WhatsApp ou telefone
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/5541997452053?text=Olá! Tenho uma dúvida sobre os serviços."
                  rel="noopener noreferrer"
                >
                  <Button variant="default" size="xl" className="gap-2">
                    <MessageCircle className="h-5 w-5" />
                    Chamar no WhatsApp
                  </Button>
                </a>
                <a href="https://wa.me/5541997452053?text=Olá! Tenho uma dúvida.">
                  <Button variant="outline" size="lg" className="gap-2 border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10">
                    <Phone className="h-5 w-5" />
                    Solicitar contato
                  </Button>
                </a>
              </div>
            </div>
          </section>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default FAQPageTemplate;
