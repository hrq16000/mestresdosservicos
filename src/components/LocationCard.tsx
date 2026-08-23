import { Link } from "@/lib/router-compat";
import { MapPin, ArrowRight } from "lucide-react";

interface LocationCardProps {
  city: string;
  href: string;
  neighborhoods?: string[];
}

const LocationCard = ({ city, href, neighborhoods }: LocationCardProps) => {
  return (
    <Link
      to={href}
      className="group block bg-card rounded-xl p-5 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border border-border/50"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center group-hover:bg-secondary transition-colors">
          <MapPin className="h-5 w-5 text-primary group-hover:text-secondary-foreground transition-colors" />
        </div>
        <div className="flex-1">
          <h3 className="font-display font-bold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">
            {city}
          </h3>
          {neighborhoods && (
            <p className="text-muted-foreground text-sm">
              {neighborhoods.slice(0, 3).join(", ")}
              {neighborhoods.length > 3 && ` +${neighborhoods.length - 3} bairros`}
            </p>
          )}
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-secondary mt-2">
            Ver serviços
            <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default LocationCard;
