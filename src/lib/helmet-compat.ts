/**
 * Compat shim para react-helmet-async (pacote CJS).
 * O module runner SSR do Vite não resolve named exports de CJS,
 * então resolvemos o interop manualmente (namespace → default → default.default).
 */
import * as raw from "react-helmet-async";

type HelmetPkg = typeof import("react-helmet-async");
type MaybeWrapped = Partial<HelmetPkg> & { default?: MaybeWrapped };

function unwrap(mod: MaybeWrapped): HelmetPkg {
  let current: MaybeWrapped | undefined = mod;
  for (let i = 0; i < 3 && current; i += 1) {
    if (current.Helmet && current.HelmetProvider) return current as HelmetPkg;
    current = current.default;
  }
  throw new Error("helmet-compat: não foi possível resolver react-helmet-async");
}

const resolved = unwrap(raw as unknown as MaybeWrapped);

export const Helmet = resolved.Helmet;
export const HelmetProvider = resolved.HelmetProvider;
