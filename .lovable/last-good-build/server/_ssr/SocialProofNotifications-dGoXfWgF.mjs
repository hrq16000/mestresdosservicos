import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
import { Fn as Clock, Gt as Info, Ot as MapPin, f as Users, n as X } from "../_libs/lucide-react.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as Switch } from "./switch-BXNTxolN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SocialProofNotifications-dGoXfWgF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SocialProofNotifications_exports = /* @__PURE__ */ __exportAll({
	SocialProofControl: () => SocialProofControl,
	default: () => SocialProofNotifications
});
var DEFAULT_CITIES = [
	"Curitiba",
	"São José dos Pinhais",
	"Pinhais",
	"Colombo",
	"Araucária",
	"Campo Largo"
];
var useNotificationPreferences = () => {
	const [isEnabled, setIsEnabled] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		const saved = localStorage.getItem("socialProofEnabled");
		if (saved !== null) setIsEnabled(saved === "true");
	}, []);
	const toggleEnabled = (value) => {
		setIsEnabled(value);
		localStorage.setItem("socialProofEnabled", String(value));
	};
	return {
		isEnabled,
		toggleEnabled
	};
};
var SocialProofControl = () => {
	const { isEnabled, toggleEnabled } = useNotificationPreferences();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between p-4 bg-card border border-border rounded-lg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-0.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: "social-proof-toggle",
				className: "text-sm font-medium",
				children: "Avisos de Atividade"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: "Exibir notificações informativas sobre atividade recente"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
			id: "social-proof-toggle",
			checked: isEnabled,
			onCheckedChange: toggleEnabled
		})]
	});
};
var SocialProofNotifications = () => {
	const [currentNotification, setCurrentNotification] = (0, import_react.useState)(null);
	const [isVisible, setIsVisible] = (0, import_react.useState)(false);
	const { isEnabled } = useNotificationPreferences();
	const [userCity, setUserCity] = (0, import_react.useState)("sua região");
	const [hasWaited, setHasWaited] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const detectCity = async () => {
			try {
				const data = await (await fetch("https://ipapi.co/json/")).json();
				if (data.city) {
					const detectedCity = data.city;
					const matchedCity = DEFAULT_CITIES.find((city) => detectedCity.toLowerCase().includes(city.toLowerCase()) || city.toLowerCase().includes(detectedCity.toLowerCase()));
					setUserCity(matchedCity || detectedCity);
				}
			} catch (error) {
				setUserCity(DEFAULT_CITIES[Math.floor(Math.random() * DEFAULT_CITIES.length)]);
			}
		};
		detectCity();
	}, []);
	(0, import_react.useEffect)(() => {
		const timer = setTimeout(() => {
			setHasWaited(true);
		}, 25e3);
		return () => clearTimeout(timer);
	}, []);
	const generateNotification = (0, import_react.useCallback)(() => {
		const types = [
			"activity",
			"demand",
			"availability"
		];
		const type = types[Math.floor(Math.random() * types.length)];
		const city = Math.random() > .3 ? userCity : DEFAULT_CITIES[Math.floor(Math.random() * DEFAULT_CITIES.length)];
		let message = "";
		let icon = "location";
		switch (type) {
			case "activity":
				const activityMessages = [
					`Solicitações recentes de atendimento em ${city}`,
					`Atividade recente registrada na região de ${city}`,
					`Consultas de serviços técnicos em ${city} hoje`
				];
				message = activityMessages[Math.floor(Math.random() * activityMessages.length)];
				icon = "location";
				break;
			case "demand":
				const demandMessages = [
					"Profissionais em atendimento neste momento",
					"Alta demanda por serviços técnicos hoje",
					"Volume elevado de solicitações nesta semana"
				];
				message = demandMessages[Math.floor(Math.random() * demandMessages.length)];
				icon = "users";
				break;
			case "availability":
				const availabilityMessages = [
					"Disponibilidade variável conforme região e horário",
					"Horários de atendimento: Segunda a Sábado",
					"Equipe técnica disponível para agendamentos"
				];
				message = availabilityMessages[Math.floor(Math.random() * availabilityMessages.length)];
				icon = "clock";
		}
		return {
			id: Date.now(),
			type,
			message,
			icon
		};
	}, [userCity]);
	(0, import_react.useEffect)(() => {
		if (!isEnabled || !hasWaited) return;
		const showNotification = () => {
			const notification = generateNotification();
			setCurrentNotification(notification);
			setIsVisible(true);
			setTimeout(() => {
				setIsVisible(false);
			}, 6e3);
		};
		const initialTimeout = setTimeout(showNotification, 1e3);
		const interval = setInterval(() => {
			const randomDelay = Math.floor(Math.random() * 2e4) + 2e4;
			setTimeout(showNotification, randomDelay);
		}, 3e4);
		return () => {
			clearTimeout(initialTimeout);
			clearInterval(interval);
		};
	}, [
		isEnabled,
		hasWaited,
		generateNotification
	]);
	const handleClose = () => {
		setIsVisible(false);
	};
	const getIcon = () => {
		switch (currentNotification?.icon) {
			case "location": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-5 w-5 text-primary" });
			case "clock": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-5 w-5 text-muted-foreground" });
			case "users": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-5 w-5 text-primary" });
			default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "h-5 w-5 text-muted-foreground" });
		}
	};
	if (!currentNotification || !isEnabled || !hasWaited) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("fixed bottom-20 left-4 z-40 max-w-xs sm:max-w-sm", "transform transition-all duration-500 ease-out", isVisible ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-card border border-border/50 rounded-xl shadow-lg p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-shrink-0 w-10 h-10 bg-muted rounded-full flex items-center justify-center",
						children: getIcon()
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium text-foreground leading-snug",
							children: currentNotification.message
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground mt-1 flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "h-3 w-3" }), "Informação baseada em atividade recente"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: handleClose,
						className: "flex-shrink-0 p-1 hover:bg-muted rounded-full transition-colors",
						"aria-label": "Fechar notificação",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4 text-muted-foreground" })
					})
				]
			})
		})
	});
};
//#endregion
export { SocialProofNotifications_exports as n, SocialProofControl as t };
