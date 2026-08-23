import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Cn as ExternalLink, W as Save, _ as Upload, qt as Image } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { n as BAIRRO_SERVICOS } from "./bairroServicos-C8VwjGf5.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-C1lk71_d.mjs";
import { t as Badge } from "./badge-DDdsxPGp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/fotos-bairro-D2O6fHw9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FotosBairroPanel = () => {
	const [overrides, setOverrides] = (0, import_react.useState)({});
	const [filter, setFilter] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(null);
	const load = async () => {
		const { data, error } = await supabase.from("seo_overrides").select("path, og_image").like("path", "/local/%");
		if (error) return toast.error(error.message);
		const map = {};
		for (const o of data ?? []) if (o.og_image) map[o.path] = o.og_image;
		setOverrides(map);
	};
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	const rows = (0, import_react.useMemo)(() => {
		const q = filter.trim().toLowerCase();
		return BAIRRO_SERVICOS.filter((b) => !q || b.path.includes(q) || b.bairro.toLowerCase().includes(q) || b.servicoLabel.toLowerCase().includes(q) || b.cidade.toLowerCase().includes(q));
	}, [filter]);
	const setUrl = (p, url) => setOverrides((o) => ({
		...o,
		[p]: url
	}));
	const save = async (path) => {
		setBusy(path);
		try {
			const og = overrides[path]?.trim() || null;
			const { data: existing } = await supabase.from("seo_overrides").select("id").eq("path", path).maybeSingle();
			if (existing) {
				const { error } = await supabase.from("seo_overrides").update({ og_image: og }).eq("path", path);
				if (error) throw error;
			} else {
				const { error } = await supabase.from("seo_overrides").insert({
					path,
					og_image: og
				});
				if (error) throw error;
			}
			toast.success("Imagem salva — será usada no og:image e schemas no próximo build");
		} catch (e) {
			toast.error(e.message);
		} finally {
			setBusy(null);
		}
	};
	const upload = async (path, file) => {
		setBusy(path);
		try {
			const slug = path.replace(/^\/local\//, "");
			const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
			const key = `bairro-servico/${slug}-${Date.now()}.${ext}`;
			const { error } = await supabase.storage.from("article-assets").upload(key, file, {
				cacheControl: "31536000",
				upsert: true,
				contentType: file.type
			});
			if (error) throw error;
			const { data } = supabase.storage.from("article-assets").getPublicUrl(key);
			setUrl(path, data.publicUrl);
			await save(path);
		} catch (e) {
			toast.error(e.message);
		} finally {
			setBusy(null);
		}
	};
	const filled = Object.values(overrides).filter(Boolean).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container py-8 space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Fotos por bairro×serviço | Admin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "robots",
				content: "noindex,nofollow"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "text-2xl md:text-3xl font-bold flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "h-6 w-6" }), " Fotos por bairro × serviço"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						filled,
						" / ",
						BAIRRO_SERVICOS.length,
						" rotas com imagem dedicada (og:image + LocalBusiness schema)."
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					placeholder: "Filtrar por bairro, serviço, cidade…",
					value: filter,
					onChange: (e) => setFilter(e.target.value),
					className: "max-w-xs"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid md:grid-cols-2 gap-4",
				children: rows.map((bs) => {
					const url = overrides[bs.path] || "";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
						className: "pb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
							className: "text-sm flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								bs.servicoLabel,
								" — ",
								bs.bairro
							] }), url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "default",
								children: "✓"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "secondary",
								children: "vazio"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								bs.cidade,
								" · ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: bs.path })
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "space-y-2",
						children: [
							url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "aspect-[1200/630] bg-muted rounded overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: url,
									alt: `${bs.servicoLabel} ${bs.bairro}`,
									className: "w-full h-full object-cover",
									onError: (e) => e.currentTarget.style.display = "none"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								placeholder: "https://… (1200×630 recomendado)",
								value: url,
								onChange: (e) => setUrl(bs.path, e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "file",
											accept: "image/*",
											className: "hidden",
											onChange: (e) => {
												const f = e.target.files?.[0];
												if (f) upload(bs.path, f);
											}
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "outline",
											asChild: true,
											disabled: busy === bs.path,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3 w-3 mr-1" }), " Upload"] })
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										onClick: () => save(bs.path),
										disabled: busy === bs.path,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-3 w-3 mr-1" }), " Salvar"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "ghost",
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: bs.path,
											target: "_blank",
											rel: "noreferrer",
											children: ["Ver ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3 ml-1" })]
										})
									})
								]
							})
						]
					})] }, bs.path);
				})
			})
		]
	});
};
var SplitComponent = FotosBairroPanel;
//#endregion
export { SplitComponent as component };
