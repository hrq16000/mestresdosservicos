// FAQs específicas para variantes de conserto de TV Smart em uma cidade.
// Alimenta o `extraFaqs` do ServiceLocationPageTemplate (que já converte em FAQPage JSON-LD).

import type { FaqEntry } from "./servicoEnrichment";

export interface TvSmartFaqPrices {
  conserto?: string;       // ex: "R$ 299,99"
  trocaTela?: string;      // ex: "R$ 399,99"
  semImagem?: string;      // ex: "R$ 249,99"
  wifi?: string;           // ex: "R$ 99,99"
}

const DEFAULTS: Required<TvSmartFaqPrices> = {
  conserto: "R$ 299,99",
  trocaTela: "R$ 399,99",
  semImagem: "R$ 249,99",
  wifi: "R$ 99,99",
};

export function tvSmartFaqs(city: string, prices: TvSmartFaqPrices = {}): FaqEntry[] {
  const p = { ...DEFAULTS, ...prices };
  return [
    {
      q: `Como funciona o conserto de TV Smart em ${city}?`,
      a: `Envie fotos do defeito e o modelo pelo WhatsApp. Confirmamos o valor (a partir de ${p.conserto}) e agendamos visita em domicílio no mesmo dia em ${city} para TVs acima de 42". Diagnóstico documentado e garantia de 90 dias na mão de obra.`,
    },
    {
      q: `Vocês fazem troca de tela de TV Smart em ${city}?`,
      a: `Sim. A mão de obra de troca de tela em ${city} parte de ${p.trocaTela}. A peça (display) é orçada à parte conforme modelo e polegada. Enviamos o parecer técnico por WhatsApp após foto do defeito — comparamos custo x TV nova para você decidir.`,
    },
    {
      q: `Minha TV Smart está sem imagem, tem som — conserta em ${city}?`,
      a: `Sim. TV Smart sem imagem em ${city} costuma ser backlight, fonte ou T-CON. Diagnóstico documentado a partir de ${p.semImagem} (mão de obra), peças originais ou paralelas conforme sua preferência. Se não tiver conserto viável, você paga só R$ 99,99 do diagnóstico.`,
    },
    {
      q: `TV Smart não conecta no Wi-Fi ou apps travam — vocês resolvem em ${city}?`,
      a: `Sim. Problemas de Wi-Fi, Netflix/YouTube fora do ar, apps travando e reset de firmware em ${city} são resolvidos a partir de ${p.wifi} (até 20 min). Fazemos remotamente ou em domicílio conforme o modelo (Samsung Tizen, LG webOS, Android TV, Roku).`,
    },
    {
      q: `Quais marcas de TV Smart consertam em ${city}?`,
      a: `Somos assistência multimarcas em ${city}: Samsung, LG, Sony, TCL, Philco, AOC, Panasonic, Philips, Semp Toshiba, Britânia, HQ, Multilaser e outras. Trabalhamos com LED, QLED, OLED e Mini-LED até 85 polegadas.`,
    },
  ];
}