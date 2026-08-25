import { Link } from "@/lib/router-compat";
import { Home, Gem, Lock, UserCheck, Sparkles, CheckCircle2 } from "lucide-react";
import FacilitiesPageShell from "@/components/facilities/FacilitiesPageShell";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import GarantiaBadge from "@/components/GarantiaBadge";

const SITE = "https://www.mestredosservicos.com.br";
const PATH = "/facilities/alto-padrao";

const PILARES = [
  { Icon: Gem, t: "Acabamento premium", d: "Materiais homologados de marca top-tier. Mão de obra com portfólio em residências e coberturas alto padrão." },
  { Icon: UserCheck, t: "Profissionais selecionados", d: "Técnicos com background check, uniforme e identificação. Atendimento educado e sigiloso." },
  { Icon: Lock, t: "Sigilo e LGPD", d: "Confidencialidade total sobre layout, rotina e equipamentos do imóvel. NDA quando solicitado." },
  { Icon: Sparkles, t: "Garantia estendida", d: "Garantias acima do CDC, com termo escrito por escopo executado e laudo fotográfico." },
];

const FAQS = [
  { q: "Vocês assinam NDA / termo de confidencialidade?", a: "Sim. Para clientes alto padrão assinamos termo de confidencialidade e seguimos protocolo de discrição (sem fotos públicas, sem identificação externa do veículo se solicitado)." },
  { q: "Atendem em condomínios fechados de alto padrão e coberturas?", a: "Sim. Acompanhamento de protocolo de entrada (lista, ART quando aplicável, EPI e proteção de área comum) em condomínios alto padrão em Curitiba." },
  { q: "Como funciona a garantia estendida?", a: "Conforme a categoria do serviço: 1 a 30 anos. Para retrofit elétrico/hidráulico oferecemos 5 anos; para impermeabilização, até 15 anos (NBR 15575). Detalhes em /garantias." },
  { q: "Os técnicos são da casa ou terceirizados?", a: "Equipe principal própria, com parceiros homologados para nichos específicos (engenheiro estrutural, marcenaria fina, automação residencial). Todos passam pelo mesmo processo de seleção e SLA." },
];

const SEG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Manutenção e Reformas Alto Padrão",
  serviceType: "Luxury Home Maintenance",
  url: `${SITE}${PATH}`,
  provider: { "@id": `${SITE}/#organization` },
  audience: { "@type": "Audience", audienceType: "Residências e coberturas alto padrão" },
};
const BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Facilities", item: `${SITE}/facilities` },
    { "@type": "ListItem", position: 3, name: "Alto padrão", item: `${SITE}${PATH}` },
  ],
};
const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const FacilitiesAltoPadrao = () => (
  <FacilitiesPageShell
    path={PATH}
    title="Manutenção e Facilities Alto Padrão em Curitiba | Sigilo, Garantia e Acabamento Premium"
    description="Serviços alto padrão em Curitiba para residências e coberturas premium: elétrica, hidráulica, pintura, automação e reformas com acabamento top-tier, sigilo, NDA e garantia estendida de 1 a 30 anos."
    keywords="reforma alto padrão curitiba, manutenção alto padrão, marido de aluguel premium, eletricista cobertura curitiba, garantia estendida obra"
    schemas={[SEG_SCHEMA, BREADCRUMB, FAQ_SCHEMA]}
  >
    <section className="bg-hero py-14 md:py-20">
      <div className="container max-w-4xl text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-secondary/20 rounded-2xl flex items-center justify-center">
          <Home className="h-8 w-8 text-secondary" />
        </div>
        <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
          Manutenção Alto Padrão em Curitiba
        </h1>
        <p className="text-primary-foreground/85 text-lg mb-5">
          Para quem exige acabamento premium, sigilo e garantia estendida. Profissionais selecionados, materiais
          top-tier e termo escrito de garantia por escopo executado.
        </p>
        <div className="flex justify-center">
          <WhatsAppCTAButton defaultService="Facilities Alto Padrão" placement="hero" variant="hero" size="lg" noticeClassName="text-primary-foreground/70" />
        </div>
      </div>
    </section>

    <section className="py-12 bg-background">
      <div className="container max-w-5xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">Quatro pilares do serviço premium</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PILARES.map(({ Icon, t, d }) => (
            <div key={t} className="rounded-xl border border-border/60 bg-card p-5">
              <div className="w-10 h-10 mb-3 rounded-lg bg-secondary/15 text-primary flex items-center justify-center">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{t}</h3>
              <p className="text-sm text-foreground/70">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-12 bg-muted/30">
      <div className="container max-w-4xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-6">Garantias estendidas</h2>
        <div className="flex flex-wrap justify-center gap-3">
          <GarantiaBadge anos={3} cobertura="Serviços técnicos premium" />
          <GarantiaBadge anos={5} cobertura="Retrofit elétrico / hidráulico" />
          <GarantiaBadge anos={15} cobertura="Impermeabilização (NBR 15575)" />
          <GarantiaBadge anos={30} cobertura="Estrutural via engenheiro parceiro" />
        </div>
        <p className="text-center text-sm text-foreground/80 mt-4">
          <Link to="/garantias" className="underline text-primary">Veja tabela completa de garantias</Link>.
        </p>
      </div>
    </section>

    <section className="py-12 bg-background">
      <div className="container max-w-5xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">O que faz um serviço ser alto padrão</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            "Materiais com nota e marca top-tier",
            "Proteção integral da área de trabalho",
            "Limpeza fina pós-execução",
            "Comunicação por WhatsApp com gerente do chamado",
            "Agenda preferencial e janela curta",
            "Termo escrito de garantia por escopo",
            "Sigilo total e NDA sob demanda",
            "Laudo fotográfico antes/depois",
            "Pós-venda em 30 e 90 dias",
          ].map((b) => (
            <div key={b} className="flex items-start gap-2 rounded-xl border border-border/60 bg-card p-4">
              <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
              <span className="text-sm text-foreground/85">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-12 bg-muted/30">
      <div className="container max-w-3xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">Perguntas frequentes</h2>
        <div className="space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="group rounded-xl border border-border/50 bg-card p-4">
              <summary className="cursor-pointer font-semibold text-foreground">{f.q}</summary>
              <p className="mt-3 text-foreground/80 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>

    <section className="py-12 bg-secondary">
      <div className="container text-center max-w-3xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
          Solicite atendimento alto padrão
        </h2>
        <p className="text-secondary-foreground/85 mb-5">
          Visita técnica a partir de R$ 99,99. Orçamento detalhado em até 24h.
        </p>
        <div className="flex justify-center">
          <WhatsAppCTAButton defaultService="Facilities Alto Padrão" placement="final" variant="default" size="xl" noticeClassName="text-secondary-foreground/80" />
        </div>
      </div>
    </section>
  </FacilitiesPageShell>
);

export default FacilitiesAltoPadrao;