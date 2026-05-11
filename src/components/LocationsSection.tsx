import { Link } from "react-router-dom";
import { Armchair, Users, MapPin, Globe2, Building2, FileText, Wallet, ShieldCheck } from "lucide-react";
import LocationCard from "./LocationCard";
import { trackCommunity } from "@/lib/track";
import { CAPITAIS_POR_REGIAO } from "@/data/capitaisBrasil";

const LocationsSection = () => {
  const locations = [
    {
      city: "Curitiba",
      href: "/curitiba",
      neighborhoods: ["Centro", "Batel", "Água Verde", "Portão", "Santa Felicidade", "Boa Vista"],
    },
    {
      city: "São José dos Pinhais",
      href: "/sao-jose-dos-pinhais",
      neighborhoods: ["Centro", "Afonso Pena", "Aristocrata", "Boneca do Iguaçu", "Pedro Moro"],
    },
    {
      city: "Pinhais",
      href: "/pinhais",
      neighborhoods: ["Centro", "Estância Pinhais", "Vargem Grande", "Emiliano Perneta"],
    },
    {
      city: "Colombo",
      href: "/colombo",
      neighborhoods: ["Centro", "Maracanã", "Roça Grande", "Atuba"],
    },
    {
      city: "Araucária",
      href: "/araucaria",
      neighborhoods: ["Centro", "Costeira", "Chapada", "Iguaçu"],
    },
    {
      city: "Campo Largo",
      href: "/campo-largo",
      neighborhoods: ["Centro", "Jardim Bom Pastor", "Vila Solene"],
    },
  ];

  const montagemMoveisLinks = [
    { city: "Curitiba", href: "/montagem-moveis-curitiba" },
    { city: "São José dos Pinhais", href: "/montagem-moveis-sao-jose-dos-pinhais" },
    { city: "Pinhais", href: "/montagem-moveis-pinhais" },
    { city: "Colombo", href: "/montagem-moveis-colombo" },
    { city: "Araucária", href: "/montagem-moveis-araucaria" },
    { city: "Campo Largo", href: "/montagem-moveis-campo-largo" },
  ];

  return (
    <section id="regioes" className="py-10 md:py-16 bg-muted/50 scroll-mt-20">
      <div className="container">
        <div className="text-center mb-12">
          <span className="inline-block bg-secondary/20 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Cobertura
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Atendemos Curitiba, RM e Todo o Brasil
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Atendimento próprio em Curitiba e Região Metropolitana e, agora,{" "}
            <strong>prestadores parceiros em todo o Brasil</strong>. Valores em outras cidades
            podem variar conforme o parceiro local.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {locations.map((location) => (
            <LocationCard key={location.href} {...location} />
          ))}
        </div>

        {/* Cobertura nacional via parceiros + Comunidade */}
        <div className="mt-8 rounded-2xl border border-border/60 bg-card p-5 md:p-6 flex flex-col md:flex-row items-center gap-4 md:gap-6">
          <div className="flex items-center gap-3 md:flex-1">
            <div className="bg-secondary/20 rounded-xl p-3">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-display font-bold text-foreground">
                Fora de Curitiba? Temos parceiros no Brasil todo
              </h3>
              <p className="text-sm text-muted-foreground">
                Conectamos você a profissionais parceiros em qualquer cidade. Valores podem variar.
              </p>
            </div>
          </div>
          <Link
            to="/comunidade"
            onClick={() => trackCommunity({ surface: "locations_section", label: "regions_cta" })}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors w-full md:w-auto justify-center"
          >
            <Users className="h-4 w-4" /> Faça parte da comunidade
          </Link>
        </div>

        {/* Capitais BR atendidas via parceiros credenciados */}
        <div className="mt-10 rounded-2xl border border-border/60 bg-card p-5 md:p-7">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-secondary/20 rounded-xl p-3">
              <Globe2 className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-display text-lg md:text-xl font-bold text-foreground">
                Capitais atendidas por prestadores parceiros
              </h3>
              <p className="text-sm text-muted-foreground">
                Profissionais credenciados nas 27 capitais. Valores podem variar conforme a região e o parceiro local.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CAPITAIS_POR_REGIAO.map((regiao) => (
              <div key={regiao.nome} className="rounded-xl bg-muted/40 border border-border/40 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-2">
                  Região {regiao.nome}
                </p>
                <ul className="text-sm text-foreground space-y-1">
                  {regiao.capitais.map((c) => (
                    <li key={c.slug} className="flex items-center gap-2">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-secondary" />
                      <Link
                        to={c.slug === "curitiba" ? "/curitiba" : `/capital/${c.slug}`}
                        className="hover:underline"
                      >
                        {c.nome} <span className="text-muted-foreground">— {c.uf}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            Quer atender pela sua cidade? <Link to="/cadastro-prestador" className="underline font-medium">Cadastre-se como parceiro</Link>.
          </p>
        </div>

        {/* Hub Nacional de Prestadores — escopo amplo */}
        <div className="mt-10 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/5 via-card to-secondary/5 p-5 md:p-7">
          <div className="flex items-start gap-3 mb-4">
            <div className="bg-primary/15 rounded-xl p-3 shrink-0">
              <Building2 className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-display text-lg md:text-xl font-bold text-foreground">
                Hub de Prestadores — todo serviço, em todo o Brasil
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Do reparo rápido ao projeto completo: empreiteiros, mestres de obras, técnicos especialistas e
                equipes credenciadas em <strong>todas as cidades do Brasil</strong>. Atendemos pessoa física e
                jurídica, com flexibilidade comercial conforme o porte do serviço.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-xl bg-card border border-border/50 p-4">
              <ShieldCheck className="h-5 w-5 text-primary mb-2" />
              <p className="text-sm font-semibold text-foreground">Todo tipo de serviço</p>
              <p className="text-xs text-muted-foreground mt-1">
                Básico rápido, manutenções, reformas, obras, projetos comerciais e industriais.
              </p>
            </div>
            <div className="rounded-xl bg-card border border-border/50 p-4">
              <MapPin className="h-5 w-5 text-primary mb-2" />
              <p className="text-sm font-semibold text-foreground">Todo o Brasil</p>
              <p className="text-xs text-muted-foreground mt-1">
                Capitais, regiões metropolitanas e interior — rede de parceiros credenciados.
              </p>
            </div>
            <div className="rounded-xl bg-card border border-border/50 p-4">
              <FileText className="h-5 w-5 text-primary mb-2" />
              <p className="text-sm font-semibold text-foreground">CPF, CNPJ, com ou sem NF</p>
              <p className="text-xs text-muted-foreground mt-1">
                Atendimento residencial, comercial e corporativo. Nota fiscal sob demanda.
              </p>
            </div>
            <div className="rounded-xl bg-card border border-border/50 p-4">
              <Wallet className="h-5 w-5 text-primary mb-2" />
              <p className="text-sm font-semibold text-foreground">À vista ou faturado</p>
              <p className="text-xs text-muted-foreground mt-1">
                Pix, cartão, boleto e faturamento corporativo (mediante análise).
              </p>
            </div>
          </div>

          <p className="text-xs text-muted-foreground mt-4">
            * Valores, prazos, emissão de NF e condições de pagamento variam conforme escopo, deslocamento,
            cidade e prestador parceiro. Confirmação no orçamento.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/hub-prestadores"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors"
            >
              <Building2 className="h-4 w-4" /> Conhecer o Hub Nacional
            </Link>
            <Link
              to="/hub-prestadores#solicitar"
              className="inline-flex items-center gap-2 bg-card border border-border hover:border-primary/50 text-foreground font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors"
            >
              <FileText className="h-4 w-4" /> Solicitar orçamento
            </Link>
          </div>
        </div>

        {/* Montagem de Móveis */}
        <div className="mt-12 pt-12 border-t border-border/50">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Armchair className="h-7 w-7 text-primary" />
            <h3 className="font-display text-xl md:text-2xl font-bold text-foreground">
              Montagem de Móveis por Cidade
            </h3>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {montagemMoveisLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="flex items-center gap-2 bg-card rounded-lg px-4 py-2 border border-border/50 hover:border-secondary/50 hover:shadow-card transition-all"
              >
                <Armchair className="h-4 w-4 text-secondary" />
                <span className="text-sm font-medium text-foreground">{link.city}</span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-4">
            <Link
              to="/montagem-moveis"
              className="text-primary hover:text-primary/80 font-medium text-sm underline underline-offset-4"
            >
              Ver todos os serviços de montagem →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationsSection;
