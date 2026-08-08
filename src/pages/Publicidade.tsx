import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Megaphone, LayoutPanelTop, MapPin, BarChart3, ShieldCheck, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PublicidadeLeadForm from "@/components/PublicidadeLeadForm";
import MidiaKitDownloadButton from "@/components/MidiaKitDownloadButton";
import { trackClick } from "@/lib/track";

const CANONICAL = "https://www.mestredosservicos.com.br/publicidade";
const WA =
  "https://wa.me/5541997452053?text=" +
  encodeURIComponent("Olá! Tenho interesse em anunciar/patrocinar no portal Mestre dos Serviços. Pode me enviar o mídia kit?");

const formatos = [
  {
    icon: LayoutPanelTop,
    t: "Display responsivo (Google AdSense)",
    d: "Blocos responsivos posicionados após a primeira dobra e entre seções de conteúdo. Identificados como publicidade e servidos apenas após o consentimento do usuário (Consent Mode v2).",
  },
  {
    icon: Megaphone,
    t: "Patrocínio de seção",
    d: "Marca patrocinadora citada em uma seção específica (ex.: guias de manutenção preventiva), sempre com rótulo “Conteúdo patrocinado” e sem interferir na recomendação técnica.",
  },
  {
    icon: MapPin,
    t: "Presença por localidade",
    d: "Exposição em páginas de cidade e bairro de Curitiba e Região Metropolitana, útil para fornecedores, distribuidores e prestadores complementares que atuam na mesma praça.",
  },
  {
    icon: BarChart3,
    t: "Conteúdo institucional",
    d: "Publieditorial no blog com marcação clara de publicidade, links marcados conforme diretrizes de mecanismos de busca e revisão editorial prévia.",
  },
];

const posicoes = [
  "Topo de conteúdo (abaixo do H1, sem empurrar a primeira dobra em mobile)",
  "Meio de artigo, entre blocos de texto longos",
  "Barra lateral em páginas de serviço no desktop",
  "Rodapé de páginas de cidade e bairro",
];

const midiaKit = [
  { k: "Cobertura editorial", v: "Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara" },
  { k: "Páginas publicadas", v: "Mais de 1.200 rotas indexáveis entre serviços, cidades, bairros e conteúdo educativo" },
  { k: "Perfil do público", v: "Moradores, síndicos, administradoras, imobiliárias e responsáveis por facilities buscando serviço técnico" },
  { k: "Formatos aceitos", v: "Display responsivo, patrocínio de seção e publieditorial identificado" },
  { k: "O que não aceitamos", v: "Anúncios enganosos, conteúdo adulto, jogos de azar, empréstimo predatório e falsas promessas de garantia" },
];

const faqs = [
  {
    q: "Quais formatos estão disponíveis e como é a aprovação da peça?",
    a: "Display responsivo, patrocínio de seção, presença por localidade e publieditorial. Toda peça passa por revisão editorial antes de entrar no ar: verificamos rotulagem de publicidade, ausência de promessas irreais e adequação ao contexto técnico da página.",
  },
  {
    q: "Qual é o prazo entre a aprovação e a veiculação?",
    a: "Após o aceite da proposta e o envio da arte ou do briefing, a publicação ocorre na próxima janela de deploy do portal. Datas e posicionamentos são confirmados por escrito no WhatsApp comercial antes da veiculação.",
  },
  {
    q: "Posso escolher territórios específicos?",
    a: "Sim. É possível concentrar a exposição em páginas de uma cidade ou conjunto de bairros de Curitiba e Região Metropolitana, conforme a disponibilidade do quadro abaixo.",
  },
  {
    q: "Vocês divulgam números de tráfego auditados?",
    a: "Compartilhamos os relatórios da conta de analytics diretamente com o anunciante interessado, mediante contato comercial. Não publicamos estimativas não verificadas nesta página.",
  },
  {
    q: "A publicidade é separada do conteúdo editorial?",
    a: "Sim. Todo espaço pago é rotulado como publicidade ou conteúdo patrocinado e não altera as recomendações técnicas das páginas de serviço.",
  },
  {
    q: "Como os anúncios respeitam a privacidade do usuário?",
    a: "Os scripts de anúncio só carregam após o consentimento no banner de cookies, seguindo Consent Mode v2. O usuário pode recusar ou revisar a escolha a qualquer momento pela Política de Cookies e Anúncios.",
  },
  {
    q: "Como contrato um espaço?",
    a: "Fale pelo WhatsApp (41) 9 9745-2053 ou pela página de Contato informando formato desejado, período e região de interesse. Retornamos com disponibilidade e condições.",
  },
];

