import type { jsPDF as JsPDFType } from "jspdf";

// Lazy import: o jspdf só é baixado quando o usuário gera o PDF completo.
let _JsPDFCtor: typeof import("jspdf").jsPDF | null = null;
const loadJsPDF = async () => {
  if (!_JsPDFCtor) {
    const mod = await import("jspdf");
    _JsPDFCtor = mod.jsPDF;
  }
  return _JsPDFCtor;
};

/**
 * Checklist PMOC completo (multi-página), liberado APÓS confirmação
 * de e-mail (double opt-in). Inclui:
 *  - identificação do lead (personalização)
 *  - todos os procedimentos previstos na Lei 13.589/2018
 *  - cronograma trimestral / anual
 *  - cláusula de garantia atrelada a manutenção preventiva
 *  - modelo de ata para registro no condomínio
 */

export interface PmocFullPdfInput {
  nome?: string | null;
  organizacao?: string | null;
  cidade?: string | null;
  unidades?: number | null;
  email?: string | null;
  policyVersion: string;
  confirmedAt: string; // ISO
}

const COR_PRIMARIA: [number, number, number] = [15, 52, 96];
const COR_SECUNDARIA: [number, number, number] = [233, 69, 96];
const COR_TEXTO: [number, number, number] = [40, 40, 40];

const SECOES: { titulo: string; itens: { n: string; t: string; d: string }[] }[] = [
  {
    titulo: "1. Cadastro técnico dos equipamentos",
    itens: [
      { n: "1.1", t: "Inventário", d: "Marca, modelo, capacidade (BTU/h), ano de fabricação, número de série e localização exata de cada split, central e fancoil." },
      { n: "1.2", t: "Identificação visual", d: "Etiqueta em cada equipamento com código interno usado no PMOC." },
      { n: "1.3", t: "Documentação", d: "Manuais, NF de aquisição e ART de instalação arquivados em pasta digital do condomínio." },
    ],
  },
  {
    titulo: "2. Cronograma de manutenção (Lei 13.589/2018)",
    itens: [
      { n: "2.1", t: "Mensal", d: "Inspeção visual, limpeza de filtros, verificação de ruídos anormais e drenagem." },
      { n: "2.2", t: "Trimestral", d: "Higienização interna, inspeção elétrica, medição de temperatura insuflada/retorno." },
      { n: "2.3", t: "Semestral", d: "Limpeza da serpentina, verificação de pressão de gás e teste de vazamentos." },
      { n: "2.4", t: "Anual", d: "Higienização técnica com produto Anvisa, IAQ (qualidade do ar) e auditoria do plano." },
    ],
  },
  {
    titulo: "3. Inspeção elétrica (NBR 5410)",
    itens: [
      { n: "3.1", t: "Quadro dedicado", d: "Disjuntor exclusivo por equipamento, com identificação e capacidade correta." },
      { n: "3.2", t: "DR e DPS", d: "Proteção diferencial residual e contra surto dimensionados; teste anual de atuação." },
      { n: "3.3", t: "Termografia", d: "Medição infravermelha do quadro durante operação plena; tolerância < 10 °C entre fases." },
      { n: "3.4", t: "Aterramento", d: "Verificação de continuidade e resistência conforme NBR 5419." },
    ],
  },
  {
    titulo: "4. Higienização e qualidade do ar (IAQ)",
    itens: [
      { n: "4.1", t: "Produtos", d: "Apenas produtos registrados na Anvisa, com FISPQ arquivado." },
      { n: "4.2", t: "Ambientes coletivos", d: "Salões de festa, auditórios e portarias: análise de IAQ anual com laudo técnico." },
      { n: "4.3", t: "Registro fotográfico", d: "Antes/depois de cada higienização, anexado ao relatório mensal." },
    ],
  },
  {
    titulo: "5. Gás refrigerante",
    itens: [
      { n: "5.1", t: "Pressão", d: "Medição anual; recarga somente por técnico habilitado MOPP/CFC." },
      { n: "5.2", t: "Vazamentos", d: "Teste com detector eletrônico ou espuma; correção imediata e nova carga." },
      { n: "5.3", t: "Descarte", d: "Gás retirado coletado em cilindro de recolhimento (Resolução Conama 340)." },
    ],
  },
  {
    titulo: "6. Responsável técnico (RT) e documentação",
    itens: [
      { n: "6.1", t: "ART/TRT", d: "Plano assinado por engenheiro mecânico ou técnico habilitado, com ART/TRT registrada no conselho." },
      { n: "6.2", t: "Relatório mensal", d: "Entregue ao síndico com fotos, ocorrências, pendências e plano de ação." },
      { n: "6.3", t: "Relatório anual", d: "Auditoria do PMOC, atualização do inventário e renovação dos termos." },
    ],
  },
  {
    titulo: "7. Garantia estendida e cláusula de manutenção preventiva",
    itens: [
      { n: "7.1", t: "Vínculo obrigatório", d: "Garantias estendidas (5, 15 e 30 anos) só permanecem válidas com contrato de manutenção preventiva ativo no escopo correspondente." },
      { n: "7.2", t: "Perda de garantia", d: "Interrupção do contrato preventivo, intervenção de terceiros ou mau uso anulam a garantia estendida — garantia legal (CDC 90 dias) permanece." },
      { n: "7.3", t: "Acionamento", d: "Abertura via WhatsApp B2B (41) 9 9745-2053 ou /facilities/abrir-chamado com número de protocolo." },
    ],
  },
];

