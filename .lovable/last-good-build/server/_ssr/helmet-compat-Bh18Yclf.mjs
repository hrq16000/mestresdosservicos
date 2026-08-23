import { t as index_esm_exports } from "../_libs/react-helmet-async+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/helmet-compat-Bh18Yclf.js
/**
* Compat shim para react-helmet-async (pacote CJS).
* O module runner SSR do Vite não resolve named exports de CJS,
* então resolvemos o interop manualmente (namespace → default → default.default).
*/
function unwrap(mod) {
	let current = mod;
	for (let i = 0; i < 3 && current; i += 1) {
		if (current.Helmet && current.HelmetProvider) return current;
		current = current.default;
	}
	throw new Error("helmet-compat: não foi possível resolver react-helmet-async");
}
var resolved = unwrap(index_esm_exports);
var Helmet = resolved.Helmet;
var HelmetProvider = resolved.HelmetProvider;
//#endregion
export { HelmetProvider as n, Helmet as t };
