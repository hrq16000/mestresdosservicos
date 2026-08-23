import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/LazyWhatsAppQuizDialog-BTYYeDUX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var WhatsAppQuizDialog = (0, import_react.lazy)(() => import("./WhatsAppQuizDialog-CfA-WH5U.mjs"));
/**
* Wrapper que carrega o WhatsAppQuizDialog sob demanda (React.lazy + Suspense)
* para reduzir o JS inicial e melhorar o LCP em mobile.
*
* - Só monta o componente quando `open` vira true pela primeira vez.
* - Após a primeira abertura mantém montado (evita re-baixar o chunk).
* - Pré-carrega o chunk em idle para eliminar atraso na primeira interação.
*/
var LazyWhatsAppQuizDialog = (props) => {
	const [hasOpened, setHasOpened] = (0, import_react.useState)(!!props.open);
	(0, import_react.useEffect)(() => {
		if (props.open) setHasOpened(true);
	}, [props.open]);
	(0, import_react.useEffect)(() => {
		if (hasOpened) return;
		const handle = (window.requestIdleCallback || ((cb) => setTimeout(cb, 1500)))(() => {
			import("./WhatsAppQuizDialog-CfA-WH5U.mjs").catch(() => {});
		});
		return () => {
			const cancel = window.cancelIdleCallback;
			if (cancel) cancel(handle);
		};
	}, [hasOpened]);
	if (!hasOpened) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
		fallback: null,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppQuizDialog, { ...props })
	});
};
//#endregion
export { LazyWhatsAppQuizDialog as t };
