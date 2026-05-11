import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Copy, Download, Check } from "lucide-react";
import { toast } from "sonner";
import { buildProjectSpecMarkdown, downloadProjectSpec } from "@/lib/projectSpec";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}

const SpecPreviewDialog = ({ open, onOpenChange }: Props) => {
  const [md, setMd] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setMd(buildProjectSpecMarkdown());
      setCopied(false);
    }
  }, [open]);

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
            Pré-visualização do arquivo Markdown com regras do quiz, valores, termos, botões WhatsApp e auto-cidade. Revise antes de baixar.
          </DialogDescription>
        </DialogHeader>
        <div className="flex-1 overflow-auto rounded-md border border-border bg-muted/30 p-3">
          <pre className="text-xs whitespace-pre-wrap font-mono text-foreground leading-relaxed">{md}</pre>
        </div>
        <p className="text-xs text-muted-foreground">{md.length.toLocaleString("pt-BR")} caracteres · {md.split("\n").length} linhas</p>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={copy} className="gap-2">
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copiado" : "Copiar Markdown"}
          </Button>
          <Button onClick={downloadProjectSpec} className="gap-2">
            <Download className="h-4 w-4" /> Baixar .md
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default SpecPreviewDialog;