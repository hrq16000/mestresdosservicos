import type { ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import FacilitiesNav from "@/components/FacilitiesNav";

const SITE = "https://www.mestredosservicos.com.br";

interface Props {
  /** Rota relativa, ex.: "/facilities/condominios" */
  path: string;
  title: string;
  description: string;
  keywords?: string;
  /** Schemas adicionais (Service, FAQPage, BreadcrumbList, etc.). */
  schemas?: Array<Record<string, unknown>>;
  children: ReactNode;
}

/**
 * Shell padrão das páginas B2B/Facilities: Helmet com canonical/og,
 * Header, conteúdo, FacilitiesNav de cross-linking, Footer e WhatsApp flutuante.
 * Mantém DRY e garante interligação total entre os hubs B2B.
 */
const FacilitiesPageShell = ({
  path,
  title,
  description,
  keywords,
  schemas,
  children,
}: Props) => {
  const url = `${SITE}${path}`;
  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        {keywords && <meta name="keywords" content={keywords} />}
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        {schemas?.map((s, i) => (
          <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
        ))}
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <FacilitiesNav currentPath={path} />
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default FacilitiesPageShell;