import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Ft as LoaderCircle, On as Download, Ot as MapPin, V as Search, Y as RefreshCw, fr as Ban, j as Smartphone, n as X, tn as Hand, wn as Earth, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-D9SeQV2-.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-C1lk71_d.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-B4ZFfXyf.mjs";
import { t as Badge } from "./badge-DDdsxPGp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/localizacao-IgWTwebH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SOURCE_META = {
	ip: {
		label: "IP (silencioso)",
		icon: Earth,
		tone: "bg-blue-500/10 text-blue-700 dark:text-blue-300"
	},
	gps: {
		label: "GPS (consentido)",
		icon: Smartphone,
		tone: "bg-green-500/10 text-green-700 dark:text-green-300"
	},
	manual: {
		label: "Manual (usuário)",
		icon: Hand,
		tone: "bg-amber-500/10 text-amber-700 dark:text-amber-300"
	},
	denied: {
		label: "Permissão negada",
		icon: Ban,
		tone: "bg-red-500/10 text-red-700 dark:text-red-300"
	},
	error: {
		label: "Falha de detecção",
		icon: TriangleAlert,
		tone: "bg-muted text-muted-foreground"
	}
};
var groupBy = (arr, key) => {
	const m = /* @__PURE__ */ new Map();
	arr.forEach((x) => {
		const k = key(x) || "(sem dado)";
		m.set(k, (m.get(k) || 0) + 1);
	});
	return [...m.entries()].sort((a, b) => b[1] - a[1]);
};
var Bar = ({ value, max }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "h-2 bg-muted rounded overflow-hidden",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-full bg-primary",
		style: { width: `${max ? value / max * 100 : 0}%` }
	})
});
var RankTable = ({ rows, head }) => {
	const max = rows[0]?.[1] || 0;
	const total = rows.reduce((s, [, v]) => s + v, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-between text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: head }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Total: ", total] })]
			}),
			rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground py-4 text-center",
				children: "Sem registros ainda."
			}),
			rows.map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium truncate pr-2",
						children: label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular-nums text-muted-foreground",
						children: value
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
					value,
					max
				})]
			}, label))
		]
	});
};
var LocalizacaoPanel = () => {
	const [rows, setRows] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [tick, setTick] = (0, import_react.useState)(0);
	const [error, setError] = (0, import_react.useState)(null);
	const [q, setQ] = (0, import_react.useState)("");
	const [filterCity, setFilterCity] = (0, import_react.useState)("__all__");
	const [filterNeighborhood, setFilterNeighborhood] = (0, import_react.useState)("__all__");
	const [filterSource, setFilterSource] = (0, import_react.useState)("__all__");
	const [periodDays, setPeriodDays] = (0, import_react.useState)("30");
	const [onlyConsent, setOnlyConsent] = (0, import_react.useState)("__all__");
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		setLoading(true);
		setError(null);
		(async () => {
			const { data, error } = await supabase.from("location_consent_log").select("*").order("created_at", { ascending: false }).limit(2e3);
			if (cancelled) return;
			if (error) setError(error.message);
			else setRows(data || []);
			setLoading(false);
		})();
		return () => {
			cancelled = true;
		};
	}, [tick]);
	const filtered = (0, import_react.useMemo)(() => {
		const now = Date.now();
		const days = periodDays === "all" ? null : Number(periodDays);
		const cutoff = days != null ? now - days * 24 * 60 * 60 * 1e3 : null;
		const needle = q.trim().toLowerCase();
		return rows.filter((r) => {
			if (cutoff != null && +new Date(r.created_at) < cutoff) return false;
			if (filterCity !== "__all__" && (r.city || "(sem cidade)") !== filterCity) return false;
			if (filterNeighborhood !== "__all__" && (r.neighborhood || "(sem bairro)") !== filterNeighborhood) return false;
			if (filterSource !== "__all__" && r.source !== filterSource) return false;
			if (onlyConsent === "yes" && !r.consent) return false;
			if (onlyConsent === "no" && r.consent) return false;
			if (needle) {
				if (!`${r.city || ""} ${r.neighborhood || ""} ${r.region || ""} ${r.country || ""} ${r.provider || ""} ${r.page_path || ""} ${r.session_id || ""}`.toLowerCase().includes(needle)) return false;
			}
			return true;
		});
	}, [
		rows,
		periodDays,
		filterCity,
		filterNeighborhood,
		filterSource,
		onlyConsent,
		q
	]);
	const totals = (0, import_react.useMemo)(() => {
		const t = {
			total: filtered.length,
			ip: 0,
			gps: 0,
			manual: 0,
			denied: 0,
			error: 0,
			consented: 0
		};
		filtered.forEach((r) => {
			t[r.source] = t[r.source] + 1;
			if (r.consent) t.consented += 1;
		});
		return t;
	}, [filtered]);
	const byCity = (0, import_react.useMemo)(() => groupBy(filtered.filter((r) => r.city), (r) => r.city || ""), [filtered]);
	const bySource = (0, import_react.useMemo)(() => groupBy(filtered, (r) => SOURCE_META[r.source]?.label || r.source), [filtered]);
	const byProvider = (0, import_react.useMemo)(() => groupBy(filtered.filter((r) => r.provider), (r) => r.provider || ""), [filtered]);
	const byCountry = (0, import_react.useMemo)(() => groupBy(filtered.filter((r) => r.country), (r) => r.country || ""), [filtered]);
	const cityOptions = (0, import_react.useMemo)(() => [...new Set(rows.map((r) => r.city || "(sem cidade)"))].sort(), [rows]);
	const neighborhoodOptions = (0, import_react.useMemo)(() => [...new Set(rows.map((r) => r.neighborhood || "(sem bairro)"))].sort(), [rows]);
	const sessions = (0, import_react.useMemo)(() => {
		const m = /* @__PURE__ */ new Map();
		filtered.forEach((r) => {
			const k = r.session_id || `(sem-sessao)-${r.id}`;
			const arr = m.get(k) || [];
			arr.push(r);
			m.set(k, arr);
		});
		return [...m.entries()].map(([sid, evs]) => ({
			session_id: sid,
			events: [...evs].sort((a, b) => +new Date(a.created_at) - +new Date(b.created_at)),
			last: evs.reduce((acc, e) => acc > e.created_at ? acc : e.created_at, evs[0].created_at)
		})).sort((a, b) => +new Date(b.last) - +new Date(a.last)).slice(0, 100);
	}, [filtered]);
	const downloadFile = (filename, content, mime) => {
		const blob = new Blob([content], { type: mime });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = filename;
		a.click();
		URL.revokeObjectURL(url);
	};
	const exportCSV = () => {
		const head = "created_at,session_id,source,provider,city,neighborhood,region,country,consent,page_path\n";
		const body = filtered.map((r) => [
			r.created_at,
			r.session_id || "",
			r.source,
			r.provider || "",
			r.city || "",
			r.neighborhood || "",
			r.region || "",
			r.country || "",
			r.consent ? "1" : "0",
			r.page_path || ""
		].map((v) => `"${String(v).replace(/"/g, "\"\"")}"`).join(",")).join("\n");
		downloadFile(`localizacao-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`, head + body, "text/csv;charset=utf-8");
	};
	const exportJSON = () => {
		downloadFile(`localizacao-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, JSON.stringify(filtered, null, 2), "application/json");
	};
	const exportSessionsJSON = () => {
		downloadFile(`trilhas-sessao-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, JSON.stringify(sessions, null, 2), "application/json");
	};
	const clearFilters = () => {
		setQ("");
		setFilterCity("__all__");
		setFilterNeighborhood("__all__");
		setFilterSource("__all__");
		setOnlyConsent("__all__");
		setPeriodDays("30");
	};
	const hasActiveFilters = !!q || filterCity !== "__all__" || filterNeighborhood !== "__all__" || filterSource !== "__all__" || onlyConsent !== "__all__" || periodDays !== "30";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container py-8 space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Localização & consentimento | Admin — Mestre dos Serviços" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "robots",
				content: "noindex,nofollow"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl md:text-3xl font-bold",
					children: "Localização & consentimento"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Trilha de auditoria do fluxo IP → GPS → quiz, agregada por cidade e origem."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: () => setTick((t) => t + 1),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4 mr-1" }), " Atualizar"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: exportCSV,
							disabled: filtered.length === 0,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4 mr-1" }), " CSV"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: exportJSON,
							disabled: filtered.length === 0,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4 mr-1" }), " JSON"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: exportSessionsJSON,
							disabled: sessions.length === 0,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4 mr-1" }), " Trilhas (JSON)"]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "p-4 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 md:grid-cols-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-2 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Buscar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-3.5 w-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: q,
									onChange: (e) => setQ(e.target.value),
									placeholder: "cidade, bairro, página, sessão…",
									className: "pl-8 h-9 text-sm"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Cidade"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: filterCity,
								onValueChange: setFilterCity,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "h-9 text-sm",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
									className: "bg-background z-50 max-h-72",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "__all__",
										children: "Todas"
									}), cityOptions.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: c,
										children: c
									}, c))]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Bairro"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: filterNeighborhood,
								onValueChange: setFilterNeighborhood,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "h-9 text-sm",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
									className: "bg-background z-50 max-h-72",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "__all__",
										children: "Todos"
									}), neighborhoodOptions.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: n,
										children: n
									}, n))]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Origem"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: filterSource,
								onValueChange: setFilterSource,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "h-9 text-sm",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
									className: "bg-background z-50",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "__all__",
											children: "Todas"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "ip",
											children: "IP"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "gps",
											children: "GPS"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "manual",
											children: "Manual"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "denied",
											children: "Negado"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "error",
											children: "Erro"
										})
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Período"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: periodDays,
								onValueChange: setPeriodDays,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "h-9 text-sm",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
									className: "bg-background z-50",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "1",
											children: "Últimas 24h"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "7",
											children: "7 dias"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "30",
											children: "30 dias"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "90",
											children: "90 dias"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "all",
											children: "Tudo"
										})
									]
								})]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Consentimento"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: onlyConsent,
								onValueChange: setOnlyConsent,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "h-8 w-32 text-xs",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
									className: "bg-background z-50",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "__all__",
											children: "Todos"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "yes",
											children: "Apenas com consentimento"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "no",
											children: "Sem consentimento"
										})
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-muted-foreground",
							children: [
								filtered.length,
								" de ",
								rows.length,
								" registros"
							]
						}),
						hasActiveFilters && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							size: "sm",
							className: "h-7 text-xs ml-auto",
							onClick: clearFilters,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5 mr-1" }), " Limpar filtros"]
						})
					]
				})]
			}) }),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive",
				children: error
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-center py-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-6 w-6 animate-spin text-muted-foreground" })
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 md:grid-cols-4 gap-3",
				children: [
					["Total de registros", totals.total],
					["Detecções por IP", totals.ip],
					["Confirmações por GPS", totals.gps],
					["Taxa de consentimento", totals.total ? `${Math.round(totals.consented / totals.total * 100)}%` : "—"]
				].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-2xl font-bold tabular-nums",
						children: value
					})]
				}) }, String(label)))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
				defaultValue: "city",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "city",
							children: "Por cidade"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "source",
							children: "Por origem"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "provider",
							children: "Por provedor"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "sessions",
							children: "Trilha por sessão"
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "city",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid md:grid-cols-2 gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Cidades detectadas" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RankTable, {
								rows: byCity,
								head: "Cidade"
							}) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Países (validação anti-fraude)" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RankTable, {
								rows: byCountry,
								head: "País"
							}) })] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "source",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Origem da detecção" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RankTable, {
							rows: bySource,
							head: "Origem"
						}) })] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "provider",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Provedor utilizado (cascata IP)" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RankTable, {
							rows: byProvider,
							head: "Provedor"
						}) })] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "sessions",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Últimas sessões — trilha IP → GPS → quiz" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "space-y-4",
							children: [sessions.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground text-center py-6",
								children: "Nenhuma sessão registrada ainda."
							}), sessions.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border rounded-md p-3 space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
											className: "text-muted-foreground truncate max-w-[200px] sm:max-w-md",
											children: s.session_id
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: new Date(s.last).toLocaleString("pt-BR")
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-2",
										children: s.events.map((e) => {
											const meta = SOURCE_META[e.source];
											const Icon = meta?.icon || MapPin;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] ${meta?.tone || "bg-muted"}`,
												title: `${e.created_at} · ${e.page_path || ""}`,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3 w-3" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: meta?.label || e.source }),
													e.city && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-semibold",
														children: ["· ", e.city]
													}),
													e.consent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
														variant: "outline",
														className: "h-4 px-1 text-[9px] border-current",
														children: "ok"
													})
												]
											}, e.id);
										})
									}),
									s.events[0]?.page_path && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-muted-foreground truncate",
										children: ["Início em ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: s.events[0].page_path })]
									})
								]
							}, s.session_id))]
						})] })
					})
				]
			})] })
		]
	});
};
var SplitComponent = LocalizacaoPanel;
//#endregion
export { SplitComponent as component };
