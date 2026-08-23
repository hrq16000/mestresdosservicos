import { a as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { o as useSearchParams } from "./_ssr/router-compat-CKnoI-jC.mjs";
import { t as Button } from "./_ssr/button-CrpCI1CI.mjs";
import { n as supabase } from "./_ssr/client-BTWyry7t.mjs";
import { t as Helmet } from "./_libs/react-helmet-async+[...].mjs";
import { t as Card } from "./_ssr/card-C1lk71_d.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_._lovable.oauth.consent-wDm1zb9T.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var oauth = () => supabase.auth.oauth;
var OAuthConsent = () => {
	const [params] = useSearchParams();
	const authorizationId = params.get("authorization_id") ?? "";
	const [details, setDetails] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let active = true;
		(async () => {
			if (!authorizationId) {
				setError("Parâmetro authorization_id ausente.");
				return;
			}
			const { data: sess } = await supabase.auth.getSession();
			if (!sess.session) {
				const next = window.location.pathname + window.location.search;
				window.location.href = `/auth?next=${encodeURIComponent(next)}`;
				return;
			}
			const { data, error: err } = await oauth().getAuthorizationDetails(authorizationId);
			if (!active) return;
			if (err) {
				setError(err.message);
				return;
			}
			const immediate = data?.redirect_url ?? data?.redirect_to;
			if (immediate && !data?.client) {
				window.location.href = immediate;
				return;
			}
			setDetails(data);
		})();
		return () => {
			active = false;
		};
	}, [authorizationId]);
	const decide = async (approve) => {
		setBusy(true);
		const { data, error: err } = approve ? await oauth().approveAuthorization(authorizationId) : await oauth().denyAuthorization(authorizationId);
		if (err) {
			setBusy(false);
			setError(err.message);
			return;
		}
		const target = data?.redirect_url ?? data?.redirect_to;
		if (!target) {
			setBusy(false);
			setError("O servidor de autorização não retornou um redirecionamento.");
			return;
		}
		window.location.href = target;
	};
	const clientName = details?.client?.name ?? "o aplicativo";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Autorizar acesso | Mestre dos Serviços" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "robots",
		content: "noindex, nofollow"
	})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		id: "main-content",
		className: "min-h-screen flex items-center justify-center bg-muted/30 px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "w-full max-w-md p-8",
			children: error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-xl font-bold text-foreground mb-2",
				children: "Não foi possível carregar"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: error
			})] }) : !details ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Carregando solicitação…"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "text-xl font-bold text-foreground mb-2",
					children: [
						"Conectar ",
						clientName,
						" à sua conta"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground mb-6",
					children: [clientName, " poderá usar as ferramentas do Mestre dos Serviços em seu nome, com as mesmas permissões da sua conta."]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "flex-1",
						disabled: busy,
						onClick: () => decide(true),
						children: "Autorizar"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "flex-1",
						variant: "outline",
						disabled: busy,
						onClick: () => decide(false),
						children: "Recusar"
					})]
				})
			] })
		})
	})] });
};
var SplitComponent = OAuthConsent;
//#endregion
export { SplitComponent as component };
