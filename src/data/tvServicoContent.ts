/**
 * Conteúdo (pricing, FAQ, galeria) das rotas dinâmicas de TV Smart / Troca de
 * Tela / Wi-Fi por cidade e bairro. Curitiba mantém páginas dedicadas com
 * conteúdo próprio; RMC usa este dataset centralizado.
 */
import tvBancada from "@/assets/tv-smart-bancada.jpg";
import tvTrocaTela from "@/assets/tv-troca-tela.jpg";
import wifiMesh from "@/assets/wifi-mesh-instalacao.jpg";
import tvFerramentas from "@/assets/tv-smart-ferramentas.jpg";
import type { TVFaqEntry, TVGalleryImage, TVPriceRow } from "@/components/TVServicePageTemplate";

export const TV_SMART_GALLERY: TVGalleryImage[] = [
  {
    src: tvBancada,
    alt: "Técnico realizando reparo em placa T-CON de TV Smart em bancada",
    caption: "Diagnóstico com multímetro e osciloscópio",
  },
  {
    src: tvFerramentas,
    alt: "Kit profissional para conserto de TV Smart: multímetro, placa T-CON e fitas de LED",
    caption: "Peças e ferramentas certificadas",
  },
  {
    src: tvTrocaTela,
    alt: "Técnico manipulando display quebrado de TV com luvas de proteção",
    caption: "Substituição de display / backlight",
  },
];

export const TROCA_TELA_GALLERY: TVGalleryImage[] = [
  {
    src: tvTrocaTela,
    alt: "Remoção do display LCD trincado de TV Smart de 55 polegadas",
    caption: "Retirada do display trincado",
  },
  {
    src: tvBancada,
    alt: "Verificação do cabo LVDS antes da instalação do novo display",
    caption: "Checagem de cabo LVDS e T-CON",
  },
  {
    src: tvFerramentas,
    alt: "Fitas de backlight LED e placas para reposição em TV Smart",
    caption: "Peças de reposição originais/paralelas",
  },
];

export const WIFI_GALLERY: TVGalleryImage[] = [
  {
    src: wifiMesh,
    alt: "Roteador Wi-Fi mesh sendo instalado em sala de residência",
    caption: "Instalação de mesh residencial",
  },
  {
    src: tvBancada,
    alt: "Configuração de rede em Smart TV via cabo e Wi-Fi",
    caption: "Configuração de Smart TV no Wi-Fi",
  },
  {
    src: tvFerramentas,
    alt: "Ferramentas de crimpagem e certificação de cabo estruturado",
    caption: "Cabeamento estruturado e crimpagem",
  },
];

export const TV_SMART_PRICES: TVPriceRow[] = [
  { item: "Diagnóstico em domicílio (TV Smart)", price: "R$ 99,99", duration: "até 30 min" },
  { item: "Conserto de TV Smart (mão de obra)", price: "A partir de R$ 299,99", duration: "1h a 3h" },
  { item: "TV Smart sem imagem (backlight/fonte/T-CON)", price: "A partir de R$ 249,99", duration: "1h a 2h" },
  { item: "Reset de firmware / apps travando", price: "R$ 99,99", duration: "até 30 min" },
  { item: "Placa principal / componentes específicos", price: "Sob orçamento", duration: "2h a 5h" },
];

export const TROCA_TELA_PRICES: TVPriceRow[] = [
  { item: "Diagnóstico (viabilidade e cotação do display)", price: "R$ 99,99", duration: "até 30 min" },
  { item: "Troca de tela — TVs 32\" a 42\" (mão de obra)", price: "A partir de R$ 399,99", duration: "1h30 a 2h30" },
  { item: "Troca de tela — TVs 43\" a 55\" (mão de obra)", price: "A partir de R$ 499,99", duration: "2h a 3h" },
  { item: "Troca de tela — TVs 65\" a 85\" (mão de obra)", price: "A partir de R$ 699,99", duration: "3h a 4h" },
  { item: "Display (peça)", price: "Sob orçamento por modelo", duration: "cotação em até 24h" },
];

export const WIFI_PRICES: TVPriceRow[] = [
  { item: "Diagnóstico e otimização de rede Wi-Fi existente", price: "R$ 99,99", duration: "até 30 min" },
  { item: "Instalação e configuração de roteador", price: "R$ 149,99", duration: "45 min a 1h" },
  { item: "Instalação de repetidor / extensor de sinal", price: "R$ 149,99", duration: "45 min a 1h" },
  { item: "Sistema mesh (2 a 3 nós)", price: "A partir de R$ 299,99", duration: "1h30 a 2h30" },
  { item: "Cabeamento estruturado por ponto", price: "A partir de R$ 199,99/ponto", duration: "sob projeto" },
  { item: "Configuração de Smart TV / streaming em Wi-Fi", price: "R$ 99,99", duration: "até 30 min" },
];

export const TV_BRANDS = [
  "Samsung", "LG", "Sony", "TCL", "Philco", "AOC",
  "Panasonic", "Philips", "Semp Toshiba", "Britânia", "Multilaser", "HQ",
];

