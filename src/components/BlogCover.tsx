import { useState } from "react";
import { buildCoverSrc } from "@/data/blogArticles";

interface Props {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  loading?: "lazy" | "eager";
}

const FALLBACK = "/blog/placeholder.svg";

/**
 * Capa de blog com fallback automático: se a imagem remota (Unsplash)
 * falhar (404, CORS, timeout), troca para o placeholder local em /public/blog/.
 */
const BlogCover = ({ src, alt, width = 1200, height, className, loading = "lazy" }: Props) => {
  const [errored, setErrored] = useState(false);
  const finalSrc = errored ? FALLBACK : buildCoverSrc(src, width, height);
  return (
    <img
      src={finalSrc}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      className={className}
      onError={() => !errored && setErrored(true)}
    />
  );
};

export default BlogCover;
