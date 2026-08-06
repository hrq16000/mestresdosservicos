import { Helmet } from "react-helmet-async";
import { Settings, AlertTriangle, ShieldCheck, Tv, Check } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import PrecisoTecnicoBanner from "@/components/PrecisoTecnicoBanner";

const AssistenciaTecnica = () => {
  const services = [
    "Conserto de geladeira",
    "Conserto de máquina de lavar",
    "Conserto de micro-ondas",
    "Conserto de fogão e cooktop",
    "Conserto de ar-condicionado",
    "Conserto de TV (LED, LCD, Smart)",
    "Conserto de som e home theater",
    "Conserto de aspirador de pó",
    "Conserto de liquidificador e batedeira",
    "Conserto de furadeira e parafusadeira",
    "Conserto de serra elétrica",
    "Conserto de lixadeira e esmerilhadeira",
    "Manutenção preventiva",
    "Diagnóstico de defeitos",
  ];

  const benefits = [
    "Linha branca: geladeira, freezer, máquina de lavar, secadora, fogão",
    "Linha marrom: TV, som, DVD, home theater, videogame",
    "Eletrodomésticos: micro-ondas, aspirador, liquidificador, batedeira",
    "Ferramentas: furadeira, serra, lixadeira, parafusadeira, esmerilhadeira",
    "Diagnóstico preciso antes do conserto",
    "Peças originais e de qualidade",
    "Garantia no serviço executado",
    "Atendimento residencial e comercial",
  ];

  const relatedLinks = [
    { label: "FAQ - Assistência Técnica", href: "/faq-assistencia-tecnica" },
    { label: "Sobre Assistência Técnica", href: "/sobre-assistencia-tecnica" },
    { label: "Conserto de Geladeira", href: "/conserto-geladeira" },
    { label: "Conserto de Máquina de Lavar", href: "/conserto-maquina-de-lavar" },
    { label: "Conserto de TV", href: "/conserto-tv" },
    { label: "Conserto de Ar-Condicionado", href: "/conserto-ar-condicionado" },
    { label: "Assistência Técnica Curitiba", href: "/assistencia-tecnica-curitiba" },
    { label: "Assistência Técnica São José dos Pinhais", href: "/assistencia-tecnica-sao-jose-dos-pinhais" },
    { label: "Assistência Técnica Pinhais", href: "/assistencia-tecnica-pinhais" },
    { label: "Assistência Técnica Colombo", href: "/assistencia-tecnica-colombo" },
    { label: "Assistência Técnica Araucária", href: "/assistencia-tecnica-araucaria" },
    { label: "Assistência Técnica Campo Largo", href: "/assistencia-tecnica-campo-largo" },
  ];

  // Defeitos comuns de TV e tela: sintomas, causas e como avaliar
  const defeitosTv = [
    {
      sintoma: "TV liga mas fica sem imagem (só som)",
      causas: "Backlight queimado (LEDs da tela), placa T-Con com defeito ou inversor falhando.",
      avaliacao: "Iluminamos a tela com lanterna; se enxergamos imagem fraca, é backlight. Caso contrário, testamos T-Con e fonte.",
    },
    {
      sintoma: "Listras verticais ou horizontais na tela",
      causas: "Cabo flat solto/oxidado, T-Con com solda fria ou painel LCD/LED com falha física.",
      avaliacao: "Inspeção dos cabos flat e teste da T-Con. Se o painel estiver danificado fisicamente, indicamos a troca da tela.",
    },
    {
      sintoma: "Tela quebrada, trincada ou com manchas escuras",
      causas: "Impacto, pressão localizada ou falha do painel (vazamento de cristal líquido).",
      avaliacao: "Avaliamos custo do painel novo vs. valor de mercado da TV — em muitos casos, vale mais a pena substituir o aparelho.",
    },
    {
      sintoma: "TV reinicia sozinha ou não liga",
      causas: "Capacitores estufados na fonte, falha da placa principal ou superaquecimento.",
      avaliacao: "Medimos tensões da fonte e checamos capacitores. Conserto de fonte costuma ser viável; troca da placa principal depende do modelo.",
    },
    {
      sintoma: "Cores invertidas, esverdeadas ou \"queimadas\"",
      causas: "Placa T-Con, cabo LVDS solto ou painel com falha de driver.",
      avaliacao: "Reassentamos cabos LVDS e testamos T-Con. Se persistir, é falha do painel (orçamento da tela).",
    },
    {
      sintoma: "Sem áudio mas com imagem normal",
      causas: "Saída de áudio da placa principal, alto-falantes queimados ou firmware travado.",
      avaliacao: "Atualização de firmware, teste com fone/caixa externa via P2 ou HDMI ARC e troca dos falantes se necessário.",
    },
  ];

  const extraSections = (
    <>
      {/* Defeitos comuns de TV e tela */}
      <section
        id="defeitos-comuns-tv"
        className="py-16 bg-background scroll-mt-20"
        aria-labelledby="defeitos-comuns-tv-titulo"
      >
        <div className="container max-w-5xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-secondary/15 text-secondary px-3 py-1.5 rounded-full text-sm font-medium mb-3">
              <Tv className="h-4 w-4" /> TV LED, LCD e Smart
            </div>
            <h2
              id="defeitos-comuns-tv-titulo"
              className="font-display text-2xl md:text-3xl font-bold mb-3"
            >
              Defeitos comuns de TV e tela: como identificar
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Avaliamos sintomas antes de qualquer cobrança. Veja os casos mais
              frequentes que atendemos em Curitiba e região.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {defeitosTv.map((d) => (
              <article
                key={d.sintoma}
                className="bg-card rounded-xl border border-border/50 p-5 shadow-card"
              >
                <div className="flex items-start gap-3 mb-2">
                  <AlertTriangle className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                  <h3 className="font-semibold text-foreground">{d.sintoma}</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  <strong className="text-foreground">Causas prováveis:</strong>{" "}
                  {d.causas}
                </p>
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Como avaliamos:</strong>{" "}
                  {d.avaliacao}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Garantia e condições */}
      <section
        id="garantia-conserto"
        className="py-16 bg-muted/40 scroll-mt-20"
        aria-labelledby="garantia-conserto-titulo"
      >
        <div className="container max-w-4xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-emerald-500/15 text-emerald-700 px-3 py-1.5 rounded-full text-sm font-medium mb-3">
              <ShieldCheck className="h-4 w-4" /> Conforme o CDC
            </div>
            <h2
              id="garantia-conserto-titulo"
              className="font-display text-2xl md:text-3xl font-bold mb-3"
            >
              Garantia do conserto e condições de atendimento
            </h2>
            <p className="text-muted-foreground">
              Avaliação sem compromisso e regras claras antes de qualquer
              execução.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-card rounded-xl border border-border/50 p-5">
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <Check className="h-5 w-5 text-emerald-600" /> Orçamento sem
                compromisso
              </h3>
              <ul className="text-sm text-muted-foreground space-y-1.5 list-disc pl-5">
                <li>Diagnóstico inicial gratuito via WhatsApp por foto/vídeo.</li>
                <li>
                  Visita técnica em domicílio com taxa simbólica abatida do
                  conserto se aprovado.
                </li>
                <li>
                  Você só paga após aprovar o orçamento por escrito (Pix,
                  cartão ou dinheiro).
                </li>
              </ul>
            </div>
            <div className="bg-card rounded-xl border border-border/50 p-5">
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-600" /> Garantia
                a partir de R$ 300
              </h3>
              <ul className="text-sm text-muted-foreground space-y-1.5 list-disc pl-5">
                <li>
                  <strong>90 dias</strong> de garantia em mão de obra para
                  consertos a partir de <strong>R$ 300</strong>.
                </li>
                <li>
                  Peças com garantia do fabricante (mínimo 90 dias, conforme
                  art. 26 do CDC).
                </li>
                <li>
                  Reincidência do mesmo defeito é coberta sem custo adicional
                  dentro do prazo.
                </li>
              </ul>
            </div>
          </div>
          <p className="text-xs text-muted-foreground text-center mt-6">
            Garantia limitada a defeitos relacionados ao reparo executado.
            Mau uso, quedas, infiltração e violação por terceiros não estão
            cobertos. Termo de garantia entregue por e-mail/WhatsApp.
          </p>
        </div>
      </section>
    </>
  );

  return (
    <>
      <Helmet>
        <title>Assistência Técnica Curitiba | Conserto de Eletrodomésticos | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Assistência técnica em Curitiba e região. Conserto de eletrodomésticos, linha branca, linha marrom, eletrônicos e ferramentas. A partir de R$ 99,99. Ligue: (41) 9745-2053"
        />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/assistencia-tecnica" />
      </Helmet>
      <ServicePageTemplate
        title="Assistência Técnica"
        subtitle="Conserto de eletrodomésticos, eletrônicos e ferramentas"
        description="Assistência técnica especializada para linha branca (geladeira, máquina de lavar), linha marrom (TV, som), eletrodomésticos e conserto de ferramentas elétricas."
        icon={Settings}
        services={services}
        benefits={benefits}
        relatedLinks={relatedLinks}
        midSlot={<PrecisoTecnicoBanner variant="default" />}
        extraSections={extraSections}
        schemaData={{
          serviceName: "Assistência Técnica",
          serviceDescription: "Assistência técnica em Curitiba e região. Conserto de eletrodomésticos, linha branca, linha marrom, eletrônicos e ferramentas.",
          serviceUrl: "https://www.mestredosservicos.com.br/assistencia-tecnica",
          serviceType: "ApplianceRepair"
        }}
      />
    </>
  );
};

export default AssistenciaTecnica;