const disponibilidade: { local: string; formatos: string; status: string }[] = [
  { local: "Curitiba", formatos: "Display, patrocínio de seção, publieditorial", status: "Consultar disponibilidade" },
  { local: "São José dos Pinhais", formatos: "Display, presença por localidade", status: "Consultar disponibilidade" },
  { local: "Pinhais / Colombo", formatos: "Display, presença por localidade", status: "Consultar disponibilidade" },
  { local: "Araucária / Campo Largo", formatos: "Display, presença por localidade", status: "Consultar disponibilidade" },
  { local: "Piraquara", formatos: "Display", status: "Consultar disponibilidade" },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${CANONICAL}#webpage`,
      url: CANONICAL,
      name: "Publicidade e patrocínio | Mestre dos Serviços",
      description:
        "Formatos de anúncio, posições recomendadas, áreas de cobertura e regras editoriais para anunciar no portal Mestre dos Serviços.",
      publisher: { "@id": "https://www.mestredosservicos.com.br/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
        { "@type": "ListItem", position: 2, name: "Publicidade e patrocínio", item: CANONICAL },
      ],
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

const Publicidade = () => (
  <>
    <Helmet>
      <title>Publicidade e patrocínio | Mestre dos Serviços</title>
      <meta
        name="description"
        content="Anuncie no portal Mestre dos Serviços: formatos de anúncio, posições recomendadas, cobertura em Curitiba e RMC, regras editoriais e contato comercial."
      />
      <link rel="canonical" href={CANONICAL} />
      <meta property="og:title" content="Publicidade e patrocínio | Mestre dos Serviços" />
      <meta property="og:url" content={CANONICAL} />
      <meta property="og:image" content="https://www.mestredosservicos.com.br/og-image.jpg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://www.mestredosservicos.com.br/og-image.jpg" />
      <meta property="og:type" content="website" />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>

    <Header />

    <main id="main-content" className="bg-background">
      <section className="border-b border-border bg-muted/30">
        <div className="container mx-auto max-w-4xl px-4 py-10 md:py-14">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Comercial</p>
          <h1 className="mt-2 text-2xl font-bold leading-tight text-foreground md:text-4xl">
            Publicidade e patrocínio no Mestre dos Serviços
          </h1>
          <p className="mt-3 text-sm text-muted-foreground md:text-base">
            Portal técnico de assistência e manutenção com cobertura editorial em Curitiba e Região Metropolitana.
            Aqui estão os formatos disponíveis, as posições recomendadas e as regras que mantêm a publicidade separada
            do conteúdo editorial.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                data-wa-cta="publicidade"
                data-cta-surface="publicidade_hero"
                data-cta-placement="hero"
              >
                <MessageCircle className="mr-2 h-4 w-4" /> Falar com o comercial
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a
                href="mailto:contato@mestredosservicos.com.br?subject=Proposta%20de%20m%C3%ADdia"
                data-cta-surface="publicidade_hero"
                data-cta-placement="hero"
                onClick={() =>
                  trackClick({
                    event: "email_click",
                    category: "conversion",
                    surface: "publicidade_hero",
                    label: "email_comercial",
                    placement: "hero",
                  })
                }
              >
                Enviar e-mail comercial
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/contato">Enviar proposta pelo formulário</Link>
            </Button>
            <MidiaKitDownloadButton surface="publicidade_hero" className="border-border" />
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-4xl px-4 py-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">Formatos disponíveis</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {formatos.map((f) => (
            <article key={f.t} className="rounded-lg border border-border bg-card p-5">
              <f.icon className="h-5 w-5 text-primary" aria-hidden="true" />
              <h3 className="mt-3 text-base font-semibold text-card-foreground">{f.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-muted/20">
        <div className="container mx-auto max-w-4xl px-4 py-10">
          <h2 className="text-xl font-bold text-foreground md:text-2xl">Posições recomendadas</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {posicoes.map((p) => (
              <li key={p} className="flex gap-2">
                <span aria-hidden="true" className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">
            Em telas de 360 a 430 px mantemos o primeiro CTA de atendimento acima da dobra: nenhum bloco publicitário é
            posicionado antes dele.
          </p>
        </div>
      </section>

      <section className="container mx-auto max-w-4xl px-4 py-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">Mídia kit resumido</h2>
        <dl className="mt-5 divide-y divide-border rounded-lg border border-border bg-card">
          {midiaKit.map((row) => (
            <div key={row.k} className="grid gap-1 p-4 md:grid-cols-3">
              <dt className="text-sm font-semibold text-card-foreground">{row.k}</dt>
              <dd className="text-sm text-muted-foreground md:col-span-2">{row.v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          Métricas detalhadas de audiência são enviadas sob solicitação, extraídas diretamente da conta de analytics do
          portal. Não divulgamos estimativas sem comprovação.
        </p>
        <div className="mt-4">
          <MidiaKitDownloadButton surface="publicidade_midiakit" className="border-border" />
        </div>
      </section>

      <section className="border-t border-border bg-muted/20">
        <div className="container mx-auto max-w-4xl px-4 py-10">
          <h2 className="text-xl font-bold text-foreground md:text-2xl">Disponibilidade por cidade e bairro</h2>
          <div className="mt-4 overflow-x-auto rounded-lg border border-border bg-card">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Formatos disponíveis por localidade</caption>
              <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3">Localidade</th>
                  <th scope="col" className="px-4 py-3">Formatos</th>
                  <th scope="col" className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {disponibilidade.map((d) => (
                  <tr key={d.local}>
                    <th scope="row" className="px-4 py-3 font-semibold text-card-foreground">{d.local}</th>
                    <td className="px-4 py-3 text-muted-foreground">{d.formatos}</td>
                    <td className="px-4 py-3 text-muted-foreground">{d.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Como confirmar datas e posicionamentos: envie o período desejado e a localidade pelo formulário abaixo ou
            pelo WhatsApp comercial. Respondemos com as posições livres na janela solicitada e a confirmação por escrito
            antes da veiculação. Consulte também as{" "}
            <Link to="/areas-atendidas" className="underline font-semibold">áreas atendidas</Link>.
          </p>
        </div>
      </section>

      <section className="container mx-auto max-w-4xl px-4 py-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">Solicitar proposta de mídia</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Informe segmento, região e formato desejado — retornamos com disponibilidade e condições.
        </p>
        <PublicidadeLeadForm />
      </section>

      <section className="border-t border-border bg-muted/20">
        <div className="container mx-auto max-w-4xl px-4 py-10">
          <h2 className="text-xl font-bold text-foreground md:text-2xl">Perguntas frequentes</h2>
          <div className="mt-5 space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-lg border border-border bg-card p-5">
                <h3 className="text-sm font-semibold text-card-foreground">{f.q}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Regras completas em{" "}
            <Link to="/politica-de-cookies-e-anuncios" className="underline font-semibold">
              Política de Cookies e Anúncios
            </Link>
            ,{" "}
            <Link to="/politica-de-privacidade" className="underline font-semibold">
              Política de Privacidade
            </Link>{" "}
            e{" "}
            <Link to="/termos-de-uso" className="underline font-semibold">
              Termos de Uso
            </Link>
            .
          </p>
        </div>
      </section>
    </main>

    <Footer />
    <WhatsAppFloat />
  </>
);

export default Publicidade;
