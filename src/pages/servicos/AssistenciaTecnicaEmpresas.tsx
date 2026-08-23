import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { Building2, FolderLock, Users, CalendarClock, MonitorCog, Repeat, ShieldAlert, ClipboardCheck, ListChecks, MonitorSmartphone, Wifi, ShieldCheck, Headphones, Map } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import PageTableOfContents from "@/components/PageTableOfContents";
import EnterpriseHero from "@/components/enterprise/EnterpriseHero";
import BusinessTrustStrip from "@/components/enterprise/BusinessTrustStrip";
import BusinessContinuityPillars from "@/components/enterprise/BusinessContinuityPillars";
import BusinessServiceMap from "@/components/enterprise/BusinessServiceMap";
import BusinessInlineCTA from "@/components/enterprise/BusinessInlineCTA";
import SupportModelComparison from "@/components/enterprise/SupportModelComparison";

const PILARES = [
  {
    icon: MonitorSmartphone,
    title: "Computadores e usuários",
    items: ["Lentidão e travamentos no expediente", "Falhas e configurações de estações", "Suporte ao usuário no dia a dia"],
    to: "/suporte-tecnico",
    linkLabel: "Ver suporte técnico",
  },
  {
    icon: Wifi,
    title: "Redes e conectividade",
    items: ["Wi-Fi e estabilidade da conexão", "Impressoras em rede e compartilhamento", "Comunicação entre estações"],
    to: "/rede-wifi",
    linkLabel: "Ver redes e Wi-Fi",
  },
  {
    icon: ShieldCheck,
    title: "Prevenção e continuidade",
    items: ["Verificação de backup e riscos", "Manutenção preventiva do parque", "Organização e recomendações"],
    to: "/backup-dados",
    linkLabel: "Ver backup de dados",
  },
  {
    icon: Headphones,
    title: "Atendimento remoto e presencial",
    items: ["Triagem com fotos e vídeos", "Escolha da modalidade conforme o caso", "Limites informados antes da execução"],
    to: "/suporte-tecnico",
    linkLabel: "Ver como funciona o atendimento",
  },
];

const MAPA_SERVICOS = [
  { to: "/suporte-tecnico", label: "Suporte técnico", description: "Chamados de computador, sistema, rede e impressão." },
  { to: "/manutencao-notebook", label: "Manutenção de computadores", description: "Limpeza, troca de peças e reinstalação do parque." },
  { to: "/backup-dados", label: "Backup de dados", description: "Verificação de rotina e organização de arquivos." },
  { to: "/rede-wifi", label: "Redes e Wi-Fi", description: "Rede, impressoras e periféricos compartilhados." },
  { to: "/upgrade-hardware", label: "Upgrade de SSD e memória", description: "Ganho de desempenho em máquinas antigas." },
  { to: "/servicos/montagem-de-pc", label: "Montagem de workstation", description: "Máquina dimensionada pelo requisito do programa." },
  { to: "/facilities", label: "Facilities e manutenção predial", description: "Demandas prediais além da informática." },
];

const SITE = "https://www.mestredosservicos.com.br";
const URL = `${SITE}/assistencia-tecnica-empresas-curitiba`;

