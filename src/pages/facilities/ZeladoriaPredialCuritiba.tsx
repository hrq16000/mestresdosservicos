import { Link } from "@/lib/router-compat";
import { Sparkles, Wrench, ClipboardList, Building2, CheckCircle2 } from "lucide-react";
import FacilitiesPageShell from "@/components/facilities/FacilitiesPageShell";
import B2BWhatsAppCTA from "@/components/B2BWhatsAppCTA";
import B2BCnpjQuickForm from "@/components/facilities/B2BCnpjQuickForm";

const SITE = "https://www.mestredosservicos.com.br";
const PATH = "/facilities/zeladoria-predial-curitiba";

const ROTINAS = [
  "Inspeção diária de áreas comuns (hall, garagem, salão de festas).",
  "Troca de lâmpadas, reaperto de tomadas e ajuste de fechaduras.",
  "Acompanhamento de prestadores externos (jardinagem, dedetização).",
  "Recebimento de materiais e pequenas mudanças internas.",
  "Conferência de bombas, caixas d'água e quadros elétricos.",
  "Relatório semanal/mensal de ocorrências ao síndico.",
];

const FAQS = [
  { q: "O que é zeladoria predial?", a: "Zeladoria é a rotina de cuidados operacionais do prédio: inspeção das áreas comuns, pequenos reparos, troca de lâmpadas, acompanhamento de prestadores e relatório ao síndico. É o braço operacional do facility management." },
  { q: "Zeladoria substitui manutenção predial?", a: "Não. A zeladoria executa a rotina diária e identifica problemas; a manutenção predial entra para reparos técnicos (elétrica, hidráulica, AC). As duas frentes se complementam e podem ser contratadas no mesmo pacote." },
  { q: "Vocês oferecem zelador residente?", a: "Trabalhamos com modelo de zeladoria sob demanda (visitas semanais ou diárias) e zelador parceiro alocado para condomínios maiores. Sob proposta personalizada." },
  { q: "Qual o valor mensal?", a: "Depende do porte do condomínio e frequência. Pacotes a partir de 4 visitas/mês com relatório, ou diário para condomínios alto padrão. Atendimentos avulsos a partir de R$ 99,99 (até 30 min)." },
];

const BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Facilities", item: `${SITE}/facilities` },
    { "@type": "ListItem", position: 3, name: "Zeladoria predial em Curitiba", item: `${SITE}${PATH}` },
  ],
};

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Zeladoria Predial em Curitiba",
  serviceType: "Building Concierge and Caretaking",
  url: `${SITE}${PATH}`,
  provider: { "@id": `${SITE}/#organization` },
  areaServed: [
    { "@type": "City", name: "Curitiba" },
    { "@type": "City", name: "São José dos Pinhais" },
    { "@type": "City", name: "Pinhais" },
    { "@type": "City", name: "Colombo" },
    { "@type": "City", name: "Araucária" },
    { "@type": "City", name: "Campo Largo" },
  ],
  audience: { "@type": "BusinessAudience", audienceType: "Síndicos e administradoras de condomínio" },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const ZeladoriaPredialCuritiba = () => (
  <FacilitiesPageShell
    path={PATH}
    title="Zeladoria Predial em Curitiba | Rotina, Pequenos Reparos e Relatório"
    description="Zeladoria predial em Curitiba e RMC: inspeção diária, pequenos reparos, gestão de prestadores e relatório ao síndico. Pacotes flexíveis, NFS-e e SLA."
    keywords="zeladoria predial curitiba, zeladoria condomínio, zelador parceiro, gestão predial curitiba"
    schemas={[BREADCRUMB, SERVICE_SCHEMA, FAQ_SCHEMA]}
  >
    <section className="bg-hero py-14 md:py-20">
      <div className="container max-w-4xl text-center">
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-secondary/20 flex items-center justify-center">
          <Sparkles className="h-7 w-7 text-secondary" />
        </div>
        <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
          Zeladoria Predial em Curitiba e RMC
        </h1>
        <p className="text-primary-foreground/85 text-lg">
          Rotina operacional, pequenos reparos e relatório ao síndico — o braço executivo do
          <Link to="/facilities" className="underline ml-1">facility management</Link>.
        </p>
        <div className="mt-6 flex justify-center">
          <B2BWhatsAppCTA segment="condominio" size="lg" noticeClassName="text-primary-foreground/70" />
        </div>
      </div>
    </section>

    <section className="py-12 bg-background">
      <div className="container max-w-4xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
          O que está incluído na rotina
        </h2>
        <ul className="grid sm:grid-cols-2 gap-3">
          {ROTINAS.map((r) => (
            <li key={r} className="flex items-start gap-2 rounded-xl border border-border bg-card p-4">
              <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
              <span className="text-sm text-foreground/85">{r}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="py-12 bg-muted/30">
      <div className="container max-w-5xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-6">
          Combine com outros serviços
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { Icon: Wrench, t: "Manutenção predial", to: "/facilities/manutencao-predial-curitiba", d: "Corretiva, preventiva e preditiva." },
            { Icon: Building2, t: "Facilities para condomínios", to: "/facilities/condominios", d: "PMOC, plantão 24h e laudos." },
            { Icon: ClipboardList, t: "Abrir chamado B2B", to: "/facilities/abrir-chamado", d: "Funil com protocolo e SLA estimado." },
          ].map((s) => (
            <Link key={s.to} to={s.to} className="group rounded-xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-sm transition">
              <div className="w-10 h-10 mb-3 rounded-lg bg-secondary/15 text-primary flex items-center justify-center">
                <s.Icon className="h-5 w-5" />
              </div>
              <h3 className="font-display font-bold mb-1 group-hover:text-primary">{s.t}</h3>
              <p className="text-sm text-foreground/70">{s.d}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section className="py-12 bg-background">
      <div className="container max-w-5xl grid lg:grid-cols-2 gap-8 items-start">
        <div>
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">Perguntas frequentes</h2>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-xl border border-border/50 bg-card p-4">
                <summary className="cursor-pointer font-semibold">{f.q}</summary>
                <p className="mt-3 text-foreground/80 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <B2BCnpjQuickForm segment="condominio" surface="zeladoria_predial_curitiba" />
      </div>
    </section>
  </FacilitiesPageShell>
);

export default ZeladoriaPredialCuritiba;