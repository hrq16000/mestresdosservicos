import { Link } from "@/lib/router-compat";
import { Building2, CheckCircle2, Wind, Zap, Droplets, ShieldCheck, Bell, FileText } from "lucide-react";
import FacilitiesPageShell from "@/components/facilities/FacilitiesPageShell";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import GarantiaBadge from "@/components/GarantiaBadge";
import B2BWhatsAppCTA from "@/components/B2BWhatsAppCTA";

const SITE = "https://www.mestredosservicos.com.br";
const PATH = "/facilities/condominios";

const ITENS = [
  { Icon: Wind, t: "PMOC de ar-condicionado", d: "Plano de Manutenção, Operação e Controle exigido pela Lei 13.589/2018 para ambientes coletivos." },
  { Icon: Zap, t: "Manutenção elétrica predial", d: "Quadros, áreas comuns, iluminação de garagem, casa de máquinas, gerador e nobreak." },
  { Icon: Droplets, t: "Hidráulica e bombas", d: "Pressurizador, hidrojateamento de coluna, caixa d'água e detecção de vazamento." },
  { Icon: Bell, t: "CFTV, interfone e alarme", d: "Manutenção preventiva de câmeras, NVR, portaria remota e cerca elétrica." },
  { Icon: FileText, t: "Laudos técnicos", d: "NR-10, SPDA, AVCB e relatórios para administradora e seguradora." },
  { Icon: ShieldCheck, t: "Plantão 24h sob contrato", d: "Tempo de resposta acordado em SLA por gravidade da ocorrência." },
];

const FAQS = [
  { q: "Vocês emitem nota para administradora?", a: "Sim. NFS-e em nome do condomínio com retenções aplicáveis e relatório mensal de chamados." },
  { q: "Qual o SLA para emergência em condomínio?", a: "Em contratos com plantão 24h, atendimento de classe crítica (sem energia, alagamento, elevador parado vinculado a fornecimento elétrico) em até 2 horas em Curitiba e até 4 horas na RMC." },
  { q: "Vocês fazem PMOC?", a: "Sim. Elaboração e execução do PMOC conforme Lei 13.589/2018, com responsável técnico, planilhas mensais e laudo anual." },
  { q: "Atendem condomínios pequenos (até 20 unidades)?", a: "Sim. Trabalhamos com pacotes mensais escaláveis a partir de planos enxutos para condomínios menores." },
];

const SEG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Facilities para Condomínios",
  serviceType: "Facility Management para Condomínios",
  url: `${SITE}${PATH}`,
  provider: { "@id": `${SITE}/#organization` },
  audience: { "@type": "BusinessAudience", audienceType: "Síndicos e administradoras de condomínio" },
  areaServed: [
    { "@type": "City", name: "Curitiba" },
    { "@type": "City", name: "São José dos Pinhais" },
    { "@type": "City", name: "Pinhais" },
    { "@type": "City", name: "Colombo" },
    { "@type": "City", name: "Araucária" },
    { "@type": "City", name: "Campo Largo" },
  ],
};
const BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Facilities", item: `${SITE}/facilities` },
    { "@type": "ListItem", position: 3, name: "Condomínios", item: `${SITE}${PATH}` },
  ],
};
const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const FacilitiesCondominios = () => (
  <FacilitiesPageShell
    path={PATH}
    title="Facilities para Condomínios em Curitiba | PMOC, Plantão 24h e Manutenção Predial"
    description="Manutenção predial e gestão de facilities para condomínios em Curitiba e RMC. PMOC, elétrica, hidráulica, CFTV, plantão 24h, laudos NR-10 e SPDA. Contrato mensal flexível, NFS-e e SLA por gravidade."
    keywords="facilities condomínio curitiba, manutenção predial condomínio, PMOC curitiba, plantão 24h condomínio, síndico curitiba"
    schemas={[SEG_SCHEMA, BREADCRUMB, FAQ_SCHEMA]}
  >
    <section className="bg-hero py-14 md:py-20">
      <div className="container max-w-4xl text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-secondary/20 rounded-2xl flex items-center justify-center">
          <Building2 className="h-8 w-8 text-secondary" />
        </div>
        <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
          Facilities para Condomínios em Curitiba e RMC
        </h1>
        <p className="text-primary-foreground/85 text-lg mb-5">
          Um único fornecedor para PMOC, elétrica, hidráulica, CFTV, plantão 24h e laudos. Reduz custo
          administrativo, padroniza qualidade e dá ao síndico relatório mensal de chamados.
        </p>
        <div className="flex justify-center">
          <WhatsAppCTAButton defaultService="Facilities Condomínio" placement="hero" variant="hero" size="lg" noticeClassName="text-primary-foreground/70" />
        </div>
        <div className="mt-4 flex justify-center">
          <B2BWhatsAppCTA segment="condominio" label="WhatsApp B2B dedicado a síndicos" variant="outline" size="default" buttonClassName="w-full sm:w-auto whitespace-normal text-center border-primary-foreground/70 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground" noticeClassName="text-primary-foreground/80" />
        </div>
      </div>
    </section>

    <section className="py-12 bg-background">
      <div className="container max-w-5xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">O que entra no contrato</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ITENS.map(({ Icon, t, d }) => (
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
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-6">Garantias publicadas</h2>
        <div className="flex flex-wrap justify-center gap-3">
          <GarantiaBadge anos={1} cobertura="Reparos rápidos" />
          <GarantiaBadge anos={5} cobertura="Instalações novas (NBR 5410/5626)" />
          <GarantiaBadge anos={15} cobertura="Impermeabilização de laje (NBR 15575)" />
        </div>
        <p className="text-center text-sm text-foreground/65 mt-4">
          <Link to="/garantias" className="underline text-primary">Veja todas as garantias por categoria.</Link>
        </p>
        <p className="text-center text-xs text-foreground/65 mt-2 max-w-2xl mx-auto">
          <strong>Atenção:</strong> as garantias estendidas (5/15 anos) dependem de
          <Link to="/facilities/checklist-pmoc" className="underline text-primary"> contrato de manutenção preventiva</Link> ativo.
        </p>
      </div>
    </section>

    <section className="py-12 bg-background">
      <div className="container max-w-5xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">Diferenciais para o síndico</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            "Relatório mensal de chamados",
            "NFS-e e retenções em ordem",
            "Plantão 24h sob contrato",
            "Sem fidelidade obrigatória",
            "Equipe própria + parceiros homologados",
            "Atendimento humano via WhatsApp",
            "Cobertura em toda RMC",
            "Preço a partir de R$ 99,99 por visita",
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
          Receba uma proposta para o seu condomínio
        </h2>
        <p className="text-secondary-foreground/85 mb-5">
          A partir de R$ 99,99 a visita técnica. Contrato mensal sob medida.
        </p>
        <div className="flex flex-col items-center gap-3">
          <B2BWhatsAppCTA segment="condominio" size="xl" noticeClassName="text-secondary-foreground/80" />
          <Link to="/facilities/checklist-pmoc" className="text-sm text-secondary-foreground/90 underline">
            Baixar checklist PMOC + orçamento rápido →
          </Link>
          <Link to="/facilities/cases" className="text-sm text-secondary-foreground/90 underline">
            Ver cases (antes/depois) em Curitiba e SJP →
          </Link>
        </div>
      </div>
    </section>
  </FacilitiesPageShell>
);

export default FacilitiesCondominios;