import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { MonitorSmartphone, ShieldCheck, PlugZap, ListChecks, KeyRound, Wifi, Power, UserCheck, SearchCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import EnterpriseHero from "@/components/enterprise/EnterpriseHero";
import EnterpriseSchemas from "@/components/enterprise/EnterpriseSchemas";
import BusinessScopeIndicators from "@/components/enterprise/BusinessScopeIndicators";
import BusinessTrustStrip from "@/components/enterprise/BusinessTrustStrip";
import ThirdPartyLimits from "@/components/enterprise/ThirdPartyLimits";
import BusinessInlineCTA from "@/components/enterprise/BusinessInlineCTA";
import PageTableOfContents from "@/components/PageTableOfContents";
import EditorialCallout from "@/components/EditorialCallout";
import EligibilityIndicators from "@/components/enterprise/EligibilityIndicators";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";

const SITE = "https://www.mestredosservicos.com.br";
const PATH = "/atendimento-remoto";

const ESCOPO = [
  { icon: MonitorSmartphone, label: "Sessão iniciada e encerrada por você" },
  { icon: Wifi, label: "Uso residencial ou em empresa" },
  { icon: ListChecks, label: "Escopo confirmado antes de executar" },
  { icon: ShieldCheck, label: "Sem acesso permanente ao equipamento" },
];

const TOC = [
  { id: "elegibilidade", label: "Requisitos" },
  { id: "quando-funciona", label: "Quando o remoto resolve" },
  { id: "quando-nao-funciona", label: "Quando não resolve" },
  { id: "como-e-a-sessao", label: "Como é a sessão" },
  { id: "seguranca", label: "Segurança do acesso" },
  { id: "contextos", label: "Em casa e na empresa" },
  { id: "terceiros", label: "Sistemas de terceiros" },
  { id: "valores", label: "Valores e autorização" },
  { id: "faq", label: "Perguntas frequentes" },
];

/** Condições que precisam existir para a modalidade ser aplicável. */
const ELEGIBILIDADE = [
  {
    icon: Power,
    title: "O computador inicia",
    description:
      "O equipamento precisa ligar e permitir acesso ao sistema. Máquina que não dá imagem ou não chega à área de trabalho não abre sessão.",
  },
  {
    icon: Wifi,
    title: "Há conexão com a internet",
    description:
      "A sessão depende da rede do próprio equipamento. A estabilidade da conexão influencia diretamente o que dá para executar.",
  },
  {
    icon: UserCheck,
    title: "O usuário pode autorizar",
    description:
      "A pessoa responsável precisa acompanhar ou autorizar o acesso. Sem alguém presente para iniciar, a sessão não começa.",
  },
  {
    icon: SearchCheck,
    title: "O problema é compatível",
    description:
      "Falha física, energia, tela sem imagem e equipamento que não liga podem exigir atendimento presencial ou bancada.",
  },
];

const RESOLVE = [
  "Computador lento por acúmulo de programas em segundo plano",
  "Erro do sistema operacional, atualização travada ou perfil corrompido",
  "Programa que não abre, não instala ou perdeu configuração",
  "E-mail desconfigurado, sincronização e assinatura",
  "Impressora que sumiu da rede ou parou de responder no computador",
  "Configuração de compartilhamento de pastas entre máquinas",
  "Suspeita de vírus e verificação do que está em execução",
  "Orientação de uso e verificação de rotina de cópia de arquivos",
];

const NAO_RESOLVE = [
  "Falha física: fonte, tela, teclado, bateria, disco com defeito ou placa danificada",
  "Equipamento que não liga ou não chega ao sistema operacional",
  "Troca de peça, limpeza interna e substituição de pasta térmica",
  "Cabeamento, ponto de rede, posicionamento de roteador e cobertura de Wi-Fi no ambiente",
  "Recuperação de dados em disco com defeito físico",
  "Instalação de câmeras, energia e qualquer intervenção em infraestrutura",
];

const SESSAO = [
  "Você envia fotos e vídeos do erro pelo WhatsApp — obrigatório para iniciar qualquer atendimento.",
  "Fazemos a triagem do relato e confirmamos se o caso é resolvível à distância.",
  "Se for, enviamos o link da ferramenta de acesso; se não for, indicamos atendimento presencial ou bancada.",
  "Você executa o programa e informa o código exibido na tela. Nada é instalado de forma permanente.",
  "O escopo do que será feito é confirmado com você antes da execução.",
  "Você acompanha a tela durante toda a sessão e pode encerrar o acesso a qualquer momento.",
  "Ao final, registramos o que foi verificado, o que foi alterado e a orientação seguinte.",
];

const SEGURANCA = [
  { t: "Você inicia o acesso", d: "A sessão só existe enquanto o programa está aberto na sua máquina. Fechou, o acesso acaba." },
  { t: "Senha digitada por você", d: "Não pedimos senha por mensagem e não armazenamos credenciais. Quando é preciso autenticar, quem digita é você." },
  { t: "Sem código de duas etapas por mensagem", d: "Nunca solicitamos código de verificação de banco, e-mail ou rede social. Se alguém pedir, não é a nossa equipe." },
  { t: "Registro do atendimento", d: "O que foi verificado e alterado fica registrado e é enviado a você no mesmo WhatsApp do atendimento." },
];

const FAQ = [
  {
    q: "O atendimento remoto substitui a visita técnica?",
    a: "Não. O acesso remoto resolve o que depende de sistema operacional, configuração, programas e contas. Falha física, equipamento que não liga, troca de peça e problemas de cabeamento continuam exigindo atendimento presencial ou bancada.",
  },
  {
    q: "Preciso enviar fotos e vídeos mesmo sendo atendimento à distância?",
    a: "Sim. O envio de fotos e vídeos pelo WhatsApp é obrigatório para iniciar qualquer atendimento, inclusive remoto. É o que permite confirmar se o caso é resolvível à distância antes de abrir a sessão.",
  },
  {
    q: "Vocês ficam com acesso ao meu computador depois?",
    a: "Não. Não mantemos acesso permanente. A sessão é iniciada por você, acompanhada por você na tela e encerrada ao final do atendimento.",
  },
  {
    q: "Vocês pedem minha senha ou o código de verificação?",
    a: "Não. A credencial é digitada por você durante a sessão e não é armazenada. Nunca pedimos código de autenticação em duas etapas por mensagem — se alguém pedir, não é a nossa equipe.",
  },
  {
    q: "Funciona para empresa com vários usuários?",
    a: "Funciona para o que é feito em cada estação: sistema, programas, impressão e configuração do usuário. O que envolve ambiente — cabeamento, cobertura de Wi-Fi, servidor físico e energia — é avaliado presencialmente.",
  },
  {
    q: "E se o problema não for resolvido remotamente?",
    a: "Se durante a triagem ou a sessão ficar claro que a causa é física ou de ambiente, interrompemos e indicamos o caminho correto: atendimento presencial ou bancada. O que foi verificado é registrado e aproveitado no atendimento seguinte.",
  },
];

const AtendimentoRemoto = () => (
  <>
    <Helmet>
      <title>Atendimento Remoto de Informática em Curitiba | Suporte à Distância</title>
      <meta
        name="description"
        content="Atendimento remoto de informática em Curitiba e região: sistema, programas, e-mail, impressão e configuração resolvidos à distância, com sessão iniciada e encerrada por você."
      />
      <link rel="canonical" href={`${SITE}${PATH}`} />
    </Helmet>
    <EnterpriseSchemas
      path={PATH}
      name="Atendimento remoto de informática em Curitiba"
      description="Modalidade de atendimento à distância para sistema operacional, programas, e-mail, impressão e configuração, com escopo confirmado antes da execução."
      breadcrumbs={[
        { name: "Serviços", path: "/servicos" },
        { name: "Suporte Técnico", path: "/suporte-tecnico" },
        { name: "Atendimento Remoto" },
      ]}
      faq={FAQ}
    />
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <EnterpriseHero
          icon={MonitorSmartphone}
          eyebrow="Modalidade de atendimento · Curitiba e região"
          title="Atendimento remoto de informática"
          ctaService="Atendimento remoto"
          ctaLabel="Verificar se o atendimento remoto é adequado"
          breadcrumbs={[
            { label: "Início", to: "/" },
            { label: "Serviços", to: "/servicos" },
            { label: "Suporte Técnico", to: "/suporte-tecnico" },
            { label: "Atendimento Remoto" },
          ]}
          summary={
            <>
              <p>
                Modalidade à distância do nosso <Link to="/suporte-tecnico" className="underline">suporte técnico</Link>:
                usada quando a causa está no sistema, nos programas, nas contas ou na configuração da máquina.
              </p>
              <p>
                A sessão é iniciada e encerrada por você, o escopo é confirmado antes da execução e o envio de fotos e
                vídeos pelo WhatsApp é obrigatório para iniciar o atendimento.
              </p>
            </>
          }
          trust={<BusinessTrustStrip tone="onDark" />}
          footer={<BusinessScopeIndicators indicators={ESCOPO} tone="onDark" />}
        />

        <div className="container max-w-4xl pt-8">
          <PageTableOfContents items={TOC} />
        </div>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <h2 id="elegibilidade" className="font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24">
              Requisitos para o atendimento remoto
            </h2>
            <p className="text-muted-foreground mb-6">
              Quatro condições definem se o caso pode ser tratado à distância. A triagem confere todas antes de abrir
              qualquer sessão.
            </p>
            <EligibilityIndicators items={ELEGIBILIDADE} />
            <EditorialCallout variant="limites" title="Nem todo problema resolve à distância" className="mt-6">
              <p>
                Nem todo problema pode ser resolvido remotamente. Quando há suspeita de falha física, ausência de
                imagem, falta de energia ou risco para os dados, pode ser necessário atendimento presencial, coleta ou
                bancada.
              </p>
            </EditorialCallout>
          </div>
        </section>

        <section className="py-14 bg-muted/30">
          <div className="container max-w-4xl">
            <h2 id="quando-funciona" className="font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24">
              Quando o atendimento remoto resolve
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {RESOLVE.map((i) => (
                <li key={i} className="rounded-xl border border-border bg-card p-4 text-sm text-foreground">{i}</li>
              ))}
            </ul>
            <EditorialCallout variant="verificamos" title="Quando o remoto é adequado" className="mt-6">
              <p>
                A modalidade é indicada quando a causa está no sistema operacional, nos programas, nas contas ou na
                configuração da máquina — e o equipamento continua ligando e conectado. Suporte a sistemas de terceiros
                acontece dentro dos limites descritos mais abaixo: verificamos o acesso do computador ao serviço, não
                corrigimos o software do fornecedor.
              </p>
            </EditorialCallout>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <h2 id="quando-nao-funciona" className="font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24">
              Quando o remoto não resolve
            </h2>
            <p className="text-muted-foreground mb-6">
              Nestes casos a sessão à distância não é aberta — indicamos atendimento presencial ou bancada logo na
              triagem, para você não pagar por uma tentativa que já se sabe insuficiente.
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {NAO_RESOLVE.map((i) => (
                <li key={i} className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-foreground">{i}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-14 bg-muted/30">
          <div className="container max-w-4xl">
            <h2 id="como-e-a-sessao" className="font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24">
              Como é a sessão, passo a passo
            </h2>
            <ol className="space-y-3">
              {SESSAO.map((s, i) => (
                <li key={s} className="flex gap-4 rounded-xl border border-border bg-card p-4">
                  <span className="w-8 h-8 shrink-0 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span className="text-sm text-foreground pt-1.5">{s}</span>
                </li>
              ))}
            </ol>
            <EditorialCallout variant="autorizar" title="Como funciona a autorização" className="mt-6">
              <p>
                O acesso existe apenas durante a sessão, com código temporário informado por você e escopo confirmado
                antes da execução. A autorização pode ser revogada a qualquer momento fechando o programa. Não mantemos
                acesso permanente ao equipamento sem contratação e autorização específicas.
              </p>
            </EditorialCallout>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <h2 id="seguranca" className="font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24">
              Segurança do acesso
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {SEGURANCA.map((s) => (
                <article key={s.t} className="rounded-xl border border-border bg-card p-5">
                  <div className="w-9 h-9 mb-3 rounded-lg bg-secondary/15 flex items-center justify-center">
                    <KeyRound className="h-4 w-4 text-primary" aria-hidden />
                  </div>
                  <h3 className="font-semibold mb-1">{s.t}</h3>
                  <p className="text-sm text-muted-foreground">{s.d}</p>
                </article>
              ))}
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              Boas práticas de proteção de arquivos e cópias estão reunidas em{" "}
              <Link to="/seguranca-dos-dados" className="text-primary underline underline-offset-4">segurança dos dados</Link>.
            </p>
          </div>
        </section>

        <section className="py-14 bg-muted/30">
          <div className="container max-w-4xl">
            <h2 id="contextos" className="font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24">
              Em casa e na empresa
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-xl border border-border bg-card p-5">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <PlugZap className="h-4 w-4 text-secondary" aria-hidden /> Uso residencial e home office
                </h3>
                <p className="text-sm text-muted-foreground">
                  Um equipamento, um usuário. A sessão costuma tratar sistema, programas, e-mail e impressão. Quando a
                  causa é o ambiente — sinal, roteador, cabeamento — o caminho é{" "}
                  <Link to="/rede-wifi" className="text-primary underline underline-offset-4">rede e Wi-Fi</Link>.
                </p>
              </article>
              <article className="rounded-xl border border-border bg-card p-5">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <ListChecks className="h-4 w-4 text-secondary" aria-hidden /> Estações de empresa
                </h3>
                <p className="text-sm text-muted-foreground">
                  Várias estações, impressão compartilhada e acesso a sistemas externos. O remoto atua na estação;
                  a leitura do conjunto é feita em{" "}
                  <Link to="/suporte-tecnico" className="text-primary underline underline-offset-4">suporte técnico</Link>{" "}
                  e em{" "}
                  <Link to="/servicos/manutencao-preventiva-empresas" className="text-primary underline underline-offset-4">
                    manutenção preventiva
                  </Link>.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <h2 id="terceiros" className="font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24">
              Sistemas de terceiros
            </h2>
            <ThirdPartyLimits
              canCheck={[
                "Instalação e atualização do cliente do sistema na máquina",
                "Conexão, porta, DNS e acesso do computador ao serviço",
                "Impressão, exportação de arquivo e integração local",
                "Mensagem de erro exibida e registro do que aparece na tela",
              ]}
              vendorDependent={[
                "Erro interno do software e falha no servidor do fornecedor",
                "Licença, renovação, bloqueio de conta e limite de usuários",
                "Parametrização fiscal, contábil e regras internas do sistema",
              ]}
              notWithoutAuth={[
                "Alterar configuração de sistema de terceiro sem autorização do responsável",
                "Instalar software sem licença comprovada",
                "Acessar contas com credencial repassada por mensagem",
              ]}
              moreTo="/suporte-tecnico"
              moreLabel="Ver o serviço completo de suporte técnico"
            />
          </div>
        </section>

        <section className="py-14 bg-muted/30">
          <div className="container max-w-4xl">
            <BusinessInlineCTA
              title="Não sabe se o seu caso resolve à distância?"
              description="Descreva o que acontece e envie fotos e vídeos do erro. A triagem responde se é remoto, presencial ou bancada antes de qualquer cobrança."
              label="Enviar o caso pelo WhatsApp"
              service="Atendimento remoto"
            />
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <h2 id="valores" className="font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24">
              Valores e autorização
            </h2>
            <p className="text-muted-foreground mb-4">
              O atendimento remoto segue a mesma tabela dos demais serviços: o diagnóstico é cobrado à parte e qualquer
              execução é autorizada por você antes de começar. Nenhum valor é lançado depois da sessão sem aprovação
              prévia.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                • Valores por serviço e tempo estimado na{" "}
                <Link to="/tabela-de-precos" className="text-primary underline underline-offset-4">tabela de preços</Link>.
              </li>
              <li>
                • Regras de peças, garantia e responsabilidade na{" "}
                <Link to="/politica-pecas-do-cliente" className="text-primary underline underline-offset-4">
                  política de peças do cliente
                </Link>.
              </li>
              <li>
                • Etapas e prazos do atendimento em{" "}
                <Link to="/servicos/montagem-de-pc/como-funciona" className="text-primary underline underline-offset-4">
                  como funciona o atendimento
                </Link>.
              </li>
            </ul>
          </div>
        </section>

        <section className="py-14 bg-muted/30">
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
              Comece pela triagem
            </h2>
            <p className="text-secondary-foreground/80 mb-6">
              Fotos e vídeos são obrigatórios para iniciar o atendimento, inclusive no remoto.
            </p>
            <WhatsAppCTAButton placement="final" size="xl" label="Falar no WhatsApp" defaultService="Atendimento remoto" defaultCity="Curitiba" />
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  </>
);

export default AtendimentoRemoto;
