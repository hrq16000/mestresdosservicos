import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ShieldCheck, ClipboardList, HardDrive, Fan, ListChecks } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";
import EnterpriseHero from "@/components/enterprise/EnterpriseHero";
import EnterpriseSchemas from "@/components/enterprise/EnterpriseSchemas";
import BusinessTrustStrip from "@/components/enterprise/BusinessTrustStrip";
import BusinessContinuityPillars from "@/components/enterprise/BusinessContinuityPillars";
import BusinessInlineCTA from "@/components/enterprise/BusinessInlineCTA";
import PageTableOfContents from "@/components/PageTableOfContents";
import EditorialCallout from "@/components/EditorialCallout";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";

const TOC = [
  { id: "por-que", label: "Por que realizar" },
  { id: "pilares-preventiva", label: "O que é inspecionado" },
  { id: "fluxo-preventiva", label: "Fluxo do atendimento" },
  { id: "prioridades", label: "Matriz de prioridade" },
  { id: "limites-preventiva", label: "O que a preventiva não garante" },
  { id: "faq-preventiva", label: "Perguntas frequentes" },
];

const PILARES = [
  {
    icon: ClipboardList,
    title: "Inventário e contexto",
    items: ["Equipamentos em uso", "Usuários responsáveis", "Importância para a operação", "Histórico de falhas relatadas"],
    to: "/assistencia-tecnica-empresas-curitiba",
    linkLabel: "Ver o hub de assistência técnica para empresas",
  },
  {
    icon: HardDrive,
    title: "Armazenamento e desempenho",
    items: ["Espaço disponível", "Saúde observável do disco", "Memória instalada e em uso", "Tempo e itens de inicialização"],
    to: "/backup-dados",
    linkLabel: "Ver backup de dados",
  },
  {
    icon: Fan,
    title: "Limpeza e refrigeração",
    items: ["Acúmulo de poeira", "Ventilação do gabinete", "Temperatura observada em uso", "Necessidade de intervenção física"],
    to: "/servicos/montagem-de-pc",
    linkLabel: "Ver montagem e upgrade de computador",
  },
  {
    icon: ListChecks,
    title: "Riscos e prioridades",
    items: ["Recomendações registradas", "Criticidade de cada item", "Próximos passos sugeridos", "Itens não autorizados pela empresa"],
    to: "/suporte-tecnico",
    linkLabel: "Ver suporte técnico",
  },
];

const FLUXO = [
  "Levantamento dos equipamentos e do uso de cada um",
  "Inspeção presencial dos itens combinados",
  "Testes compatíveis com o equipamento e com a janela disponível",
  "Identificação dos riscos observados",
  "Definição de prioridades junto com a empresa",
  "Autorização do escopo e do valor antes de qualquer execução",
  "Intervenção apenas quando contratada",
  "Registro das recomendações que ficaram pendentes",
];

const PRIORIDADES = [
  { nivel: "Imediata", significado: "Risco de falha ou de perda de dados que exige avaliação antes de continuar o uso." },
  { nivel: "Programada", significado: "Correção recomendada dentro de um prazo planejado com a empresa." },
  { nivel: "Acompanhar", significado: "Item funcional hoje, mas que merece nova verificação na próxima visita." },
  { nivel: "Informativa", significado: "Melhoria possível, sem urgência técnica identificada." },
];

const FAQ = [
  {
    q: "A manutenção preventiva evita qualquer falha?",
    a: "Não. A inspeção planejada reduz riscos conhecidos e antecipa desgaste observável, mas falhas inesperadas continuam possíveis. Preventiva não substitui backup, práticas de segurança nem renovação de equipamentos.",
  },
  {
    q: "As peças estão incluídas na visita?",
    a: "Não. A inspeção identifica o que precisa de troca, e a peça é orçada separadamente. Nada é substituído sem autorização da empresa.",
  },
  {
    q: "Qual a diferença entre preventiva e manutenção de computador?",
    a: "A preventiva é uma rotina planejada de inspeção e redução de risco em vários equipamentos. A manutenção de computador é diagnóstico e reparo de um equipamento que já apresenta problema.",
  },
  {
    q: "Vocês fazem o backup durante a preventiva?",
    a: "Backup é uma disciplina separada, com escopo e responsabilidades próprias. Na preventiva verificamos se existe uma rotina e registramos o risco quando ela não existe.",
  },
  {
    q: "Como funciona o valor?",
    a: "O diagnóstico padrão é R$ 99,99 por até 30 minutos. Serviços com deslocamento e execução seguem o valor mínimo de R$ 300,00, sempre informado antes da execução autorizada.",
  },
  {
    q: "Preciso enviar fotos ou vídeos antes?",
    a: "Sim. O envio de fotos e vídeos pelo WhatsApp é obrigatório para iniciar qualquer atendimento — é o que permite avaliar os equipamentos e o ambiente antes do deslocamento.",
  },
];