export function tvSmartFaqsFor(place: string, cityLabel?: string): TVFaqEntry[] {
  const region = cityLabel ? `${place} (${cityLabel})` : place;
  return [
    {
      q: `Como funciona o conserto de TV Smart em ${region}?`,
      a: `Envie fotos/vídeo do defeito e o modelo pelo WhatsApp (41) 99745-2053. Confirmamos o valor (a partir de R$ 299,99) e agendamos visita em domicílio no mesmo dia em ${region} para TVs acima de 42". Diagnóstico documentado e garantia de 90 dias na mão de obra.`,
    },
    {
      q: `Vocês trocam tela de TV Smart em ${region}?`,
      a: `Sim. A mão de obra parte de R$ 399,99 e o display é orçado à parte por modelo. Enviamos comparativo custo x TV nova antes de agendar.`,
    },
    {
      q: `TV sem imagem, tem som — conserta em ${region}?`,
      a: `Sim. Costuma ser backlight, fonte ou T-CON. Mão de obra a partir de R$ 249,99. Se não tiver conserto viável, você paga só R$ 99,99 do diagnóstico.`,
    },
    {
      q: `Quais marcas atendem em ${region}?`,
      a: `Samsung, LG, Sony, TCL, Philco, AOC, Panasonic, Philips, Semp Toshiba, Britânia, HQ e Multilaser — LED, QLED, OLED e Mini-LED até 85 polegadas.`,
    },
    {
      q: "Qual a garantia?",
      a: "90 dias na mão de obra + prazo do fornecedor na peça (30 a 90 dias).",
    },
  ];
}

export function trocaTelaFaqsFor(place: string): TVFaqEntry[] {
  return [
    {
      q: `Quanto custa trocar a tela de TV em ${place}?`,
      a: `Mão de obra em ${place} parte de R$ 399,99 (32"–42") e chega a R$ 699,99 (65"–85"). O display é orçado à parte por modelo. Enviamos parecer técnico e comparativo com TV nova antes de você decidir.`,
    },
    {
      q: "Vale mais a pena trocar a tela ou comprar TV nova?",
      a: "Se o custo total (peça + mão de obra) ficar acima de 60% do valor de uma TV nova equivalente, geralmente recomendamos substituição. Mostramos os dois cenários com transparência.",
    },
    {
      q: "Qual a garantia da troca de tela?",
      a: "90 dias na mão de obra e o prazo do fabricante da peça (30 a 90 dias conforme fornecedor).",
    },
    {
      q: `Fazem em domicílio em ${place}?`,
      a: `Sim. Para TVs acima de 50" fazemos preferencialmente no domicílio em ${place}. TVs menores podem ser levadas até a bancada para reduzir custo.`,
    },
  ];
}

export function wifiFaqsFor(place: string): TVFaqEntry[] {
  return [
    {
      q: `Quanto custa configurar Wi-Fi em ${place}?`,
      a: `Diagnóstico e otimização de rede existente parte de R$ 99,99 (até 30 min). Instalação de roteador R$ 149,99. Sistema mesh a partir de R$ 299,99. Cabeamento estruturado a partir de R$ 199,99/ponto.`,
    },
    {
      q: "Internet lenta — vocês resolvem sem trocar plano?",
      a: "Sim. Em 70% dos casos o problema é posicionamento do roteador, canais congestionados, firmware desatualizado ou falta de mesh. Medimos velocidade em cada cômodo antes de sugerir equipamento novo.",
    },
    {
      q: `Instalam mesh de qual marca em ${place}?`,
      a: "TP-Link Deco, Mercusys Halo, Xiaomi, Intelbras Twibi, Asus ZenWiFi e outras. Se você já comprou o kit, configuramos. Se ainda vai comprar, indicamos o mais adequado.",
    },
    {
      q: `Fazem cabeamento estruturado em ${place}?`,
      a: `Sim. Passagem de cabo, crimpagem, patch panel e organização de rack para residências e escritórios em ${place}. Ideal para home office, streaming 4K e câmeras IP.`,
    },
    {
      q: `Configuram impressora em rede em ${place}?`,
      a: `Sim, quando a impressora já está funcional: instalamos o driver oficial, colocamos o equipamento na rede Wi-Fi ou cabeada, definimos IP fixo, liberamos o compartilhamento entre os computadores e destravamos a fila de impressão. Também reconfiguramos após troca de roteador.`,
    },
    {
      q: "Vocês consertam a impressora nesta visita de rede?",
      a: "Não. Nesta página o atendimento de impressoras e periféricos se limita à configuração, comunicação e compartilhamento em rede. Defeitos mecânicos ou eletrônicos (roletes, fusor, cabeçote, placa) dependem de assistência específica para o equipamento.",
    },
  ];
}

export function waMessageFor(service: string, city: string, neighborhood?: string): string {
  const loc = neighborhood ? `${neighborhood}, ${city}` : city;
  return `Olá! Preciso de ${service} em ${loc}. Vou enviar foto/vídeo do defeito para diagnóstico.`;
}