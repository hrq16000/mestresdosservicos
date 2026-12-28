import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "@/lib/router-compat";
import { Menu, X, MessageCircle, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.webp";
import WhatsAppQuizDialog from "./LazyWhatsAppQuizDialog";
import LocationSelector from "./LocationSelector";
import GlobalSearch from "./GlobalSearch";
import { MACRO_NAV } from "@/data/macroNav";
import { trackNav } from "@/lib/track";

interface HeaderProps {
  /** Experiência de campanha: sem CTA de WhatsApp; CTA leva ao funil. */
  hideWhatsAppCtas?: boolean;
  funnelHref?: string;
}

const Header = ({ hideWhatsAppCtas = false, funnelHref = "/orcamento-quiz" }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [waOpen, setWaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMacro, setActiveMacro] = useState<string | null>(null);
  const [openMobileMacro, setOpenMobileMacro] = useState<string | null>(null);
  const location = useLocation();
  const headerRef = useRef<HTMLElement | null>(null);

  const isActive = (href: string) => location.pathname === href;

  // Macro ativa baseada na rota atual (fallback: primeira)
  const currentMacro = useMemo(() => {
    const fromRoute = MACRO_NAV.find(
      (m) =>
        m.href === location.pathname ||
        m.items.some((it) => it.href === location.pathname)
    );
    return fromRoute?.key ?? MACRO_NAV[0].key;
  }, [location.pathname]);

  const visibleMacro = activeMacro ?? currentMacro;
  const subItems = MACRO_NAV.find((m) => m.key === visibleMacro)?.items ?? [];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha o menu mobile ao clicar/tocar fora do header ou ao pressionar Esc.
  useEffect(() => {
    if (!isMenuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (target && headerRef.current && !headerRef.current.contains(target)) {
        setIsMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  // Fecha o menu ao trocar de rota (evita drawer aberto após navegação).
  useEffect(() => {
    setIsMenuOpen(false);
    setOpenMobileMacro(null);
  }, [location.pathname]);

  return (
    <>
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:shadow-lg"
    >
      Pular para o conteúdo
    </a>
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      onMouseLeave={() => setActiveMacro(null)}
    >
      {/* Linha 1: logo + busca + CTAs */}
      <div
        className={`container flex items-center justify-between gap-4 transition-all duration-300 ${
          scrolled ? "h-14" : "h-16 md:h-20"
        }`}
      >
        <Link
          to="/"
          className="flex items-center gap-2 transition-transform hover:scale-105 shrink-0"
          aria-label="Mestre dos Serviços — início"
        >
          <img
            src={logo}
            alt="Mestre dos Serviços"
            className={`object-contain w-auto transition-all duration-300 ${
              scrolled ? "h-10" : "h-14 md:h-20"
            }`}
            width={240}
            height={80}
            decoding="async"
            // LCP candidate no topo da página: prioriza o download (React 19 usa camelCase)
            fetchPriority="high"
          />
          <span className="sr-only">Mestre dos Serviços</span>
        </Link>

        <div className="flex-1 min-w-0 max-w-xl hidden lg:block">
          <GlobalSearch />
        </div>

        <div className="hidden md:flex items-center gap-2 shrink-0">
          <LocationSelector />
          {hideWhatsAppCtas ? (
            <Button asChild size="sm" className="gap-2">
              <Link to={funnelHref}>Pedir orçamento pelo cadastro</Link>
            </Button>
          ) : (
            <Button variant="whatsapp" size="sm" className="gap-2" onClick={() => setWaOpen(true)}>
              <MessageCircle className="h-4 w-4" />
              Agendar atendimento
            </Button>
          )}
        </div>


        <button
          className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Linha 2: macro categorias (desktop) */}
      <nav className="hidden md:block border-t border-border/40 bg-background/80">
        <div className="container flex items-center gap-1 overflow-x-auto">
          {MACRO_NAV.map((macro) => {
            const isCur = visibleMacro === macro.key;
            const MacroIcon = macro.icon;
            const content = (
              <span
                className={`group inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold whitespace-nowrap border-b-2 transition-all ${
                  isCur
                    ? "border-secondary text-foreground"
                    : "border-transparent text-foreground/70 hover:text-foreground hover:border-border"
                }`}
              >
                {MacroIcon && (
                  <MacroIcon
                    className={`h-4 w-4 transition-colors ${
                      isCur ? "text-secondary" : "text-foreground/75 group-hover:text-secondary"
                    }`}
                    aria-hidden="true"
                  />
                )}
                {macro.label}
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </span>
            );
            return (
              <div
                key={macro.key}
                onMouseEnter={() => setActiveMacro(macro.key)}
                onFocus={() => setActiveMacro(macro.key)}
              >
                {macro.href ? (
                  <Link
                    to={macro.href}
                    onClick={() =>
                      trackNav({
                        surface: "header_macro",
                        label: macro.label,
                        category: "navigation",
                      })
                    }
                  >
                    {content}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMacro(macro.key);
                      trackNav({ surface: "header_macro_open", label: macro.label });
                    }}
                  >
                    {content}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </nav>

      {/* Linha 3: sub-bar horizontal de subcategorias */}
      <nav className="hidden md:block border-t border-border/30 bg-muted/40">
        <div className="container flex items-center gap-1 overflow-x-auto py-1.5">
          {subItems.map((it) => {
            const ItemIcon = it.icon;
            return (
            <Link
              key={`${visibleMacro}-${it.href}-${it.label}`}
              to={it.href}
              onClick={() =>
                trackNav({
                  surface: "header_subnav",
                  label: it.label,
                  service: it.label,
                })
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all hover:-translate-y-0.5 ${
                isActive(it.href)
                  ? "bg-secondary text-secondary-foreground"
                  : "text-foreground/75 hover:text-foreground hover:bg-background"
              }`}
            >
              {ItemIcon && <ItemIcon className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />}
              {it.label}
            </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile drawer com acordeões por macro */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background animate-fade-in max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="container py-3">
            <div className="mb-3">
              <GlobalSearch />
            </div>

            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className={`block px-4 py-3 rounded-lg font-medium ${
                isActive("/") ? "bg-secondary text-secondary-foreground" : "text-foreground/80 hover:bg-muted"
              }`}
            >
              Início
            </Link>

            {MACRO_NAV.map((macro) => {
              const opened = openMobileMacro === macro.key;
              const MacroIcon = macro.icon;
              return (
                <div key={macro.key} className="border-b border-border/40 last:border-b-0">
                  <button
                    type="button"
                    className="w-full flex items-center justify-between px-4 py-3 text-left font-semibold text-foreground"
                    onClick={() => setOpenMobileMacro(opened ? null : macro.key)}
                    aria-expanded={opened}
                  >
                    <span className="inline-flex items-center gap-2">
                      {MacroIcon && <MacroIcon className="h-4 w-4 text-secondary" aria-hidden="true" />}
                      {macro.label}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${opened ? "rotate-180" : ""}`}
                    />
                  </button>
                  {opened && (
                    <div className="pb-2 pl-2">
                      {macro.href && (
                        <Link
                          to={macro.href}
                          onClick={() => setIsMenuOpen(false)}
                          className="block px-3 py-2 text-sm text-secondary font-medium"
                        >
                          Ver {macro.label.toLowerCase()} →
                        </Link>
                      )}
                      {macro.items.map((it) => {
                        const ItemIcon = it.icon;
                        return (
                        <Link
                          key={`m-${macro.key}-${it.href}-${it.label}`}
                          to={it.href}
                          onClick={() => setIsMenuOpen(false)}
                          className={`flex items-start gap-2 px-3 py-2 rounded-md text-sm ${
                            isActive(it.href)
                              ? "bg-secondary text-secondary-foreground"
                              : "text-foreground/80 hover:bg-muted"
                          }`}
                        >
                          {ItemIcon && <ItemIcon className="h-4 w-4 mt-0.5 shrink-0 text-secondary/80" aria-hidden="true" />}
                          <span className="flex-1">
                            {it.label}
                            {it.description && (
                              <span className="block text-xs text-foreground/75 font-normal mt-0.5">
                                {it.description}
                              </span>
                            )}
                          </span>
                        </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="mt-4">
              <LocationSelector className="w-full justify-center" />
            </div>
            <div className="flex gap-2 mt-3">
              {hideWhatsAppCtas ? (
                <Button asChild className="flex-1 gap-2">
                  <Link to={funnelHref} onClick={() => setIsMenuOpen(false)}>
                    Pedir orçamento pelo cadastro
                  </Link>
                </Button>
              ) : (
                <Button
                  variant="whatsapp"
                  className="flex-1 gap-2"
                  onClick={() => { setIsMenuOpen(false); setWaOpen(true); }}
                >
                  <MessageCircle className="h-4 w-4" />
                  Agendar atendimento
                </Button>
              )}

            </div>
            <p className="mt-2 text-[10px] leading-tight text-muted-foreground text-center">
              Ao prosseguir você aceita os{" "}
              <Link
                to="/termos-orcamento-pre-aprovado"
                className="underline"
                onClick={() => setIsMenuOpen(false)}
              >
                Termos
              </Link>
              .
            </p>
          </div>
        </div>
      )}

      {!hideWhatsAppCtas && <WhatsAppQuizDialog open={waOpen} onOpenChange={setWaOpen} />}
    </header>
    </>
  );
};

export default Header;
