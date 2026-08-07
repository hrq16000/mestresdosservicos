import eletricaImg from "@/assets/services/eletrica.jpg";
import hidraulicaImg from "@/assets/services/hidraulica.jpg";
import pinturaImg from "@/assets/services/pintura.jpg";
import maridoAluguelImg from "@/assets/services/marido-aluguel.jpg";
import informaticaImg from "@/assets/services/informatica.jpg";
import cftvImg from "@/assets/services/cftv.jpg";
import montagemMoveisImg from "@/assets/services/montagem-moveis.jpg";
import assistenciaTecnicaImg from "@/assets/services/assistencia-tecnica.jpg";

export interface LocalGalleryItem {
  src: string;
  label: string;
  caption: string;
}

/** Fotos reais de atendimentos, reutilizáveis em páginas locais sem imagem. */
export const LOCAL_GALLERY: LocalGalleryItem[] = [
  { src: eletricaImg, label: "Elétrica", caption: "Instalação e reparo elétrico com técnico certificado" },
  { src: hidraulicaImg, label: "Hidráulica", caption: "Vazamentos, registros e desentupimento" },
  { src: maridoAluguelImg, label: "Marido de aluguel", caption: "Pequenos reparos e ajustes residenciais" },
  { src: montagemMoveisImg, label: "Montagem de móveis", caption: "Montagem e fixação de móveis planejados" },
  { src: pinturaImg, label: "Pintura", caption: "Pintura interna e externa com acabamento" },
  { src: informaticaImg, label: "Informática", caption: "Suporte de TI, redes e computadores" },
  { src: cftvImg, label: "CFTV", caption: "Instalação e manutenção de câmeras" },
  { src: assistenciaTecnicaImg, label: "Assistência técnica", caption: "Diagnóstico e reparo de equipamentos" },
];

interface LocalServiceGalleryProps {
  /** Ex.: "Curitiba" */
  city: string;
  /** Ex.: "Batel" (opcional) */
  neighborhood?: string;
  /** Quantidade de fotos exibidas (padrão 6) */
  count?: number;
  title?: string;
  description?: string;
  className?: string;
}

const LocalServiceGallery = ({
  city,
  neighborhood,
  count = 6,
  title,
  description,
  className = "py-12 bg-muted/30 border-t border-border/40",
}: LocalServiceGalleryProps) => {
  const where = neighborhood ? `${neighborhood}, ${city}` : city;
  const items = LOCAL_GALLERY.slice(0, count);

  return (
    <section className={className} aria-labelledby="galeria-local-heading">
      <div className="container max-w-5xl">
        <h2 id="galeria-local-heading" className="font-display text-2xl md:text-3xl font-bold text-center mb-3">
          {title || `Serviços que executamos em ${where}`}
        </h2>
        <p className="text-center text-sm text-muted-foreground max-w-2xl mx-auto mb-8">
          {description ||
            `Fotos de atendimentos reais da equipe Mestre dos Serviços. O mesmo padrão de execução é aplicado em ${where}.`}
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((item) => (
            <figure
              key={item.label}
              className="overflow-hidden rounded-xl border border-border/60 bg-card"
            >
              <img
                src={item.src}
                alt={`${item.label} em ${where} — ${item.caption}`}
                loading="lazy"
                decoding="async"
                width={640}
                height={427}
                className="w-full h-36 md:h-44 object-cover"
              />
              <figcaption className="p-3">
                <span className="block text-sm font-semibold text-foreground">
                  {item.label} em {neighborhood || city}
                </span>
                <span className="block text-xs text-muted-foreground leading-snug">{item.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LocalServiceGallery;