import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime, h as Slot } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/button-CrpCI1CI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 font-display", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:bg-navy-light shadow-card hover:shadow-card-hover",
			destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
			outline: "border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground",
			secondary: "bg-secondary text-secondary-foreground hover:bg-gold-dark shadow-gold hover:shadow-lg",
			ghost: "hover:bg-muted hover:text-foreground",
			link: "text-primary underline-offset-4 hover:underline",
			hero: "bg-secondary text-secondary-foreground hover:bg-gold-light shadow-gold animate-pulse-glow hover:animate-none font-bold",
			whatsapp: "bg-[#25D366] text-primary-foreground hover:bg-[#128C7E] shadow-lg hover:shadow-xl"
		},
		size: {
			default: "h-11 px-6 py-2",
			sm: "h-9 rounded-md px-4",
			lg: "h-14 rounded-xl px-8 text-base",
			xl: "h-16 rounded-xl px-10 text-lg",
			icon: "h-10 w-10"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
//#endregion
export { buttonVariants as n, Button as t };