const trilhas = [
  {
    icon: FolderLock,
    t: "Escritórios que trabalham com arquivos sensíveis",
    d: "Estações de trabalho, digitalização, organização e backup de arquivos, múltiplos monitores, rede estável para reuniões e videoconferências, atendimento remoto e continuidade em períodos com prazos importantes.",
    limites:
      "Não prestamos suporte funcional a sistemas ou portais mantidos por terceiros. Certificado digital já emitido pode ser instalado e configurado; emissão, renovação e validação são da autoridade certificadora contratada por você.",
  },
  {
    icon: Users,
    t: "Recepções e postos de atendimento ao público",
    d: "Computador da recepção, impressora em rede, Wi-Fi, acesso a arquivos compartilhados, câmera e áudio para chamadas, acesso a sistemas de terceiros e continuidade do posto de atendimento.",
    limites:
      "O suporte de informática não inclui manutenção de equipamentos médicos, laboratoriais ou outros dispositivos especializados.",
  },
  {
    icon: CalendarClock,
    t: "Operações com períodos de fechamento e prazos",
    d: "Aumento temporário de uso, vários programas abertos ao mesmo tempo, impressão em volume, armazenamento, revisão de backup, estações mais rápidas, acesso remoto e planejamento preventivo antes do pico.",
    limites:
      "Não prometemos suporte especializado a software contábil, fiscal ou de gestão. Atuamos em máquina, sistema operacional, rede, impressão e backup — o erro interno do sistema é do fornecedor.",
  },
  {
    icon: MonitorCog,
    t: "Profissionais que usam arquivos e programas exigentes",
    d: "Estações de trabalho dimensionadas por requisito, memória, armazenamento, múltiplos monitores, refrigeração adequada, rede para arquivos grandes e montagem de workstation.",
    limites:
      "Não citamos desempenho garantido em software específico. A configuração parte do requisito oficial publicado pelo fabricante do programa e do tipo de projeto.",
  },
];

const registrarAntes = [
  "Equipamento afetado (identificação ou local)",
  "Usuário afetado e quantas pessoas estão paradas",
  "Horário aproximado em que o problema começou",
  "Mensagem de erro exata (foto da tela ajuda)",
  "Programa ou serviço envolvido",
  "Alteração recente: atualização, troca de peça, mudança de rede",
  "Impacto na operação e se há prazo em risco",
  "Se o acesso remoto é possível no momento",
  "Se existe backup e quando foi verificado pela última vez",
  "Quem autoriza alterações no equipamento",
  "Contato do fornecedor do sistema, quando o erro for dele",
];

const naoEnviar = [
  "Senha de qualquer sistema",
  "Código de autenticação em duas etapas",
  "Dados bancários",
  "Arquivos confidenciais de clientes",
  "Documento pessoal",
  "Acesso administrativo sem necessidade comprovada",
];

const responsabilidades = [
  {
    t: "Responsabilidade da empresa",
    itens: [
      "Possuir licença legítima dos sistemas usados",
      "Indicar quem autoriza alterações",
      "Manter acesso ao e-mail de recuperação",
      "Preservar os códigos de autenticação",
      "Conhecer e acionar o fornecedor do sistema",
      "Informar restrições internas e políticas de acesso",
      "Manter backup e não compartilhar senha sem necessidade",
    ],
  },
  {
    t: "Responsabilidade do técnico",
    itens: [
      "Solicitar apenas o acesso necessário",
      "Explicar o procedimento antes de executar",
      "Evitar armazenar credenciais",
      "Encerrar as sessões ao fim do atendimento",
      "Não alterar configuração além do autorizado",
      "Registrar limitações encontradas",
      "Orientar o contato com o fornecedor quando o problema for externo",
    ],
  },
  {
    t: "Responsabilidade do fornecedor externo",
    itens: [
      "Licença e disponibilidade da plataforma",
      "Servidor, atualização e correção de erro interno",
      "Recuperação de conta e regras de autenticação",
      "Suporte funcional ao próprio sistema",
      "Integrações e documentação oficial",
    ],
  },
];

const contextos = [
  "Máquina lenta ou travando durante o expediente",
  "Internet e Wi-Fi instáveis em sala de reunião ou recepção",
  "Impressora ou multifuncional saindo da rede",
  "Backup inexistente ou nunca testado",
  "Computador novo para configurar e migrar dados",
  "Upgrade de SSD/RAM em parque antigo",
  "Cabeamento desorganizado e pontos de rede faltando",
  "Suporte remoto rápido para travas do dia a dia",
];

const modelos = [
  {
    t: "Atendimento avulso",
    como: "Você abre o chamado pelo WhatsApp com fotos e vídeos, recebemos, diagnosticamos e informamos o orçamento antes de executar.",
    inclui: [
      "Diagnóstico padrão de R$ 99,99 (até 30 min)",
      "Valor mínimo de serviço de R$ 300,00",
      "Orçamento aprovado antes de qualquer execução",
      "Relatório simples do que foi feito",
    ],
  },
  {
    t: "Atendimento recorrente",
    como: "Rotina combinada de visitas e suporte remoto, com prioridade de fila e histórico do parque de equipamentos.",
    inclui: [
      "Janela de atendimento acordada em contrato",
      "Verificação periódica de backup, rede e máquinas",
      "Histórico por equipamento e por chamado",
      "Escopo e valores fechados por escrito antes do início",
    ],
  },
];

