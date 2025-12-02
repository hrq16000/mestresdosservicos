import { Link } from "react-router-dom";
import { LucideIcon, ArrowRight } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  items?: string[];
}

const ServiceCard = ({ title, description, icon: Icon, href, items }: ServiceCardProps) => {
  return (
    <Link
      to={href}
      className="group block bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border border-border/50"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center group-hover:bg-secondary group-hover:scale-110 transition-all duration-300">
          <Icon className="h-7 w-7 text-primary group-hover:text-secondary-foreground transition-colors" />
        </div>
        <div className="flex-1">
          <h3 className="font-display font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm mb-3">{description}</p>
          {items && (
            <ul className="space-y-1 mb-4">
              {items.slice(0, 4).map((item, index) => (
                <li key={index} className="text-sm text-foreground/70 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          )}
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:text-secondary transition-colors">
            Ver mais
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ServiceCard;
