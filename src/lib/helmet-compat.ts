/**
 * Compat shim para react-helmet-async (pacote CJS).
 * O module runner SSR do Vite não resolve named exports de CJS,
 * então importamos o default e re-exportamos os símbolos usados no app.
 */
import pkg from "@/lib/helmet-compat";

type HelmetPkg = typeof import("react-helmet-async");

const resolved = (pkg as unknown as { default?: HelmetPkg }).default ?? (pkg as unknown as HelmetPkg);

export const Helmet = resolved.Helmet;
export const HelmetProvider = resolved.HelmetProvider;
