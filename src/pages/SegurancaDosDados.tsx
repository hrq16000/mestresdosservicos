import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import {
  ShieldCheck, HardDrive, RefreshCcw, LifeBuoy, Bug, Home, Building2,
  UserCog, Wrench, Server, KeyRound, MonitorSmartphone,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import EnterpriseHero from "@/components/enterprise/EnterpriseHero";
import EnterpriseSchemas from "@/components/enterprise/EnterpriseSchemas";
import BusinessScopeIndicators from "@/components/enterprise/BusinessScopeIndicators";
import BusinessContinuityPillars from "@/components/enterprise/BusinessContinuityPillars";
import BusinessInlineCTA from "@/components/enterprise/BusinessInlineCTA";
import PageTableOfContents from "@/components/PageTableOfContents";
import EditorialCallout from "@/components/EditorialCallout";
import ResponsibilityMatrix from "@/components/enterprise/ResponsibilityMatrix";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";

const SITE = "https://www.mestredosservicos.com.br";
const PATH = "/seguranca-dos-dados";

const ESCOPO = [
  { icon: HardDrive, label: "Arquivos, cópias e restauração" },
  { icon: Home, label: "Uso residencial e empresarial" },
  { icon: RefreshCcw, label: "Verificação antes de confiar na cópia" },
  { icon: ShieldCheck, label: "Escopo autorizado antes da execução" },
];

const TOC = [
  { id: "responsabilidades", label: "Responsabilidades" },
  { id: "riscos", label: "Como os dados se perdem" },
  { id: "camadas", label: "As quatro camadas" },
  { id: "credenciais", label: "Credenciais" },
  { id: "sincronizacao", label: "Sincronizar não é copiar" },
  { id: "acesso-remoto", label: "Acesso remoto" },
  { id: "contextos", label: "Em casa e na empresa" },
  { id: "checklist", label: "Checklist de verificação" },
  { id: "limites", label: "Limites e responsabilidades" },
  { id: "faq", label: "Perguntas frequentes" },
];

/** Matriz tripartida: nenhuma coluna assume o papel da outra. */
const RESPONSABILIDADES = [
  {
    icon: UserCog,
    party: "Cliente",
    scope: "Decide o que é crítico e mantém o acesso de recuperação sob seu controle.",
    items: [
      "Indicar quem responde pelo equipamento e pelos dados",
      "Informar restrições de acesso e horários",
      "Manter os acessos de recuperação das contas",
      "Preservar códigos e senhas fora do equipamento",
      "Comunicar quais arquivos não podem ser perdidos",
      "Manter a rotina de cópia em funcionamento",
    ],
  },
  {
    icon: Wrench,
    party: "Técnico",
    scope: "Executa o que foi autorizado, com o menor acesso necessário e registro do que foi feito.",
    items: [
      "Solicitar apenas o acesso necessário ao procedimento",
      "Explicar o que será feito antes de executar",
      "Não armazenar credencial sem necessidade",
      "Encerrar as sessões ao final do atendimento",
      "Respeitar o escopo autorizado",
      "Registrar limitações e o que não foi possível verificar",
    ],
  },
  {
    icon: Server,
    party: "Fornecedor do sistema",
    scope: "Responde pelo produto que vende — nada disso está sob controle do atendimento técnico local.",
    items: [
      "Licença e renovação",
      "Conta, usuários e autenticação",
      "Servidor e infraestrutura do serviço",
      "Correção de falha interna do software",
      "Disponibilidade da plataforma",
      "Recuperação de dados guardados na própria plataforma",
    ],
  },
];

/** Alta visibilidade: nunca por mensagem, em nenhuma hipótese. */
const NUNCA_ENVIAR = [
  "Senha de banco ou de aplicativo financeiro",
  "Código de verificação em duas etapas",
  "Token de acesso ou chave de API",
  "Chave privada de assinatura ou certificado",
  "Credencial de carteira digital e frase de recuperação",
  "Código de recuperação de conta",
  "Arquivo confidencial sem necessidade e sem autorização",
];

const RISCOS = [
  { t: "Falha do disco", d: "SSD e HD falham sem aviso. Quando o equipamento é o único lugar onde o arquivo existe, a falha do disco é a perda do arquivo." },
  { t: "Apagou ou sobrescreveu", d: "Erro humano é a causa mais comum. Sem uma cópia anterior guardada, a versão certa desaparece junto com a errada." },
  { t: "Vírus e sequestro de arquivos", d: "Arquivo criptografado por malware não é recuperado por antivírus. O que salva é ter cópia isolada do equipamento infectado." },
  { t: "Furto, queda e líquido", d: "O equipamento pode simplesmente sumir ou parar. A cópia precisa estar fora dele para o dado sobreviver." },
  { t: "Conta perdida", d: "Serviço na nuvem depende de acesso: senha esquecida, conta bloqueada ou assinatura vencida também tiram o arquivo do alcance." },
  { t: "Cópia que nunca foi testada", d: "Backup configurado e nunca restaurado é uma suposição. Só vira segurança depois de um teste de restauração." },
];

const PILARES = [
  {
    icon: HardDrive,
    title: "Cópia de arquivos (backup)",
    items: ["Definição do que precisa de cópia", "Onde a cópia fica e com que frequência", "Verificação de que a cópia abre"],
    to: "/backup-dados",
    linkLabel: "Ver backup e cópia de dados",
  },
  {
    icon: LifeBuoy,
    title: "Recuperação após a perda",
    items: ["Avaliação antes de qualquer procedimento", "Disco com falha lógica ou física", "Sem promessa de recuperação total"],
    to: "/recuperacao-dados",
    linkLabel: "Ver recuperação de dados",
  },
  {
    icon: Bug,
    title: "Contaminação e comportamento suspeito",
    items: ["Verificação do que está em execução", "Remoção e limpeza do sistema", "Orientação para não repetir"],
    to: "/limpeza-virus",
    linkLabel: "Ver limpeza de vírus",
  },
  {
    icon: RefreshCcw,
    title: "Rotina que se sustenta",
    items: ["Levantamento periódico do que mudou", "Registro do que foi verificado", "Ajuste quando o uso muda"],
    to: "/servicos/manutencao-preventiva-empresas",
    linkLabel: "Ver manutenção preventiva",
  },
];

const CHECKLIST = [
  "Você sabe listar, hoje, quais arquivos não podem ser perdidos.",
  "Existe pelo menos uma cópia fora do equipamento que gera o arquivo.",
  "A cópia mais recente é de um período aceitável para o seu uso.",
  "Alguém já abriu um arquivo restaurado da cópia e confirmou que ele funciona.",
  "O acesso à conta que guarda a cópia está com senha conhecida e recuperável.",
  "Se o equipamento sumisse agora, você saberia em quanto tempo voltaria a trabalhar.",
];

const LIMITES = [
  "Nenhuma configuração elimina o risco de perda: o objetivo é reduzir o impacto e encurtar o tempo de retomada.",
  "Não recuperamos dados sem avaliação prévia do disco — o procedimento errado pode inviabilizar a recuperação.",
  "Não assumimos a operação de contas e serviços de nuvem do cliente; configuramos e orientamos o que foi autorizado.",
  "Não damos suporte funcional a sistemas de terceiros: licença, servidor e parametrização são do fornecedor.",
  "A rotina de conferência da cópia depende de quem usa o equipamento no dia a dia.",
];

const FAQ = [
  {
    q: "Sincronizar arquivos na nuvem é o mesmo que ter backup?",
    a: "Não. Sincronização replica o estado atual: se o arquivo é apagado, corrompido ou criptografado, a alteração é replicada para a nuvem. Backup guarda versões anteriores, separadas, que podem ser recuperadas depois do erro.",
  },
  {
    q: "Antivírus resolve o problema de segurança dos dados?",
    a: "Ajuda a reduzir contaminação, mas não substitui cópia. Arquivo já criptografado por malware não é revertido pelo antivírus — o que traz o dado de volta é a cópia isolada do equipamento afetado.",
  },
  {
    q: "Como saber se meu backup realmente funciona?",
    a: "Restaurando. Um backup só está comprovado quando um arquivo é recuperado da cópia e aberto normalmente. Sem esse teste, existe configuração, não segurança.",
  },
  {
    q: "Dá para recuperar arquivos de um disco que parou?",
    a: "Depende da causa. Falha lógica costuma ter mais chance do que dano físico. A avaliação é feita antes de qualquer procedimento e não trabalhamos com promessa de recuperação total.",
  },
  {
    q: "O que muda entre uso residencial e empresa?",
    a: "Em casa o foco costuma ser documentos, fotos e histórico pessoal, com poucos equipamentos. Na empresa entram arquivos compartilhados, sistemas de terceiros, mais usuários e o impacto da parada na operação — o levantamento é mais amplo, mas o princípio é o mesmo.",
  },
  {
    q: "Vocês assumem a guarda dos meus arquivos?",
    a: "Não. Configuramos e orientamos a rotina no ambiente e nas contas do cliente. A guarda e o acesso permanecem com você.",
  },
];

const SegurancaDosDados = () => (
  <>
    <Helmet>
      <title>Segurança dos Dados em Curitiba | Backup, Recuperação e Prevenção</title>
      <meta
        name="description"
        content="Como proteger arquivos em casa e na empresa: diferença entre sincronizar e copiar, teste de restauração, contaminação por vírus e recuperação após a perda. Curitiba e região."
      />
      <link rel="canonical" href={`${SITE}${PATH}`} />
    </Helmet>
    <EnterpriseSchemas
      path={PATH}
      name="Segurança dos dados em Curitiba"
      description="Orientação prática sobre proteção de arquivos: cópias, teste de restauração, contaminação e recuperação, para uso residencial e empresarial."
      breadcrumbs={[
        { name: "Serviços", path: "/servicos" },
        { name: "Informática Curitiba", path: "/informatica" },
        { name: "Segurança dos Dados" },
      ]}
      faq={FAQ}
    />
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <EnterpriseHero
          icon={ShieldCheck}
          eyebrow="Página institucional · Práticas, limites e responsabilidades"
          title="Segurança dos dados"
          showActions={false}
          breadcrumbs={[
            { label: "Início", to: "/" },
            { label: "Serviços", to: "/servicos" },
            { label: "Informática Curitiba", to: "/informatica" },
            { label: "Segurança dos Dados" },
          ]}
          summary={
            <>
              <p>
                Reunimos aqui o que realmente reduz o risco de perder arquivos — em casa ou na empresa: onde a cópia
                fica, com que frequência é feita e como confirmar que ela funciona antes de precisar dela.
              </p>
              <p>
                Nenhum procedimento técnico elimina totalmente o risco de perda. Backup, autorização, acesso mínimo e
                comunicação clara reduzem riscos, mas não substituem avaliação e responsabilidade compartilhada.
              </p>
            </>
          }
          aside={
            <nav aria-label="Navegação por responsabilidades" className="flex flex-wrap gap-2">
              {[
                { to: "#responsabilidades", label: "Quem responde por quê" },
                { to: "#credenciais", label: "O que nunca enviar" },
                { to: "#acesso-remoto", label: "Acesso remoto" },
                { to: "#limites", label: "Limites" },
              ].map((l) => (
                <a
                  key={l.to}
                  href={l.to}
                  className="rounded-full border border-primary-foreground/30 px-4 py-2 text-sm text-primary-foreground/90 hover:bg-primary-foreground/10"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          }
          footer={<BusinessScopeIndicators indicators={ESCOPO} tone="onDark" />}
        />

        <div className="container max-w-4xl pt-8">
          <PageTableOfContents items={TOC} />
        </div>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <h2 id="responsabilidades" className="font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24">
              Quem responde por quê
            </h2>
            <p className="text-muted-foreground mb-6">
              A maior parte das perdas acontece na fronteira entre esses três papéis. Deixar cada um explícito evita
              que uma etapa fique sem dono.
            </p>
            <ResponsibilityMatrix columns={RESPONSABILIDADES} />
            <EditorialCallout variant="limites" title="Quando o fornecedor do sistema precisa ser acionado" className="mt-6">
              <p>
                Erro interno do software, conta bloqueada, licença vencida, indisponibilidade do serviço e recuperação
                de dados guardados dentro da plataforma são resolvidos pelo fornecedor. Podemos verificar o acesso do
                computador ao serviço e registrar a mensagem de erro, mas não corrigimos o sistema de terceiro nem
                respondemos pela disponibilidade dele.
              </p>
            </EditorialCallout>
          </div>
        </section>

        <section className="py-14 bg-muted/30">
          <div className="container max-w-4xl">
            <h2 id="riscos" className="font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24">
              Como os dados se perdem na prática
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {RISCOS.map((r) => (
                <article key={r.t} className="rounded-xl border border-border bg-card p-5">
                  <h3 className="font-semibold mb-1">{r.t}</h3>
                  <p className="text-sm text-muted-foreground">{r.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <h2 id="camadas" className="font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24">
              As quatro camadas da proteção
            </h2>
            <p className="text-muted-foreground mb-6">
              Cada camada resolve um problema diferente. Nenhuma substitui a outra, e cada uma tem uma página própria
              com escopo e limites.
            </p>
            <BusinessContinuityPillars pillars={PILARES} />
            <p className="mt-5 text-sm text-muted-foreground">
              Para ambiente de empresa, o levantamento das cópias está em{" "}
              <Link to="/servicos/backup-para-empresas" className="text-primary underline underline-offset-4">
                backup para empresas
              </Link>{" "}
              e a leitura do conjunto em{" "}
              <Link to="/suporte-tecnico" className="text-primary underline underline-offset-4">suporte técnico</Link>.
            </p>
          </div>
        </section>

        <section className="py-14 bg-muted/30">
          <div className="container max-w-4xl">
            <h2 id="credenciais" className="font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24">
              Credenciais: o que nunca deve ser enviado por mensagem
            </h2>
            <p className="text-muted-foreground mb-6">
              Vale para qualquer canal e para qualquer prestador, inclusive nós. Nenhum atendimento legítimo precisa
              dos itens abaixo por mensagem.
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {NUNCA_ENVIAR.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-3 rounded-xl border-2 border-destructive/40 bg-destructive/5 p-4 text-sm font-medium text-foreground"
                >
                  <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <EditorialCallout variant="autorizar" title="Acesso mínimo necessário" className="mt-6">
              <p>
                Quando um procedimento exige autenticação, quem digita a senha é você, na sua tela, durante a sessão. O
                acesso é limitado ao que o procedimento exige, dura o tempo do atendimento e é encerrado no final.
                Credencial não é armazenada.
              </p>
            </EditorialCallout>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <h2 id="sincronizacao" className="font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24">
              Sincronizar não é copiar
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-xl border border-border bg-card p-5">
                <h3 className="font-semibold mb-2">Sincronização</h3>
                <p className="text-sm text-muted-foreground">
                  Espelha o estado atual entre equipamento e nuvem. Prático para acesso em vários aparelhos — e é
                  exatamente por isso que replica também o apagamento, a sobrescrita e a criptografia por malware.
                </p>
              </article>
              <article className="rounded-xl border border-secondary/40 bg-secondary/10 p-5">
                <h3 className="font-semibold mb-2">Backup</h3>
                <p className="text-sm text-muted-foreground">
                  Guarda versões anteriores separadas do equipamento de origem. É o que permite voltar ao arquivo de
                  ontem depois de um erro cometido hoje.
                </p>
              </article>
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              O detalhamento operacional das cópias está em{" "}
              <Link to="/backup-dados" className="text-primary underline underline-offset-4">backup e cópia de dados</Link>.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <p className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
                <strong className="text-foreground">Armazenamento em nuvem</strong> é onde o arquivo fica. Depende de
                conta, senha e assinatura ativa — perder o acesso é perder o arquivo.
              </p>
              <p className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
                <strong className="text-foreground">Recuperação de dados</strong> é a tentativa depois da falha, com
                avaliação prévia e sem promessa de resultado. Detalhes em{" "}
                <Link to="/recuperacao-dados" className="text-primary underline underline-offset-4">recuperação de dados</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="py-14 bg-muted/30">
          <div className="container max-w-4xl">
            <h2 id="acesso-remoto" className="font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24">
              Acesso remoto e autorização
            </h2>
            <p className="text-muted-foreground mb-6">
              Boa parte do atendimento de informática acontece à distância. O que protege os seus dados nesse formato é
              o modo como o acesso é autorizado, não a ferramenta usada.
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                ["Autorização", "O acesso começa por uma autorização explícita de quem responde pelo equipamento."],
                ["Sessão temporária", "A sessão existe enquanto o programa está aberto na sua máquina."],
                ["Acompanhamento", "Você vê a tela durante todo o procedimento."],
                ["Encerramento e revogação", "O acesso termina no final e pode ser revogado a qualquer momento por você."],
              ].map(([t, d]) => (
                <li key={t} className="rounded-xl border border-border bg-card p-4">
                  <p className="mb-1 flex items-center gap-2 font-semibold">
                    <MonitorSmartphone className="h-4 w-4 text-secondary" aria-hidden /> {t}
                  </p>
                  <p className="text-sm text-muted-foreground">{d}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted-foreground">
              O funcionamento completo da modalidade está em{" "}
              <Link to="/atendimento-remoto" className="text-primary underline underline-offset-4">atendimento remoto</Link>.
              Valores e regras de autorização na{" "}
              <Link to="/tabela-de-precos" className="text-primary underline underline-offset-4">tabela de preços</Link>.
            </p>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <h2 id="contextos" className="font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24">
              Em casa e na empresa
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-xl border border-border bg-card p-5">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Home className="h-4 w-4 text-secondary" aria-hidden /> Uso residencial
                </h3>
                <ul className="space-y-1.5 text-sm text-muted-foreground">
                  <li>• Documentos, fotos e histórico pessoal insubstituíveis</li>
                  <li>• Poucos equipamentos, geralmente um por pessoa</li>
                  <li>• Cópia simples, fora do equipamento, com conferência periódica</li>
                  <li>• Atenção ao acesso da conta: senha recuperável e verificação em duas etapas ativa</li>
                </ul>
              </article>
              <article className="rounded-xl border border-border bg-card p-5">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-secondary" aria-hidden /> Empresa e escritório
                </h3>
                <ul className="space-y-1.5 text-sm text-muted-foreground">
                  <li>• Arquivos compartilhados entre usuários e estações</li>
                  <li>• Dependência de sistemas de terceiros e do que eles guardam</li>
                  <li>• Impacto da parada na operação e no atendimento ao cliente</li>
                  <li>• Registro do que foi verificado, para revisão periódica</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="py-14 bg-muted/30">
          <div className="container max-w-4xl">
            <h2 id="checklist" className="font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24">
              Checklist de verificação
            </h2>
            <p className="text-muted-foreground mb-6">
              Se você não conseguir responder “sim” a algum dos itens abaixo, aquele ponto é o seu risco atual.
            </p>
            <ul className="space-y-3">
              {CHECKLIST.map((c) => (
                <li key={c} className="flex gap-3 rounded-xl border border-border bg-card p-4 text-sm text-foreground">
                  <ShieldCheck className="h-4 w-4 mt-0.5 shrink-0 text-secondary" aria-hidden />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <BusinessInlineCTA
              title="Quer saber onde está o seu risco maior?"
              description="Descreva quais arquivos não podem ser perdidos, onde eles estão hoje e envie fotos ou vídeos do cenário. A leitura é feita antes de qualquer execução."
              label="Enviar o cenário pelo WhatsApp"
              service="Segurança dos dados"
            />
          </div>
        </section>

        <section className="py-14 bg-muted/30">
          <div className="container max-w-4xl">
            <h2 id="limites" className="font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24">
              Limites e responsabilidades
            </h2>
            <ul className="space-y-3">
              {LIMITES.map((l) => (
                <li key={l} className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-foreground">{l}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <h2 id="faq" className="font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24">
              Perguntas frequentes
            </h2>
            <div className="space-y-4">
              {FAQ.map((f) => (
                <article key={f.q} className="rounded-xl border border-border bg-card p-5">
                  <h3 className="font-semibold mb-2">{f.q}</h3>
                  <p className="text-sm text-muted-foreground">{f.a}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 bg-secondary">
          <div className="container max-w-3xl text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
              Revise a sua situação antes da próxima falha
            </h2>
            <p className="text-secondary-foreground/80 mb-6">
              Fotos e vídeos do cenário são obrigatórios para iniciar o atendimento.
            </p>
            <WhatsAppCTAButton placement="final" size="xl" label="Falar no WhatsApp" defaultService="Segurança dos dados" defaultCity="Curitiba" />
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  </>
);

export default SegurancaDosDados;
