import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Ct as MessageCircle, Ft as LoaderCircle, Hn as CircleCheck, Y as RefreshCw, kn as DollarSign, x as TriangleAlert, yr as ArrowLeft, zn as CircleX } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-D9SeQV2-.mjs";
import { t as Card } from "./card-C1lk71_d.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-DReQYbEM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/diagnosticos-Cq21PjAm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUS_LABELS = {
	pending: "Pendente",
	confirmed: "Confirmado",
	done: "Concluído",
	canceled: "Cancelado",
	no_show: "Não compareceu"
};
var statusBadge = (s) => {
	return {
		pending: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
		confirmed: "bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-300",
		done: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300",
		canceled: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
		no_show: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
	}[s] ?? "bg-muted text-foreground";
};
/** Política: cobrar R$ 90 quando o cliente cancela, não comparece OU recusa o orçamento. */
var shouldChargeFee = (a) => a.status === "canceled" || a.status === "no_show" || a.quote_decision === "declined";
var PHONE_DIGITS = (t) => t.replace(/\D/g, "");
var DiagnosticosPanel = () => {
	const [items, setItems] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [search, setSearch] = (0, import_react.useState)("");
	const load = async () => {
		setLoading(true);
		let q = supabase.from("diagnostic_appointments").select("id,created_at,nome,telefone,servico,cidade,bairro,endereco,parking_info,observacoes,preferred_date,preferred_period,status,diagnostic_fee,quote_decision,fee_charged,admin_notes").order("preferred_date", { ascending: false }).limit(500);
		if (statusFilter !== "all") q = q.eq("status", statusFilter);
		const { data, error } = await q;
		if (!error && data) setItems(data);
		setLoading(false);
	};
	(0, import_react.useEffect)(() => {
		load();
	}, [statusFilter]);
	const filtered = (0, import_react.useMemo)(() => {
		const t = search.trim().toLowerCase();
		if (!t) return items;
		return items.filter((i) => i.nome.toLowerCase().includes(t) || i.telefone.toLowerCase().includes(t) || (i.bairro || "").toLowerCase().includes(t) || (i.cidade || "").toLowerCase().includes(t) || (i.servico || "").toLowerCase().includes(t));
	}, [items, search]);
	const stats = (0, import_react.useMemo)(() => {
		return {
			total: items.length,
			pendentes: items.filter((i) => i.status === "pending").length,
			confirmados: items.filter((i) => i.status === "confirmed").length,
			concluidos: items.filter((i) => i.status === "done").length,
			cancelados: items.filter((i) => i.status === "canceled" || i.status === "no_show").length,
			cobrarPend: items.filter((i) => shouldChargeFee(i) && !i.fee_charged).length,
			cobrado: items.filter((i) => i.fee_charged).reduce((s, i) => s + Number(i.diagnostic_fee), 0)
		};
	}, [items]);
	const update = async (id, patch) => {
		const { error } = await supabase.from("diagnostic_appointments").update(patch).eq("id", id);
		if (error) {
			toast.error("Falha ao atualizar.");
			return;
		}
		toast.success("Atualizado.");
		setItems((arr) => arr.map((x) => x.id === id ? {
			...x,
			...patch
		} : x));
	};
	const setStatus = (a, status) => update(a.id, { status });
	const setDecision = (a, decision) => {
		const patch = { quote_decision: decision };
		if (decision === "approved") patch.status = "done";
		update(a.id, patch);
	};
	const toggleFee = (a) => update(a.id, { fee_charged: !a.fee_charged });
	const wppLink = (a, msg) => `https://wa.me/55${PHONE_DIGITS(a.telefone)}?text=${encodeURIComponent(msg)}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Diagnósticos — Admin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "robots",
		content: "noindex,nofollow"
	})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container py-8 max-w-6xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
				to: "/admin",
				className: "text-sm text-muted-foreground inline-flex items-center gap-1 mb-4 hover:text-primary",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Voltar ao admin"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mb-6 flex items-start justify-between gap-3 flex-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl font-bold text-primary",
					children: "Diagnósticos agendados"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground mt-1",
					children: "Confirme visitas, registre aprovação/recusa do orçamento e marque a cobrança de R$ 90 quando aplicável (cancelamento, no-show ou orçamento recusado)."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					size: "sm",
					onClick: load,
					disabled: loading,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-4 w-4 mr-1 ${loading ? "animate-spin" : ""}` }), " Atualizar"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid sm:grid-cols-2 lg:grid-cols-6 gap-3 mb-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[10px] uppercase text-muted-foreground",
							children: "Total"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-2xl font-bold",
							children: stats.total
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[10px] uppercase text-muted-foreground",
							children: "Pendentes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-2xl font-bold text-amber-600",
							children: stats.pendentes
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[10px] uppercase text-muted-foreground",
							children: "Confirmados"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-2xl font-bold text-sky-600",
							children: stats.confirmados
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[10px] uppercase text-muted-foreground",
							children: "Concluídos"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-2xl font-bold text-emerald-600",
							children: stats.concluidos
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-3 border-amber-500/40",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[10px] uppercase text-muted-foreground",
							children: "Cobrar R$ 90"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-2xl font-bold text-amber-700",
							children: stats.cobrarPend
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-3 border-emerald-500/40",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[10px] uppercase text-muted-foreground",
							children: "Já cobrado"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xl font-bold text-emerald-700",
							children: ["R$ ", stats.cobrado.toFixed(2)]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2 mb-4 items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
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
						}), Object.entries(STATUS_LABELS).map(([v, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: v,
							children: l
						}, v))]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					placeholder: "Buscar por nome, telefone, cidade…",
					value: search,
					onChange: (e) => setSearch(e.target.value),
					className: "max-w-sm"
				})]
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "py-12 text-center text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "inline h-5 w-5 animate-spin mr-2" }), " Carregando…"]
			}) : filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground py-12 text-center border border-dashed rounded-lg",
				children: "Nenhum agendamento encontrado."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto border rounded-lg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Cliente" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Serviço / Local" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Data" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Orçamento" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Cobrança R$ 90" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Ações" })
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: filtered.map((a) => {
					const charge = shouldChargeFee(a);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						className: charge && !a.fee_charged ? "bg-amber-50/40 dark:bg-amber-950/10" : "",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
								className: "align-top",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-semibold text-sm",
									children: a.nome
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-muted-foreground",
									children: a.telefone
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
								className: "align-top",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm",
										children: a.servico
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-muted-foreground",
										children: [a.cidade, a.bairro ? ` — ${a.bairro}` : ""]
									}),
									a.observacoes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] text-muted-foreground mt-1 line-clamp-2 max-w-xs",
										children: a.observacoes
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
								className: "align-top text-xs",
								children: [
									new Date(a.preferred_date).toLocaleDateString("pt-BR"),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: a.preferred_period
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "align-top",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: a.status,
									onValueChange: (v) => setStatus(a, v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										className: `h-8 text-xs ${statusBadge(a.status)}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
										className: "bg-background z-50",
										children: Object.entries(STATUS_LABELS).map(([v, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: v,
											children: l
										}, v))
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "align-top",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										variant: a.quote_decision === "approved" ? "default" : "outline",
										className: "h-7 text-xs justify-start",
										onClick: () => setDecision(a, a.quote_decision === "approved" ? null : "approved"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 mr-1 text-emerald-600" }), " Aprovado"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										variant: a.quote_decision === "declined" ? "default" : "outline",
										className: "h-7 text-xs justify-start",
										onClick: () => setDecision(a, a.quote_decision === "declined" ? null : "declined"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-3.5 w-3.5 mr-1 text-red-600" }), " Recusado"]
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "align-top",
								children: charge ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `text-[11px] font-bold uppercase px-2 py-0.5 rounded inline-block ${a.fee_charged ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`,
										children: a.fee_charged ? "Cobrado" : "A cobrar"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										variant: a.fee_charged ? "outline" : "default",
										className: "h-7 text-xs w-full",
										onClick: () => toggleFee(a),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "h-3.5 w-3.5 mr-1" }),
											" ",
											a.fee_charged ? "Desfazer" : "Marcar cobrado"
										]
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-muted-foreground",
									children: "N/A"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "align-top",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										size: "sm",
										variant: "outline",
										className: "h-7 text-xs",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											target: "_blank",
											rel: "noopener",
											href: wppLink(a, `Olá ${a.nome.split(" ")[0]}, é da Mestre dos Serviços. Confirmando seu diagnóstico de ${a.servico} em ${new Date(a.preferred_date).toLocaleDateString("pt-BR")}.`),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-3.5 w-3.5 mr-1" }), " Confirmar"]
										})
									}), charge && !a.fee_charged && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										size: "sm",
										variant: "outline",
										className: "h-7 text-xs",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											target: "_blank",
											rel: "noopener",
											href: wppLink(a, `Olá ${a.nome.split(" ")[0]}, conforme combinado a taxa de diagnóstico R$ 99,99 será cobrada (cancelamento/não aprovação do orçamento). Posso te enviar a chave PIX?`),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "h-3.5 w-3.5 mr-1" }), " Cobrar"]
										})
									})]
								})
							})
						]
					}, a.id);
				}) })] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-4 mt-6 text-xs text-muted-foreground flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 mt-0.5 flex-shrink-0 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Política aplicada:" }),
					" os R$ 90 do diagnóstico só são cobrados quando o status for ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "cancelado" }),
					", ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "não compareceu" }),
					" ou quando o orçamento for marcado como ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "recusado" }),
					". Em todos os outros casos a cobrança fica como N/A. Se aprovado, o valor é abatido do total final."
				] })]
			})
		]
	})] });
};
var SplitComponent = DiagnosticosPanel;
//#endregion
export { SplitComponent as component };
