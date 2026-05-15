import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.jpg";
import WhatsAppQuizDialog from "./LazyWhatsAppQuizDialog";
import LocationSelector from "./LocationSelector";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [waOpen, setWaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const navLinks = [
    { href: "/", label: "Início" },
    { href: "/servicos", label: "Serviços" },
    { href: "/eletrica", label: "Elétrica" },
    { href: "/hidraulica", label: "Hidráulica" },
    { href: "/marido-de-aluguel", label: "Marido de Aluguel" },
    { href: "/montagem-moveis", label: "Montagem de Móveis" },
    { href: "/informatica", label: "TI & Informática" },
    { href: "/drywall", label: "Drywall" },
    { href: "/alarmes-pilar", label: "Alarmes" },
    { href: "/interfones", label: "Interfones" },
    { href: "/locais", label: "Regiões" },
    { href: "/hub-prestadores", label: "Hub Nacional" },
    { href: "/blog", label: "Blog" },
    { href: "/orcamento-quiz", label: "Orçamento" },
    { href: "/contato", label: "Contato" },
  ];

  const isActive = (href: string) => location.pathname === href;

  // Encolhe a logo após rolar a página (com fade in/out suave).
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-all duration-500 ease-out ${
        scrolled ? "h-16" : "h-24 md:h-28"
      }`}
    >
      <div
        className={`container flex items-center justify-between transition-all duration-500 ease-out ${
          scrolled ? "h-16" : "h-24 md:h-28"
        }`}
      >
        <Link
          to="/"
          className="flex items-center gap-3 transition-transform hover:scale-105"
          aria-label="Mestre dos Serviços — início"
        >
          <img
            src={logo}
            alt="Mestre dos Serviços"
            className={`rounded-lg object-cover transition-all duration-500 ease-out ${
              scrolled ? "h-10 w-10 opacity-90" : "h-20 w-20 md:h-24 md:w-24 opacity-100"
            }`}
            width={96}
            height={96}
          />
          <div
            className={`hidden sm:block transition-all duration-500 ease-out ${
              scrolled ? "opacity-0 -translate-x-2 max-w-0 overflow-hidden" : "opacity-100 translate-x-0 max-w-[160px]"
            }`}
          >
            <h1 className="font-display text-lg md:text-xl font-bold text-primary leading-tight">
              Mestre
            </h1>
            <p className="font-display text-sm md:text-base text-primary/80">dos Serviços</p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                isActive(link.href)
                  ? "bg-secondary text-secondary-foreground"
                  : "text-foreground/80 hover:text-foreground hover:bg-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <LocationSelector />
          <Button variant="outline" size="sm" className="gap-2" onClick={() => setWaOpen(true)}>
            <Phone className="h-4 w-4" />
            <span className="hidden xl:inline">Solicitar contato</span>
          </Button>
          <div className="flex flex-col items-center gap-0.5">
            <Button variant="whatsapp" size="sm" className="gap-2" onClick={() => setWaOpen(true)}>
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </Button>
            <p className="text-[9px] leading-tight text-muted-foreground text-center max-w-[150px]">
              Ao prosseguir você aceita os{" "}
              <Link to="/termos-orcamento-pre-aprovado" className="underline">Termos</Link>.
            </p>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background animate-fade-in">
          <nav className="container py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`px-4 py-3 rounded-lg font-medium transition-all ${
                  isActive(link.href)
                    ? "bg-secondary text-secondary-foreground"
                    : "text-foreground/80 hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-2 mt-4">
              <div className="w-full">
                <LocationSelector className="w-full justify-center" />
              </div>
            </div>
            <div className="flex gap-2 mt-2">
              <Button
                variant="outline"
                className="flex-1 gap-2"
                onClick={() => { setIsMenuOpen(false); setWaOpen(true); }}
              >
                <Phone className="h-4 w-4" />
                Solicitar contato
              </Button>
              <div className="flex-1 flex flex-col items-center gap-1">
                <Button
                  variant="whatsapp"
                  className="w-full gap-2"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setWaOpen(true);
                  }}
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </Button>
                <p className="text-[10px] leading-tight text-muted-foreground text-center">
                  Ao prosseguir você aceita os{" "}
                  <Link to="/termos-orcamento-pre-aprovado" className="underline" onClick={() => setIsMenuOpen(false)}>Termos</Link>.
                </p>
              </div>
            </div>
          </nav>
        </div>
      )}
      <WhatsAppQuizDialog open={waOpen} onOpenChange={setWaOpen} />
    </header>
  );
};

export default Header;
