import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { g as trackPartnerQuizStep, h as trackPartnerQuizOpen, m as trackPartnerCommunityClick, p as trackPartner, s as trackCommunity } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Ft as LoaderCircle, Hn as CircleCheck, P as ShieldCheck, Pt as Locate, Xn as ChartColumn, en as Handshake, vr as ArrowRight, x as TriangleAlert, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { o as getUserLocation, t as detectByGPS } from "./userLocation-9S0vb1V_.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as invokeFunction } from "./invokeFunction-Dx1VqJ4V.mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { t as Checkbox } from "./checkbox-B00mezr5.mjs";
import { n as RadioGroupItem, t as RadioGroup } from "./radio-group-Ce3SBk7X.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cadastro-prestador-ByS9PL8R.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var COMMUNITY_URL = "https://chat.whatsapp.com/Kfhxluk8mb7BRGNIuMoLdt";
var SPECIALTIES = [
	"Eletricista",
	"Encanador",
	"Pintor",
	"Marido de Aluguel",
	"Montador de Móveis",
	"TI / Informática",
	"Assistência Técnica",
	"CFTV / Câmeras",
	"Outro"
];
var EXPERIENCES = [
	"Menos de 1 ano",
	"1 a 3 anos",
	"3 a 5 anos",
	"Mais de 5 anos"
];
var formatPhoneBR = (raw) => {
	const d = raw.replace(/\D/g, "").slice(0, 11);
	if (d.length <= 2) return d.length ? `(${d}` : "";
	if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
	if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
	return `(${d.slice(0, 2)}) ${d.slice(2, 3)} ${d.slice(3, 7)}-${d.slice(7)}`;
};
var TOTAL_STEPS = 3;
var CadastroPrestador = () => {
	const [step, setStep] = (0, import_react.useState)(1);
	const [done, setDone] = (0, import_react.useState)(false);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [detecting, setDetecting] = (0, import_react.useState)(false);
	const [acceptedFinal, setAcceptedFinal] = (0, import_react.useState)(false);
	const [coverage, setCoverage] = (0, import_react.useState)([]);
	const [coverageLoading, setCoverageLoading] = (0, import_react.useState)(false);
	const [nome, setNome] = (0, import_react.useState)("");
	const [telefone, setTelefone] = (0, import_react.useState)("");
	const [especialidade, setEspecialidade] = (0, import_react.useState)("");
	const [experiencia, setExperiencia] = (0, import_react.useState)("");
	const [cidade, setCidade] = (0, import_react.useState)("");
	const [uf, setUf] = (0, import_react.useState)("");
	const [observacoes, setObservacoes] = (0, import_react.useState)("");
	const [accepted, setAccepted] = (0, import_react.useState)(false);
	const [confirmedLoc, setConfirmedLoc] = (0, import_react.useState)(false);
	const [detectedSource, setDetectedSource] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const saved = getUserLocation();
		if (saved?.city) setCidade(saved.city);
		autoDetect();
		loadCoverage();
		trackPartnerQuizOpen({ surface: "cadastro_prestador" });
	}, []);
	const loadCoverage = async () => {
		setCoverageLoading(true);
		try {
			const { data, error } = await supabase.rpc("partner_coverage_stats");
			if (!error && Array.isArray(data)) setCoverage(data);
		} finally {
			setCoverageLoading(false);
		}
	};
	const autoDetect = async () => {
		setDetecting(true);
		try {
			const gps = await detectByGPS();
			if (gps?.city) {
				setCidade((c) => c || gps.city);
				setDetectedSource("GPS");
				return;
			}
			const ip = await fetch("https://ipapi.co/json/", { cache: "no-store" }).then((r) => r.ok ? r.json() : null).catch(() => null);
			if (ip?.city) {
				setCidade((c) => c || ip.city);
				if (ip.region_code) setUf((u) => u || String(ip.region_code).toUpperCase());
				setDetectedSource("IP/operadora");
				return;
			}
			setDetectedSource(null);
		} finally {
			setDetecting(false);
		}
	};
	const valid1 = nome.trim().length >= 2 && telefone.replace(/\D/g, "").length >= 10;
	const valid2 = !!especialidade && !!experiencia;
	const valid3 = cidade.trim().length >= 2 && /^[A-Z]{2}$/.test(uf) && accepted && confirmedLoc;
	const next = () => {
		if (step === 1 && !valid1) return toast.error("Preencha nome e WhatsApp.");
		if (step === 2 && !valid2) return toast.error("Escolha sua especialidade e experiência.");
		setStep((s) => {
			const nx = s + 1;
			trackPartnerQuizStep(nx, {
				surface: "cadastro_prestador",
				service: especialidade
			});
			return nx;
		});
	};
	const submit = async () => {
		if (!valid3) {
			toast.error("Confirme cidade, UF e o aceite dos termos.");
			return;
		}
		setSubmitting(true);
		try {
			const { error } = await supabase.from("partner_registrations").insert({
				nome: nome.trim(),
				telefone: telefone.trim(),
				cidade: cidade.trim(),
				uf: uf.trim().toUpperCase(),
				especialidade,
				experiencia,
				observacoes: observacoes.trim() || null,
				detected_source: detectedSource,
				confirmed_location: confirmedLoc,
				status: "pending"
			});
			if (error) throw error;
			invokeFunction("notify-admin", { body: {
				type: "partner",
				data: {
					nome: nome.trim(),
					telefone: telefone.trim(),
					cidade: cidade.trim(),
					uf: uf.trim().toUpperCase(),
					especialidade,
					experiencia
				}
			} }).catch(() => {});
			trackPartner({
				city: cidade,
				neighborhood: uf,
				service: especialidade,
				surface: "cadastro_prestador_quiz",
				label: `partner_${uf.toLowerCase()}`
			});
			setDone(true);
			toast.success("Cadastro recebido! Acesso liberado.");
		} catch (e) {
			toast.error(`Não foi possível salvar: ${e?.message || "tente novamente"}`);
		} finally {
			setSubmitting(false);
		}
	};
	const pct = Math.round((step - (done ? 0 : 1) + (done ? 3 : 0)) / TOTAL_STEPS * 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main-content",
		className: "min-h-screen bg-background",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Cadastro de Prestador Parceiro | Mestre dos Serviços" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "description",
				content: "Cadastre-se como prestador parceiro do Mestre dos Serviços. Quiz rápido, sem mensalidade. Após o envio, libere o acesso à comunidade."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "robots",
				content: "noindex,nofollow"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "canonical",
				href: "https://www.mestredosservicos.com.br/cadastro-prestador"
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "container py-10 md:py-16 max-w-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center mb-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-semibold mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Handshake, { className: "h-4 w-4" }), " Cadastro de Parceiro"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl md:text-4xl font-bold text-foreground mb-2",
							children: "Quero ser prestador parceiro"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground text-sm md:text-base",
							children: "Quiz rápido (3 etapas). Ao concluir, você recebe o link da nossa comunidade no WhatsApp."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 mb-6 flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5 text-amber-700 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-sm text-amber-900",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold mb-1",
							children: "Atenção — regra da parceria"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "leading-relaxed",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Sair do grupo da comunidade" }),
								" equivale ao",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: " cancelamento automático da parceria" }),
								". Enquanto você participa do grupo, sua conta de parceiro permanece ativa e elegível a receber chamados."
							]
						})]
					})]
				}),
				!done ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-border bg-card p-5 md:p-6 space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-[11px] text-muted-foreground mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Etapa ",
								step,
								" de ",
								TOTAL_STEPS
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold",
								children: [pct, "%"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-2 w-full bg-muted rounded-full overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full bg-primary transition-all duration-300",
								style: { width: `${pct}%` }
							})
						})] }),
						step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "nome",
								children: "Nome completo"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "nome",
								value: nome,
								onChange: (e) => setNome(e.target.value),
								maxLength: 120
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "tel",
								children: "WhatsApp"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "tel",
								type: "tel",
								inputMode: "tel",
								value: telefone,
								onChange: (e) => setTelefone(formatPhoneBR(e.target.value)),
								placeholder: "(41) 9 9999-9999",
								maxLength: 20
							})] })]
						}),
						step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "mb-2 block",
								children: "Sua especialidade principal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup, {
								value: especialidade,
								onValueChange: setEspecialidade,
								className: "grid grid-cols-2 gap-2",
								children: SPECIALTIES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
									className: "flex items-center gap-2 border border-border rounded-lg p-2 cursor-pointer hover:bg-muted text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, { value: s }), s]
								}, s))
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "mb-2 block",
								children: "Tempo de experiência"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup, {
								value: experiencia,
								onValueChange: setExperiencia,
								className: "grid grid-cols-2 gap-2",
								children: EXPERIENCES.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
									className: "flex items-center gap-2 border border-border rounded-lg p-2 cursor-pointer hover:bg-muted text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, { value: e }), e]
								}, e))
							})] })]
						}),
						step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-lg border border-dashed border-primary/40 bg-primary/5 p-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-3 mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Locate, { className: "h-4 w-4 text-primary mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-semibold",
												children: "Sua região"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground",
												children: detecting ? "Detectando…" : detectedSource ? `Detectado via ${detectedSource}.` : "Não detectado — preencha manualmente."
											})] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											variant: "outline",
											size: "sm",
											onClick: autoDetect,
											disabled: detecting,
											className: "h-8",
											children: detecting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : "Detectar"
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-3 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "cidade",
											children: "Cidade"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "cidade",
											value: cidade,
											onChange: (e) => setCidade(e.target.value),
											maxLength: 120
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "uf",
										children: "UF"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "uf",
										value: uf,
										onChange: (e) => setUf(e.target.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 2)),
										placeholder: "PR",
										maxLength: 2
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "obs",
									children: "Observações (opcional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "obs",
									value: observacoes,
									onChange: (e) => setObservacoes(e.target.value.slice(0, 1e3)),
									placeholder: "Bairros que atende, ferramentas próprias, veículo…",
									rows: 3
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
									className: "flex items-center gap-2 cursor-pointer text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										checked: confirmedLoc,
										onCheckedChange: (v) => setConfirmedLoc(v === true)
									}), "Confirmo que cidade e UF acima estão corretas."]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-border bg-muted/30 p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 mb-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "h-4 w-4 text-primary" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-semibold",
													children: "Análise de cobertura"
												}),
												coverageLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin text-muted-foreground" })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-muted-foreground mb-2",
											children: "Ranking de parceiros já cadastrados por cidade/UF e especialidade. Veja a disponibilidade antes de enviar."
										}),
										(() => {
											const ufFilter = uf.trim().toUpperCase();
											const cityFilter = cidade.trim().toLowerCase();
											const filtered = coverage.filter((c) => ufFilter ? c.uf === ufFilter : true).filter((c) => cityFilter ? c.cidade.toLowerCase().includes(cityFilter) : true).slice(0, 8);
											if (coverage.length === 0 && !coverageLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground",
												children: "Ainda sem parceiros cadastrados — você pode ser o primeiro na sua região!"
											});
											if (filtered.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-amber-700",
												children: "Nenhum parceiro na sua cidade/UF ainda. Excelente oportunidade de cobertura!"
											});
											const max = filtered[0]?.total || 1;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "space-y-1.5",
												children: filtered.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-0.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex justify-between text-[11px]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-medium",
															children: [
																c.cidade,
																"/",
																c.uf,
																" — ",
																c.especialidade
															]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "tabular-nums text-muted-foreground",
															children: c.total
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "h-1.5 bg-muted rounded overflow-hidden",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "h-full bg-primary",
															style: { width: `${c.total / max * 100}%` }
														})
													})]
												}, i))
											});
										})()
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg bg-muted/50 border border-border p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-2 text-sm mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5 text-primary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-muted-foreground leading-relaxed",
											children: [
												"Aceito os",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
													to: "/termos-orcamento-pre-aprovado",
													target: "_blank",
													className: "underline text-primary",
													children: "Termos e Condições"
												}),
												" ",
												"e entendo que ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "sair da comunidade do WhatsApp encerra automaticamente minha parceria" }),
												"."
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
										className: "flex items-center gap-2 cursor-pointer text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											checked: accepted,
											onCheckedChange: (v) => setAccepted(v === true)
										}), "Li e aceito os termos da parceria"]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row gap-2 pt-2",
							children: [
								step > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									onClick: () => setStep(step - 1),
									className: "gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Voltar"]
								}),
								step < TOTAL_STEPS && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									onClick: next,
									className: "gap-2 sm:ml-auto",
									children: ["Continuar ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
								}),
								step === TOTAL_STEPS && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									onClick: submit,
									disabled: submitting,
									className: "gap-2 sm:ml-auto bg-[#25D366] hover:bg-[#128C7E] text-white",
									children: [submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), "Enviar cadastro"]
								})
							]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-green-500/40 bg-green-500/5 p-6 text-center space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-6 w-6" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl md:text-2xl font-bold text-foreground",
							children: "Cadastro recebido!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground max-w-md mx-auto",
							children: [
								"Sua candidatura foi salva. Para ativar sua parceria, entre na nossa comunidade no WhatsApp. ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Lembre-se:" }),
								" sair do grupo encerra automaticamente a parceria."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-lg border border-amber-500/40 bg-amber-500/5 p-3 text-left",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								className: "flex items-start gap-2 cursor-pointer text-xs leading-relaxed",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									checked: acceptedFinal,
									onCheckedChange: (v) => setAcceptedFinal(v === true),
									className: "mt-0.5"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Confirmo que li e aceito as ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Regras da Comunidade" }),
									" e",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/termos-orcamento-pre-aprovado",
										target: "_blank",
										className: "underline text-primary",
										children: "Termos de Parceria"
									}),
									". Entendo que sair do grupo encerra automaticamente minha parceria."
								] })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "lg",
							disabled: !acceptedFinal,
							className: "gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white cta-shine",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: COMMUNITY_URL,
								target: "_blank",
								rel: "noopener noreferrer",
								onClick: (e) => {
									if (!acceptedFinal) {
										e.preventDefault();
										toast.error("Marque o aceite das regras antes de entrar na comunidade.");
										return;
									}
									trackPartnerCommunityClick({
										surface: "cadastro_prestador_done",
										label: "partner_join",
										service: especialidade,
										city: cidade,
										neighborhood: uf
									});
									trackCommunity({
										surface: "cadastro_prestador_done",
										label: "partner_join"
									});
								},
								"aria-disabled": !acceptedFinal,
								className: !acceptedFinal ? "pointer-events-none opacity-60" : "",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), " Entrar na comunidade"]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-muted-foreground",
							children: [
								"Ao entrar você concorda com as",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/termos-orcamento-pre-aprovado",
									className: "underline",
									children: "regras da parceria e privacidade"
								}),
								"."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground pt-2",
							children: [
								"Já é parceiro?",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/meu-cadastro-prestador",
									className: "underline text-primary",
									children: "Acesse a área do parceiro"
								}),
								" ",
								"para ver o status e atualizar seus dados."
							]
						})
					]
				})
			]
		})]
	});
};
var SplitComponent = CadastroPrestador;
//#endregion
export { SplitComponent as component };
