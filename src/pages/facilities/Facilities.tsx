import { Link } from "@/lib/router-compat";
import {
  Building2, ShieldCheck, Wrench, Zap, Droplets, PaintBucket, Wind, Camera, Sofa, Sparkles,
  CheckCircle2, Users, Briefcase, Home,
} from "lucide-react";
import FacilitiesPageShell from "@/components/facilities/FacilitiesPageShell";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import GarantiaBadge from "@/components/GarantiaBadge";
import B2BWhatsAppCTA from "@/components/B2BWhatsAppCTA";
import B2BQuickForm from "@/components/facilities/B2BQuickForm";

const SITE = "https://www.mestredosservicos.com.br";
const PATH = "/facilities";
const URL = `${SITE}${PATH}`;

const HARD = [
  { Icon: Zap, label: "Elétrica predial", to: "/eletrica" },
  { Icon: Droplets, label: "Hidráulica predial", to: "/hidraulica" },
  { Icon: Wind, label: "Ar-condicionado e PMOC", to: "/ar-condicionado" },
  { Icon: Camera, label: "CFTV e segurança", to: "/cftv" },
  { Icon: PaintBucket, label: "Pintura e revestimentos", to: "/pintura" },
  { Icon: Wrench, label: "Manutenção corretiva e preventiva", to: "/marido-de-aluguel" },
];
const SOFT = [
  { Icon: Sparkles, label: "Limpeza técnica pós-obra", to: "/contato" },
  { Icon: Sofa, label: "Montagem e mudanças internas", to: "/montagem-moveis" },
  { Icon: ShieldCheck, label: "Laudos NR-10 / NR-13 / SPDA", to: "/garantias" },
  { Icon: Building2, label: "Gestão de prestadores", to: "/hub-prestadores" },
];

const SEGMENTOS = [
  { Icon: Building2, label: "Condomínios", to: "/facilities/condominios", desc: "Síndicos, administradoras, PMOC, plantão e SLA mensal." },
  { Icon: Briefcase, label: "Imobiliárias", to: "/facilities/imobiliarias", desc: "Vistoria, laudo fotográfico e reparos pré-locação." },
  { Icon: Home, label: "Alto padrão", to: "/facilities/alto-padrao", desc: "Residências premium, sigilo e profissionais selecionados." },
  { Icon: Users, label: "Empresas e clínicas", to: "/contato", desc: "Lojas, escritórios e clínicas — corretiva e preventiva." },
];

const FAQS = [
  {
    q: "O que é uma empresa de facilities?",
    a: "Empresa de facilities (ou facility management) é a que centraliza a gestão de manutenção predial e serviços de apoio — elétrica, hidráulica, ar-condicionado, limpeza técnica, CFTV, montagens e mais — em um único contrato. Reduz custo administrativo do gestor e padroniza qualidade, SLA e garantia.",
  },
  {
    q: "Vocês atendem condomínios em Curitiba?",
    a: "Sim. Atendemos condomínios residenciais e comerciais em Curitiba e RMC (São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara) em modelo avulso ou contrato mensal com SLA e plantão 24h.",
  },
  {
    q: "Existe fidelidade obrigatória?",
    a: "Não. Diferente de grandes terceirizadoras, trabalhamos com contratos mensais flexíveis (renovação automática mensal) ou atendimentos avulsos. O gestor decide o modelo que faz sentido para o ativo.",
  },
  {
    q: "Qual é o valor mínimo de visita técnica B2B?",
    a: "A partir de R$ 99,99 por até 30 minutos. Para visita técnica com execução: mínimo de R$ 99,99 (valor da visita) + valor do serviço executado, sempre orçado e pré-aprovado antes da execução, conforme nossos Termos de Orçamento.",
  },
  {
    q: "Quais garantias vocês oferecem em obras prediais?",
    a: "1 ano para reparos pontuais, 3 anos para serviços técnicos, 5 anos para instalações elétricas e hidráulicas novas (NBR 5410 e 5626), 15 anos para impermeabilização (NBR 15575) e até 30 anos para sistemas estruturais executados via engenheiros parceiros com ART (CREA-PR).",
  },
  {
    q: "Vocês emitem nota fiscal para empresas?",
    a: "Sim. Emitimos NFS-e e atendemos administradoras de condomínio, imobiliárias e empresas em geral com faturamento mensal consolidado.",
  },
];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Facilities, Manutenção Predial e Gestão de Serviços",
  serviceType: "Facility Management",
  url: URL,
  provider: { "@id": `${SITE}/#organization` },
  audience: { "@type": "BusinessAudience", audienceType: "Síndicos, administradoras de condomínios, imobiliárias e empresas" },
  areaServed: [
    { "@type": "City", name: "Curitiba" },
    { "@type": "City", name: "São José dos Pinhais" },
    { "@type": "City", name: "Pinhais" },
    { "@type": "City", name: "Colombo" },
    { "@type": "City", name: "Araucária" },
    { "@type": "City", name: "Campo Largo" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Hard e Soft Services",
    itemListElement: [...HARD, ...SOFT].map((s, i) => ({
      "@type": "Offer",
      position: i + 1,
      itemOffered: { "@type": "Service", name: s.label, url: `${SITE}${s.to}` },
    })),
  },
  offers: {
    "@type": "Offer",
    priceCurrency: "BRL",
    availability: "https://schema.org/InStock",
    priceSpecification: {
      "@type": "PriceSpecification",
      minPrice: "99.99",
      priceCurrency: "BRL",
      description: "Visita técnica mínima: R$ 99,99 (até 30 min) + valor do serviço executado",
    },
  },
};

const BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Facilities", item: URL },
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const Facilities = () => (
  <FacilitiesPageShell
    path={PATH}
    title="Facilities, Manutenção Predial e Gestão de Serviços em Curitiba | Mestre dos Serviços"
    description="Empresa de facilities em Curitiba e RMC: manutenção predial, PMOC, zeladoria, plantão 24h, laudos e gestão de serviços para condomínios, imobiliárias e empresas. Hard + Soft Services com SLA, nota fiscal e garantia escrita."
    keywords="facilities curitiba, manutenção predial curitiba, empresa de facilities, gestão predial, zeladoria curitiba, PMOC, condomínio, imobiliária"
    schemas={[SERVICE_SCHEMA, BREADCRUMB, FAQ_SCHEMA]}
  >
    {/* Hero */}
    <section className="bg-hero py-16 md:py-24">
      <div className="container max-w-4xl text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-semibold mb-4">
          <Briefcase className="h-4 w-4" /> B2B • Condomínios • Imobiliárias • Empresas
        </div>
        <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
          Facilities e Manutenção Predial em Curitiba e Região Metropolitana
        </h1>
        <p className="text-primary-foreground/85 text-lg mb-6">
          One-stop shop de serviços técnicos para <strong>condomínios, imobiliárias e empresas</strong>:
          elétrica, hidráulica, ar-condicionado, CFTV, pintura, drywall, montagens, laudos e plantão.
          Tudo em um único fornecedor — com SLA, NFS-e e garantia escrita por categoria.
        </p>
        <p className="text-secondary font-semibold mb-6">
          A partir de R$ 99,99 (até 30 min) · Visita técnica + serviço sob orçamento pré-aprovado
        </p>
        <div className="flex justify-center">
          <WhatsAppCTAButton
            defaultService="Facilities / Manutenção Predial B2B"
            placement="hero"
            variant="hero"
            size="lg"
            noticeClassName="text-primary-foreground/70"
          />
        </div>
        <div className="mt-4 flex justify-center px-4">
          <B2BWhatsAppCTA
            segment="condominio"
            label="WhatsApp B2B (síndicos e imobiliárias)"
            variant="outline"
            size="default"
            className="w-full sm:w-auto"
            buttonClassName="w-full sm:w-auto whitespace-normal text-center border-primary-foreground/70 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground"
            noticeClassName="text-primary-foreground/80"
          />
        </div>
      </div>
    </section>

    {/* Diferenciais B2B */}
    <section className="py-12 bg-background">
      <div className="container max-w-5xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
          Por que somos a melhor escolha vs. grandes terceirizadoras
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { t: "Preço transparente", d: "Tabela publicada a partir de R$ 99,99. Sem surpresa, sem letra miúda." },
            { t: "Sem fidelidade obrigatória", d: "Atendimento avulso ou contrato mensal flexível — você escolhe." },
            { t: "WhatsApp em minutos", d: "Atendimento humano, sem URA, com técnico designado por chamado." },
            { t: "Equipe multidisciplinar", d: "Elétrica, hidráulica, refrigeração, pintura, CFTV e mais em um só fornecedor." },
            { t: "Garantia escrita", d: "1 a 30 anos por categoria, com nota fiscal e termo entregue ao gestor." },
            { t: "Cobertura local total", d: "Curitiba e toda a RMC. Plantão 24h para emergências contratadas." },
          ].map((b) => (
            <div key={b.t} className="rounded-xl border border-border/60 bg-card p-5">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="h-5 w-5 text-secondary" />
                <h3 className="font-semibold text-foreground">{b.t}</h3>
              </div>
              <p className="text-sm text-foreground/75">{b.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Segmentos */}
    <section className="py-12 bg-muted/30">
      <div className="container max-w-5xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-2">Segmentos que atendemos</h2>
        <p className="text-center text-foreground/80 mb-8">Soluções desenhadas para cada perfil de cliente B2B.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SEGMENTOS.map(({ Icon, label, to, desc }) => (
            <Link
              key={to}
              to={to}
              className="group rounded-xl border border-border bg-card p-5 hover:border-primary/50 hover:shadow-md transition"
            >
              <div className="w-10 h-10 mb-3 rounded-lg bg-secondary/15 text-primary flex items-center justify-center">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-display font-bold text-foreground group-hover:text-primary mb-1">{label}</h3>
              <p className="text-sm text-foreground/70">{desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* Hard x Soft */}
    <section className="py-12 bg-background">
      <div className="container max-w-5xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">Catálogo de serviços</h2>
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-xl border border-border/60 bg-card p-6">
            <h3 className="font-display text-xl font-bold mb-1">Hard Services</h3>
            <p className="text-sm text-foreground/80 mb-4">Manutenção técnica que envolve sistemas físicos do imóvel.</p>
            <ul className="space-y-2">
              {HARD.map(({ Icon, label, to }) => (
                <li key={to}>
                  <Link to={to} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition text-foreground/85 hover:text-primary">
                    <Icon className="h-4 w-4 text-secondary" />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-border/60 bg-card p-6">
            <h3 className="font-display text-xl font-bold mb-1">Soft Services</h3>
            <p className="text-sm text-foreground/80 mb-4">Serviços de apoio e operação do ativo.</p>
            <ul className="space-y-2">
              {SOFT.map(({ Icon, label, to }) => (
                <li key={to}>
                  <Link to={to} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition text-foreground/85 hover:text-primary">
                    <Icon className="h-4 w-4 text-secondary" />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>

    {/* Garantias */}
    <section className="py-12 bg-muted/30">
      <div className="container max-w-5xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-3">
          Garantias publicadas por categoria
        </h2>
        <p className="text-center text-foreground/80 mb-8">
          Transparência total. Veja a <Link to="/garantias" className="underline text-primary">tabela completa</Link>.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <GarantiaBadge anos={1} cobertura="Reparos pontuais" />
          <GarantiaBadge anos={3} cobertura="Serviços técnicos" />
          <GarantiaBadge anos={5} cobertura="Instalações novas" />
          <GarantiaBadge anos={15} cobertura="Impermeabilização" />
          <GarantiaBadge anos={30} cobertura="Estrutural via engenheiro" />
        </div>
        <p className="text-center text-xs text-foreground/80 mt-4 max-w-3xl mx-auto">
          <strong>Importante:</strong> garantias estendidas (5, 15 e 30 anos) são válidas
          somente com <Link to="/facilities/checklist-pmoc" className="underline text-primary">contrato de manutenção preventiva</Link> ativo,
          conforme termo entregue ao cliente. <Link to="/facilities/garantia-15-anos" className="underline text-primary">15 anos</Link> · <Link to="/facilities/garantia-30-anos" className="underline text-primary">30 anos</Link>.
        </p>
      </div>
    </section>

    {/* FAQ */}
    <section className="py-12 bg-background">
      <div className="container max-w-3xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">Perguntas frequentes B2B</h2>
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

    {/* Form B2B + links de pilares */}
    <section className="py-12 bg-muted/30" id="orcamento-b2b">
      <div className="container max-w-5xl grid lg:grid-cols-2 gap-8 items-start">
        <div>
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
            Solicite um orçamento B2B
          </h2>
          <p className="text-foreground/80 mb-4">
            Preencha os dados da sua empresa, condomínio ou administradora e nós abrimos o WhatsApp
            B2B com seu protocolo já gerado. Resposta humana em minutos, das 8h às 22h.
          </p>
          <ul className="space-y-2 text-sm text-foreground/80">
            <li>• <Link to="/facilities/o-que-e-facilities" className="underline text-primary">O que é facilities?</Link> — guia completo</li>
            <li>• <Link to="/facilities/manutencao-predial-curitiba" className="underline text-primary">Manutenção predial em Curitiba</Link> — corretiva, preventiva e preditiva</li>
            <li>• <Link to="/facilities/zeladoria-predial-curitiba" className="underline text-primary">Zeladoria predial</Link> — rotina operacional e relatório</li>
            <li>• <Link to="/facilities/abrir-chamado" className="underline text-primary">Funil estruturado B2B</Link> — chamado com SLA e protocolo</li>
          </ul>
        </div>
        <B2BQuickForm segment="condominio" surface="facilities_hub" />
      </div>
    </section>

    {/* CTA final */}
    <section className="py-12 bg-secondary">
      <div className="container text-center max-w-3xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
          Pronto para padronizar a manutenção do seu ativo?
        </h2>
        <p className="text-secondary-foreground/85 mb-5">
          Fale com um especialista B2B agora e receba uma proposta personalizada.
        </p>
        <div className="flex flex-col items-center gap-3">
          <B2BWhatsAppCTA segment="condominio" size="xl" noticeClassName="text-secondary-foreground/80" />
          <Link to="/facilities/checklist-pmoc" className="text-sm text-secondary-foreground/90 underline">
            Ou baixe o checklist PMOC + orçamento rápido →
          </Link>
        </div>
      </div>
    </section>
  </FacilitiesPageShell>
);

export default Facilities;