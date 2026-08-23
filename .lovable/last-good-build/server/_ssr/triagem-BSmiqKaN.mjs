import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Cn as ExternalLink, Ct as MessageCircle, Ft as LoaderCircle, Kn as ChevronRight, On as Download, Y as RefreshCw, _r as ArrowUpDown, qn as ChevronLeft, qt as Image, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-D9SeQV2-.mjs";
import { t as Badge } from "./badge-DDdsxPGp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/triagem-BSmiqKaN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PAGE_SIZE = 20;
var fmt = (iso) => new Date(iso).toLocaleString("pt-BR");
var csvEscape = (val) => {
	const s = val == null ? "" : String(val);
	if (/[",\n;]/.test(s)) return `"${s.replace(/"/g, "\"\"")}"`;
	return s;
};
var downloadCsv = (rows) => {
	const lines = [[
		"id",
		"accepted_at",
		"nome",
		"telefone",
		"equipamento",
		"defeito",
		"step_reached",
		"whatsapp_sent_at",
		"whatsapp_payload_hash",
		"whatsapp_payload_length",
		"terms_version",
		"media_urls"
	].join(",")];
	for (const r of rows) lines.push([
		r.id,
		r.accepted_at,
		r.nome,
		r.telefone,
		r.equipamento,
		r.defeito,
		r.step_reached,
		r.whatsapp_sent_at,
		r.whatsapp_payload_hash ?? "",
		r.whatsapp_payload_length ?? "",
		r.terms_version,
		(r.media_urls ?? []).join(" | ")
	].map(csvEscape).join(","));
	const blob = new Blob(["﻿" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = `triagens-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
	document.body.appendChild(a);
	a.click();
	document.body.removeChild(a);
	URL.revokeObjectURL(url);
};
var TriagemPanel = () => {
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [rows, setRows] = (0, import_react.useState)([]);
	const [q, setQ] = (0, import_react.useState)("");
	const [stepFilter, setStepFilter] = (0, import_react.useState)("all");
	const [waFilter, setWaFilter] = (0, import_react.useState)("all");
	const [sortKey, setSortKey] = (0, import_react.useState)("accepted_at");
	const [sortDir, setSortDir] = (0, import_react.useState)("desc");
	const [page, setPage] = (0, import_react.useState)(1);
	const load = async () => {
		setLoading(true);
		const { data, error } = await supabase.from("terms_acceptance").select("id, nome, telefone, equipamento, defeito, step_reached, media_urls, whatsapp_sent_at, accepted_at, terms_version, servico, whatsapp_payload_hash, whatsapp_payload_length").like("terms_version", "triage-%").order("accepted_at", { ascending: false }).limit(500);
		if (error) {
			toast.error("Falha ao carregar triagens: " + error.message);
			setLoading(false);
			return;
		}
		setRows(data ?? []);
		setLoading(false);
	};
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	const filtered = (0, import_react.useMemo)(() => {
		const term = q.trim().toLowerCase();
		const list = rows.filter((r) => {
			if (stepFilter !== "all" && (r.step_reached ?? "") !== stepFilter) return false;
			if (waFilter === "sent" && !r.whatsapp_sent_at) return false;
			if (waFilter === "pending" && r.whatsapp_sent_at) return false;
			if (!term) return true;
			return [
				r.nome,
				r.telefone,
				r.equipamento ?? "",
				r.defeito ?? "",
				r.servico ?? ""
			].join(" ").toLowerCase().includes(term);
		});
		const dir = sortDir === "asc" ? 1 : -1;
		return [...list].sort((a, b) => {
			const av = a[sortKey] ?? "";
			const bv = b[sortKey] ?? "";
			if (av === bv) return 0;
			return av > bv ? dir : -dir;
		});
	}, [
		rows,
		q,
		stepFilter,
		waFilter,
		sortKey,
		sortDir
	]);
	(0, import_react.useEffect)(() => {
		setPage(1);
	}, [
		q,
		stepFilter,
		waFilter,
		sortKey,
		sortDir
	]);
	const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
	const pageRows = (0, import_react.useMemo)(() => filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), [filtered, page]);
	const counts = (0, import_react.useMemo)(() => {
		const total = rows.length;
		const sent = rows.filter((r) => r.whatsapp_sent_at).length;
		return {
			total,
			sent,
			pending: total - sent
		};
	}, [rows]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Painel de Triagem Premium — Admin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "noindex,nofollow"
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			id: "main-content",
			className: "min-h-screen bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container mx-auto px-4 py-8 max-w-6xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between flex-wrap gap-3 mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
								to: "/admin",
								className: "inline-flex items-center text-sm text-muted-foreground hover:text-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4 mr-1" }), " Voltar ao admin"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-2xl sm:text-3xl font-bold mt-2",
								children: "Triagens Premium"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: [
									"Aceites registrados no fluxo ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "/triagem-preview" }),
									" (",
									counts.total,
									" ",
									"no total · ",
									counts.sent,
									" enviadas ao WhatsApp · ",
									counts.pending,
									" pendentes)."
								]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: () => downloadCsv(filtered),
								variant: "outline",
								disabled: loading || filtered.length === 0,
								"aria-label": `Exportar ${filtered.length} triagens para CSV`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4 mr-2" }),
									" CSV (",
									filtered.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: load,
								variant: "outline",
								disabled: loading,
								children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4 mr-2" }), "Atualizar"]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid sm:grid-cols-4 gap-3 mb-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								placeholder: "Buscar por nome, equipamento ou defeito...",
								value: q,
								onChange: (e) => setQ(e.target.value),
								"aria-label": "Buscar triagem"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: stepFilter,
								onValueChange: (v) => setStepFilter(v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									"aria-label": "Filtrar por etapa",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Etapa" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "all",
										children: "Todas as etapas"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "gate",
										children: "Gate"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "upload",
										children: "Upload"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "aceite",
										children: "Aceite"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "ok",
										children: "Concluída"
									})
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: waFilter,
								onValueChange: (v) => setWaFilter(v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									"aria-label": "Filtrar por envio do WhatsApp",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "WhatsApp" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "all",
										children: "Todos"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "sent",
										children: "WhatsApp enviado"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "pending",
										children: "Pendente WhatsApp"
									})
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: `${sortKey}:${sortDir}`,
								onValueChange: (v) => {
									const [k, d] = v.split(":");
									setSortKey(k);
									setSortDir(d);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									"aria-label": "Ordenar por",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Ordenar" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "accepted_at:desc",
										children: "Mais recentes"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "accepted_at:asc",
										children: "Mais antigas"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "nome:asc",
										children: "Nome (A→Z)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "nome:desc",
										children: "Nome (Z→A)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "equipamento:asc",
										children: "Equipamento (A→Z)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "step_reached:asc",
										children: "Etapa"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "whatsapp_sent_at:desc",
										children: "WhatsApp (recente)"
									})
								] })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 mb-4 text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpDown, { className: "h-3 w-3" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Ordenado por ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: sortKey
								}),
								" (",
								sortDir,
								")"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Página ",
								page,
								" de ",
								totalPages,
								" · ",
								filtered.length,
								" resultado(s)"
							] })
						]
					}),
					loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-center py-16",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-muted-foreground" })
					}) : filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-center py-16 text-muted-foreground",
						children: "Nenhuma triagem encontrada com os filtros atuais."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-3",
						children: pageRows.map((r) => {
							const phone = r.telefone.replace(/\D/g, "");
							const wa = `https://wa.me/${phone.startsWith("55") ? phone : "55" + phone}`;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-xl border border-border bg-card p-4 shadow-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-start justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-semibold text-foreground truncate",
												children: [
													r.nome,
													" ·",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-normal text-muted-foreground",
														children: r.telefone
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-muted-foreground",
												children: [
													fmt(r.accepted_at),
													" · versão ",
													r.terms_version
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 flex-wrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												variant: "secondary",
												children: r.step_reached ?? "—"
											}), r.whatsapp_sent_at ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												className: "bg-emerald-600 hover:bg-emerald-700 text-white",
												children: "WhatsApp enviado"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												variant: "outline",
												children: "Pendente"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid sm:grid-cols-2 gap-3 mt-3 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs uppercase tracking-wide text-muted-foreground",
											children: "Equipamento"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-foreground",
											children: r.equipamento ?? "—"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs uppercase tracking-wide text-muted-foreground",
											children: "Defeito"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-foreground line-clamp-3",
											children: r.defeito ?? "—"
										})] })]
									}),
									Array.isArray(r.media_urls) && r.media_urls.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-3 flex flex-wrap gap-2",
										children: r.media_urls.map((url, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: url,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "inline-flex items-center gap-1 text-xs text-primary underline-offset-4 hover:underline",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "h-3.5 w-3.5" }),
												" Mídia ",
												i + 1
											]
										}, url))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 flex flex-wrap gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: wa,
											target: "_blank",
											rel: "noopener noreferrer",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												variant: "outline",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mr-1" }), " Abrir WhatsApp"]
											})
										}), r.whatsapp_sent_at && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center text-xs text-muted-foreground",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3 mr-1" }),
												"enviado em ",
												fmt(r.whatsapp_sent_at)
											]
										})]
									}),
									(r.whatsapp_payload_hash || r.whatsapp_payload_length) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-3 rounded-lg border border-border/60 bg-muted/30 p-2.5 text-[11px] font-mono text-muted-foreground",
										"aria-label": "Auditoria do payload WhatsApp",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-x-3 gap-y-1",
											children: [r.whatsapp_payload_hash && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground/70",
													children: "sha256:"
												}),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													title: r.whatsapp_payload_hash,
													children: [
														r.whatsapp_payload_hash.slice(0, 16),
														"…",
														r.whatsapp_payload_hash.slice(-8)
													]
												})
											] }), typeof r.whatsapp_payload_length === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground/70",
													children: "len:"
												}),
												" ",
												r.whatsapp_payload_length,
												" chars"
											] })]
										})
									})
								]
							}, r.id);
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3 mt-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								onClick: () => setPage((p) => Math.max(1, p - 1)),
								disabled: page <= 1,
								"aria-label": "Página anterior",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4 mr-1" }), " Anterior"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-muted-foreground",
								"aria-live": "polite",
								children: [
									page,
									" / ",
									totalPages
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								onClick: () => setPage((p) => Math.min(totalPages, p + 1)),
								disabled: page >= totalPages,
								"aria-label": "Próxima página",
								children: ["Próxima ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4 ml-1" })]
							})
						]
					})] })
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
	] });
};
var SplitComponent = TriagemPanel;
//#endregion
export { SplitComponent as component };
