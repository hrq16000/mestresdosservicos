import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useNavigate$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { F as ShieldAlert, Fn as Clock, Ft as LoaderCircle, Hn as CircleCheck, On as Download, Y as RefreshCw, zn as CircleX } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as invokeFunction } from "./invokeFunction-Dx1VqJ4V.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-D9SeQV2-.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-C1lk71_d.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-DReQYbEM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/parceiros-C1SnDuFk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUS = [
	{
		v: "pending",
		label: "Pendente",
		icon: Clock,
		color: "text-amber-700"
	},
	{
		v: "approved",
		label: "Aprovado",
		icon: CircleCheck,
		color: "text-green-700"
	},
	{
		v: "rejected",
		label: "Recusado",
		icon: CircleX,
		color: "text-red-700"
	}
];
var ParceirosPanel = () => {
	const [session, setSession] = (0, import_react.useState)(null);
	const [isAdmin, setIsAdmin] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [rows, setRows] = (0, import_react.useState)([]);
	const [search, setSearch] = (0, import_react.useState)("");
	const [city, setCity] = (0, import_react.useState)("");
	const [uf, setUf] = (0, import_react.useState)("all");
	const [esp, setEsp] = (0, import_react.useState)("all");
	const [status, setStatus] = (0, import_react.useState)("all");
	const [confirmed, setConfirmed] = (0, import_react.useState)("all");
	const navigate = useNavigate$1();
	(0, import_react.useEffect)(() => {
		supabase.auth.getSession().then(({ data: { session: s } }) => {
			setSession(s);
			if (!s) navigate("/auth", { replace: true });
		});
		const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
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
		let q = supabase.from("partner_registrations").select("*").order("created_at", { ascending: false }).limit(500);
		if (uf !== "all") q = q.eq("uf", uf);
		if (esp !== "all") q = q.eq("especialidade", esp);
		if (status !== "all") q = q.eq("status", status);
		if (confirmed !== "all") q = q.eq("confirmed_location", confirmed === "yes");
		if (city.trim()) q = q.ilike("cidade", `%${city.trim()}%`);
		if (search.trim()) {
			const like = `%${search.trim()}%`;
			q = q.or(`nome.ilike.${like},telefone.ilike.${like}`);
		}
		const { data, error } = await q;
		if (!error && data) setRows(data);
		setLoading(false);
	};
	(0, import_react.useEffect)(() => {
		if (isAdmin) load();
	}, [
		isAdmin,
		uf,
		esp,
		status,
		confirmed
	]);
	const updateStatus = async (id, next) => {
		const row = rows.find((r) => r.id === id);
		const { error } = await supabase.from("partner_registrations").update({ status: next }).eq("id", id);
		if (error) return alert(`Erro: ${error.message}`);
		setRows((rs) => rs.map((r) => r.id === id ? {
			...r,
			status: next
		} : r));
		if (row && (next === "approved" || next === "rejected")) {
			invokeFunction("notify-admin", { body: {
				type: "partner_status",
				data: {
					status: next,
					nome: row.nome,
					telefone: row.telefone,
					cidade: row.cidade,
					uf: row.uf,
					especialidade: row.especialidade
				}
			} }).catch(() => {});
			const msg = next === "approved" ? `Olá ${row.nome}! Seu cadastro como parceiro Mestre dos Serviços foi *APROVADO* ✅. Em breve enviaremos as próximas instruções.` : `Olá ${row.nome}, agradecemos seu interesse. No momento não pudemos aprovar seu cadastro como parceiro. Você pode tentar novamente em breve.`;
			const phone = row.telefone.replace(/\D/g, "");
			window.open(`https://wa.me/55${phone}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
		}
	};
	const ufs = (0, import_react.useMemo)(() => Array.from(new Set(rows.map((r) => r.uf))).sort(), [rows]);
	const esps = (0, import_react.useMemo)(() => Array.from(new Set(rows.map((r) => r.especialidade))).sort(), [rows]);
	const counts = (0, import_react.useMemo)(() => {
		const c = {
			total: rows.length,
			pending: 0,
			approved: 0,
			rejected: 0,
			confirmed: 0
		};
		for (const r of rows) {
			if (r.status === "pending") c.pending++;
			else if (r.status === "approved") c.approved++;
			else if (r.status === "rejected") c.rejected++;
			if (r.confirmed_location) c.confirmed++;
		}
		return c;
	}, [rows]);
	const exportCSV = () => {
		const head = "created_at,status,confirmed_location,nome,telefone,cidade,uf,especialidade,experiencia,detected_source,observacoes\n";
		const csv = rows.map((r) => [
			r.created_at,
			r.status,
			r.confirmed_location,
			r.nome,
			r.telefone,
			r.cidade,
			r.uf,
			r.especialidade,
			r.experiencia || "",
			r.detected_source || "",
			r.observacoes || ""
		].map((v) => `"${String(v).replace(/"/g, "\"\"")}"`).join(",")).join("\n");
		const blob = new Blob([head + csv], { type: "text/csv" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `parceiros-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
		a.click();
		URL.revokeObjectURL(url);
	};
	if (isAdmin === null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen flex items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-6 w-6 animate-spin text-primary" })
	});
	if (!isAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen flex items-center justify-center p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md w-full text-center bg-card border border-border rounded-xl p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-10 w-10 text-destructive mx-auto mb-3" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-lg font-bold mb-1",
					children: "Acesso restrito"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Apenas administradores podem acessar este painel."
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container py-8 space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Parceiros | Admin — Mestre dos Serviços" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "robots",
				content: "noindex,nofollow"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl md:text-3xl font-bold",
					children: "Candidaturas de Parceiros"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Filtre por cidade/UF, especialidade, status e confirmação de localização."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						onClick: load,
						disabled: loading,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-4 w-4 mr-1 ${loading ? "animate-spin" : ""}` }), " Atualizar"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						onClick: exportCSV,
						disabled: rows.length === 0,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4 mr-1" }), " CSV"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 md:grid-cols-5 gap-3",
				children: [
					["Total", counts.total],
					["Pendentes", counts.pending],
					["Aprovados", counts.approved],
					["Recusados", counts.rejected],
					["Localização confirmada", counts.confirmed]
				].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-muted-foreground",
						children: label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xl font-bold tabular-nums",
						children: value
					})]
				}) }, String(label)))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
				className: "pb-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					className: "text-base",
					children: "Filtros"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "grid grid-cols-1 md:grid-cols-6 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						placeholder: "Cidade contém…",
						value: city,
						onChange: (e) => setCity(e.target.value),
						onKeyDown: (e) => e.key === "Enter" && load()
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: uf,
						onValueChange: setUf,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "UF" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "all",
							children: "Todas UFs"
						}), ufs.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: u,
							children: u
						}, u))] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: esp,
						onValueChange: setEsp,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Especialidade" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "all",
							children: "Todas especialidades"
						}), esps.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: e,
							children: e
						}, e))] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: status,
						onValueChange: setStatus,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Status" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "all",
							children: "Todos status"
						}), STATUS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: s.v,
							children: s.label
						}, s.v))] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: confirmed,
						onValueChange: setConfirmed,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Localização" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "Todas"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "yes",
								children: "Confirmada"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "no",
								children: "Não confirmada"
							})
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							placeholder: "Nome / telefone",
							value: search,
							onChange: (e) => setSearch(e.target.value),
							onKeyDown: (e) => e.key === "Enter" && load()
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: load,
							children: "Buscar"
						})]
					})
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto rounded-lg border border-border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Data" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Nome" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "WhatsApp" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Cidade/UF" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Especialidade" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Exp." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Loc." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" })
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [rows.length === 0 && !loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					colSpan: 8,
					className: "text-center text-muted-foreground py-6 text-sm",
					children: "Nenhuma candidatura encontrada com esses filtros."
				}) }), rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-xs whitespace-nowrap",
						children: new Date(r.created_at).toLocaleString("pt-BR")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "font-medium",
						children: r.nome
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-xs",
						children: r.telefone
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						className: "text-xs",
						children: [
							r.cidade,
							"/",
							r.uf
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-xs",
						children: r.especialidade
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-xs",
						children: r.experiencia || "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-xs",
						children: r.confirmed_location ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 text-green-700",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), " sim"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 text-amber-700",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }), " não"]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: r.status,
						onValueChange: (v) => updateStatus(r.id, v),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "h-8 w-[130px] text-xs",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: STATUS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: s.v,
							children: s.label
						}, s.v)) })]
					}) })
				] }, r.id))] })] })
			})
		]
	});
};
var SplitComponent = ParceirosPanel;
//#endregion
export { SplitComponent as component };
