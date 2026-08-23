import { Link } from "@/lib/router-compat";
import { ShieldCheck, Check, AlertTriangle, Zap, Droplets, PaintRoller, Building2 } from "lucide-react";
import FacilitiesPageShell from "@/components/facilities/FacilitiesPageShell";
import B2BWhatsAppCTA from "@/components/B2BWhatsAppCTA";

const SITE = "https://www.mestredosservicos.com.br";
const PATH = "/facilities/garantia-15-anos";

const ESCOPO = [
  { Icon: Building2, t: "Impermeabilização (lajes, terraços, sacadas)", d: "Manta asfáltica + argamassa polimérica conforme NBR 9574/9575, com teste de carga e laudo fotográfico." },
  { Icon: Droplets, t: "Tratamento de infiltração em paredes externas", d: "Hidrofugante + revestimento elastomérico com garantia condicionada a inspeção anual." },
  { Icon: PaintRoller, t: "Revestimentos cerâmicos e porcelanatos profissionais", d: "Assentamento conforme NBR 13753/13755 com argamassa AC-III." },
  { Icon: Zap, t: "Sistemas elétricos prediais novos (sob avaliação)", d: "Quando executado com projeto, ART e termografia anual no contrato preventivo." },
];

const CRITERIOS = [
  "Contrato de manutenção preventiva anual ativo (inspeção fotográfica + limpeza de ralos/juntas).",
  "Uso normal do sistema, sem intervenções de terceiros sobre a área impermeabilizada.",
  "Estrutura sem patologias estruturais (trincas ativas) — confirmado por laudo no início do contrato.",
  "Notificação por escrito de qualquer infiltração ou patologia em até 30 dias do surgimento.",
  "Nota fiscal e termo de garantia assinados arquivados pelo cliente.",
];

const NAO_COBERTO = [
  "Mau uso, vandalismo, obras de terceiros sobre a área protegida ou alterações estruturais.",
  "Intempéries fora do esperado (granizo extremo, alagamentos, vendaval acima do projeto).",
  "Falta de manutenção preventiva no prazo acordado (perde-se a garantia estendida).",
  "Manchas estéticas não associadas à estanqueidade do sistema.",
];

const FAQS = [
  { q: "Por que a garantia de 15 anos exige manutenção preventiva?", a: "A NBR 15575 (Norma de Desempenho) prevê vida útil do sistema condicionada à manutenção. Sem inspeção anual, o sistema perde a cobertura estendida — assim como a garantia de fábrica de eletrodomésticos exige uso conforme manual." },
  { q: "Quanto custa o contrato de manutenção preventiva?", a: "Depende da área e do sistema. Para condomínios, costuma representar de 4% a 8% do valor do serviço executado por ano. Em residências alto padrão, partimos de R$ 99,99 por visita de inspeção." },
  { q: "Se eu vender o imóvel, a garantia continua válida?", a: "Sim, a garantia é vinculada ao imóvel e ao termo de garantia. O novo proprietário precisa renovar o contrato de manutenção preventiva no nome dele." },
  { q: "Como vocês comprovam o serviço executado?", a: "Entregamos relatório fotográfico antes/depois, nota fiscal, termo de garantia por escrito e ficha técnica das marcas de manta e argamassa utilizadas." },
];

const BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Facilities", item: `${SITE}/facilities` },
    { "@type": "ListItem", position: 3, name: "Garantia de 15 anos", item: `${SITE}${PATH}` },
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Impermeabilização com garantia de 15 anos (NBR 15575)",
  serviceType: "Facility Management / Impermeabilização",
  url: `${SITE}${PATH}`,
  provider: { "@id": `${SITE}/#organization` },
  areaServed: ["Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"].map((n) => ({ "@type": "City", name: n })),
  termsOfService: `${SITE}/termos-orcamento-pre-aprovado`,
};

