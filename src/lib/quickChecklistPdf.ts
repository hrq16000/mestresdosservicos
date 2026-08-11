/**
 * Checklists rápidos de verificação por sintoma (antes de acionar o técnico).
 * O jsPDF (~415 KB) é carregado sob demanda, apenas no clique de download.
 */
const AZUL: [number, number, number] = [15, 52, 96];
const CINZA: [number, number, number] = [90, 96, 110];

export interface QuickChecklist {
  slug: string;
  titulo: string;
  resumo: string;
  itens: { t: string; d: string }[];
  quandoParar: string[];
}

export const QUICK_CHECKLISTS: Record<string, QuickChecklist> = {
  "notebook-nao-liga": {
    slug: "notebook-nao-liga",
    titulo: "Notebook nao liga",
    resumo:
      "Verificacoes seguras que o usuario pode fazer em ate 10 minutos antes de acionar a assistencia tecnica.",
    itens: [
      { t: "Fonte e tomada", d: "Teste outra tomada e confirme se o LED da fonte acende com o cabo firme nos dois lados." },
      { t: "Carga minima", d: "Deixe carregando 30 minutos desligado antes de tentar ligar novamente." },
      { t: "Descarga residual", d: "Desconecte a fonte, segure o botao liga por 20 segundos e reconecte apenas a fonte." },
      { t: "Sinal de video", d: "Observe se ha luz de teclado, som de ventoinha ou imagem fraca contra a luz." },
      { t: "Monitor externo", d: "Conecte um monitor por HDMI para separar falha de tela de falha de placa." },
      { t: "Perifericos", d: "Remova pendrives, HD externo, dock e cartao de memoria e tente ligar limpo." },
      { t: "Historico", d: "Anote se houve queda, liquido, cheiro de queimado, oscilacao de energia ou atualizacao recente." },
    ],
    quandoParar: [
      "Cheiro de queimado, fumaca ou aquecimento anormal.",
      "Contato com liquido: nao tente ligar novamente.",
      "Bateria estufada ou carcaca deformada.",
    ],
  },
  "computador-lento": {
    slug: "computador-lento",
    titulo: "Computador lento",
    resumo:
      "Roteiro de triagem para separar lentidao por software de lentidao por hardware ou temperatura.",
    itens: [
      { t: "Espaco livre em disco", d: "Confirme pelo menos 15% do disco livre no volume do sistema." },
      { t: "Programas na inicializacao", d: "Liste o que abre junto com o sistema e desative o que nao usa." },
      { t: "Uso de CPU, memoria e disco", d: "Abra o gerenciador de tarefas em repouso e anote o processo com maior consumo." },
      { t: "Temperatura", d: "Observe ventoinha barulhenta, base quente e travamentos apos alguns minutos de uso." },
      { t: "Tipo de disco", d: "Verifique se o sistema roda em HD mecanico. A troca por SSD costuma ser o maior ganho." },
      { t: "Atualizacoes", d: "Confirme se ha atualizacao de sistema pendente ou reiniciando em loop." },
      { t: "Seguranca", d: "Anote pop-ups, extensoes desconhecidas no navegador e paginas de busca alteradas." },
    ],
    quandoParar: [
      "Ruido de clique no disco ou desligamento espontaneo.",
      "Tela azul recorrente ou arquivos desaparecendo.",
      "Suspeita de sequestro de dados: nao reinicie e nao formate.",
    ],
  },
};

export const generateQuickChecklistPdf = async (slug: string) => {
  const data = QUICK_CHECKLISTS[slug];
  if (!data) throw new Error(`Checklist desconhecido: ${slug}`);
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();

  doc.setFillColor(...AZUL);
  doc.rect(0, 0, W, 26, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text(`Checklist rapido - ${data.titulo}`, 14, 12);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text("Mestre dos Servicos - Curitiba e Regiao - WhatsApp (41) 9 9745-2053", 14, 19);

  let y = 36;
  doc.setTextColor(...CINZA);
  doc.setFontSize(10);
  for (const line of doc.splitTextToSize(data.resumo, W - 28) as string[]) {
    doc.text(line, 14, y);
    y += 5;
  }
  y += 4;

  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Verificacoes", 14, y);
  y += 7;

  data.itens.forEach((item, i) => {
    if (y > H - 40) {
      doc.addPage();
      y = 20;
    }
    doc.setDrawColor(...AZUL);
    doc.rect(14, y - 4, 4.5, 4.5);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(0, 0, 0);
    doc.text(`${i + 1}. ${item.t}`, 22, y);
    y += 5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(...CINZA);
    for (const line of doc.splitTextToSize(item.d, W - 40) as string[]) {
      doc.text(line, 22, y);
      y += 4.6;
    }
    y += 3;
  });

  if (y > H - 45) {
    doc.addPage();
    y = 20;
  }
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text("Pare e chame um tecnico se", 14, y);
  y += 6;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(...CINZA);
  for (const alerta of data.quandoParar) {
    for (const line of doc.splitTextToSize(`- ${alerta}`, W - 28) as string[]) {
      doc.text(line, 14, y);
      y += 4.6;
    }
  }
  y += 6;
  doc.setFontSize(9);
  doc.text(
    "Este checklist e informativo. Diagnostico definitivo depende de avaliacao tecnica presencial ou por triagem com fotos e videos.",
    14,
    y,
    { maxWidth: W - 28 },
  );

  doc.save(`checklist-${data.slug}.pdf`);
};
