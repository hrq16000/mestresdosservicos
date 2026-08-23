import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useNavigate$1, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { D as trackReviewRequest } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Ft as LoaderCircle, O as Star, On as Download, Ot as MapPin, Sn as Eye, V as Search, W as Save, Y as RefreshCw, dr as BellRing, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, t as Dialog } from "./dialog-s-1huv4W.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-D9SeQV2-.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-DReQYbEM.mjs";
import { n as buildReviewReminderText, r as buildReviewRequestVariant } from "./reviewLink-BIPCL-1g.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ordens-servico-D18U_X9E.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUSES = [
	"recebida",
	"em_diagnostico",
	"enviada_parceiro",
	"concluida",
	"cancelada"
];
var STATUS_LABEL = {
	recebida: "Recebida",
	em_diagnostico: "Em diagnóstico",
	enviada_parceiro: "Enviada ao parceiro",
	concluida: "Concluída",
	cancelada: "Cancelada"
};
var csvEscape = (v) => {
	return `"${(v == null ? "" : String(v)).replace(/"/g, "\"\"").replace(/\r?\n/g, " ")}"`;
};
var OrdensServicoPanel = () => {
	const navigate = useNavigate$1();
	const [session, setSession] = (0, import_react.useState)(null);
	const [isAdmin, setIsAdmin] = (0, import_react.useState)(null);
	const [rows, setRows] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [search, setSearch] = (0, import_react.useState)("");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [selected, setSelected] = (0, import_react.useState)(null);
	const [editStatus, setEditStatus] = (0, import_react.useState)("recebida");
	const [editNotes, setEditNotes] = (0, import_react.useState)("");
	const [saving, setSaving] = (0, import_react.useState)(false);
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
		setLoading(true);
		const { data, error } = await supabase.from("service_orders").select("*").order("created_at", { ascending: false }).limit(500);
		if (error) toast.error(error.message);
		else setRows(data ?? []);
		setLoading(false);
	};
	(0, import_react.useEffect)(() => {
		if (isAdmin) load();
	}, [isAdmin]);
	const filtered = (0, import_react.useMemo)(() => {
		const q = search.trim().toLowerCase();
		return rows.filter((r) => {
			if (statusFilter !== "all" && r.status !== statusFilter) return false;
			if (!q) return true;
			return r.protocol.toLowerCase().includes(q) || r.name.toLowerCase().includes(q) || (r.whatsapp || "").toLowerCase().includes(q) || (r.ip_address || "").toLowerCase().includes(q) || (r.route || "").toLowerCase().includes(q);
		});
	}, [
		rows,
		search,
		statusFilter
	]);
	const openDetails = (r) => {
		setSelected(r);
		setEditStatus(r.status);
		setEditNotes(r.admin_notes ?? "");
	};
	const save = async () => {
		if (!selected) return;
		setSaving(true);
		const { error } = await supabase.from("service_orders").update({
			status: editStatus,
			admin_notes: editNotes.trim() || null
		}).eq("id", selected.id);
		setSaving(false);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("Ordem de serviço atualizada.");
		setSelected(null);
		load();
	};
	const exportCsv = () => {
		const lines = [[
			"protocolo",
			"status",
			"nome",
			"whatsapp",
			"endereco",
			"descricao",
			"ip",
			"geo_lat",
			"geo_lng",
			"device",
			"viewport",
			"rota",
			"terms_version",
			"aceite_termos",
			"aceite_pos_24h",
			"midias_count",
			"criado_em",
			"status_atualizado_em"
		].join(",")];
		filtered.forEach((r) => {
			lines.push([
				r.protocol,
				r.status,
				r.name,
				r.whatsapp,
				r.address ?? "",
				r.description ?? "",
				r.ip_address ?? "",
				r.geo?.lat ?? "",
				r.geo?.lng ?? "",
				r.device ?? "",
				r.viewport ?? "",
				r.route ?? "",
				r.terms_version,
				r.accepted_terms,
				r.accepted_no_refund,
				(r.media_refs ?? []).length,
				r.created_at,
				r.status_updated_at
			].map(csvEscape).join(","));
		});
		const blob = new Blob(["﻿" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `ordens-servico-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
		a.click();
		URL.revokeObjectURL(url);
	};
	if (isAdmin === null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "p-8 text-center text-muted-foreground",
		children: "Verificando permissões…"
	});
	if (!isAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "p-8 text-center text-destructive",
		children: "Acesso restrito a administradores."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Ordens de Serviço — Admin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "robots",
		content: "noindex,nofollow"
	})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-muted/20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "border-b bg-background",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container flex items-center justify-between py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
								to: "/admin/leads",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4 mr-1" }), " Admin"]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-lg font-bold",
							children: "Ordens de Serviço"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: load,
							disabled: loading,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-4 w-4 mr-1 ${loading ? "animate-spin" : ""}` }), " Recarregar"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: exportCsv,
							disabled: !filtered.length,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4 mr-1" }),
								" CSV (",
								filtered.length,
								")"
							]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "container py-6 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2 items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1 min-w-[220px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 absolute left-2.5 top-2.5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: search,
							onChange: (e) => setSearch(e.target.value),
							placeholder: "Protocolo, nome, WhatsApp, IP, rota…",
							className: "pl-8"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: statusFilter,
						onValueChange: setStatusFilter,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "w-48",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
							className: "bg-background z-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "Todos os status"
							}), STATUSES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: s,
								children: STATUS_LABEL[s]
							}, s))]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-md border bg-background overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Protocolo" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Cliente" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "WhatsApp" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Mídia" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Origem" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Criado" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {})
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [
						loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							colSpan: 8,
							className: "text-center py-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin inline" })
						}) }),
						!loading && filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							colSpan: 8,
							className: "text-center py-8 text-muted-foreground",
							children: "Nenhuma OS encontrada."
						}) }),
						filtered.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "font-mono text-xs",
								children: r.protocol
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: r.name }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "font-mono text-xs",
								children: r.whatsapp
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs px-2 py-1 rounded-full bg-primary/10 text-primary",
								children: STATUS_LABEL[r.status]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: (r.media_refs ?? []).length }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-xs text-muted-foreground truncate max-w-[160px]",
								children: r.route ?? "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-xs",
								children: new Date(r.created_at).toLocaleString("pt-BR")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								onClick: () => openDetails(r),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
							}) })
						] }, r.id))
					] })] })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: !!selected,
				onOpenChange: (o) => !o && setSelected(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					className: "max-w-2xl max-h-[90vh] overflow-y-auto",
					children: selected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "font-mono",
						children: selected.protocol
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground text-xs",
										children: "Nome"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: selected.name })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground text-xs",
										children: "WhatsApp"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono",
										children: selected.whatsapp
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground text-xs",
											children: "Endereço"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: selected.address || "—" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground text-xs",
											children: "Descrição"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "whitespace-pre-line",
											children: selected.description || "—"
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-border p-3 grid grid-cols-2 gap-2 text-xs bg-muted/30",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "IP"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono",
										children: selected.ip_address || "—"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Geo (opt-in)"
									}), selected.geo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										className: "flex items-center gap-1 text-primary underline",
										href: `https://www.google.com/maps?q=${selected.geo.lat},${selected.geo.lng}`,
										target: "_blank",
										rel: "noopener",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3 w-3" }),
											selected.geo.lat.toFixed(4),
											", ",
											selected.geo.lng.toFixed(4)
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "—" })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Device / Viewport"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										selected.device,
										" · ",
										selected.viewport
									] })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Rota"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono truncate",
										children: selected.route
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "User-Agent"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "break-all",
											children: selected.user_agent
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Termos"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										selected.terms_version,
										" ",
										selected.accepted_terms ? "✓" : "✗"
									] })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Aceite pós-24h"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: selected.accepted_no_refund ? "✓" : "✗" })] })
								]
							}),
							(selected.media_refs ?? []).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted-foreground text-xs",
								children: [
									"Mídias (",
									(selected.media_refs ?? []).length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-2 mt-1",
								children: (selected.media_refs ?? []).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: m.url,
									target: "_blank",
									rel: "noopener",
									className: "block aspect-square rounded overflow-hidden border border-border bg-muted",
									children: m.type?.startsWith("image/") || /\.(jpe?g|png|webp|heic)$/i.test(m.name) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: m.url,
										alt: m.name,
										className: "w-full h-full object-cover",
										loading: "lazy"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-full h-full flex items-center justify-center text-[10px] p-1 text-center",
										children: m.name
									})
								}, m.path))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2 pt-2 border-t",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs text-muted-foreground",
										children: "Atualizar status"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: editStatus,
										onValueChange: (v) => setEditStatus(v),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
											className: "bg-background z-50",
											children: STATUSES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
												value: s,
												children: STATUS_LABEL[s]
											}, s))
										})]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs text-muted-foreground",
										children: "Nota visível ao cliente (opcional)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										value: editNotes,
										onChange: (e) => setEditNotes(e.target.value),
										rows: 3,
										maxLength: 1e3
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											variant: "outline",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: `https://wa.me/${selected.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`Olá ${selected.name}, atualização da sua OS ${selected.protocol}: `)}`,
												target: "_blank",
												rel: "noopener",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mr-2" }), " Contatar"]
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											onClick: save,
											disabled: saving,
											children: [saving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4 mr-2" }), "Salvar"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-2 pt-2 border-t",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											variant: "secondary",
											size: "sm",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: `https://wa.me/${selected.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(buildReviewRequestVariant({
													protocol: selected.protocol,
													nome: selected.name,
													servico: selected.description || void 0,
													source: "os_admin"
												}))}`,
												target: "_blank",
												rel: "noopener",
												onClick: () => trackReviewRequest({
													label: selected.protocol,
													location: "admin_os"
												}),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-4 w-4 mr-2" }), " Pedir avaliação"]
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											variant: "outline",
											size: "sm",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: `https://wa.me/${selected.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(buildReviewReminderText({
													protocol: selected.protocol,
													nome: selected.name,
													servico: selected.description || void 0
												}))}`,
												target: "_blank",
												rel: "noopener",
												onClick: () => trackReviewRequest({
													label: `${selected.protocol}-lembrete`,
													location: "admin_os_lembrete"
												}),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "h-4 w-4 mr-2" }), " Reenviar lembrete"]
											})
										})]
									})
								]
							})
						]
					})] })
				})
			})
		]
	})] });
};
var SplitComponent = OrdensServicoPanel;
//#endregion
export { SplitComponent as component };
