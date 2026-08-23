import { Link } from "@/lib/router-compat";
import { Printer, Share2, AlertTriangle } from "lucide-react";

/**
 * Bloco de impressoras e periféricos tratados EXCLUSIVAMENTE como dispositivos
 * de rede. Não cria rota nova e não promete reparo mecânico/eletrônico —
 * esses casos são encaminhados para a página de conserto de impressora.
 */
const IN_SCOPE = [
  "Impressora já funcional conectada à rede Wi-Fi ou cabeada",
  "Compartilhamento da impressora entre vários computadores",
  "Instalação do driver oficial do fabricante",
  "Fila de impressão travada por falha de comunicação",
  "IP fixo e descoberta do equipamento na rede",
  "Reconexão após troca de roteador ou de provedor",
  "Scanner em rede, quando o equipamento oferece o recurso",
  "Armazenamento em rede simples (pasta compartilhada / NAS doméstico)",
];

const OUT_OF_SCOPE = [
  "Reparo mecânico (roletes, tracionamento, fusor)",
  "Troca de cabeçote de impressão",
  "Recarga de cartucho, toner ou tinta",
  "Reparo eletrônico de placa lógica",
  "Manutenção de plotter",
];

export default function NetworkPeripheralsSection({ city }: { city: string }) {
  return (
    <section className="py-16 bg-background">
      <div className="container max-w-4xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-3">
          Impressoras e periféricos em rede em {city}
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-8">
          Dentro do atendimento de redes e Wi-Fi, impressoras e periféricos são tratados como
          dispositivos de rede: colocamos o equipamento para conversar com os computadores,
          celulares e Smart TVs da casa ou do escritório.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-xl border bg-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Share2 className="h-5 w-5 text-secondary" />
              <h3 className="font-semibold">O que fazemos nesta página</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {IN_SCOPE.map((i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-secondary">•</span>
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border bg-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="h-5 w-5 text-muted-foreground" />
              <h3 className="font-semibold">O que não entra no atendimento de rede</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {OUT_OF_SCOPE.map((i) => (
                <li key={i} className="flex gap-2">
                  <span>•</span>
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-dashed bg-muted/40 p-5 text-sm text-muted-foreground">
          <p className="mb-3">
            O atendimento de impressoras e periféricos nesta página se limita à configuração,
            comunicação e compartilhamento em rede. Defeitos mecânicos ou eletrônicos dependem de
            assistência específica para o equipamento.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/eletronicos/conserto-de-impressora"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-card hover:bg-secondary/10"
            >
              <Printer className="h-4 w-4" /> Defeito físico na impressora
            </Link>
            <Link to="/informatica-curitiba" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-card hover:bg-secondary/10">
              Suporte de informática
            </Link>
            <Link to="/facilities" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-card hover:bg-secondary/10">
              Atendimento para empresas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
