import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { a as useParams } from "./router-compat-CKnoI-jC.mjs";
import { t as NotFound } from "./NotFound-DrIU-AIZ.mjs";
import { n as SILO_CITIES, r as SiloLocalTemplate, t as SILOS } from "./SiloLocalTemplate-CCMHvITI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/InterfoniaPage-xWm3Fi12.js
var import_jsx_runtime = require_jsx_runtime();
var InterfoniaPage = () => {
	const { citySlug } = useParams();
	const silo = SILOS.interfonia;
	if (!citySlug) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiloLocalTemplate, { silo });
	const c = SILO_CITIES.find((x) => x.citySlug === citySlug);
	if (!c) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiloLocalTemplate, {
		silo,
		city: c.city,
		citySlug: c.citySlug
	});
};
//#endregion
export { InterfoniaPage as t };
