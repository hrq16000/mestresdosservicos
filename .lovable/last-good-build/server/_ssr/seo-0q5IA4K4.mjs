import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Cn as ExternalLink, Cr as Activity, Hn as CircleCheck, K as RotateCcw, On as Download, P as ShieldCheck, S as Trash2, Sn as Eye, V as Search, W as Save, Wn as CircleAlert, Xn as ChartColumn, Xt as History, _ as Upload, at as Play, gn as FileExclamationPoint, in as Globe, on as Gauge } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, t as Dialog } from "./dialog-s-1huv4W.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Header } from "./Header-GGPKZsFE.mjs";
import { t as Footer } from "./Footer-CjA3lCNb.mjs";
import { t as invokeFunction } from "./invokeFunction-Dx1VqJ4V.mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-C1lk71_d.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-B4ZFfXyf.mjs";
import { t as Badge } from "./badge-DDdsxPGp.mjs";
import { t as PRERENDER_ROUTES } from "./routesManifest-DOQp5X_v.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/seo-0q5IA4K4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var GSC = `https://search.google.com/search-console?resource_id=sc-domain%3Amestredosservicos.com.br`;
var SITEMAPS = [
	"/sitemap-index.xml",
	"/sitemap-services.xml",
	"/sitemap-locations.xml",
	"/sitemap-neighborhoods.xml",
	"/sitemap-blog.xml",
	"/sitemap-tecnicos.xml",
	"/sitemap-eletronicos.xml",
	"/sitemap-construcao.xml",
	"/sitemap-premium.xml"
];
var CHECKLIST = [
	{
		label: "Re-enviar sitemap-index.xml no Search Console",
		gsc: `${GSC}&id=sitemaps`
	},
	{
		label: "Verificar Cobertura: páginas indexadas vs descobertas",
		gsc: `${GSC}&id=indexing`
	},
	{
		label: "Conferir Core Web Vitals (LCP, INP, CLS)",
		gsc: `${GSC}&id=core-web-vitals`
	},
	{
		label: "Monitorar Discover - cliques e impressões",
		gsc: `${GSC}&id=discover`
	},
	{
		label: "Validar Rich Results: Article, FAQ, LocalBusiness",
		gsc: "https://search.google.com/test/rich-results?url=" + encodeURIComponent(SITE)
	},
	{
		label: "Conferir cobertura mobile (mobile-first index)",
		gsc: `${GSC}&id=mobile-usability`
	}
];
var SeoPanel = () => {
	const [sitemaps, setSitemaps] = (0, import_react.useState)({});
	const [overrides, setOverrides] = (0, import_react.useState)({});
	const [filter, setFilter] = (0, import_react.useState)("");
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [draft, setDraft] = (0, import_react.useState)({});
	const [validation, setValidation] = (0, import_react.useState)(null);
	const [validating, setValidating] = (0, import_react.useState)(false);
	const [lhRuns, setLhRuns] = (0, import_react.useState)([]);
	const [lhBusy, setLhBusy] = (0, import_react.useState)(false);
	const [versions, setVersions] = (0, import_react.useState)([]);
	const [historyPath, setHistoryPath] = (0, import_react.useState)(null);
	const [buildReport, setBuildReport] = (0, import_react.useState)(null);
	const [inspectPath, setInspectPath] = (0, import_react.useState)(null);
	const [inspectLhBusy, setInspectLhBusy] = (0, import_react.useState)(false);
	const [resourceCheck, setResourceCheck] = (0, import_react.useState)({
		busy: false,
		results: []
	});
	(0, import_react.useEffect)(() => {
		SITEMAPS.forEach((p) => {
			setSitemaps((s) => ({
				...s,
				[p]: "loading"
			}));
			fetch(p, { method: "HEAD" }).then((r) => setSitemaps((s) => ({
				...s,
				[p]: r.ok ? "ok" : "fail"
			}))).catch(() => setSitemaps((s) => ({
				...s,
				[p]: "fail"
			})));
		});
	}, []);
	const loadOverrides = (0, import_react.useCallback)(async () => {
		const { data } = await supabase.from("seo_overrides").select("*");
		if (data) {
			const map = {};
			for (const r of data) map[r.path] = r;
			setOverrides(map);
		}
	}, []);
	const loadLighthouse = (0, import_react.useCallback)(async () => {
		const { data } = await supabase.from("lighthouse_runs").select("*").order("created_at", { ascending: false }).limit(50);
		if (data) setLhRuns(data);
	}, []);
	const loadBuildReport = (0, import_react.useCallback)(async () => {
		const { data } = await supabase.from("seo_validation_reports").select("*").order("created_at", { ascending: false }).limit(1);
		if (data && data.length) {
			const r = data[0];
			setBuildReport({
				createdAt: r.created_at,
				totalRoutes: r.total_routes,
				totalSchemas: r.total_schemas,
				errors: r.errors_count,
				warnings: r.warnings_count,
				issues: r.issues,
				source: "db"
			});
			return;
		}
		try {
			const r = await fetch("/seo-validation-report.json", { cache: "no-store" });
			if (r.ok) {
				const j = await r.json();
				setBuildReport({
					createdAt: j.generatedAt,
					totalRoutes: j.totalRoutes,
					totalSchemas: j.totalSchemas,
					errors: j.issues.filter((i) => i.level === "error").length,
					warnings: j.issues.filter((i) => i.level === "warn").length,
					issues: j.issues,
					source: "build-json"
				});
			}
		} catch {}
	}, []);
	(0, import_react.useEffect)(() => {
		loadOverrides();
		loadLighthouse();
		loadBuildReport();
	}, [
		loadOverrides,
		loadLighthouse,
		loadBuildReport
	]);
	const pingIndexNow = async (paths) => {
		try {
			await supabase.functions.invoke("indexnow-ping", { body: { paths } });
		} catch (e) {
			console.warn("IndexNow ping failed", e);
		}
	};
	const openHistory = async (path) => {
		setHistoryPath(path);
		const { data } = await supabase.from("seo_override_versions").select("*").eq("path", path).order("changed_at", { ascending: false }).limit(20);
		setVersions(data ?? []);
	};
	const revertTo = async (v) => {
		const payload = {
			path: v.path,
			title: v.title,
			description: v.description,
			keywords: v.keywords,
			og_image: v.og_image
		};
		const { error } = await supabase.from("seo_overrides").upsert(payload, { onConflict: "path" });
		if (error) return toast.error(error.message);
		toast.success("Versão restaurada.");
		pingIndexNow([v.path]);
		loadOverrides();
		openHistory(v.path);
	};
	const startEdit = (path) => {
		setEditing(path);
		const o = overrides[path];
		const fallback = PRERENDER_ROUTES.find((r) => r.path === path);
		setDraft({
			path,
			title: o?.title ?? fallback?.title ?? "",
			description: o?.description ?? fallback?.description ?? "",
			keywords: o?.keywords ?? fallback?.keywords ?? "",
			og_image: o?.og_image ?? fallback?.ogImage ?? ""
		});
	};
	const saveDraft = async () => {
		if (!editing) return;
		const payload = {
			path: editing,
			title: draft.title?.trim() || null,
			description: draft.description?.trim() || null,
			keywords: draft.keywords?.trim() || null,
			og_image: draft.og_image?.trim() || null
		};
		const { error } = await supabase.from("seo_overrides").upsert(payload, { onConflict: "path" });
		if (error) toast.error("Falha ao salvar: " + error.message);
		else {
			toast.success("Override salvo. Aplicado no próximo build.");
			pingIndexNow([editing]);
			setEditing(null);
			loadOverrides();
		}
	};
	const removeOverride = async (path) => {
		const { error } = await supabase.from("seo_overrides").delete().eq("path", path);
		if (error) toast.error(error.message);
		else {
			toast.success("Override removido.");
			pingIndexNow([path]);
			loadOverrides();
		}
	};
	const approveRoute = async (path) => {
		const route = PRERENDER_ROUTES.find((r) => r.path === path);
		if (!route) return;
		const o = overrides[path];
		const { data: ses } = await supabase.auth.getUser();
		const payload = {
			path,
			title: o?.title ?? route.title,
			description: o?.description ?? route.description,
			keywords: o?.keywords ?? route.keywords ?? null,
			og_image: o?.og_image ?? route.ogImage ?? null,
			approved_at: (/* @__PURE__ */ new Date()).toISOString(),
			approved_by: ses.user?.id ?? null
		};
		const { error } = await supabase.from("seo_overrides").upsert(payload, { onConflict: "path" });
		if (error) return toast.error(error.message);
		toast.success("Metadados aprovados e travados para o build.");
		loadOverrides();
	};
	const unapproveRoute = async (path) => {
		const { error } = await supabase.from("seo_overrides").update({
			approved_at: null,
			approved_by: null
		}).eq("path", path);
		if (error) return toast.error(error.message);
		toast.success("Aprovação removida.");
		loadOverrides();
	};
	const approveAllValid = async () => {
		const errPaths = new Set((validation ?? []).filter((i) => i.level === "error").map((i) => i.path));
		const targets = PRERENDER_ROUTES.filter((r) => !errPaths.has(r.path) && !overrides[r.path]?.approved_at);
		if (!targets.length) return toast.message("Nada a aprovar (rode a validação primeiro).");
		const { data: ses } = await supabase.auth.getUser();
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const payload = targets.map((r) => {
			const o = overrides[r.path];
			return {
				path: r.path,
				title: o?.title ?? r.title,
				description: o?.description ?? r.description,
				keywords: o?.keywords ?? r.keywords ?? null,
				og_image: o?.og_image ?? r.ogImage ?? null,
				approved_at: now,
				approved_by: ses.user?.id ?? null
			};
		});
		const { error } = await supabase.from("seo_overrides").upsert(payload, { onConflict: "path" });
		if (error) return toast.error(error.message);
		toast.success(`${payload.length} rota(s) aprovada(s).`);
		loadOverrides();
	};
	const runLighthouseFor = async (path) => {
		setInspectLhBusy(true);
		try {
			const url = `${SITE}${path === "/" ? "" : path}`;
			const { error } = await invokeFunction("lighthouse-run", { body: {
				urls: [url],
				strategy: "mobile"
			} });
			if (error) throw error;
			toast.success("Lighthouse executado para esta rota.");
			await loadLighthouse();
		} catch (e) {
			toast.error("Falha: " + e.message);
		} finally {
			setInspectLhBusy(false);
		}
	};
	const exportCsv = () => {
		const header = "path,title,description,keywords,og_image";
		const esc = (v) => v == null ? "" : `"${String(v).replace(/"/g, "\"\"")}"`;
		const csv = [header, ...PRERENDER_ROUTES.map((r) => {
			const o = overrides[r.path];
			return [
				r.path,
				o?.title ?? "",
				o?.description ?? "",
				o?.keywords ?? "",
				o?.og_image ?? ""
			].map(esc).join(",");
		})].join("\n");
		const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `seo-overrides-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
		a.click();
		URL.revokeObjectURL(url);
	};
	const importCsv = async (file) => {
		const lines = (await file.text()).split(/\r?\n/).filter(Boolean);
		if (!lines.length) return toast.error("CSV vazio");
		const parseRow = (line) => {
			const out = [];
			let cur = "";
			let inQ = false;
			for (let i = 0; i < line.length; i++) {
				const c = line[i];
				if (inQ) if (c === "\"" && line[i + 1] === "\"") {
					cur += "\"";
					i++;
				} else if (c === "\"") inQ = false;
				else cur += c;
				else if (c === ",") {
					out.push(cur);
					cur = "";
				} else if (c === "\"") inQ = true;
				else cur += c;
			}
			out.push(cur);
			return out;
		};
		const header = parseRow(lines[0]).map((h) => h.trim().toLowerCase());
		const idx = (k) => header.indexOf(k);
		const iPath = idx("path");
		if (iPath < 0) return toast.error("CSV precisa de coluna 'path'");
		const iTitle = idx("title"), iDesc = idx("description"), iKw = idx("keywords"), iOg = idx("og_image");
		const payload = lines.slice(1).map(parseRow).filter((r) => r[iPath]?.trim()).map((r) => ({
			path: r[iPath].trim(),
			title: iTitle >= 0 ? r[iTitle]?.trim() || null : null,
			description: iDesc >= 0 ? r[iDesc]?.trim() || null : null,
			keywords: iKw >= 0 ? r[iKw]?.trim() || null : null,
			og_image: iOg >= 0 ? r[iOg]?.trim() || null : null
		})).filter((p) => p.title || p.description || p.keywords || p.og_image);
		if (!payload.length) return toast.error("Nenhuma linha com conteúdo para importar");
		const { error } = await supabase.from("seo_overrides").upsert(payload, { onConflict: "path" });
		if (error) return toast.error(error.message);
		toast.success(`${payload.length} override(s) importado(s)`);
		pingIndexNow(payload.map((p) => p.path));
		loadOverrides();
	};
	const runValidation = () => {
		setValidating(true);
		const issues = [];
		const REQUIRED = {
			Article: [
				"headline",
				"image",
				"datePublished",
				"author"
			],
			FAQPage: ["mainEntity"],
			BreadcrumbList: ["itemListElement"],
			LocalBusiness: [
				"name",
				"address",
				"telephone"
			],
			Service: ["name", "provider"]
		};
		for (const route of PRERENDER_ROUTES) {
			const o = overrides[route.path];
			const title = o?.title || route.title;
			const desc = o?.description || route.description;
			if (!title || title.length < 10) issues.push({
				path: route.path,
				type: "meta",
				level: "error",
				message: "title curto"
			});
			if (title && title.length > 70) issues.push({
				path: route.path,
				type: "meta",
				level: "warn",
				message: `title ${title.length} chars`
			});
			if (!desc || desc.length < 50) issues.push({
				path: route.path,
				type: "meta",
				level: "error",
				message: "description curta"
			});
			if (desc && desc.length > 165) issues.push({
				path: route.path,
				type: "meta",
				level: "warn",
				message: `description ${desc.length} chars`
			});
			for (const schema of route.schemas ?? []) {
				const ts = schema["@type"];
				const types = Array.isArray(ts) ? ts : ts ? [ts] : [];
				for (const t of types) for (const f of REQUIRED[t] ?? []) {
					const v = schema[f];
					if (v == null || Array.isArray(v) && v.length === 0) issues.push({
						path: route.path,
						type: t,
						level: "error",
						message: `falta "${f}"`
					});
				}
			}
		}
		setValidation(issues);
		setValidating(false);
		const errs = issues.filter((i) => i.level === "error").length;
		if (errs === 0) toast.success(`Validação OK (${issues.length} avisos)`);
		else toast.error(`${errs} erro(s) de schema encontrados`);
	};
	const runLighthouse = async () => {
		setLhBusy(true);
		try {
			const { data, error } = await invokeFunction("lighthouse-run", { body: { strategy: "mobile" } });
			if (error) throw error;
			toast.success(`Lighthouse executado em ${data?.results?.length ?? 0} URL(s)`);
			loadLighthouse();
		} catch (e) {
			toast.error("Falha: " + e.message);
		} finally {
			setLhBusy(false);
		}
	};
	const stats = (0, import_react.useMemo)(() => {
		return {
			total: PRERENDER_ROUTES.length,
			blog: PRERENDER_ROUTES.filter((r) => r.path.startsWith("/blog/")).length,
			bairros: PRERENDER_ROUTES.filter((r) => r.path.startsWith("/bairro/") || r.path.includes("-curitiba") || r.path.includes("-sao-jose") || r.path.includes("-pinhais") || r.path.includes("-colombo") || r.path.includes("-araucaria") || r.path.includes("-campo-largo")).length
		};
	}, []);
	const filteredRoutes = (0, import_react.useMemo)(() => PRERENDER_ROUTES.filter((r) => !filter || r.path.toLowerCase().includes(filter.toLowerCase()) || r.title.toLowerCase().includes(filter.toLowerCase())), [filter]);
	const lhByUrl = (0, import_react.useMemo)(() => {
		const m = {};
		for (const r of lhRuns) (m[r.url] ??= []).push(r);
		return m;
	}, [lhRuns]);
	const lhSuggestions = (lh) => {
		const out = [];
		const lcp = Number(lh.lcp_ms ?? 0);
		if (lcp) if (lcp <= 2500) out.push({
			metric: "LCP",
			level: "ok",
			tip: `Bom (${Math.round(lcp)}ms ≤ 2500ms).`
		});
		else if (lcp <= 4e3) out.push({
			metric: "LCP",
			level: "warn",
			tip: `Atenção (${Math.round(lcp)}ms). Pré-carregue a imagem do hero (rel=preload), use WebP/AVIF e width/height explícitos.`
		});
		else out.push({
			metric: "LCP",
			level: "bad",
			tip: `Crítico (${Math.round(lcp)}ms). Reduza tamanho da imagem hero, use fetchpriority="high", remova fontes web bloqueantes.`
		});
		const inp = Number(lh.inp_ms ?? 0);
		if (inp) if (inp <= 200) out.push({
			metric: "INP",
			level: "ok",
			tip: `Bom (${Math.round(inp)}ms ≤ 200ms).`
		});
		else if (inp <= 500) out.push({
			metric: "INP",
			level: "warn",
			tip: `Atenção (${Math.round(inp)}ms). Quebre tarefas longas em setTimeout/requestIdleCallback, evite re-renders globais.`
		});
		else out.push({
			metric: "INP",
			level: "bad",
			tip: `Crítico (${Math.round(inp)}ms). Reduza JS de terceiros, use code-splitting e React.memo nos componentes pesados.`
		});
		const cls = Number(lh.cls ?? 0);
		if (cls != null) if (cls <= .1) out.push({
			metric: "CLS",
			level: "ok",
			tip: `Bom (${cls.toFixed(3)} ≤ 0.1).`
		});
		else if (cls <= .25) out.push({
			metric: "CLS",
			level: "warn",
			tip: `Atenção (${cls.toFixed(3)}). Defina width/height em <img> e reserve espaço para anúncios/embeds.`
		});
		else out.push({
			metric: "CLS",
			level: "bad",
			tip: `Crítico (${cls.toFixed(3)}). Fontes web sem font-display:swap e imagens sem dimensão são as causas mais comuns.`
		});
		const perf = Number(lh.performance_score ?? 0);
		if (perf) if (perf >= 90) out.push({
			metric: "Performance",
			level: "ok",
			tip: `Excelente (${Math.round(perf)}).`
		});
		else if (perf >= 50) out.push({
			metric: "Performance",
			level: "warn",
			tip: `Pode melhorar (${Math.round(perf)}). Comprima imagens, faça tree-shaking e ative HTTP/2.`
		});
		else out.push({
			metric: "Performance",
			level: "bad",
			tip: `Baixo (${Math.round(perf)}). Audite bundle, JS de terceiros e cache de imagens.`
		});
		const seo = Number(lh.seo_score ?? 0);
		if (seo) if (seo >= 95) out.push({
			metric: "SEO",
			level: "ok",
			tip: `Excelente (${Math.round(seo)}).`
		});
		else if (seo >= 80) out.push({
			metric: "SEO",
			level: "warn",
			tip: `Verifique meta description, canonical e títulos.`
		});
		else out.push({
			metric: "SEO",
			level: "bad",
			tip: `Baixo. Confira robots, links internos, headings e descrições.`
		});
		return out;
	};
	const exportInspectorCsv = (path) => {
		const route = PRERENDER_ROUTES.find((r) => r.path === path);
		if (!route) return;
		const o = overrides[path];
		const fullUrl = `${SITE}${path === "/" ? "" : path}`;
		const lh = lhRuns.find((r) => r.url === fullUrl);
		const rows = [
			["campo", "valor"],
			["path", path],
			["url", fullUrl],
			["title", o?.title || route.title],
			["description", o?.description || route.description],
			["og_image", o?.og_image || route.ogImage || ""],
			["schemas", String(route.schemas?.length ?? 0)],
			["lh_performance", String(lh?.performance_score ?? "")],
			["lh_seo", String(lh?.seo_score ?? "")],
			["lh_lcp_ms", String(lh?.lcp_ms ?? "")],
			["lh_inp_ms", String(lh?.inp_ms ?? "")],
			["lh_cls", String(lh?.cls ?? "")]
		];
		const esc = (v) => `"${v.replace(/"/g, "\"\"")}"`;
		const csv = rows.map((r) => r.map(esc).join(",")).join("\n");
		const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `seo-${path.replace(/\//g, "_") || "root"}.csv`;
		a.click();
		URL.revokeObjectURL(url);
	};
	const exportInspectorPdf = (path) => {
		const route = PRERENDER_ROUTES.find((r) => r.path === path);
		if (!route) return;
		const o = overrides[path];
		const fullUrl = `${SITE}${path === "/" ? "" : path}`;
		const lh = lhRuns.find((r) => r.url === fullUrl);
		const html = `<!doctype html><html><head><meta charset="utf-8"><title>SEO ${path}</title>
      <style>body{font-family:system-ui;padding:24px;color:#111}h1{margin:0 0 4px}h2{margin-top:24px;border-bottom:1px solid #ddd;padding-bottom:4px}pre{background:#f5f5f5;padding:12px;border-radius:6px;overflow:auto;font-size:11px}.k{color:#666;font-size:12px}.row{margin:4px 0}.bad{color:#b00020}.warn{color:#b45309}.ok{color:#15803d}</style></head>
      <body>
        <h1>Inspetor SEO</h1><div class="k">${fullUrl}</div>
        <h2>Metadados</h2>
        <div class="row"><b>Title:</b> ${(o?.title || route.title).replace(/</g, "&lt;")}</div>
        <div class="row"><b>Description:</b> ${(o?.description || route.description).replace(/</g, "&lt;")}</div>
        <div class="row"><b>OG image:</b> ${o?.og_image || route.ogImage || "—"}</div>
        <h2>Lighthouse</h2>
        ${lh ? `
          <div class="row">Performance: ${lh.performance_score} | SEO: ${lh.seo_score}</div>
          <div class="row">LCP: ${lh.lcp_ms}ms | INP: ${lh.inp_ms}ms | CLS: ${lh.cls}</div>
          ${lhSuggestions(lh).map((s) => `<div class="row ${s.level}"><b>${s.metric}:</b> ${s.tip}</div>`).join("")}
        ` : "<div>Sem execução de Lighthouse.</div>"}
        <h2>JSON-LD (${route.schemas?.length ?? 0})</h2>
        ${(route.schemas ?? []).map((s) => `<pre>${JSON.stringify(s, null, 2).replace(/</g, "&lt;")}</pre>`).join("")}
      </body></html>`;
		const w = window.open("", "_blank");
		if (!w) return toast.error("Pop-up bloqueado");
		w.document.write(html);
		w.document.close();
		setTimeout(() => w.print(), 400);
	};
	const exportInspectorJson = (path) => {
		const route = PRERENDER_ROUTES.find((r) => r.path === path);
		if (!route) return;
		const o = overrides[path];
		const fullUrl = `${SITE}${path === "/" ? "" : path}`;
		const lh = lhRuns.find((r) => r.url === fullUrl);
		const payload = {
			generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
			route: {
				path,
				url: fullUrl,
				title: o?.title || route.title,
				description: o?.description || route.description,
				keywords: route.keywords ?? null,
				ogImage: o?.og_image || route.ogImage || null,
				ogType: route.ogType ?? "website"
			},
			override: o ?? null,
			schemas: route.schemas ?? [],
			lighthouse: lh ?? null
		};
		const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `seo-${path.replace(/\//g, "_") || "root"}.json`;
		a.click();
		URL.revokeObjectURL(url);
		toast.success("JSON-LD + metadados exportados");
	};
	const checkResources = async (path) => {
		setResourceCheck({
			busy: true,
			results: []
		});
		const route = PRERENDER_ROUTES.find((r) => r.path === path);
		const fullUrl = `${SITE}${path === "/" ? "" : path}`;
		const ogImage = overrides[path]?.og_image || route?.ogImage || `${SITE}/og-image.jpg`;
		const schemaImages = [];
		for (const s of route?.schemas ?? []) {
			const matches = JSON.stringify(s).match(/https?:\/\/[^"\s]+\.(?:jpg|jpeg|png|webp|avif|svg)/gi) ?? [];
			schemaImages.push(...matches);
		}
		const results = [];
		let html = "";
		try {
			const r = await fetch(fullUrl, {
				method: "GET",
				mode: "cors",
				cache: "no-store"
			});
			results.push({
				url: fullUrl,
				type: "page",
				ok: r.ok,
				status: r.status
			});
			if (r.ok) html = await r.text();
		} catch {
			results.push({
				url: fullUrl,
				type: "page",
				ok: null,
				error: "CORS/offline"
			});
		}
		const pageImages = [];
		const pageScripts = [];
		const pageLinks = [];
		if (html) try {
			const doc = new DOMParser().parseFromString(html, "text/html");
			doc.querySelectorAll("img[src]").forEach((el) => {
				const u = el.getAttribute("src");
				if (u && !u.startsWith("data:")) pageImages.push(new URL(u, fullUrl).href);
			});
			doc.querySelectorAll("script[src]").forEach((el) => {
				const u = el.getAttribute("src");
				if (u) pageScripts.push(new URL(u, fullUrl).href);
			});
			doc.querySelectorAll("a[href]").forEach((el) => {
				const u = el.getAttribute("href");
				if (!u) return;
				if (u.startsWith("#") || u.startsWith("mailto:") || u.startsWith("tel:") || u.startsWith("whatsapp:") || u.startsWith("javascript:")) return;
				try {
					const abs = new URL(u, fullUrl).href;
					if (abs.startsWith(SITE) || abs.startsWith(window.location.origin)) pageLinks.push(abs);
				} catch {}
			});
		} catch {
			results.push({
				url: fullUrl,
				type: "page",
				ok: false,
				error: "parse HTML falhou"
			});
		}
		const imageUrls = Array.from(/* @__PURE__ */ new Set([
			ogImage,
			...schemaImages,
			...pageImages
		]));
		await Promise.all(imageUrls.map((u) => new Promise((resolve) => {
			const img = new Image();
			const t = setTimeout(() => {
				results.push({
					url: u,
					type: "image",
					ok: false,
					error: "timeout"
				});
				resolve();
			}, 8e3);
			img.onload = () => {
				clearTimeout(t);
				results.push({
					url: u,
					type: "image",
					ok: true
				});
				resolve();
			};
			img.onerror = () => {
				clearTimeout(t);
				results.push({
					url: u,
					type: "image",
					ok: false,
					error: "load error"
				});
				resolve();
			};
			img.src = u;
		})));
		const scriptUrls = Array.from(new Set(pageScripts));
		await Promise.all(scriptUrls.map(async (u) => {
			try {
				const r = await fetch(u, {
					method: "HEAD",
					mode: "no-cors",
					cache: "no-store"
				});
				results.push({
					url: u,
					type: "script",
					ok: r.type === "opaque" ? true : r.ok,
					status: r.status || void 0
				});
			} catch {
				results.push({
					url: u,
					type: "script",
					ok: false,
					error: "load error"
				});
			}
		}));
		const uniqueLinks = Array.from(new Set(pageLinks)).slice(0, 30);
		await Promise.all(uniqueLinks.map(async (u) => {
			try {
				const r = await fetch(u, {
					method: "HEAD",
					cache: "no-store"
				});
				results.push({
					url: u,
					type: "page",
					ok: r.ok,
					status: r.status
				});
			} catch {
				results.push({
					url: u,
					type: "page",
					ok: null,
					error: "CORS/offline"
				});
			}
		}));
		setResourceCheck({
			busy: false,
			results
		});
		const broken = results.filter((r) => r.ok === false).length;
		const total = results.length;
		if (broken === 0) toast.success(`Recursos OK (${total} verificados)`);
		else toast.error(`${broken}/${total} recurso(s) com problema`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Painel SEO | Mestre dos Serviços" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "noindex, nofollow"
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			className: "container mx-auto px-4 py-10 space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
						to: "/admin",
						className: "text-sm text-muted-foreground hover:underline",
						children: "← Voltar ao painel"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl font-bold mt-2",
						children: "Painel SEO & Discover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground",
						children: "Editor de metadados, validação JSON-LD, sitemaps automáticos e Core Web Vitals."
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 md:grid-cols-3 gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
							className: "text-sm flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "h-4 w-4" }), "Rotas pré-renderizadas"]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							className: "text-3xl font-bold",
							children: stats.total
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
							className: "text-sm flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4" }), "Artigos do blog"]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							className: "text-3xl font-bold",
							children: stats.blog
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
							className: "text-sm flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "h-4 w-4" }), "Páginas locais (cidades/bairros)"]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							className: "text-3xl font-bold",
							children: stats.bairros
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
					defaultValue: "editor",
					className: "w-full",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
							className: "grid w-full grid-cols-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "editor",
									children: "Editor"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "validation",
									children: "Validação"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "build-report",
									children: "Relatório Build"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "lighthouse",
									children: "CWV / Lighthouse"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "sitemaps",
									children: "Sitemaps"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
							value: "editor",
							className: "space-y-4 pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Editor de title & meta description" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Personalize SEO de qualquer rota. Aplicado na próxima build (pré-render)."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												variant: "outline",
												onClick: exportCsv,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4 mr-1" }), "Exportar CSV"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "sm",
												variant: "outline",
												asChild: true,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "cursor-pointer",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-4 w-4 mr-1" }),
														"Importar CSV",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "file",
															accept: ".csv,text/csv",
															className: "hidden",
															onChange: (e) => {
																const f = e.target.files?.[0];
																if (f) importCsv(f);
																e.currentTarget.value = "";
															}
														})
													]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												variant: "default",
												onClick: approveAllValid,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 mr-1" }), "Aprovar todos válidos"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs text-muted-foreground self-center",
												children: [
													"Aprovados: ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: Object.values(overrides).filter((o) => o.approved_at).length }),
													"/",
													PRERENDER_ROUTES.length
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-muted-foreground self-center",
												children: "Edite em massa no Excel/Sheets. Linhas com path existente sobrescrevem; campos vazios mantêm o anterior do manifesto."
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										placeholder: "Filtrar por path ou título...",
										value: filter,
										onChange: (e) => setFilter(e.target.value)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "max-h-[500px] overflow-y-auto space-y-1 border rounded-md",
										children: filteredRoutes.map((r) => {
											const has = !!overrides[r.path];
											const approved = !!overrides[r.path]?.approved_at;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2 px-3 py-2 border-b last:border-0 hover:bg-accent/50",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex-1 min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-sm font-mono truncate",
															children: r.path
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-xs text-muted-foreground truncate",
															children: overrides[r.path]?.title || r.title
														})]
													}),
													has && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
														variant: "secondary",
														children: "custom"
													}),
													approved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
														className: "bg-green-600 text-white hover:bg-green-700",
														children: "aprovado"
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
														variant: "outline",
														children: "pendente"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "sm",
														variant: "outline",
														onClick: () => startEdit(r.path),
														children: "Editar"
													}),
													approved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "sm",
														variant: "ghost",
														onClick: () => unapproveRoute(r.path),
														title: "Remover aprovação",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" })
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "sm",
														variant: "ghost",
														onClick: () => approveRoute(r.path),
														title: "Aprovar metadados",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-green-600" })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "sm",
														variant: "ghost",
														onClick: () => setInspectPath(r.path),
														title: "Inspecionar SEO",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "sm",
														variant: "ghost",
														onClick: () => openHistory(r.path),
														title: "Histórico",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "h-4 w-4" })
													}),
													has && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "sm",
														variant: "ghost",
														onClick: () => removeOverride(r.path),
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
													})
												]
											}, r.path);
										})
									})
								]
							})] }), editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
								className: "text-base",
								children: ["Editar: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: editing })]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-medium",
											children: "Title (~60 chars)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: draft.title ?? "",
											maxLength: 80,
											onChange: (e) => setDraft((d) => ({
												...d,
												title: e.target.value
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-muted-foreground mt-1",
											children: [(draft.title || "").length, " chars"]
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-medium",
											children: "Meta description (~155 chars)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
											value: draft.description ?? "",
											maxLength: 200,
											onChange: (e) => setDraft((d) => ({
												...d,
												description: e.target.value
											}))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-muted-foreground mt-1",
											children: [(draft.description || "").length, " chars"]
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium",
										children: "Keywords (opcional)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: draft.keywords ?? "",
										onChange: (e) => setDraft((d) => ({
											...d,
											keywords: e.target.value
										}))
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium",
										children: "OG image URL (1200x630, JPG/WebP real)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: draft.og_image ?? "",
										onChange: (e) => setDraft((d) => ({
											...d,
											og_image: e.target.value
										}))
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											onClick: saveDraft,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4 mr-1" }), "Salvar"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											onClick: () => setEditing(null),
											children: "Cancelar"
										})]
									})
								]
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "validation",
							className: "space-y-4 pt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
								className: "flex flex-row items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Validação JSON-LD & Rich Results" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Valida campos obrigatórios de Article, FAQPage, LocalBusiness, Service, BreadcrumbList."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									onClick: runValidation,
									disabled: validating,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4 mr-1" }), "Rodar validação"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [
								validation === null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Clique em \"Rodar validação\" para iniciar."
								}),
								validation && validation.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-green-600",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5" }), "Todos os schemas válidos."]
								}),
								validation && validation.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-1 max-h-[500px] overflow-y-auto",
									children: validation.map((i, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-2 text-sm border-b py-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileExclamationPoint, { className: "h-4 w-4 mt-0.5 shrink-0 " + (i.level === "error" ? "text-destructive" : "text-amber-500") }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
												className: "text-xs",
												children: i.path
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-muted-foreground",
												children: i.type
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs",
												children: i.message
											})
										]
									}, idx))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 text-xs text-muted-foreground",
									children: [
										"Para validação oficial, use o ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											className: "underline",
											target: "_blank",
											rel: "noreferrer",
											href: "https://search.google.com/test/rich-results",
											children: "Rich Results Test"
										}),
										" com a URL de uma rota pré-renderizada."
									]
								})
							] })] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "build-report",
							className: "space-y-4 pt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
								className: "flex flex-row items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Relatório de validação do último build" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Gerado automaticamente pelo plugin de prerender. Corrija erros antes de publicar."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "sm",
									onClick: loadBuildReport,
									children: "Atualizar"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [!buildReport && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Nenhum relatório encontrado. Faça um deploy/build para gerá-lo."
							}), buildReport && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 md:grid-cols-4 gap-3 text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "border rounded p-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs text-muted-foreground",
													children: "Rotas"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-2xl font-bold",
													children: buildReport.totalRoutes
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "border rounded p-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs text-muted-foreground",
													children: "Schemas"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-2xl font-bold",
													children: buildReport.totalSchemas
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "border rounded p-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs text-muted-foreground",
													children: "Erros"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: `text-2xl font-bold ${buildReport.errors > 0 ? "text-destructive" : "text-green-600"}`,
													children: buildReport.errors
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "border rounded p-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs text-muted-foreground",
													children: "Avisos"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-2xl font-bold text-amber-600",
													children: buildReport.warnings
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-muted-foreground",
										children: [
											"Gerado em ",
											new Date(buildReport.createdAt).toLocaleString("pt-BR"),
											" (",
											buildReport.source,
											")"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "max-h-[480px] overflow-y-auto space-y-1",
										children: [buildReport.issues.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-green-600 text-sm flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), "Sem problemas detectados."]
										}), buildReport.issues.map((i, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-2 text-xs border-b py-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileExclamationPoint, { className: `h-4 w-4 mt-0.5 shrink-0 ${i.level === "error" ? "text-destructive" : "text-amber-500"}` }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
													className: "font-mono",
													children: i.path
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground",
													children: i.type
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: i.message })
											]
										}, idx))]
									})
								]
							})] })] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "lighthouse",
							className: "space-y-4 pt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
								className: "flex flex-row items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "h-5 w-5" }), "Core Web Vitals (PageSpeed Insights)"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Captura LCP, INP, CLS e Performance/SEO score sem precisar do Search Console."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									onClick: runLighthouse,
									disabled: lhBusy,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4 mr-1" }), lhBusy ? "Rodando..." : "Rodar agora"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "space-y-4",
								children: [
									Object.keys(lhByUrl).length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Sem execuções ainda."
									}),
									Object.entries(lhByUrl).map(([url, runs]) => {
										const latest = runs[0];
										const prev = runs[1];
										const delta = (n) => prev && latest[n] != null && prev[n] != null ? Number(latest[n]) - Number(prev[n]) : null;
										const fmt = (v, suffix = "") => v == null ? "—" : Math.round(Number(v)) + suffix;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border rounded-lg p-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-sm font-mono truncate mb-2",
													children: url
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-2 md:grid-cols-5 gap-3 text-xs",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
															label: "Performance",
															value: fmt(latest.performance_score),
															delta: delta("performance_score"),
															positiveIsGood: true
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
															label: "SEO",
															value: fmt(latest.seo_score),
															delta: delta("seo_score"),
															positiveIsGood: true
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
															label: "LCP",
															value: fmt(latest.lcp_ms, "ms"),
															delta: delta("lcp_ms"),
															positiveIsGood: false
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
															label: "INP",
															value: fmt(latest.inp_ms, "ms"),
															delta: delta("inp_ms"),
															positiveIsGood: false
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
															label: "CLS",
															value: latest.cls != null ? Number(latest.cls).toFixed(3) : "—",
															delta: delta("cls"),
															positiveIsGood: false
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[10px] text-muted-foreground mt-1",
													children: [
														"Últimas ",
														runs.length,
														" execuções"
													]
												})
											]
										}, url);
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-muted-foreground",
										children: [
											"💡 Dica: para alertas automáticos, agende esta função via cron (ex.: diário). Use a tabela ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "lighthouse_runs" }),
											" para gráficos."
										]
									})
								]
							})] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
							value: "sitemaps",
							className: "space-y-4 pt-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Sitemaps publicados" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "space-y-2",
									children: [SITEMAPS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between border-b py-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: p,
											target: "_blank",
											rel: "noreferrer",
											className: "text-sm font-mono hover:underline flex items-center gap-2",
											children: [
												SITE,
												p,
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											variant: sitemaps[p] === "ok" ? "default" : sitemaps[p] === "fail" ? "destructive" : "secondary",
											children: sitemaps[p] === "ok" ? "OK" : sitemaps[p] === "fail" ? "Falha" : "Verificando..."
										})]
									}, p)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground pt-2",
										children: [
											"Sitemaps são reconstruídos automaticamente a cada build a partir do manifesto. Configure ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "INDEXNOW_KEY" }),
											" para ping automático no Bing/Yandex."
										]
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Checklist Search Console" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
									className: "space-y-3",
									children: CHECKLIST.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: c.gsc,
										target: "_blank",
										rel: "noreferrer",
										className: "flex items-center justify-between border rounded-lg p-3 hover:bg-accent transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm",
												children: c.label
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-4 w-4 text-muted-foreground" })]
									}, c.label))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-5 w-5 text-amber-500" }), "Monitoramento automático"]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "text-sm text-muted-foreground space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Para alertas automáticos de cobertura/Core Web Vitals/Discover é necessário conectar a API do Search Console via OAuth (Google Cloud + edge function)." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											"Por ora, configure as ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "notificações por e-mail" }),
											" direto no Search Console: ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Configurações → Usuários e permissões → E-mails de status" }),
											"."
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											variant: "outline",
											size: "sm",
											className: "mt-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: GSC,
												target: "_blank",
												rel: "noreferrer",
												children: ["Abrir Search Console ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3 ml-1" })]
											})
										})
									]
								})] })
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
					open: !!historyPath,
					onOpenChange: (o) => !o && setHistoryPath(null),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						className: "max-w-2xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Histórico de versões — ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-sm",
							children: historyPath
						})] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 max-h-[60vh] overflow-y-auto",
							children: [versions.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Sem versões registradas."
							}), versions.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border rounded-md p-3 space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												variant: v.action === "DELETE" || v.action === "delete" ? "destructive" : "secondary",
												children: v.action
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-muted-foreground",
												children: new Date(v.changed_at).toLocaleString("pt-BR")
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "outline",
											onClick: () => revertTo(v),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4 mr-1" }), "Reverter"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "title:" }),
											" ",
											v.title || /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "(vazio)" })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "description:" }),
											" ",
											v.description || /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "(vazio)" })
										]
									}),
									v.og_image && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs truncate",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "og_image:" }),
											" ",
											v.og_image
										]
									})
								]
							}, v.id))]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
					open: !!inspectPath,
					onOpenChange: (o) => !o && setInspectPath(null),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						className: "max-w-3xl max-h-[85vh] overflow-y-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Inspetor SEO — ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-sm",
							children: inspectPath
						})] }) }), inspectPath && (() => {
							const route = PRERENDER_ROUTES.find((r) => r.path === inspectPath);
							if (!route) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Rota não encontrada no manifesto."
							});
							const o = overrides[inspectPath];
							const title = o?.title || route.title;
							const description = o?.description || route.description;
							const ogImage = o?.og_image || route.ogImage || `${SITE}/og-image.jpg`;
							const fullUrl = `${SITE}${inspectPath === "/" ? "" : inspectPath}`;
							const REQUIRED = {
								Article: [
									"headline",
									"image",
									"datePublished",
									"author"
								],
								FAQPage: ["mainEntity"],
								BreadcrumbList: ["itemListElement"],
								LocalBusiness: [
									"name",
									"address",
									"telephone"
								],
								Service: ["name", "provider"]
							};
							const issues = [];
							if (!title || title.length < 10) issues.push({
								path: inspectPath,
								type: "meta",
								level: "error",
								message: "title curto/ausente"
							});
							if (title && title.length > 70) issues.push({
								path: inspectPath,
								type: "meta",
								level: "warn",
								message: `title ${title.length} chars`
							});
							if (!description || description.length < 50) issues.push({
								path: inspectPath,
								type: "meta",
								level: "error",
								message: "description curta/ausente"
							});
							if (description && description.length > 165) issues.push({
								path: inspectPath,
								type: "meta",
								level: "warn",
								message: `description ${description.length} chars`
							});
							for (const schema of route.schemas ?? []) {
								const ts = schema["@type"];
								const types = Array.isArray(ts) ? ts : ts ? [ts] : [];
								for (const t of types) for (const f of REQUIRED[t] ?? []) {
									const v = schema[f];
									if (v == null || Array.isArray(v) && v.length === 0) issues.push({
										path: inspectPath,
										type: t,
										level: "error",
										message: `falta "${f}"`
									});
								}
							}
							const errs = issues.filter((i) => i.level === "error").length;
							const lhForUrl = lhRuns.filter((r) => r.url === fullUrl).slice(0, 2);
							const latest = lhForUrl[0];
							const prev = lhForUrl[1];
							const delta = (k) => prev && latest && latest[k] != null && prev[k] != null ? Number(latest[k]) - Number(prev[k]) : null;
							const fmt = (v, suffix = "") => v == null ? "—" : Math.round(Number(v)) + suffix;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [
											errs === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
												className: "bg-green-600",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3 w-3 mr-1" }), "Schemas válidos"]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
												variant: "destructive",
												children: [errs, " erro(s)"]
											}),
											issues.filter((i) => i.level === "warn").length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
												variant: "outline",
												children: [issues.filter((i) => i.level === "warn").length, " aviso(s)"]
											}),
											o && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												variant: "secondary",
												children: "override ativo"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "border rounded-md p-3 space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs font-semibold uppercase text-muted-foreground",
												children: "Preview Google"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-green-700",
												children: fullUrl
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-base text-blue-700 font-medium leading-tight",
												children: title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-muted-foreground",
												children: description
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Title:" }),
												" ",
												title.length,
												" chars"
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Description:" }),
												" ",
												description.length,
												" chars"
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "col-span-2 truncate",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "OG image:" }),
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
														href: ogImage,
														target: "_blank",
														rel: "noreferrer",
														className: "underline",
														children: ogImage
													})
												]
											})
										]
									}),
									issues.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "border rounded p-2 space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-semibold",
											children: "Problemas"
										}), issues.map((i, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-2 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileExclamationPoint, { className: `h-3 w-3 mt-0.5 ${i.level === "error" ? "text-destructive" : "text-amber-500"}` }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground",
													children: i.type
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: i.message })
											]
										}, idx))]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "border rounded-md p-3 space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-xs font-semibold uppercase text-muted-foreground flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "h-3 w-3" }), "Core Web Vitals"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													size: "sm",
													onClick: () => runLighthouseFor(inspectPath),
													disabled: inspectLhBusy,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3 w-3 mr-1" }), inspectLhBusy ? "Rodando..." : "Rodar Lighthouse agora"]
												})]
											}),
											!latest && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground",
												children: "Sem execuções para esta URL ainda."
											}),
											latest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 md:grid-cols-5 gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
														label: "Performance",
														value: fmt(latest.performance_score),
														delta: delta("performance_score"),
														positiveIsGood: true
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
														label: "SEO",
														value: fmt(latest.seo_score),
														delta: delta("seo_score"),
														positiveIsGood: true
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
														label: "LCP",
														value: fmt(latest.lcp_ms, "ms"),
														delta: delta("lcp_ms"),
														positiveIsGood: false
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
														label: "INP",
														value: fmt(latest.inp_ms, "ms"),
														delta: delta("inp_ms"),
														positiveIsGood: false
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
														label: "CLS",
														value: latest.cls != null ? Number(latest.cls).toFixed(3) : "—",
														delta: delta("cls"),
														positiveIsGood: false
													})
												]
											}),
											prev && latest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[10px] text-muted-foreground",
												children: ["Comparado com ", new Date(prev.created_at).toLocaleString("pt-BR")]
											}),
											latest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1 mt-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs font-semibold uppercase text-muted-foreground",
													children: "Sugestões automáticas"
												}), lhSuggestions(latest).map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: `text-xs flex items-start gap-2 border rounded p-2 ${s.level === "ok" ? "border-green-200 bg-green-50/50" : s.level === "warn" ? "border-amber-200 bg-amber-50/50" : "border-destructive/40 bg-destructive/5"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
														variant: s.level === "bad" ? "destructive" : s.level === "warn" ? "outline" : "secondary",
														className: "shrink-0",
														children: s.metric
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.tip })]
												}, i))]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "border rounded-md p-3 space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-semibold uppercase text-muted-foreground",
											children: [
												"JSON-LD (",
												route.schemas?.length ?? 0,
												")"
											]
										}), (route.schemas ?? []).map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
											className: "border rounded p-2 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
												className: "cursor-pointer font-mono",
												children: Array.isArray(s["@type"]) ? s["@type"].join(", ") : String(s["@type"] ?? "schema")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
												className: "mt-2 overflow-x-auto text-[10px] bg-muted p-2 rounded",
												children: JSON.stringify(s, null, 2)
											})]
										}, i))]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "border rounded-md p-3 space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs font-semibold uppercase text-muted-foreground",
													children: "Links e recursos"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													size: "sm",
													variant: "outline",
													onClick: () => checkResources(inspectPath),
													disabled: resourceCheck.busy,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3 w-3 mr-1" }), resourceCheck.busy ? "Verificando..." : "Verificar agora"]
												})]
											}),
											resourceCheck.results.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground",
												children: "Verifica a página e as imagens (OG + schema) e mostra falhas/quebras."
											}),
											resourceCheck.results.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xs flex items-center gap-2 border-b py-1",
												children: [
													r.ok === true ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3 w-3 text-green-600 shrink-0" }) : r.ok === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileExclamationPoint, { className: "h-3 w-3 text-destructive shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-3 w-3 text-amber-500 shrink-0" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-muted-foreground",
														children: r.type
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
														className: "truncate flex-1",
														children: r.url
													}),
													r.status && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-muted-foreground",
														children: r.status
													}),
													r.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-destructive",
														children: r.error
													})
												]
											}, i))
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												variant: "outline",
												onClick: () => exportInspectorCsv(inspectPath),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3 w-3 mr-1" }), "Exportar CSV"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												variant: "outline",
												onClick: () => exportInspectorPdf(inspectPath),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3 w-3 mr-1" }), "Exportar PDF"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												variant: "outline",
												onClick: () => exportInspectorJson(inspectPath),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3 w-3 mr-1" }), "Exportar JSON"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												asChild: true,
												size: "sm",
												variant: "outline",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: `https://search.google.com/test/rich-results?url=${encodeURIComponent(fullUrl)}`,
													target: "_blank",
													rel: "noreferrer",
													children: ["Rich Results Test ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3 ml-1" })]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												asChild: true,
												size: "sm",
												variant: "outline",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(fullUrl)}`,
													target: "_blank",
													rel: "noreferrer",
													children: ["PageSpeed Insights ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3 ml-1" })]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												asChild: true,
												size: "sm",
												variant: "outline",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: fullUrl,
													target: "_blank",
													rel: "noreferrer",
													children: ["Abrir página ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3 ml-1" })]
												})
											})
										]
									})
								]
							});
						})()]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
	] });
};
function Metric({ label, value, delta, positiveIsGood }) {
	let color = "text-muted-foreground";
	if (delta != null && delta !== 0) color = (positiveIsGood ? delta > 0 : delta < 0) ? "text-green-600" : "text-destructive";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border rounded p-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-[10px] uppercase text-muted-foreground",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-base font-bold",
				children: value
			}),
			delta != null && delta !== 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `text-[10px] ${color}`,
				children: [delta > 0 ? "+" : "", Math.round(delta * 1e3) / 1e3]
			})
		]
	});
}
var SplitComponent = SeoPanel;
//#endregion
export { SplitComponent as component };
