import { useEffect, useMemo, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Copy, Download, Check } from "lucide-react";
import { toast } from "sonner";
import {
  buildProjectSpecMarkdown,
  downloadProjectSpec,
  buildCapitalSpecMarkdown,
  downloadCapitalSpec,
} from "@/lib/projectSpec";
import { CAPITAIS_POR_REGIAO } from "@/data/capitaisBrasil";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}

const SpecPreviewDialog = ({ open, onOpenChange }: Props) => {
  const [scope, setScope] = useState<"global" | string>("global");
  const [md, setMd] = useState("");
  const [copied, setCopied] = useState(false);

  const allCaps = useMemo(
    () => CAPITAIS_POR_REGIAO.flatMap((r) => r.capitais),
    [],
  );

  useEffect(() => {
    if (open) {
      setMd(scope === "global" ? buildProjectSpecMarkdown() : buildCapitalSpecMarkdown(scope));
      setCopied(false);
    }
  }, [open, scope]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
      toast.success("Markdown copiado para a área de transferência");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Não foi possível copiar — use o botão Baixar.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[85vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Spec do projeto (.md)</DialogTitle>
          <DialogDescription>
            Escolha entre o spec global ou o spec por capital (com cidade/UF já pré-preenchidas no quiz e mensagem de WhatsApp). Revise antes de baixar.
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center gap-2 flex-wrap">
          <label className="text-xs uppercase tracking-wide text-muted-foreground">Escopo</label>
          <select
            value={scope}
            onChange={(e) => setScope(e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-2 text-sm"
          >
            <option value="global">Global (regras completas)</option>
            <optgroup label="Por capital (parceiros)">
              {allCaps.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.nome} ({c.uf})
                </option>
              ))}
            </optgroup>
          </select>
        </div>
        <div className="flex-1 overflow-auto rounded-md border border-border bg-muted/30 p-3">
          <pre className="text-xs whitespace-pre-wrap font-mono text-foreground leading-relaxed">{md}</pre>
        </div>
        <p className="text-xs text-muted-foreground">{md.length.toLocaleString("pt-BR")} caracteres · {md.split("\n").length} linhas</p>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={copy} className="gap-2">
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copiado" : "Copiar Markdown"}
          </Button>
          <Button
            onClick={() => (scope === "global" ? downloadProjectSpec() : downloadCapitalSpec(scope))}
            className="gap-2"
          >
            <Download className="h-4 w-4" /> Baixar .md
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default SpecPreviewDialog;