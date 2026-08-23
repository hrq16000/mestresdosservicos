import { Link } from "@/lib/router-compat";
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
        <div className="relative h-28 md:h-40 overflow-hidden">
          <img
            src={image}
            alt={title}
            width={640}
            height={360}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
          <div className="absolute bottom-2 left-2 w-8 h-8 md:w-10 md:h-10 bg-secondary rounded-lg flex items-center justify-center">
            <Icon className="h-4 w-4 md:h-5 md:w-5 text-secondary-foreground" />
          </div>
        </div>
      )}
      <div className="p-3 md:p-6">
        <div className="flex items-start gap-3 md:gap-4">
          {!image && (
            <div className="flex-shrink-0 w-10 h-10 md:w-14 md:h-14 bg-secondary/20 rounded-xl flex items-center justify-center group-hover:bg-secondary group-hover:scale-110 transition-all duration-300">
              <Icon className="h-5 w-5 md:h-7 md:w-7 text-primary group-hover:text-secondary-foreground transition-colors" />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-bold text-base md:text-xl text-foreground mb-1 md:mb-2 group-hover:text-primary transition-colors leading-tight">
              {title}
            </h3>
            <p className="text-muted-foreground text-xs md:text-sm mb-2 md:mb-3 leading-snug">{description}</p>
            {items && (
              <ul className="space-y-0.5 md:space-y-1 mb-2 md:mb-4">
                {items.slice(0, 4).map((item, index) => (
                  <li key={index} className="text-xs md:text-sm text-foreground/70 flex items-center gap-2">
                    <span className="w-1 h-1 md:w-1.5 md:h-1.5 bg-secondary rounded-full shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
            <span className="inline-flex items-center gap-1 text-xs md:text-sm font-semibold text-primary group-hover:text-secondary transition-colors">
              Ver mais
              <ArrowRight className="h-3.5 w-3.5 md:h-4 md:w-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ServiceCard;
