import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { Ct as MessageCircle, sn as Gamepad2, vr as ArrowRight, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-s-1huv4W.mjs";
import { t as MediaRequiredNotice } from "./MediaRequiredNotice-9rGkr82_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/VideoGameQuizDialog-BYDUeWft.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CONSOLES = [
	"PlayStation 5 / PS5 Slim / PS5 Pro",
	"PlayStation 4 (Fat / Slim / Pro)",
	"PlayStation 3",
	"Xbox Series X / S",
	"Xbox One (Fat / S / X)",
	"Xbox 360",
	"Nintendo Switch (OLED / Lite / V2)",
	"Outro / Retro (Wii, PSP, etc.)"
];
var DEFEITOS = [
	"Não liga (BLOD / YLOD / RROD / brick)",
	"Esquenta e desliga sozinho",
	"Leitor não puxa o disco",
	"HDMI sem imagem",
	"Lentidão / travamentos (quero SSD)",
	"Joy-Con / Dualsense ‘drift’",
	"Outro defeito"
];
var PRAZOS = [
	"Hoje (urgente)",
	"Esta semana",
	"Sem pressa, só orçamento"
];
var VideoGameQuizDialog = ({ open, onOpenChange, contextLabel }) => {
	const [step, setStep] = (0, import_react.useState)(0);
	const [console, setConsole] = (0, import_react.useState)("");
	const [defeito, setDefeito] = (0, import_react.useState)("");
	const [prazo, setPrazo] = (0, import_react.useState)("");
	const [nome, setNome] = (0, import_react.useState)("");
	const reset = () => {
		setStep(0);
		setConsole("");
		setDefeito("");
		setPrazo("");
		setNome("");
	};
	const close = () => {
		onOpenChange(false);
		setTimeout(reset, 300);
	};
	const send = () => {
		const lines = [
			"Olá! Quero orçamento para conserto de videogame.",
			contextLabel ? `Página de origem: ${contextLabel}` : null,
			nome ? `Meu nome: ${nome}` : null,
			`Console: ${console}`,
			`Defeito: ${defeito}`,
			`Prazo desejado: ${prazo}`
		].filter(Boolean);
		const url = `https://wa.me/5541997452053?text=${encodeURIComponent(lines.join("\n"))}`;
		window.open(url, "_blank", "noopener,noreferrer");
		close();
	};
	const canNext = step === 0 && !!console || step === 1 && !!defeito || step === 2 && !!prazo;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (o) => o ? onOpenChange(o) : close(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gamepad2, { className: "h-5 w-5 text-secondary" }), "Quiz rápido — Conserto de Videogame"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "3 passos para já enviar a mensagem certa no WhatsApp. Diagnóstico R$ 90, reparo a partir de R$ 300." })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaRequiredNotice, { step: "quiz" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-1 mb-2",
					children: [
						0,
						1,
						2
					].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-1 flex-1 rounded ${i <= step ? "bg-secondary" : "bg-muted"}` }, i))
				}),
				step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						className: "text-sm",
						children: "Qual é o seu console?"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-2",
						children: CONSOLES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setConsole(c),
							className: `text-left text-sm px-3 py-2 rounded-lg border transition-colors ${console === c ? "bg-secondary text-secondary-foreground border-secondary" : "bg-card hover:bg-muted"}`,
							children: c
						}, c))
					})]
				}),
				step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						className: "text-sm",
						children: "Qual é o defeito principal?"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-2",
						children: DEFEITOS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setDefeito(d),
							className: `text-left text-sm px-3 py-2 rounded-lg border transition-colors ${defeito === d ? "bg-secondary text-secondary-foreground border-secondary" : "bg-card hover:bg-muted"}`,
							children: d
						}, d))
					})]
				}),
				step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						className: "text-sm",
						children: "Qual o prazo desejado?"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-2 mt-2",
						children: PRAZOS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setPrazo(p),
							className: `text-left text-sm px-3 py-2 rounded-lg border transition-colors ${prazo === p ? "bg-secondary text-secondary-foreground border-secondary" : "bg-card hover:bg-muted"}`,
							children: p
						}, p))
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "vg-nome",
						className: "text-sm",
						children: "Seu nome (opcional)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "vg-nome",
						value: nome,
						onChange: (e) => setNome(e.target.value),
						placeholder: "Ex.: João",
						className: "mt-1"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
					className: "flex-row justify-between gap-2 mt-2",
					children: [step > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						onClick: () => setStep((s) => s - 1),
						className: "gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Voltar"]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), step < 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						disabled: !canNext,
						onClick: () => setStep((s) => s + 1),
						className: "gap-1",
						children: ["Próximo ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						disabled: !prazo,
						onClick: send,
						className: "gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), " Enviar no WhatsApp"]
					})]
				})
			]
		})
	});
};
//#endregion
export { VideoGameQuizDialog as t };