const limites = [
  "Não prometemos disponibilidade 24/7 nem SLA que não esteja escrito no contrato.",
  "Não damos suporte funcional a sistemas de terceiros (ERP, prontuário, sistema fiscal, plataformas na nuvem).",
  "Não instalamos software sem licença comprovada.",
  "Não fazemos reparo eletrônico em nível de componente no local — esse serviço vai para bancada especializada.",
  "Não realizamos reparo mecânico de impressoras e periféricos; atendemos esses aparelhos como dispositivos em rede.",
  "Não assumimos responsabilidade por dados sem rotina de backup validada previamente com você.",
];

const terceiros = [
  {
    t: "Acesso remoto",
    d: "Só acessamos com autorização explícita, em sessão iniciada por você e com ferramenta acordada. A sessão é encerrada ao fim do atendimento e não mantemos acesso permanente sem contrato que preveja isso.",
  },
  {
    t: "Contas e sistemas de terceiros",
    d: "Quando o atendimento exige entrar em um sistema seu ou de fornecedor, a credencial é digitada por você ou por um responsável da empresa. Não armazenamos senhas e não criamos usuários em seu nome.",
  },
  {
    t: "Certificados digitais",
    d: "Instalamos e configuramos certificado A1/A3 já emitido, além de leitor e token. Emissão, renovação e validação são feitas pela autoridade certificadora contratada por você.",
  },
  {
    t: "Dados e sigilo",
    d: "Trabalhamos com o mínimo de acesso necessário. Arquivos de cliente não são copiados para fora do ambiente da empresa, salvo migração autorizada por escrito.",
  },
];

const faq = [
  {
    q: "Quais informações devo registrar antes de pedir suporte?",
    a: "Equipamento e usuário afetados, horário do início do problema, mensagem de erro, programa envolvido, alteração recente, impacto na operação, se o acesso remoto é possível, se existe backup e quem autoriza alterações. Senhas e códigos de autenticação não devem ser enviados por mensagem.",
  },
  {
    q: "Vocês atendem escritórios de diferentes segmentos?",
    a: "Sim, atendemos empresas de segmentos variados com suporte de infraestrutura: computadores, rede, impressão, arquivos e backup. Não nos apresentamos como especialistas setoriais — o segmento aparece apenas como contexto operacional do atendimento.",
  },
  {
    q: "Vocês prestam suporte a qualquer sistema empresarial?",
    a: "Não. Atuamos no computador, na conectividade, na instalação do cliente do sistema e no registro do erro. Correção de código, liberação de licença, redefinição de credencial de terceiro e indisponibilidade da plataforma são do fornecedor responsável.",
  },
  {
    q: "O técnico precisa conhecer minha senha?",
    a: "Não. A credencial é digitada por você ou por um responsável da empresa. Não armazenamos senhas e o acesso ao computador não garante acesso ou correção de sistemas mantidos por terceiros.",
  },
  {
    q: "Vocês emitem ou renovam certificado digital?",
    a: "Não. Emissão, renovação e validação de certificado digital são feitas pela autoridade certificadora que você contrata. Nós instalamos e configuramos o certificado A1/A3 já emitido, o leitor, o token e o acesso aos portais.",
  },
  {
    q: "Vocês dão suporte ao meu ERP, prontuário ou sistema fiscal?",
    a: "Damos suporte de infraestrutura: máquina, sistema operacional, rede, impressão, backup e instalação do cliente do sistema. Dúvida funcional, erro interno do software e parametrização são do fornecedor do sistema.",
  },
  {
    q: "Como funciona o acesso remoto?",
    a: "A sessão é sempre iniciada por você, com ferramenta combinada e autorização explícita. Não mantemos acesso permanente sem contrato que preveja isso, e a sessão é encerrada no fim do atendimento.",
  },
  {
    q: "Quem digita as senhas dos sistemas?",
    a: "Você ou um responsável da empresa. Não armazenamos credenciais e não criamos usuários em nome da empresa.",
  },
  {
    q: "Qual a diferença entre avulso e recorrente?",
    a: "No avulso você abre um chamado por vez, com diagnóstico de R$ 99,99 e valor mínimo de serviço de R$ 300,00. No recorrente há rotina combinada, prioridade de fila, histórico do parque e escopo fechado por contrato.",
  },
  {
    q: "Preciso enviar fotos e vídeos antes?",
    a: "Sim. O envio de fotos e vídeos pelo WhatsApp é obrigatório para iniciar qualquer atendimento, inclusive empresarial. É o que permite avaliar o cenário antes do deslocamento.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Serviços", item: `${SITE}/servicos` },
    { "@type": "ListItem", position: 3, name: "Informática Curitiba", item: `${SITE}/informatica` },
    { "@type": "ListItem", position: 4, name: "Assistência Técnica para Empresas", item: URL },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Assistência técnica de informática para empresas em Curitiba",
  serviceType: "Suporte técnico empresarial",
  areaServed: ["Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"],
  url: URL,
  provider: {
    "@type": "LocalBusiness",
    name: "Mestre dos Serviços",
    telephone: "+5541997452053",
    areaServed: "Curitiba e Região Metropolitana",
  },
  offers: { "@type": "Offer", price: "99.99", priceCurrency: "BRL", description: "Diagnóstico padrão de até 30 minutos" },
};

