import { Helmet } from "@/lib/helmet-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HubFAQSection from "@/components/HubFAQSection";
import { HUB_FAQS } from "@/data/hubFaqs";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ServicesSection from "@/components/ServicesSection";
import PriceSection from "@/components/PriceSection";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import {
  Accessibility,
  MessageCircle,
  CheckCircle2,
  AlertTriangle,
  MessageSquare,
  ShieldCheck,
  ClipboardCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const Servicos = () => {
  const acessibilidade = [
    "Instalação de barras de apoio",
    "Vasos sanitários adaptados",
    "Adaptações de banheiro",
    "Ambientes para mobilidade reduzida",
    "Execução dentro das normas NBR 9050",
  ];

  return (
    <>
      <Helmet>
        <title>Todos os Serviços | Mestre dos Serviços Curitiba</title>
        <meta
          name="description"
          content="Conheça todos os serviços oferecidos pela Mestre dos Serviços em Curitiba e região. Elétrica, hidráulica, pintura, marido de aluguel, TI e segurança."
        />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          {/* Hero */}
          <section className="bg-hero py-16">
            <div className="container text-center">
              <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                Nossos Serviços
              </h1>
              <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
                Tudo que você precisa para sua casa ou empresa em um só lugar. 
                Profissionais qualificados e atendimento de excelência.
              </p>
            </div>
          </section>

          <ServicesSection />

          {/* O que está incluso no orçamento via WhatsApp x visita técnica */}
          <section className="py-16 bg-muted/30" aria-labelledby="incluso-title">
            <div className="container max-w-5xl">
              <div className="text-center mb-10">
                <h2 id="incluso-title" className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
                  O que está incluso no atendimento
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Transparência total antes de qualquer deslocamento. Você só
                  paga a visita se realmente precisar dela — e ela some do
                  valor final quando o serviço é aprovado.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-5 mb-8">
                <article className="rounded-2xl border-2 border-emerald-500/40 bg-emerald-500/5 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center">
                      <MessageSquare className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Orçamento via WhatsApp</h3>
                      <p className="text-xs text-emerald-700 font-semibold uppercase tracking-wide">100% grátis</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-foreground">
                    {[
                      "Conversa, fotos e vídeos sem custo",
                      "Estimativa de prazo e faixa de preço",
                      "Triagem técnica com profissional qualificado",
                      "Sem obrigação de fechar — você decide depois",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="rounded-2xl border-2 border-amber-500/40 bg-amber-500/5 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center">
                      <AlertTriangle className="h-5 w-5 text-amber-600" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Visita técnica presencial</h3>
                      <p className="text-xs text-amber-700 font-semibold uppercase tracking-wide">R$ 99,99 · até 30 min</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <span>Deslocamento e tempo do técnico no local</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <span>Laudo de diagnóstico presencial</span>
                    </li>
                    <li className="flex items-start gap-2 bg-amber-500/10 -mx-2 px-2 py-1.5 rounded-md">
                      <ShieldCheck className="h-4 w-4 text-amber-700 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <span className="font-semibold text-foreground">
                        Valor 100% abatido do orçamento final se você aprovar a execução.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <span>Sem surpresas: você aprova antes de qualquer execução</span>
                    </li>
                  </ul>
                </article>
              </div>

              <div className="rounded-2xl border border-border bg-background p-6">
                <div className="flex items-center gap-3 mb-4">
                  <ClipboardCheck className="h-5 w-5 text-primary" aria-hidden="true" />
                  <h3 className="font-semibold text-foreground">Depois que você aprovar o serviço</h3>
                </div>
                <ol className="grid md:grid-cols-3 gap-4 text-sm">
                  {[
                    { n: 1, t: "Visita abatida", d: "R$ 99,99 da visita são descontados integralmente do valor final." },
                    { n: 2, t: "Execução com garantia", d: "Serviços a partir de R$ 99,99 por até 30 min. Reparos: 90 dias de garantia." },
                    { n: 3, t: "Pagamento ao final", d: "Pix, cartão ou dinheiro. Você só paga quando o serviço está concluído." },
                  ].map((s) => (
                    <li key={s.n} className="rounded-xl bg-muted/40 p-4 border border-border/60">
                      <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-sm flex items-center justify-center mb-2">
                        {s.n}
                      </div>
                      <p className="font-semibold text-foreground mb-1">{s.t}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">{s.d}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* Acessibilidade */}
          <section className="py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-4 mb-8 justify-center">
                  <div className="w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center">
                    <Accessibility className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                      Acessibilidade (NBR 9050)
                    </h2>
                    <p className="text-muted-foreground">Adaptações para pessoas com mobilidade reduzida</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {acessibilidade.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 bg-muted/50 rounded-xl p-4 border border-border/50"
                    >
                      <div className="w-2 h-2 bg-secondary rounded-full flex-shrink-0" />
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-center">
                  <WhatsAppCTAButton
                    defaultService="Acessibilidade"
                    placement="mid"
                    variant="secondary"
                    size="lg"
                  />
                </div>
              </div>
            </div>
          </section>

          <PriceSection />
                <HubFAQSection faqs={HUB_FAQS.servicos} subtitle="Como escolher, combinar e agendar os serviços." />
</main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default Servicos;
