import type { jsPDF as JsPDFType } from "jspdf";

// Lazy import: o bundle do jspdf (~415 KB) só é baixado quando o usuário
// clica para gerar/baixar o PDF. Mantemos o tipo via `import type`.
let _JsPDFCtor: typeof import("jspdf").jsPDF | null = null;
const loadJsPDF = async () => {
  if (!_JsPDFCtor) {
    const mod = await import("jspdf");
    _JsPDFCtor = mod.jsPDF;
  }
  return _JsPDFCtor;
};

/**
 * Gera uma prévia parcial (1 página) do Checklist PMOC para condomínios.
 * O checklist completo (~12 páginas) será entregue na Fase 3 por e-mail
 * para os pré-cadastrados.
 */
export interface PmocPdfInput {
  nome?: string | null;
  organizacao?: string | null;
  cidade?: string | null;
  unidades?: number | null;
  policyVersion: string;
}

const COR_PRIMARIA: [number, number, number] = [15, 52, 96]; // azul corporativo
const COR_SECUNDARIA: [number, number, number] = [233, 69, 96]; // accent

const ITENS = [
  ["1.", "Cadastro técnico", "Marca, modelo, BTU/h, ano e localização de cada split / central."],
  ["2.", "Plano de manutenção", "Cronograma trimestral conforme Lei 13.589/2018 e Portaria 3.523/98."],
  ["3.", "Higienização anual", "Produto registrado na Anvisa; relatório fotográfico antes/depois."],
  ["4.", "Inspeção elétrica", "Disjuntores, DR/DPS, corrente, aterramento e termografia."],
  ["5.", "Pressão de gás", "Verificação anual; recarga somente com técnico habilitado."],
  ["6.", "Qualidade do ar (IAQ)", "Quando aplicável: salões, auditórios, ambientes coletivos."],
  ["7.", "Responsável técnico", "PMOC assinado por engenheiro/técnico habilitado e ART."],
  ["8.", "Entrega ao síndico", "Relatório mensal, alertas de pendência e plano corretivo."],
];

export const generatePmocPreviewPdf = async (input: PmocPdfInput): Promise<JsPDFType> => {
  const JsPDF = await loadJsPDF();
  const doc = new JsPDF({ unit: "mm", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();

  // Header
  doc.setFillColor(...COR_PRIMARIA);
  doc.rect(0, 0, pageW, 28, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("Checklist PMOC para Condomínios", 14, 14);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("Prévia parcial — Mestre dos Serviços (Curitiba e RMC)", 14, 21);

  // Identificação
  doc.setTextColor(40, 40, 40);
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Pré-cadastro confirmado", 14, 40);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);

  const linhas = [
    `Responsável: ${input.nome || "—"}`,
    `Organização: ${input.organizacao || "—"}`,
    `Cidade: ${input.cidade || "Curitiba / RMC"}`,
    `Unidades estimadas: ${input.unidades ?? "—"}`,
    `Gerado em: ${new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}`,
    `Versão da política LGPD: ${input.policyVersion}`,
  ];
  linhas.forEach((t, i) => doc.text(t, 14, 47 + i * 5));

  // Linha separadora
  doc.setDrawColor(...COR_SECUNDARIA);
  doc.setLineWidth(0.5);
  doc.line(14, 84, pageW - 14, 84);

  // Checklist
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(...COR_PRIMARIA);
  doc.text("Itens essenciais (prévia)", 14, 92);

  doc.setTextColor(40, 40, 40);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  let y = 100;
  ITENS.forEach(([n, titulo, desc]) => {
    doc.setFont("helvetica", "bold");
    doc.text(`${n} ${titulo}`, 14, y);
    doc.setFont("helvetica", "normal");
    const split = doc.splitTextToSize(desc, pageW - 28);
    doc.text(split, 14, y + 5);
    y += 5 + split.length * 4.5 + 3;
  });

  // Aviso
  doc.setFontSize(8.5);
  doc.setTextColor(120, 120, 120);
  const aviso = doc.splitTextToSize(
    "Esta é uma prévia parcial. O checklist completo (procedimentos detalhados, modelos de ata e relatório mensal) será enviado por e-mail no lançamento (Fase 3). Garantias estendidas 15/30 anos exigem contrato de manutenção preventiva.",
    pageW - 28,
  );
  doc.text(aviso, 14, 270);

  // Footer
  doc.setFillColor(...COR_PRIMARIA);
  doc.rect(0, 285, pageW, 12, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(9);
  doc.text(
    "Mestre dos Serviços • www.mestredosservicos.com.br • WhatsApp B2B (41) 9 9745-2053",
    pageW / 2,
    292,
    { align: "center" },
  );

  return doc;
};

export const downloadPmocPreviewPdf = async (input: PmocPdfInput) => {
  const doc = await generatePmocPreviewPdf(input);
  const safeName = (input.organizacao || input.nome || "condominio")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .toLowerCase();
  doc.save(`checklist-pmoc-previa-${safeName}.pdf`);
};