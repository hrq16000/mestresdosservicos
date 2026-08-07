/**
 * Registro central de créditos e licenciamento das fotos públicas usadas
 * nas páginas de cidade e bairro. Auditado no CI por scripts/check-image-credits.ts:
 * toda imagem exibida em rota local precisa ter entrada aqui com crédito e licença.
 */
export interface ImageCredit {
  /** Nome do arquivo em src/assets/services/ */
  file: string;
  /** Crédito exibido junto à imagem (obrigatório) */
  credit: string;
  /** Nome da licença (obrigatório) */
  license: string;
  /** URL dos termos da licença (obrigatório) */
  licenseUrl: string;
  /** Origem da foto — usada no relatório de auditoria */
  source: string;
  /** true = foto real de atendimento (sem IA) */
  realPhoto: boolean;
}

const OWN = {
  credit: "Acervo Mestre dos Serviços",
  license: "Uso proprietário autorizado",
  licenseUrl: "https://www.mestredosservicos.com.br/termos-de-uso",
  source: "Registro fotográfico de atendimentos próprios",
  realPhoto: true,
};

export const IMAGE_CREDITS: ImageCredit[] = [
  { file: "eletrica.jpg", ...OWN },
  { file: "hidraulica.jpg", ...OWN },
  { file: "pintura.jpg", ...OWN },
  { file: "marido-aluguel.jpg", ...OWN },
  { file: "informatica.jpg", ...OWN },
  { file: "cftv.jpg", ...OWN },
  { file: "montagem-moveis.jpg", ...OWN },
  { file: "assistencia-tecnica.jpg", ...OWN },
  { file: "assistencia-premium.jpg", ...OWN },
];

export function getImageCredit(file: string): ImageCredit | undefined {
  return IMAGE_CREDITS.find((c) => c.file === file);
}
