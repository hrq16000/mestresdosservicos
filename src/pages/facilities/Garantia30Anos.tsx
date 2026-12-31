import { Link } from "@/lib/router-compat";
import { ShieldCheck, Check, AlertTriangle, FileText, Building2, HardHat } from "lucide-react";
import FacilitiesPageShell from "@/components/facilities/FacilitiesPageShell";
import B2BWhatsAppCTA from "@/components/B2BWhatsAppCTA";

const SITE = "https://www.mestredosservicos.com.br";
const PATH = "/facilities/garantia-30-anos";

const ESCOPO = [
  { Icon: Building2, t: "Sistema estrutural (NBR 15575 — vida útil de projeto 50 anos)", d: "Pilares, vigas, lajes e fundações executados ou reforçados com responsável técnico (engenheiro civil CREA-PR) e ART." },
  { Icon: HardHat, t: "Reforço estrutural e recuperação de patologias", d: "Recuperação de pilares com concreto polimérico, reforço com fibra de carbono e injeção em trincas estruturais." },
  { Icon: FileText, t: "Projeto e contenção de fundação", d: "Estacas hélice contínua, blocos de coroamento e contenções com projeto assinado por engenheiro responsável." },
];

const CRITERIOS = [
  "Projeto estrutural assinado por engenheiro civil parceiro (CREA-PR) com ART (Anotação de Responsabilidade Técnica) válida.",
  "Contrato de manutenção preventiva anual ativo, com inspeção visual + ensaios não destrutivos quando aplicável.",
  "Uso conforme manual do proprietário (NBR 14037), sem sobrecarga acima do projeto.",
  "Notificação por escrito de qualquer anomalia estrutural (trincas ativas, recalques) em até 15 dias.",
  "Termo de garantia, ART e laudo de execução arquivados pelo cliente.",
];

const NAO_COBERTO = [
  "Recalque por causa externa (escavações vizinhas, sinistros, alteração do lençol freático).",
  "Obras de terceiros que alterem cargas (paredes, mezaninos, equipamentos pesados não previstos).",
  "Falta de manutenção preventiva ou de inspeções estruturais no prazo acordado.",
  "Eventos da natureza fora do dimensionamento de projeto (terremotos, ventos extremos).",
];

const FAQS = [
  { q: "Quem é o responsável técnico nesta garantia?", a: "Um engenheiro civil parceiro registrado no CREA-PR assume a responsabilidade técnica via ART, conforme exigido pela Lei 6.496/1977. A Mestre dos Serviços faz a gestão da obra e a execução com sua equipe homologada." },
  { q: "Por que a garantia de 30 anos exige contrato preventivo?", a: "Sistemas estruturais têm vida útil de projeto de 50 anos pela NBR 15575, condicionada à manutenção descrita no manual do proprietário (NBR 14037). Sem inspeção periódica, a garantia estendida é perdida — assim como em garantias estendidas de fabricantes." },
  { q: "Vocês emitem ART e Manual do Proprietário?", a: "Sim. ART do engenheiro responsável e Manual do Proprietário (NBR 14037) com periodicidade de inspeções, materiais empregados e fornecedores são entregues ao cliente." },
  { q: "Esta garantia cobre obras já existentes?", a: "Apenas se for feito laudo estrutural inicial, eventuais reforços e a inclusão da estrutura no contrato preventivo. Para casos sem laudo, oferecemos a garantia padrão de 5 anos sobre o serviço executado." },
];

const BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Facilities", item: `${SITE}/facilities` },
    { "@type": "ListItem", position: 3, name: "Garantia de 30 anos", item: `${SITE}${PATH}` },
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
  name: "Garantia estrutural de 30 anos via engenheiro responsável (NBR 15575)",
  serviceType: "Facility Management / Estrutural",
  url: `${SITE}${PATH}`,
  provider: { "@id": `${SITE}/#organization` },
  areaServed: ["Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"].map((n) => ({ "@type": "City", name: n })),
  termsOfService: `${SITE}/termos-orcamento-pre-aprovado`,
};

const Garantia30Anos = () => (
  <FacilitiesPageShell
    path={PATH}
    title="Garantia Estrutural de 30 Anos (NBR 15575) | Mestre dos Serviços Curitiba"
    description="Garantia estrutural estendida de 30 anos para obras prediais em Curitiba e RMC, via engenheiro civil parceiro com ART. Critérios, escopo, FAQ — exige contrato de manutenção preventiva ativo."
    keywords="garantia 30 anos estrutural, NBR 15575, ART engenheiro curitiba, reforço estrutural condomínio"
    schemas={[BREADCRUMB, FAQ_SCHEMA, SERVICE_SCHEMA]}
  >
    <section className="bg-hero py-14 md:py-20">
      <div className="container max-w-4xl text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-secondary/20 rounded-2xl flex items-center justify-center">
          <ShieldCheck className="h-8 w-8 text-secondary" />
        </div>
        <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
          Garantia estrutural de 30 anos — Engenheiro responsável + ART
        </h1>
        <p className="text-primary-foreground/85 text-lg mb-4">
          Cobertura conforme NBR 15575 para sistema estrutural, via engenheiro civil parceiro.
          <strong> Validade condicionada a contrato de manutenção preventiva anual e uso conforme NBR 14037.</strong>
        </p>
        <div className="flex justify-center">
          <B2BWhatsAppCTA segment="garantia" label="Avaliar minha obra com engenheiro" noticeClassName="text-primary-foreground/70" />
        </div>
      </div>
    </section>

    <section className="py-10 bg-background">
      <div className="container max-w-5xl">
        <h2 className="font-display text-2xl font-bold text-center mb-6">Escopo da garantia estrutural</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {ESCOPO.map(({ Icon, t, d }) => (
            <article key={t} className="rounded-xl border border-border/60 bg-card p-5">
              <div className="w-10 h-10 mb-3 rounded-lg bg-secondary/15 text-primary flex items-center justify-center">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{t}</h3>
              <p className="text-sm text-foreground/70">{d}</p>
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
        <p className="text-xs text-center text-foreground/80 mt-6">
          Conferir também: <Link to="/garantias" className="underline text-primary">tabela completa</Link> · <Link to="/facilities/garantia-15-anos" className="underline text-primary">garantia de 15 anos (impermeabilização)</Link>.
        </p>
      </div>
    </section>

    <section className="py-12 bg-secondary">
      <div className="container text-center max-w-3xl">
        <h2 className="font-display text-2xl font-bold text-secondary-foreground mb-3">
          Quer avaliar sua obra com um engenheiro parceiro?
        </h2>
        <p className="text-secondary-foreground/85 mb-5">
          Visita técnica inicial a partir de R$ 99,99 + laudo estrutural com valor a confirmar.
        </p>
        <div className="flex justify-center">
          <B2BWhatsAppCTA segment="garantia" noticeClassName="text-secondary-foreground/80" />
        </div>
      </div>
    </section>
  </FacilitiesPageShell>
);

export default Garantia30Anos;