const ATA_MODELO = [
  "Aos ___ dias do mês de _______ de 20___, o condomínio _______________________________________",
  "reunido em Assembleia Geral, aprova a contratação do Plano de Manutenção, Operação e Controle",
  "(PMOC) dos sistemas de climatização, conforme Lei 13.589/2018, sendo o(a) profissional",
  "_______________________________________ (registro nº _______________) designado(a) como",
  "responsável técnico(a). O plano será revisado anualmente e o relatório mensal entregue ao(à)",
  "síndico(a) por meio digital. Encerrada a discussão, lavrou-se a presente ata.",
];

const FOOTER_TEXT =
  "Mestre dos Serviços • www.mestredosservicos.com.br • WhatsApp B2B (41) 9 9745-2053";

const renderHeader = (doc: JsPDFType, titulo: string) => {
  const pageW = doc.internal.pageSize.getWidth();
  doc.setFillColor(...COR_PRIMARIA);
  doc.rect(0, 0, pageW, 22, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Checklist PMOC para Condomínios", 14, 10);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(titulo, 14, 17);
};

const renderFooter = (doc: JsPDFType, page: number, total: number) => {
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  doc.setFillColor(...COR_PRIMARIA);
  doc.rect(0, pageH - 12, pageW, 12, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(8);
  doc.text(FOOTER_TEXT, pageW / 2, pageH - 5, { align: "center" });
  doc.text(`Página ${page} / ${total}`, pageW - 14, pageH - 5, { align: "right" });
};

export const generatePmocFullPdf = async (input: PmocFullPdfInput): Promise<JsPDFType> => {
  const JsPDF = await loadJsPDF();
  const doc = new JsPDF({ unit: "mm", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 14;
  const usable = pageW - margin * 2;

  // ===== Capa =====
  renderHeader(doc, "Versão completa (Lei 13.589/2018 + NBR 16401)");
  doc.setTextColor(...COR_TEXTO);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("PMOC — Plano de Manutenção,", margin, 50);
  doc.text("Operação e Controle", margin, 60);

  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text("Documento personalizado e validado por double opt-in (LGPD).", margin, 72);

  doc.setDrawColor(...COR_SECUNDARIA);
  doc.setLineWidth(0.6);
  doc.line(margin, 78, pageW - margin, 78);

  const ident = [
    `Responsável: ${input.nome || "—"}`,
    `Organização: ${input.organizacao || "—"}`,
    `E-mail confirmado: ${input.email || "—"}`,
    `Cidade / bairro: ${input.cidade || "Curitiba / RMC"}`,
    `Unidades estimadas: ${input.unidades ?? "—"}`,
    `Confirmação LGPD em: ${new Date(input.confirmedAt).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}`,
    `Versão da política: ${input.policyVersion}`,
  ];
  doc.setFontSize(10);
  ident.forEach((t, i) => doc.text(t, margin, 88 + i * 6));

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...COR_PRIMARIA);
  doc.text("Como usar este documento", margin, 140);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...COR_TEXTO);
  doc.setFontSize(10);
  const intro = doc.splitTextToSize(
    "Imprima as seções 1 a 6 e use-as como roteiro de auditoria com o responsável técnico. A seção 7 explica como manter as garantias estendidas (1, 3, 5, 10, 15 e 30 anos) atreladas à manutenção preventiva. A seção 8 traz um modelo de ata para aprovação em assembleia.",
    usable,
  );
  doc.text(intro, margin, 148);

  // ===== Seções =====
  SECOES.forEach((sec) => {
    doc.addPage();
    renderHeader(doc, sec.titulo);
    doc.setTextColor(...COR_TEXTO);
    let y = 32;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text(sec.titulo, margin, y);
    y += 8;
    doc.setFontSize(10);
    sec.itens.forEach((it) => {
      if (y > 250) {
        doc.addPage();
        renderHeader(doc, sec.titulo);
        y = 32;
      }
      doc.setFont("helvetica", "bold");
      doc.text(`${it.n} ${it.t}`, margin, y);
      doc.setFont("helvetica", "normal");
      const lines = doc.splitTextToSize(it.d, usable);
      doc.text(lines, margin, y + 5);
      y += 6 + lines.length * 4.6 + 3;
    });
  });

  // ===== Modelo de ata =====
  doc.addPage();
  renderHeader(doc, "8. Modelo de ata para aprovação em assembleia");
  doc.setTextColor(...COR_TEXTO);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("8. Modelo de ata (assembleia)", margin, 32);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  let y = 42;
  ATA_MODELO.forEach((ln) => {
    const wrapped = doc.splitTextToSize(ln, usable);
    doc.text(wrapped, margin, y);
    y += wrapped.length * 5 + 2;
  });

  doc.setFont("helvetica", "italic");
  doc.setFontSize(9);
  doc.setTextColor(120, 120, 120);
  doc.text(
    "Documento informativo. A execução do PMOC deve ser conduzida por profissional habilitado.",
    margin,
    y + 10,
  );

  // ===== Numerar páginas =====
  const total = doc.getNumberOfPages();
  for (let i = 1; i <= total; i++) {
    doc.setPage(i);
    renderFooter(doc, i, total);
  }

  return doc;
};

export const downloadPmocFullPdf = async (input: PmocFullPdfInput) => {
  const doc = await generatePmocFullPdf(input);
  const safe = (input.organizacao || input.nome || "condominio")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .toLowerCase();
  doc.save(`checklist-pmoc-completo-${safe}.pdf`);
};