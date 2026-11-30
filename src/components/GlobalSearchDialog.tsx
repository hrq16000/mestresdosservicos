import { useMemo } from "react";
import { useNavigate } from "@/lib/router-compat";
import { Wrench, MapPin, Tag, BookOpen } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { MACRO_NAV } from "@/data/macroNav";
import { locations } from "@/data/locations";
import { ALL_BRANDS } from "@/data/brandsByNiche";
import { ARTICLES, categorySlug } from "@/data/blogArticles";

interface SearchEntry {
  id: string;
  label: string;
  href: string;
  group: "Serviços" | "Bairros & Cidades" | "Marcas" | "Blog & FAQ";
  hint?: string;
  keywords?: string;
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const buildIndex = (): SearchEntry[] => {
  const out: SearchEntry[] = [];

  // Serviços (macro + sub)
  MACRO_NAV.forEach((macro) => {
    if (macro.href) {
      out.push({
        id: `macro-${macro.key}`,
        label: macro.label,
        href: macro.href,
        group: "Serviços",
        hint: "Categoria",
      });
    }
    macro.items.forEach((it) => {
      out.push({
        id: `svc-${macro.key}-${slugify(it.label)}`,
        label: it.label,
        href: it.href,
        group: "Serviços",
        hint: macro.label,
        keywords: it.description,
      });
    });
  });

  // Bairros & Cidades
  Object.values(locations).forEach((loc) => {
    out.push({
      id: `city-${loc.slug}`,
      label: loc.name,
      href: `/${loc.slug}`,
      group: "Bairros & Cidades",
      hint: "Cidade",
    });
    loc.neighborhoods.forEach((b) => {
      const bSlug = slugify(b);
      out.push({
        id: `bairro-${loc.slug}-${bSlug}`,
        label: `${b} — ${loc.name}`,
        href: `/bairros/${loc.slug}/${bSlug}`,
        group: "Bairros & Cidades",
        hint: "Bairro",
      });
    });
  });

  // Marcas
  ALL_BRANDS.forEach((brand) => {
    out.push({
      id: `brand-${slugify(brand)}`,
      label: brand,
      href: `/servicos?marca=${encodeURIComponent(brand)}`,
      group: "Marcas",
      hint: "Marca atendida",
    });
  });

  // Blog
  ARTICLES.forEach((a) => {
    out.push({
      id: `blog-${a.slug}`,
      label: a.title,
      href: `/blog/${a.slug}`,
      group: "Blog & FAQ",
      hint: a.category ? `Blog · ${a.category}` : "Blog",
      keywords: a.category ? categorySlug(a.category) : undefined,
    });
  });

  return out;
};

type GlobalSearchDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const GlobalSearchDialog = ({ open, onOpenChange }: GlobalSearchDialogProps) => {
  const navigate = useNavigate();
  const index = useMemo(buildIndex, []);

  const groups = useMemo(() => {
    const g: Record<string, SearchEntry[]> = {};
    index.forEach((e) => {
      g[e.group] = g[e.group] || [];
      g[e.group].push(e);
    });
    return g;
  }, [index]);

  const go = (href: string) => {
    onOpenChange(false);
    navigate(href);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
        <CommandInput placeholder="Buscar serviços, bairros, marcas, artigos do blog…" />
        <CommandList>
          <CommandEmpty>Nada encontrado. Tente outra palavra.</CommandEmpty>

          {(["Serviços", "Bairros & Cidades", "Marcas", "Blog & FAQ"] as const).map((groupName, idx) => {
            const items = groups[groupName] || [];
            if (!items.length) return null;
            return (
              <div key={groupName}>
                {idx > 0 && <CommandSeparator />}
                <CommandGroup heading={groupName}>
                  {items.slice(0, 200).map((e) => {
                    const Icon =
                      e.group === "Serviços"
                        ? Wrench
                        : e.group === "Bairros & Cidades"
                        ? MapPin
                        : e.group === "Marcas"
                        ? Tag
                        : BookOpen;
                    return (
                      <CommandItem
                        key={e.id}
                        value={`${e.label} ${e.hint ?? ""} ${e.keywords ?? ""}`}
                        onSelect={() => go(e.href)}
                      >
                        <Icon className="mr-2 h-4 w-4 text-muted-foreground" />
                        <span className="flex-1 truncate">{e.label}</span>
                        {e.hint && (
                          <span className="ml-2 text-xs text-muted-foreground">{e.hint}</span>
                        )}
                      </CommandItem>
                    );
                  })}
                </CommandGroup>
              </div>
            );
          })}
        </CommandList>
      </CommandDialog>
  );
};

export default GlobalSearchDialog;
