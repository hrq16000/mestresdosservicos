import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Ft as LoaderCircle, On as Download, S as Trash2, Y as RefreshCw, _ as Upload, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/storage-audit-NSETWR8e.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ACTIONS = [
	"all",
	"upload",
	"delete",
	"sign",
	"move"
];
var iconFor = (a) => a === "delete" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3 w-3" }) : a === "upload" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3 w-3" });
var StorageAuditPanel = () => {
	const [rows, setRows] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [action, setAction] = (0, import_react.useState)("all");
	const load = async () => {
		setLoading(true);
		const q = supabase.from("storage_audit_log").select("*").order("created_at", { ascending: false }).limit(500);
		const { data, error } = action === "all" ? await q : await q.eq("action", action);
		setRows(data ?? []);
		setLoading(false);
		if (error) console.error(error);
	};
	(0, import_react.useEffect)(() => {
		load();
	}, [action]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Audit — Storage · Admin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "noindex,nofollow"
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			className: "container mx-auto px-4 py-8 max-w-6xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "ghost",
						size: "sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
							to: "/admin",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4 mr-1" }), " Admin"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: load,
						variant: "outline",
						size: "sm",
						disabled: loading,
						children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ml-1",
							children: "Recarregar"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold mb-1",
					children: "Storage audit log"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground mb-4",
					children: [
						"Todas as ações em buckets sensíveis (upload/delete/sign). Alimentado pelas edge functions",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "mx-1 text-xs",
							children: "quiz-upload"
						}),
						" e ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-xs",
							children: "quiz-delete"
						}),
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2 mb-4",
					children: ACTIONS.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setAction(a),
						className: `text-xs px-3 py-1 rounded-full border ${action === a ? "bg-primary text-primary-foreground border-primary" : "hover:bg-muted"}`,
						children: a
					}, a))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border rounded-lg overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left p-2",
									children: "Quando"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left p-2",
									children: "Ação"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left p-2",
									children: "Bucket / path"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left p-2",
									children: "Actor"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left p-2",
									children: "IP"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left p-2",
									children: "Meta"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-t",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "p-2 whitespace-nowrap",
									children: new Date(r.created_at).toLocaleString("pt-BR")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "p-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1",
										children: [
											iconFor(r.action),
											" ",
											r.action
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "p-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("code", {
										className: "text-[10px]",
										children: [
											r.bucket,
											"/",
											r.object_path
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "p-2 whitespace-nowrap",
									children: [r.actor_role, r.actor_id ? ` · ${r.actor_id.slice(0, 8)}` : ""]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "p-2",
									children: r.ip_address ?? "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "p-2 max-w-[200px] truncate",
									title: JSON.stringify(r.metadata),
									children: r.metadata ? JSON.stringify(r.metadata).slice(0, 60) : "—"
								})
							]
						}, r.id)), !rows.length && !loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							colSpan: 6,
							className: "p-6 text-center text-muted-foreground",
							children: "Sem registros."
						}) })] })]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
	] });
};
var SplitComponent = StorageAuditPanel;
//#endregion
export { SplitComponent as component };
