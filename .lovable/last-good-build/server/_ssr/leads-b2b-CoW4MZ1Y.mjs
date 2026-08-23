import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useNavigate$1, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Ct as MessageCircle, F as ShieldAlert, Ft as LoaderCircle, Hn as CircleCheck, Nn as Copy, On as Download, Y as RefreshCw, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-D9SeQV2-.mjs";
import { a as XAxis, c as Bar, d as ResponsiveContainer, f as Tooltip, i as YAxis, n as BarChart, o as Line, p as Legend, r as LineChart, s as CartesianGrid } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/leads-b2b-CoW4MZ1Y.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUSES = [
	"novo",
	"em_analise",
	"contatado",
	"agendado",
	"concluido",
	"cancelado"
];
var SEGMENTS = [
	"condominio",
	"imobiliaria",
	"empresa",
	"alto_padrao",
	"outro"
];
var STATUS_LABEL = {
	novo: "Novo",
	em_analise: "Em análise",
	contatado: "Contatado",
	agendado: "Agendado",
	concluido: "Concluído",
	cancelado: "Cancelado"
};
var MSG_TEMPLATES = [
	{
		id: "primeiro_contato",
		label: "Primeiro contato",
		body: (l) => `Olá ${l.nome.split(" ")[0]}, aqui é a Mestre dos Serviços. Recebemos seu chamado ${l.protocol ?? ""} (${l.segmento}) com urgência ${l.urgencia ?? "—"}. Podemos confirmar alguns detalhes para enviar a proposta?`
	},
	{
		id: "agendar_visita",
		label: "Agendar visita técnica",
		body: (l) => `Olá ${l.nome.split(" ")[0]}, sobre o chamado ${l.protocol ?? ""} — podemos agendar uma visita técnica essa semana? Temos disponibilidade pela manhã ou à tarde.`
	},
	{
		id: "orcamento_pronto",
		label: "Orçamento pronto",
		body: (l) => `Olá ${l.nome.split(" ")[0]}, seu orçamento para o chamado ${l.protocol ?? ""} está pronto. Posso enviar agora pelo WhatsApp ou prefere por e-mail (${l.email})?`
	},
	{
		id: "garantia_recomendada",
		label: "Garantia recomendada (sem contrato preventivo)",
		body: (l) => `Olá ${l.nome.split(" ")[0]}, sobre o chamado ${l.protocol ?? ""}: como ainda não há contrato de manutenção preventiva, vamos trabalhar com garantia padrão de 1, 3 ou 5 anos conforme o escopo. Posso explicar a matriz?`
	}
];
var PAGE_SIZE = 25;
var LeadsB2BPanel = () => {
	const navigate = useNavigate$1();
	const [session, setSession] = (0, import_react.useState)(null);
	const [isAdmin, setIsAdmin] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [leads, setLeads] = (0, import_react.useState)([]);
	const [search, setSearch] = (0, import_react.useState)("");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [segmentFilter, setSegmentFilter] = (0, import_react.useState)("all");
	const [selected, setSelected] = (0, import_react.useState)(null);
	const [page, setPage] = (0, import_react.useState)(0);
	const [total, setTotal] = (0, import_react.useState)(0);
	const [eventsStats, setEventsStats] = (0, import_react.useState)({});
	const [period, setPeriod] = (0, import_react.useState)(30);
	const [dailySeries, setDailySeries] = (0, import_react.useState)([]);
	const [surfaceBreakdown, setSurfaceBreakdown] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		supabase.auth.getSession().then(({ data }) => setSession(data.session));
		const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
		return () => sub.subscription.unsubscribe();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!session?.user?.id) {
			setIsAdmin(null);
			return;
		}
		supabase.rpc("has_role", {
			_user_id: session.user.id,
			_role: "admin"
		}).then(({ data }) => setIsAdmin(!!data));
	}, [session]);
	const load = async () => {
		setLoading(true);
		try {
			let q = supabase.from("b2b_leads").select("*", { count: "exact" }).order("created_at", { ascending: false });
			if (statusFilter !== "all") q = q.eq("status", statusFilter);
			if (segmentFilter !== "all") q = q.eq("segmento", segmentFilter);
			if (search.trim()) {
				const s = `%${search.trim()}%`;
				q = q.or(`nome.ilike.${s},email.ilike.${s},telefone.ilike.${s},protocol.ilike.${s},organizacao.ilike.${s}`);
			}
			const from = page * PAGE_SIZE;
			const to = from + PAGE_SIZE - 1;
			const { data, count, error } = await q.range(from, to);
			if (error) throw error;
			setLeads(data ?? []);
			setTotal(count ?? 0);
			const sinceDate = /* @__PURE__ */ new Date(Date.now() - period * 864e5);
			const since = sinceDate.toISOString();
			const { data: ev } = await supabase.from("b2b_events").select("event_name, created_at, metadata").gte("created_at", since);
			const counts = {};
			const dayMap = /* @__PURE__ */ new Map();
			const surfaceMap = /* @__PURE__ */ new Map();
			for (let d = new Date(sinceDate); d <= /* @__PURE__ */ new Date(); d.setDate(d.getDate() + 1)) {
				const key = d.toISOString().slice(0, 10);
				dayMap.set(key, {
					date: key,
					whatsapp: 0,
					intake_open: 0,
					intake_submit: 0,
					pmoc_signup: 0,
					pmoc_download: 0
				});
			}
			(ev ?? []).forEach((r) => {
				counts[r.event_name] = (counts[r.event_name] ?? 0) + 1;
				const key = r.created_at.slice(0, 10);
				const point = dayMap.get(key);
				if (point) {
					if (r.event_name === "b2b_whatsapp_click") point.whatsapp++;
					else if (r.event_name === "b2b_intake_open") point.intake_open++;
					else if (r.event_name === "b2b_intake_submit") point.intake_submit++;
					else if (r.event_name === "pmoc_signup") point.pmoc_signup++;
					else if (r.event_name === "pmoc_pdf_download") point.pmoc_download++;
				}
				const meta = r.metadata ?? {};
				const surface = meta.surface ?? meta.stage ?? "outro";
				if (r.event_name === "b2b_whatsapp_click" || r.event_name === "pmoc_signup") surfaceMap.set(surface, (surfaceMap.get(surface) ?? 0) + 1);
			});
			setEventsStats(counts);
			setDailySeries(Array.from(dayMap.values()));
			setSurfaceBreakdown(Array.from(surfaceMap.entries()).map(([surface, total]) => ({
				surface,
				total
			})).sort((a, b) => b.total - a.total).slice(0, 8));
		} catch (err) {
			console.error(err);
			toast.error("Falha ao carregar leads B2B");
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		if (isAdmin) load();
	}, [
		isAdmin,
		page,
		statusFilter,
		segmentFilter,
		period
	]);
	const markContacted = async (id) => {
		const { error } = await supabase.from("b2b_leads").update({
			status: "contatado",
			contacted_at: (/* @__PURE__ */ new Date()).toISOString()
		}).eq("id", id);
		if (error) return toast.error("Não foi possível atualizar");
		toast.success("Marcado como contatado");
		setSelected((s) => s && s.id === id ? {
			...s,
			status: "contatado",
			contacted_at: (/* @__PURE__ */ new Date()).toISOString()
		} : s);
		load();
	};
	const updateStatus = async (id, status) => {
		const { error } = await supabase.from("b2b_leads").update({ status }).eq("id", id);
		if (error) return toast.error("Falha ao atualizar status");
		toast.success("Status atualizado");
		setSelected((s) => s && s.id === id ? {
			...s,
			status
		} : s);
		load();
	};
	const saveNotes = async (id, notes) => {
		const { error } = await supabase.from("b2b_leads").update({ internal_notes: notes }).eq("id", id);
		if (error) return toast.error("Não foi possível salvar notas");
		toast.success("Notas salvas");
	};
	const exportCsv = () => {
		const headers = [
			"protocol",
			"segmento",
			"status",
			"urgencia",
			"sla_label",
			"nome",
			"email",
			"telefone",
			"organizacao",
			"cidade",
			"unidades",
			"has_preventive_contract",
			"escopos",
			"origem",
			"created_at",
			"contacted_at"
		];
		const rows = leads.map((l) => headers.map((h) => {
			const v = l[h];
			return `"${(v === null || v === void 0 ? "" : Array.isArray(v) ? v.join("; ") : String(v)).replace(/"/g, "\"\"")}"`;
		}).join(","));
		const csv = [headers.join(","), ...rows].join("\n");
		const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `leads-b2b-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
		a.click();
		URL.revokeObjectURL(url);
	};
	const waLink = (l, msg) => `https://wa.me/${l.telefone.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;
	const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
	if (!session) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			className: "container py-16 text-center min-h-[60vh]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-10 w-10 mx-auto text-destructive mb-3" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-bold mb-2",
					children: "Acesso restrito"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-foreground/70 mb-4",
					children: "Faça login para acessar o painel."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => navigate("/auth"),
					children: "Entrar"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
	] });
	if (isAdmin === false) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			className: "container py-16 text-center min-h-[60vh]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-10 w-10 mx-auto text-destructive mb-3" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-bold mb-2",
					children: "Você não é admin"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
						to: "/admin",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4 mr-2" }), "Voltar"]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
	] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Leads B2B | Admin Mestre dos Serviços" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "noindex,nofollow"
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			className: "bg-background min-h-[80vh]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "container py-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl md:text-3xl font-bold",
							children: "Leads B2B"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-foreground/65",
							children: [total, " chamado(s) · funil ServiceNow · /admin/leads-b2b"]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: String(period),
									onValueChange: (v) => setPeriod(Number(v)),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										className: "w-[130px]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "7",
											children: "Últimos 7 dias"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "14",
											children: "Últimos 14 dias"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "30",
											children: "Últimos 30 dias"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "90",
											children: "Últimos 90 dias"
										})
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "ghost",
									size: "sm",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: "/admin",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4 mr-1" }), " Admin"]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "sm",
									onClick: load,
									disabled: loading,
									children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									onClick: exportCsv,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4 mr-1" }), " CSV"]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 md:grid-cols-5 gap-3 mb-6",
						children: [
							{
								k: "b2b_whatsapp_click",
								l: "Cliques WhatsApp B2B"
							},
							{
								k: "b2b_intake_open",
								l: "Abertura do funil"
							},
							{
								k: "b2b_intake_submit",
								l: "Chamados abertos"
							},
							{
								k: "pmoc_signup",
								l: "Pré-cadastros PMOC"
							},
							{
								k: "pmoc_pdf_download",
								l: "Downloads PDF prévia"
							}
						].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border border-border bg-card p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-foreground/60",
								children: [
									m.l,
									" (",
									period,
									"d)"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xl font-bold text-primary",
								children: eventsStats[m.k] ?? 0
							})]
						}, m.k))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid lg:grid-cols-3 gap-3 mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:col-span-2 rounded-xl border border-border bg-card p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-sm font-bold",
									children: [
										"Eventos B2B por dia (",
										period,
										"d)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-foreground/55",
									children: "fonte: b2b_events (interno)"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-64",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
										data: dailySeries,
										margin: {
											top: 5,
											right: 8,
											left: -10,
											bottom: 0
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
												strokeDasharray: "3 3",
												stroke: "hsl(var(--border))"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
												dataKey: "date",
												tickFormatter: (d) => d.slice(5),
												fontSize: 10
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
												fontSize: 10,
												allowDecimals: false
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { wrapperStyle: { fontSize: 11 } }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
												type: "monotone",
												dataKey: "whatsapp",
												stroke: "hsl(var(--primary))",
												strokeWidth: 2,
												dot: false,
												name: "WhatsApp B2B"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
												type: "monotone",
												dataKey: "intake_open",
												stroke: "hsl(var(--secondary))",
												strokeWidth: 2,
												dot: false,
												name: "Abertura funil"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
												type: "monotone",
												dataKey: "intake_submit",
												stroke: "#16a34a",
												strokeWidth: 2,
												dot: false,
												name: "Chamados"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
												type: "monotone",
												dataKey: "pmoc_signup",
												stroke: "#f59e0b",
												strokeWidth: 2,
												dot: false,
												name: "PMOC signup"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
												type: "monotone",
												dataKey: "pmoc_download",
												stroke: "#9333ea",
												strokeWidth: 2,
												dot: false,
												name: "PMOC PDF"
											})
										]
									})
								})
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border bg-card p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between mb-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-sm font-bold",
										children: "Origem (surface) — top 8"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] text-foreground/55",
										children: [period, "d"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-64",
									children: surfaceBreakdown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-foreground/55 text-center mt-20",
										children: "Sem dados no período."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
										width: "100%",
										height: "100%",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
											data: surfaceBreakdown,
											layout: "vertical",
											margin: {
												top: 5,
												right: 8,
												left: 20,
												bottom: 0
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
													strokeDasharray: "3 3",
													stroke: "hsl(var(--border))"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
													type: "number",
													fontSize: 10,
													allowDecimals: false
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
													dataKey: "surface",
													type: "category",
													fontSize: 10,
													width: 90
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
													dataKey: "total",
													fill: "hsl(var(--primary))",
													radius: [
														0,
														4,
														4,
														0
													]
												})
											]
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-foreground/55 mt-2",
									children: "Para cross-check GA4, configure o Measurement ID e Service Account no painel de Integrações (próxima fase)."
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid md:grid-cols-4 gap-3 mb-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "md:col-span-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									placeholder: "Buscar por nome, e-mail, telefone, protocolo ou organização…",
									value: search,
									onChange: (e) => setSearch(e.target.value),
									onKeyDown: (e) => e.key === "Enter" && (setPage(0), load())
								})
							}),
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
								value: segmentFilter,
								onValueChange: (v) => {
									setSegmentFilter(v);
									setPage(0);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Segmento" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "all",
									children: "Todos os segmentos"
								}), SEGMENTS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: s,
									children: s
								}, s))] })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl border border-border bg-card overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "bg-muted/40 text-xs text-foreground/65",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-left px-3 py-2",
										children: "Protocolo"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-left px-3 py-2",
										children: "Segmento"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-left px-3 py-2",
										children: "Contato"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-left px-3 py-2",
										children: "Urgência"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-left px-3 py-2",
										children: "Status"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-left px-3 py-2",
										children: "Aberto"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "text-left px-3 py-2" })
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [leads.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-t border-border hover:bg-muted/20",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2 font-mono text-xs",
										children: l.protocol ?? "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2",
										children: l.segmento
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-3 py-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-medium",
											children: l.nome
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-foreground/60",
											children: l.organizacao ?? l.cidade ?? l.email
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2 text-xs",
										children: l.urgencia ?? "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs px-2 py-0.5 rounded-full border border-border bg-background",
											children: STATUS_LABEL[l.status] ?? l.status
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2 text-xs",
										children: new Date(l.created_at).toLocaleString("pt-BR")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2 text-right",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "outline",
											onClick: () => setSelected(l),
											children: "Abrir"
										})
									})
								]
							}, l.id)), !leads.length && !loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: 7,
								className: "text-center py-10 text-foreground/60",
								children: "Nenhum chamado encontrado."
							}) })] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between items-center mt-4 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-foreground/60",
							children: [
								"Página ",
								page + 1,
								" / ",
								totalPages
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								disabled: page === 0,
								onClick: () => setPage((p) => p - 1),
								children: "Anterior"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								disabled: page + 1 >= totalPages,
								onClick: () => setPage((p) => p + 1),
								children: "Próxima"
							})]
						})]
					})
				]
			}), selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 bg-black/40 z-50 flex justify-end",
				onClick: () => setSelected(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "bg-card w-full max-w-md h-full overflow-y-auto p-5 shadow-xl",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-bold",
								children: selected.protocol ?? "Sem protocolo"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								onClick: () => setSelected(null),
								children: "Fechar"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 text-sm mb-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: selected.nome }),
									" · ",
									selected.cargo ?? "—"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-foreground/65",
									children: selected.organizacao ?? "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									"📞 ",
									selected.telefone,
									" · ✉️ ",
									selected.email
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									"📍 ",
									selected.cidade ?? "—",
									" · Unidades: ",
									selected.unidades ?? "—"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs",
									children: [
										"Urgência: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: selected.urgencia ?? "—" }),
										" (",
										selected.sla_label ?? "—",
										")"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs",
									children: ["Contrato preventivo: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: selected.has_preventive_contract === null ? "não sei" : selected.has_preventive_contract ? "sim" : "não" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs",
									children: ["Escopos: ", selected.escopos?.join(", ") || "—"]
								})
							]
						}),
						selected.mensagem && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "text-xs bg-muted/40 rounded p-2 whitespace-pre-wrap mb-4",
							children: selected.mensagem
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs text-foreground/65",
								children: "Status"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: selected.status,
								onValueChange: (v) => updateStatus(selected.id, v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: STATUSES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: s,
									children: STATUS_LABEL[s]
								}, s)) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs text-foreground/65",
								children: "Notas internas"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								defaultValue: selected.internal_notes ?? "",
								rows: 3,
								onBlur: (e) => saveNotes(selected.id, e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold",
								children: "Templates de mensagem"
							}), MSG_TEMPLATES.map((t) => {
								const body = t.body(selected);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded border border-border p-2 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-medium mb-1",
											children: t.label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-foreground/70 mb-2 whitespace-pre-wrap",
											children: body
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												variant: "outline",
												onClick: () => {
													navigator.clipboard.writeText(body);
													toast.success("Copiado");
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3 w-3 mr-1" }), "Copiar"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												asChild: true,
												size: "sm",
												variant: "whatsapp",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: waLink(selected, body),
													target: "_blank",
													rel: "noreferrer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-3 w-3 mr-1" }), "Enviar"]
												})
											})]
										})
									]
								}, t.id);
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: () => markContacted(selected.id),
							variant: "hero",
							className: "w-full gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), " Marcar como contatado"]
						})
					]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
	] });
};
var SplitComponent = LeadsB2BPanel;
//#endregion
export { SplitComponent as component };
