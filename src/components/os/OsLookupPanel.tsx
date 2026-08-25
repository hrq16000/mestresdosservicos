import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type LookupResult = {
  protocol: string;
  status: string | null;
  created_at?: string | null;
  updated_at?: string | null;
};

/**
 * Consulta pública de OS por protocolo + 4 últimos dígitos do WhatsApp.
 * Mesma RPC usada em /acompanhar-os, embutida na página de Ordem de Serviço.
 */
const OsLookupPanel = () => {
  const [protocol, setProtocol] = useState("");
  const [wpp, setWpp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<LookupResult | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { data, error: rpcError } = await supabase.rpc("lookup_service_order_status", {
        _protocol: protocol.trim().toUpperCase(),
        _wpp_last4: wpp.replace(/\D/g, "").slice(-4),
      });
      if (rpcError) throw rpcError;
      const row = Array.isArray(data) ? (data[0] as LookupResult | undefined) : (data as LookupResult | null);
      if (!row) {
        setError("Não encontramos essa OS. Confira o protocolo e os 4 dígitos do WhatsApp usados na abertura.");
        return;
      }
      setResult(row);
    } catch {
      setError("Não foi possível consultar agora. Tente novamente em instantes.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4" aria-label="Consulta de Ordem de Serviço">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <Label htmlFor="os-lookup-protocol">Protocolo</Label>
          <Input
            id="os-lookup-protocol"
            value={protocol}
            onChange={(e) => setProtocol(e.target.value)}
            placeholder="OS-20260718-A1B2C"
            maxLength={30}
          />
        </div>
        <div>
          <Label htmlFor="os-lookup-wpp">4 últimos dígitos do WhatsApp</Label>
          <Input
            id="os-lookup-wpp"
            value={wpp}
            onChange={(e) => setWpp(e.target.value)}
            inputMode="numeric"
            maxLength={4}
            placeholder="2053"
          />
        </div>
      </div>
      <Button type="submit" disabled={loading || protocol.trim().length < 8 || wpp.replace(/\D/g, "").length < 4}>
        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" /> : <Search className="mr-2 h-4 w-4" aria-hidden="true" />}
        Consultar status
      </Button>
      <div aria-live="polite">
        {error && <p className="rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive">{error}</p>}
        {result && (
          <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
            <p className="font-mono text-sm font-bold text-primary">{result.protocol}</p>
            <p className="mt-1 text-sm text-foreground">
              Status atual: <strong>{result.status ?? "Em análise"}</strong>
            </p>
            {result.updated_at && (
              <p className="mt-1 text-xs text-muted-foreground">
                Última atualização: {new Date(result.updated_at).toLocaleString("pt-BR")}
              </p>
            )}
          </div>
        )}
      </div>
    </form>
  );
};

export default OsLookupPanel;
