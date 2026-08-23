import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useNavigate$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { F as ShieldAlert, Ft as LoaderCircle, Gt as Info, Kn as ChevronRight, Kt as Inbox, L as Settings, Nn as Copy, O as Star, On as Download, S as Trash2, V as Search, W as Save, Xn as ChartColumn, Y as RefreshCw, Yn as Check, _n as FileDown, br as ArrowDownWideNarrow, ct as Pencil, gr as ArrowUpWideNarrow, jt as LogOut, mn as FileText, n as X, qn as ChevronLeft, rt as Plus, ur as Bell, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-s-1huv4W.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-D9SeQV2-.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-C1lk71_d.mjs";
import { t as constructionCategories } from "./constructionCategories-CrkoQ4l8.mjs";
import { t as electronicsCategories } from "./electronicsCategories-TiZIcRtx.mjs";
import { t as constructionBairros } from "./constructionBairros-CzgSFf2y.mjs";
import { t as CAPITAIS_POR_REGIAO } from "./capitaisBrasil-Nrr5mipR.mjs";
import { t as SocialProofControl } from "./SocialProofNotifications-BK0YX5t6.mjs";
import { t as INFORMATICA_PACKAGES } from "./informaticaPackages-CvPbvFuU.mjs";
import { n as getFrontendErrors, t as clearFrontendErrors } from "./errorMonitor-DI1mZmHl.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-DReQYbEM.mjs";
import { a as XAxis, c as Bar, d as ResponsiveContainer, f as Tooltip, i as YAxis, n as BarChart, s as CartesianGrid } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-D1SbUP2r.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var allCategories = [...electronicsCategories.map((c) => ({
	slug: c.slug,
	label: `[Eletrônicos] ${c.serviceName}`
})), ...constructionCategories.map((c) => ({
	slug: c.slug,
	label: `[Construção] ${c.serviceName}`
}))];
var ReviewsAdmin = () => {
	const [reviews, setReviews] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [filterCat, setFilterCat] = (0, import_react.useState)("all");
	const [filterBairro, setFilterBairro] = (0, import_react.useState)("all");
	const [filterCidade, setFilterCidade] = (0, import_react.useState)("all");
	const [searchText, setSearchText] = (0, import_react.useState)("");
	const [tab, setTab] = (0, import_react.useState)("all");
	const [form, setForm] = (0, import_react.useState)({
		author_name: "",
		rating: 5,
		review_text: "",
		categoria_slug: "",
		bairro_slug: "none"
	});
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const [editDraft, setEditDraft] = (0, import_react.useState)({
		review_text: "",
		rating: 5,
		author_name: ""
	});
	const cidades = Array.from(new Set(constructionBairros.map((b) => b.cidade))).sort();
	const load = async () => {
		setLoading(true);
		let q = supabase.from("construction_reviews").select("*").order("created_at", { ascending: false }).limit(200);
		if (filterCat !== "all") q = q.eq("categoria_slug", filterCat);
		if (filterBairro !== "all") q = q.eq("bairro_slug", filterBairro);
		if (filterCidade !== "all") q = q.eq("cidade", filterCidade);
		if (searchText.trim()) q = q.ilike("review_text", `%${searchText.trim()}%`);
		if (tab === "pending") q = q.eq("is_approved", false).eq("is_blocked", false);
		if (tab === "reported") q = q.gt("report_count", 0);
		if (tab === "blocked") q = q.eq("is_blocked", true);
		const { data, error } = await q;
		setLoading(false);
		if (error) return toast.error("Erro ao carregar avaliações");
		setReviews(data ?? []);
	};
	(0, import_react.useEffect)(() => {
		load();
	}, [
		filterCat,
		filterBairro,
		filterCidade,
		tab
	]);
	const handleSave = async () => {
		if (!form.author_name || !form.review_text || !form.categoria_slug) return toast.error("Preencha nome, categoria e texto.");
		setSaving(true);
		const bairro = form.bairro_slug === "none" ? null : constructionBairros.find((b) => b.slug === form.bairro_slug);
		const { error } = await supabase.from("construction_reviews").insert({
			author_name: form.author_name,
			rating: form.rating,
			review_text: form.review_text,
			categoria_slug: form.categoria_slug,
			bairro_slug: bairro?.slug ?? null,
			cidade: bairro?.cidade ?? null,
			is_published: true,
			is_approved: true
		});
		setSaving(false);
		if (error) return toast.error(`Erro ao salvar: ${error.message}`);
		toast.success("Avaliação cadastrada!");
		setForm({
			author_name: "",
			rating: 5,
			review_text: "",
			categoria_slug: "",
			bairro_slug: "none"
		});
		load();
	};
	const togglePublish = async (r) => {
		const { error } = await supabase.from("construction_reviews").update({ is_published: !r.is_published }).eq("id", r.id);
		if (error) return toast.error(error.message);
		load();
	};
	const approve = async (r) => {
		const { error } = await supabase.from("construction_reviews").update({
			is_approved: !r.is_approved,
			is_blocked: false
		}).eq("id", r.id);
		if (error) return toast.error(error.message);
		toast.success(r.is_approved ? "Aprovação removida" : "Avaliação aprovada");
		load();
	};
	const block = async (r) => {
		const { error } = await supabase.from("construction_reviews").update({
			is_blocked: !r.is_blocked,
			is_approved: false
		}).eq("id", r.id);
		if (error) return toast.error(error.message);
		toast.success(r.is_blocked ? "Avaliação desbloqueada" : "Avaliação bloqueada");
		load();
	};
	const remove = async (id) => {
		if (!confirm("Excluir esta avaliação?")) return;
		const { error } = await supabase.from("construction_reviews").delete().eq("id", id);
		if (error) return toast.error(error.message);
		toast.success("Avaliação removida");
		load();
	};
	const startEdit = (r) => {
		setEditingId(r.id);
		setEditDraft({
			review_text: r.review_text,
			rating: r.rating,
			author_name: r.author_name
		});
	};
	const cancelEdit = () => {
		setEditingId(null);
	};
	const saveEdit = async (id) => {
		if (!editDraft.review_text.trim() || !editDraft.author_name.trim()) return toast.error("Nome e texto são obrigatórios");
		if (editDraft.rating < 1 || editDraft.rating > 5) return toast.error("Rating deve estar entre 1 e 5");
		const { error } = await supabase.from("construction_reviews").update({
			review_text: editDraft.review_text.trim(),
			rating: editDraft.rating,
			author_name: editDraft.author_name.trim()
		}).eq("id", id);
		if (error) return toast.error(error.message);
		toast.success("Avaliação atualizada");
		setEditingId(null);
		load();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-muted/30 border border-border/60 rounded-xl p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "font-semibold text-foreground mb-4 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Nova avaliação"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								placeholder: "Nome do cliente",
								value: form.author_name,
								onChange: (e) => setForm({
									...form,
									author_name: e.target.value
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: String(form.rating),
								onValueChange: (v) => setForm({
									...form,
									rating: Number(v)
								}),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: [
									5,
									4,
									3,
									2,
									1
								].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
									value: String(n),
									children: [
										n,
										" estrela",
										n > 1 ? "s" : ""
									]
								}, n)) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: form.categoria_slug,
								onValueChange: (v) => setForm({
									...form,
									categoria_slug: v
								}),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Categoria" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
									className: "max-h-64",
									children: allCategories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: c.slug,
										children: c.label
									}, c.slug))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: form.bairro_slug,
								onValueChange: (v) => setForm({
									...form,
									bairro_slug: v
								}),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Bairro (opcional)" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
									className: "max-h-64",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "none",
										children: "— Sem bairro (geral) —"
									}), constructionBairros.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
										value: b.slug,
										children: [
											b.bairro,
											" — ",
											b.cidade
										]
									}, b.slug))]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								className: "md:col-span-2",
								rows: 3,
								placeholder: "Texto da avaliação",
								value: form.review_text,
								onChange: (e) => setForm({
									...form,
									review_text: e.target.value
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: handleSave,
						disabled: saving,
						className: "mt-4 gap-2",
						children: [saving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), "Salvar avaliação"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3 flex-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-1 flex-wrap",
					children: [
						"all",
						"pending",
						"reported",
						"blocked"
					].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: tab === t ? "default" : "outline",
						onClick: () => setTab(t),
						children: t === "all" ? "Todas" : t === "pending" ? "Pendentes" : t === "reported" ? "Denunciadas" : "Bloqueadas"
					}, t))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					size: "sm",
					onClick: load,
					disabled: loading,
					className: "gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-4 w-4 ${loading ? "animate-spin" : ""}` }), " Atualizar"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-4 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: filterCat,
						onValueChange: setFilterCat,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Categoria" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
							className: "max-h-64",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "Todas as categorias"
							}), allCategories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: c.slug,
								children: c.label
							}, c.slug))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: filterCidade,
						onValueChange: setFilterCidade,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Cidade" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
							className: "max-h-64",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "Todas as cidades"
							}), cidades.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: c,
								children: c
							}, c))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: filterBairro,
						onValueChange: setFilterBairro,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Bairro" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
							className: "max-h-64",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "Todos os bairros"
							}), constructionBairros.filter((b) => filterCidade === "all" || b.cidade === filterCidade).map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
								value: b.slug,
								children: [
									b.bairro,
									" — ",
									b.cidade
								]
							}, b.slug))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								className: "pl-8",
								placeholder: "Buscar no texto...",
								value: searchText,
								onChange: (e) => setSearchText(e.target.value),
								onKeyDown: (e) => e.key === "Enter" && load()
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "outline",
							onClick: load,
							children: "Buscar"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [reviews.length === 0 && !loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground text-center py-6",
					children: "Nenhuma avaliação cadastrada ainda."
				}), reviews.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-card border border-border/60 rounded-xl p-4 flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1 min-w-0",
						children: editingId === r.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: editDraft.author_name,
										onChange: (e) => setEditDraft({
											...editDraft,
											author_name: e.target.value
										}),
										placeholder: "Nome"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: String(editDraft.rating),
										onValueChange: (v) => setEditDraft({
											...editDraft,
											rating: Number(v)
										}),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
											className: "w-32",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: [
											5,
											4,
											3,
											2,
											1
										].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
											value: String(n),
											children: [n, " ★"]
										}, n)) })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									rows: 3,
									value: editDraft.review_text,
									onChange: (e) => setEditDraft({
										...editDraft,
										review_text: e.target.value
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										onClick: () => saveEdit(r.id),
										className: "gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-3 w-3" }), " Salvar"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										variant: "outline",
										onClick: cancelEdit,
										className: "gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3 w-3" }), " Cancelar"]
									})]
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mb-1 flex-wrap",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex",
										children: Array.from({ length: r.rating }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3.5 w-3.5 fill-secondary text-secondary" }, i))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-semibold",
										children: r.author_name
									}),
									!r.is_published && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] uppercase bg-muted px-2 py-0.5 rounded",
										children: "oculto"
									}),
									!r.is_approved && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] uppercase bg-amber-500/15 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded",
										children: "pendente"
									}),
									r.is_blocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] uppercase bg-destructive/15 text-destructive px-2 py-0.5 rounded",
										children: "bloqueada"
									}),
									r.report_count > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] uppercase bg-orange-500/15 text-orange-700 dark:text-orange-300 px-2 py-0.5 rounded",
										children: [
											r.report_count,
											" denúncia",
											r.report_count > 1 ? "s" : ""
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-foreground mb-1",
								children: [
									"\"",
									r.review_text,
									"\""
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									r.categoria_slug,
									r.bairro_slug ? ` • ${r.bairro_slug}` : "",
									r.cidade ? ` • ${r.cidade}` : "",
									" • ",
									new Date(r.created_at).toLocaleDateString("pt-BR")
								]
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-1",
						children: [
							editingId !== r.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => startEdit(r),
								className: "gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-3 w-3" }), " Editar"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: r.is_approved ? "outline" : "default",
								onClick: () => approve(r),
								children: r.is_approved ? "Despublicar" : "Aprovar"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => block(r),
								className: r.is_blocked ? "" : "text-destructive",
								children: r.is_blocked ? "Desbloquear" : "Bloquear"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => togglePublish(r),
								children: r.is_published ? "Ocultar" : "Publicar"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								onClick: () => remove(r.id),
								className: "text-destructive",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
							})
						]
					})]
				}, r.id))]
			})
		]
	});
};
var WINDOWS = [
	7,
	30,
	90
];
var TermsStats = () => {
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [rows, setRows] = (0, import_react.useState)([]);
	const [windowDays, setWindowDays] = (0, import_react.useState)(30);
	(0, import_react.useEffect)(() => {
		(async () => {
			setLoading(true);
			const since = (/* @__PURE__ */ new Date(Date.now() - 7776e6)).toISOString();
			const { data } = await supabase.from("terms_acceptance").select("accepted_at, servico").gte("accepted_at", since).order("accepted_at", { ascending: true }).limit(5e3);
			setRows(data || []);
			setLoading(false);
		})();
	}, []);
	const cutoff = Date.now() - windowDays * 864e5;
	const filtered = rows.filter((r) => new Date(r.accepted_at).getTime() >= cutoff);
	const svcMap = /* @__PURE__ */ new Map();
	for (const r of filtered) {
		const k = (r.servico || "Não informado").trim() || "Não informado";
		svcMap.set(k, (svcMap.get(k) || 0) + 1);
	}
	const byService = [...svcMap.entries()].map(([servico, total]) => ({
		servico,
		total
	})).sort((a, b) => b.total - a.total).slice(0, 10);
	const dayMap = /* @__PURE__ */ new Map();
	for (let i = windowDays - 1; i >= 0; i--) {
		const key = (/* @__PURE__ */ new Date(Date.now() - i * 864e5)).toISOString().slice(0, 10);
		dayMap.set(key, 0);
	}
	for (const r of filtered) {
		const key = r.accepted_at.slice(0, 10);
		if (dayMap.has(key)) dayMap.set(key, (dayMap.get(key) || 0) + 1);
	}
	const daily = [...dayMap.entries()].map(([dia, total]) => ({
		dia: dia.slice(5),
		total
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-card border border-border rounded-xl p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between flex-wrap gap-3 mb-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold text-foreground",
					children: "Resumo de Aceites"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-1",
				children: WINDOWS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setWindowDays(d),
					className: `px-3 py-1 text-xs rounded-full border transition-colors ${windowDays === d ? "bg-primary text-primary-foreground border-primary" : "bg-muted/40 text-foreground border-border hover:bg-muted"}`,
					children: [d, " dias"]
				}, d))
			})]
		}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex items-center justify-center py-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin text-primary" })
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 md:grid-cols-4 gap-3 mb-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Total no período"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-2xl font-bold tabular-nums",
						children: filtered.length
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Média/dia"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-2xl font-bold tabular-nums",
						children: (filtered.length / windowDays).toFixed(1)
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Serviços distintos"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-2xl font-bold tabular-nums",
						children: byService.length
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Top serviço"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-base font-semibold truncate",
							children: byService[0]?.servico || "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground tabular-nums",
							children: [byService[0]?.total || 0, " aceites"]
						})
					]
				}) })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid md:grid-cols-2 gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
				className: "pb-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					className: "text-sm",
					children: "Aceites por dia"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				className: "h-64",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
					width: "100%",
					height: "100%",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
						data: daily,
						margin: {
							top: 8,
							right: 8,
							left: -16,
							bottom: 0
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
								strokeDasharray: "3 3",
								stroke: "hsl(var(--border))"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
								dataKey: "dia",
								tick: { fontSize: 10 },
								interval: "preserveStartEnd"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
								tick: { fontSize: 10 },
								allowDecimals: false
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
								background: "hsl(var(--popover))",
								border: "1px solid hsl(var(--border))",
								borderRadius: 8,
								fontSize: 12
							} }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
								dataKey: "total",
								fill: "hsl(var(--primary))",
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
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
				className: "pb-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					className: "text-sm",
					children: "Top 10 serviços"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				className: "h-64",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
					width: "100%",
					height: "100%",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
						data: byService,
						layout: "vertical",
						margin: {
							top: 8,
							right: 8,
							left: 8,
							bottom: 0
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
								strokeDasharray: "3 3",
								stroke: "hsl(var(--border))"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
								type: "number",
								tick: { fontSize: 10 },
								allowDecimals: false
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
								dataKey: "servico",
								type: "category",
								tick: { fontSize: 10 },
								width: 110
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
								background: "hsl(var(--popover))",
								border: "1px solid hsl(var(--border))",
								borderRadius: 8,
								fontSize: 12
							} }),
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
			})] })]
		})] })]
	});
};
/**
* Painel admin para inspecionar erros de frontend capturados
* pelo errorMonitor (render boundary, window.onerror, promise rejections
* e detector de tela branca).
*/
function FrontendErrorsPanel() {
	const [records, setRecords] = (0, import_react.useState)([]);
	const [releaseFilter, setReleaseFilter] = (0, import_react.useState)("all");
	const [typeFilter, setTypeFilter] = (0, import_react.useState)("all");
	const [search, setSearch] = (0, import_react.useState)("");
	const [selected, setSelected] = (0, import_react.useState)(null);
	const refresh = () => setRecords(getFrontendErrors().slice().reverse());
	(0, import_react.useEffect)(() => {
		refresh();
		const id = window.setInterval(refresh, 5e3);
		return () => window.clearInterval(id);
	}, []);
	const handleClear = () => {
		clearFrontendErrors();
		refresh();
	};
	const releases = Array.from(new Set(records.map((r) => r.release || "dev"))).sort();
	const types = Array.from(new Set(records.map((r) => r.type))).sort();
	const q = search.trim().toLowerCase();
	const filtered = records.filter((r) => {
		if (releaseFilter !== "all" && (r.release || "dev") !== releaseFilter) return false;
		if (typeFilter !== "all" && r.type !== typeFilter) return false;
		if (!q) return true;
		return [
			r.route,
			r.url,
			r.message,
			r.userEmail,
			r.userId,
			r.device?.platform,
			r.device?.viewport,
			r.device?.connection,
			r.userAgent
		].filter(Boolean).join(" ").toLowerCase().includes(q);
	});
	const buildCsv = () => {
		const head = [
			"timestamp",
			"type",
			"release",
			"route",
			"userEmail",
			"userId",
			"viewport",
			"connection",
			"platform",
			"lang",
			"timezone",
			"message"
		];
		const esc = (v) => {
			return `"${String(v ?? "").replace(/"/g, "\"\"")}"`;
		};
		const rows = filtered.map((r) => [
			r.timestamp,
			r.type,
			r.release || "dev",
			r.route || r.url,
			r.userEmail || "",
			r.userId || "",
			r.device?.viewport || "",
			r.device?.connection || "",
			r.device?.platform || "",
			r.prefs?.lang || "",
			r.prefs?.timezone || "",
			r.message
		].map(esc).join(","));
		return [head.map(esc).join(","), ...rows].join("\n");
	};
	const downloadFile = (name, blob) => {
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = name;
		document.body.appendChild(a);
		a.click();
		a.remove();
		URL.revokeObjectURL(url);
	};
	const exportCsv = () => {
		const blob = new Blob([buildCsv()], { type: "text/csv;charset=utf-8" });
		downloadFile(`mds-frontend-errors-${Date.now()}.csv`, blob);
	};
	const exportPdf = async () => {
		const [{ default: JsPDF }, { default: autoTable }] = await Promise.all([import("../_libs/jspdf.mjs").then((n) => n.t), import("../_libs/jspdf-autotable.mjs").then((n) => n.t)]);
		const doc = new JsPDF({
			orientation: "landscape",
			unit: "pt",
			format: "a4"
		});
		doc.setFontSize(14);
		doc.text("Mestre dos Serviços — Erros de Frontend", 40, 36);
		doc.setFontSize(9);
		doc.text(`Gerado em ${(/* @__PURE__ */ new Date()).toLocaleString("pt-BR")} • release: ${releaseFilter === "all" ? "todas" : releaseFilter} • tipo: ${typeFilter} • busca: ${q || "—"} • registros: ${filtered.length}`, 40, 52);
		autoTable(doc, {
			startY: 70,
			head: [[
				"Quando",
				"Tipo",
				"Rel",
				"Rota",
				"Usuário",
				"Device",
				"Mensagem"
			]],
			body: filtered.map((r) => [
				new Date(r.timestamp).toLocaleString("pt-BR"),
				r.type,
				r.release || "dev",
				(r.route || r.url || "").slice(0, 60),
				r.userEmail || r.userId || "—",
				[r.device?.viewport, r.device?.connection].filter(Boolean).join(" • "),
				r.message.slice(0, 90)
			]),
			styles: {
				fontSize: 8,
				cellPadding: 4
			},
			headStyles: { fillColor: [
				220,
				38,
				38
			] }
		});
		doc.save(`mds-frontend-errors-${Date.now()}.pdf`);
	};
	const today = /* @__PURE__ */ new Date();
	today.setHours(0, 0, 0, 0);
	const days = [];
	for (let i = 29; i >= 0; i--) {
		const d = new Date(today);
		d.setDate(d.getDate() - i);
		const key = d.toISOString().slice(0, 10);
		days.push({
			day: key.slice(5),
			count: 0
		});
	}
	const dayIndex = new Map(days.map((d, i) => [d.day, i]));
	filtered.forEach((r) => {
		const k = r.timestamp.slice(5, 10);
		const idx = dayIndex.get(k);
		if (idx !== void 0) days[idx].count += 1;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-card border border-border rounded-xl p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between mb-4 flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5 text-destructive" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-lg font-semibold text-foreground",
						children: [
							"Erros de Frontend (",
							filtered.length,
							"/",
							records.length,
							")"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: releaseFilter,
							onChange: (e) => setReleaseFilter(e.target.value),
							className: "text-sm px-2 py-1.5 rounded-md border border-border bg-background",
							"aria-label": "Filtrar por release",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "Todas as releases"
							}), releases.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: r,
								children: ["rel ", r]
							}, r))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: typeFilter,
							onChange: (e) => setTypeFilter(e.target.value),
							className: "text-sm px-2 py-1.5 rounded-md border border-border bg-background",
							"aria-label": "Filtrar por tipo",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "Todos os tipos"
							}), types.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: t,
								children: t
							}, t))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: exportCsv,
							className: "inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-md border border-border hover:bg-muted",
							title: "Exportar CSV",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "h-4 w-4" }), " CSV"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: exportPdf,
							className: "inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-md border border-border hover:bg-muted",
							title: "Exportar PDF",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " PDF"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: refresh,
							className: "inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-md border border-border hover:bg-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" }), " Atualizar"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleClear,
							className: "inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-md border border-border hover:bg-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" }), " Limpar"]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: search,
					onChange: (e) => setSearch(e.target.value),
					placeholder: "Buscar por rota, usuário, device, mensagem...",
					className: "w-full pl-9 pr-3 py-2 text-sm rounded-md border border-border bg-background"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-6 h-44 bg-background/60 border border-border rounded-md p-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
					width: "100%",
					height: "100%",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
						data: days,
						margin: {
							top: 8,
							right: 8,
							left: 0,
							bottom: 0
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
								strokeDasharray: "3 3",
								opacity: .15
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
								dataKey: "day",
								tick: { fontSize: 10 },
								interval: 3
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
								allowDecimals: false,
								tick: { fontSize: 10 },
								width: 28
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
								cursor: { fill: "hsl(var(--muted))" },
								contentStyle: {
									background: "hsl(var(--background))",
									border: "1px solid hsl(var(--border))",
									fontSize: 12
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
								dataKey: "count",
								fill: "hsl(var(--destructive))",
								radius: [
									3,
									3,
									0,
									0
								]
							})
						]
					})
				})
			}),
			filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Nenhum erro no filtro atual. ✅"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-3",
				children: filtered.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "border border-border rounded-md p-3 text-sm bg-background cursor-pointer hover:border-primary/50 transition-colors",
					onClick: () => setSelected(r),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2 items-center justify-between mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-xs px-2 py-0.5 rounded bg-destructive/10 text-destructive",
										children: r.type
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-[10px] px-2 py-0.5 rounded bg-muted text-muted-foreground",
										children: ["rel ", r.release || "dev"]
									}),
									r.userEmail || r.userId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-[10px] px-2 py-0.5 rounded bg-primary/10 text-primary",
										children: r.userEmail || r.userId
									}) : null
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: new Date(r.timestamp).toLocaleString("pt-BR")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium text-foreground break-words",
							children: r.message
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground break-all mt-1",
							children: r.route || r.url
						}),
						(r.device || r.prefs) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-muted-foreground mt-1",
							children: [
								r.device?.viewport ? `📐 ${r.device.viewport}` : "",
								" ",
								r.device?.connection ? `📶 ${r.device.connection}` : "",
								" ",
								r.prefs?.lang ? `🌐 ${r.prefs.lang}` : "",
								" ",
								r.prefs?.timezone ? `🕒 ${r.prefs.timezone}` : "",
								" ",
								r.prefs?.colorScheme ? `🎨 ${r.prefs.colorScheme}` : ""
							]
						}),
						r.stack && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "mt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
								className: "text-xs cursor-pointer text-primary",
								children: "stack"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
								className: "text-[11px] mt-1 whitespace-pre-wrap break-all bg-muted/40 p-2 rounded",
								children: r.stack
							})]
						})
					]
				}, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-xs text-muted-foreground",
				children: [
					"Registros locais (este navegador) das últimas 25 ocorrências, com usuário, rota, device e preferências. Erros críticos disparam alerta por WhatsApp e e-mail via ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "notify-admin" }),
					" (escalonamento: 3 ocorrências do mesmo tipo em 5 min, com cooldown de 30 min)."
				]
			}),
			selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/60 flex justify-end",
				onClick: () => setSelected(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "bg-card border-l border-border w-full max-w-xl h-full overflow-y-auto p-6",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-semibold text-foreground",
								children: "Detalhe do erro"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSelected(null),
								className: "p-1 rounded hover:bg-muted",
								"aria-label": "Fechar",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "text-xs space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "font-medium text-muted-foreground",
									children: "Tipo"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: selected.type })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "font-medium text-muted-foreground",
									children: "Quando"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: new Date(selected.timestamp).toLocaleString("pt-BR") })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "font-medium text-muted-foreground",
									children: "Release"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: selected.release || "dev" })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "font-medium text-muted-foreground",
									children: "Rota"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "break-all",
									children: selected.route || selected.url
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "font-medium text-muted-foreground",
									children: "Usuário"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: selected.userEmail || selected.userId || "anônimo" })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "font-medium text-muted-foreground",
									children: "Mensagem"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "break-words font-medium text-foreground",
									children: selected.message
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "font-medium text-muted-foreground",
									children: "Device"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: JSON.stringify(selected.device) })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "font-medium text-muted-foreground",
									children: "Preferências"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: JSON.stringify(selected.prefs) })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "font-medium text-muted-foreground",
									children: "User-Agent"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "break-all",
									children: selected.userAgent
								})] })
							]
						}),
						selected.stack && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-xs font-semibold text-muted-foreground mt-4 mb-1",
							children: "Stack"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "text-[10px] whitespace-pre-wrap break-all bg-muted/40 p-3 rounded",
							children: selected.stack
						})] }),
						selected.componentStack && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-xs font-semibold text-muted-foreground mt-3 mb-1",
							children: "Component stack"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "text-[10px] whitespace-pre-wrap break-all bg-muted/40 p-3 rounded",
							children: selected.componentStack
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-xs font-semibold text-muted-foreground mt-4 mb-1",
							children: "Payload completo"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "text-[10px] whitespace-pre-wrap break-all bg-muted/40 p-3 rounded",
							children: JSON.stringify(selected, null, 2)
						})
					]
				})
			})
		]
	});
}
var NL = "\n";
function buildProjectSpecMarkdown() {
	const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	const lines = [];
	lines.push(`# Mestre dos Serviços — Especificação operacional`);
	lines.push(`_Atualizado em ${today}_`);
	lines.push("");
	lines.push(`Este documento descreve as regras de qualificação de leads, valores, mensagens, termos e detecção de localização.`);
	lines.push(`Use como referência para projetos que devam seguir o mesmo filtro anti-curiosos.`);
	lines.push("");
	lines.push(`## 1. Contato e cobertura`);
	lines.push(`- **WhatsApp principal:** WhatsApp`);
	lines.push(`- **Site:** https://www.mestredosservicos.com.br`);
	lines.push(`- **Atendimento próprio:** Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo`);
	lines.push(`- **Cobertura via parceiros:** todas as 27 capitais (valores podem variar)`);
	lines.push("");
	lines.push(`## 2. Quiz de qualificação (WhatsApp)`);
	lines.push(`Etapas obrigatórias antes de liberar o WhatsApp:`);
	lines.push(`1. **Serviço** (Elétrica, Hidráulica, Marido de Aluguel, Montagem, Pintura, TI/Informática, Assistência Técnica, Reparo MacBook/iPhone/GPU, CFTV, Outro)`);
	lines.push(`2. **Descrição do problema** (mínimo 10 caracteres)`);
	lines.push(`3. **Urgência** (Hoje / 24h / Esta semana / Sem pressa)`);
	lines.push(`4. **Tipo de imóvel** (Casa, Apartamento, Comércio, Condomínio, Outro)`);
	lines.push(`5. **Cidade + bairro** (auto-preenchidos por IP/GPS, com confirmação visível)`);
	lines.push(`6. **Nome + telefone** com máscara BR — validação ≥ 8 dígitos`);
	lines.push(`7. **Aceite de termos** obrigatório (registrado em \`terms_acceptance\` no banco)`);
	lines.push(`8. **Fotos opcionais** (até 5, JPG/PNG, ≤ 5MB cada, salvas em bucket \`quiz-photos\`)`);
	lines.push("");
	lines.push(`Regra anti-curioso: o botão "Enviar pelo WhatsApp" só ativa após **todas** as etapas obrigatórias.`);
	lines.push("");
	lines.push(`## 3. Valores por serviço`);
	lines.push(`### 3.1 Padrão (Elétrica, Hidráulica, Pintura, Marido de Aluguel, Montagem)`);
	lines.push(`- A partir de **R$ 99,99 por até 30 minutos**.`);
	lines.push(`- Visita técnica/orçamento combinada por WhatsApp antes do deslocamento.`);
	lines.push("");
	lines.push(`### 3.2 Assistência Técnica (TV, som, eletrodomésticos)`);
	lines.push(`- Visita técnica/diagnóstico **a partir de R$ 99,99**, abatida do total se aprovado.`);
	lines.push(`- Em caso de desistência após orçamento, cobra-se apenas a visita.`);
	lines.push("");
	lines.push(`### 3.3 TI / Informática (3 pacotes)`);
	for (const p of INFORMATICA_PACKAGES) lines.push(`- **${p.label}** — ${p.body}`);
	lines.push("");
	lines.push(`### 3.4 Reparo Eletrônico Avançado (MacBook, iPhone, GPU)`);
	lines.push(`- Diagnóstico em bancada (equipamento levado a um parceiro): **R$ 99,99**, sem compromisso.`);
	lines.push(`- Coleta, entrega e visita técnica presencial até 30 min: **R$ 99,99** cada item.`);
	lines.push(`- Após 24h da coleta o valor mínimo passa a ser **R$ 299,99** (diagnóstico + coleta + tentativa de reparo compatível + entrega inclusos; peças à parte).`);
	lines.push(`- Rede nacional: o equipamento pode ser encaminhado para qualquer parceiro no Brasil.`);
	lines.push("");
	lines.push(`### 3.5 CFTV / Câmeras`);
	lines.push(`- Visita técnica para levantamento **a partir de R$ 99,99**, abatida se o projeto for aprovado.`);
	lines.push("");
	lines.push(`## 4. Botões WhatsApp — condições e parâmetros`);
	lines.push(`- Todo botão WhatsApp passa pelo **interceptador global** (\`GlobalWhatsAppQuizInterceptor\`).`);
	lines.push(`- Antes de abrir wa.me, o quiz é exibido (exceto se o usuário já completou na sessão).`);
	lines.push(`- A mensagem enviada é gerada por \`introForService(servico)\` + \`locationLine(cidade, bairro)\` + descrição.`);
	lines.push(`- Sempre marca a cidade como **(atendimento presencial)** ou **(parceiro local — valores podem variar)**.`);
	lines.push(`- Eventos rastreados: \`whatsapp_click\`, \`quiz_open\`, \`quiz_submit\` (tabela \`web_vitals\` + Supabase).`);
	lines.push(`- Contém o pacote escolhido (avulso, 2h, coleta) explicitamente no resumo do WhatsApp.`);
	lines.push("");
	lines.push(`## 5. Termos e Condições (resumo executivo)`);
	lines.push(`- Aceite **obrigatório** antes de qualquer envio (CDC art. 6º, III).`);
	lines.push(`- Versão atual armazenada em \`terms_acceptance.terms_version\` (default \`1.0\`).`);
	lines.push(`- Conteúdo completo: rota \`/termos-orcamento-pre-aprovado\`.`);
	lines.push(`- Regras-chave:`);
	lines.push(`  - Diagnóstico é cobrado mesmo se o reparo não for aprovado, conforme a tabela acima.`);
	lines.push(`  - Orçamento é **pré-aprovado por WhatsApp** antes de qualquer execução.`);
	lines.push(`  - Garantia mínima de 90 dias para serviços (CDC art. 26).`);
	lines.push(`  - Peças de reposição têm garantia conforme fabricante.`);
	lines.push(`  - Cancelamento sem custo até 2h antes da visita agendada.`);
	lines.push("");
	lines.push(`## 6. Auto-detecção de cidade/bairro`);
	lines.push(`Ordem de tentativa:`);
	lines.push(`1. **localStorage** (\`mds_user_location_v1\`) — última cidade confirmada pelo usuário.`);
	lines.push(`2. **GPS do navegador** (com permissão explícita) — \`navigator.geolocation\`.`);
	lines.push(`3. **IP geolocation** (fallback automático sem permissão) — provedor externo.`);
	lines.push(`4. **Manual** — usuário digita cidade no quiz.`);
	lines.push(``);
	lines.push(`Toda detecção é registrada em \`location_consent_log\` com origem (\`ip\`/\`gps\`/\`manual\`) para LGPD.`);
	lines.push(`O usuário sempre vê um banner discreto: "Detectamos: <cidade>. Confirmar?" com botão de corrigir.`);
	lines.push("");
	lines.push(`## 7. Capitais cobertas via parceiros`);
	for (const r of CAPITAIS_POR_REGIAO) {
		lines.push(`### Região ${r.nome}`);
		lines.push(r.capitais.map((c) => `- ${c.nome} (${c.uf})`).join(NL));
		lines.push("");
	}
	lines.push(`## 8. Tabelas Supabase relevantes`);
	lines.push(`- \`quiz_submissions\` — submissões completas do quiz (com fotos).`);
	lines.push(`- \`terms_acceptance\` — registro de aceite de termos por nome+telefone+versão.`);
	lines.push(`- \`leads\` — leads do formulário simples.`);
	lines.push(`- \`diagnostic_appointments\` — agendamentos de diagnóstico.`);
	lines.push(`- \`location_consent_log\` — auditoria LGPD de detecção de localização.`);
	lines.push(`- \`partner_registrations\` — cadastro de prestadores parceiros.`);
	lines.push("");
	lines.push(`---`);
	lines.push(`Gerado automaticamente pelo painel /admin. Reaplique este filtro em qualquer projeto que receba leads de serviços técnicos para eliminar curiosos.`);
	return lines.join(NL);
}
function downloadProjectSpec() {
	const md = buildProjectSpecMarkdown();
	const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	const stamp = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	a.href = url;
	a.download = `mestre-dos-servicos_spec_${stamp}.md`;
	a.click();
	URL.revokeObjectURL(url);
}
/**
* Spec por capital — regras do quiz com cidade/UF já preenchidas para revisão.
*/
function buildCapitalSpecMarkdown(slug) {
	const cap = CAPITAIS_POR_REGIAO.flatMap((r) => r.capitais.map((c) => ({
		...c,
		regiao: r.nome
	}))).find((c) => c.slug === slug);
	if (!cap) return `# Capital não encontrada: ${slug}`;
	const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	const url = `https://mestredosservicos.com.br/capital/${cap.slug}`;
	const tag = ["curitiba"].includes(cap.slug) ? "atendimento presencial" : "parceiro local — valores podem variar";
	const waMsg = `Olá! Gostaria de orçamento para *<SERVIÇO>* em *${cap.nome}/${cap.uf}* (${tag}).\n*Descrição:* <descrição do problema>\n*Urgência:* <Hoje | 24h | Esta semana | Sem pressa>\n*Local:* ${cap.nome} — <bairro/referência>\n*Nome:* <nome>\n*Telefone:* <DDD + número>\n_Aceito os Termos do orçamento pré-aprovado._`;
	return [
		`# Spec — ${cap.nome}/${cap.uf} (Região ${cap.regiao})`,
		`_Atualizado em ${today}_`,
		"",
		`- **URL pública:** ${url}`,
		`- **Cobertura:** ${tag}`,
		`- **WhatsApp:** WhatsApp`,
		"",
		`## Quiz — pré-preenchimento automático`,
		`- Cidade: \`${cap.nome}\``,
		`- UF: \`${cap.uf}\``,
		`- Slug rota: \`${cap.slug}\``,
		`- Tag de origem (analytics): \`capital_${cap.slug}\``,
		`- Bairro: usuário digita (sem inferência automática fora do metro de Curitiba).`,
		"",
		`## Mensagem WhatsApp gerada`,
		"```",
		waMsg,
		"```",
		"",
		`## JSON-LD LocalBusiness emitido`,
		"- `@type: LocalBusiness`",
		`- \`name: "Mestre dos Serviços — ${cap.nome}/${cap.uf} (Parceiros)"\``,
		"- `address.addressLocality / addressRegion / addressCountry: BR`",
		"- `telephone: +5541997452053`",
		"- `offers.lowPrice: 99.99` (BRL) — \"a partir de R$ 99,99 por até 30 minutos\"",
		"- `disambiguatingDescription`: atribuição via prestadores parceiros credenciados",
		"",
		`## Regras-chave`,
		`- Valor final depende de **serviço, deslocamento, prestador e atividade**.`,
		`- Orçamento **pré-aprovado por WhatsApp** antes de qualquer execução.`,
		`- Garantia mínima de 90 dias (CDC art. 26).`,
		`- Aceite de termos obrigatório (registrado em \`terms_acceptance\`).`
	].join(NL);
}
function downloadCapitalSpec(slug) {
	const md = buildCapitalSpecMarkdown(slug);
	const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	const stamp = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	a.href = url;
	a.download = `mestre-dos-servicos_capital_${slug}_${stamp}.md`;
	a.click();
	URL.revokeObjectURL(url);
}
var SpecPreviewDialog = ({ open, onOpenChange }) => {
	const [scope, setScope] = (0, import_react.useState)("global");
	const [md, setMd] = (0, import_react.useState)("");
	const [copied, setCopied] = (0, import_react.useState)(false);
	const allCaps = (0, import_react.useMemo)(() => CAPITAIS_POR_REGIAO.flatMap((r) => r.capitais), []);
	(0, import_react.useEffect)(() => {
		if (open) {
			setMd(scope === "global" ? buildProjectSpecMarkdown() : buildCapitalSpecMarkdown(scope));
			setCopied(false);
		}
	}, [open, scope]);
	const copy = async () => {
		try {
			await navigator.clipboard.writeText(md);
			setCopied(true);
			toast.success("Markdown copiado para a área de transferência");
			setTimeout(() => setCopied(false), 2e3);
		} catch {
			toast.error("Não foi possível copiar — use o botão Baixar.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-3xl max-h-[85vh] flex flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Spec do projeto (.md)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Escolha entre o spec global ou o spec por capital (com cidade/UF já pré-preenchidas no quiz e mensagem de WhatsApp). Revise antes de baixar." })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 flex-wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "text-xs uppercase tracking-wide text-muted-foreground",
						children: "Escopo"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: scope,
						onChange: (e) => setScope(e.target.value),
						className: "h-9 rounded-md border border-input bg-background px-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "global",
							children: "Global (regras completas)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
							label: "Por capital (parceiros)",
							children: allCaps.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: c.slug,
								children: [
									c.nome,
									" (",
									c.uf,
									")"
								]
							}, c.slug))
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-auto rounded-md border border-border bg-muted/30 p-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "text-xs whitespace-pre-wrap font-mono text-foreground leading-relaxed",
						children: md
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [
						md.length.toLocaleString("pt-BR"),
						" caracteres · ",
						md.split("\n").length,
						" linhas"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
					className: "gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						onClick: copy,
						className: "gap-2",
						children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4" }), copied ? "Copiado" : "Copiar Markdown"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => scope === "global" ? downloadProjectSpec() : downloadCapitalSpec(scope),
						className: "gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), " Baixar .md"]
					})]
				})
			]
		})
	});
};
var PAGE_SIZE = 25;
var SERVICE_OPTIONS = [
	"Elétrica",
	"Hidráulica",
	"Marido de Aluguel",
	"Pintura",
	"Reparos",
	"Assistência Premium",
	"Refrigeração",
	"Marcenaria",
	"Pedreiro",
	"Jardinagem"
];
var AdminPanel = () => {
	const [session, setSession] = (0, import_react.useState)(null);
	const [authChecked, setAuthChecked] = (0, import_react.useState)(false);
	const [isAdmin, setIsAdmin] = (0, import_react.useState)(null);
	const [records, setRecords] = (0, import_react.useState)([]);
	const [totalCount, setTotalCount] = (0, import_react.useState)(0);
	const [loadingRecords, setLoadingRecords] = (0, import_react.useState)(false);
	const [search, setSearch] = (0, import_react.useState)("");
	const [serviceFilter, setServiceFilter] = (0, import_react.useState)("all");
	const [periodFilter, setPeriodFilter] = (0, import_react.useState)("all");
	const [sortDir, setSortDir] = (0, import_react.useState)("desc");
	const [page, setPage] = (0, import_react.useState)(0);
	const [pendingReviews, setPendingReviews] = (0, import_react.useState)(0);
	const [newLeads, setNewLeads] = (0, import_react.useState)(0);
	const navigate = useNavigate$1();
	const [specOpen, setSpecOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
			setSession(s);
			setAuthChecked(true);
		});
		supabase.auth.getSession().then(({ data: { session: s } }) => {
			setSession(s);
			setAuthChecked(true);
			if (!s) navigate("/auth", { replace: true });
		});
		return () => sub.subscription.unsubscribe();
	}, [navigate]);
	(0, import_react.useEffect)(() => {
		if (!session) return;
		(async () => {
			const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", session.user.id).eq("role", "admin").maybeSingle();
			setIsAdmin(!error && !!data);
		})();
	}, [session]);
	const loadRecords = async () => {
		if (!isAdmin) return;
		setLoadingRecords(true);
		let q = supabase.from("terms_acceptance").select("*", { count: "exact" }).order("accepted_at", { ascending: sortDir === "asc" });
		if (serviceFilter !== "all") q = q.ilike("servico", `%${serviceFilter}%`);
		if (periodFilter !== "all") {
			const days = parseInt(periodFilter, 10);
			const since = (/* @__PURE__ */ new Date(Date.now() - days * 864e5)).toISOString();
			q = q.gte("accepted_at", since);
		}
		const term = search.trim();
		if (term) {
			const like = `%${term}%`;
			q = q.or(`nome.ilike.${like},telefone.ilike.${like},email.ilike.${like}`);
		}
		const from = page * PAGE_SIZE;
		const to = from + PAGE_SIZE - 1;
		q = q.range(from, to);
		const { data, error, count } = await q;
		if (!error && data) {
			setRecords(data);
			setTotalCount(count ?? 0);
		}
		setLoadingRecords(false);
	};
	(0, import_react.useEffect)(() => {
		if (isAdmin) loadRecords();
	}, [
		isAdmin,
		serviceFilter,
		periodFilter,
		page,
		sortDir
	]);
	(0, import_react.useEffect)(() => {
		if (!isAdmin) return;
		const loadCounts = async () => {
			const [{ count: pr }, { count: nl }] = await Promise.all([supabase.from("construction_reviews").select("id", {
				count: "exact",
				head: true
			}).eq("is_approved", false).eq("is_blocked", false), supabase.from("leads").select("id", {
				count: "exact",
				head: true
			}).eq("status", "new")]);
			setPendingReviews(pr ?? 0);
			setNewLeads(nl ?? 0);
		};
		loadCounts();
		const interval = setInterval(loadCounts, 3e4);
		return () => clearInterval(interval);
	}, [isAdmin]);
	const handleSearch = () => {
		setPage(0);
		loadRecords();
	};
	const handleLogout = async () => {
		await supabase.auth.signOut();
		navigate("/auth", { replace: true });
	};
	const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
	const exportCsv = async () => {
		if (!isAdmin) return;
		let q = supabase.from("terms_acceptance").select("accepted_at, nome, telefone, email, servico, terms_version, ip_address").order("accepted_at", { ascending: sortDir === "asc" });
		if (serviceFilter !== "all") q = q.ilike("servico", `%${serviceFilter}%`);
		if (periodFilter !== "all") {
			const days = parseInt(periodFilter, 10);
			const since = (/* @__PURE__ */ new Date(Date.now() - days * 864e5)).toISOString();
			q = q.gte("accepted_at", since);
		}
		const term = search.trim();
		if (term) {
			const like = `%${term}%`;
			q = q.or(`nome.ilike.${like},telefone.ilike.${like},email.ilike.${like}`);
		}
		const { data, error } = await q.limit(1e4);
		if (error || !data) return;
		const esc = (v) => `"${String(v ?? "").replace(/"/g, "\"\"")}"`;
		const body = data.map((r) => [
			new Date(r.accepted_at).toISOString(),
			r.nome,
			r.telefone,
			r.email,
			r.servico,
			r.terms_version,
			r.ip_address
		].map(esc).join(",")).join("\n");
		const blob = new Blob(["﻿data_hora,nome,telefone,email,servico,terms_version,ip_address\n" + body], { type: "text/csv;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		const stamp = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
		const suffix = [serviceFilter !== "all" ? serviceFilter.toLowerCase().replace(/\s+/g, "-") : null, periodFilter !== "all" ? `${periodFilter}d` : null].filter(Boolean).join("_");
		a.href = url;
		a.download = `aceites-termos_${stamp}${suffix ? "_" + suffix : ""}.csv`;
		a.click();
		URL.revokeObjectURL(url);
	};
	if (!authChecked) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen flex items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-6 w-6 animate-spin text-primary" })
	});
	if (!session) return null;
	if (isAdmin === null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen flex items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-6 w-6 animate-spin text-primary" })
	});
	if (!isAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Acesso Restrito" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "robots",
		content: "noindex"
	})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "main-content",
				className: "flex-1 flex items-center justify-center p-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md w-full bg-card border border-border rounded-xl p-8 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-14 h-14 mx-auto mb-4 rounded-full bg-destructive/10 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-7 w-7 text-destructive" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-xl font-bold text-foreground mb-2",
							children: "Acesso negado"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground mb-6",
							children: [
								"Esta área é restrita a administradores. Sua conta (",
								session.user.email,
								") não possui permissão."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: handleLogout,
							className: "gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-4 w-4" }), " Sair"]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Painel Administrativo | Mestre dos Serviços" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "noindex, nofollow"
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-h-screen flex flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					id: "main-content",
					className: "flex-1 py-12 bg-muted/20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-6xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3 mb-8 flex-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "h-6 w-6 text-primary" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-2xl font-bold text-foreground",
									children: "Painel Administrativo"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-muted-foreground text-sm",
									children: ["Logado como ", session.user.email]
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "outline",
										size: "sm",
										className: "gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "/admin/seo",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4" }), " SEO"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "outline",
										size: "sm",
										className: "gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "/admin/matriz-p0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " Matriz Mestre — P0"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "outline",
										size: "sm",
										className: "gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "/admin/parceiros",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " Parceiros"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "outline",
										size: "sm",
										className: "gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "/admin/conversoes",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " Conversões"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "outline",
										size: "sm",
										className: "gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "/admin/solicitacoes",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " Solicitações"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: newLeads > 0 ? "default" : "outline",
										size: "sm",
										className: "gap-2 relative",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "/admin/leads",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inbox, { className: "h-4 w-4" }),
												" Leads",
												newLeads > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "ml-1 inline-flex items-center justify-center text-[10px] font-bold bg-destructive text-destructive-foreground rounded-full min-w-[1.25rem] h-5 px-1.5",
													children: newLeads
												})
											]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "outline",
										size: "sm",
										className: "gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "/admin/metricas",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " Métricas"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "outline",
										size: "sm",
										className: "gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "/admin/web-vitals",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " Web Vitals"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "outline",
										size: "sm",
										className: "gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "/admin/diagnosticos",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " Diagnósticos"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "outline",
										size: "sm",
										className: "gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "/admin/localizacao",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " Localização"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "outline",
										size: "sm",
										className: "gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "/admin/article-assets",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " Anexos de Posts"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "outline",
										size: "sm",
										className: "gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "/admin/quiz-photos",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " Fotos do Quiz"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "outline",
										size: "sm",
										className: "gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "/admin/fotos-bairro",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " Fotos por Bairro×Serviço"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "outline",
										size: "sm",
										className: "gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "/admin/depoimentos",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-4 w-4" }), " Depoimentos"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "outline",
										size: "sm",
										className: "gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "/admin/triagem",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " Triagens Premium"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "outline",
										size: "sm",
										className: "gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "/admin/leads-b2b",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inbox, { className: "h-4 w-4" }), " Leads B2B"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										size: "sm",
										onClick: () => setSpecOpen(true),
										className: "gap-2",
										title: "Pré-visualizar e baixar spec do projeto em Markdown",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), " Exportar Spec (.md)"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										size: "sm",
										onClick: handleLogout,
										className: "gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-4 w-4" }), " Sair"]
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [
								(pendingReviews > 0 || newLeads > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex items-start gap-3 animate-fade-in",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold text-foreground text-sm",
											children: "Pendências de moderação"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
											className: "text-sm text-muted-foreground mt-1 space-y-0.5",
											children: [pendingReviews > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
												"• ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-foreground",
													children: pendingReviews
												}),
												" avaliação(ões) aguardando aprovação —",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
													href: "#avaliacoes",
													className: "underline",
													children: "moderar agora"
												})
											] }), newLeads > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
												"• ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-foreground",
													children: newLeads
												}),
												" lead(s) novo(s) sem contato —",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
													href: "/admin/leads",
													className: "underline",
													children: "ver leads"
												})
											] })]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TermsStats, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrontendErrorsPanel, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card border border-border rounded-xl p-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between mb-4 flex-wrap gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
													className: "text-lg font-semibold text-foreground",
													children: [
														"Aceites de Termos (",
														totalCount,
														")"
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													variant: "outline",
													size: "sm",
													onClick: exportCsv,
													className: "gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), " Exportar CSV"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													variant: "outline",
													size: "sm",
													onClick: loadRecords,
													disabled: loadingRecords,
													className: "gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-4 w-4 ${loadingRecords ? "animate-spin" : ""}` }), " Atualizar"]
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap gap-2 mb-3",
											children: ["all", ...SERVICE_OPTIONS].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setPage(0);
													setServiceFilter(s);
												},
												className: `px-3 py-1 text-xs rounded-full border transition-colors ${serviceFilter === s ? "bg-primary text-primary-foreground border-primary" : "bg-muted/40 text-foreground border-border hover:bg-muted"}`,
												children: s === "all" ? "Todos" : s
											}, s))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 md:grid-cols-3 gap-3 mb-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "md:col-span-1",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
														value: serviceFilter,
														onValueChange: (v) => {
															setPage(0);
															setServiceFilter(v);
														},
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Serviço" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "all",
															children: "Todos os serviços"
														}), SERVICE_OPTIONS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: s,
															children: s
														}, s))] })]
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "md:col-span-1",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
														value: periodFilter,
														onValueChange: (v) => {
															setPage(0);
															setPeriodFilter(v);
														},
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Período" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
																value: "all",
																children: "Todo o período"
															}),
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
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "md:col-span-1 flex gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "relative flex-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
															placeholder: "Nome, telefone ou e-mail",
															value: search,
															onChange: (e) => setSearch(e.target.value),
															onKeyDown: (e) => e.key === "Enter" && handleSearch(),
															className: "pl-9"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														onClick: handleSearch,
														variant: "default",
														children: "Buscar"
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 mb-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs text-muted-foreground",
													children: "Ordenar:"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													variant: sortDir === "desc" ? "default" : "outline",
													size: "sm",
													className: "gap-1 h-8 text-xs",
													onClick: () => {
														setPage(0);
														setSortDir("desc");
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownWideNarrow, { className: "h-3.5 w-3.5" }), " Mais recentes"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													variant: sortDir === "asc" ? "default" : "outline",
													size: "sm",
													className: "gap-1 h-8 text-xs",
													onClick: () => {
														setPage(0);
														setSortDir("asc");
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpWideNarrow, { className: "h-3.5 w-3.5" }), " Mais antigos"]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "overflow-x-auto rounded-lg border border-border",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Data/Hora" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Nome" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Telefone" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "E-mail" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Serviço" })
											] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [records.length === 0 && !loadingRecords && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												colSpan: 5,
												className: "text-center text-muted-foreground py-6 text-sm",
												children: "Nenhum aceite encontrado."
											}) }), records.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													className: "text-xs whitespace-nowrap",
													children: new Date(r.accepted_at).toLocaleString("pt-BR")
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													className: "font-medium",
													children: r.nome
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													className: "text-xs",
													children: r.telefone
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													className: "text-xs",
													children: r.email || "—"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													className: "text-xs",
													children: r.servico || "—"
												})
											] }, r.id))] })] })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between mt-4 flex-wrap gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-muted-foreground",
												children: [
													"Página ",
													page + 1,
													" de ",
													totalPages,
													" • ",
													totalCount,
													" registros"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													variant: "outline",
													size: "sm",
													disabled: page === 0 || loadingRecords,
													onClick: () => setPage((p) => Math.max(0, p - 1)),
													className: "gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" }), " Anterior"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													variant: "outline",
													size: "sm",
													disabled: page + 1 >= totalPages || loadingRecords,
													onClick: () => setPage((p) => p + 1),
													className: "gap-1",
													children: ["Próxima ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })]
												})]
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card border border-border rounded-xl p-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 mb-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-lg font-semibold text-foreground",
											children: "Notificações"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SocialProofControl, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "bg-muted/50 rounded-lg p-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "h-4 w-4 text-muted-foreground mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-sm text-muted-foreground",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "font-medium text-foreground mb-1",
														children: "Sobre os avisos de atividade"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Os avisos são exibidos de forma informativa, baseados em dados agregados de atividade recente. Não utilizam nomes reais de clientes e não fazem afirmações específicas sobre contratações, em conformidade com o CDC." })]
												})]
											})
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									id: "avaliacoes",
									className: "bg-card border border-border rounded-xl p-6 scroll-mt-24",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 mb-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
												className: "text-lg font-semibold text-foreground",
												children: ["Avaliações de clientes", pendingReviews > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "ml-2 inline-flex items-center text-[10px] font-bold bg-amber-500 text-white rounded-full px-2 py-0.5",
													children: [
														pendingReviews,
														" pendente",
														pendingReviews > 1 ? "s" : ""
													]
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground mb-4",
											children: "Cadastre avaliações reais por categoria e (opcionalmente) por bairro. Elas alimentam automaticamente o AggregateRating/Review JSON-LD nas páginas de Eletrônicos e Construção."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewsAdmin, {})
									]
								})
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpecPreviewDialog, {
			open: specOpen,
			onOpenChange: setSpecOpen
		})
	] });
};
var SplitComponent = AdminPanel;
//#endregion
export { SplitComponent as component };
