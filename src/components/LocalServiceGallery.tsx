import eletricaImg from "@/assets/services/eletrica.jpg";
import hidraulicaImg from "@/assets/services/hidraulica.jpg";
import pinturaImg from "@/assets/services/pintura.jpg";
import maridoAluguelImg from "@/assets/services/marido-aluguel.jpg";
import informaticaImg from "@/assets/services/informatica.jpg";
import cftvImg from "@/assets/services/cftv.jpg";
import montagemMoveisImg from "@/assets/services/montagem-moveis.jpg";
import assistenciaTecnicaImg from "@/assets/services/assistencia-tecnica.jpg";
import { Helmet } from "@/lib/helmet-compat";
import { getImageCredit } from "@/data/imageCredits";

const SITE = "https://www.mestredosservicos.com.br";

export interface LocalGalleryItem {
  src: string;
  label: string;
  caption: string;
  /** Nome do arquivo original — chave no registro de créditos/licenças. */
  file: string;
}

/** Fotos reais de atendimentos, reutilizáveis em páginas locais sem imagem. */
export const LOCAL_GALLERY: LocalGalleryItem[] = [
  { src: eletricaImg, file: "eletrica.jpg", label: "Elétrica", caption: "Instalação e reparo elétrico com técnico certificado" },
  { src: hidraulicaImg, file: "hidraulica.jpg", label: "Hidráulica", caption: "Vazamentos, registros e desentupimento" },
  { src: maridoAluguelImg, file: "marido-aluguel.jpg", label: "Marido de aluguel", caption: "Pequenos reparos e ajustes residenciais" },
  { src: montagemMoveisImg, file: "montagem-moveis.jpg", label: "Montagem de móveis", caption: "Montagem e fixação de móveis planejados" },
  { src: pinturaImg, file: "pintura.jpg", label: "Pintura", caption: "Pintura interna e externa com acabamento" },
  { src: informaticaImg, file: "informatica.jpg", label: "Informática", caption: "Suporte de TI, redes e computadores" },
  { src: cftvImg, file: "cftv.jpg", label: "CFTV", caption: "Instalação e manutenção de câmeras" },
  { src: assistenciaTecnicaImg, file: "assistencia-tecnica.jpg", label: "Assistência técnica", caption: "Diagnóstico e reparo de equipamentos" },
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

  const imageSchema = {
    "@context": "https://schema.org",
    "@graph": items.map((item) => {
      const credit = getImageCredit(item.file);
      return {
        "@type": "ImageObject",
        contentUrl: `${SITE}${item.src}`,
        url: `${SITE}${item.src}`,
        name: `${item.label} em ${where}`,
        caption: `${item.label} em ${where} — ${item.caption}`,
        description: item.caption,
        width: 640,
        height: 427,
        creditText: credit?.credit,
        license: credit?.licenseUrl,
        acquireLicensePage: credit?.licenseUrl,
        copyrightNotice: credit?.credit,
        creator: { "@type": "Organization", name: "Mestre dos Serviços" },
      };
    }),
  };

  return (
    <section className={className} aria-labelledby="galeria-local-heading">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(imageSchema)}</script>
      </Helmet>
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
                <span className="block mt-1 text-[10px] text-muted-foreground/80">
                  Foto: {getImageCredit(item.file)?.credit} · {getImageCredit(item.file)?.license}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LocalServiceGallery;