import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useNavigate$1, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Ft as LoaderCircle, K as RotateCcw, W as Save, Y as RefreshCw, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { a as SERVICE_PRICE_CATALOG, n as PRICE_CATEGORY_LABEL, t as PRICE_CATEGORIES } from "./servicePriceCatalog-RRX0FYIL.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-DReQYbEM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/precos-ks1UGyXf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CATEGORIES = PRICE_CATEGORIES.filter((c) => SERVICE_PRICE_CATALOG.some((i) => i.category === c));
function PrecosPanel() {
	const navigate = useNavigate$1();
	const [session, setSession] = (0, import_react.useState)(null);
	const [isAdmin, setIsAdmin] = (0, import_react.useState)(null);
	const [overrides, setOverrides] = (0, import_react.useState)({});
	const [dirty, setDirty] = (0, import_react.useState)({});
	const [saving, setSaving] = (0, import_react.useState)(null);
	const [category, setCategory] = (0, import_react.useState)("montagem-moveis");
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		supabase.auth.getSession().then(({ data }) => setSession(data.session));
		const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
		return () => sub.subscription.unsubscribe();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!session) {
			setIsAdmin(false);
			return;
		}
		supabase.from("user_roles").select("role").eq("user_id", session.user.id).eq("role", "admin").maybeSingle().then(({ data }) => setIsAdmin(!!data));
	}, [session]);
	const load = async () => {
		setLoading(true);
		const { data, error } = await supabase.from("service_price_overrides").select("*");
		if (error) toast.error("Falha ao carregar overrides");
		else {
			const map = {};
			data?.forEach((r) => map[r.key] = r);
			setOverrides(map);
		}
		setLoading(false);
	};
	(0, import_react.useEffect)(() => {
		if (isAdmin) load();
	}, [isAdmin]);
	const items = (0, import_react.useMemo)(() => SERVICE_PRICE_CATALOG.filter((i) => i.category === category), [category]);
	const getValue = (item, field) => {
		const d = dirty[item.key]?.[field];
		if (d !== void 0) return d ?? "";
		return overrides[item.key]?.[field] ?? item[field] ?? "";
	};
	const setField = (key, field, value) => {
		setDirty((prev) => ({
			...prev,
			[key]: {
				...prev[key],
				[field]: value
			}
		}));
	};
	const save = async (item) => {
		const patch = dirty[item.key];
		if (!patch) return;
		setSaving(item.key);
		const payload = {
			key: item.key,
			category: item.category,
			item: item.item,
			price: patch.price ?? overrides[item.key]?.price ?? item.price,
			duration: patch.duration ?? overrides[item.key]?.duration ?? item.duration ?? null,
			note: patch.note ?? overrides[item.key]?.note ?? item.note ?? null,
			updated_by: session?.user.id ?? null
		};
		const { error } = await supabase.from("service_price_overrides").upsert(payload, { onConflict: "key" });
		setSaving(null);
		if (error) toast.error("Falha ao salvar");
		else {
			toast.success("Preço atualizado — o site já reflete a mudança");
			setDirty((prev) => {
				const { [item.key]: _, ...rest } = prev;
				return rest;
			});
			load();
		}
	};
	const reset = async (item) => {
		setSaving(item.key);
		const { error } = await supabase.from("service_price_overrides").delete().eq("key", item.key);
		setSaving(null);
		if (error) toast.error("Falha ao restaurar");
		else {
			toast.success("Restaurado para o valor padrão");
			setDirty((prev) => {
				const { [item.key]: _, ...rest } = prev;
				return rest;
			});
			load();
		}
	};
	if (isAdmin === false) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container py-16 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-4",
			children: "Acesso restrito a administradores."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			onClick: () => navigate("/auth"),
			children: "Entrar"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container py-8 max-w-6xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Preços do catálogo — Admin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "robots",
				content: "noindex,nofollow"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 mb-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
						to: "/admin",
						className: "text-sm text-muted-foreground hover:text-primary flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Admin"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl font-bold",
						children: "Preços e duração por serviço"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "sm",
						className: "ml-auto",
						onClick: load,
						disabled: loading,
						children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground mb-4",
				children: "Edite preço, duração ou observação e clique em Salvar. As páginas /eletricista-curitiba e as de Montagem de Móveis (Curitiba, SJP, Pinhais, Colombo) refletem em segundos."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2 mb-4",
				children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: category === c ? "default" : "outline",
					size: "sm",
					onClick: () => setCategory(c),
					children: PRICE_CATEGORY_LABEL[c]
				}, c))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border bg-card overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Item" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Preço" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Duração" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Observação" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "w-40 text-right",
						children: "Ações"
					})
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: items.map((it) => {
					const hasOverride = !!overrides[it.key];
					const isDirty = !!dirty[it.key];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "font-medium",
							children: [it.item, hasOverride && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-2 text-xs text-secondary",
								children: "• editado"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: getValue(it, "price"),
							onChange: (e) => setField(it.key, "price", e.target.value)
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: getValue(it, "duration"),
							onChange: (e) => setField(it.key, "duration", e.target.value)
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: getValue(it, "note"),
							onChange: (e) => setField(it.key, "note", e.target.value)
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "text-right space-x-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								onClick: () => save(it),
								disabled: !isDirty || saving === it.key,
								children: saving === it.key ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3 w-3 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-3 w-3" })
							}), hasOverride && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								onClick: () => reset(it),
								disabled: saving === it.key,
								title: "Restaurar padrão",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3 w-3" })
							})]
						})
					] }, it.key);
				}) })] })
			})
		]
	});
}
var SplitComponent = PrecosPanel;
//#endregion
export { SplitComponent as component };
