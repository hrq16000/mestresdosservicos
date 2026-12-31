import { Link } from "@/lib/router-compat";
import { ChevronDown, MessageCircle } from "lucide-react";
import { trackWhatsApp } from "@/lib/track";

const WHATSAPP = "https://wa.me/5541997452053";

const FAQ: Array<{ q: string; a: string; msg: string }> = [
  {
    q: "Minha TV está sem imagem mas tem som — o que pode ser?",
    a: "Quase sempre é backlight (LEDs internos) queimado, inversor com defeito ou T-CON com falha. Confira com uma lanterna apontada para o painel: se aparecer imagem fraca, é backlight. O reparo fica entre R$ 450 e R$ 900 conforme a polegada e não exige troca do painel.",
    msg: "Olá! Minha TV está com tela preta e som normal. Pode me orçar o conserto?",
  },
  {
    q: "Apareceram listras ou linhas verticais/horizontais. Tem conserto?",
    a: "Em muitos casos é o flat cable do painel descontatado ou o T-CON com solda fria — orçamento entre R$ 300 e R$ 500. Quando o defeito é no painel LCD/LED, raramente compensa em TVs até 50\". Diagnóstico R$ 99,99 sem compromisso e você decide.",
    msg: "Olá! Minha TV apareceu listras na tela. Quero um diagnóstico.",
  },
  {
    q: "Tela quebrada ou trincada — vale a pena trocar?",
    a: "Painel não tem reparo localizado, só troca completa. Em TVs LED/LCD de até 50\" o painel custa próximo a uma TV nova; em modelos 55\"+ ou OLED, costuma compensar. Trazemos o orçamento real da peça antes para você decidir com transparência.",
    msg: "Olá! Minha TV está com a tela trincada. Pode me orçar a troca?",
  },
  {
    q: "Backlight queimado — quanto custa e tem garantia?",
    a: "A troca de backlight (kit de LEDs) varia de R$ 450 a R$ 900 conforme polegada (32\" a 75\") e marca. Damos 90 dias de garantia em mão de obra e a garantia da peça do fornecedor. Prazo padrão 15–60 dias úteis dependendo da disponibilidade.",
    msg: "Olá! Quero orçamento para trocar o backlight da minha TV.",
  },
  {
    q: "Manchas escuras ou esverdeadas — tem reparo?",
    a: "Não. Manchas indicam pressão interna no painel ou vazamento de cristal líquido — só troca de painel resolve. Avaliamos o custo-benefício honestamente: se não compensa, te dizemos antes de qualquer despesa além dos R$ 99,99 da coleta.",
    msg: "Olá! Minha TV está com mancha escura. Quero entender se compensa o conserto.",
  },
  {
    q: "TV liga e desliga sozinha — é defeito grave?",
    a: "Geralmente são capacitores estufados na fonte (R$ 250–400) ou superaquecimento da placa principal. Em alguns casos, basta atualização de firmware. O diagnóstico identifica a causa exata antes de qualquer troca.",
    msg: "Olá! Minha TV liga e desliga sozinha. Quero um diagnóstico.",
  },
  {
    q: "Vocês atendem qual região?",
    a: "Coleta + diagnóstico + orçamento (R$ 90, sem compromisso) em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo. Outras cidades sob consulta no WhatsApp.",
    msg: "Olá! Quero saber se vocês atendem minha cidade para conserto de TV.",
  },
];

const TVFAQ = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="faq-tv" className="py-12 md:py-16 bg-muted/30 scroll-mt-20" aria-labelledby="tv-faq-title">
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      <div className="container max-w-3xl">
        <header className="text-center mb-6 md:mb-8">
          <h2 id="tv-faq-title" className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
            Perguntas frequentes — Conserto de TV
          </h2>
          <p className="text-muted-foreground text-sm md:text-base">
            Sem imagem, listras, tela quebrada, backlight queimado e mais. Toque na pergunta para abrir.
          </p>
        </header>

        <div className="space-y-2.5">
          {FAQ.map((f, idx) => {
            const href = `${WHATSAPP}?text=${encodeURIComponent(f.msg)}`;
            return (
              <details
                key={f.q}
                className="group bg-card border border-border/60 rounded-xl p-4 md:p-5 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex items-start justify-between gap-3 cursor-pointer list-none">
                  <h3 className="font-semibold text-sm md:text-base text-foreground">{f.q}</h3>
                  <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5 transition-transform group-open:rotate-180" />
                </summary>
                <div className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  <p>{f.a}</p>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsApp({
                        surface: "tv_faq",
                        label: f.q.slice(0, 60),
                        service: "Conserto de TV",
                        equipmentType: "TV",
                        placement: "faq",
                      })
                    }
                    className="inline-flex items-center gap-1.5 mt-3 text-primary font-semibold hover:underline"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Pedir orçamento desse defeito
                  </a>
                </div>
              </details>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Diagnóstico de R$ 99,99 abatido se aprovar o conserto. Veja os{" "}
          <Link to="/termos-orcamento-pre-aprovado" className="underline">Termos</Link> (CDC).
        </p>
      </div>
    </section>
  );
};

export default TVFAQ;
