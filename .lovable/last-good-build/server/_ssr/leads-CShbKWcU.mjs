import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useNavigate$1, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Ct as MessageCircle, F as ShieldAlert, Ft as LoaderCircle, Nn as Copy, V as Search, Y as RefreshCw, ot as Phone, qn as ChevronLeft, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-D9SeQV2-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/leads-CShbKWcU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PAGE_SIZE = 25;
var STATUSES = [
	"new",
	"contacted",
	"converted",
	"discarded"
];
var STATUS_LABEL = {
	new: "Novo",
	contacted: "Contatado",
	converted: "Convertido",
	discarded: "Descartado"
};
var AdminLeads = () => {
	const [session, setSession] = (0, import_react.useState)(null);
	const [isAdmin, setIsAdmin] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [leads, setLeads] = (0, import_react.useState)([]);
	const [total, setTotal] = (0, import_react.useState)(0);
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [sourceFilter, setSourceFilter] = (0, import_react.useState)("all");
	const [search, setSearch] = (0, import_react.useState)("");
	const [page, setPage] = (0, import_react.useState)(0);
	const navigate = useNavigate$1();
	(0, import_react.useEffect)(() => {
		const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
		supabase.auth.getSession().then(({ data: { session: s } }) => {
			setSession(s);
			if (!s) navigate("/auth", { replace: true });
		});
		return () => sub.subscription.unsubscribe();
	}, [navigate]);
	(0, import_react.useEffect)(() => {
		if (!session) return;
		(async () => {
			const { data } = await supabase.from("user_roles").select("role").eq("user_id", session.user.id).eq("role", "admin").maybeSingle();
			setIsAdmin(!!data);
		})();
	}, [session]);
	const load = async () => {
		if (!isAdmin) return;
		setLoading(true);
		let q = supabase.from("leads").select("*", { count: "exact" }).order("created_at", { ascending: false });
		if (statusFilter !== "all") q = q.eq("status", statusFilter);
		if (sourceFilter !== "all") q = q.eq("source", sourceFilter);
		const term = search.trim();
		if (term) {
			const like = `%${term}%`;
			q = q.or(`name.ilike.${like},phone.ilike.${like},message.ilike.${like}`);
		}
		const from = page * PAGE_SIZE;
		q = q.range(from, from + PAGE_SIZE - 1);
		const { data, error, count } = await q;
		setLoading(false);
		if (error) return toast.error("Erro ao carregar leads");
		setLeads(data ?? []);
		setTotal(count ?? 0);
	};
	(0, import_react.useEffect)(() => {
		if (isAdmin) load();
	}, [
		isAdmin,
		statusFilter,
		sourceFilter,
		page
	]);
	const updateStatus = async (id, status) => {
		const { error } = await supabase.from("leads").update({ status }).eq("id", id);
		if (error) return toast.error(error.message);
		toast.success("Status atualizado");
		load();
	};
	if (isAdmin === null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen flex items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" })
	});
	if (isAdmin === false) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1 container py-20 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-10 w-10 text-destructive mx-auto mb-2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-bold",
					children: "Acesso restrito a administradores."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
	const sources = Array.from(new Set(leads.map((l) => l.source).filter(Boolean)));
	const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Leads — Admin | Mestre dos Serviços" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "robots",
		content: "noindex, nofollow"
	})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "main-content",
				className: "flex-1 py-10 bg-muted/20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container max-w-6xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: "/admin",
									className: "text-xs text-muted-foreground hover:text-primary inline-flex items-center gap-1 mb-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3 w-3" }), " Voltar ao painel"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "text-2xl font-bold",
									children: [
										"Leads (",
										total,
										")"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Pedidos de retorno do formulário \"coleta e entrega\" e fallback do WhatsApp."
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								onClick: load,
								disabled: loading,
								className: "gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-4 w-4 ${loading ? "animate-spin" : ""}` }), " Atualizar"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-4 gap-2 mb-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: statusFilter,
									onValueChange: (v) => {
										setStatusFilter(v);
										setPage(0);
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Status" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "all",
										children: "Todos os status"
									}), STATUSES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: s,
										children: STATUS_LABEL[s]
									}, s))] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: sourceFilter,
									onValueChange: (v) => {
										setSourceFilter(v);
										setPage(0);
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Origem" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "all",
										children: "Todas as origens"
									}), sources.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: s,
										children: s
									}, s))] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "md:col-span-2 flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											className: "pl-8",
											placeholder: "Buscar nome, telefone ou mensagem...",
											value: search,
											onChange: (e) => setSearch(e.target.value),
											onKeyDown: (e) => e.key === "Enter" && load()
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										onClick: load,
										children: "Buscar"
									})]
								})
							]
						}),
						loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-center py-12",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-6 w-6 animate-spin text-primary" })
						}) : leads.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-center py-12 text-muted-foreground",
							children: "Nenhum lead com esse filtro."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: leads.map((l) => {
								const wa = `https://wa.me/55${l.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Olá ${l.name.split(" ")[0]}, aqui é do Mestre dos Serviços. Vi seu pedido de retorno (${l.source ?? "site"}). Posso te ajudar agora?`)}`;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card border rounded-xl p-4 flex flex-col md:flex-row md:items-start gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-1 min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 flex-wrap mb-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold",
														children: l.name
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `text-[10px] uppercase px-2 py-0.5 rounded ${l.status === "new" ? "bg-amber-500/20 text-amber-700 dark:text-amber-300" : l.status === "contacted" ? "bg-blue-500/20 text-blue-700 dark:text-blue-300" : l.status === "converted" ? "bg-green-500/20 text-green-700 dark:text-green-300" : "bg-muted text-muted-foreground"}`,
														children: STATUS_LABEL[l.status]
													}),
													l.source && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] uppercase bg-muted px-2 py-0.5 rounded",
														children: l.source
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-sm",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "inline h-3 w-3 mr-1" }),
													" ",
													l.phone,
													" • Melhor horário: ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: l.best_time })
												]
											}),
											l.message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground mt-1 whitespace-pre-line",
												children: l.message
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-muted-foreground mt-1",
												children: [new Date(l.created_at).toLocaleString("pt-BR"), l.page_url && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" • ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
													href: l.page_url,
													target: "_blank",
													rel: "noopener",
													className: "underline",
													children: "página"
												})] })]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex md:flex-col gap-2 md:w-44 shrink-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: wa,
												target: "_blank",
												rel: "noopener noreferrer",
												className: "flex-1",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													variant: "whatsapp",
													size: "sm",
													className: "w-full gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-3.5 w-3.5" }), " WhatsApp"]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												variant: "outline",
												size: "sm",
												className: "w-full gap-1",
												onClick: async () => {
													const msg = `Olá ${l.name.split(" ")[0]}, aqui é do Mestre dos Serviços. Vi seu pedido de retorno (${l.source ?? "site"}). Posso te ajudar agora?`;
													try {
														await navigator.clipboard.writeText(msg);
														toast.success("Mensagem copiada");
													} catch {
														toast.error("Não foi possível copiar");
													}
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), " Copiar msg"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: `tel:+55${l.phone.replace(/\D/g, "")}`,
												className: "flex-1",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													variant: "outline",
													size: "sm",
													className: "w-full gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-3.5 w-3.5" }), " Ligar"]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: l.status,
												onValueChange: (v) => updateStatus(l.id, v),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
													className: "h-8 text-xs",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: STATUSES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: s,
													children: STATUS_LABEL[s]
												}, s)) })]
											})
										]
									})]
								}, l.id);
							})
						}),
						totalPages > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-center gap-2 mt-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									disabled: page === 0,
									onClick: () => setPage((p) => p - 1),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" }), " Anterior"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm self-center text-muted-foreground",
									children: [
										"Página ",
										page + 1,
										" de ",
										totalPages
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "sm",
									disabled: page + 1 >= totalPages,
									onClick: () => setPage((p) => p + 1),
									children: "Próxima"
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	})] });
};
var SplitComponent = AdminLeads;
//#endregion
export { SplitComponent as component };
