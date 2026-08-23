import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Ft as LoaderCircle, O as Star, On as Download, S as Trash2, W as Save, Xt as History, Y as RefreshCw, _ as Upload, pn as FileUp, rt as Plus, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { t as Card } from "./card-C1lk71_d.mjs";
import { t as Switch } from "./switch-BXNTxolN.mjs";
import { t as buildReviewPublishedText } from "./reviewLink-BIPCL-1g.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/depoimentos-DXNJxsdo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var empty = {
	author_name: "",
	photo_url: "",
	servico: "",
	cidade: "Curitiba",
	bairro: "",
	bairro_slug: "",
	rating: 5,
	testimonial_text: "",
	is_featured: false,
	is_approved: true,
	is_published: true,
	is_blocked: false,
	display_order: 0
};
var slugify = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
var ACTION_LABEL = {
	is_approved_on: "Aprovado",
	is_approved_off: "Aprovação removida",
	is_published_on: "Publicado",
	is_published_off: "Despublicado",
	is_blocked_on: "Bloqueado",
	is_blocked_off: "Desbloqueado",
	is_featured_on: "Marcado como destaque",
	is_featured_off: "Destaque removido"
};
var TestimonialsPanel = () => {
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [items, setItems] = (0, import_react.useState)([]);
	const [draft, setDraft] = (0, import_react.useState)(empty);
	const [savingNew, setSavingNew] = (0, import_react.useState)(false);
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [search, setSearch] = (0, import_react.useState)("");
	const [bairroFilter, setBairroFilter] = (0, import_react.useState)("all");
	const [servicoFilter, setServicoFilter] = (0, import_react.useState)("all");
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [csvBusy, setCsvBusy] = (0, import_react.useState)(false);
	const [logs, setLogs] = (0, import_react.useState)({});
	const [openLog, setOpenLog] = (0, import_react.useState)(null);
	const exportApprovedCsv = () => {
		const rows = items.filter((t) => t.is_approved && !t.is_blocked);
		if (rows.length === 0) {
			toast.error("Nenhum depoimento aprovado para exportar.");
			return;
		}
		const esc = (v) => `"${String(v ?? "").replace(/"/g, "\"\"")}"`;
		const header = [
			"nome",
			"bairro",
			"cidade",
			"servico",
			"os",
			"nota",
			"data",
			"publicado",
			"link_publico",
			"texto"
		];
		const body = rows.map((t) => [
			t.author_name,
			t.bairro || "",
			t.cidade || "",
			t.servico,
			t.protocol || "",
			t.rating,
			new Date(t.created_at).toLocaleDateString("pt-BR"),
			t.is_published ? "sim" : "nao",
			t.is_published && t.publish_authorized ? `https://www.mestredosservicos.com.br/depoimentos#${t.id}` : "",
			t.testimonial_text
		].map(esc).join(","));
		const csv = "﻿" + [header.join(","), ...body].join("\n");
		const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
		const a = document.createElement("a");
		a.href = url;
		a.download = `depoimentos-aprovados-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
		a.click();
		URL.revokeObjectURL(url);
		toast.success(`${rows.length} depoimento(s) exportado(s).`);
	};
	const uploadPhoto = async (file) => {
		setUploading(true);
		try {
			const ext = file.name.split(".").pop() || "jpg";
			const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
			const { error } = await supabase.storage.from("testimonial-photos").upload(path, file, {
				cacheControl: "3600",
				upsert: false,
				contentType: file.type || "image/jpeg"
			});
			if (error) throw error;
			const { data } = supabase.storage.from("testimonial-photos").getPublicUrl(path);
			return data.publicUrl;
		} catch (e) {
			toast.error("Falha no upload: " + (e.message || e));
			return null;
		} finally {
			setUploading(false);
		}
	};
	const handleDraftFile = async (f) => {
		if (!f) return;
		const url = await uploadPhoto(f);
		if (url) setDraft((d) => ({
			...d,
			photo_url: url
		}));
	};
	const handleRowFile = async (id, f) => {
		if (!f) return;
		const url = await uploadPhoto(f);
		if (url) update(id, { photo_url: url });
	};
	const importCsv = async (file) => {
		setCsvBusy(true);
		try {
			const lines = (await file.text()).split(/\r?\n/).filter((l) => l.trim());
			if (lines.length < 2) {
				toast.error("CSV vazio.");
				return;
			}
			const header = lines[0].split(",").map((h) => h.trim().toLowerCase());
			const idx = (k) => header.indexOf(k);
			const required = [
				"nome",
				"servico",
				"nota",
				"texto"
			];
			for (const r of required) if (idx(r) < 0) {
				toast.error(`CSV sem coluna obrigatória: ${r}`);
				return;
			}
			const rows = [];
			const parseLine = (line) => {
				const out = [];
				let cur = "";
				let inQ = false;
				for (let i = 0; i < line.length; i++) {
					const ch = line[i];
					if (ch === "\"") if (inQ && line[i + 1] === "\"") {
						cur += "\"";
						i++;
					} else inQ = !inQ;
					else if (ch === "," && !inQ) {
						out.push(cur);
						cur = "";
					} else cur += ch;
				}
				out.push(cur);
				return out.map((s) => s.trim());
			};
			for (let i = 1; i < lines.length; i++) {
				const cols = parseLine(lines[i]);
				if (cols.length < required.length) continue;
				const bairro = idx("bairro") >= 0 ? cols[idx("bairro")] : "";
				rows.push({
					author_name: cols[idx("nome")] || "",
					servico: cols[idx("servico")] || "",
					cidade: idx("cidade") >= 0 ? cols[idx("cidade")] || null : null,
					bairro: bairro || null,
					bairro_slug: bairro ? slugify(bairro) : null,
					rating: Math.max(1, Math.min(5, Number(cols[idx("nota")]) || 5)),
					testimonial_text: cols[idx("texto")] || "",
					photo_url: idx("foto") >= 0 ? cols[idx("foto")] || null : null,
					is_approved: false,
					is_published: true,
					is_featured: false,
					is_blocked: false
				});
			}
			const valid = rows.filter((r) => r.author_name && r.servico && r.testimonial_text);
			if (valid.length === 0) {
				toast.error("Nenhuma linha válida.");
				return;
			}
			const { error } = await supabase.from("testimonials").insert(valid);
			if (error) throw error;
			toast.success(`${valid.length} depoimentos importados (pendentes de aprovação).`);
			load();
		} catch (e) {
			toast.error("Falha CSV: " + (e.message || e));
		} finally {
			setCsvBusy(false);
		}
	};
	const load = async () => {
		setLoading(true);
		const { data, error } = await supabase.from("testimonials").select("*").order("is_featured", { ascending: false }).order("display_order", { ascending: true }).order("created_at", { ascending: false });
		if (error) toast.error("Erro: " + error.message);
		setItems(data || []);
		setLoading(false);
	};
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	const create = async () => {
		if (!draft.author_name.trim() || !draft.testimonial_text.trim() || !draft.servico.trim()) {
			toast.error("Nome, serviço e texto são obrigatórios.");
			return;
		}
		setSavingNew(true);
		const payload = {
			...draft,
			bairro_slug: draft.bairro_slug || (draft.bairro ? slugify(draft.bairro) : null),
			photo_url: draft.photo_url?.trim() || null,
			cidade: draft.cidade?.trim() || null,
			bairro: draft.bairro?.trim() || null
		};
		const { error } = await supabase.from("testimonials").insert(payload);
		setSavingNew(false);
		if (error) {
			toast.error("Falha: " + error.message);
			return;
		}
		toast.success("Depoimento criado.");
		setDraft(empty);
		load();
	};
	const loadLogs = async (id) => {
		const { data, error } = await supabase.from("testimonial_moderation_log").select("id, action, reason, actor_email, created_at").eq("testimonial_id", id).order("created_at", { ascending: false }).limit(30);
		if (error) {
			toast.error("Erro ao carregar histórico: " + error.message);
			return;
		}
		setLogs((prev) => ({
			...prev,
			[id]: data || []
		}));
	};
	const toggleLog = (id) => {
		if (openLog === id) {
			setOpenLog(null);
			return;
		}
		setOpenLog(id);
		if (!logs[id]) loadLogs(id);
	};
	/** Avisa o cliente no WhatsApp que a avaliação foi publicada (busca o telefone pela OS). */
	const notifyPublished = async (t) => {
		if (!t.protocol) {
			toast.error("Depoimento sem número de OS.");
			return;
		}
		const { data, error } = await supabase.from("service_orders").select("whatsapp, name").eq("protocol", t.protocol).maybeSingle();
		if (error || !data?.whatsapp) {
			toast.error("Não encontrei o WhatsApp desta OS.");
			return;
		}
		const text = buildReviewPublishedText({
			protocol: t.protocol,
			nome: data.name || t.author_name
		});
		window.open(`https://wa.me/${data.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
	};
	/** Grava a auditoria da moderação (quem, quando e por quê). */
	const logModeration = async (id, action, reason) => {
		const { data: auth } = await supabase.auth.getUser();
		if (!auth.user) return;
		const { error } = await supabase.from("testimonial_moderation_log").insert({
			testimonial_id: id,
			action,
			reason: reason?.trim() || null,
			actor_id: auth.user.id,
			actor_email: auth.user.email ?? null
		});
		if (error) {
			toast.error("Ação salva, mas o histórico falhou: " + error.message);
			return;
		}
		setLogs((prev) => ({
			...prev,
			[id]: []
		}));
		if (openLog === id) loadLogs(id);
	};
	const update = async (id, patch, action) => {
		let reason = null;
		if (action) reason = window.prompt("Motivo desta moderação (opcional, fica no histórico):", "") ?? "";
		const { error } = await supabase.from("testimonials").update(patch).eq("id", id);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("Atualizado.");
		if (action) await logModeration(id, action, reason);
		load();
	};
	const remove = async (id) => {
		if (!confirm("Excluir este depoimento?")) return;
		const { error } = await supabase.from("testimonials").delete().eq("id", id);
		if (error) toast.error(error.message);
		else {
			toast.success("Excluído.");
			load();
		}
	};
	const filteredItems = items.filter((t) => {
		if (statusFilter === "pending" && (t.is_approved || t.is_blocked)) return false;
		if (statusFilter === "approved" && (!t.is_approved || t.is_blocked)) return false;
		if (statusFilter === "blocked" && !t.is_blocked) return false;
		if (bairroFilter !== "all" && (t.bairro || "—") !== bairroFilter) return false;
		if (servicoFilter !== "all" && (t.servico || "—") !== servicoFilter) return false;
		const q = search.trim().toLowerCase();
		if (q) {
			if (![
				t.author_name,
				t.protocol,
				t.servico,
				t.cidade,
				t.bairro,
				t.testimonial_text
			].filter(Boolean).join(" ").toLowerCase().includes(q)) return false;
		}
		return true;
	});
	const bairroOptions = Array.from(new Set(items.map((t) => t.bairro || "—"))).sort();
	const servicoOptions = Array.from(new Set(items.map((t) => t.servico || "—"))).sort();
	const pendingCount = items.filter((t) => !t.is_approved && !t.is_blocked).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Depoimentos — Admin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "noindex,nofollow"
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			className: "container py-8 max-w-5xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
						to: "/admin",
						className: "text-sm text-muted-foreground inline-flex items-center gap-1 hover:text-primary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), " Voltar"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-2xl font-bold mt-1",
						children: "Depoimentos / Prova social"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex items-center gap-1.5 text-xs cursor-pointer border border-border rounded-md px-2.5 py-1.5 hover:bg-muted",
								children: [
									csvBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileUp, { className: "h-3.5 w-3.5" }),
									"Importar CSV",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: ".csv,text/csv",
										hidden: true,
										onChange: (e) => e.target.files?.[0] && importCsv(e.target.files[0])
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								onClick: exportApprovedCsv,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5 mr-1.5" }), " Exportar aprovados"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "sm",
								onClick: load,
								disabled: loading,
								children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" })
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11px] text-muted-foreground -mt-4 mb-4",
					children: [
						"CSV esperado: ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "nome,servico,cidade,bairro,nota,texto,foto" }),
						" (cabeçalho obrigatório). Importados ficam ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "pendentes de aprovação" }),
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-4 mb-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-semibold mb-3 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Novo depoimento"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid sm:grid-cols-2 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Nome do cliente *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: draft.author_name,
									onChange: (e) => setDraft({
										...draft,
										author_name: e.target.value
									}),
									maxLength: 120
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Serviço *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: draft.servico,
									onChange: (e) => setDraft({
										...draft,
										servico: e.target.value
									}),
									maxLength: 120,
									placeholder: "Ex: Reparo TV LED 50''"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Cidade" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: draft.cidade || "",
									onChange: (e) => setDraft({
										...draft,
										cidade: e.target.value
									})
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Bairro" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: draft.bairro || "",
									onChange: (e) => setDraft({
										...draft,
										bairro: e.target.value,
										bairro_slug: slugify(e.target.value)
									})
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Foto do cliente (opcional)" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: draft.photo_url || "",
											onChange: (e) => setDraft({
												...draft,
												photo_url: e.target.value
											}),
											placeholder: "URL ou envie um arquivo →",
											className: "flex-1"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "inline-flex items-center gap-1 text-xs cursor-pointer border border-border rounded-md px-2 py-1.5 hover:bg-muted shrink-0",
											children: [
												uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3.5 w-3.5" }),
												"Enviar",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "file",
													accept: "image/*",
													hidden: true,
													onChange: (e) => handleDraftFile(e.target.files?.[0])
												})
											]
										})]
									}),
									draft.photo_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: draft.photo_url,
										alt: "Pré-visualização",
										className: "mt-2 w-16 h-16 rounded-full object-cover border border-border/50"
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Nota (1-5)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									min: 1,
									max: 5,
									value: draft.rating,
									onChange: (e) => setDraft({
										...draft,
										rating: Math.max(1, Math.min(5, Number(e.target.value) || 5))
									})
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sm:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Texto do depoimento *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										rows: 3,
										value: draft.testimonial_text,
										onChange: (e) => setDraft({
											...draft,
											testimonial_text: e.target.value
										}),
										maxLength: 600
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: draft.is_featured,
										onCheckedChange: (v) => setDraft({
											...draft,
											is_featured: v
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm",
										children: "Destaque"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: draft.is_approved,
										onCheckedChange: (v) => setDraft({
											...draft,
											is_approved: v
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm",
										children: "Aprovado (público)"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "mt-4",
							onClick: create,
							disabled: savingNew,
							children: [savingNew ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4 mr-2" }), "Criar depoimento"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1.5 mb-3",
					children: [
						"all",
						"pending",
						"approved",
						"blocked"
					].map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setStatusFilter(k),
						className: `text-xs rounded-full px-3 py-1 border transition-colors ${statusFilter === k ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary"}`,
						children: [
							k === "all" && `Todos (${items.length})`,
							k === "pending" && `Pendentes (${pendingCount})`,
							k === "approved" && `Aprovados (${items.filter((x) => x.is_approved && !x.is_blocked).length})`,
							k === "blocked" && `Bloqueados (${items.filter((x) => x.is_blocked).length})`
						]
					}, k))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2 sm:grid-cols-3 mb-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: search,
							onChange: (e) => setSearch(e.target.value),
							placeholder: "Buscar por cliente, OS ou texto…",
							className: "h-9 text-sm"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: bairroFilter,
							onChange: (e) => setBairroFilter(e.target.value),
							className: "h-9 rounded-md border border-border bg-background px-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "Todos os bairros"
							}), bairroOptions.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: b,
								children: b
							}, b))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: servicoFilter,
							onChange: (e) => setServicoFilter(e.target.value),
							className: "h-9 rounded-md border border-border bg-background px-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "Todos os serviços"
							}), servicoOptions.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: s,
								children: s
							}, s))]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11px] text-muted-foreground mb-3",
					children: [
						filteredItems.length,
						" de ",
						items.length,
						" depoimentos"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [filteredItems.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						className: "p-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [
								t.photo_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: t.photo_url,
									alt: t.author_name,
									className: "w-12 h-12 rounded-full object-cover border border-border/50 shrink-0"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 mb-1 flex-wrap",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t.author_name }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs text-muted-foreground",
													children: t.servico
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-xs text-muted-foreground",
													children: [
														"• ",
														t.cidade || "—",
														" / ",
														t.bairro || "—"
													]
												}),
												t.protocol && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs rounded bg-muted px-1.5 py-0.5 font-mono",
													children: t.protocol
												}),
												t.source === "avaliacao_pos_atendimento" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `text-xs rounded px-1.5 py-0.5 ${t.publish_authorized ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"}`,
													children: t.publish_authorized ? "Publicação autorizada" : "Sem autorização de publicação"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "inline-flex items-center text-xs",
													children: [...Array(t.rating)].map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3 w-3 fill-secondary text-secondary" }, i))
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: t.testimonial_text
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-3 mt-2 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "inline-flex items-center gap-1.5 cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
														checked: t.is_approved,
														onCheckedChange: (v) => update(t.id, { is_approved: v }, v ? "is_approved_on" : "is_approved_off")
													}), " Aprovado"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "inline-flex items-center gap-1.5 cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
														checked: t.is_featured,
														onCheckedChange: (v) => update(t.id, { is_featured: v })
													}), " Destaque"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "inline-flex items-center gap-1.5 cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
														checked: t.is_published,
														onCheckedChange: (v) => update(t.id, { is_published: v }, v ? "is_published_on" : "is_published_off")
													}), " Publicado"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "inline-flex items-center gap-1.5 cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
														checked: t.is_blocked,
														onCheckedChange: (v) => update(t.id, { is_blocked: v }, v ? "is_blocked_on" : "is_blocked_off")
													}), " Bloqueado"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "inline-flex items-center gap-1 text-xs cursor-pointer border border-border rounded px-1.5 py-0.5 hover:bg-muted",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3 w-3" }),
														" Foto",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "file",
															accept: "image/*",
															hidden: true,
															onChange: (e) => handleRowFile(t.id, e.target.files?.[0])
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => toggleLog(t.id),
													className: "inline-flex items-center gap-1 border border-border rounded px-1.5 py-0.5 hover:bg-muted",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "h-3 w-3" }), " Histórico"]
												}),
												t.protocol && t.is_published && t.is_approved && !t.is_blocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => notifyPublished(t),
													className: "inline-flex items-center gap-1 border border-border rounded px-1.5 py-0.5 hover:bg-muted",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3 w-3" }), " Avisar cliente"]
												})
											]
										}),
										openLog === t.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2 rounded-lg border border-border/60 bg-muted/30 p-2 text-xs space-y-1",
											children: [
												!logs[t.id] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-muted-foreground",
													children: "Carregando histórico…"
												}),
												logs[t.id]?.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-muted-foreground",
													children: "Sem moderações registradas para este depoimento."
												}),
												logs[t.id]?.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: ACTION_LABEL[l.action] || l.action }),
													" ·",
													" ",
													new Date(l.created_at).toLocaleString("pt-BR"),
													" · ",
													l.actor_email || "admin",
													l.reason ? ` · motivo: ${l.reason}` : ""
												] }, l.id))
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									onClick: () => remove(t.id),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4 text-destructive" })
								})
							]
						})
					}, t.id)), !loading && filteredItems.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground text-center py-8",
						children: "Nenhum depoimento neste filtro."
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
	] });
};
var SplitComponent = TestimonialsPanel;
//#endregion
export { SplitComponent as component };
