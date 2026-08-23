import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Cn as ExternalLink, Ft as LoaderCircle, Hn as CircleCheck, Jt as ImageOff, Y as RefreshCw, _ as Upload, x as TriangleAlert, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Header } from "./Header-GGPKZsFE.mjs";
import { t as Footer } from "./Footer-CjA3lCNb.mjs";
import { t as invokeFunction } from "./invokeFunction-Dx1VqJ4V.mjs";
import { t as QuizPhotoThumb } from "./QuizPhotoThumb-BvjVvH9z.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/quiz-photos-CqZxzJ0g.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var extractPath = (u) => {
	const m = u.match(/\/quiz-photos\/([^?]+)/);
	return m ? decodeURIComponent(m[1]) : null;
};
var checkUrl = async (url) => {
	try {
		const head = await fetch(url, { method: "HEAD" });
		if (head.status === 404) return "404";
		if (head.ok) return "ok";
		const get = await fetch(url, {
			method: "GET",
			headers: { Range: "bytes=0-0" }
		});
		if (get.status === 404) return "404";
		if (get.ok || get.status === 206) return "ok";
		return "error";
	} catch {
		return "error";
	}
};
var QuizPhotosPanel = () => {
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [items, setItems] = (0, import_react.useState)([]);
	const [status, setStatus] = (0, import_react.useState)({});
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [uploadingFor, setUploadingFor] = (0, import_react.useState)(null);
	const load = async () => {
		setLoading(true);
		const { data, error } = await supabase.from("quiz_submissions").select("id, created_at, servico, nome, photos").order("created_at", { ascending: false }).limit(500);
		if (error) {
			toast.error("Falha ao carregar submissões: " + error.message);
			setLoading(false);
			return;
		}
		const flat = [];
		for (const row of data ?? []) {
			const photos = Array.isArray(row.photos) ? row.photos : [];
			for (const p of photos) if (typeof p?.url === "string") flat.push({
				url: p.url,
				path: p.path ?? extractPath(p.url) ?? void 0,
				name: p.name,
				submission_id: row.id,
				submission_at: row.created_at,
				submission_servico: row.servico ?? null,
				submission_nome: row.nome ?? ""
			});
		}
		setItems(flat);
		setLoading(false);
		for (const it of flat) {
			setStatus((s) => ({
				...s,
				[it.url]: "checking"
			}));
			const path = it.path;
			if (!path) {
				setStatus((s) => ({
					...s,
					[it.url]: "error"
				}));
				continue;
			}
			supabase.storage.from("quiz-photos").createSignedUrl(path, 3600).then(({ data: sd, error: se }) => {
				if (se || !sd?.signedUrl) {
					setStatus((s) => ({
						...s,
						[it.url]: "404"
					}));
					return;
				}
				setItems((arr) => arr.map((x) => x.url === it.url ? {
					...x,
					signedUrl: sd.signedUrl
				} : x));
				checkUrl(sd.signedUrl).then((st) => setStatus((s) => ({
					...s,
					[it.url]: st
				})));
			});
		}
	};
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	const counts = (0, import_react.useMemo)(() => {
		const c = {
			total: items.length,
			ok: 0,
			n404: 0,
			error: 0,
			checking: 0
		};
		for (const it of items) {
			const st = status[it.url];
			if (st === "ok") c.ok++;
			else if (st === "404") c.n404++;
			else if (st === "error") c.error++;
			else c.checking++;
		}
		return c;
	}, [items, status]);
	const visible = (0, import_react.useMemo)(() => {
		if (filter === "all") return items;
		return items.filter((it) => {
			const st = status[it.url];
			if (filter === "ok") return st === "ok";
			if (filter === "404") return st === "404";
			if (filter === "error") return st === "error";
			return true;
		});
	}, [
		items,
		status,
		filter
	]);
	const reupload = async (entry, file) => {
		setUploadingFor(entry.url);
		try {
			const fd = new FormData();
			fd.append("file", file);
			const { data, error } = await invokeFunction("quiz-upload", { body: fd });
			if (error || !data?.url) {
				toast.error("Falha no reupload: " + (error?.message || "sem URL"));
				return;
			}
			const newUrl = data.url;
			const { data: row, error: rErr } = await supabase.from("quiz_submissions").select("photos").eq("id", entry.submission_id).maybeSingle();
			if (rErr || !row) {
				toast.error("Não foi possível ler a submissão original.");
				return;
			}
			const updated = (Array.isArray(row.photos) ? row.photos : []).map((p) => p?.url === entry.url ? {
				...p,
				url: newUrl,
				name: file.name,
				reuploaded_at: (/* @__PURE__ */ new Date()).toISOString()
			} : p);
			const { error: uErr } = await supabase.from("quiz_submissions").update({ photos: updated }).eq("id", entry.submission_id);
			if (uErr) {
				toast.error("Falha ao atualizar a submissão: " + uErr.message);
				return;
			}
			toast.success("Foto reenviada e vinculada à submissão.");
			setItems((arr) => arr.map((it) => it.url === entry.url ? {
				...it,
				url: newUrl,
				name: file.name
			} : it));
			setStatus((s) => {
				const next = { ...s };
				delete next[entry.url];
				next[newUrl] = "checking";
				return next;
			});
			checkUrl(newUrl).then((st) => setStatus((s) => ({
				...s,
				[newUrl]: st
			})));
		} finally {
			setUploadingFor(null);
		}
	};
	const recheckAll = () => {
		items.forEach((it) => {
			setStatus((s) => ({
				...s,
				[it.url]: "checking"
			}));
			checkUrl(it.url).then((st) => setStatus((s) => ({
				...s,
				[it.url]: st
			})));
		});
	};
	const StatusBadge = ({ s }) => {
		if (s === "ok") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-500/10 px-2 py-0.5 rounded-full",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3 w-3" }), " OK (pública)"]
		});
		if (s === "404") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "inline-flex items-center gap-1 text-[11px] font-semibold text-red-700 bg-red-500/10 px-2 py-0.5 rounded-full",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageOff, { className: "h-3 w-3" }), " 404"]
		});
		if (s === "error") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 bg-amber-500/10 px-2 py-0.5 rounded-full",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3 w-3" }), " erro"]
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "inline-flex items-center gap-1 text-[11px] text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3 w-3 animate-spin" }), " checando"]
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Fotos do Quiz | Admin — Mestre dos Serviços" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "robots",
		content: "noindex,nofollow"
	})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1 container py-8 max-w-6xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between flex-wrap gap-2 mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
								to: "/admin",
								className: "text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3 w-3" }), " Voltar ao painel"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-2xl font-bold text-primary mt-1",
								children: "Fotos do Quiz"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: [
									counts.total,
									" foto(s) · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-emerald-700",
										children: [counts.ok, " OK"]
									}),
									" ·",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-red-700",
										children: [counts.n404, " 404"]
									}),
									" ·",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-amber-700",
										children: [counts.error, " erro"]
									}),
									" · ",
									counts.checking,
									" checando"
								]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								onClick: recheckAll,
								className: "gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" }), " Rechecar tudo"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								onClick: load,
								className: "gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" }), " Recarregar"]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2 mb-4",
						children: [
							["all", "Todas"],
							["ok", "Públicas OK"],
							["404", "Quebradas (404)"],
							["error", "Erro/CORS"]
						].map(([k, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setFilter(k),
							className: `px-3 py-1 text-xs rounded-full border ${filter === k ? "bg-primary text-primary-foreground border-primary" : "bg-muted/40 border-border hover:bg-muted"}`,
							children: label
						}, k))
					}),
					loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center justify-center py-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-6 w-6 animate-spin text-primary" })
					}) : visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-muted-foreground py-12",
						children: "Nenhuma foto encontrada para este filtro."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4",
						children: visible.map((it) => {
							const st = status[it.url];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-border rounded-lg p-3 bg-card flex flex-col gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizPhotoThumb, {
										url: it.signedUrl ?? it.url,
										alt: it.name,
										className: "w-full aspect-square rounded-md object-cover bg-muted"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { s: st }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: it.signedUrl ?? it.url,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "text-xs text-primary inline-flex items-center gap-1 hover:underline",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" }), " URL"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] text-muted-foreground leading-tight",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-medium text-foreground truncate",
												children: it.submission_nome || "—"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "truncate",
												children: it.submission_servico || "—"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: new Date(it.submission_at).toLocaleString("pt-BR") })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "file",
											accept: "image/jpeg,image/png,image/webp,image/heic",
											className: "hidden",
											disabled: uploadingFor === it.url,
											onChange: (e) => {
												const f = e.target.files?.[0];
												if (f) reupload(it, f);
												e.currentTarget.value = "";
											}
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `w-full inline-flex items-center justify-center gap-1.5 text-xs font-medium rounded-md border px-2 py-1.5 cursor-pointer ${uploadingFor === it.url ? "bg-muted text-muted-foreground" : "bg-primary/10 border-primary/30 text-primary hover:bg-primary/20"}`,
											children: [uploadingFor === it.url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3.5 w-3.5" }), "Reenviar foto"]
										})]
									})
								]
							}, it.url);
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	})] });
};
var SplitComponent = QuizPhotosPanel;
//#endregion
export { SplitComponent as component };
