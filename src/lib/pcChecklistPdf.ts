/**
 * Checklist final de entrega para PC Gamer / Desktops montados.
 * O jsPDF (~415 KB) é carregado sob demanda, só quando o usuário baixa o PDF.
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

export const PC_CHECKLIST_ITENS: { t: string; d: string }[] = [
  { t: "BIOS/UEFI", d: "Boot configurado, perfil XMP/EXPO ativo, data/hora e curvas de ventoinha ajustadas." },
  { t: "Drivers oficiais", d: "Chipset, rede, áudio e vídeo instalados a partir do site do fabricante." },
  { t: "Teste de memória", d: "MemTest executado até a conclusão dos ciclos, sem erros registrados." },
  { t: "Teste de temperatura", d: "Temperatura de CPU e GPU sob carga comparada ao limite do fabricante." },
  { t: "Teste de estabilidade", d: "Stress test prolongado, sem travamento, reinício ou desligamento." },
  { t: "Armazenamento", d: "SSD/HDD reconhecidos, saúde S.M.A.R.T. verificada e partições corretas." },
  { t: "Cabeamento e fluxo de ar", d: "Cabos organizados, ventoinhas no sentido correto, sem contato com dissipadores." },
  { t: "Conferência final", d: "Portas USB, áudio, rede e inicialização limpa validados na frente do cliente ou em vídeo." },
];

export interface PcChecklistInput {
  cliente?: string | null;
  cidade?: string | null;
  uso?: string | null;
  pecasCliente?: boolean;
}

export const generatePcChecklistPdf = async (input: PcChecklistInput = {}) => {
  const JsPDF = await loadJsPDF();
  const doc = new JsPDF({ unit: "mm", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  let y = 18;

  doc.setFillColor(...AZUL);
  doc.rect(0, 0, W, 26, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("Checklist final de entrega — PC Gamer / Desktop", 14, 12);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text("Mestre dos Serviços • Curitiba e Região Metropolitana • WhatsApp (41) 9 9745-2053", 14, 19);

  y = 36;
  doc.setTextColor(...CINZA);
  doc.setFontSize(9);
  const meta = [
    `Cliente: ${input.cliente || "____________________"}`,
    `Cidade: ${input.cidade || "____________________"}`,
    `Uso pretendido: ${input.uso || "____________________"}`,
    `Peças fornecidas pelo cliente: ${input.pecasCliente ? "Sim" : "Não / não informado"}`,
    `Data: ____/____/______`,
  ];
  meta.forEach((m) => {
    doc.text(m, 14, y);
    y += 5.5;
  });

  y += 4;
  doc.setDrawColor(220, 224, 230);
  doc.line(14, y, W - 14, y);
  y += 8;

  doc.setTextColor(...AZUL);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Itens validados antes da entrega", 14, y);
  y += 8;

  PC_CHECKLIST_ITENS.forEach((item, i) => {
    doc.setDrawColor(...AZUL);
    doc.rect(14, y - 3.5, 4, 4);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(20, 24, 32);
    doc.text(`${i + 1}. ${item.t}`, 21, y);
    y += 5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...CINZA);
    doc.splitTextToSize(item.d, W - 40).forEach((line: string) => {
      doc.text(line, 21, y);
      y += 4.5;
    });
    y += 3.5;
  });

  y += 2;
  doc.setDrawColor(220, 224, 230);
  doc.line(14, y, W - 14, y);
  y += 7;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...AZUL);
  doc.text("Observações importantes", 14, y);
  y += 6;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...CINZA);
  const obs = [
    "Não há promessa de FPS, pontuação de benchmark ou desempenho em software específico.",
    "Overclock manual não é executado e não é coberto pela garantia de montagem.",
    "Peça fornecida pelo cliente tem garantia do fornecedor de origem; emitimos laudo técnico para apoiar a troca.",
    "Garantia de mão de obra de montagem e configuração conforme os Termos e Condições publicados no site.",
    "O envio de fotos e vídeos das peças ou do equipamento é obrigatório para iniciar o atendimento.",
  ];
  obs.forEach((o) => {
    doc.splitTextToSize(`• ${o}`, W - 28).forEach((line: string) => {
      doc.text(line, 14, y);
      y += 4.2;
    });
  });

  y += 8;
  doc.setDrawColor(150, 156, 168);
  doc.line(14, y, 90, y);
  doc.line(W - 90, y, W - 14, y);
  y += 4.5;
  doc.setFontSize(8);
  doc.text("Assinatura do técnico", 14, y);
  doc.text("Assinatura do cliente", W - 90, y);

  doc.save("checklist-entrega-pc-mestre-dos-servicos.pdf");
};
