import { Link } from "react-router-dom";
import { LucideIcon, ArrowRight } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  items?: string[];
  image?: string;
}

const ServiceCard = ({ title, description, icon: Icon, href, items, image }: ServiceCardProps) => {
  return (
    <Link
      to={href}
      className="group block bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border border-border/50"
    >
      {image && (
        <div className="relative h-40 overflow-hidden">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
          <div className="absolute bottom-3 left-3 w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
            <Icon className="h-5 w-5 text-secondary-foreground" />
          </div>
        </div>
      )}
      <div className="p-6">
        <div className="flex items-start gap-4">
          {!image && (
            <div className="flex-shrink-0 w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center group-hover:bg-secondary group-hover:scale-110 transition-all duration-300">
              <Icon className="h-7 w-7 text-primary group-hover:text-secondary-foreground transition-colors" />
            </div>
          )}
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
      </div>
    </Link>
  );
};

export default ServiceCard;