const Garantia15Anos = () => (
  <FacilitiesPageShell
    path={PATH}
    title="Garantia de 15 Anos (Impermeabilização NBR 15575) | Mestre dos Serviços Curitiba"
    description="Garantia estendida de 15 anos para impermeabilização de lajes, terraços e revestimentos em Curitiba e RMC, conforme NBR 15575. Critérios, escopo por especialidade e FAQ — validade depende de contrato de manutenção preventiva."
    keywords="garantia 15 anos impermeabilização, NBR 15575, manutenção preventiva condomínio, impermeabilização laje curitiba"
    schemas={[BREADCRUMB, FAQ_SCHEMA, SERVICE_SCHEMA]}
  >
    <section className="bg-hero py-14 md:py-20">
      <div className="container max-w-4xl text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-secondary/20 rounded-2xl flex items-center justify-center">
          <ShieldCheck className="h-8 w-8 text-secondary" />
        </div>
        <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
          Garantia de 15 anos — Impermeabilização e Revestimentos (NBR 15575)
        </h1>
        <p className="text-primary-foreground/85 text-lg mb-4">
          Cobertura estendida em conformidade com a Norma de Desempenho da ABNT.
          <strong> Validade condicionada a contrato de manutenção preventiva anual.</strong>
        </p>
        <div className="flex justify-center">
          <B2BWhatsAppCTA segment="garantia" label="Quero saber se meu caso se enquadra" noticeClassName="text-primary-foreground/70" />
        </div>
      </div>
    </section>

    <section className="py-10 bg-background">
      <div className="container max-w-5xl">
        <h2 className="font-display text-2xl font-bold text-center mb-6">Escopo por especialidade</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {ESCOPO.map(({ Icon, t, d }) => (
            <article key={t} className="rounded-xl border border-border/60 bg-card p-5">
              <div className="flex items-start gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-secondary/15 text-primary flex items-center justify-center flex-shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-foreground">{t}</h3>
              </div>
              <p className="text-sm text-foreground/70 ml-13 pl-1">{d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="py-10 bg-muted/30">
      <div className="container max-w-4xl grid md:grid-cols-2 gap-5">
        <div className="rounded-xl border border-secondary/40 bg-card p-5">
          <h2 className="font-display text-lg font-bold text-foreground mb-3 flex items-center gap-2">
            <Check className="h-5 w-5 text-secondary" /> Critérios obrigatórios
          </h2>
          <ul className="space-y-2 text-sm text-foreground/85">
            {CRITERIOS.map((c) => (<li key={c} className="flex items-start gap-2"><Check className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" /><span>{c}</span></li>))}
          </ul>
        </div>
        <div className="rounded-xl border border-destructive/30 bg-card p-5">
          <h2 className="font-display text-lg font-bold text-foreground mb-3 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-destructive" /> O que não é coberto
          </h2>
          <ul className="space-y-2 text-sm text-foreground/85">
            {NAO_COBERTO.map((n) => (<li key={n} className="flex items-start gap-2"><span className="text-destructive">×</span><span>{n}</span></li>))}
          </ul>
        </div>
      </div>
    </section>

    <section className="py-10 bg-background">
      <div className="container max-w-3xl">
        <h2 className="font-display text-2xl font-bold text-center mb-6">Perguntas frequentes</h2>
        <div className="space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="group rounded-xl border border-border/50 bg-card p-4">
              <summary className="cursor-pointer font-semibold text-foreground">{f.q}</summary>
              <p className="mt-3 text-foreground/80 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="text-xs text-center text-foreground/65 mt-6">
          Conferir também: <Link to="/garantias" className="underline text-primary">tabela completa de garantias</Link> · <Link to="/facilities/garantia-30-anos" className="underline text-primary">garantia estrutural de 30 anos</Link>.
        </p>
      </div>
    </section>

    <section className="py-12 bg-secondary">
      <div className="container text-center max-w-3xl">
        <h2 className="font-display text-2xl font-bold text-secondary-foreground mb-3">
          Solicite seu termo de garantia escrito
        </h2>
        <p className="text-secondary-foreground/85 mb-5">
          A partir de R$ 99,99 (até 30 min) na visita inicial de diagnóstico.
        </p>
        <div className="flex justify-center">
          <B2BWhatsAppCTA segment="garantia" noticeClassName="text-secondary-foreground/80" />
        </div>
      </div>
    </section>
  </FacilitiesPageShell>
);

export default Garantia15Anos;