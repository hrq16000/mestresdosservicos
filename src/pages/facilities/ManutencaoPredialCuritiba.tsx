import { Link } from "@/lib/router-compat";
import { Wrench, Zap, Droplets, Wind, Camera, PaintBucket, Layers, ShieldCheck, CheckCircle2 } from "lucide-react";
import FacilitiesPageShell from "@/components/facilities/FacilitiesPageShell";
import B2BWhatsAppCTA from "@/components/B2BWhatsAppCTA";
import B2BCnpjQuickForm from "@/components/facilities/B2BCnpjQuickForm";

const SITE = "https://www.mestredosservicos.com.br";
const PATH = "/facilities/manutencao-predial-curitiba";

const ITENS = [
  { Icon: Zap, t: "Elétrica predial", to: "/eletrica", d: "Quadros, áreas comuns, iluminação de garagem, NR-10 e SPDA." },
  { Icon: Droplets, t: "Hidráulica predial", to: "/hidraulica", d: "Bombas, pressurizador, hidrojateamento e caixas d'água." },
  { Icon: Wind, t: "Ar-condicionado e PMOC", to: "/ar-condicionado", d: "Higienização, gases, PMOC conforme Lei 13.589/2018." },
  { Icon: Camera, t: "CFTV e segurança", to: "/cftv", d: "Manutenção de câmeras, NVR, alarme e cerca elétrica." },
  { Icon: PaintBucket, t: "Pintura e revestimentos", to: "/pintura", d: "Fachada, áreas comuns, retoques e impermeabilização." },
  { Icon: Layers, t: "Drywall e gesso", to: "/drywall", d: "Sancas, divisórias, forros e reparos pós-vazamento." },
];

const FAQS = [
  { q: "Vocês fazem manutenção predial em Curitiba e RMC?", a: "Sim. Atendemos Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara, com equipe técnica multidisciplinar e plantão 24h sob contrato." },
  { q: "Diferença entre manutenção corretiva, preventiva e preditiva?", a: "Corretiva é reparo após falha; preventiva é cronograma de checagens para evitar falha; preditiva usa medições (termografia, vibração, análise de óleo) para prever falha antes que aconteça. Trabalhamos os três modelos." },
  { q: "Manutenção preventiva é obrigatória para garantia estendida?", a: "Sim. Garantias de 5, 10, 15 e 30 anos só são válidas com contrato de manutenção preventiva ativo, conforme termo entregue ao cliente." },
  { q: "Quanto custa manutenção predial mensal?", a: "Depende do tamanho do ativo e do escopo. Visitas pontuais a partir de R$ 99,99 (até 30 min); contratos mensais sob proposta, com pacote de horas + plantão + relatório mensal." },
  { q: "Vocês emitem NFS-e?", a: "Sim. CNPJ 41.723.708/0001-58, NFS-e mensal consolidada para administradoras, imobiliárias e empresas." },
];

const BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Facilities", item: `${SITE}/facilities` },
    { "@type": "ListItem", position: 3, name: "Manutenção predial em Curitiba", item: `${SITE}${PATH}` },
  ],
};

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Manutenção Predial em Curitiba",
  serviceType: "Building Maintenance",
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
  audience: { "@type": "BusinessAudience", audienceType: "Síndicos, administradoras, imobiliárias e empresas" },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const ManutencaoPredialCuritiba = () => (
  <FacilitiesPageShell
    path={PATH}
    title="Manutenção Predial em Curitiba | Corretiva, Preventiva e Preditiva"
    description="Manutenção predial em Curitiba e RMC para condomínios, imobiliárias e empresas. Elétrica, hidráulica, AC, CFTV, pintura e drywall com contrato mensal, NFS-e e garantia escrita."
    keywords="manutenção predial curitiba, manutenção predial preventiva, manutenção corretiva curitiba, empresa de manutenção predial"
    schemas={[BREADCRUMB, SERVICE_SCHEMA, FAQ_SCHEMA]}
  >
    <section className="bg-hero py-14 md:py-20">
      <div className="container max-w-4xl text-center">
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-secondary/20 flex items-center justify-center">
          <Wrench className="h-7 w-7 text-secondary" />
        </div>
        <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
          Manutenção Predial em Curitiba e Região Metropolitana
        </h1>
        <p className="text-primary-foreground/85 text-lg">
          Corretiva, preventiva e preditiva — todos os ofícios em um único fornecedor, com SLA,
          NFS-e e <Link to="/garantias" className="underline">garantia escrita</Link>.
        </p>
        <div className="mt-6 flex justify-center">
          <B2BWhatsAppCTA segment="condominio" size="lg" noticeClassName="text-primary-foreground/70" />
        </div>
      </div>
    </section>

    <section className="py-12 bg-background">
      <div className="container max-w-5xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
          Ofícios atendidos
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ITENS.map((s) => (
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

    <section className="py-12 bg-muted/30">
      <div className="container max-w-5xl grid lg:grid-cols-3 gap-4">
        {[
          { t: "Manutenção corretiva", d: "Atendimento sob demanda para falhas (curto, vazamento, AC parado). Visita técnica a partir de R$ 99,99 + execução sob orçamento pré-aprovado." },
          { t: "Manutenção preventiva", d: "Cronograma mensal/trimestral de checagens, lubrificação, reaperto e troca de itens de desgaste. Reduz custo total e ativa as garantias estendidas." },
          { t: "Manutenção preditiva", d: "Termografia em quadros, análise de vibração em bombas e medição de isolação. Antecipa falhas antes que parem o ativo." },
        ].map((m) => (
          <div key={m.t} className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="h-5 w-5 text-secondary" />
              <h3 className="font-display font-bold">{m.t}</h3>
            </div>
            <p className="text-sm text-foreground/75">{m.d}</p>
          </div>
        ))}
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
          <div className="mt-5 flex items-center gap-3 text-sm">
            <ShieldCheck className="h-5 w-5 text-secondary" />
            <span>Garantias de 1 a 30 anos — veja a <Link to="/garantias" className="underline text-primary">tabela completa</Link>.</span>
          </div>
        </div>
        <B2BCnpjQuickForm segment="condominio" surface="manutencao_predial_curitiba" />
      </div>
    </section>
  </FacilitiesPageShell>
);

export default ManutencaoPredialCuritiba;