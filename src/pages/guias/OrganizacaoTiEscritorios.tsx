import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { Network, ShieldCheck, HardDrive, Printer, Users, ListChecks, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const CANONICAL = "https://www.mestredosservicos.com.br/guias/organizacao-de-ti-para-pequenos-escritorios";

const pilares = [
  {
    icon: Network,
    t: "1. Rede estável antes de qualquer coisa",
    d: "Roteador dimensionado para a quantidade de dispositivos, canais Wi-Fi sem sobreposição com o vizinho, cabeamento para as máquinas fixas e uma rede separada para visitantes. Escritório que trava normalmente não tem problema de computador — tem problema de rede.",
  },
  {
    icon: HardDrive,
    t: "2. Onde ficam os arquivos (e a cópia deles)",
    d: "Defina um único lugar oficial para os documentos do escritório: nuvem corporativa ou pasta em rede. Depois defina a cópia de segurança — outra mídia ou outro provedor. Arquivo que existe em um lugar só não está guardado, está exposto.",
  },
  {
    icon: Users,
    t: "3. Contas por pessoa, nunca compartilhadas",
    d: "Cada colaborador com o próprio usuário e a própria senha, com verificação em duas etapas nos e-mails e sistemas. Login compartilhado impede rastrear quem alterou o quê e complica desligamentos.",
  },
  {
    icon: Printer,
    t: "4. Impressoras e periféricos como dispositivos de rede",
    d: "IP fixo para a impressora, driver oficial instalado em cada máquina e digitalização apontando para a pasta correta. Tratamos impressora, scanner e leitor como dispositivo em rede — configuração e compartilhamento, sem reparo mecânico interno do equipamento.",
  },
  {
    icon: ShieldCheck,
    t: "5. Atualizações, antivírus e certificado digital",
    d: "Sistema operacional e navegador atualizados, antivírus ativo e o certificado digital instalado apenas nas máquinas de quem realmente assina. Guarde o token físico fora da gaveta comum.",
  },
  {
    icon: ListChecks,
    t: "6. Inventário simples em uma planilha",
    d: "Máquina, responsável, idade do equipamento, tipo de disco, memória e garantia. Com esse mapa você troca por prioridade em vez de trocar no susto, e o orçamento de TI deixa de ser emergência.",
  },
];

const sinais = [
  "Computadores com disco mecânico (HD) ainda em uso diário",
  "Backup que ninguém testou restaurar nos últimos 6 meses",
  "Wi-Fi caindo em horário de pico ou em uma sala específica",
  "Senhas anotadas em papel ou compartilhadas por mensagem",
  "Certificado digital instalado em várias máquinas sem controle",
  "Nenhum inventário de equipamentos e licenças",
];

const faqs = [
  {
    q: "Por onde começar a organizar a TI de um escritório pequeno?",
    a: "Pela rede e pelo backup. Rede instável derruba tudo e falta de cópia de segurança é o único problema de TI que pode ser irreversível. Depois disso, contas individuais, atualizações e inventário.",
  },
  {
    q: "Quantos computadores justificam um suporte recorrente?",
    a: "A partir de cerca de cinco máquinas em uso diário já compensa ter atendimento planejado, porque a manutenção deixa de ser pontual e passa a ser rotina previsível de atualização, backup e checagem de rede.",
  },
  {
    q: "Vocês atendem escritórios de advocacia, consultórios e contabilidade?",
    a: "Sim. O atendimento é o mesmo em estrutura — rede, máquinas, backup, certificado digital e acesso remoto — e muda apenas nos sistemas usados por cada escritório. Não criamos rotinas específicas por profissão.",
  },
  {
    q: "O envio de fotos e vídeos é obrigatório para o atendimento empresarial?",
    a: "Sim. O envio de fotos e vídeos do ambiente ou do equipamento pelo WhatsApp é obrigatório e universal para iniciar qualquer atendimento, orçamento ou agendamento, inclusive empresarial.",
  },
  {
    q: "Quais são os limites operacionais do serviço?",
    a: "Não damos suporte a sistemas de terceiros dos quais não temos administração, não recuperamos dados de mídia com dano físico e não assumimos configuração de software proprietário sem o suporte do fornecedor.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Assistência técnica para empresas",
          item: "https://www.mestredosservicos.com.br/assistencia-tecnica-empresas-curitiba",
        },
        { "@type": "ListItem", position: 3, name: "Organização de TI para pequenos escritórios", item: CANONICAL },
      ],
    },
    {
      "@type": "Article",
      headline: "Organização de TI para pequenos escritórios",
      description:
        "Guia prático de organização de TI para escritórios pequenos: rede, backup, contas, impressoras em rede, atualizações e inventário.",
      mainEntityOfPage: CANONICAL,
      author: { "@type": "Organization", name: "Mestre dos Serviços" },
      publisher: { "@type": "Organization", name: "Mestre dos Serviços" },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const OrganizacaoTiEscritorios = () => (
  <>
    <Helmet>
      <title>Organização de TI para pequenos escritórios | Guia prático</title>
      <meta
        name="description"
        content="Guia de organização de TI para escritórios pequenos em Curitiba: rede estável, backup testado, contas individuais, impressoras em rede, atualizações e inventário de equipamentos."
      />
      <link rel="canonical" href={CANONICAL} />
      <meta property="og:title" content="Organização de TI para pequenos escritórios | Guia prático" />
      <meta property="og:url" content={CANONICAL} />
      <meta property="og:type" content="article" />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>

    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <section className="bg-hero py-14">
          <div className="container max-w-4xl text-center">
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
              Organização de TI para pequenos escritórios
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Seis pilares para tirar a TI do improviso em escritórios de 3 a 20 máquinas — sem contratar
              departamento interno. Curitiba e Região Metropolitana.
            </p>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl space-y-4">
            {pilares.map(({ icon: Icon, t, d }) => (
              <article key={t} className="rounded-xl border bg-card p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="h-5 w-5 text-secondary shrink-0" />
                  <h2 className="font-semibold">{t}</h2>
                </div>
                <p className="text-sm text-muted-foreground">{d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="py-12 bg-muted/40">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl font-bold mb-4 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-secondary" /> Sinais de que a TI já está atrasada
            </h2>
            <ul className="grid sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
              {sinais.map((s) => (
                <li key={s} className="rounded-lg border bg-card p-3">{s}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-6">Perguntas frequentes</h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <div key={f.q} className="rounded-xl border bg-card p-5">
                  <h3 className="font-semibold mb-2">{f.q}</h3>
                  <p className="text-sm text-muted-foreground">{f.a}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button asChild size="lg">
                <Link to="/assistencia-tecnica-empresas-curitiba">Falar sobre a TI do meu escritório</Link>
              </Button>
              <p className="text-xs text-muted-foreground mt-3">
                Veja também:{" "}
                <Link to="/guias/como-escolher-uma-workstation" className="underline">como escolher uma workstation</Link> •{" "}
                <Link to="/rede-wifi" className="underline">redes, Wi-Fi e periféricos</Link> •{" "}
                <Link to="/backup-dados" className="underline">backup e segurança dos dados</Link> •{" "}
                <Link to="/suporte-tecnico" className="underline">suporte técnico remoto</Link> •{" "}
                <Link to="/servicos/montagem-de-pc" className="underline">montagem e padronização de estações</Link>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  </>
);

export default OrganizacaoTiEscritorios;