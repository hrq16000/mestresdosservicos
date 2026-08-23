import { Link } from "@/lib/router-compat";
import { Briefcase, CheckCircle2, Layers, Building2, ShieldCheck, Wrench } from "lucide-react";
import FacilitiesPageShell from "@/components/facilities/FacilitiesPageShell";
import B2BWhatsAppCTA from "@/components/B2BWhatsAppCTA";
import B2BCnpjQuickForm from "@/components/facilities/B2BCnpjQuickForm";

const SITE = "https://www.mestredosservicos.com.br";
const PATH = "/facilities/o-que-e-facilities";

const FAQS = [
  { q: "O que significa facilities?", a: "Facilities (ou facility management) é a gestão integrada de manutenção predial e serviços de apoio — elétrica, hidráulica, ar-condicionado, CFTV, pintura, limpeza, montagens e laudos — concentrada em um único fornecedor com SLA e indicadores." },
  { q: "Qual a diferença entre hard e soft services?", a: "Hard services são intervenções técnicas em sistemas físicos do imóvel (elétrica, hidráulica, AC, CFTV). Soft services são serviços de apoio (limpeza técnica, jardinagem, recepção, montagens). Uma boa empresa de facilities entrega os dois sob o mesmo contrato." },
  { q: "Facility management vale a pena para condomínios pequenos?", a: "Sim. Mesmo condomínios com 20 a 40 unidades reduzem custo administrativo e tempo do síndico ao consolidar fornecedores em um único contrato mensal flexível." },
  { q: "Posso contratar facilities sem fidelidade?", a: "Sim. Trabalhamos com contratos mensais com renovação automática (sem multa) e também com atendimentos avulsos a partir de R$ 99,99 (até 30 min)." },
];

const BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Facilities", item: `${SITE}/facilities` },
    { "@type": "ListItem", position: 3, name: "O que é Facilities", item: `${SITE}${PATH}` },
  ],
};
const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const OQueEFacilities = () => (
  <FacilitiesPageShell
    path={PATH}
    title="O que é Facilities (Facility Management)? Guia 2026 | Mestre dos Serviços"
    description="Entenda o que é facilities (facility management), diferença entre hard e soft services, vantagens para condomínios, imobiliárias e empresas em Curitiba e RMC, e como contratar."
    keywords="o que é facilities, facility management, hard services, soft services, manutenção predial curitiba"
    schemas={[BREADCRUMB, FAQ_SCHEMA]}
  >
    <section className="bg-hero py-14 md:py-20">
      <div className="container max-w-4xl text-center">
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-secondary/20 flex items-center justify-center">
          <Briefcase className="h-7 w-7 text-secondary" />
        </div>
        <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
          O que é Facilities? Guia completo para 2026
        </h1>
        <p className="text-primary-foreground/85 text-lg">
          Facility Management é a gestão integrada de <strong>manutenção predial</strong> e
          <strong> serviços de apoio</strong> em um único fornecedor — com SLA, indicadores
          mensais e garantia escrita.
        </p>
      </div>
    </section>

    <section className="py-12 bg-background">
      <div className="container max-w-3xl prose prose-slate dark:prose-invert">
        <h2>Definição</h2>
        <p>
          <strong>Facilities</strong> (ou <em>facility management</em>, FM) é a disciplina que cuida
          de tudo o que mantém um imóvel funcionando — sistemas elétricos, hidráulicos, ar-condicionado,
          CFTV, alarmes, pintura, drywall, limpeza técnica, montagens e laudos legais — sob um único
          contrato. Em Curitiba e RMC, atendemos condomínios, imobiliárias, escritórios, clínicas e
          residências alto padrão.
        </p>

        <h2>Hard services x Soft services</h2>
        <ul>
          <li><strong>Hard services</strong>: elétrica predial, hidráulica, ar-condicionado/PMOC, CFTV, drywall, pintura técnica.</li>
          <li><strong>Soft services</strong>: limpeza técnica pós-obra, montagens internas, jardinagem leve, gestão de prestadores.</li>
        </ul>

        <h2>Quando contratar uma empresa de facilities</h2>
        <ul>
          <li>Síndicos cansados de tocar 6 fornecedores diferentes.</li>
          <li>Imobiliárias que precisam de vistoria + reparo + chave em mãos em até 3 dias úteis.</li>
          <li>Empresas e clínicas que querem PMOC, plantão e relatório mensal de chamados.</li>
          <li>Residências alto padrão que querem técnico fixo, sigilo e garantia estendida.</li>
        </ul>

        <h2>Como funciona o contrato</h2>
        <p>
          O modelo mais comum é o <strong>contrato mensal flexível</strong>: pacote de horas + plantão
          + manutenção preventiva, com renovação automática mensal e sem fidelidade. Para demandas
          pontuais, atendemos avulso a partir de R$ 99,99 (até 30 min) + execução sob orçamento
          pré-aprovado.
        </p>

        <h2>Garantias e conformidade</h2>
        <p>
          Trabalhamos conforme CDC e NBR 5410 (elétrica), NBR 5626 (hidráulica) e NBR 15575
          (desempenho/impermeabilização). Garantias publicadas de 1 a 30 anos por categoria —
          consulte a <Link to="/garantias">tabela de garantias</Link>.
        </p>
      </div>
    </section>

    <section className="py-12 bg-muted/30">
      <div className="container max-w-5xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
          Próximos passos
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { Icon: Building2, t: "Condomínios", to: "/facilities/condominios", d: "PMOC, plantão 24h, laudos NR-10/SPDA." },
            { Icon: Wrench, t: "Manutenção predial em Curitiba", to: "/facilities/manutencao-predial-curitiba", d: "Corretiva, preventiva e preditiva." },
            { Icon: Layers, t: "Zeladoria predial", to: "/facilities/zeladoria-predial-curitiba", d: "Áreas comuns, pequenos reparos e rotina." },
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
          <div className="mt-5">
            <B2BWhatsAppCTA segment="condominio" />
          </div>
        </div>
        <B2BCnpjQuickForm segment="condominio" surface="o_que_e_facilities" />
      </div>
    </section>

    <section className="py-12 bg-secondary">
      <div className="container text-center max-w-3xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
          Quer uma proposta personalizada?
        </h2>
        <p className="text-secondary-foreground/85 mb-5">
          Fale com um especialista B2B agora e descubra o pacote ideal para o seu ativo.
        </p>
        <div className="flex flex-col items-center gap-3">
          <B2BWhatsAppCTA segment="condominio" size="xl" noticeClassName="text-secondary-foreground/80" />
          <Link to="/facilities/abrir-chamado" className="text-sm text-secondary-foreground/90 underline">
            Ou abra um chamado estruturado →
          </Link>
        </div>
      </div>
    </section>
  </FacilitiesPageShell>
);

export default OQueEFacilities;