import { useState } from "react";
import { Download } from "lucide-react";
import { trackPdfDownload } from "@/lib/track";
import { cn } from "@/lib/utils";

/**
 * Gera o mídia kit em PDF no cliente (jsPDF sob demanda) com exatamente o
 * mesmo conteúdo publicado em /publicidade — nada de números não auditados.
 * `surface` permite comparar desempenho do CTA principal vs. rodapé no GA4.
 */
const LINHAS: [string, string][] = [
  ["Cobertura editorial", "Curitiba, Sao Jose dos Pinhais, Pinhais, Colombo, Araucaria, Campo Largo e Piraquara"],
  ["Paginas publicadas", "Mais de 1.200 rotas indexaveis entre servicos, cidades, bairros e conteudo educativo"],
  ["Perfil do publico", "Moradores, sindicos, administradoras, imobiliarias e responsaveis por facilities"],
  ["Formatos aceitos", "Display responsivo, patrocinio de secao e publieditorial identificado"],
  ["Posicoes", "Topo de conteudo, meio de artigo, sidebar desktop e rodape de paginas locais"],
  ["O que nao aceitamos", "Anuncios enganosos, conteudo adulto, jogos de azar, emprestimo predatorio e falsas garantias"],
  ["Privacidade", "Scripts de anuncio carregam apenas apos consentimento (Consent Mode v2)"],
  ["Contato comercial", "WhatsApp (41) 9 9745-2053 - www.mestredosservicos.com.br/publicidade"],
];

interface Props {
  surface: string;
  className?: string;
  label?: string;
}

const MidiaKitDownloadButton = ({ surface, className, label = "Baixar mídia kit (PDF)" }: Props) => {
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    trackPdfDownload({ surface, label: "midia_kit", category: "publicidade" });
    setLoading(true);
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({ unit: "pt", format: "a4" });
      const M = 48;
      let y = 64;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      doc.text("Midia kit - Mestre dos Servicos", M, y);
      y += 22;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(90, 96, 110);
      doc.text("Portal tecnico de assistencia e manutencao - Curitiba e Regiao Metropolitana", M, y);
      y += 26;
      doc.setTextColor(20, 20, 20);
      LINHAS.forEach(([k, v]) => {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.text(k, M, y);
        y += 14;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        const lines = doc.splitTextToSize(v, 500) as string[];
        doc.text(lines, M, y);
        y += lines.length * 13 + 12;
      });
      doc.setFontSize(9);
      doc.setTextColor(90, 96, 110);
      doc.text(
        "Metricas de audiencia sao enviadas sob solicitacao, extraidas da conta de analytics do portal.",
        M,
        y + 6,
      );
      doc.save("midia-kit-mestre-dos-servicos.pdf");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handle}
      disabled={loading}
      data-cta-surface={surface}
      className={cn(
        "inline-flex items-center gap-2 rounded-md border border-current/30 px-3 py-1.5 text-sm font-semibold underline-offset-2 hover:underline disabled:opacity-60",
        className,
      )}
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      {loading ? "Gerando PDF…" : label}
    </button>
  );
};

export default MidiaKitDownloadButton;