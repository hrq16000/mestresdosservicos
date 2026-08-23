import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { Hn as CircleCheck, Nn as Copy, On as Download, x as TriangleAlert, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-C1lk71_d.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/google-business-v0WFiMV6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STORAGE_KEY = "mds:gbp-composer:v1";
var BANNED = [
	"melhor",
	"o mais barato",
	"número 1",
	"numero 1",
	"nº 1",
	"líder de mercado",
	"lider de mercado",
	"imbatível",
	"imbativel",
	"100% garantido",
	"garantia total",
	"insuperável",
	"insuperavel",
	"único"
];
function findBannedTerms(text) {
	const lower = text.toLowerCase();
	return BANNED.filter((t) => lower.includes(t));
}
var DEFAULTS = {
	nome: "Mestre dos Serviços",
	categoriaPrincipal: "Serviço de manutenção e reparo",
	categoriasSecundarias: "Eletricista, Encanador, Assistência técnica de computadores",
	telefone: "+55 41 99745-2053",
	whatsapp: "+55 41 99745-2053",
	email: "",
	site: "https://www.mestredosservicos.com.br",
	endereco: "",
	cep: "",
	cnpj: "",
	areaAtendimento: "Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo",
	servicos: "Elétrica residencial\nHidráulica e vazamentos\nMarido de aluguel\nMontagem de móveis\nAssistência técnica de computadores\nRedes e Wi-Fi\nCFTV e interfones",
	descricao: "Serviços técnicos residenciais e empresariais em Curitiba e região metropolitana. Atendimento por WhatsApp com triagem por fotos e vídeos, orçamento por escrito antes da execução e garantia registrada em ordem de serviço."
};
function download(name, content, mime) {
	const blob = new Blob([content], { type: mime });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = name;
	a.click();
	URL.revokeObjectURL(url);
}
var GoogleBusinessPanel = () => {
	const [data, setData] = (0, import_react.useState)(DEFAULTS);
	(0, import_react.useEffect)(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (raw) setData({
				...DEFAULTS,
				...JSON.parse(raw)
			});
		} catch {}
	}, []);
	(0, import_react.useEffect)(() => {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
		} catch {}
	}, [data]);
	const set = (k) => (e) => setData((d) => ({
		...d,
		[k]: e.target.value
	}));
	const banned = (0, import_react.useMemo)(() => findBannedTerms(`${data.descricao} ${data.servicos}`), [data.descricao, data.servicos]);
	const napOk = Boolean(data.nome && data.telefone && data.site && (data.endereco || data.areaAtendimento));
	const descLen = data.descricao.length;
	const exportText = (0, import_react.useMemo)(() => [
		`NOME: ${data.nome}`,
		`CATEGORIA PRINCIPAL: ${data.categoriaPrincipal}`,
		`CATEGORIAS SECUNDÁRIAS: ${data.categoriasSecundarias}`,
		`TELEFONE: ${data.telefone}`,
		`WHATSAPP: ${data.whatsapp}`,
		`E-MAIL: ${data.email}`,
		`SITE: ${data.site}`,
		`ENDEREÇO: ${data.endereco || "(service area business — sem endereço público)"}`,
		`CEP: ${data.cep}`,
		`CNPJ: ${data.cnpj}`,
		`ÁREA DE ATENDIMENTO: ${data.areaAtendimento}`,
		``,
		`SERVIÇOS:`,
		...data.servicos.split("\n").filter(Boolean).map((s) => `- ${s.trim()}`),
		``,
		`DESCRIÇÃO (${descLen}/750):`,
		data.descricao
	].join("\n"), [data, descLen]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Composer do Google Business Profile | Painel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "noindex, nofollow"
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			className: "container mx-auto max-w-5xl px-4 py-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
					to: "/admin",
					className: "mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Voltar ao painel"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold",
					children: "Google Business Profile — composição e validação"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Componha categoria, serviços, descrição e NAP, valide superlativos proibidos e exporte o texto pronto para revisar e publicar."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 grid gap-6 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "NAP e identificação"
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "grid gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "nome",
								children: "Nome do negócio"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "nome",
								value: data.nome,
								onChange: set("nome")
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "tel",
								children: "Telefone"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "tel",
								value: data.telefone,
								onChange: set("telefone")
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "wpp",
								children: "WhatsApp"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "wpp",
								value: data.whatsapp,
								onChange: set("whatsapp")
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "email",
								children: "E-mail"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "email",
								type: "email",
								value: data.email,
								onChange: set("email")
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "site",
								children: "Site"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "site",
								value: data.site,
								onChange: set("site")
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "end",
								children: "Endereço (deixe vazio se atende só em campo)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "end",
								value: data.endereco,
								onChange: set("endereco")
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "cep",
									children: "CEP"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "cep",
									value: data.cep,
									onChange: set("cep")
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "cnpj",
									children: "CNPJ"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "cnpj",
									value: data.cnpj,
									onChange: set("cnpj")
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "area",
								children: "Área de atendimento"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								id: "area",
								rows: 2,
								value: data.areaAtendimento,
								onChange: set("areaAtendimento")
							})] })
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "Categoria, serviços e descrição"
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "grid gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "cat",
								children: "Categoria principal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "cat",
								value: data.categoriaPrincipal,
								onChange: set("categoriaPrincipal")
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "cat2",
								children: "Categorias secundárias (separadas por vírgula)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "cat2",
								value: data.categoriasSecundarias,
								onChange: set("categoriasSecundarias")
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "serv",
								children: "Serviços (um por linha)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								id: "serv",
								rows: 7,
								value: data.servicos,
								onChange: set("servicos")
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "desc",
									children: "Descrição do negócio"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "desc",
									rows: 6,
									value: data.descricao,
									onChange: set("descricao")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: `mt-1 text-xs ${descLen > 750 ? "text-destructive" : "text-muted-foreground"}`,
									children: [descLen, "/750 caracteres"]
								})
							] })
						]
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "mt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "Validação"
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "space-y-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-2",
								children: [
									napOk ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-primary" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 text-destructive" }),
									"NAP ",
									napOk ? "completo (nome, telefone, site e localização)" : "incompleto — preencha nome, telefone, site e endereço ou área"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-2",
								children: [descLen <= 750 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-primary" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 text-destructive" }), "Descrição dentro do limite do Google (750 caracteres)"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-start gap-2",
								children: [banned.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mt-0.5 h-4 w-4 text-primary" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 h-4 w-4 text-destructive" }), banned.length === 0 ? "Sem superlativos ou promessas proibidas" : `Termos a remover: ${banned.join(", ")}`]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "export",
							children: "Texto pronto para revisar e postar"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "export",
							readOnly: true,
							rows: 14,
							value: exportText,
							className: "mt-1 font-mono text-xs"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "gap-2",
								onClick: () => {
									navigator.clipboard.writeText(exportText);
									toast.success("Conteúdo copiado.");
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4" }), " Copiar tudo"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								className: "gap-2",
								onClick: () => download("google-business-profile.txt", exportText, "text/plain;charset=utf-8"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), " Baixar .txt"]
							})]
						})
					]
				})
			]
		})]
	});
};
var SplitComponent = GoogleBusinessPanel;
//#endregion
export { SplitComponent as component };
