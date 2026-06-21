import { useEffect, useState } from "react";
import {
  getFrontendErrors,
  clearFrontendErrors,
  type FrontendErrorRecord,
} from "@/lib/errorMonitor";
import { AlertTriangle, Trash2, RefreshCw } from "lucide-react";

/**
 * Painel admin para inspecionar erros de frontend capturados
 * pelo errorMonitor (render boundary, window.onerror, promise rejections
 * e detector de tela branca).
 */
export default function FrontendErrorsPanel() {
  const [records, setRecords] = useState<FrontendErrorRecord[]>([]);

  const refresh = () => setRecords(getFrontendErrors().slice().reverse());

  useEffect(() => {
    refresh();
    const id = window.setInterval(refresh, 5000);
    return () => window.clearInterval(id);
  }, []);

  const handleClear = () => {
    clearFrontendErrors();
    refresh();
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          <h2 className="text-lg font-semibold text-foreground">
            Erros de Frontend ({records.length})
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={refresh}
            className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-md border border-border hover:bg-muted"
          >
            <RefreshCw className="h-4 w-4" /> Atualizar
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-md border border-border hover:bg-muted"
          >
            <Trash2 className="h-4 w-4" /> Limpar
          </button>
        </div>
      </div>

      {records.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          Nenhum erro capturado neste navegador. ✅
        </p>
      ) : (
        <ul className="space-y-3">
          {records.map((r, i) => (
            <li
              key={i}
              className="border border-border rounded-md p-3 text-sm bg-background"
            >
              <div className="flex flex-wrap gap-2 items-center justify-between mb-1">
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-destructive/10 text-destructive">
                  {r.type}
                </span>
                <span className="text-xs text-muted-foreground">
                  {new Date(r.timestamp).toLocaleString("pt-BR")}
                </span>
              </div>
              <p className="font-medium text-foreground break-words">{r.message}</p>
              <p className="text-xs text-muted-foreground break-all mt-1">{r.url}</p>
              {r.stack && (
                <details className="mt-2">
                  <summary className="text-xs cursor-pointer text-primary">
                    stack
                  </summary>
                  <pre className="text-[11px] mt-1 whitespace-pre-wrap break-all bg-muted/40 p-2 rounded">
                    {r.stack}
                  </pre>
                </details>
              )}
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 text-xs text-muted-foreground">
        Registros locais (este navegador) das últimas 25 ocorrências. Envio
        best-effort para a edge function <code>notify-admin</code>.
      </p>
    </div>
  );
}