import { Link } from "@/lib/router-compat";
import { CheckCircle2, HelpCircle, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  canCheck: string[];
  vendorDependent: string[];
  notWithoutAuth: string[];
  /** Rota interna de leitura complementar. */
  moreTo?: string;
  moreLabel?: string;
  className?: string;
}

const COLUMNS = [
  { key: "canCheck", icon: CheckCircle2, title: "Podemos verificar", tone: "border-border bg-card" },
  { key: "vendorDependent", icon: HelpCircle, title: "Pode depender do fornecedor", tone: "border-border bg-muted/40" },
  { key: "notWithoutAuth", icon: ShieldAlert, title: "Não realizamos sem autorização", tone: "border-destructive/30 bg-destructive/5" },
] as const;

/** Separação de responsabilidade entre técnico, cliente e fornecedor externo. */
const ThirdPartyLimits = ({ canCheck, vendorDependent, notWithoutAuth, moreTo, moreLabel, className }: Props) => {
  const data = { canCheck, vendorDependent, notWithoutAuth };
  return (
    <div className={cn("space-y-4", className)}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {COLUMNS.map(({ key, icon: Icon, title, tone }) => (
          <section key={key} className={cn("rounded-xl border p-5", tone)}>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Icon className="h-4 w-4 text-secondary" aria-hidden /> {title}
            </h3>
            <ul className="space-y-1.5">
              {data[key].map((i) => (
                <li key={i} className="text-sm text-muted-foreground">• {i}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {moreTo && (
        <p className="text-sm">
          <Link to={moreTo} className="text-primary underline underline-offset-4">{moreLabel ?? moreTo}</Link>
        </p>
      )}
    </div>
  );
};

export default ThirdPartyLimits;