const TOC = [
  { id: "contextos-operacionais", label: "Contextos que precisam de suporte" },
  { id: "pilares", label: "Pilares operacionais" },
  { id: "contextos-atendidos", label: "Contextos atendidos" },
  { id: "antes-de-solicitar", label: "O que registrar antes" },
  { id: "modelos", label: "Avulso ou recorrente" },
  { id: "mapa-servicos", label: "Mapa de serviços empresariais" },
  { id: "limites", label: "Limites por contexto" },
  { id: "terceiros", label: "Credenciais e terceiros" },
  { id: "faq", label: "Perguntas frequentes" },
];

const AssistenciaTecnicaEmpresas = () => (
  <>
    <Helmet>
      <title>Assistência Técnica para Empresas em Curitiba | Suporte de TI</title>
      <meta
        name="description"
        content="Suporte técnico empresarial em Curitiba: rede, backup, estações de trabalho e impressoras em rede, com escopo e limites por escrito. Diagnóstico R$ 99,99."
      />
      <link rel="canonical" href={URL} />
      <meta property="og:title" content="Assistência Técnica para Empresas em Curitiba" />
      <meta property="og:description" content="Suporte de TI para empresas em Curitiba, por contexto operacional, com escopo e limites explícitos." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={URL} />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
    </Helmet>
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <EnterpriseHero
          icon={Building2}
          eyebrow="Empresas e escritórios · Curitiba e região"
          title="Assistência técnica para empresas em Curitiba"
          ctaService="Suporte técnico empresarial"
          ctaLabel="Descrever a necessidade da empresa"
          trust={<BusinessTrustStrip tone="onDark" className="mt-8 text-left" />}
          breadcrumbs={[
            { label: "Início", to: "/" },
            { label: "Serviços", to: "/servicos" },
            { label: "Informática Curitiba", to: "/informatica" },
            { label: "Empresas" },
          ]}
          summary={
            <>
              <p>
                Suporte de infraestrutura para empresas, escritórios e postos de atendimento em Curitiba e região.
                Escopo por escrito, limites explícitos e orçamento aprovado antes de qualquer execução.
              </p>
              <p>
                Diagnóstico padrão de <strong>R$ 99,99</strong> (até 30 min) e valor mínimo de serviço de{" "}
                <strong>R$ 300,00</strong>. O envio de fotos e vídeos pelo WhatsApp é obrigatório para iniciar o atendimento.
              </p>
            </>
          }
        />

        <section className="py-6 bg-background">
          <div className="container max-w-5xl">
            <PageTableOfContents items={TOC} />
          </div>
        </section>

        <section id="contextos-operacionais" className="scroll-mt-24 py-14 bg-background">
          <div className="container max-w-5xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
              Contextos empresariais que podem precisar de suporte
            </h2>
            <p className="text-sm text-muted-foreground mb-8 max-w-3xl">
              Descrevemos contextos de operação, não especialização por profissão. O que define o atendimento é o
              equipamento, a rede e o impacto no dia a dia — não o setor da empresa.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {trilhas.map(({ icon: Icon, ...t }) => (
                <article key={t.t} className="rounded-xl border border-border/50 bg-card p-6 shadow-card">
                  <Icon className="h-6 w-6 text-primary mb-3" />
                  <h3 className="font-semibold text-lg mb-2">{t.t}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{t.d}</p>
                  <p className="text-xs text-muted-foreground border-t border-border/50 pt-3">
                    <strong>Limite:</strong> {t.limites}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contextos-atendidos" className="scroll-mt-24 py-14 bg-muted/50">
          <div className="container max-w-5xl mb-12">
            <h2 id="pilares" className="scroll-mt-24 font-display text-2xl md:text-3xl font-bold mb-6">
              Pilares operacionais do atendimento empresarial
            </h2>
            <BusinessContinuityPillars pillars={PILARES} />
          </div>
          <div className="container max-w-5xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">Contextos atendidos</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {contextos.map((c) => (
                <div key={c} className="rounded-lg bg-card border border-border/50 p-4 text-sm">{c}</div>
              ))}
            </div>
          </div>
        </section>

        <section id="antes-de-solicitar" className="scroll-mt-24 py-14 bg-background">
          <div className="container max-w-5xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3 flex items-center gap-2">
              <ListChecks className="h-6 w-6 text-primary" /> O que registrar antes de solicitar suporte
            </h2>
            <p className="text-sm text-muted-foreground mb-6 max-w-3xl">
              Informações objetivas sobre o equipamento, o erro e o impacto ajudam a direcionar a triagem. Senhas e
              códigos de autenticação não devem ser enviados por mensagem.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-xl border border-border/50 bg-card p-6 shadow-card">
                <h3 className="font-semibold mb-3">Anote antes de abrir o chamado</h3>
                <ul className="space-y-1.5">
                  {registrarAntes.map((i) => (
                    <li key={i} className="text-sm text-muted-foreground">• {i}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6">
                <h3 className="font-semibold mb-3">Nunca envie por mensagem</h3>
                <ul className="space-y-1.5">
                  {naoEnviar.map((i) => (
                    <li key={i} className="text-sm text-muted-foreground">• {i}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="modelos" className="scroll-mt-24 py-14 bg-muted/50">
          <div className="container max-w-5xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-8 flex items-center gap-2">
              <Repeat className="h-6 w-6 text-primary" /> Avulso ou recorrente
            </h2>
            <SupportModelComparison
              models={[
                { title: modelos[0].t, summary: modelos[0].como, items: modelos[0].inclui },
                { title: modelos[1].t, summary: modelos[1].como, items: modelos[1].inclui },
              ]}
              note="O atendimento recorrente não significa suporte ilimitado. Frequência, prioridade, modalidades e responsabilidades precisam ser definidas no escopo contratado."
            />
          </div>
        </section>

        <section id="mapa-servicos" className="scroll-mt-24 py-14 bg-background">
          <div className="container max-w-5xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3 flex items-center gap-2">
              <Map className="h-6 w-6 text-primary" aria-hidden /> Mapa de serviços empresariais
            </h2>
            <p className="text-sm text-muted-foreground mb-6 max-w-3xl">
              Cada caminho leva à página do serviço, com escopo e limites próprios. O valor é sempre informado antes
              da execução autorizada.
            </p>
            <BusinessServiceMap entries={MAPA_SERVICOS} />
            <BusinessInlineCTA
              className="mt-8"
              title="Não sabe por onde começar?"
              description="Descreva a necessidade da empresa com fotos e vídeos do cenário. A triagem indica o caminho e o que precisa ser avaliado antes."
              label="Descrever a necessidade da empresa"
              service="Suporte técnico empresarial"
            />
          </div>
        </section>

        <section id="limites" className="scroll-mt-24 py-14 bg-background">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2">
              <ShieldAlert className="h-6 w-6 text-primary" /> Limites por contexto
            </h2>
            <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6">
              <ul className="space-y-2">
                {limites.map((l) => (
                  <li key={l} className="text-sm text-muted-foreground">• {l}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="terceiros" className="scroll-mt-24 py-14 bg-muted/50">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2">
              <ClipboardCheck className="h-6 w-6 text-primary" /> Sistemas, credenciais e acessos de terceiros
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              O acesso ao computador não garante acesso ou correção de sistemas mantidos por terceiros. Quando o
              problema pertence ao sistema externo, pode ser necessário acionar o fornecedor responsável.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {terceiros.map((t) => (
                <div key={t.t} className="rounded-xl bg-muted/50 border border-border/50 p-5">
                  <h3 className="font-semibold mb-1">{t.t}</h3>
                  <p className="text-sm text-muted-foreground">{t.d}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              {responsabilidades.map((r) => (
                <div key={r.t} className="rounded-xl bg-card border border-border/50 p-5 shadow-card">
                  <h3 className="font-semibold mb-2">{r.t}</h3>
                  <ul className="space-y-1.5">
                    {r.itens.map((i) => (
                      <li key={i} className="text-sm text-muted-foreground">• {i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-24 py-14 bg-background">
          <div className="container max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-8 text-center">Perguntas frequentes</h2>
            <div className="space-y-4">
              {faq.map((f) => (
                <div key={f.q} className="bg-card rounded-xl p-5 border border-border/50 shadow-card">
                  <h3 className="font-semibold mb-2">{f.q}</h3>
                  <p className="text-sm text-muted-foreground">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-muted/50">
          <div className="container max-w-4xl">
            <h2 className="font-display text-xl font-bold mb-4">Serviços relacionados</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              <li><Link to="/suporte-tecnico" className="text-primary underline underline-offset-4">Suporte técnico remoto</Link> — resolução rápida sem deslocamento</li>
              <li><Link to="/rede-wifi" className="text-primary underline underline-offset-4">Redes e Wi-Fi</Link> — rede, impressoras e periféricos em rede</li>
              <li><Link to="/servicos/montagem-de-pc" className="text-primary underline underline-offset-4">Montagem de PC e workstation</Link> — máquinas para uso pesado</li>
              <li><Link to="/upgrade-hardware" className="text-primary underline underline-offset-4">Upgrade de SSD e memória</Link> — ganho rápido no parque antigo</li>
              <li><Link to="/manutencao-notebook" className="text-primary underline underline-offset-4">Manutenção de computadores</Link> — limpeza, troca de peças e reinstalação</li>
              <li><Link to="/facilities" className="text-primary underline underline-offset-4">Facilities B2B</Link> — manutenção predial e contratos</li>
              <li><Link to="/guias/organizacao-de-ti-para-pequenos-escritorios" className="text-primary underline underline-offset-4">Organização de TI para pequenos escritórios</Link> — guia com rede, backup, contas e inventário</li>
              <li><Link to="/guias/como-escolher-uma-workstation" className="text-primary underline underline-offset-4">Como escolher uma workstation</Link> — checklist de requisitos e limites operacionais</li>
            </ul>
          </div>
        </section>

        <section className="py-14 bg-secondary">
          <div className="container text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
              Precisa de suporte para sua empresa hoje?
            </h2>
            <p className="text-secondary-foreground/80 mb-6">
              Envie fotos e vídeos do cenário pelo WhatsApp — é obrigatório para iniciar o atendimento.
            </p>
            <WhatsAppCTAButton placement="final" variant="default" size="xl" noticeClassName="text-secondary-foreground/80" defaultService="Suporte técnico empresarial" defaultCity="Curitiba" />
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  </>
);

export default AssistenciaTecnicaEmpresas;