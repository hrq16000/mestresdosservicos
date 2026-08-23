import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useNavigate$1, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Ft as LoaderCircle, Y as RefreshCw, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-D9SeQV2-.mjs";
import { a as XAxis, c as Bar, d as ResponsiveContainer, f as Tooltip, i as YAxis, l as Pie, n as BarChart, o as Line, p as Legend, r as LineChart, s as CartesianGrid, t as PieChart, u as Cell } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/metricas-byuD-fU5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var COLORS = [
	"hsl(var(--primary))",
	"hsl(var(--secondary))",
	"#10b981",
	"#f59e0b",
	"#ef4444",
	"#6366f1"
];
var startOf = (days) => {
	const d = /* @__PURE__ */ new Date();
	d.setDate(d.getDate() - days + 1);
	d.setHours(0, 0, 0, 0);
	return d;
};
var dayKey = (iso) => {
	const d = new Date(iso);
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
var labelDay = (key) => {
	const [, m, d] = key.split("-");
	return `${d}/${m}`;
};
var buildSeries = (rows, days) => {
	const counts = /* @__PURE__ */ new Map();
	const start = startOf(days);
	for (let i = 0; i < days; i++) {
		const d = new Date(start);
		d.setDate(start.getDate() + i);
		const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
		counts.set(k, 0);
	}
	rows.forEach((r) => {
		const k = dayKey(r.created_at);
		if (counts.has(k)) counts.set(k, (counts.get(k) || 0) + 1);
	});
	return Array.from(counts.entries()).map(([k, v]) => ({
		day: labelDay(k),
		value: v
	}));
};
var groupBy = (rows, key) => {
	const m = /* @__PURE__ */ new Map();
	rows.forEach((r) => {
		const k = String((r[key] ?? "—") || "—").trim() || "—";
		m.set(k, (m.get(k) || 0) + 1);
	});
	return Array.from(m.entries()).map(([name, value]) => ({
		name,
		value
	})).sort((a, b) => b.value - a.value);
};
var MetricasPanel = () => {
	const navigate = useNavigate$1();
	const [session, setSession] = (0, import_react.useState)(null);
	const [isAdmin, setIsAdmin] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [range, setRange] = (0, import_react.useState)("30");
	const [quiz, setQuiz] = (0, import_react.useState)([]);
	const [partners, setPartners] = (0, import_react.useState)([]);
	const [terms, setTerms] = (0, import_react.useState)([]);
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
		const since = startOf(parseInt(range, 10)).toISOString();
		const [q, p, t] = await Promise.all([
			supabase.from("quiz_submissions").select("created_at,servico,cidade,status,urgencia").gte("created_at", since).limit(5e3),
			supabase.from("partner_registrations").select("created_at,especialidade,cidade,uf,status,confirmed_location").gte("created_at", since).limit(5e3),
			supabase.from("terms_acceptance").select("accepted_at,servico").gte("accepted_at", since).limit(5e3)
		]);
		setQuiz(q.data || []);
		setPartners(p.data || []);
		setTerms((t.data || []).map((x) => ({
			...x,
			created_at: x.accepted_at
		})));
		setLoading(false);
	};
	(0, import_react.useEffect)(() => {
		if (isAdmin) load();
	}, [isAdmin, range]);
	const days = parseInt(range, 10);
	const seriesQuiz = (0, import_react.useMemo)(() => buildSeries(quiz, days), [quiz, days]);
	const seriesPartners = (0, import_react.useMemo)(() => buildSeries(partners, days), [partners, days]);
	const seriesTerms = (0, import_react.useMemo)(() => buildSeries(terms, days), [terms, days]);
	const combinedSeries = (0, import_react.useMemo)(() => seriesQuiz.map((q, i) => ({
		day: q.day,
		Solicitações: q.value,
		Parceiros: seriesPartners[i]?.value ?? 0,
		Aceites: seriesTerms[i]?.value ?? 0
	})), [
		seriesQuiz,
		seriesPartners,
		seriesTerms
	]);
	const topServicos = (0, import_react.useMemo)(() => groupBy(quiz, "servico").slice(0, 6), [quiz]);
	const topCidades = (0, import_react.useMemo)(() => groupBy(quiz, "cidade").slice(0, 6), [quiz]);
	const statusQuiz = (0, import_react.useMemo)(() => groupBy(quiz, "status"), [quiz]);
	const statusPartners = (0, import_react.useMemo)(() => groupBy(partners, "status"), [partners]);
	const topEspecialidades = (0, import_react.useMemo)(() => groupBy(partners, "especialidade").slice(0, 6), [partners]);
	const totals = {
		quiz: quiz.length,
		partners: partners.length,
		terms: terms.length,
		conversao: terms.length > 0 && quiz.length > 0 ? `${Math.round(quiz.length / terms.length * 100)}%` : "—"
	};
	if (!session) return null;
	if (isAdmin === false) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main-content",
		className: "container py-12 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted-foreground",
			children: "Acesso restrito a administradores."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			variant: "outline",
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
				to: "/admin",
				children: "Voltar"
			})
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main-content",
		className: "min-h-screen bg-background",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Métricas | Admin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "noindex,nofollow"
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "container py-8 max-w-7xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3 mb-6 flex-wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							size: "sm",
							className: "gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
								to: "/admin",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Voltar"]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl font-bold text-foreground",
							children: "Métricas"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: range,
							onValueChange: (v) => setRange(v),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "w-[150px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "7",
									children: "Últimos 7 dias"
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
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							className: "gap-2",
							onClick: load,
							disabled: loading,
							children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" }), "Atualizar"]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 md:grid-cols-4 gap-3 mb-6",
					children: [
						{
							label: "Solicitações do quiz",
							value: totals.quiz
						},
						{
							label: "Cadastros de parceiros",
							value: totals.partners
						},
						{
							label: "Aceites de termos",
							value: totals.terms
						},
						{
							label: "Quiz / Aceites",
							value: totals.conversao
						}
					].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: s.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-3xl font-bold text-foreground tabular-nums mt-1",
							children: s.value
						})]
					}, s.label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-border bg-card p-4 mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-semibold text-foreground mb-3",
						children: "Evolução diária"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-[280px]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
								data: combinedSeries,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										strokeDasharray: "3 3",
										opacity: .3
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "day",
										tick: { fontSize: 11 }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										allowDecimals: false,
										tick: { fontSize: 11 }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { wrapperStyle: { fontSize: 12 } }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
										type: "monotone",
										dataKey: "Solicitações",
										stroke: "hsl(var(--primary))",
										strokeWidth: 2,
										dot: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
										type: "monotone",
										dataKey: "Parceiros",
										stroke: "#10b981",
										strokeWidth: 2,
										dot: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
										type: "monotone",
										dataKey: "Aceites",
										stroke: "#f59e0b",
										strokeWidth: 2,
										dot: false
									})
								]
							})
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border bg-card p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-semibold text-foreground mb-3",
								children: "Top serviços (quiz)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-[260px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
										data: topServicos,
										layout: "vertical",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
												strokeDasharray: "3 3",
												opacity: .3
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
												type: "number",
												allowDecimals: false,
												tick: { fontSize: 11 }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
												type: "category",
												dataKey: "name",
												width: 120,
												tick: { fontSize: 11 }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
												dataKey: "value",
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
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border bg-card p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-semibold text-foreground mb-3",
								children: "Top cidades (quiz)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-[260px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
										data: topCidades,
										layout: "vertical",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
												strokeDasharray: "3 3",
												opacity: .3
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
												type: "number",
												allowDecimals: false,
												tick: { fontSize: 11 }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
												type: "category",
												dataKey: "name",
												width: 120,
												tick: { fontSize: 11 }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
												dataKey: "value",
												fill: "#10b981",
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
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border bg-card p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-semibold text-foreground mb-3",
								children: "Status das solicitações"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-[260px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
											data: statusQuiz,
											dataKey: "value",
											nameKey: "name",
											outerRadius: 90,
											label: true,
											children: statusQuiz.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: COLORS[i % COLORS.length] }, i))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { wrapperStyle: { fontSize: 12 } })
									] })
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border bg-card p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-semibold text-foreground mb-3",
								children: "Status dos parceiros"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-[260px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
											data: statusPartners,
											dataKey: "value",
											nameKey: "name",
											outerRadius: 90,
											label: true,
											children: statusPartners.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: COLORS[i % COLORS.length] }, i))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { wrapperStyle: { fontSize: 12 } })
									] })
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border bg-card p-4 lg:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-semibold text-foreground mb-3",
								children: "Top especialidades de parceiros"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-[260px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
										data: topEspecialidades,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
												strokeDasharray: "3 3",
												opacity: .3
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
												dataKey: "name",
												tick: { fontSize: 11 }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
												allowDecimals: false,
												tick: { fontSize: 11 }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
												dataKey: "value",
												fill: "hsl(var(--secondary))",
												radius: [
													4,
													4,
													0,
													0
												]
											})
										]
									})
								})
							})]
						})
					]
				})
			]
		})]
	});
};
var SplitComponent = MetricasPanel;
//#endregion
export { SplitComponent as component };
