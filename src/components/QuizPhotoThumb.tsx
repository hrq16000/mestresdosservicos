import { useState } from "react";
import { ImageOff, ExternalLink } from "lucide-react";

interface Props {
  url: string;
  alt?: string;
  className?: string;
}

/**
 * Miniatura resiliente: se a imagem original falhar (404 do bucket privado,
 * link expirado, etc.), exibe um placeholder com ícone e mantém o link
 * para o usuário abrir/copiar a URL original.
 */
const QuizPhotoThumb = ({ url, alt, className }: Props) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        title={`Imagem indisponível — abrir URL: ${url}`}
        className={`flex items-center justify-center bg-muted text-muted-foreground border border-dashed border-border ${className || ""}`}
      >
        <div className="flex flex-col items-center gap-0.5 px-1">
          <ImageOff className="h-4 w-4" />
          <ExternalLink className="h-3 w-3" />
        </div>
      </a>
    );
  }

  return (
    <img
      src={url}
      alt={alt || "Foto enviada"}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export default QuizPhotoThumb;