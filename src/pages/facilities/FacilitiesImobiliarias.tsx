import { Link } from "@/lib/router-compat";
import { Briefcase, Camera, ClipboardCheck, Key, PaintBucket, Wrench, CheckCircle2 } from "lucide-react";
import FacilitiesPageShell from "@/components/facilities/FacilitiesPageShell";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import B2BWhatsAppCTA from "@/components/B2BWhatsAppCTA";
import GarantiaBadge from "@/components/GarantiaBadge";

const SITE = "https://www.mestredosservicos.com.br";
const PATH = "/facilities/imobiliarias";

const ITENS = [
  { Icon: ClipboardCheck, t: "Vistoria de entrada/saída", d: "Laudo fotográfico georreferenciado com checklist por ambiente." },
  { Icon: Wrench, t: "Reparos pré-locação", d: "Pequenos reparos elétricos, hidráulicos e marido de aluguel em pacote." },
  { Icon: PaintBucket, t: "Pintura de retorno", d: "Massa nivelada e tinta lavável para devolver o imóvel pronto para nova locação." },
  { Icon: Camera, t: "Manutenção CFTV e portaria", d: "Reset de sistema, troca de senha, manutenção de fechadura eletrônica." },
  { Icon: Key, t: "Troca de fechaduras e segredo", d: "Por exigência da imobiliária ou do novo locatário, executado no mesmo dia." },
];

const FAQS = [
  { q: "Qual o prazo para deixar o imóvel pronto para nova locação?", a: "Pacote padrão de pequenos reparos + pintura de retoque entregue em até 3 dias úteis para imóveis até 80 m² em Curitiba. Imóveis maiores ou com reformas são orçados em até 24h." },
  { q: "Vocês entregam laudo fotográfico aceito pela imobiliária?", a: "Sim. Laudo em PDF com fotos datadas, descrição por ambiente, checklist de itens e assinatura digital. Compatível com sistemas das principais imobiliárias de Curitiba." },
  { q: "Atendem chave em mãos?", a: "Sim. Retirada e devolução de chave na imobiliária parceira, com protocolo assinado." },
  { q: "Existe contrato mensal para imobiliária?", a: "Sim. Trabalhamos com contrato mensal de SLA preferencial para imobiliárias com fluxo recorrente de chamados, com NFS-e mensal consolidada." },
];

const SEG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Facilities para Imobiliárias",
  serviceType: "Property Maintenance",
  url: `${SITE}${PATH}`,
  provider: { "@id": `${SITE}/#organization` },
  audience: { "@type": "BusinessAudience", audienceType: "Imobiliárias e administradores de locação" },
};
const BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Facilities", item: `${SITE}/facilities` },
    { "@type": "ListItem", position: 3, name: "Imobiliárias", item: `${SITE}${PATH}` },
  ],
};
const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const FacilitiesImobiliarias = () => (
  <FacilitiesPageShell
    path={PATH}
    title="Facilities para Imobiliárias em Curitiba | Vistoria, Reparos e Chave em Mãos"
    description="Vistoria de entrada/saída com laudo fotográfico, reparos pré-locação, pintura de retorno e troca de fechadura para imobiliárias em Curitiba e RMC. Imóvel pronto para nova locação em até 3 dias úteis."
    keywords="vistoria imóvel curitiba, reparos pré-locação, manutenção imobiliária, laudo fotográfico imóvel, pintura locação"
    schemas={[SEG_SCHEMA, BREADCRUMB, FAQ_SCHEMA]}
  >
    <section className="bg-hero py-14 md:py-20">
      <div className="container max-w-4xl text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-secondary/20 rounded-2xl flex items-center justify-center">
          <Briefcase className="h-8 w-8 text-secondary" />
        </div>
        <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
          Facilities para Imobiliárias em Curitiba
        </h1>
        <p className="text-primary-foreground/85 text-lg mb-5">
          Vistoria, reparos e pintura para devolver o imóvel pronto para nova locação em até 3 dias úteis.
          Laudo aceito por imobiliária e NFS-e consolidada.
        </p>
        <div className="flex justify-center">
          <WhatsAppCTAButton defaultService="Facilities Imobiliária" placement="hero" variant="hero" size="lg" noticeClassName="text-primary-foreground/70" />
        </div>
        <div className="mt-4 flex justify-center">
          <B2BWhatsAppCTA segment="imobiliaria" label="WhatsApp B2B (imobiliárias)" variant="outline" size="default" buttonClassName="w-full sm:w-auto whitespace-normal text-center border-primary-foreground/70 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground" noticeClassName="text-primary-foreground/80" />
        </div>
      </div>
    </section>

    <section className="py-12 bg-background">
      <div className="container max-w-5xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">Serviços incluídos</h2>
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
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-6">Garantia para o locatário entrante</h2>
        <div className="flex flex-wrap justify-center gap-3">
          <GarantiaBadge anos={1} cobertura="Reparos executados na entrega" />
          <GarantiaBadge anos={3} cobertura="Pintura profissional com nota" />
          <GarantiaBadge anos={5} cobertura="Trocas elétricas/hidráulicas novas" />
        </div>
        <p className="text-center text-sm text-foreground/65 mt-4">
          <Link to="/garantias" className="underline text-primary">Tabela completa de garantias</Link>.
        </p>
      </div>
    </section>

    <section className="py-12 bg-background">
      <div className="container max-w-5xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">Por que imobiliárias escolhem o Mestre dos Serviços</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            "Laudo digital georreferenciado",
            "Retirada e devolução de chave",
            "Pacote fechado por m²",
            "SLA preferencial para imobiliária",
            "Equipe multidisciplinar em um único fornecedor",
            "NFS-e consolidada mensal",
            "Sem fidelidade obrigatória",
            "Cobertura em Curitiba e RMC",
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
          Fale com nossa equipe B2B agora
        </h2>
        <p className="text-secondary-foreground/85 mb-5">
          A partir de R$ 99,99 a visita técnica. Pacotes mensais para imobiliárias.
        </p>
        <div className="flex justify-center">
          <B2BWhatsAppCTA segment="imobiliaria" size="xl" noticeClassName="text-secondary-foreground/80" />
        </div>
      </div>
    </section>
  </FacilitiesPageShell>
);

export default FacilitiesImobiliarias;