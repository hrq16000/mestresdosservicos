import { AlertTriangle, Search, Wrench } from "lucide-react";

type Defect = {
  titulo: string;
  sintomas: string[];
  causas: string[];
  avaliacao: string;
};

const DEFAULT_DEFECTS: Defect[] = [
  {
    titulo: "TV não liga (sem nenhum sinal)",
    sintomas: ["LED frontal apagado", "Sem som, sem imagem", "Não responde ao controle nem aos botões"],
    causas: ["Fonte queimada", "Fusível interno rompido", "Cabo de força ou tomada com defeito", "Placa principal danificada"],
    avaliacao: "Testar tomada e cabo. Se LED ficar apagado, geralmente é fonte/placa principal — orçamento médio R$ 350–700.",
  },
  {
    titulo: "Tela preta com som",
    sintomas: ["Áudio normal", "Tela completamente apagada", "LED de stand-by aceso"],
    causas: ["Backlight (LEDs internos) queimados", "Inversor/driver de tela com defeito", "T-CON com falha"],
    avaliacao: "Lanterna no painel revela imagem fraca = backlight. Reparo R$ 450–900 sem trocar o painel.",
  },
  {
    titulo: "Linhas verticais ou horizontais",
    sintomas: ["Faixas coloridas fixas", "Listras que aumentam com o calor", "Imagem dividida ou duplicada"],
    causas: ["Flat cable do painel descontatado", "T-CON com solda fria", "Painel LCD com falha interna"],
    avaliacao: "Em alguns casos resolve recolocando o flat (R$ 300–500). Painel danificado raramente compensa em TVs ≤ 50\".",
  },
  {
    titulo: "Tela quebrada / trincada",
    sintomas: ["Trincos visíveis no vidro", "Manchas pretas se espalhando", "Áreas sem imagem após queda/impacto"],
    causas: ["Impacto, queda ou pressão pontual", "Transporte indevido"],
    avaliacao: "Painel não tem reparo localizado — só troca completa. Em geral só compensa em 55\"+, OLED ou modelos premium. Diagnóstico honesto antes.",
  },
  {
    titulo: "Manchas escuras ou esverdeadas",
    sintomas: ["Mancha que não some", "Áreas escuras tipo 'borrão'", "Aparece após pancada interna"],
    causas: ["Pressão no painel LCD/LED", "Vazamento de cristal líquido"],
    avaliacao: "Sem reparo localizado — exige troca do painel. Avaliamos custo-benefício antes de qualquer despesa.",
  },
  {
    titulo: "TV liga e desliga sozinha",
    sintomas: ["Reinicia em loop", "Desliga após alguns minutos", "LED pisca padrão de erro"],
    causas: ["Capacitores estufados na fonte", "Superaquecimento da placa principal", "Atualização de firmware corrompida"],
    avaliacao: "Troca de capacitores R$ 250–400. Se persistir, placa principal — orçamento conforme modelo.",
  },
  {
    titulo: "Imagem com cores erradas / sem cor",
    sintomas: ["Tons rosa, verde ou azul dominantes", "Preto e branco apenas", "Cores invertidas"],
    causas: ["T-CON com defeito", "Conector do painel oxidado", "Configuração corrompida"],
    avaliacao: "Resetar TV primeiro. Se mantiver, é T-CON: R$ 350–650 dependendo do modelo.",
  },
  {
    titulo: "Smart TV sem Wi-Fi / apps travando",
    sintomas: ["Não conecta na rede", "Apps fechando sozinho", "Sistema lento"],
    causas: ["Módulo Wi-Fi com defeito", "Memória interna corrompida", "Firmware desatualizado"],
    avaliacao: "Atualização e reset costumam resolver (mão de obra R$ 150–250). Módulo Wi-Fi: R$ 200–400.",
  },
];

interface TVDefectsDetailProps {
  defects?: Defect[];
  title?: string;
  description?: string;
  className?: string;
}

const TVDefectsDetail = ({
  defects = DEFAULT_DEFECTS,
  title = "Defeitos comuns de TV e tela — sintomas, causas e como avaliar",
  description = "Identifique o problema antes do orçamento. Em todos os casos o diagnóstico é honesto e você só aprova o reparo se compensar.",
  className = "",
}: TVDefectsDetailProps) => {
  return (
    <section className={`py-12 md:py-16 bg-background ${className}`} aria-labelledby="tv-defects-title">
      <div className="container max-w-5xl">
        <div className="text-center mb-8 md:mb-10">
          <h2 id="tv-defects-title" className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
            {title}
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">{description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {defects.map((d) => (
            <article
              key={d.titulo}
              className="bg-card border border-border/60 rounded-xl p-5 card-lift hover:border-secondary/50 transition-colors"
            >
              <header className="flex items-start gap-2 mb-3">
                <AlertTriangle className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <h3 className="font-semibold text-base md:text-lg text-foreground">{d.titulo}</h3>
              </header>

              <div className="space-y-3 text-sm">
                <div>
                  <p className="font-semibold text-foreground/90 mb-1 text-xs uppercase tracking-wide flex items-center gap-1">
                    <Search className="h-3 w-3" /> Sintomas
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-0.5 ml-1">
                    {d.sintomas.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-semibold text-foreground/90 mb-1 text-xs uppercase tracking-wide">
                    Causas prováveis
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-0.5 ml-1">
                    {d.causas.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-secondary/10 border border-secondary/30 rounded-lg p-2.5 flex items-start gap-2">
                  <Wrench className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                  <p className="text-foreground/85 text-xs md:text-sm">
                    <strong className="font-semibold">Como avaliar: </strong>
                    {d.avaliacao}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Valores de referência. Orçamento final só após diagnóstico, sempre aprovado por você (CDC).
        </p>
      </div>
    </section>
  );
};

export default TVDefectsDetail;
