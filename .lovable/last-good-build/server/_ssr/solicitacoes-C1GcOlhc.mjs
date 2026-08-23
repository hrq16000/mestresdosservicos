import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useNavigate$1, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Ct as MessageCircle, Ft as LoaderCircle, On as Download, Sn as Eye, V as Search, Y as RefreshCw, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, t as Dialog } from "./dialog-s-1huv4W.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as invokeFunction } from "./invokeFunction-Dx1VqJ4V.mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-D9SeQV2-.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-DReQYbEM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/solicitacoes-C1GcOlhc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUSES = [
	"novo",
	"em_atendimento",
	"concluido",
	"descartado"
];
var STATUS_LABEL = {
	novo: "Novo",
	em_atendimento: "Em atendimento",
	concluido: "Concluído",
	descartado: "Descartado"
};
var SolicitacoesPanel = () => {
	const navigate = useNavigate$1();
	const [session, setSession] = (0, import_react.useState)(null);
	const [isAdmin, setIsAdmin] = (0, import_react.useState)(null);
	const [rows, setRows] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [search, setSearch] = (0, import_react.useState)("");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [serviceFilter, setServiceFilter] = (0, import_react.useState)("all");
	const [cityFilter, setCityFilter] = (0, import_react.useState)("all");
	const [sourceFilter, setSourceFilter] = (0, import_react.useState)("all");
	const [selected, setSelected] = (0, import_react.useState)(null);
	const [editNotes, setEditNotes] = (0, import_react.useState)("");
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
		const { data, error } = await supabase.from("quiz_submissions").select("*").order("created_at", { ascending: false }).limit(500);
		if (error) toast.error(`Erro ao carregar: ${error.message}`);
		else setRows(data || []);
		setLoading(false);
	};
	(0, import_react.useEffect)(() => {
		if (isAdmin) load();
	}, [isAdmin]);
	const services = (0, import_react.useMemo)(() => Array.from(new Set(rows.map((r) => r.servico).filter(Boolean))), [rows]);
	const cities = (0, import_react.useMemo)(() => Array.from(new Set(rows.map((r) => r.cidade).filter(Boolean))), [rows]);
	const sources = (0, import_react.useMemo)(() => Array.from(new Set(rows.map((r) => r.detected_source).filter(Boolean))), [rows]);
	const filtered = (0, import_react.useMemo)(() => {
		const s = search.trim().toLowerCase();
		return rows.filter((r) => {
			if (statusFilter !== "all" && r.status !== statusFilter) return false;
			if (serviceFilter !== "all" && r.servico !== serviceFilter) return false;
			if (cityFilter !== "all" && r.cidade !== cityFilter) return false;
			if (sourceFilter !== "all" && (r.detected_source || "—") !== sourceFilter) return false;
			if (!s) return true;
			return [
				r.nome,
				r.telefone,
				r.bairro,
				r.endereco,
				r.descricao
			].filter(Boolean).some((x) => String(x).toLowerCase().includes(s));
		});
	}, [
		rows,
		search,
		statusFilter,
		serviceFilter,
		cityFilter,
		sourceFilter
	]);
	const stats = (0, import_react.useMemo)(() => {
		const by = (k) => rows.filter((r) => r.status === k).length;
		return {
			total: rows.length,
			novo: by("novo"),
			em_atendimento: by("em_atendimento"),
			concluido: by("concluido"),
			descartado: by("descartado")
		};
	}, [rows]);
	const updateStatus = async (id, status) => {
		const row = rows.find((x) => x.id === id);
		const { error } = await supabase.from("quiz_submissions").update({ status }).eq("id", id);
		if (error) return toast.error(error.message);
		setRows((r) => r.map((x) => x.id === id ? {
			...x,
			status
		} : x));
		toast.success("Status atualizado");
		if (row) invokeFunction("notify-admin", { body: {
			type: "quiz_status",
			data: {
				status,
				nome: row.nome,
				telefone: row.telefone,
				servico: row.servico,
				cidade: row.cidade,
				bairro: row.bairro
			}
		} }).catch(() => {});
	};
	const saveNotes = async () => {
		if (!selected) return;
		const { error } = await supabase.from("quiz_submissions").update({ notes: editNotes }).eq("id", selected.id);
		if (error) return toast.error(error.message);
		setRows((r) => r.map((x) => x.id === selected.id ? {
			...x,
			notes: editNotes
		} : x));
		setSelected({
			...selected,
			notes: editNotes
		});
		toast.success("Anotações salvas");
	};
	const exportCsv = () => {
		const csv = [[
			"criado_em",
			"nome",
			"telefone",
			"servico",
			"urgencia",
			"cidade",
			"bairro",
			"endereco",
			"status",
			"fotos",
			"descricao"
		], ...filtered.map((r) => [
			r.created_at,
			r.nome,
			r.telefone,
			r.servico ?? "",
			r.urgencia ?? "",
			r.cidade ?? "",
			r.bairro ?? "",
			r.endereco ?? "",
			r.status,
			(r.photos || []).map((p) => p.url).join(" | "),
			(r.descricao ?? "").replace(/[\r\n,;]+/g, " ")
		])].map((row) => row.map((v) => `"${String(v).replace(/"/g, "\"\"")}"`).join(",")).join("\n");
		const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `solicitacoes_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
		a.click();
		URL.revokeObjectURL(url);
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
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Solicitações do Quiz | Admin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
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
							children: "Solicitações do Quiz"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							className: "gap-2",
							onClick: load,
							disabled: loading,
							children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" }), "Atualizar"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							className: "gap-2",
							onClick: exportCsv,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), " CSV"]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 md:grid-cols-5 gap-3 mb-6",
					children: [
						{
							label: "Total",
							value: stats.total
						},
						{
							label: "Novos",
							value: stats.novo
						},
						{
							label: "Em atendimento",
							value: stats.em_atendimento
						},
						{
							label: "Concluídos",
							value: stats.concluido
						},
						{
							label: "Descartados",
							value: stats.descartado
						}
					].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border bg-card p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: s.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-2xl font-bold text-foreground tabular-nums",
							children: s.value
						})]
					}, s.label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2 mb-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex-1 min-w-[220px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								placeholder: "Buscar por nome, telefone, bairro…",
								className: "pl-9",
								value: search,
								onChange: (e) => setSearch(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: statusFilter,
							onValueChange: setStatusFilter,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "w-[170px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Status" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "Todos os status"
							}), STATUSES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: s,
								children: STATUS_LABEL[s]
							}, s))] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: serviceFilter,
							onValueChange: setServiceFilter,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "w-[180px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Serviço" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "Todos os serviços"
							}), services.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: s,
								children: s
							}, s))] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: cityFilter,
							onValueChange: setCityFilter,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "w-[170px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Cidade" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "Todas as cidades"
							}), cities.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: c,
								children: c
							}, c))] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: sourceFilter,
							onValueChange: setSourceFilter,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "w-[170px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Canal" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "Todos os canais"
							}), sources.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: c,
								children: c
							}, c))] })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-xl border border-border overflow-hidden bg-card",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Quando" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Cliente" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Serviço" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Local" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: "text-center",
							children: "Fotos"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: "text-right",
							children: "Ações"
						})
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						colSpan: 7,
						className: "text-center text-muted-foreground py-10",
						children: loading ? "Carregando…" : "Nenhuma solicitação encontrada."
					}) }), filtered.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-xs whitespace-nowrap",
							children: new Date(r.created_at).toLocaleString("pt-BR")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium",
								children: r.nome
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: r.telefone
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: r.servico || "—" }), r.urgencia && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-muted-foreground",
								children: r.urgencia
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [r.cidade || "—", r.bairro ? ` · ${r.bairro}` : ""] }), r.endereco && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-muted-foreground line-clamp-1",
								children: r.endereco
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-center text-xs",
							children: r.photos?.length || 0
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: r.status,
							onValueChange: (v) => updateStatus(r.id, v),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "h-8 w-[150px] text-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: STATUSES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: s,
								children: STATUS_LABEL[s]
							}, s)) })]
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-end gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									className: "h-8 px-2",
									onClick: () => {
										setSelected(r);
										setEditNotes(r.notes || "");
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "ghost",
									size: "sm",
									className: "h-8 px-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: `https://wa.me/55${r.telefone.replace(/\D/g, "")}`,
										target: "_blank",
										rel: "noopener noreferrer",
										"aria-label": "Abrir WhatsApp",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 text-[#25D366]" })
									})
								})]
							})
						})
					] }, r.id))] })] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
					open: !!selected,
					onOpenChange: (o) => !o && setSelected(null),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
						className: "max-w-2xl max-h-[90vh] overflow-y-auto",
						children: selected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Solicitação de ", selected.nome] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "Telefone"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-medium",
											children: selected.telefone
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "Quando"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: new Date(selected.created_at).toLocaleString("pt-BR") })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "Serviço"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: selected.servico || "—" })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "Urgência"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: selected.urgencia || "—" })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "col-span-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground",
													children: "Local"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [selected.cidade, selected.bairro ? ` · ${selected.bairro}` : ""] }),
												selected.endereco && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-muted-foreground",
													children: selected.endereco
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "Canal de origem"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: selected.detected_source || "—" })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "col-span-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground",
												children: "Descrição"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "whitespace-pre-wrap",
												children: selected.descricao || "—"
											})]
										})
									]
								}),
								selected.photos && selected.photos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground mb-2",
									children: "Fotos enviadas"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-3 gap-2",
									children: selected.photos.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: p.url,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "block aspect-square rounded-md overflow-hidden border border-border",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: p.url,
											alt: `Foto ${i + 1}`,
											className: "w-full h-full object-cover",
											loading: "lazy"
										})
									}, i))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground mb-1",
										children: "Anotações internas"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										value: editNotes,
										onChange: (e) => setEditNotes(e.target.value),
										rows: 3,
										placeholder: "Notas para a equipe…"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex justify-end mt-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											onClick: saveNotes,
											children: "Salvar anotações"
										})
									})
								] })
							]
						})] })
					})
				})
			]
		})]
	});
};
var SplitComponent = SolicitacoesPanel;
//#endregion
export { SplitComponent as component };