const SITE = "https://www.mestredosservicos.com.br";
const PATH = "/servicos/manutencao-preventiva-empresas";

const ManutencaoPreventivaEmpresas = () => {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Manutenção preventiva de computadores para empresas",
    description:
      "Rotina planejada de inspeção de computadores empresariais em Curitiba: inventário, armazenamento, limpeza, riscos e prioridades registradas.",
    url: `${SITE}${PATH}`,
    provider: { "@type": "LocalBusiness", name: "Mestre dos Serviços", telephone: "+5541997452053" },
    areaServed: "Curitiba e Região Metropolitana",
  };

  return (
    <>
      <Helmet>
        <title>Manutenção Preventiva de Computadores para Empresas em Curitiba</title>
        <meta
          name="description"
          content="Manutenção preventiva de computadores empresariais em Curitiba: inspeção planejada, inventário, riscos, prioridades e recomendações registradas. WhatsApp (41) 99745-2053."
        />
        <link rel="canonical" href={`${SITE}${PATH}`} />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      </Helmet>
      <EnterpriseSchemas
        path={PATH}
        name="Manutenção preventiva de computadores para empresas em Curitiba"
        description="Inspeção planejada de computadores empresariais: inventário, armazenamento, limpeza, riscos observados e prioridades acordadas com a empresa."
        breadcrumbs={[
          { name: "Serviços", path: "/servicos" },
          { name: "Assistência técnica para empresas", path: "/assistencia-tecnica-empresas-curitiba" },
          { name: "Manutenção preventiva" },
        ]}
        faq={FAQ}
      />

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          <EnterpriseHero
            icon={ShieldCheck}
            eyebrow="Rotina planejada · Empresas em Curitiba"
            title="Manutenção preventiva de computadores para empresas"
            ctaService="Manutenção preventiva para empresas"
            ctaLabel="Descrever os equipamentos da empresa"
            breadcrumbs={[
              { label: "Início", to: "/" },
              { label: "Serviços", to: "/servicos" },
              { label: "Empresas", to: "/assistencia-tecnica-empresas-curitiba" },
              { label: "Manutenção preventiva" },
            ]}
            summary={
              <>
                <p>
                  Inspeção planejada dos computadores empresariais em Curitiba: levantamos os equipamentos,
                  verificamos o que é observável e registramos os riscos com prioridade acordada.
                </p>
                <p>
                  A preventiva reduz riscos conhecidos, mas <strong>não garante ausência de falhas</strong>.
                  O envio de fotos e vídeos pelo WhatsApp é obrigatório para iniciar o atendimento.
                </p>
              </>
            }
            trust={<BusinessTrustStrip tone="onDark" className="mt-8 text-left" />}
          />

          <div className="container max-w-4xl pt-8">
            <PageTableOfContents items={TOC} />
          </div>

          <section id="por-que" className="scroll-mt-24 py-14 bg-background">
            <div className="container max-w-4xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">Por que realizar a preventiva</h2>
              <p className="text-muted-foreground mb-4">
                Em empresa, a parada de um computador raramente afeta só um usuário. A inspeção planejada existe
                para antecipar desgaste observável, organizar o que precisa de correção e evitar que uma decisão
                técnica seja tomada no meio de uma urgência.
              </p>
              <p className="text-sm text-muted-foreground">
                Este serviço não se confunde com{" "}
                <Link to="/servicos/manutencao-de-computador" className="text-primary underline underline-offset-4">
                  manutenção de computador
                </Link>{" "}
                (diagnóstico e reparo de um equipamento com problema) nem com{" "}
                <Link to="/suporte-tecnico" className="text-primary underline underline-offset-4">
                  suporte técnico
                </Link>{" "}
                (atendimento de demandas do dia a dia).
              </p>
            </div>
          </section>

          <section id="pilares-preventiva" className="scroll-mt-24 py-14 bg-muted/40">
            <div className="container max-w-4xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">O que é inspecionado</h2>
              <BusinessContinuityPillars pillars={PILARES} />
            </div>
          </section>

          <section id="fluxo-preventiva" className="scroll-mt-24 py-14 bg-background">
            <div className="container max-w-4xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">Fluxo do atendimento preventivo</h2>
              <ol className="space-y-3 mb-8">
                {FLUXO.map((etapa, i) => (
                  <li key={etapa} className="flex gap-3 rounded-xl border border-border bg-card p-4">
                    <span className="font-display font-bold text-secondary shrink-0" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm text-foreground">{etapa}</span>
                  </li>
                ))}
              </ol>
              <EditorialCallout variant="autorizar" title="O que exige autorização separada">
                <p>
                  Nem toda recomendação é executada automaticamente. Peças, trocas e serviços adicionais são
                  orçados à parte, e backup é tratado como disciplina separada em{" "}
                  <Link to="/backup-dados" className="text-primary underline underline-offset-4">
                    backup de dados
                  </Link>
                  .
                </p>
              </EditorialCallout>
            </div>
          </section>

          <section id="prioridades" className="scroll-mt-24 py-14 bg-muted/40">
            <div className="container max-w-4xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">Matriz de prioridade</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <caption className="sr-only">Níveis de prioridade usados no registro das recomendações</caption>
                  <thead>
                    <tr className="border-b border-border">
                      <th scope="col" className="py-3 pr-4 text-sm font-semibold">Prioridade</th>
                      <th scope="col" className="py-3 text-sm font-semibold">Significado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRIORIDADES.map((p) => (
                      <tr key={p.nivel} className="border-b border-border/60 align-top">
                        <th scope="row" className="py-3 pr-4 text-sm font-semibold whitespace-nowrap">{p.nivel}</th>
                        <td className="py-3 text-sm text-muted-foreground">{p.significado}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                A prioridade orienta a decisão da empresa e não estabelece prazo automático de atendimento.
              </p>
              <BusinessInlineCTA
                className="mt-8"
                title="Quer mapear os equipamentos antes da próxima parada?"
                description="Descreva o parque de máquinas e envie fotos ou vídeos pelo WhatsApp — a mídia é obrigatória para iniciar o atendimento."
                label="Descrever os equipamentos da empresa"
                service="Manutenção preventiva para empresas"
              />
            </div>
          </section>

          <section id="limites-preventiva" className="scroll-mt-24 py-14 bg-background">
            <div className="container max-w-4xl space-y-4">
              <h2 className="font-display text-2xl md:text-3xl font-bold">O que a preventiva não garante</h2>
              <EditorialCallout variant="limites" title="Limite declarado">
                <p>
                  Manutenção preventiva reduz riscos, mas não elimina falhas inesperadas nem substitui backup,
                  segurança e renovação de equipamentos.
                </p>
              </EditorialCallout>
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  { t: "Inspeção", d: "Verificação do que é observável, com registro de recomendações." },
                  { t: "Limpeza", d: "Intervenção física combinada, quando o equipamento permite." },
                  { t: "Reparo", d: "Correção de um defeito já existente, orçada separadamente." },
                  { t: "Troca de peça", d: "Depende de disponibilidade, orçamento e autorização da empresa." },
                  { t: "Backup", d: "Disciplina separada, com escopo e responsáveis próprios." },
                  { t: "Suporte recorrente", d: "Atendimento de demandas ao longo do tempo, com escopo por escrito." },
                ].map((i) => (
                  <div key={i.t} className="rounded-xl border border-border bg-card p-4">
                    <h3 className="font-semibold mb-1">{i.t}</h3>
                    <p className="text-sm text-muted-foreground">{i.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="faq-preventiva" className="scroll-mt-24 py-14 bg-muted/40">
            <div className="container max-w-3xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
                Perguntas frequentes sobre manutenção preventiva
              </h2>
              <div className="space-y-4">
                {FAQ.map((f) => (
                  <div key={f.q} className="rounded-xl border border-border/50 bg-card p-5 shadow-card">
                    <h3 className="font-semibold mb-2">{f.q}</h3>
                    <p className="text-sm text-muted-foreground">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-14 bg-secondary">
            <div className="container text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
                Planejar a inspeção dos computadores da empresa
              </h2>
              <WhatsAppCTAButton
                placement="final"
                size="xl"
                label="Descrever os equipamentos da empresa"
                defaultService="Manutenção preventiva para empresas"
                defaultCity="Curitiba"
                noticeClassName="text-secondary-foreground/80"
              />
            </div>
          </section>
        </main>
        <PriceWhatsAppCTA />
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default ManutencaoPreventivaEmpresas;
