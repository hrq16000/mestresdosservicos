import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { Music4, CheckCircle2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import MidPriceCTA from "@/components/MidPriceCTA";
import { AUDIO_LABOR_LINE, AUDIO_TOPICS } from "@/data/audioRepair";
import { getImageCredit } from "@/data/imageCredits";
import assistenciaTecnicaImg from "@/assets/services/assistencia-tecnica.jpg";

const SITE = "https://www.mestredosservicos.com.br";
const URL = `${SITE}/conserto-som-audio`;

/** FAQ do hub — perguntas exclusivas, sem repetir as das páginas filhas. */
const HUB_FAQ = [
  {
    q: "Que tipos de equipamento de som vocês consertam em Curitiba?",
    a: "Atendemos micro system e mini system, rádios antigos e portáteis, som automotivo, caixas de som Bluetooth, ativas e de festa, amplificadores, receivers, mesas de som e fontes/carregadores de scooter, patinete e bike elétrica. Qualquer equipamento de áudio ou fonte chaveada pode ser avaliado em bancada.",
  },
  {
    q: "Como funciona o valor de R$ 99,99 no conserto de som?",
    a: "R$ 99,99 é o diagnóstico de bancada para item simples (até R$ 300 novo, sem abrir e sem tentativa de reparo, em até 24h após a coleta). O diagnóstico passa a R$ 299,99 quando o equipamento é aberto, já teve tentativa de reparo ou vale mais de R$ 300. Peças, componentes e serviços mais longos são orçados à parte e enviados por WhatsApp com foto do equipamento aberto, para aprovação antes de qualquer execução.",
  },
  {
    q: "Preciso levar o equipamento ou vocês retiram?",
    a: "As duas formas funcionam. Equipamentos pequenos costumam ser entregues em bancada, e para caixas grandes, torres de som e amplificadores profissionais combinamos a retirada pelo WhatsApp em Curitiba e região metropolitana, com data e valor de deslocamento informados antes.",
  },
  {
    q: "Por que vocês pedem foto e vídeo antes do atendimento?",
    a: "A triagem por mídia é obrigatória em todos os chamados porque mostra o modelo, o estado real do equipamento e o comportamento do defeito. Com isso conseguimos prever peças, evitar deslocamento desnecessário e dar um prazo realista já no primeiro contato.",
  },
  {
    q: "O conserto de equipamento de som tem garantia?",
    a: "Sim. Todo serviço aprovado é entregue com garantia escrita sobre a mão de obra e as peças aplicadas, com o prazo informado no orçamento. A garantia cobre o defeito reparado e não se estende a novos danos por queda, líquidos, instalação inadequada ou picos de energia posteriores.",
  },
  {
    q: "Vocês atendem equipamento de som profissional de igrejas, bares e DJs?",
    a: "Atendemos. Mesas de som, módulos de potência, caixas ativas de PA, monitores e periféricos de palco passam pelo mesmo processo de teste sob carga e burn-in antes da devolução, justamente porque são equipamentos usados em jornadas longas de operação.",
  },
];

const ConsertoSomAudio = () => {
  const credit = getImageCredit("assistencia-tecnica.jpg");
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Conserto de equipamentos de som e áudio",
      serviceType: "Assistência técnica em áudio",
      url: URL,
      description:
        "Conserto de micro system, rádio, caixa de som, amplificador e fontes de scooter em Curitiba e região. Mão de obra a partir de R$ 99,99.",
      provider: { "@type": "LocalBusiness", name: "Mestre dos Serviços", url: SITE },
      areaServed: ["Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"].map((n) => ({ "@type": "City", name: n })),
      offers: {
        "@type": "Offer",
        priceCurrency: "BRL",
        price: "99.99",
        availability: "https://schema.org/InStock",
        url: URL,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: AUDIO_TOPICS.map((t, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: t.name,
        url: `${SITE}/${t.slug}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: HUB_FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE },
        { "@type": "ListItem", position: 2, name: "Conserto de som e áudio", item: URL },
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Conserto de Som em Curitiba | Micro System, Caixa e Rádio</title>
        <meta
          name="description"
          content="Conserto de micro system, rádio, caixa de som, amplificador e fonte de scooter em Curitiba e região. Bancada com teste sob carga e mão de obra a partir de R$ 99,99."
        />
        <link rel="canonical" href={URL} />
        {schemas.map((s, i) => (
          <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
        ))}
      </Helmet>
      <Header />
      <main id="main-content" className="flex-1">
        <section className="bg-hero py-16">
          <div className="container max-w-4xl">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/20 rounded-2xl mb-5">
              <Music4 className="h-8 w-8 text-secondary" />
            </div>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
              Conserto de som e áudio em Curitiba e Região
            </h1>
            <p className="text-primary-foreground/80 text-lg mb-6">
              Micro system, rádio, som automotivo, caixa de som Bluetooth ou de festa, amplificador, mesa de som e
              fontes de scooter e patinete elétrico. Qualquer tipo de equipamento de áudio, avaliado em bancada.
            </p>
            <p className="text-primary-foreground/70 text-sm mb-8">{AUDIO_LABOR_LINE}</p>
            <WhatsAppCTAButton
              defaultService="Assistência Técnica (eletrodomésticos)"
              defaultCity="Curitiba"
              equipmentType="Áudio e som"
              placement="hero"
              variant="hero"
              size="xl"
              showNotice
              noticeClassName="text-primary-foreground/70"
              priceHintClassName="text-primary-foreground/80"
            />
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container grid gap-10 lg:grid-cols-2 items-start">
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Boa parte dos equipamentos de som que chegam à bancada em Curitiba tem conserto viável: fonte
                queimada, capacitor seco, módulo amplificador em proteção, bateria de lítio viciada ou conector de
                carga rompido são defeitos com peça de reposição e custo bem abaixo do valor de um aparelho novo.
              </p>
              <p>
                Nosso processo é sempre o mesmo, do micro system de sala ao módulo de potência profissional: triagem
                por foto e vídeo no WhatsApp, diagnóstico com instrumentação, orçamento aprovado por escrito e teste
                sob carga antes da entrega. Assim você sabe o valor antes e o equipamento volta testado, não só ligado.
              </p>
              <p>
                Atendemos Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo, para clientes
                residenciais, comércios, igrejas, bares e produtoras de eventos.
              </p>
            </div>
            <figure className="rounded-2xl overflow-hidden border border-border/50 bg-card">
              <img
                src={assistenciaTecnicaImg}
                alt="Bancada de assistência técnica em Curitiba com reparo de equipamento de som"
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover"
              />
              <figcaption className="p-3 text-xs text-muted-foreground">
                Foto real de atendimento — {credit?.credit} · {credit?.license}
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="py-14 bg-muted/30">
          <div className="container max-w-5xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-8 text-center">
              Equipamentos de áudio que reparamos
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {AUDIO_TOPICS.map((t) => (
                <Link
                  key={t.slug}
                  to={`/${t.slug}`}
                  className="rounded-2xl border border-border/50 bg-background p-5 hover:border-secondary transition-colors"
                >
                  <h3 className="font-display text-lg font-bold text-foreground mb-2">{t.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{t.description}</p>
                  <ul className="space-y-1">
                    {t.symptoms.slice(0, 3).map((s) => (
                      <li key={s} className="text-sm text-muted-foreground flex gap-2">
                        <CheckCircle2 className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                        {s}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-3 inline-block text-sm font-semibold text-primary">Ver detalhes do serviço →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <MidPriceCTA service="Assistência Técnica (eletrodomésticos)" city="Curitiba" />

        <section id="faq" className="py-14 bg-background scroll-mt-20" aria-labelledby="faq-som">
          <div className="container max-w-3xl">
            <h2 id="faq-som" className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
              Perguntas frequentes sobre conserto de som
            </h2>
            <div className="space-y-3">
              {HUB_FAQ.map((f) => (
                <details key={f.q} className="group rounded-xl border border-border/60 bg-card p-4">
                  <summary className="cursor-pointer font-semibold text-foreground">{f.q}</summary>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 bg-hero">
          <div className="container text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              Manda o vídeo do defeito e receba o orçamento
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Fotos e vídeo são obrigatórios na triagem: é assim que conseguimos prever peças, prazo e valor antes de
              você deslocar o equipamento.
            </p>
            <div className="flex justify-center">
              <WhatsAppCTAButton
                defaultService="Assistência Técnica (eletrodomésticos)"
                defaultCity="Curitiba"
                equipmentType="Áudio e som"
                placement="final"
                variant="hero"
                size="xl"
                noticeClassName="text-primary-foreground/70"
                priceHintClassName="text-primary-foreground/80"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default ConsertoSomAudio;
