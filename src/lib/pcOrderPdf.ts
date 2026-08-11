/**
 * Pré-Ordem de Serviço de montagem de PC gerada a partir do mini-wizard.
 * Serve como comprovante de abertura do atendimento — o cliente baixa no site
 * e anexa no WhatsApp junto com as fotos/vídeos obrigatórios.
 * jsPDF (~415 KB) é carregado sob demanda.
 */
let _JsPDFCtor: typeof import("jspdf").jsPDF | null = null;
const loadJsPDF = async () => {
  if (!_JsPDFCtor) {
    const mod = await import("jspdf");
    _JsPDFCtor = mod.jsPDF;
  }
  return _JsPDFCtor;
};

const AZUL: [number, number, number] = [15, 52, 96];
const CINZA: [number, number, number] = [90, 96, 110];

export interface PcOrderInput {
  protocolo: string;
  uso?: string | null;
  modelo?: string | null;
  pecas?: string | null;
  listaPecas?: string | null;
  cidade?: string | null;
  bairro?: string | null;
  aceite: boolean;
  /** URLs das fotos/vídeos das peças enviados no wizard. */
  anexos?: string[];
  /** Consentimento LGPD para tratamento dos dados e arquivos. */
  lgpd?: boolean;
}

/** Protocolo local, legível e curto — MP-AAMMDD-XXXX. */
export const buildPcProtocol = () => {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `MP-${String(d.getFullYear()).slice(2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${rand}`;
};

export const generatePcOrderPdf = async (input: PcOrderInput) => {
  const JsPDF = await loadJsPDF();
  const doc = new JsPDF({ unit: "mm", format: "a4" });
  const W = doc.internal.pageSize.getWidth();

  doc.setFillColor(...AZUL);
  doc.rect(0, 0, W, 26, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("Pré-Ordem de Serviço — Montagem de computador", 14, 12);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text("Mestre dos Serviços • Curitiba e Região Metropolitana • WhatsApp (41) 9 9745-2053", 14, 19);

  let y = 36;
  doc.setTextColor(...AZUL);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text(`Protocolo: ${input.protocolo}`, 14, y);
  y += 7;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...CINZA);
  doc.text(`Aberta em: ${new Date().toLocaleString("pt-BR")}`, 14, y);
  y += 9;

  doc.setDrawColor(220, 224, 230);
  doc.line(14, y, W - 14, y);
  y += 8;

  doc.setTextColor(...AZUL);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Dados informados no orçamento", 14, y);
  y += 8;

  const linhas: [string, string][] = [
    ["Serviço", "Montagem de computador / PC Gamer"],
    ["Uso pretendido", input.uso || "não informado"],
    ["Configuração / modelo", input.modelo || "a definir com o técnico"],
    ["Origem das peças", input.pecas || "não informado"],
    ["Lista de peças", input.listaPecas || "—"],
    ["Cidade", input.cidade || "não informada"],
    ["Bairro", input.bairro || "—"],
    ["Aceite de termos", input.aceite ? "Aceito no site (termos, preços e política de peças)" : "Pendente"],
  ];

  linhas.push([
    "Consentimento LGPD",
    input.lgpd
      ? "Autorizado no site (tratamento de dados e arquivos para atendimento)"
      : "Pendente",
  ]);
  linhas.push([
    "Fotos/vídeos anexados",
    input.anexos && input.anexos.length
      ? `${input.anexos.length} arquivo(s) enviados — links abaixo`
      : "Nenhum arquivo enviado no site",
  ]);

  linhas.forEach(([k, v]) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(20, 24, 32);
    doc.text(`${k}:`, 14, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...CINZA);
    const wrapped: string[] = doc.splitTextToSize(v, W - 70);
    wrapped.forEach((line, i) => {
      doc.text(line, 55, y + i * 4.6);
    });
    y += Math.max(6.5, wrapped.length * 4.6 + 2);
  });

  y += 2;
  doc.setDrawColor(220, 224, 230);
  doc.line(14, y, W - 14, y);
  y += 8;

  if (input.anexos && input.anexos.length) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...AZUL);
    doc.text("Anexos enviados (fotos/vídeos das peças)", 14, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...CINZA);
    input.anexos.slice(0, 12).forEach((url, i) => {
      doc.splitTextToSize(`${i + 1}. ${url}`, W - 28).forEach((line: string) => {
        doc.text(line, 14, y);
        y += 3.8;
      });
    });
    y += 6;
    doc.setDrawColor(220, 224, 230);
    doc.line(14, y, W - 14, y);
    y += 8;
  }

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...AZUL);
  doc.text("Condições registradas", 14, y);
  y += 6;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...CINZA);
  [
    "O envio de fotos e vídeos das peças ou do equipamento é obrigatório para iniciar o atendimento.",
    "Diagnóstico de R$ 99,99 (até 30 minutos). Valor mínimo de serviço de R$ 300,00.",
    "Sem promessa de FPS, benchmark ou desempenho em software específico. Overclock não é executado.",
    "Peça fornecida pelo cliente: garantia do fornecedor. Mão de obra de montagem e configuração é nossa.",
    "Valor declarado do equipamento é referência de mensuração; em sinistro a apuração técnica pode ser inferior a 1/3.",
    "Esta pré-OS confirma a abertura do atendimento; a Ordem de Serviço definitiva é emitida após o diagnóstico.",
    "LGPD: dados e arquivos são usados apenas para orçamento, execução e garantia, armazenados em ambiente restrito e removidos mediante solicitação.",
  ].forEach((o) => {
    doc.splitTextToSize(`• ${o}`, W - 28).forEach((line: string) => {
      doc.text(line, 14, y);
      y += 4.2;
    });
  });

  y += 10;
  doc.setDrawColor(150, 156, 168);
  doc.line(14, y, 90, y);
  doc.line(W - 90, y, W - 14, y);
  y += 4.5;
  doc.setFontSize(8);
  doc.text("Assinatura do técnico", 14, y);
  doc.text("Assinatura do cliente", W - 90, y);

  doc.save(`pre-ordem-servico-${input.protocolo}.pdf`);
};