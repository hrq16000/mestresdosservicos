globalThis.__nitro_main__ = import.meta.url;
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/3230f397867a870af9beb5f596be2737.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"20-2yz+fDLCSPaMJsS4oVuTtJVhLO8\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 32,
		"path": "../client/3230f397867a870af9beb5f596be2737.txt"
	},
	"/ads.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"5c-uyVuYPUPJuhBPG1azHB6XdmcjEg\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 92,
		"path": "../client/ads.txt"
	},
	"/apple-touch-icon.png": {
		"type": "image/png",
		"etag": "\"500e-27Jyps6TSZBT0indqApe8dYl8ck\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 20494,
		"path": "../client/apple-touch-icon.png"
	},
	"/favicon-32.png": {
		"type": "image/png",
		"etag": "\"713-2UyVsDc8PcY9hmLV9qe2Q14RTSk\"",
		"mtime": "2026-08-23T05:10:57.072Z",
		"size": 1811,
		"path": "../client/favicon-32.png"
	},
	"/llms.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"1994-2De8Hu2gpGfVnnUi4exKSZTHzQc\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 6548,
		"path": "../client/llms.txt"
	},
	"/manifest.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"83d-LCDM+Uyk4R8qrp61dBmNRS0o7TY\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 2109,
		"path": "../client/manifest.webmanifest"
	},
	"/placeholder.svg": {
		"type": "image/svg+xml",
		"etag": "\"cb5-3cfZ/x0uNhX4kurZGAkOBE4K/G0\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 3253,
		"path": "../client/placeholder.svg"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a8f-yYR/hfa19EkWy5T5OLCZcDaX1zg\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 2703,
		"path": "../client/robots.txt"
	},
	"/logo.jpg": {
		"type": "image/jpeg",
		"etag": "\"d5cd-+39zIYBHQYVhgNXuN5nT4JSLvXs\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 54733,
		"path": "../client/logo.jpg"
	},
	"/favicon-16.png": {
		"type": "image/png",
		"etag": "\"298-X3IGx+nZyqXVIhFuxQDWlBpLDiI\"",
		"mtime": "2026-08-23T05:10:57.070Z",
		"size": 664,
		"path": "../client/favicon-16.png"
	},
	"/rss.xml": {
		"type": "application/xml",
		"etag": "\"6e61-V/IEX3r2rl9g+zk4ytrC+SRkD+A\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 28257,
		"path": "../client/rss.xml"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"1b975-G9t6hbiAXgFY7AnxckPkhW55oTg\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 113013,
		"path": "../client/favicon.png"
	},
	"/og-image.jpg": {
		"type": "image/jpeg",
		"etag": "\"1963e-cr64DqZ3qNFMhXCdVJ618veq9Bw\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 103998,
		"path": "../client/og-image.jpg"
	},
	"/sitemap-auto.xml": {
		"type": "application/xml",
		"etag": "\"39b8-5imlR2A17g80qG74jDgws/y4eQs\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 14776,
		"path": "../client/sitemap-auto.xml"
	},
	"/sitemap-blog.xml": {
		"type": "application/xml",
		"etag": "\"4466-eFeDrSlzAFNCm6t9pzDEYYrs5fQ\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 17510,
		"path": "../client/sitemap-blog.xml"
	},
	"/sitemap-eletronicos.xml": {
		"type": "application/xml",
		"etag": "\"db94-vzPphoI0R+JWOwWfwBPvJR6kRQE\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 56212,
		"path": "../client/sitemap-eletronicos.xml"
	},
	"/sitemap-facilities.xml": {
		"type": "application/xml",
		"etag": "\"829-Uxk1Gr01Pnvs5EYTd+6b8Us2r18\"",
		"mtime": "2026-08-23T05:10:57.068Z",
		"size": 2089,
		"path": "../client/sitemap-facilities.xml"
	},
	"/sitemap-hidraulica.xml": {
		"type": "application/xml",
		"etag": "\"156c-96FNavecvRTiArrDj5h1RWmA5ow\"",
		"mtime": "2026-08-23T05:10:57.068Z",
		"size": 5484,
		"path": "../client/sitemap-hidraulica.xml"
	},
	"/sitemap-index.xml": {
		"type": "application/xml",
		"etag": "\"5db-BSfEUkn2TGCzGjcB9nYA7qR2y7g\"",
		"mtime": "2026-08-23T05:10:57.068Z",
		"size": 1499,
		"path": "../client/sitemap-index.xml"
	},
	"/sitemap-interfones.xml": {
		"type": "application/xml",
		"etag": "\"1552-0Qor3krRFeqGAHzwdZFK5G7aKF8\"",
		"mtime": "2026-08-23T05:10:57.068Z",
		"size": 5458,
		"path": "../client/sitemap-interfones.xml"
	},
	"/sitemap-marcas-silos.xml": {
		"type": "application/xml",
		"etag": "\"409c-1RzRIKH0cG0GFJugtIsQAWBaprY\"",
		"mtime": "2026-08-23T05:10:57.068Z",
		"size": 16540,
		"path": "../client/sitemap-marcas-silos.xml"
	},
	"/sitemap-construcao.xml": {
		"type": "application/xml",
		"etag": "\"1728f-EZin2b8RG7czylFQY7RthKPsFhM\"",
		"mtime": "2026-08-23T05:10:57.068Z",
		"size": 94863,
		"path": "../client/sitemap-construcao.xml"
	},
	"/sitemap-locations.xml": {
		"type": "application/xml",
		"etag": "\"25f72-hawvj3YfCSnILT9KH2sW1RluZoE\"",
		"mtime": "2026-08-23T05:10:57.068Z",
		"size": 155506,
		"path": "../client/sitemap-locations.xml"
	},
	"/atom.xml": {
		"type": "application/xml",
		"etag": "\"92be-hk0YWU5SmWYwe7fvNv0SUmA6LuA\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 37566,
		"path": "../client/atom.xml"
	},
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"9e5-Zwj6rxStrZROPEe0OxaqpZEzIZM\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 2533,
		"path": "../client/favicon.ico"
	},
	"/sitemap-premium.xml": {
		"type": "application/xml",
		"etag": "\"8fb-4hL0fLDldrXKtJ2IxCrAbe/pw+E\"",
		"mtime": "2026-08-23T05:10:57.068Z",
		"size": 2299,
		"path": "../client/sitemap-premium.xml"
	},
	"/sitemap-neighborhoods.xml": {
		"type": "application/xml",
		"etag": "\"3c7a-vlV/Snjrp6qS0Sq6zKfeBHDY488\"",
		"mtime": "2026-08-23T05:10:57.068Z",
		"size": 15482,
		"path": "../client/sitemap-neighborhoods.xml"
	},
	"/sitemap-services.xml": {
		"type": "application/xml",
		"etag": "\"3f7d-1bFJ7LkRYt6d5X/oN8iQEaTKsLU\"",
		"mtime": "2026-08-23T05:10:57.068Z",
		"size": 16253,
		"path": "../client/sitemap-services.xml"
	},
	"/sitemap-servicos-cidade.xml": {
		"type": "application/xml",
		"etag": "\"1e3f-rmUYmvkcZRj3A+tJ588WCtnas/Q\"",
		"mtime": "2026-08-23T05:10:57.068Z",
		"size": 7743,
		"path": "../client/sitemap-servicos-cidade.xml"
	},
	"/sitemap-tecnicos-bairros.xml": {
		"type": "application/xml",
		"etag": "\"2b60-Nsn0NVx9YHlCaIKrA1dev+rGn+o\"",
		"mtime": "2026-08-23T05:10:57.068Z",
		"size": 11104,
		"path": "../client/sitemap-tecnicos-bairros.xml"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"5db-BSfEUkn2TGCzGjcB9nYA7qR2y7g\"",
		"mtime": "2026-08-23T05:10:57.068Z",
		"size": 1499,
		"path": "../client/sitemap.xml"
	},
	"/sitemap-tecnicos.xml": {
		"type": "application/xml",
		"etag": "\"d776-M7aTf3DBWSQuwA1ueib+2CdBqvM\"",
		"mtime": "2026-08-23T05:10:57.068Z",
		"size": 55158,
		"path": "../client/sitemap-tecnicos.xml"
	},
	"/banners/preciso-de-um-tecnico-640.gif": {
		"type": "image/gif",
		"etag": "\"570b0-wkWuzoL3wuRRKrxumd4wA7brAU8\"",
		"mtime": "2026-08-23T05:10:57.066Z",
		"size": 356528,
		"path": "../client/banners/preciso-de-um-tecnico-640.gif"
	},
	"/banners/preciso-de-um-tecnico-640.png": {
		"type": "image/png",
		"etag": "\"1156a-z9Mh2hMTfp8CeXOu/ms/LdCvEkA\"",
		"mtime": "2026-08-23T05:10:57.068Z",
		"size": 71018,
		"path": "../client/banners/preciso-de-um-tecnico-640.png"
	},
	"/banners/preciso-de-um-tecnico-ar-condicionado.png": {
		"type": "image/png",
		"etag": "\"a8c5-uXFrRQkHMS8LJmMi6FfmRHD7KP8\"",
		"mtime": "2026-08-23T05:10:57.069Z",
		"size": 43205,
		"path": "../client/banners/preciso-de-um-tecnico-ar-condicionado.png"
	},
	"/banners/preciso-de-um-tecnico-cftv-640.gif": {
		"type": "image/gif",
		"etag": "\"562bb-56OfPGbz3RYG4emAerDevcHJC88\"",
		"mtime": "2026-08-23T05:10:57.069Z",
		"size": 352955,
		"path": "../client/banners/preciso-de-um-tecnico-cftv-640.gif"
	},
	"/banners/preciso-de-um-tecnico-ar-condicionado-640.gif": {
		"type": "image/gif",
		"etag": "\"5722e-kiNvR2jWZf1qng8B23OLL1uZHs4\"",
		"mtime": "2026-08-23T05:10:57.069Z",
		"size": 356910,
		"path": "../client/banners/preciso-de-um-tecnico-ar-condicionado-640.gif"
	},
	"/banners/preciso-de-um-tecnico-ar-condicionado-640.png": {
		"type": "image/png",
		"etag": "\"114f3-cH7Dhn07gR7GRrfTbSQB4btuywc\"",
		"mtime": "2026-08-23T05:10:57.069Z",
		"size": 70899,
		"path": "../client/banners/preciso-de-um-tecnico-ar-condicionado-640.png"
	},
	"/banners/preciso-de-um-tecnico-cftv-640.png": {
		"type": "image/png",
		"etag": "\"11293-9w/Zk79bnvi8PySgWElI3ZVcrJY\"",
		"mtime": "2026-08-23T05:10:57.071Z",
		"size": 70291,
		"path": "../client/banners/preciso-de-um-tecnico-cftv-640.png"
	},
	"/banners/preciso-de-um-tecnico-cftv.png": {
		"type": "image/png",
		"etag": "\"a830-8ORrRC6hQhrweoS6SSBarAfJmqw\"",
		"mtime": "2026-08-23T05:10:57.070Z",
		"size": 43056,
		"path": "../client/banners/preciso-de-um-tecnico-cftv.png"
	},
	"/banners/preciso-de-um-tecnico-eletrica-640.png": {
		"type": "image/png",
		"etag": "\"11615-XeWcGNC71s0LEL8e8OuBozBbkpY\"",
		"mtime": "2026-08-23T05:10:57.072Z",
		"size": 71189,
		"path": "../client/banners/preciso-de-um-tecnico-eletrica-640.png"
	},
	"/banners/preciso-de-um-tecnico-eletrica.png": {
		"type": "image/png",
		"etag": "\"aadc-07mgWvGYc+MRXYJ4LITemvOgoHA\"",
		"mtime": "2026-08-23T05:10:57.071Z",
		"size": 43740,
		"path": "../client/banners/preciso-de-um-tecnico-eletrica.png"
	},
	"/banners/preciso-de-um-tecnico-informatica-640.png": {
		"type": "image/png",
		"etag": "\"11268-C01d57JhWCaJQ/y3KTPXg26VVq4\"",
		"mtime": "2026-08-23T05:10:57.071Z",
		"size": 70248,
		"path": "../client/banners/preciso-de-um-tecnico-informatica-640.png"
	},
	"/banners/preciso-de-um-tecnico-informatica.png": {
		"type": "image/png",
		"etag": "\"aa0e-qFdkq2HRibULBcTt0dy8sBdpQg4\"",
		"mtime": "2026-08-23T05:10:57.071Z",
		"size": 43534,
		"path": "../client/banners/preciso-de-um-tecnico-informatica.png"
	},
	"/banners/preciso-de-um-tecnico-informatica-640.gif": {
		"type": "image/gif",
		"etag": "\"56393-MPr5/6XjDYj9gvBuodqzDaSid2s\"",
		"mtime": "2026-08-23T05:10:57.071Z",
		"size": 353171,
		"path": "../client/banners/preciso-de-um-tecnico-informatica-640.gif"
	},
	"/banners/preciso-de-um-tecnico-cftv.gif": {
		"type": "image/gif",
		"etag": "\"9e92b-6wRJFs0K4qmq9Qy2WoCy/LVIgZs\"",
		"mtime": "2026-08-23T05:10:57.070Z",
		"size": 649515,
		"path": "../client/banners/preciso-de-um-tecnico-cftv.gif"
	},
	"/banners/preciso-de-um-tecnico-eletrica-640.gif": {
		"type": "image/gif",
		"etag": "\"57104-lMJn5dFJ4xhDK3QK7llixy3pN40\"",
		"mtime": "2026-08-23T05:10:57.069Z",
		"size": 356612,
		"path": "../client/banners/preciso-de-um-tecnico-eletrica-640.gif"
	},
	"/banners/preciso-de-um-tecnico-ar-condicionado.gif": {
		"type": "image/gif",
		"etag": "\"9f321-y0UBOHAZ2QfTntHryN76eG5RI8I\"",
		"mtime": "2026-08-23T05:10:57.071Z",
		"size": 652065,
		"path": "../client/banners/preciso-de-um-tecnico-ar-condicionado.gif"
	},
	"/banners/preciso-de-um-tecnico-eletrica.gif": {
		"type": "image/gif",
		"etag": "\"9f486-vNPtkYWXxacJG3PWGXEYhCGgSKE\"",
		"mtime": "2026-08-23T05:10:57.072Z",
		"size": 652422,
		"path": "../client/banners/preciso-de-um-tecnico-eletrica.gif"
	},
	"/banners/preciso-de-um-tecnico-informatica.gif": {
		"type": "image/gif",
		"etag": "\"9ee7c-r0UEf/X4yyYCYVAA6Tu9y2IEA4g\"",
		"mtime": "2026-08-23T05:10:57.073Z",
		"size": 650876,
		"path": "../client/banners/preciso-de-um-tecnico-informatica.gif"
	},
	"/banners/preciso-de-um-tecnico.png": {
		"type": "image/png",
		"etag": "\"a836-uY8JhhMZXyInTL0gxjcb0NCUSvQ\"",
		"mtime": "2026-08-23T05:10:57.075Z",
		"size": 43062,
		"path": "../client/banners/preciso-de-um-tecnico.png"
	},
	"/assets/ArCondicionado-ynfzugrr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bed-2BoMS0Ns182dXamnmVmVsUptlDE\"",
		"mtime": "2026-08-23T05:10:53.973Z",
		"size": 3053,
		"path": "../client/assets/ArCondicionado-ynfzugrr.js"
	},
	"/assets/AlarmesPage--1h2Uxtc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19a-W7KcK1cjgptQ2X2I2bre2JmC0r8\"",
		"mtime": "2026-08-23T05:10:53.973Z",
		"size": 410,
		"path": "../client/assets/AlarmesPage--1h2Uxtc.js"
	},
	"/assets/Araucaria-BFWaSrlU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"349-qrSTnGbAABC9SsQ13YJyjrgL3aE\"",
		"mtime": "2026-08-23T05:10:53.973Z",
		"size": 841,
		"path": "../client/assets/Araucaria-BFWaSrlU.js"
	},
	"/assets/AssistenciaPremium-D3fXzpg-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2af3-2jM0Pit+jovLUQX4GfVgHAwGDZ0\"",
		"mtime": "2026-08-23T05:10:53.973Z",
		"size": 10995,
		"path": "../client/assets/AssistenciaPremium-D3fXzpg-.js"
	},
	"/assets/AssistenciaTecnica-C3iFehir.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2e22-1wbCuWS7zXN8HgWhgeY+P7/BJsg\"",
		"mtime": "2026-08-23T05:10:53.973Z",
		"size": 11810,
		"path": "../client/assets/AssistenciaTecnica-C3iFehir.js"
	},
	"/assets/AudioRepairPageTemplate-X7Z98cwv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"25d9-BmDba8JvvbSnjHXOBBzYH+IT744\"",
		"mtime": "2026-08-23T05:10:53.973Z",
		"size": 9689,
		"path": "../client/assets/AudioRepairPageTemplate-X7Z98cwv.js"
	},
	"/assets/B2BCnpjQuickForm-DcRlET8S.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16f4-nlSJmcxuBevLIRhFBLSsSMRd1/c\"",
		"mtime": "2026-08-23T05:10:53.973Z",
		"size": 5876,
		"path": "../client/assets/B2BCnpjQuickForm-DcRlET8S.js"
	},
	"/assets/B2BIntake-C1nbYXKx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ab8-eezVIsPSarMODs33pLE6c1yPBbo\"",
		"mtime": "2026-08-23T05:10:53.973Z",
		"size": 19128,
		"path": "../client/assets/B2BIntake-C1nbYXKx.js"
	},
	"/assets/B2BWhatsAppCTA-DM01pYzS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"706-n+y+ZCQ54cuf+ZCsnLKOLMRJS50\"",
		"mtime": "2026-08-23T05:10:53.973Z",
		"size": 1798,
		"path": "../client/assets/B2BWhatsAppCTA-DM01pYzS.js"
	},
	"/assets/BairroServicoPage-o44--tls.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4da5-moXKW18XjutZFOFYpEwvj+NKEi4\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 19877,
		"path": "../client/assets/BairroServicoPage-o44--tls.js"
	},
	"/assets/AboutServiceTemplate-DZe9FPf7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d69-jB7v6TGiG6+kNtYgzY/9Ro0hKsU\"",
		"mtime": "2026-08-23T05:10:53.973Z",
		"size": 7529,
		"path": "../client/assets/AboutServiceTemplate-DZe9FPf7.js"
	},
	"/assets/BairrosAtendidos-CQGXGSjD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d98-NlwzPsj8dA3ZLxOb/XKCZryNdwM\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 7576,
		"path": "../client/assets/BairrosAtendidos-CQGXGSjD.js"
	},
	"/assets/Blog-Datd4_EW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38a1-QhAibXLeogAvZw3ALa70u177CI4\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 14497,
		"path": "../client/assets/Blog-Datd4_EW.js"
	},
	"/assets/BlogPost-CV302825.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2539-8S2ipgkZgGoXeyLGEvgww3PKdDo\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 9529,
		"path": "../client/assets/BlogPost-CV302825.js"
	},
	"/assets/BarChart-GqpXtBD4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a525-FLrlpWq023+itK2tNw0YZOAE0ss\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 369957,
		"path": "../client/assets/BarChart-GqpXtBD4.js"
	},
	"/assets/BusinessContinuityPillars-B5yjCMrL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"387-LqyoB/8BkWJLf55jRFCCq7QHL6M\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 903,
		"path": "../client/assets/BusinessContinuityPillars-B5yjCMrL.js"
	},
	"/assets/BusinessInlineCTA-B6PGnC-2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29b-puMDuIvZR0zy/4WACRMRJ40UbJM\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 667,
		"path": "../client/assets/BusinessInlineCTA-B6PGnC-2.js"
	},
	"/banners/preciso-de-um-tecnico.gif": {
		"type": "image/gif",
		"etag": "\"9f229-+M/P2xrgax3Fx7DABG8++5PjHSQ\"",
		"mtime": "2026-08-23T05:10:57.072Z",
		"size": 651817,
		"path": "../client/banners/preciso-de-um-tecnico.gif"
	},
	"/assets/BusinessScopeIndicators-D81lNaf1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ae-YU1KVWLODwJ0W6aKChxTAOO/upw\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 686,
		"path": "../client/assets/BusinessScopeIndicators-D81lNaf1.js"
	},
	"/assets/CampoLargo-BYwemIiX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"336-aCLS2wDh8lmBLHjsVkLv0E01V6I\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 822,
		"path": "../client/assets/CampoLargo-BYwemIiX.js"
	},
	"/assets/CFTV-D3roT5Q-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"be5-SgOoMlj9y+0CaYXkpkVDF+M9zfo\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 3045,
		"path": "../client/assets/CFTV-D3roT5Q-.js"
	},
	"/assets/BusinessTrustStrip-atWnlp3I.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ce-ApLHWRF5goBiNL1FfUXMWEv3jOI\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 974,
		"path": "../client/assets/BusinessTrustStrip-atWnlp3I.js"
	},
	"/assets/CasesRelacionadosBlock-Czh3wo3e.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"84b-h1kgtT19FkH6MZjL/YdMMNcnCHs\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 2123,
		"path": "../client/assets/CasesRelacionadosBlock-Czh3wo3e.js"
	},
	"/assets/CasosPrediais-BVBtzGM9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1415-BNJ/qRceF3tlglSAjebML9JP9l4\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 5141,
		"path": "../client/assets/CasosPrediais-BVBtzGM9.js"
	},
	"/assets/CidadesAtendidas-DIPHPoFb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21d3-CHzVLgpmsYnE16xEkzc92IG7SlE\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 8659,
		"path": "../client/assets/CidadesAtendidas-DIPHPoFb.js"
	},
	"/assets/ClientTypes-BVJuemJ3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8df-E6xaAW/YuSOBlSX/y8f8E3OVfz0\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 2271,
		"path": "../client/assets/ClientTypes-BVJuemJ3.js"
	},
	"/assets/Comunidade-CFtHWlfA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2269-YWAYpwVkiiQ8aLqbEPlrQ0MAKk8\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 8809,
		"path": "../client/assets/Comunidade-CFtHWlfA.js"
	},
	"/assets/ConfiguracaoWifiCidade-DRtno_iK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"611-kk3gwVXaXIqr8bbu02UgfqnlqB0\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 1553,
		"path": "../client/assets/ConfiguracaoWifiCidade-DRtno_iK.js"
	},
	"/assets/ConfiguracaoWifiCuritiba-BTMDy4RC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2196-oOY9B1aozxch/gJFL0RHImOZE+Q\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 8598,
		"path": "../client/assets/ConfiguracaoWifiCuritiba-BTMDy4RC.js"
	},
	"/assets/ConsertoTVSmartCidade-C2O0OIwA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"69f-O397DzxcfVnkw8FauZZ8LkvUBdU\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 1695,
		"path": "../client/assets/ConsertoTVSmartCidade-C2O0OIwA.js"
	},
	"/assets/ConsertoTVSmartCuritiba-C_gYH0EA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ba3-nI6s1q5O2pvkcAoKObUcVZ8E8iA\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 7075,
		"path": "../client/assets/ConsertoTVSmartCuritiba-C_gYH0EA.js"
	},
	"/assets/ConsertoTelaTV-al9ejRKO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"370a-FnKspfq65maEjO3TKRCIWIL6Xwg\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 14090,
		"path": "../client/assets/ConsertoTelaTV-al9ejRKO.js"
	},
	"/assets/ConsertoVideoGame-Di-Hzx0B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"583d-g8pvaZD0sa8ICZIUDAzYArvn5mA\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 22589,
		"path": "../client/assets/ConsertoVideoGame-Di-Hzx0B.js"
	},
	"/assets/ConsertoTVTCLRoku-ygCs9XD_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8be8-sK1d0FiVO3uM6LwsyZY7bMFOAZY\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 35816,
		"path": "../client/assets/ConsertoTVTCLRoku-ygCs9XD_.js"
	},
	"/assets/Colombo-CDYmVEob.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"371-++H17UJGZ6JoT7+VYpJvvjNj1vY\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 881,
		"path": "../client/assets/Colombo-CDYmVEob.js"
	},
	"/assets/Contato-c4A3ypFu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24cc-b+dJpCTbqOmAVOLV5rG9v+oJ0CQ\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 9420,
		"path": "../client/assets/Contato-c4A3ypFu.js"
	},
	"/assets/ContextualServiceLinks-evL6AfaJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41b-4Zpe4ivj7dPPFFFLpDb/p8zHTvo\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 1051,
		"path": "../client/assets/ContextualServiceLinks-evL6AfaJ.js"
	},
	"/assets/CtaQrCode-Dnb2e8IM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a0-ijmi/Qc4XX09SBzIdHKwGVd40EU\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 1696,
		"path": "../client/assets/CtaQrCode-Dnb2e8IM.js"
	},
	"/assets/Curitiba-BNNOu0df.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"572-47F7Wud6+YjwbdLF8+5YAFhjuHM\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 1394,
		"path": "../client/assets/Curitiba-BNNOu0df.js"
	},
	"/assets/Combination-BRtzDXww.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"56d7-j2m2t9OqJsR73v3YTYnNpMYHYuE\"",
		"mtime": "2026-08-23T05:10:53.974Z",
		"size": 22231,
		"path": "../client/assets/Combination-BRtzDXww.js"
	},
	"/assets/ConstructionPageTemplate-Bo697lZO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d88-daP0nFxJ+dFfwvaGZ7uEFa/Cp1A\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 19848,
		"path": "../client/assets/ConstructionPageTemplate-Bo697lZO.js"
	},
	"/assets/ConstrucaoCategoria-456P08z6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"25d-u85AYc/kqtCdMLTSuFghdDxlLZA\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 605,
		"path": "../client/assets/ConstrucaoCategoria-456P08z6.js"
	},
	"/assets/Drywall-CyKhifGl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cbe-c61/23+LUbgvVm1OWAJdD49Us7Q\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 3262,
		"path": "../client/assets/Drywall-CyKhifGl.js"
	},
	"/assets/Eletrica-I9yhXdbt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d99-Gw6nDkD9+/YD1+ByB6cD4LH6tbw\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 3481,
		"path": "../client/assets/Eletrica-I9yhXdbt.js"
	},
	"/assets/EletronicosCategoria-BEnLTt4t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7e6-1kapNJdZJatOzzFivZ+edgpmoSg\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 2022,
		"path": "../client/assets/EletronicosCategoria-BEnLTt4t.js"
	},
	"/assets/EnterpriseHero-CHR6MUd7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"945-Kay8s9PmVCz8w74Lvk/K4wtuWvc\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 2373,
		"path": "../client/assets/EnterpriseHero-CHR6MUd7.js"
	},
	"/assets/EnterpriseSchemas-Bt3G1rjV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41d-4dMVtvS+05N1FIrYZdWt9hWk0tU\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 1053,
		"path": "../client/assets/EnterpriseSchemas-Bt3G1rjV.js"
	},
	"/assets/EditorialCallout-hTVgapLE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"469-sIoTNIAf82vEldbv3etJJ05mWEE\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 1129,
		"path": "../client/assets/EditorialCallout-hTVgapLE.js"
	},
	"/assets/ExitIntentPopup-QSvM6DD7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a67-poYqtPVSEWd2kT9FmjkEF/XFxf8\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 2663,
		"path": "../client/assets/ExitIntentPopup-QSvM6DD7.js"
	},
	"/assets/FAQPageTemplate-DPO9XSlZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d3b-8agVPBz0cqawmMVvaeYaQ1Q4ur4\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 3387,
		"path": "../client/assets/FAQPageTemplate-DPO9XSlZ.js"
	},
	"/assets/FacilitiesAltoPadrao-49tVCjzg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fbd-c1rcJ7VsOh2zvXcaezVIG7ra5Us\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 8125,
		"path": "../client/assets/FacilitiesAltoPadrao-49tVCjzg.js"
	},
	"/assets/Facilities-xh0g8ZAU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b1d-J41LIL5ESYVCFr45eKT69mzcuvQ\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 15133,
		"path": "../client/assets/Facilities-xh0g8ZAU.js"
	},
	"/assets/FacilitiesImobiliarias-DWs38NMv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f7c-0Hxc9OfJWzQyympwByO+BaBgvvM\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 8060,
		"path": "../client/assets/FacilitiesImobiliarias-DWs38NMv.js"
	},
	"/assets/FacilitiesCondominios-TdFJ10xW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"222a-eZBWiB3PeLepeILx/Nva3aTwS6o\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 8746,
		"path": "../client/assets/FacilitiesCondominios-TdFJ10xW.js"
	},
	"/assets/Fechaduras-nETPcK6m.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b66-P9tckYY/KjxWWNW8tNd8hyMHRj8\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 7014,
		"path": "../client/assets/Fechaduras-nETPcK6m.js"
	},
	"/assets/FacilitiesPageShell-D3hRnbw8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6d3-B1gkdOTr9/CoqK1vm8Gjdepv9EA\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 1747,
		"path": "../client/assets/FacilitiesPageShell-D3hRnbw8.js"
	},
	"/assets/FurnitureAssemblyPageTemplate-hx_lm4hG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2537-2MWtUOuYs9kEHG2VTC93mDQWJLg\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 9527,
		"path": "../client/assets/FurnitureAssemblyPageTemplate-hx_lm4hG.js"
	},
	"/assets/FacilitiesNav-tn_tTCNg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36a0-SuuDNGWXZ9SD1QRyEhJln+/HGPI\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 13984,
		"path": "../client/assets/FacilitiesNav-tn_tTCNg.js"
	},
	"/assets/Garantia15Anos-DKmQU3JY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"221c-lVdbMgzR9588F2hxO+2JzKlxz68\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 8732,
		"path": "../client/assets/Garantia15Anos-DKmQU3JY.js"
	},
	"/assets/Garantia30Anos-DODEKip1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2234-+vJfqIaaBEbiWutGcBF3UpnI2c0\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 8756,
		"path": "../client/assets/Garantia30Anos-DODEKip1.js"
	},
	"/assets/Garantias-BJmTKPVn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"459a-el1dqHtcrAmEn4WnLEFGjx2+RKs\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 17818,
		"path": "../client/assets/Garantias-BJmTKPVn.js"
	},
	"/assets/Guincho-CKyaOByo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1451-vmr484RsxWGlXjY8Pz/k7bDa1QE\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 5201,
		"path": "../client/assets/Guincho-CKyaOByo.js"
	},
	"/assets/Hidraulica-CtBT1-LE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c1c-Xrmf/4gR7aAfu7pYHuJccOZ0Agk\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 7196,
		"path": "../client/assets/Hidraulica-CtBT1-LE.js"
	},
	"/assets/HidraulicaLocal-YHhs4Ldx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2884-+mjjsILhHPMNeeP9EclHtoKepiQ\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 10372,
		"path": "../client/assets/HidraulicaLocal-YHhs4Ldx.js"
	},
	"/assets/GarantiaBadge-BoO8EDHo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e4-GAGBcTFJCBbvKrhRnRUOjmGv2O8\"",
		"mtime": "2026-08-23T05:10:53.975Z",
		"size": 996,
		"path": "../client/assets/GarantiaBadge-BoO8EDHo.js"
	},
	"/assets/HomeFAQ-Bhi9QktT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"abc-nBBbdnC8VSM9w43ZXaRX6SDHtIA\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 2748,
		"path": "../client/assets/HomeFAQ-Bhi9QktT.js"
	},
	"/assets/Index-CJA1x99F.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9c9e-Bbu5jsUuJLFa4CDcNFro0gqbZ5k\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 40094,
		"path": "../client/assets/Index-CJA1x99F.js"
	},
	"/assets/Informatica-CzERdQ82.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10cb-5rkhTTnquijc56+66ep1q1l2+Fs\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 4299,
		"path": "../client/assets/Informatica-CzERdQ82.js"
	},
	"/assets/InterfonesLocal-CiT3Lpi2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2723-7LHSGuMubmeSljf85MtaiYwoF8U\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 10019,
		"path": "../client/assets/InterfonesLocal-CiT3Lpi2.js"
	},
	"/assets/InternalLinkHub-MylO7e3h.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3dd-W1WXUMTvPCau3dsMdAjnu6lsP94\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 989,
		"path": "../client/assets/InternalLinkHub-MylO7e3h.js"
	},
	"/assets/InterfoniaPage-D_7FWpRb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19d-JcZ4nImfHx7OLCCv+2y7ZzRM+/w\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 413,
		"path": "../client/assets/InterfoniaPage-D_7FWpRb.js"
	},
	"/assets/Interfones-OEIUchz3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1eaf-n3sT22rpYTOSUdcG4RB4R6WhJOc\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 7855,
		"path": "../client/assets/Interfones-OEIUchz3.js"
	},
	"/assets/InformaticaClusterLinks-D_0zBhgN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1154-e0+EcpCedZyS6dY0+MbbcNbhFWE\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 4436,
		"path": "../client/assets/InformaticaClusterLinks-D_0zBhgN.js"
	},
	"/assets/LazyWhatsAppQuizDialog-CBK2--QF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"975-Jae5JA+bR6ahStUd7zXCv7HRFC4\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 2421,
		"path": "../client/assets/LazyWhatsAppQuizDialog-CBK2--QF.js"
	},
	"/assets/LeadMagnetPMOC-DD8gsDZj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c69-YLFo1B3F0/PyBcneIluZXxsstMk\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 15465,
		"path": "../client/assets/LeadMagnetPMOC-DD8gsDZj.js"
	},
	"/assets/LineChart-ByhxHq6G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b07-l/J3lT/VI9VMW7X7nJijtqgv6Uo\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 11015,
		"path": "../client/assets/LineChart-ByhxHq6G.js"
	},
	"/assets/LocalBusinessSchema-DxVaoY8j.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9cd-flo/K/Q1Tkngdb69BEZv5W65o7A\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 2509,
		"path": "../client/assets/LocalBusinessSchema-DxVaoY8j.js"
	},
	"/assets/LocalServiceGallery-aPSROF2f.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c9b-w83AyOmpg1glkQObsNa5b7aIJyk\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 3227,
		"path": "../client/assets/LocalServiceGallery-aPSROF2f.js"
	},
	"/assets/LocationCard-Cl8nzhGV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"503-rRYeThY+xpIJukKLZm3iUneqmWk\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 1283,
		"path": "../client/assets/LocationCard-Cl8nzhGV.js"
	},
	"/assets/LocationPageTemplate-Dbtul1EK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8db3-pgqMT6CTUgA5oZa50FU/pRLnAZA\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 36275,
		"path": "../client/assets/LocationPageTemplate-Dbtul1EK.js"
	},
	"/assets/ManutencaoPredialCuritiba-CBt1vdsQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d2e-2ksug9isavoBweKVJ9vHZtumd+o\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 7470,
		"path": "../client/assets/ManutencaoPredialCuritiba-CBt1vdsQ.js"
	},
	"/assets/MaridoDeAluguel-DFp_A17r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"83f-ypxPxO/LBx2cDTrHbqx7AueM79g\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 2111,
		"path": "../client/assets/MaridoDeAluguel-DFp_A17r.js"
	},
	"/assets/MediaRequiredNotice-LfKgiZk3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"64c-ATYWBG1QvzFCPPtegXWZngo0Fb4\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 1612,
		"path": "../client/assets/MediaRequiredNotice-LfKgiZk3.js"
	},
	"/assets/NeighborhoodPageTemplate-C64eOX4o.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"27ba-BQdgD9nsuEUELCY72KVM/ejpmHM\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 10170,
		"path": "../client/assets/NeighborhoodPageTemplate-C64eOX4o.js"
	},
	"/assets/MidPriceCTA-DD4E5L92.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8f0-/+BeR+TSAkmZUgtoW+2j+0e/CKw\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 2288,
		"path": "../client/assets/MidPriceCTA-DD4E5L92.js"
	},
	"/assets/NeighborhoodWhatsAppCTA-Czx5-2Jo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5ba-sJ7An5m3jobbHDZIH7D2qN5xCLQ\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 1466,
		"path": "../client/assets/NeighborhoodWhatsAppCTA-Czx5-2Jo.js"
	},
	"/assets/NetworkPeripheralsSection-CwJ1n_YQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e40-pQqj/x0ee06TqG48JpVLsHba7Xw\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 3648,
		"path": "../client/assets/NetworkPeripheralsSection-CwJ1n_YQ.js"
	},
	"/assets/PageBreadcrumbs-DD37q69r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39f-nuK0kXQXJMMtLfke+8r2UbBVfbs\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 927,
		"path": "../client/assets/PageBreadcrumbs-DD37q69r.js"
	},
	"/assets/PageTableOfContents-C1vwpx7G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"738-IXDTlklEfyBe2V/iP9bCHDGS8T8\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 1848,
		"path": "../client/assets/PageTableOfContents-C1vwpx7G.js"
	},
	"/assets/OQueEFacilities-BaKnN2lp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"200c-vT6zkBpzZyMmjZMSJwEPd5VhT0E\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 8204,
		"path": "../client/assets/OQueEFacilities-BaKnN2lp.js"
	},
	"/assets/Pinhais-C7qN4jaC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39e-z8f+rkjuAkwhzCMaCCr1/ZvlPV4\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 926,
		"path": "../client/assets/Pinhais-C7qN4jaC.js"
	},
	"/assets/LocationsSection-EKOmf1CW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c00-QaEt7Fc5QFrJBG6zpDUlVDHtzkE\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 15360,
		"path": "../client/assets/LocationsSection-EKOmf1CW.js"
	},
	"/assets/Pintura--KX3rGRO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d04-ercq2GfbDxwB30CG5A1SPQO+H8A\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 3332,
		"path": "../client/assets/Pintura--KX3rGRO.js"
	},
	"/assets/Precos-Dha161FA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"381a-/F21dOZaKaUucvPEaqfaTGBfU9k\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 14362,
		"path": "../client/assets/Precos-Dha161FA.js"
	},
	"/assets/PremiumRepairPageTemplate-DeAtmwO3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2482-GMkGpqoNFjuh9dmc+Tkc9l6LK20\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 9346,
		"path": "../client/assets/PremiumRepairPageTemplate-DeAtmwO3.js"
	},
	"/assets/PriceDisclaimer-DI53Fv-R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c5-IUdKyQMHN3lUQ03RG4S2BhV+cD4\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 453,
		"path": "../client/assets/PriceDisclaimer-DI53Fv-R.js"
	},
	"/assets/PrecisoTecnicoBanner-OtlA2tzA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa6-Zjzj6sHyTDBbtziynY1j+qpKbLU\"",
		"mtime": "2026-08-23T05:10:53.976Z",
		"size": 4006,
		"path": "../client/assets/PrecisoTecnicoBanner-OtlA2tzA.js"
	},
	"/assets/PriceSection-C4nsOBno.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b81-e+8q3mYRhXCaCaqWb/tjjn73J4s\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 2945,
		"path": "../client/assets/PriceSection-C4nsOBno.js"
	},
	"/assets/PriceWhatsAppCTA-CCAvECta.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"828-lxLLcHrMFEjthu5+fWwE5YYuxyk\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 2088,
		"path": "../client/assets/PriceWhatsAppCTA-CCAvECta.js"
	},
	"/assets/QuizPhotoThumb-BozOZeHG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4bb-tREmqXhTTp/JeE1XwVYbqb/F/dI\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 1211,
		"path": "../client/assets/QuizPhotoThumb-BozOZeHG.js"
	},
	"/assets/ReparoMacBookCuritiba-CFOycTzV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc-ybSLK8nNFDzLwibIzDTzuUDCsBQ\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 204,
		"path": "../client/assets/ReparoMacBookCuritiba-CFOycTzV.js"
	},
	"/assets/SaoJoseDosPinhais-C9UDk4PE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"402-I8jpxtNc7JxmduNDsQY+2++V4yE\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 1026,
		"path": "../client/assets/SaoJoseDosPinhais-C9UDk4PE.js"
	},
	"/assets/ServiceLocationPageTemplate-D0a74E7Z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6b14-nx9TUE0wAVTRmidB90ZwIcoDA1E\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 27412,
		"path": "../client/assets/ServiceLocationPageTemplate-D0a74E7Z.js"
	},
	"/assets/ServiceAreaMapCuritiba-iSYg5-sY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"178a-AREwMT7+pSEI6XGbXUX9NeYgjs8\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 6026,
		"path": "../client/assets/ServiceAreaMapCuritiba-iSYg5-sY.js"
	},
	"/assets/ProblemSignals-BUVdwoag.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"191d-DFFec2aq1wLYTvx6hakm/IZGyzM\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 6429,
		"path": "../client/assets/ProblemSignals-BUVdwoag.js"
	},
	"/assets/ServicesSection--gz5Gj9T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17ef-ZiWLI5gw7QRuxlHWuJuMPrMVYdA\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 6127,
		"path": "../client/assets/ServicesSection--gz5Gj9T.js"
	},
	"/assets/ServiceOrderForm-BaTqy1LI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c6e-4jecLwjZBHjTBAt+NhCrQIujgpk\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 19566,
		"path": "../client/assets/ServiceOrderForm-BaTqy1LI.js"
	},
	"/assets/Servicos-DyD7Yqtc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fca-3KgFGWX5Vc/KDgFbmYeXylpPg+Y\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 8138,
		"path": "../client/assets/Servicos-DyD7Yqtc.js"
	},
	"/assets/ServicePageTemplate-BJQ3TXlx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ad5-JVNrUtG8nA9Tb3eLf1snW94dwZs\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 19157,
		"path": "../client/assets/ServicePageTemplate-BJQ3TXlx.js"
	},
	"/assets/SiloLocalTemplate-BCjtqQeZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e47-vCOTNYIzLpkrwSG+poEKdmL9jp4\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 7751,
		"path": "../client/assets/SiloLocalTemplate-BCjtqQeZ.js"
	},
	"/assets/SitemapStatusPanel-DoB1oADV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1927-ErI6JeVoylxMqlbfQlfeMk+Jqlo\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 6439,
		"path": "../client/assets/SitemapStatusPanel-DoB1oADV.js"
	},
	"/assets/SocialProofNotifications-Cp46pMDF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10e0-omHUFBGV+dQ9NWez4u4D9JNnRS0\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 4320,
		"path": "../client/assets/SocialProofNotifications-Cp46pMDF.js"
	},
	"/assets/TabelaPrecos-SsYaOfJl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21ea-jSOnoFS4+p5sraMGAED42F+/wBo\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 8682,
		"path": "../client/assets/TabelaPrecos-SsYaOfJl.js"
	},
	"/assets/ThirdPartyLimits-Dq66zJb6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a6-T31d/5vZQQNC09EPRd0ZCQy7mZY\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 1446,
		"path": "../client/assets/ThirdPartyLimits-Dq66zJb6.js"
	},
	"/assets/Testimonials-Bemosc4k.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2755-pnPFknqvrG4oPiH9p5Ok3jNFIPw\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 10069,
		"path": "../client/assets/Testimonials-Bemosc4k.js"
	},
	"/assets/TecnicosBairro-B1oTCkrB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"287c-Wd6QkkLqtFX3Wqz6mtqutep6dk0\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 10364,
		"path": "../client/assets/TecnicosBairro-B1oTCkrB.js"
	},
	"/assets/SupportModelComparison-CQ5SR_cR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"33b-eMBZYF4pGnO+n6B3ke7MphODOqs\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 827,
		"path": "../client/assets/SupportModelComparison-CQ5SR_cR.js"
	},
	"/assets/TrocaTelaTVCuritiba-BQwegy31.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1baf-49emhl2u8EyGNWwYrvxRwTazsNQ\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 7087,
		"path": "../client/assets/TrocaTelaTVCuritiba-BQwegy31.js"
	},
	"/assets/TrocaHDSSDConsole-UnS5lsl8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"52d1-V8Jes+AZI/qu3GHWtbm6yodY1dE\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 21201,
		"path": "../client/assets/TrocaHDSSDConsole-UnS5lsl8.js"
	},
	"/assets/TopServicesByCitySection-CpdAZwkJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"abd-cHNtZ6/UGSWL9jyLFX1CPnNmp4M\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 2749,
		"path": "../client/assets/TopServicesByCitySection-CpdAZwkJ.js"
	},
	"/assets/TrustStrip-B-pQiFgk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"399-4VXFgJS++rV8UUIk0p8Dix7qjtU\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 921,
		"path": "../client/assets/TrustStrip-B-pQiFgk.js"
	},
	"/assets/TrocaTelaTVCidade-0U62Tmxd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"614-z0ShQK00BIsqvAHXezkQddBjBvI\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 1556,
		"path": "../client/assets/TrocaTelaTVCidade-0U62Tmxd.js"
	},
	"/assets/VideoGameQuizDialog-bviTv18C.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"109c-dngpeWU6bfHEZ60n2ttit7rjhvg\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 4252,
		"path": "../client/assets/VideoGameQuizDialog-bviTv18C.js"
	},
	"/assets/WhatsAppFloat-BNYvLJbn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"698-YLkvf3z5EZLubz2PVSO39ufGYlI\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 1688,
		"path": "../client/assets/WhatsAppFloat-BNYvLJbn.js"
	},
	"/assets/WhatsAppQuizDialog-DngJKRp2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f2b5-9Ujug5e3PH++zJYrjxjBaOjatrI\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 62133,
		"path": "../client/assets/WhatsAppQuizDialog-DngJKRp2.js"
	},
	"/assets/_bairro-hOpwOzIH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"689-4F/SStnnz/j+x8sx/I53oqHbtbc\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 1673,
		"path": "../client/assets/_bairro-hOpwOzIH.js"
	},
	"/assets/_bairroCidadeSlug-BMvQlaPf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-nS8MvGqEYxFVKnXkGN/fnrvvuwg\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 75,
		"path": "../client/assets/_bairroCidadeSlug-BMvQlaPf.js"
	},
	"/assets/_bairroSlug-B1WzUaiV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-gGs7/BTm8ITUqKCTzNAc4Zq39K4\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 76,
		"path": "../client/assets/_bairroSlug-B1WzUaiV.js"
	},
	"/assets/ZeladoriaPredialCuritiba-DiLGwulR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19a6-Nf9tzjIqtRtBL20qqN+YY444+J8\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 6566,
		"path": "../client/assets/ZeladoriaPredialCuritiba-DiLGwulR.js"
	},
	"/assets/_bairro-CJ2O5vJG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6d7-ZNmzc0ncG17+Yi8ls7I/+Z9RkoA\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 1751,
		"path": "../client/assets/_bairro-CJ2O5vJG.js"
	},
	"/assets/_._lovable.oauth.consent-DK6GdxI7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a18-7YTF2P6E9eHpxitFpG+5Z9hMk58\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 2584,
		"path": "../client/assets/_._lovable.oauth.consent-DK6GdxI7.js"
	},
	"/assets/_bairroSlug-Cy9dYF95.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"457d-Cjmi5WRC9kZcSWZ7lBSTA5u+2Xs\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 17789,
		"path": "../client/assets/_bairroSlug-Cy9dYF95.js"
	},
	"/assets/_bairroSlug-D854VxiI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10f6-0jVMvfNEgNsZQKIZpd/eyDF4IkM\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 4342,
		"path": "../client/assets/_bairroSlug-D854VxiI.js"
	},
	"/assets/_cidadeSlug-Ch6LVL4w.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41-DzWZOSQAPwGn81GR7BhQmtt7eqo\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 65,
		"path": "../client/assets/_cidadeSlug-Ch6LVL4w.js"
	},
	"/assets/_bairroSlug-JERf-_vh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-9aj6lCQcyKlKCdtjihv8b10bp88\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 76,
		"path": "../client/assets/_bairroSlug-JERf-_vh.js"
	},
	"/assets/WhyChooseUs-BFdOtmmn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c85-9kJ00IGbVqN8gsC1lZFMUL8jEWY\"",
		"mtime": "2026-08-23T05:10:53.977Z",
		"size": 3205,
		"path": "../client/assets/WhyChooseUs-BFdOtmmn.js"
	},
	"/assets/_categorySlug-Ch6LVL4w.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41-DzWZOSQAPwGn81GR7BhQmtt7eqo\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 65,
		"path": "../client/assets/_categorySlug-Ch6LVL4w.js"
	},
	"/assets/_slug-CqrBPTQ1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f9e-2t2Y1w/NhFUID3p9P9yPpkbVPjw\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 8094,
		"path": "../client/assets/_slug-CqrBPTQ1.js"
	},
	"/assets/_slug-D8BeC2ba.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1047-kVliOSKH6ubWSp1+w7WaDo3dVk4\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 4167,
		"path": "../client/assets/_slug-D8BeC2ba.js"
	},
	"/assets/_citySlug-B1WzUaiV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-gGs7/BTm8ITUqKCTzNAc4Zq39K4\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 76,
		"path": "../client/assets/_citySlug-B1WzUaiV.js"
	},
	"/assets/_slug-DF-ur1AT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-qYKZ8WxuHUTnEuB+H4+gqPQLPBg\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 80,
		"path": "../client/assets/_slug-DF-ur1AT.js"
	},
	"/assets/_slug-DlUr27Ib.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e-984LEq4kJUFOroHl7sP6oe/UcP8\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 78,
		"path": "../client/assets/_slug-DlUr27Ib.js"
	},
	"/assets/_citySlug-JERf-_vh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-9aj6lCQcyKlKCdtjihv8b10bp88\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 76,
		"path": "../client/assets/_citySlug-JERf-_vh.js"
	},
	"/assets/_slug-BuTqnsh1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"51-x7jxhgv2eQOoJFbtHV1yAlI9Jks\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 81,
		"path": "../client/assets/_slug-BuTqnsh1.js"
	},
	"/assets/_slug-PiTp7mfg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2279-AIa3/MyvbzWdBEf6W5jCDyO8Vb8\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 8825,
		"path": "../client/assets/_slug-PiTp7mfg.js"
	},
	"/assets/_slug-mFnWnK13.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45-FHINuY1maPoqP/JS91E7BktOY50\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 69,
		"path": "../client/assets/_slug-mFnWnK13.js"
	},
	"/assets/_slug-r17nCuiH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ad8-Ioywcddz+l0dG+wU+l9W0L3wY+4\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 6872,
		"path": "../client/assets/_slug-r17nCuiH.js"
	},
	"/assets/accordion-XdnFVNmc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c62-24m/WuwulofjWTerWc+s/M/dbxY\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 7266,
		"path": "../client/assets/accordion-XdnFVNmc.js"
	},
	"/assets/abrir-chamado-KYiDCgdi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"46-fNSNHtMoQ5EnVr6vwN04pdaVEgk\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 70,
		"path": "../client/assets/abrir-chamado-KYiDCgdi.js"
	},
	"/assets/acompanhar-os-Dw2hCV_n.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"27c5-ejPg/H+klsJzz7Hhhliq1hwKjTs\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 10181,
		"path": "../client/assets/acompanhar-os-Dw2hCV_n.js"
	},
	"/assets/addressHistory-c9juJ2aR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"684-c96b+bvf9QoZO875djUhe4qFKes\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 1668,
		"path": "../client/assets/addressHistory-c9juJ2aR.js"
	},
	"/assets/agua-verde-curitiba-DRri8mLM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb-Dp6fhR3cNxK/QrqssQlh+zdbznw\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 699,
		"path": "../client/assets/agua-verde-curitiba-DRri8mLM.js"
	},
	"/assets/air-vent-CGEogicb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"155-h2UQu3m52KWW4xXJk0f91eOLtrw\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 341,
		"path": "../client/assets/air-vent-CGEogicb.js"
	},
	"/assets/admin-DVlvfNEK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d760-QcV4oOn0nEHmiL0/HvYX5ChEKQ0\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 55136,
		"path": "../client/assets/admin-DVlvfNEK.js"
	},
	"/assets/ajuda-urgente-ZEfa4Zrb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2345-Id54fKKzN80TaLCwJWDQlbhxqww\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 9029,
		"path": "../client/assets/ajuda-urgente-ZEfa4Zrb.js"
	},
	"/assets/alarmes-KEYy6N3m.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d-pguDodrAMfXqYV+PTS+Cd3pa+Ac\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 77,
		"path": "../client/assets/alarmes-KEYy6N3m.js"
	},
	"/assets/alarmes-__citySlug_-KEYy6N3m.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d-pguDodrAMfXqYV+PTS+Cd3pa+Ac\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 77,
		"path": "../client/assets/alarmes-__citySlug_-KEYy6N3m.js"
	},
	"/assets/alto-padrao-D16JGKu5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"51-u1q7UePSsfwBzqmg+QPyOvfzpiw\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 81,
		"path": "../client/assets/alto-padrao-D16JGKu5.js"
	},
	"/assets/alarmes-pilar-bFrrBQnA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c51-aKURda2FQnbbfLPyoaPf8CDlLLo\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 3153,
		"path": "../client/assets/alarmes-pilar-bFrrBQnA.js"
	},
	"/assets/analytics-conversao-B7MQdXbv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2032-KJTn41dhSDR+GdwVyejStID43ow\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 8242,
		"path": "../client/assets/analytics-conversao-B7MQdXbv.js"
	},
	"/assets/antiSpam-DeffJGyo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2dc-MiN57I48CStjnPpk7gVBdRNibmw\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 732,
		"path": "../client/assets/antiSpam-DeffJGyo.js"
	},
	"/assets/ar-condicionado-CWo2fYt_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-D0jmr4d5heZf5alThfZo+R5N/jc\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 75,
		"path": "../client/assets/ar-condicionado-CWo2fYt_.js"
	},
	"/assets/afonso-pena-sao-jose-ByUA86q4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2e5-d4YtVJNOjcVojkq5dP/PrHYXJIo\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 741,
		"path": "../client/assets/afonso-pena-sao-jose-ByUA86q4.js"
	},
	"/assets/agendar-diagnostico-Bk4MlOqr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14e23-X1ETnvm31cnhlvaUvVb6KhiMKSM\"",
		"mtime": "2026-08-23T05:10:53.978Z",
		"size": 85539,
		"path": "../client/assets/agendar-diagnostico-Bk4MlOqr.js"
	},
	"/assets/araucaria-OvLkcnKg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"46-ipWDnAg/Y7jcxeruJp72ArYgW2M\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 70,
		"path": "../client/assets/araucaria-OvLkcnKg.js"
	},
	"/assets/areas-atendidas-CV-Cc1nU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"31a5-Mta0kvOQI01TzWqqM59uxFa9x14\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 12709,
		"path": "../client/assets/areas-atendidas-CV-Cc1nU.js"
	},
	"/assets/armchair-C6RwRcDk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16c-GEX4bCfx21f5ox5BgFAI3/nHjFk\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 364,
		"path": "../client/assets/armchair-C6RwRcDk.js"
	},
	"/assets/arrow-left-jlVBZl-3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-tg6gMVb7om0Htt6KS6lNYdQewYc\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 165,
		"path": "../client/assets/arrow-left-jlVBZl-3.js"
	},
	"/assets/areaLinks-CjogZZIX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44f-To8f9tz2Whx/6H7txkH9KE6BHwU\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 1103,
		"path": "../client/assets/areaLinks-CjogZZIX.js"
	},
	"/assets/arrow-right-BAISyOlv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-1PPaEPmHOQuCbGCnkPSnavec8ik\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 165,
		"path": "../client/assets/arrow-right-BAISyOlv.js"
	},
	"/assets/assistencia-premium-Cp2mQcI_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40-V2NR+taKkiyX9yvN00tQWKp4Upk\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 64,
		"path": "../client/assets/assistencia-premium-Cp2mQcI_.js"
	},
	"/assets/article-assets-BOdV7sMs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e8b-PmynfzjoyDR7/WUevjKxP0DoeEE\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 7819,
		"path": "../client/assets/article-assets-BOdV7sMs.js"
	},
	"/assets/assistencia-premium-DIJhOkvG.jpg": {
		"type": "image/jpeg",
		"etag": "\"14feb-rzCyByjg249aLehMiYPIe37ITHg\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 85995,
		"path": "../client/assets/assistencia-premium-DIJhOkvG.jpg"
	},
	"/assets/assistencia-premium-DmOZHgP5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f-zlvqGPYw/PGSCTXBPtS2kcm8ceo\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 79,
		"path": "../client/assets/assistencia-premium-DmOZHgP5.js"
	},
	"/assets/assistencia-tecnica-BBJCIo67.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40-QsseifU563ia/uDupwZdZhqU2l0\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 64,
		"path": "../client/assets/assistencia-tecnica-BBJCIo67.js"
	},
	"/assets/assistencia-tecnica-E1pPC9ET.jpg": {
		"type": "image/jpeg",
		"etag": "\"9590-DppLKnZcooRUqargaPEB5Ked0mo\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 38288,
		"path": "../client/assets/assistencia-tecnica-E1pPC9ET.jpg"
	},
	"/assets/assistencia-tecnica-araucaria-D_9BGVPs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"400-cwXNfiWfpafNmwto1GYH42buZ30\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 1024,
		"path": "../client/assets/assistencia-tecnica-araucaria-D_9BGVPs.js"
	},
	"/assets/assistencia-tecnica-colombo-BuxpF0k1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ee-L7CSrxsos1z0IfHECtVXvMfDRmY\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 1006,
		"path": "../client/assets/assistencia-tecnica-colombo-BuxpF0k1.js"
	},
	"/assets/assistencia-tecnica-campo-largo-DKdFX1VQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40d-MWnm9ZnQqCdeyv3VrGl274vsG+s\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 1037,
		"path": "../client/assets/assistencia-tecnica-campo-largo-DKdFX1VQ.js"
	},
	"/assets/assistencia-tecnica-fSXyX1S0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f-Ea/KABcIQ2XVpodqxJYTXo0klYY\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 79,
		"path": "../client/assets/assistencia-tecnica-fSXyX1S0.js"
	},
	"/assets/assistencia-tecnica-sao-jose-dos-pinhais-BtsLHXzj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"454-oezSO6Txv4e6FkS6oj4v41yYtGA\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 1108,
		"path": "../client/assets/assistencia-tecnica-sao-jose-dos-pinhais-BtsLHXzj.js"
	},
	"/assets/atendimento-remoto-Dvdgbree.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4bde-fA/TEW/UlHvTiE87SsESwkHDOXo\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 19422,
		"path": "../client/assets/atendimento-remoto-Dvdgbree.js"
	},
	"/assets/assistencia-tecnica-curitiba-BT60sJT6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c28-32yZIdNGuSijcLfHYGWzwl1Flg8\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 3112,
		"path": "../client/assets/assistencia-tecnica-curitiba-BT60sJT6.js"
	},
	"/assets/audioRepair-B1H6QSB7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a24-YYP1MtqUgQs12SqOL/EnDbkbK6w\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 23076,
		"path": "../client/assets/audioRepair-B1H6QSB7.js"
	},
	"/assets/avaliar-BuYj8pVi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20ed-pjuVa52mKeiVOlSbcBcTQWDjljw\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 8429,
		"path": "../client/assets/avaliar-BuYj8pVi.js"
	},
	"/assets/backup-dados-DnlbZs3z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4500-vvlYIpAPD4qPAVVmD0/Y/lMwMlY\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 17664,
		"path": "../client/assets/backup-dados-DnlbZs3z.js"
	},
	"/assets/auth-WP7xvs8d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f62-Avyx++rCG+Uuj1NY1VmSlC4tSL0\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 3938,
		"path": "../client/assets/auth-WP7xvs8d.js"
	},
	"/assets/badge-D29jTmHP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"341-HHPBAil8iJobAif2VTph7oFIoYw\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 833,
		"path": "../client/assets/badge-D29jTmHP.js"
	},
	"/assets/badge-dollar-sign-CopXm8d1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"182-ib7hATbbBhmNs/fPDsvWJCQDC08\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 386,
		"path": "../client/assets/badge-dollar-sign-CopXm8d1.js"
	},
	"/assets/bairroMatch-CVCpzibF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"317-whhRxilviwSYgTP459r1qh0oNyQ\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 791,
		"path": "../client/assets/bairroMatch-CVCpzibF.js"
	},
	"/assets/batel-curitiba-BWwD_CVk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b2-H1IjWEQ3GXEcTAT1WIStPRs22iA\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 690,
		"path": "../client/assets/batel-curitiba-BWwD_CVk.js"
	},
	"/assets/bairros-atendidos-DneTXKHI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d-Xj6wVyZxqDgzMdZxmwH+dH+BzY8\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 77,
		"path": "../client/assets/bairros-atendidos-DneTXKHI.js"
	},
	"/assets/badge-check-BC46FsNw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13c-qAFFl33swPE600ZZzPwlhAI/FHg\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 316,
		"path": "../client/assets/badge-check-BC46FsNw.js"
	},
	"/assets/assistencia-tecnica-empresas-curitiba-D1vSFjJ-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6837-X+7dF7RfBTov2UM2Ck9A34ob7wk\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 26679,
		"path": "../client/assets/assistencia-tecnica-empresas-curitiba-D1vSFjJ-.js"
	},
	"/assets/assistencia-tecnica-pinhais-CbcMSbLh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ee-UvTmpqyz61dBapUHtZ/uWBYDgLg\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 1006,
		"path": "../client/assets/assistencia-tecnica-pinhais-CbcMSbLh.js"
	},
	"/assets/boqueirao-curitiba-hPAmAHHl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c5-wgeAfpsPkUhSf0tRSH7vbtTjx78\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 709,
		"path": "../client/assets/boqueirao-curitiba-hPAmAHHl.js"
	},
	"/assets/browser-Bg25_sDh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5bb5-e3s3wmPUZJZZ3aI9OoV3R4Ssaho\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 23477,
		"path": "../client/assets/browser-Bg25_sDh.js"
	},
	"/assets/buscar-4si3jUxx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2898-d+8uNZbFka/ONCQlqJEkfoW3Qtc\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 10392,
		"path": "../client/assets/buscar-4si3jUxx.js"
	},
	"/assets/bell-ring-D8io1O8G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18d-8wGQpXpr4z0avov6jv0zMKwuml0\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 397,
		"path": "../client/assets/bell-ring-D8io1O8G.js"
	},
	"/assets/boa-vista-curitiba-EhJ3Awix.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b4-+J0IUMhmamERqmxMqxBZ8D30ZLo\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 692,
		"path": "../client/assets/boa-vista-curitiba-EhJ3Awix.js"
	},
	"/assets/cajuru-curitiba-Du6WjbTU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b6-4FA4QTBdAAPjTvuaCdyf/rujznY\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 694,
		"path": "../client/assets/cajuru-curitiba-Du6WjbTU.js"
	},
	"/assets/calculator-BSZRQCXF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"212-YNdMF4c/w0w/P+1iCpoNBsYzPmQ\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 530,
		"path": "../client/assets/calculator-BSZRQCXF.js"
	},
	"/assets/calendar-ClFnioNn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"101-TGXL5OlX72N73R5JdZBK3SKS7RA\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 257,
		"path": "../client/assets/calendar-ClFnioNn.js"
	},
	"/assets/calendar-clock-BiczearJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17a-2QJA74I5rUVLtzwXv+Eon9Kz824\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 378,
		"path": "../client/assets/calendar-clock-BiczearJ.js"
	},
	"/assets/campo-largo-D9BqhiHA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-Lk4unsFWcpQuOC0Ywy4MrZFpY2M\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 71,
		"path": "../client/assets/campo-largo-D9BqhiHA.js"
	},
	"/assets/blog-Ch6LVL4w.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41-DzWZOSQAPwGn81GR7BhQmtt7eqo\"",
		"mtime": "2026-08-23T05:10:53.979Z",
		"size": 65,
		"path": "../client/assets/blog-Ch6LVL4w.js"
	},
	"/assets/capitaisBrasil-CzTcbAm8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53b-yiXkZgHPtjOsh9+mHhFoNUvHxgc\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 1339,
		"path": "../client/assets/capitaisBrasil-CzTcbAm8.js"
	},
	"/assets/button-DCSCMwIr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6af-MCYuX2xibSRMQlyAs5T22qBNOtg\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 1711,
		"path": "../client/assets/button-DCSCMwIr.js"
	},
	"/assets/cadastro-prestador-DAjPtw30.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"382b-ArkebYj3S4R2ddpwnyNNoWSaWcw\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 14379,
		"path": "../client/assets/cadastro-prestador-DAjPtw30.js"
	},
	"/assets/card-igGMneAL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"451-XOqg0bBPOO4kYjgSz0pGsscaGJg\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 1105,
		"path": "../client/assets/card-igGMneAL.js"
	},
	"/assets/cases-B-5RyZ5K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4a-syoS3+cdStj9OpK3FyLJdkqD0Qg\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 74,
		"path": "../client/assets/cases-B-5RyZ5K.js"
	},
	"/assets/centro-araucaria-DYXpwVP9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c1-yMGNo4ToY9tAtw4/+tX1NxxSoi4\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 705,
		"path": "../client/assets/centro-araucaria-DYXpwVP9.js"
	},
	"/assets/cases-b2b-VDJeGt-V.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21ff-VizYZN1jy7VJCUNSj+I5BYd5I4A\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 8703,
		"path": "../client/assets/cases-b2b-VDJeGt-V.js"
	},
	"/assets/casesPrediais-BZMpJOYn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d49-stUGM6CGGUPMBVqeOH2x9mKHy54\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 7497,
		"path": "../client/assets/casesPrediais-BZMpJOYn.js"
	},
	"/assets/casesByService-CFXHN3fI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f1-22K+fzEH/DhqlvS8m2DbhtbMyxk\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 497,
		"path": "../client/assets/casesByService-CFXHN3fI.js"
	},
	"/assets/centro-colombo-YWfChSK2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b4-WmrFxj736nP7vGtZ4FuZ/jr3UFQ\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 692,
		"path": "../client/assets/centro-colombo-YWfChSK2.js"
	},
	"/assets/centro-sao-jose-NbiCEGX4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2de-3J0Hg6f1Pm6jDaOvDxez9oYaCOQ\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 734,
		"path": "../client/assets/centro-sao-jose-NbiCEGX4.js"
	},
	"/assets/centro-campo-largo-BMZfWf_s.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c8-Oqts6TmMjxVSZs2tEvUPY5IfM80\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 712,
		"path": "../client/assets/centro-campo-largo-BMZfWf_s.js"
	},
	"/assets/cftv-araucaria-W2lTpRnl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a7-Qy8vbb6x3j1sWYLA7merSryr9Kg\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 935,
		"path": "../client/assets/cftv-araucaria-W2lTpRnl.js"
	},
	"/assets/cftv-campo-largo-MhFcFWRs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b4-J1Z55OckHhyiVoJelwEE7/dhpo4\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 948,
		"path": "../client/assets/cftv-campo-largo-MhFcFWRs.js"
	},
	"/assets/cftv-colombo-CruL2DW0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"395-NA8faTjcTFDUrHCWcIEizZe8sYU\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 917,
		"path": "../client/assets/cftv-colombo-CruL2DW0.js"
	},
	"/assets/centro-pinhais-CM7vlDXR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b4-Duoc2QQXLg/fIxGu9rdaQipvvZI\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 692,
		"path": "../client/assets/centro-pinhais-CM7vlDXR.js"
	},
	"/assets/centro-curitiba-8G9PGxHf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b9-Ru2xS3w/v704b4xHRYmrQRU8UVA\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 697,
		"path": "../client/assets/centro-curitiba-8G9PGxHf.js"
	},
	"/assets/cftv-DAyiTRAc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41-Xqw8qhrHkiCq8yZR2F52niYtcQc\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 65,
		"path": "../client/assets/cftv-DAyiTRAc.js"
	},
	"/assets/cftv-edFGnk3x.jpg": {
		"type": "image/jpeg",
		"etag": "\"79ed-7SMOeV1/PEH9ioodb98SmeYMp7E\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 31213,
		"path": "../client/assets/cftv-edFGnk3x.jpg"
	},
	"/assets/cftv-pinhais-DD4VD0we.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"395-Mr9CkF1Am8wRl7pKn/+9C9+N6nY\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 917,
		"path": "../client/assets/cftv-pinhais-DD4VD0we.js"
	},
	"/assets/chart-column-0OUErSyu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fb-4tzxHgphZGwtg7+DQnsXOWWPBOw\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 251,
		"path": "../client/assets/chart-column-0OUErSyu.js"
	},
	"/assets/checkbox-B49P-EGc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11ee-sSPfttCpU24OpY8Q8W9qUrfQI7s\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 4590,
		"path": "../client/assets/checkbox-B49P-EGc.js"
	},
	"/assets/checklist-pmoc-ixXI4LHY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-V+19tHiJvdYNUEJuUSW2hUYf6HA\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 75,
		"path": "../client/assets/checklist-pmoc-ixXI4LHY.js"
	},
	"/assets/chevron-left-uypiTO90.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"82-SgJ+gOShxtUGRPyazoV6LSI314U\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 130,
		"path": "../client/assets/chevron-left-uypiTO90.js"
	},
	"/assets/cftv-curitiba-DPwhoXLo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39c-wAJPlquQ/nkrW15xX+fl4q8fIlU\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 924,
		"path": "../client/assets/cftv-curitiba-DPwhoXLo.js"
	},
	"/assets/cftv-sao-jose-dos-pinhais-Cg98u_D_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d4-+4/xA+sfUGrEy9maBxfYx7CcHhM\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 980,
		"path": "../client/assets/cftv-sao-jose-dos-pinhais-Cg98u_D_.js"
	},
	"/assets/chamado-recebido-CImebTZr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1193-uUpjPfjb6QOoyZVyUESo13fR7l8\"",
		"mtime": "2026-08-23T05:10:53.980Z",
		"size": 4499,
		"path": "../client/assets/chamado-recebido-CImebTZr.js"
	},
	"/assets/chevron-right-CD5abmsM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"82-Dr4CwM6CV3FKYwFuWuypM4Q+NvI\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 130,
		"path": "../client/assets/chevron-right-CD5abmsM.js"
	},
	"/assets/chevron-up-BIVdwRaA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"80-60C7qm2Mgn4PXyiQC5oJ/fsx+D4\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 128,
		"path": "../client/assets/chevron-up-BIVdwRaA.js"
	},
	"/assets/cidades-atendidas-EQ6OCOfu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d-khrkoUZVv+t5EDz/rVHLimqtreA\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 77,
		"path": "../client/assets/cidades-atendidas-EQ6OCOfu.js"
	},
	"/assets/cidadesAtendidas-Dhc1UUrj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1390-a52TpwKCdpzoQX0CiJZojuQpXr0\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 5008,
		"path": "../client/assets/cidadesAtendidas-Dhc1UUrj.js"
	},
	"/assets/circle-alert-BNcN97N9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa-NALI7ntAEgx2cnSp7GqJAyIC8TI\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 250,
		"path": "../client/assets/circle-alert-BNcN97N9.js"
	},
	"/assets/circle-check-C6VETZJi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b2-ahdV6RhOue1kuXcDsTpyUAyka58\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 178,
		"path": "../client/assets/circle-check-C6VETZJi.js"
	},
	"/assets/circle-question-mark-BtxhcQ4C.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f8-4esnHPXEJjjhiTBqDR2V8nFxT2o\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 248,
		"path": "../client/assets/circle-question-mark-BtxhcQ4C.js"
	},
	"/assets/circle-x-CE8MQikB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cf-Sv1prRptaSCpIC0NDu0mwfRzTJI\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 207,
		"path": "../client/assets/circle-x-CE8MQikB.js"
	},
	"/assets/client-BJ90SyZJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3305e-SjLMTR4tBOgFMB3yu0uIba+JM6E\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 208990,
		"path": "../client/assets/client-BJ90SyZJ.js"
	},
	"/assets/clipboard-check-CrBXdjOf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"130-X/5V34TJLaTQobpINe9WkNa4uRs\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 304,
		"path": "../client/assets/clipboard-check-CrBXdjOf.js"
	},
	"/assets/clipboard-list-BSOdGpPo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19b-/w1NWGo3jDVykMjYUg8dooBgHkk\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 411,
		"path": "../client/assets/clipboard-list-BSOdGpPo.js"
	},
	"/assets/colombo-Bs8l12Og.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-SAWE6SqLaisE987cAvymAyusceE\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 68,
		"path": "../client/assets/colombo-Bs8l12Og.js"
	},
	"/assets/como-avaliar-Ca_dmQ1Z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a24-w0L1KTBHmG1NYP3q3Mot5kYVr7Q\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 6692,
		"path": "../client/assets/como-avaliar-Ca_dmQ1Z.js"
	},
	"/assets/como-escolher-tecnico-preco-prazo-B7UjWHgd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"274c-clGGVErnUARBYQ6GbuabqcawMWA\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 10060,
		"path": "../client/assets/como-escolher-tecnico-preco-prazo-B7UjWHgd.js"
	},
	"/assets/como-escolher-uma-workstation-jxvg9zDW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2760-kX4Zc5x1Lt0Ehey5CHPAktb6qHw\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 10080,
		"path": "../client/assets/como-escolher-uma-workstation-jxvg9zDW.js"
	},
	"/assets/como-funciona-B8AAb-1Z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e05-iYYCOjmLMHi9BffJYpBLDnqrjfI\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 7685,
		"path": "../client/assets/como-funciona-B8AAb-1Z.js"
	},
	"/assets/como-funciona-C9dCYQR5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ee8-ghYjIliGVzbyapto8MXo0nv4Dhw\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 7912,
		"path": "../client/assets/como-funciona-C9dCYQR5.js"
	},
	"/assets/computador-lento-B9Dvrexm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c42-5Qhl3chI8XqCd/63B98Vqnvha4M\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 11330,
		"path": "../client/assets/computador-lento-B9Dvrexm.js"
	},
	"/assets/comunidade-OGIwEvCn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-/MtdRFE8V9HuKNYu3UpdlcQYUrg\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 71,
		"path": "../client/assets/comunidade-OGIwEvCn.js"
	},
	"/assets/condominios-p9y740dd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"52-At0IS7vXTJJX8ZgjE9Dhc6FkxdI\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 82,
		"path": "../client/assets/condominios-p9y740dd.js"
	},
	"/assets/configuracao-wifi-curitiba-DbfoqlvE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a-2uq6r5TS0bi5oe2Aye/SGMh9D9A\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 90,
		"path": "../client/assets/configuracao-wifi-curitiba-DbfoqlvE.js"
	},
	"/assets/configuracao-wifi-colombo-DhJ9W3ZB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58-xOgvRfOQ2sXOGc3uMtLOWyDnThA\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 88,
		"path": "../client/assets/configuracao-wifi-colombo-DhJ9W3ZB.js"
	},
	"/assets/configuracao-wifi-sao-jose-dos-pinhais-DhJ9W3ZB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58-xOgvRfOQ2sXOGc3uMtLOWyDnThA\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 88,
		"path": "../client/assets/configuracao-wifi-sao-jose-dos-pinhais-DhJ9W3ZB.js"
	},
	"/assets/configuracao-wifi-pinhais-DhJ9W3ZB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58-xOgvRfOQ2sXOGc3uMtLOWyDnThA\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 88,
		"path": "../client/assets/configuracao-wifi-pinhais-DhJ9W3ZB.js"
	},
	"/assets/conserto-amplificador-DZPjEyKn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-ht+GrHM3JBs474Argvn18l/pE28\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 237,
		"path": "../client/assets/conserto-amplificador-DZPjEyKn.js"
	},
	"/assets/conserto-ar-condicionado-colombo-BLvjvRJT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c5-JNGOTCKIqZAbOOUxT13qRA1XRos\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 965,
		"path": "../client/assets/conserto-ar-condicionado-colombo-BLvjvRJT.js"
	},
	"/assets/conserto-ar-condicionado-curitiba-C7BvDBD6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3fa-pM5+9D+R0CkD3i4be18PZSuuBMQ\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 1018,
		"path": "../client/assets/conserto-ar-condicionado-curitiba-C7BvDBD6.js"
	},
	"/assets/conserto-ar-condicionado-C50mH3ZG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43e-kpQn/Lc+tbtP5cepSExI3+AbwDk\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 1086,
		"path": "../client/assets/conserto-ar-condicionado-C50mH3ZG.js"
	},
	"/assets/conserto-ar-condicionado-pinhais-9JR1cwxy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c5-q0gZkma3UnuxJPESCdrw8b7N16k\"",
		"mtime": "2026-08-23T05:10:53.981Z",
		"size": 965,
		"path": "../client/assets/conserto-ar-condicionado-pinhais-9JR1cwxy.js"
	},
	"/assets/conserto-ar-condicionado-sao-jose-dos-pinhais-CYA4nWtS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42b-bAKkjjGWWlLMpeedWpuBpdsb+q0\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 1067,
		"path": "../client/assets/conserto-ar-condicionado-sao-jose-dos-pinhais-CYA4nWtS.js"
	},
	"/assets/conserto-caixa-de-som-CnP4YRWa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-d2Oasl/KcyJ70AaW+9+9bKZFUfY\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 237,
		"path": "../client/assets/conserto-caixa-de-som-CnP4YRWa.js"
	},
	"/assets/conserto-console-aPb3YrWN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-oHmM8ZNmx8uqqhlJ/n8kSsVZiCI\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 83,
		"path": "../client/assets/conserto-console-aPb3YrWN.js"
	},
	"/assets/conserto-display-tv-DZ6t-p7K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-y1upn91Xyk6SEdLSfBYw6PJhUI8\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 80,
		"path": "../client/assets/conserto-display-tv-DZ6t-p7K.js"
	},
	"/assets/conserto-ferramentas-DXmtPP30.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"541-6Wc8DrJcCZcvgBQztaemNid7w7E\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 1345,
		"path": "../client/assets/conserto-ferramentas-DXmtPP30.js"
	},
	"/assets/conserto-fogao-Bc-8pXLP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37b-XMuxE/yIeGaVWwDVFKImRIbAFug\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 891,
		"path": "../client/assets/conserto-fogao-Bc-8pXLP.js"
	},
	"/assets/conserto-fonte-scooter-DUTt-O1X.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ee-RocsgKFTjuLvMAK6Q53Ihvg0bSI\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 238,
		"path": "../client/assets/conserto-fonte-scooter-DUTt-O1X.js"
	},
	"/assets/conserto-geladeira-Cu14Ygsg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ac-wqVukyd89IQCrOWXhe2dqjiyUr8\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 940,
		"path": "../client/assets/conserto-geladeira-Cu14Ygsg.js"
	},
	"/assets/conserto-geladeira-colombo-TlnxugZl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b4-JRClsVUjwI0jIAlmO9I9+aJp4Hc\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 948,
		"path": "../client/assets/conserto-geladeira-colombo-TlnxugZl.js"
	},
	"/assets/conserto-geladeira-pinhais-yh1Gpw53.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b4-Eu/Jm6Y/73c3VoSh03ezTa3QPQM\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 948,
		"path": "../client/assets/conserto-geladeira-pinhais-yh1Gpw53.js"
	},
	"/assets/conserto-geladeira-curitiba-xoSBMfDo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"402-0YW+d+rTo76XswL8YPWvSnT0/Fo\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 1026,
		"path": "../client/assets/conserto-geladeira-curitiba-xoSBMfDo.js"
	},
	"/assets/conserto-geladeira-sao-jose-dos-pinhais-CYM5Z56o.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41a-7w+4ZJ0rXHQBZt1+2F7bJv+H41A\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 1050,
		"path": "../client/assets/conserto-geladeira-sao-jose-dos-pinhais-CYM5Z56o.js"
	},
	"/assets/conserto-maquina-de-lavar-9iE7BO3Z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c2-ZskhL1PdK8I7SdvwoJJXs2N7TEM\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 962,
		"path": "../client/assets/conserto-maquina-de-lavar-9iE7BO3Z.js"
	},
	"/assets/conserto-maquina-de-lavar-colombo-Cqgn8wvF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d4-UAiGgi8rY4KOtKFlA3iTH4sNeCM\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 980,
		"path": "../client/assets/conserto-maquina-de-lavar-colombo-Cqgn8wvF.js"
	},
	"/assets/conserto-maquina-de-lavar-curitiba-BTuJXRbS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"401-OW64CT3HDAAb2EN1YZPOgzrsJfs\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 1025,
		"path": "../client/assets/conserto-maquina-de-lavar-curitiba-BTuJXRbS.js"
	},
	"/assets/conserto-maquina-de-lavar-pinhais-BAZUFuZz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d4-j3U5BMUZWrD7UQK6fkB3yl6pq2U\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 980,
		"path": "../client/assets/conserto-maquina-de-lavar-pinhais-BAZUFuZz.js"
	},
	"/assets/conserto-maquina-de-lavar-sao-jose-dos-pinhais-dPTrCeyZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43a-0XbyQHG8O2IGjC644mV8+M4smRc\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 1082,
		"path": "../client/assets/conserto-maquina-de-lavar-sao-jose-dos-pinhais-dPTrCeyZ.js"
	},
	"/assets/conserto-micro-ondas-DAwF82eN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4a8-CChiacmeXfG9XVfsKcnbMm1GWeA\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 1192,
		"path": "../client/assets/conserto-micro-ondas-DAwF82eN.js"
	},
	"/assets/conserto-micro-system-DzJrL9GN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-F16sMH9eBzpZHz3wbYUPat8NRtQ\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 237,
		"path": "../client/assets/conserto-micro-system-DzJrL9GN.js"
	},
	"/assets/conserto-monitor-ChijZ2sz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"558c-l820XK+VWnwyZZ6vhH2Gh/twVhU\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 21900,
		"path": "../client/assets/conserto-monitor-ChijZ2sz.js"
	},
	"/assets/conserto-radio-bcv1ns9G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e6-9lourMKd97t3JBvuth2HVz0K3dw\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 230,
		"path": "../client/assets/conserto-radio-bcv1ns9G.js"
	},
	"/assets/conserto-som-audio-0LfMEsmk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"263c-/n6P5IGObOohqGfAmt0gDvTP5Yo\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 9788,
		"path": "../client/assets/conserto-som-audio-0LfMEsmk.js"
	},
	"/assets/conserto-tela-tv-DZ6t-p7K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-y1upn91Xyk6SEdLSfBYw6PJhUI8\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 80,
		"path": "../client/assets/conserto-tela-tv-DZ6t-p7K.js"
	},
	"/assets/conserto-tv-CQeurbyN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4441-jt0ebFx72PX8JTjUTKguu8d5qMU\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 17473,
		"path": "../client/assets/conserto-tv-CQeurbyN.js"
	},
	"/assets/conserto-tv-colombo-CB9aaRjs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"370-ctTkSyj5a+N7Zik/GzZPbbRV2NQ\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 880,
		"path": "../client/assets/conserto-tv-colombo-CB9aaRjs.js"
	},
	"/assets/conserto-tv-curitiba-BGkfn_ol.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a5-b/e4cak+5NTHhgi8ysC4ST2fYQs\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 933,
		"path": "../client/assets/conserto-tv-curitiba-BGkfn_ol.js"
	},
	"/assets/conserto-tv-pinhais-CiIwknW0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"370-FFLRqrpZOXF6KHjXeqiBzIjlHgQ\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 880,
		"path": "../client/assets/conserto-tv-pinhais-CiIwknW0.js"
	},
	"/assets/conserto-tv-roku-DS3REpGv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-ZJ+T0nYvpzvG5bjY/x8vWIXcTi4\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 83,
		"path": "../client/assets/conserto-tv-roku-DS3REpGv.js"
	},
	"/assets/conserto-tv-sao-jose-dos-pinhais-CFRxZS4F.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d6-PWnckEEC0bzcxP2o1b5KAum3coc\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 982,
		"path": "../client/assets/conserto-tv-sao-jose-dos-pinhais-CFRxZS4F.js"
	},
	"/assets/conserto-tv-smart-colombo-Cs7NuJAG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"57-buNhoCyPiO+Jn5LXG62H232mXP0\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 87,
		"path": "../client/assets/conserto-tv-smart-colombo-Cs7NuJAG.js"
	},
	"/assets/conserto-tv-smart-pinhais-Cs7NuJAG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"57-buNhoCyPiO+Jn5LXG62H232mXP0\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 87,
		"path": "../client/assets/conserto-tv-smart-pinhais-Cs7NuJAG.js"
	},
	"/assets/conserto-tv-smart-curitiba-CafEXujG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"59-tfsDbE3qlKp0A6jTgRKQfXsl9A4\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 89,
		"path": "../client/assets/conserto-tv-smart-curitiba-CafEXujG.js"
	},
	"/assets/conserto-tv-smart-sao-jose-dos-pinhais-Cs7NuJAG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"57-buNhoCyPiO+Jn5LXG62H232mXP0\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 87,
		"path": "../client/assets/conserto-tv-smart-sao-jose-dos-pinhais-Cs7NuJAG.js"
	},
	"/assets/conserto-tv-tcl-DS3REpGv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-ZJ+T0nYvpzvG5bjY/x8vWIXcTi4\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 83,
		"path": "../client/assets/conserto-tv-tcl-DS3REpGv.js"
	},
	"/assets/conserto-tv-tcl-roku-DS3REpGv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-ZJ+T0nYvpzvG5bjY/x8vWIXcTi4\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 83,
		"path": "../client/assets/conserto-tv-tcl-roku-DS3REpGv.js"
	},
	"/assets/conserto-video-game-aPb3YrWN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-oHmM8ZNmx8uqqhlJ/n8kSsVZiCI\"",
		"mtime": "2026-08-23T05:10:53.982Z",
		"size": 83,
		"path": "../client/assets/conserto-video-game-aPb3YrWN.js"
	},
	"/assets/conserto-videogame-aPb3YrWN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-oHmM8ZNmx8uqqhlJ/n8kSsVZiCI\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 83,
		"path": "../client/assets/conserto-videogame-aPb3YrWN.js"
	},
	"/assets/constructionBairros-BJBM7RKu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b1-tqL4V7bgf9N7KztWM/TYGcofkI0\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 2225,
		"path": "../client/assets/constructionBairros-BJBM7RKu.js"
	},
	"/assets/construcao-6dozl5GD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"109c-HPL9tBLjFUFX7gtvwbIADjIeLxM\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 4252,
		"path": "../client/assets/construcao-6dozl5GD.js"
	},
	"/assets/constructionCategories-GMX3h2tr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5fab-nqqvaB4Q7Oa7jLUoybnSMp1ZhbU\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 24491,
		"path": "../client/assets/constructionCategories-GMX3h2tr.js"
	},
	"/assets/contato-C-LM7Lc6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-oDfir68CZraAxs6En+a8DTRGTQQ\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 68,
		"path": "../client/assets/contato-C-LM7Lc6.js"
	},
	"/assets/consulta-C2n0cWWk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18f5-YvLBEvVDJCCVzZLuI2XNPEm2cMg\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 6389,
		"path": "../client/assets/consulta-C2n0cWWk.js"
	},
	"/assets/conversoes-D2IdPPXW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5299-qIEi7KIt4lZd0nzdMaaHBQwZDTY\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 21145,
		"path": "../client/assets/conversoes-D2IdPPXW.js"
	},
	"/assets/copy-Boeswze0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ec-b4oU7vXH1jrNA21K+yLLei4esoM\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 236,
		"path": "../client/assets/copy-Boeswze0.js"
	},
	"/assets/createLucideIcon-BZ5eRbaK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d7-g/26xvi/vWue4XqxziOynuKv2qM\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 1239,
		"path": "../client/assets/createLucideIcon-BZ5eRbaK.js"
	},
	"/assets/curitiba-BwNCZsJ2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45-vD0NjXfevOrHFuIsN9u4ZsqE7NE\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 69,
		"path": "../client/assets/curitiba-BwNCZsJ2.js"
	},
	"/assets/database-Ca7cARMR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f3-TDteij9KqtmoSu24oABKmPA8Akk\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 243,
		"path": "../client/assets/database-Ca7cARMR.js"
	},
	"/assets/depoimentos-GroBNnc4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"187f-wbtZnyZcRZ9iga0KWEt2oGvLFK4\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 6271,
		"path": "../client/assets/depoimentos-GroBNnc4.js"
	},
	"/assets/depoimentos-u82-99Lj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44c2-n9KfvINUZjiOrya7sarw98jN91Y\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 17602,
		"path": "../client/assets/depoimentos-u82-99Lj.js"
	},
	"/assets/diagnosticos-DLLNxaYh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2a51-xhJFbk78ckd3IhwGQJEh3/hTt04\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 10833,
		"path": "../client/assets/diagnosticos-DLLNxaYh.js"
	},
	"/assets/diretorio-de-localidades-W-xuOoZg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"134c-fvpXe6uL4av4nlIjvNowbDLGIv0\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 4940,
		"path": "../client/assets/diretorio-de-localidades-W-xuOoZg.js"
	},
	"/assets/dist-B2fi-U3D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"150-dcnnswXumarqU9tYzMLf1q71n7g\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 336,
		"path": "../client/assets/dist-B2fi-U3D.js"
	},
	"/assets/dist-Br6oN7BI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17b-algAkW40KufwVfiflCVBkT3ew7Y\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 379,
		"path": "../client/assets/dist-Br6oN7BI.js"
	},
	"/assets/dist-ByAeHszY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"281-tGrf/0gA54eTv/FkdA6ya16qJ0s\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 641,
		"path": "../client/assets/dist-ByAeHszY.js"
	},
	"/assets/dist-CFuz5qLT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13a-uRix0Z4S11DBduoIjsKXfkWEXe0\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 314,
		"path": "../client/assets/dist-CFuz5qLT.js"
	},
	"/assets/dist-DOB82uES.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"112d-IMAUKlDxhr49wIrKqsMnV0Sdkck\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 4397,
		"path": "../client/assets/dist-DOB82uES.js"
	},
	"/assets/dist-DDIW5gND.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ad8-wOO9CPKV9w1ftNfM59Ew6XhZDtQ\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 2776,
		"path": "../client/assets/dist-DDIW5gND.js"
	},
	"/assets/dist-Dun0RY62.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a94-XPpieZdKPD72Q6kcUBonwCp3l7A\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 2708,
		"path": "../client/assets/dist-Dun0RY62.js"
	},
	"/assets/dist-DzJhatB6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"70d-kI8eMcGPOmr0lbWxw6QyljMq3Po\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 1805,
		"path": "../client/assets/dist-DzJhatB6.js"
	},
	"/assets/droplet-CoE4XneS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d4-rd0fYZCttEsoMWZ3iQIo/FralOA\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 212,
		"path": "../client/assets/droplet-CoE4XneS.js"
	},
	"/assets/dist-GY8ZEu8J.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2eb-1z70KtFtLkIUXGLRaUVztFOGuKI\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 747,
		"path": "../client/assets/dist-GY8ZEu8J.js"
	},
	"/assets/drywall-Bi2CbkbG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-0NMWxqi7DzcFmY7rgDaXU4Sf4N8\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 68,
		"path": "../client/assets/drywall-Bi2CbkbG.js"
	},
	"/assets/earth-BdtFRDFz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"189-uI+u3oZwd/TwNbsNeSnQ5eDGXYg\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 393,
		"path": "../client/assets/earth-BdtFRDFz.js"
	},
	"/assets/electronicsCategories-BQyt-8G9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3620-ZlwkDLJ2o2qfvixAkMmZj3A5j3M\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 13856,
		"path": "../client/assets/electronicsCategories-BQyt-8G9.js"
	},
	"/assets/eletrica-B9z4OhzT.jpg": {
		"type": "image/jpeg",
		"etag": "\"91c9-Z/taAc2hAt+klXLmPh8hWdGerVA\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 37321,
		"path": "../client/assets/eletrica-B9z4OhzT.jpg"
	},
	"/assets/eletrica-zOKF88jR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45-lYJIw/RMgazQqEhZEB415AwfdhE\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 69,
		"path": "../client/assets/eletrica-zOKF88jR.js"
	},
	"/assets/eletricista-araucaria-Bil2Z3fI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a7-CmBbk7xmkIZq+DsP7CEhNQ28I/I\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 935,
		"path": "../client/assets/eletricista-araucaria-Bil2Z3fI.js"
	},
	"/assets/eletricista-campo-largo-CtQNG5jf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b4-N7dl2S7pniYS37402tq+xNYVAAw\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 948,
		"path": "../client/assets/eletricista-campo-largo-CtQNG5jf.js"
	},
	"/assets/eletricista-colombo-CWrDnNkw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"395-cxBu5Svz4KD5vTn6rwkJWMS5R1s\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 917,
		"path": "../client/assets/eletricista-colombo-CWrDnNkw.js"
	},
	"/assets/eletricista-curitiba-d3djMl7i.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50f-fIkj5Y/4qc85RSnrms/0VjjBMMQ\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 1295,
		"path": "../client/assets/eletricista-curitiba-d3djMl7i.js"
	},
	"/assets/eletricista-sao-jose-dos-pinhais-DkMObpx7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e4-c5FEndojyIfmWnF9WBuKmnG0elw\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 996,
		"path": "../client/assets/eletricista-sao-jose-dos-pinhais-DkMObpx7.js"
	},
	"/assets/eletricista-pinhais-TJjFbz4q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"395-E+Vv1V+hJS2zNIXXXiPNVBJVTG4\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 917,
		"path": "../client/assets/eletricista-pinhais-TJjFbz4q.js"
	},
	"/assets/eletronicos-D_Kr88Nc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1119-aPQWFSo9qmPDEvPnK4p2bCLAAmo\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 4377,
		"path": "../client/assets/eletronicos-D_Kr88Nc.js"
	},
	"/assets/encanador-araucaria-DTRHlOEK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b5-aYT3hCqdtrpMMHrkjPtFdvUmr2M\"",
		"mtime": "2026-08-23T05:10:53.983Z",
		"size": 949,
		"path": "../client/assets/encanador-araucaria-DTRHlOEK.js"
	},
	"/assets/encanador-campo-largo-1l8e-83I.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c2-co4hGGAERtY9j9lnJpEEgjFLu7M\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 962,
		"path": "../client/assets/encanador-campo-largo-1l8e-83I.js"
	},
	"/assets/encanador-colombo-MaEpndYf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a3-vI5FJEhkYqowbMGZGazooIjvHEc\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 931,
		"path": "../client/assets/encanador-colombo-MaEpndYf.js"
	},
	"/assets/encanador-curitiba-DxF0XtnT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f4-CGh8qwOALQVg+M1eL7YDGo3jhf4\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 1268,
		"path": "../client/assets/encanador-curitiba-DxF0XtnT.js"
	},
	"/assets/encanador-pinhais-B_DxGgy1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a3-nVniVWt5D5DEW0JInYHAXmHDnw8\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 931,
		"path": "../client/assets/encanador-pinhais-B_DxGgy1.js"
	},
	"/assets/encanador-sao-jose-dos-pinhais-B63Umfol.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d8-SxUbuJ6pomdS5klp29IBy+8EZ2k\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 984,
		"path": "../client/assets/encanador-sao-jose-dos-pinhais-B63Umfol.js"
	},
	"/assets/equipment-DV_TRxQ0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"213a-hmePu2sMbKWbNrVANnUlqiRZnGI\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 8506,
		"path": "../client/assets/equipment-DV_TRxQ0.js"
	},
	"/assets/excluir-meus-dados-Df9jONPc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e0d-Mgb4cImnRuD/1LwM1/nnBMga6Xk\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 7693,
		"path": "../client/assets/excluir-meus-dados-Df9jONPc.js"
	},
	"/assets/external-link-BbQ5Xx1L.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fb-Tmv6T83Vz/B0/FGmEztUjGdgLiI\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 251,
		"path": "../client/assets/external-link-BbQ5Xx1L.js"
	},
	"/assets/eye-C3tyjqVz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"100-Zo4swAd+Cki2PM3dpElhD9k89iU\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 256,
		"path": "../client/assets/eye-C3tyjqVz.js"
	},
	"/assets/facilities-CT2A7hoD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-00SbBaScZWNaqWn3nZRDxo5wGtY\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 71,
		"path": "../client/assets/facilities-CT2A7hoD.js"
	},
	"/assets/faq-assistencia-tecnica-CmyDLX1n.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1501-WB5HfopOhelOkWJgSWklwrY9Pw8\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 5377,
		"path": "../client/assets/faq-assistencia-tecnica-CmyDLX1n.js"
	},
	"/assets/faq-eletrica-K14-n8ri.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f70-M4W0fUnaVf/LrSCUmLrd3M08w+Y\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 3952,
		"path": "../client/assets/faq-eletrica-K14-n8ri.js"
	},
	"/assets/faq-cftv-hvY-vW5x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"eb7-oGPGRH9dzIF2beCeHKoVnq475/c\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 3767,
		"path": "../client/assets/faq-cftv-hvY-vW5x.js"
	},
	"/assets/faq-marido-de-aluguel-p3eOUZl0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e9b-FvVkIWmBXikQCnXPMW/uwS7NWow\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 3739,
		"path": "../client/assets/faq-marido-de-aluguel-p3eOUZl0.js"
	},
	"/assets/faq-informatica-US8_qRUw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1370-lAtzChTyUFvalkkyFt1BnoTgQw0\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 4976,
		"path": "../client/assets/faq-informatica-US8_qRUw.js"
	},
	"/assets/faq-montagem-moveis-BScLU6gA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10d9-+AEub6iB1ZnvvLAJjBe7uO2Jr3k\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 4313,
		"path": "../client/assets/faq-montagem-moveis-BScLU6gA.js"
	},
	"/assets/faq-hidraulica-4jENXf5A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"eac-DEKhd8sT+KvDqTFZlp+hPwfm5dE\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 3756,
		"path": "../client/assets/faq-hidraulica-4jENXf5A.js"
	},
	"/assets/faq-pintura-UQ9pkAqv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e44-0Qm8dqZjfiCUj+bZ6kV8HuiY+rk\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 3652,
		"path": "../client/assets/faq-pintura-UQ9pkAqv.js"
	},
	"/assets/featureFlags-D0m0DmdP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ae-0Of51Kb0HuOZUTS9BwcRusnKxrM\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 1198,
		"path": "../client/assets/featureFlags-D0m0DmdP.js"
	},
	"/assets/fechaduras-CYvVNGmg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-0w9XN6C5vfm1894i4v17BYeiOg4\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 71,
		"path": "../client/assets/fechaduras-CYvVNGmg.js"
	},
	"/assets/file-down-CfPCSc8o.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"163-2dd/MPamsmwcvQYv1USmIqgmhh4\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 355,
		"path": "../client/assets/file-down-CfPCSc8o.js"
	},
	"/assets/flame-z_LkCQfJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c7-uO1WiMPRafYiidJAVj5istLsqwc\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 199,
		"path": "../client/assets/flame-z_LkCQfJ.js"
	},
	"/assets/flask-conical-_2xMnek-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12e-RsuhNa5StKuHSiPw5Gaz0r5GHHU\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 302,
		"path": "../client/assets/flask-conical-_2xMnek-.js"
	},
	"/assets/formatacao-computador-oT1or_AE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c42-fyHf37+C9h6BR7GHSYwZIuLR6Do\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 7234,
		"path": "../client/assets/formatacao-computador-oT1or_AE.js"
	},
	"/assets/fotos-bairro-DD_mrldm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"119b-amUZMOcOMrmAxb9j1px2nOPKraM\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 4507,
		"path": "../client/assets/fotos-bairro-DD_mrldm.js"
	},
	"/assets/funnel-BN05vGXZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"100-D9obYNMPwvzSrO6YKBTdRR/gilY\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 256,
		"path": "../client/assets/funnel-BN05vGXZ.js"
	},
	"/assets/gamepad-2-2-HojTXg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26d-4B+TuhsdJSC+ULWtBhQSq3TNT9c\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 621,
		"path": "../client/assets/gamepad-2-2-HojTXg.js"
	},
	"/assets/garantia-15-anos-BgcWI8RQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-f8Rv/LdLFEH4zxSdicT6GND6bVI\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 75,
		"path": "../client/assets/garantia-15-anos-BgcWI8RQ.js"
	},
	"/assets/garantia-30-anos-DCBQ3FXr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-77cErKCHDmjPK4hvTdUKucBPwtA\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 75,
		"path": "../client/assets/garantia-30-anos-DCBQ3FXr.js"
	},
	"/assets/garantias-DipzCabK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"46-uB4078RW8RRnZoAKrv8v5ua/9No\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 70,
		"path": "../client/assets/garantias-DipzCabK.js"
	},
	"/assets/gauge-Ci0zj10D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b0-yj3j0J0DmwPRyr5t4J7dtkOqaRc\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 176,
		"path": "../client/assets/gauge-Ci0zj10D.js"
	},
	"/assets/google-business-mqqfMRW4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f38-tUXoo5QEPipBoBjEpUyolxgsabo\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 7992,
		"path": "../client/assets/google-business-mqqfMRW4.js"
	},
	"/assets/guia-tecnico-informatica-C0J-wfQY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"414c-fX5EEbdn5YoHL9doMSwJfs81i6s\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 16716,
		"path": "../client/assets/guia-tecnico-informatica-C0J-wfQY.js"
	},
	"/assets/guincho-CjFzLfYY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-wPsiUoYxfDcFPoc69C9XdEFnez0\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 68,
		"path": "../client/assets/guincho-CjFzLfYY.js"
	},
	"/assets/handshake-CG9XgmQ4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1be-xGNaE20IlNyZy2XVcOAwSbNqBBo\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 446,
		"path": "../client/assets/handshake-CG9XgmQ4.js"
	},
	"/assets/hard-drive-BZtRztrm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"184-tjAELqanl7msl/DmUuy1atWutHg\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 388,
		"path": "../client/assets/hard-drive-BZtRztrm.js"
	},
	"/assets/headphones-DCcu3Q6N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-gEBCBN7m3gxDVdVR8288H1tZ11Q\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 237,
		"path": "../client/assets/headphones-DCcu3Q6N.js"
	},
	"/assets/hard-hat-Cj-ndtNh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13f-3GbCpJIRc97FEyN4eKna42AhxZM\"",
		"mtime": "2026-08-23T05:10:53.984Z",
		"size": 319,
		"path": "../client/assets/hard-hat-Cj-ndtNh.js"
	},
	"/assets/hidraulica-29bBENzE.jpg": {
		"type": "image/jpeg",
		"etag": "\"6f33-C2ebos3Io5WGyD2wKO5zzKTu/Nc\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 28467,
		"path": "../client/assets/hidraulica-29bBENzE.jpg"
	},
	"/assets/hidraulica-ha7kS5cl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-ancL/YANqNzKNfU8wZkUer3oxyU\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 71,
		"path": "../client/assets/hidraulica-ha7kS5cl.js"
	},
	"/assets/history-CIxNUot8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-7ox891CxGtmMH7Rp034jmv4gnaA\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 237,
		"path": "../client/assets/history-CIxNUot8.js"
	},
	"/assets/hubFaqs-ChLpf6KW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1af2-X/NZQJBA0XdR0CUj+5ae2H4WHsY\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 6898,
		"path": "../client/assets/hubFaqs-ChLpf6KW.js"
	},
	"/assets/hub-prestadores-BGSO_IFG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5235-FG2eCQeKdo+EQx7Yp6jTcRvnpf8\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 21045,
		"path": "../client/assets/hub-prestadores-BGSO_IFG.js"
	},
	"/assets/image-B9YgBFp8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10d-yRx1TNnB0KXqpSM820T9fWI6+eY\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 269,
		"path": "../client/assets/image-B9YgBFp8.js"
	},
	"/assets/html2canvas-CA7kyov8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30b46-1bD3NUT0o78L/KUDivNJ6s7fDy4\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 199494,
		"path": "../client/assets/html2canvas-CA7kyov8.js"
	},
	"/assets/imobiliarias-B8oMTHBX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-VRNPqlByrS1Zkqugrg2TeUR1yt8\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 83,
		"path": "../client/assets/imobiliarias-B8oMTHBX.js"
	},
	"/assets/imageCredits-DXaDvkOs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"22e-/jvVaW/QN89utO9LShavl7+OYTU\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 558,
		"path": "../client/assets/imageCredits-DXaDvkOs.js"
	},
	"/assets/info-sQlt_2Y8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc-vjCoxEwzPaJu1QV99phoQhDdVTA\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 204,
		"path": "../client/assets/info-sQlt_2Y8.js"
	},
	"/assets/informatica-BLHXlUOD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38-SLJjsjloFsjGRPcKZ/8o9PyfsfI\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 56,
		"path": "../client/assets/informatica-BLHXlUOD.js"
	},
	"/assets/index.es-CNHAvOs8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24f83-uM3XoghEGgYVKaC3WGtIZse9Amc\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 151427,
		"path": "../client/assets/index.es-CNHAvOs8.js"
	},
	"/assets/informatica-D-KlgByR.jpg": {
		"type": "image/jpeg",
		"etag": "\"8406-J5cRr7Dz4k9U167bV914aPFHr8k\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 33798,
		"path": "../client/assets/informatica-D-KlgByR.jpg"
	},
	"/assets/informatica-araucaria-DhxhK1DP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3fa-sI4wAASH79p7UJRTWLnQlcF/rmQ\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 1018,
		"path": "../client/assets/informatica-araucaria-DhxhK1DP.js"
	},
	"/assets/informatica-campo-largo-DSS7Mnyr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"407-otyzVgE7UeJxkyMC5HJKJjDjYNE\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 1031,
		"path": "../client/assets/informatica-campo-largo-DSS7Mnyr.js"
	},
	"/assets/informatica-colombo-p1NJsAOq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e8-URteacsCwNjYcK1Smg4CMR3z+JI\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 1e3,
		"path": "../client/assets/informatica-colombo-p1NJsAOq.js"
	},
	"/assets/informatica-csGuzbhf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"48-4pugytGcnUPBVbgphRmjE8mbzlE\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 72,
		"path": "../client/assets/informatica-csGuzbhf.js"
	},
	"/assets/informatica-sao-jose-dos-pinhais-mxfe9O2f.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42f-tAxz1t88UuRVqOpY6lSQ+jCwYyU\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 1071,
		"path": "../client/assets/informatica-sao-jose-dos-pinhais-mxfe9O2f.js"
	},
	"/assets/informatica-curitiba-BhgE70DU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c36-PqE8ECoPC1kIdYTGAutJ28Aj5Ak\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 3126,
		"path": "../client/assets/informatica-curitiba-BhgE70DU.js"
	},
	"/assets/informatica-pinhais-BAnU0RnI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e8-+o1wNX3pR3ColRbIu9M938WgiCM\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 1e3,
		"path": "../client/assets/informatica-pinhais-BAnU0RnI.js"
	},
	"/assets/index-BispIxzg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14d487-h4RNGfUY8mVDJahE/iNyBhz5Y60\"",
		"mtime": "2026-08-23T05:10:53.973Z",
		"size": 1365127,
		"path": "../client/assets/index-BispIxzg.js"
	},
	"/assets/informaticaPackages-Cov0H2nc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"469-z/5mP9wjDR1QBkYRQdY+2O1NmE4\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 1129,
		"path": "../client/assets/informaticaPackages-Cov0H2nc.js"
	},
	"/assets/interfones-AykhJV55.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-XNvHv5kz0MBAmFXMk7I+a+aMIzI\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 71,
		"path": "../client/assets/interfones-AykhJV55.js"
	},
	"/assets/instalacao-wifi-curitiba-DbfoqlvE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a-2uq6r5TS0bi5oe2Aye/SGMh9D9A\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 90,
		"path": "../client/assets/instalacao-wifi-curitiba-DbfoqlvE.js"
	},
	"/assets/interfonia-BsbV4D9z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-qk6SQcOwSj82EAP4iVdDrROwD24\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 80,
		"path": "../client/assets/interfonia-BsbV4D9z.js"
	},
	"/assets/interfonia-__citySlug_-BsbV4D9z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-qk6SQcOwSj82EAP4iVdDrROwD24\"",
		"mtime": "2026-08-23T05:10:53.985Z",
		"size": 80,
		"path": "../client/assets/interfonia-__citySlug_-BsbV4D9z.js"
	},
	"/assets/jspdf.plugin.autotable-B3WrGla8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"74d8-5h9/0wRC80YGQLug3O4dww0QZVA\"",
		"mtime": "2026-08-23T05:10:53.986Z",
		"size": 29912,
		"path": "../client/assets/jspdf.plugin.autotable-B3WrGla8.js"
	},
	"/assets/jspdf.es.min-R1pQYTRV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"617f0-6iYDD13W+Fx9v4hWmG+RmqF4ENQ\"",
		"mtime": "2026-08-23T05:10:53.986Z",
		"size": 399344,
		"path": "../client/assets/jspdf.es.min-R1pQYTRV.js"
	},
	"/assets/jsx-runtime-DE3RlOCf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1edb-++aNIhyKgQeSqFVy8og9djQ1xvw\"",
		"mtime": "2026-08-23T05:10:53.986Z",
		"size": 7899,
		"path": "../client/assets/jsx-runtime-DE3RlOCf.js"
	},
	"/assets/leads-B_VALoTi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"209c-gj1yENKC5BtiuddCJsJ9b5uLYOY\"",
		"mtime": "2026-08-23T05:10:53.986Z",
		"size": 8348,
		"path": "../client/assets/leads-B_VALoTi.js"
	},
	"/assets/leads-b2b-C2g3Fn8l.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44d2-C1bCSrs6B3aivm2fGcVTXKEii7c\"",
		"mtime": "2026-08-23T05:10:53.986Z",
		"size": 17618,
		"path": "../client/assets/leads-b2b-C2g3Fn8l.js"
	},
	"/assets/limpeza-virus-BBB1M_pe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21ec-lGDa0oSH9BisONhF/gMsXX+BrqE\"",
		"mtime": "2026-08-23T05:10:53.986Z",
		"size": 8684,
		"path": "../client/assets/limpeza-virus-BBB1M_pe.js"
	},
	"/assets/list-checks-C0nuDiNH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"117-0nCqiB4oppLC3SdznUGdQRzktWk\"",
		"mtime": "2026-08-23T05:10:53.986Z",
		"size": 279,
		"path": "../client/assets/list-checks-C0nuDiNH.js"
	},
	"/assets/locais-D648lLo_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c2b-pYjJti1+nKDLtfno0AaGWf5tcRA\"",
		"mtime": "2026-08-23T05:10:53.986Z",
		"size": 3115,
		"path": "../client/assets/locais-D648lLo_.js"
	},
	"/assets/localFaqs-BdsHU--Y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"778-IOY04WaUdCb9sJ9mwr11sIJfdg0\"",
		"mtime": "2026-08-23T05:10:53.986Z",
		"size": 1912,
		"path": "../client/assets/localFaqs-BdsHU--Y.js"
	},
	"/assets/localizacao-DW7HbHCN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"356a-Is6H1/oY2XDo/Lb5qPsoeysEhUo\"",
		"mtime": "2026-08-23T05:10:53.986Z",
		"size": 13674,
		"path": "../client/assets/localizacao-DW7HbHCN.js"
	},
	"/assets/locationSchemas-CJGLuDLQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bcf-G851KfMNY1Twcmm+MrXwnYZJiyY\"",
		"mtime": "2026-08-23T05:10:53.986Z",
		"size": 3023,
		"path": "../client/assets/locationSchemas-CJGLuDLQ.js"
	},
	"/assets/logo-Cj5LPImX.webp": {
		"type": "image/webp",
		"etag": "\"fcfc-CebkdeCHkLc8tBwTxw1w9bvamj0\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 64764,
		"path": "../client/assets/logo-Cj5LPImX.webp"
	},
	"/assets/manifesto-provas-C6WF4B4d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e75-d2yK2yDltTypY5ZaWm06t8lprTQ\"",
		"mtime": "2026-08-23T05:10:53.986Z",
		"size": 7797,
		"path": "../client/assets/manifesto-provas-C6WF4B4d.js"
	},
	"/assets/manutencao-notebook-C2YwTiSH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2063-WLLg1LuYH7ZqX/lxyPX7u7Vr0qM\"",
		"mtime": "2026-08-23T05:10:53.986Z",
		"size": 8291,
		"path": "../client/assets/manutencao-notebook-C2YwTiSH.js"
	},
	"/assets/manutencao-predial-curitiba-BuRhEQKK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"56-wvKpTuwB1hHt7i8srZbEcp2vm9M\"",
		"mtime": "2026-08-23T05:10:53.986Z",
		"size": 86,
		"path": "../client/assets/manutencao-predial-curitiba-BuRhEQKK.js"
	},
	"/assets/manutencao-preventiva-empresas-D7WR0um4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"360c-hetZ/8yvfa4hVtNGEKO563L27KQ\"",
		"mtime": "2026-08-23T05:10:53.986Z",
		"size": 13836,
		"path": "../client/assets/manutencao-preventiva-empresas-D7WR0um4.js"
	},
	"/assets/marido-aluguel-CJjqBq5-.jpg": {
		"type": "image/jpeg",
		"etag": "\"982e-6j0BJnZWa70tsi5vA/WvAt4fRks\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 38958,
		"path": "../client/assets/marido-aluguel-CJjqBq5-.jpg"
	},
	"/assets/mapa-do-site-_WXtrWhB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e8f-7YHCkIimJBdsfUOINCAayshioAw\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 3727,
		"path": "../client/assets/mapa-do-site-_WXtrWhB.js"
	},
	"/assets/marido-de-aluguel-BuF_-wW0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-j1AUN8xdvuwbToLS5/Ll1dC+L4I\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 76,
		"path": "../client/assets/marido-de-aluguel-BuF_-wW0.js"
	},
	"/assets/marido-de-aluguel-araucaria-C4j5ESO8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b0-qGhgp/KjzhOfrbdzsnXHjwq72LI\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 944,
		"path": "../client/assets/marido-de-aluguel-araucaria-C4j5ESO8.js"
	},
	"/assets/marido-de-aluguel-colombo-D1VsLuE6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39e-WK/HTWNyo1HZWlBlvIiaDI+qm6w\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 926,
		"path": "../client/assets/marido-de-aluguel-colombo-D1VsLuE6.js"
	},
	"/assets/marido-de-aluguel-pinhais-5JnuOhTm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39e-LWB/OnLjQPSEF2q0GLbddXyH9H4\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 926,
		"path": "../client/assets/marido-de-aluguel-pinhais-5JnuOhTm.js"
	},
	"/assets/marido-de-aluguel-sao-jose-dos-pinhais-C01ffuaJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3f7-zN+Yzt3ItIW4DITQNOtSuGS+CNo\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 1015,
		"path": "../client/assets/marido-de-aluguel-sao-jose-dos-pinhais-C01ffuaJ.js"
	},
	"/assets/matriz-p0-DZdu6lcr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"236f-k5hRt9553u25GxO8EPlrVG6DFQY\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 9071,
		"path": "../client/assets/matriz-p0-DZdu6lcr.js"
	},
	"/assets/megaphone-BarsyDzn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15a-qai0Qk9b1G8pVD78mljUm5REFPE\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 346,
		"path": "../client/assets/megaphone-BarsyDzn.js"
	},
	"/assets/marido-de-aluguel-campo-largo-COX9w15K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3bd-rOLAPyJj2fbTifFc4gSopxqwhhs\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 957,
		"path": "../client/assets/marido-de-aluguel-campo-largo-COX9w15K.js"
	},
	"/assets/marido-de-aluguel-curitiba-BqJIRA2Y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b7-hJDcqTKIgDhaL9ZtTqA11R1Fbs8\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 951,
		"path": "../client/assets/marido-de-aluguel-curitiba-BqJIRA2Y.js"
	},
	"/assets/message-circle-D5bBz-Fu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f1-dLb88mMPNMIz1yXAKBagTLnhTZo\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 241,
		"path": "../client/assets/message-circle-D5bBz-Fu.js"
	},
	"/assets/metricas-oCouh6z_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"889a-5hOWQArK2EBIPu4bINYDxpaR0bY\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 34970,
		"path": "../client/assets/metricas-oCouh6z_.js"
	},
	"/assets/meu-cadastro-prestador-DAfV5EkU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b99-elX3npJCFFGAfa804aTD7+dRx/4\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 7065,
		"path": "../client/assets/meu-cadastro-prestador-DAfV5EkU.js"
	},
	"/assets/modelos-whatsapp-B2RxyJne.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ee4-F0+A7xyK+bGeqZKlX4AjIp0B710\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 7908,
		"path": "../client/assets/modelos-whatsapp-B2RxyJne.js"
	},
	"/assets/monitor-OtBZqp8B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"103-geKYbFP2n+3MxgRcxkkjcLSMtBc\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 259,
		"path": "../client/assets/monitor-OtBZqp8B.js"
	},
	"/assets/monitor-cog-Bf01AJ5k.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb-gKH0R7zvumdWjeZIiwpU9oT3osc\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 699,
		"path": "../client/assets/monitor-cog-Bf01AJ5k.js"
	},
	"/assets/monitor-smartphone-BqEtuCKQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"146-i+kstmNNz4VOgS+xGBBvu4D0njY\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 326,
		"path": "../client/assets/monitor-smartphone-BqEtuCKQ.js"
	},
	"/assets/montagem-de-pc-DCeNID3H.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dc41-2ZIgHBd9QDO37fzZNPrd9Lie2O4\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 56385,
		"path": "../client/assets/montagem-de-pc-DCeNID3H.js"
	},
	"/assets/montagem-moveis-BUpJWdkE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"107-bTPAbFhqz0S2vP034AZmqYAGE6E\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 263,
		"path": "../client/assets/montagem-moveis-BUpJWdkE.js"
	},
	"/assets/montagem-moveis-BvdsUZfL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c19-oEC0NmsTJYWRhqi4MrXWVMEPeQg\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 19481,
		"path": "../client/assets/montagem-moveis-BvdsUZfL.js"
	},
	"/assets/montagem-moveis-DH1iEFud.jpg": {
		"type": "image/jpeg",
		"etag": "\"c489-jMMD5I+x1aQOoVE5b/09RhcRbgg\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 50313,
		"path": "../client/assets/montagem-moveis-DH1iEFud.jpg"
	},
	"/assets/montagem-moveis-afonso-pena-sao-jose-CNwN5APb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fff-XLz3FRjIL256VpW0NQFYadCQk1Q\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 4095,
		"path": "../client/assets/montagem-moveis-afonso-pena-sao-jose-CNwN5APb.js"
	},
	"/assets/montagem-moveis-agua-verde-curitiba-BPcgWJVu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11ed-NuV/iEw4dc0y5O0Z5kI1q672Q6c\"",
		"mtime": "2026-08-23T05:10:53.987Z",
		"size": 4589,
		"path": "../client/assets/montagem-moveis-agua-verde-curitiba-BPcgWJVu.js"
	},
	"/assets/montagem-moveis-alto-maracana-colombo-CaTCW_R9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37b-Uxk+ngYnG9mxTl+JzOngcV/9SG4\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 891,
		"path": "../client/assets/montagem-moveis-alto-maracana-colombo-CaTCW_R9.js"
	},
	"/assets/montagem-moveis-araucaria-fs6XEA9V.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ea-H27YatSDMSP23/mN4vaIywI4+ek\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 1258,
		"path": "../client/assets/montagem-moveis-araucaria-fs6XEA9V.js"
	},
	"/assets/montagem-moveis-aristocrata-sao-jose-CXiejC8_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"393-fbbi5iwf4CF3lHe52ta3qxxWaGg\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 915,
		"path": "../client/assets/montagem-moveis-aristocrata-sao-jose-CXiejC8_.js"
	},
	"/assets/montagem-moveis-atuba-colombo-DAziuYPU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f8b-73y0WrEnBZAsdEBNGMZl5TVO2z4\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 3979,
		"path": "../client/assets/montagem-moveis-atuba-colombo-DAziuYPU.js"
	},
	"/assets/montagem-moveis-bacacheri-curitiba-BeVTumFO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"152a-RNs2ooEJZyP2h+ihwgj4Al+knUc\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 5418,
		"path": "../client/assets/montagem-moveis-bacacheri-curitiba-BeVTumFO.js"
	},
	"/assets/montagem-moveis-batel-curitiba-Du7E8uwY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1532-p4C5zKlol+hsim0lX299bcP5mFY\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 5426,
		"path": "../client/assets/montagem-moveis-batel-curitiba-Du7E8uwY.js"
	},
	"/assets/montagem-moveis-bigorrilho-curitiba-9Fl6bfsp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36d-rZbNTk8OBYpMC2q7DdoKntUfNRA\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 877,
		"path": "../client/assets/montagem-moveis-bigorrilho-curitiba-9Fl6bfsp.js"
	},
	"/assets/montagem-moveis-boa-vista-curitiba-CCSE3g_d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1528-p2ytVQj1Qr8LgO5c6QSMaT3b5U8\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 5416,
		"path": "../client/assets/montagem-moveis-boa-vista-curitiba-CCSE3g_d.js"
	},
	"/assets/montagem-moveis-boqueirao-curitiba-BHbOUmlc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fb3-0IjoDgv5blTOVuBjnRHLpPeivNE\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 4019,
		"path": "../client/assets/montagem-moveis-boqueirao-curitiba-BHbOUmlc.js"
	},
	"/assets/montagem-moveis-boqueirao-sao-jose-C4er2qL6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"397-eGyK7ZI/cA7xGUC0A0hbSlNfN2E\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 919,
		"path": "../client/assets/montagem-moveis-boqueirao-sao-jose-C4er2qL6.js"
	},
	"/assets/montagem-moveis-cabral-curitiba-CRsw9gXS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"351-kLkSIwEbw0jeVSMT6Ix9/I2LHbo\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 849,
		"path": "../client/assets/montagem-moveis-cabral-curitiba-CRsw9gXS.js"
	},
	"/assets/montagem-moveis-cajuru-curitiba-DT2PoKXb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"151d-0lWcdV+zr446fwck0Qj7qa9yWMA\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 5405,
		"path": "../client/assets/montagem-moveis-cajuru-curitiba-DT2PoKXb.js"
	},
	"/assets/montagem-moveis-campo-largo-XGpyhBE6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ea-N8dA8VYj+YuZYrbHo0jPH3ZI7vs\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 1258,
		"path": "../client/assets/montagem-moveis-campo-largo-XGpyhBE6.js"
	},
	"/assets/montagem-moveis-capao-raso-curitiba-UJuG0nw7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1543-I8T0P+VylmRaFao3u+RLYjOED5I\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 5443,
		"path": "../client/assets/montagem-moveis-capao-raso-curitiba-UJuG0nw7.js"
	},
	"/assets/montagem-moveis-cachoeira-araucaria-BqkPEgVU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"371-t6ZnGqMUdmXXI6anm/KAJ2sZTOE\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 881,
		"path": "../client/assets/montagem-moveis-cachoeira-araucaria-BqkPEgVU.js"
	},
	"/assets/montagem-moveis-centro-araucaria-CMPVPQjg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"363-uPvEmMFH5Rm2kjM2Zo6z3t/gFxQ\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 867,
		"path": "../client/assets/montagem-moveis-centro-araucaria-CMPVPQjg.js"
	},
	"/assets/montagem-moveis-centro-colombo-JGVmujPP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f98-ReWZFo3HYflupc7bOokpsOSLrmg\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 3992,
		"path": "../client/assets/montagem-moveis-centro-colombo-JGVmujPP.js"
	},
	"/assets/montagem-moveis-centro-campo-largo-DEWe0Tom.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36d-NHxeavv+3doB9PwavVG1bPsRovc\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 877,
		"path": "../client/assets/montagem-moveis-centro-campo-largo-DEWe0Tom.js"
	},
	"/assets/montagem-moveis-centro-pinhais-BNCnJFT9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f98-UEPfqicbhMcjt72HGuAcEyLuLpg\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 3992,
		"path": "../client/assets/montagem-moveis-centro-pinhais-BNCnJFT9.js"
	},
	"/assets/montagem-moveis-centro-curitiba-CTRJ7TVx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f9f-opC8ktOUEF2tuwCivowTql0WKoU\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 3999,
		"path": "../client/assets/montagem-moveis-centro-curitiba-CTRJ7TVx.js"
	},
	"/assets/montagem-moveis-centro-sao-jose-dos-pinhais-DkMrOkxj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ffd-j8mU/szzRrkOm+rBg+XwjVHeiRM\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 4093,
		"path": "../client/assets/montagem-moveis-centro-sao-jose-dos-pinhais-DkMrOkxj.js"
	},
	"/assets/montagem-moveis-cic-curitiba-B7iysgHJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"358-QlMqDYA6D0TeW9rzwVJSmvaloNE\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 856,
		"path": "../client/assets/montagem-moveis-cic-curitiba-B7iysgHJ.js"
	},
	"/assets/montagem-moveis-chapada-araucaria-DYi9IYKZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"362-/zZjyvoW1kO22wS8aPR3hV6i00o\"",
		"mtime": "2026-08-23T05:10:53.988Z",
		"size": 866,
		"path": "../client/assets/montagem-moveis-chapada-araucaria-DYi9IYKZ.js"
	},
	"/assets/montagem-moveis-cidade-jardim-sao-jose-DdR43ggy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"100d-VygEvnjNOPq7Cz+uwIlEbzpcdr0\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 4109,
		"path": "../client/assets/montagem-moveis-cidade-jardim-sao-jose-DdR43ggy.js"
	},
	"/assets/montagem-moveis-colombo-Wm-F6dhp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"631-4/fYNuGryA3OaCJ4/d0tILgJ2kQ\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 1585,
		"path": "../client/assets/montagem-moveis-colombo-Wm-F6dhp.js"
	},
	"/assets/montagem-moveis-colonia-rio-grande-sao-jose-Ci4RzJA_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ad-ev0iMiOedsQmopB4NHLBgupUZ3o\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 941,
		"path": "../client/assets/montagem-moveis-colonia-rio-grande-sao-jose-Ci4RzJA_.js"
	},
	"/assets/montagem-moveis-cruzeiro-sao-jose-oOhrj88f.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38c-9iyWOYLl62ZL7UN1hTAhboGP2TA\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 908,
		"path": "../client/assets/montagem-moveis-cruzeiro-sao-jose-oOhrj88f.js"
	},
	"/assets/montagem-moveis-costeira-araucaria-FwgY2abd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"369-YFREuEezehNWl6RrVfzJy27fSrY\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 873,
		"path": "../client/assets/montagem-moveis-costeira-araucaria-FwgY2abd.js"
	},
	"/assets/montagem-moveis-curitiba-DkS5m0Kh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7d6-IS1S0kBEkb9zw3zVN2qzelkoawE\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 2006,
		"path": "../client/assets/montagem-moveis-curitiba-DkS5m0Kh.js"
	},
	"/assets/montagem-moveis-ferraria-campo-largo-BoqtWCUO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"371-54vZxcIv27dpowcMoPlGjEIyrRs\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 881,
		"path": "../client/assets/montagem-moveis-ferraria-campo-largo-BoqtWCUO.js"
	},
	"/assets/montagem-moveis-estancia-pinhais-am83GnQ6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36c-8iuDnL+MEmV9vE+w2c+6PNxNXb8\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 876,
		"path": "../client/assets/montagem-moveis-estancia-pinhais-am83GnQ6.js"
	},
	"/assets/montagem-moveis-emiliano-perneta-pinhais-BA3keJTl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"388-+bMNE3It3sgNCL+TTGa9WL2UO3M\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 904,
		"path": "../client/assets/montagem-moveis-emiliano-perneta-pinhais-BA3keJTl.js"
	},
	"/assets/montagem-moveis-cristo-rei-curitiba-3911J7Rf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36d-kqEGUBRGaS7wQtKAO0pQ8nSh3gc\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 877,
		"path": "../client/assets/montagem-moveis-cristo-rei-curitiba-3911J7Rf.js"
	},
	"/assets/montagem-moveis-guaraituba-colombo-Da0SKLtQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"364-Moz0/KxBwkEZtcPOOHsgHuBoYQc\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 868,
		"path": "../client/assets/montagem-moveis-guaraituba-colombo-Da0SKLtQ.js"
	},
	"/assets/montagem-moveis-guatupe-sao-jose-C4AYtaZs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fe9-ky0lh5A8usbvJhLTweQ2Gq6/QY0\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 4073,
		"path": "../client/assets/montagem-moveis-guatupe-sao-jose-C4AYtaZs.js"
	},
	"/assets/montagem-moveis-iguacu-araucaria-EDO4rn_N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"361-FbuWxTW4umJXhlANybA2VjfGX7g\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 865,
		"path": "../client/assets/montagem-moveis-iguacu-araucaria-EDO4rn_N.js"
	},
	"/assets/montagem-moveis-ipe-sao-jose-_iB01M4_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"380-HhvIp3KIBt7AS+KrSVZVfbSgytI\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 896,
		"path": "../client/assets/montagem-moveis-ipe-sao-jose-_iB01M4_.js"
	},
	"/assets/montagem-moveis-jardim-botanico-curitiba-BVzyh9A9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"385-z9pgKCixHPylcBhjIeC2fxYY7Cs\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 901,
		"path": "../client/assets/montagem-moveis-jardim-botanico-curitiba-BVzyh9A9.js"
	},
	"/assets/montagem-moveis-jardim-bom-pastor-campo-largo-CuT0QurY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"391-ub8XNy4K/l/klWAzJjZikx3QMkw\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 913,
		"path": "../client/assets/montagem-moveis-jardim-bom-pastor-campo-largo-CuT0QurY.js"
	},
	"/assets/montagem-moveis-juveve-curitiba-j1_9-cp9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"357-+5LEkuoe2CBKggj58poti6dgkU0\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 855,
		"path": "../client/assets/montagem-moveis-juveve-curitiba-j1_9-cp9.js"
	},
	"/assets/montagem-moveis-maracana-colombo-B1dUmRW-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa6-n3ztcAbdTTcsJrjhllDiAUi9OKo\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 4006,
		"path": "../client/assets/montagem-moveis-maracana-colombo-B1dUmRW-.js"
	},
	"/assets/montagem-moveis-maria-antonieta-pinhais-BVJaKsTP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"382-lZYEty2Yg0p5P8xqC3oVZ8z9KcY\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 898,
		"path": "../client/assets/montagem-moveis-maria-antonieta-pinhais-BVJaKsTP.js"
	},
	"/assets/montagem-moveis-merces-curitiba-C_inOBZI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"358-jMGkoBhEi0GqIPBH8ZYCPvaYTJ8\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 856,
		"path": "../client/assets/montagem-moveis-merces-curitiba-C_inOBZI.js"
	},
	"/assets/montagem-moveis-novo-mundo-curitiba-DV8r_JgV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1537-xVcmwDmSy/qEfDKZnoAXsASU9dA\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 5431,
		"path": "../client/assets/montagem-moveis-novo-mundo-curitiba-DV8r_JgV.js"
	},
	"/assets/montagem-moveis-osasco-colombo-C-j2fB0k.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"34b-sXiz5KnHVtss14d/oOLCXvIH1J8\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 843,
		"path": "../client/assets/montagem-moveis-osasco-colombo-C-j2fB0k.js"
	},
	"/assets/montagem-moveis-palmital-colombo-CiuLg-qQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"359-LZa4AQtSIE/kIq1MxGeBdxi84fI\"",
		"mtime": "2026-08-23T05:10:53.989Z",
		"size": 857,
		"path": "../client/assets/montagem-moveis-palmital-colombo-CiuLg-qQ.js"
	},
	"/assets/montagem-moveis-pedro-moro-sao-jose-DAWIVVXC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"398-1wvLrr15FYr/ikLwQVmVDGVTLlo\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 920,
		"path": "../client/assets/montagem-moveis-pedro-moro-sao-jose-DAWIVVXC.js"
	},
	"/assets/montagem-moveis-pinheirinho-curitiba-CeD3esM1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1550-WZaNh5Y3yOvOWfJmajHbb987sAc\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 5456,
		"path": "../client/assets/montagem-moveis-pinheirinho-curitiba-CeD3esM1.js"
	},
	"/assets/montagem-moveis-pinhais-CdDQgHfi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"639-+g2C8lLUiCFTV1P/RfQD3d3+WPI\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 1593,
		"path": "../client/assets/montagem-moveis-pinhais-CdDQgHfi.js"
	},
	"/assets/montagem-moveis-portao-curitiba-97PATBIu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f9e-dxE7UQemOhyE/4pp6dKDOgf9tGQ\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 3998,
		"path": "../client/assets/montagem-moveis-portao-curitiba-97PATBIu.js"
	},
	"/assets/montagem-moveis-roca-grande-colombo-BQGNO6pw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36f-PsbMSIr3SjVE1u7ddvz7C7t2+8w\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 879,
		"path": "../client/assets/montagem-moveis-roca-grande-colombo-BQGNO6pw.js"
	},
	"/assets/montagem-moveis-rondinha-campo-largo-C94JaCVy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"371-VpCFiiHlImr+ZB8NzIISq0irank\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 881,
		"path": "../client/assets/montagem-moveis-rondinha-campo-largo-C94JaCVy.js"
	},
	"/assets/montagem-moveis-santa-felicidade-curitiba-Bug8x8-w.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fd7-MvSeU9mSvToD1Os4yATa1jkh8ug\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 4055,
		"path": "../client/assets/montagem-moveis-santa-felicidade-curitiba-Bug8x8-w.js"
	},
	"/assets/montagem-moveis-sao-jose-dos-pinhais-CFX5NKTA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"702-9aVgusVpNn9VHuKtsj+QIIaseC0\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 1794,
		"path": "../client/assets/montagem-moveis-sao-jose-dos-pinhais-CFX5NKTA.js"
	},
	"/assets/montagem-moveis-sao-silvestre-campo-largo-el6-BQnp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"397-wOSAgC20+Wsihx5AyJkCUAfpP8g\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 919,
		"path": "../client/assets/montagem-moveis-sao-silvestre-campo-largo-el6-BQnp.js"
	},
	"/assets/montagem-moveis-sitio-cercado-curitiba-CMQ0R2Id.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"379-vWqxqJ2eY+qNKcsV+F4bH87WogE\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 889,
		"path": "../client/assets/montagem-moveis-sitio-cercado-curitiba-CMQ0R2Id.js"
	},
	"/assets/montagem-moveis-tatuquara-curitiba-D0m3SzYc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35d-qFWXNkxk9Qzg4SjMRpvU4VNucN4\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 861,
		"path": "../client/assets/montagem-moveis-tatuquara-curitiba-D0m3SzYc.js"
	},
	"/assets/montagem-moveis-thomaz-coelho-araucaria-nKlZUmjA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"389-GC89Urg8HrErUT0UCsNsZK1XwZs\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 905,
		"path": "../client/assets/montagem-moveis-thomaz-coelho-araucaria-nKlZUmjA.js"
	},
	"/assets/montagem-moveis-uberaba-curitiba-w0N_NLEN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"358-giCXZ2Cnpf0mJ1qggtoLgM9q/lo\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 856,
		"path": "../client/assets/montagem-moveis-uberaba-curitiba-w0N_NLEN.js"
	},
	"/assets/montagem-moveis-vila-taruma-pinhais-ClxLCz3a.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36f-CpPPn4AZx6gzOXH4ZXLw+kE8t0Q\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 879,
		"path": "../client/assets/montagem-moveis-vila-taruma-pinhais-ClxLCz3a.js"
	},
	"/assets/montagem-moveis-vargem-grande-pinhais-CWewFgYX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fc3-0iS+m0sTnrFYKykWSDrOvlhsgLg\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 4035,
		"path": "../client/assets/montagem-moveis-vargem-grande-pinhais-CWewFgYX.js"
	},
	"/assets/montagem-moveis-weissopolis-pinhais-DSywgNXw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fbb-9VJi4YZNv6v1GIumcuwhXdgZP+0\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 4027,
		"path": "../client/assets/montagem-moveis-weissopolis-pinhais-DSywgNXw.js"
	},
	"/assets/notebook-nao-liga-BlsSGpQj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39f3-wHHNMXvn7L1blTqsCsPtuAxLL4Y\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 14835,
		"path": "../client/assets/notebook-nao-liga-BlsSGpQj.js"
	},
	"/assets/montagem-moveis-xaxim-curitiba-DRxdp0z9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1505-BOhgpDuc/S3LZ1xx1ubvVP1c5Ww\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 5381,
		"path": "../client/assets/montagem-moveis-xaxim-curitiba-DRxdp0z9.js"
	},
	"/assets/o-que-e-facilities-BMb0NA9Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-w/fCNnkbgIB5rFSPBf/eqb2HUUg\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 76,
		"path": "../client/assets/o-que-e-facilities-BMb0NA9Q.js"
	},
	"/assets/orcamento-quiz-BlCvjSV_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4bb0-ulJKGiXy5tex9EdDRNZ6lD3ZOSM\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 19376,
		"path": "../client/assets/orcamento-quiz-BlCvjSV_.js"
	},
	"/assets/ordem-de-servico-DG1WGXjB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"695-51oT+IeDf0kMXBFSiBufIl9oS3Q\"",
		"mtime": "2026-08-23T05:10:53.990Z",
		"size": 1685,
		"path": "../client/assets/ordem-de-servico-DG1WGXjB.js"
	},
	"/assets/ordens-servico-ftaaTHzF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3075-F7LsjcSobunAWStwFgJJakdGyms\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 12405,
		"path": "../client/assets/ordens-servico-ftaaTHzF.js"
	},
	"/assets/organizacao-de-ti-para-pequenos-escritorios-gLCfO1TL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23f1-TlMOUJULNyk+iGF1POe2gPoVdIM\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 9201,
		"path": "../client/assets/organizacao-de-ti-para-pequenos-escritorios-gLCfO1TL.js"
	},
	"/assets/os-audit-DvH6mrOX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1bc9-f5DM5rhAcIy9sGd+pbC6JQrsI78\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 7113,
		"path": "../client/assets/os-audit-DvH6mrOX.js"
	},
	"/assets/osStatusPdf-D_soI7kF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d34-B8M5d9W/5YG9aVOZCOmfIYYIhN0\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 3380,
		"path": "../client/assets/osStatusPdf-D_soI7kF.js"
	},
	"/assets/outra-cidade-DPZBJ9O9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1913-OWxMVAoplpvjYkm150sfJAk5IdA\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 6419,
		"path": "../client/assets/outra-cidade-DPZBJ9O9.js"
	},
	"/assets/package-check-Cj8HSXqC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1aa-0TIG/RFAS1UK6kwtxR/3IVOAxlc\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 426,
		"path": "../client/assets/package-check-Cj8HSXqC.js"
	},
	"/assets/paintbrush-I8zS01Gu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21b-YMq1wrTV+YcNvM7CS1jCBi1oAv4\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 539,
		"path": "../client/assets/paintbrush-I8zS01Gu.js"
	},
	"/assets/parceiros-BG37CbCS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23b3-PoMPXZxl+Tf+2u71CTWIYXbZV9Y\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 9139,
		"path": "../client/assets/parceiros-BG37CbCS.js"
	},
	"/assets/pasta-termica-CMjjkQrJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38e1-HiilYsst5LA0EFIg33dl04pzDd8\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 14561,
		"path": "../client/assets/pasta-termica-CMjjkQrJ.js"
	},
	"/assets/pencil-Juccfjn5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"114-MVHK4ccm8ZovPSFGqrFK5/Fx7pk\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 276,
		"path": "../client/assets/pencil-Juccfjn5.js"
	},
	"/assets/pintor-araucaria-CGfu8mxI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39c-Fbcgafo3fr36gR8vLpvGD0ToK64\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 924,
		"path": "../client/assets/pintor-araucaria-CGfu8mxI.js"
	},
	"/assets/pintor-campo-largo-rChtEWBz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a9-kYfDwz1qmg1jfPsC1OsgfP00DJ0\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 937,
		"path": "../client/assets/pintor-campo-largo-rChtEWBz.js"
	},
	"/assets/pintor-colombo-BD65Jt-B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38a-pADhQifDm4fgTR6kKdfWBNYRcAI\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 906,
		"path": "../client/assets/pintor-colombo-BD65Jt-B.js"
	},
	"/assets/pintor-curitiba-Bk8mPKiQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"391-SigPoJbh54NBKGPcyzHoao3p1e0\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 913,
		"path": "../client/assets/pintor-curitiba-Bk8mPKiQ.js"
	},
	"/assets/pintor-pinhais-DZW9oHca.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38a-wyB114TAEpS/TcJ2mHX56UeDpYo\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 906,
		"path": "../client/assets/pintor-pinhais-DZW9oHca.js"
	},
	"/assets/pillarServices-BoMR5gef.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e057-8qa6xqzX4HIGzxvK/Zj+V5SKP04\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 57431,
		"path": "../client/assets/pillarServices-BoMR5gef.js"
	},
	"/assets/pinhais-CEgVqqod.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-GhWsI2Lx1cMtnDEqn/32rJpwhZQ\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 68,
		"path": "../client/assets/pinhais-CEgVqqod.js"
	},
	"/assets/pintor-sao-jose-dos-pinhais-D4av5UYh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c0-Rax1rNo8+vg24ebT835P/9rhskI\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 960,
		"path": "../client/assets/pintor-sao-jose-dos-pinhais-D4av5UYh.js"
	},
	"/assets/pintura-BLds91UF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-cCGgf5B11kZGFFbXDeW5j6IAqek\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 68,
		"path": "../client/assets/pintura-BLds91UF.js"
	},
	"/assets/pintura-DP-cAYZq.jpg": {
		"type": "image/jpeg",
		"etag": "\"4246-E9idBJ9t9TuH/LypNkBdrdu8se0\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 16966,
		"path": "../client/assets/pintura-DP-cAYZq.jpg"
	},
	"/assets/piraquara-Ul6Ilfds.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40f-a1GUWCN7SMUAGeWPLzwiDQL499E\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 1039,
		"path": "../client/assets/piraquara-Ul6Ilfds.js"
	},
	"/assets/plus-DPfq4jFJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-bl6Dz3FwdHzxIDqjkUMa4um4SBc\"",
		"mtime": "2026-08-23T05:10:53.991Z",
		"size": 153,
		"path": "../client/assets/plus-DPfq4jFJ.js"
	},
	"/assets/politica-de-cookies-e-anuncios-XpvnfwgO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1909-iwZBXrgLokkTjeN8VEzvX5vAriA\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 6409,
		"path": "../client/assets/politica-de-cookies-e-anuncios-XpvnfwgO.js"
	},
	"/assets/politica-de-privacidade-Db3fLpm-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f8a-JvjLxMFW79SrMHWsF8TbaxmKG5k\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 8074,
		"path": "../client/assets/politica-de-privacidade-Db3fLpm-.js"
	},
	"/assets/politica-pecas-do-cliente-u6tXUN_W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2621-QGRMgfvTCEUeQktKkW1REW/cLgk\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 9761,
		"path": "../client/assets/politica-pecas-do-cliente-u6tXUN_W.js"
	},
	"/assets/portao-curitiba-CsNCUzF7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b9-SBsxaBBQW0gcdBMHgDDu1hlogOA\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 697,
		"path": "../client/assets/portao-curitiba-CsNCUzF7.js"
	},
	"/assets/power-BQ3R64bT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ad-iGRofPU23UPBCC/agKAoRaYHTlE\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 173,
		"path": "../client/assets/power-BQ3R64bT.js"
	},
	"/assets/precos-DWPc6ERa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43-Wrd3B7eDGZ1yP68cELVMq6tqDfc\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 67,
		"path": "../client/assets/precos-DWPc6ERa.js"
	},
	"/assets/precos-ZRvU0dMF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13c8-+fQGlgSnsHuhyjXbT4TdFg3qg78\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 5064,
		"path": "../client/assets/precos-ZRvU0dMF.js"
	},
	"/assets/precos-e-politicas-D57rWXlS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"290b-A5FEvMc1RpvNE1oF1YR1/5vm+9E\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 10507,
		"path": "../client/assets/precos-e-politicas-D57rWXlS.js"
	},
	"/assets/preload-helper-Czpn1I53.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ac-sE+5KsaRXTMfwOfrOATQajMSGV4\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 1196,
		"path": "../client/assets/preload-helper-Czpn1I53.js"
	},
	"/assets/printer-CHnJLfDk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13f-8EICi6Dlf14Se3Mbj6gt3mx4viE\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 319,
		"path": "../client/assets/printer-CHnJLfDk.js"
	},
	"/assets/progress-B2rpehNh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"91b-Gkc2j9jRtUnWis3SV5Q2yYdF3yg\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 2331,
		"path": "../client/assets/progress-B2rpehNh.js"
	},
	"/assets/publicidade-BwHdft9d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"438b-ovusXjxJcdtt0Oz+fzFoVmo6F94\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 17291,
		"path": "../client/assets/publicidade-BwHdft9d.js"
	},
	"/assets/purify.es-BVMDmQta.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"68ba-eN4IIuogHYJkQf/Tocsd/Egdkvc\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 26810,
		"path": "../client/assets/purify.es-BVMDmQta.js"
	},
	"/assets/qr-code-D6dbmgta.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"28a-AKIPDpv4KmljVFwvJaS/+qHXZhY\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 650,
		"path": "../client/assets/qr-code-D6dbmgta.js"
	},
	"/assets/quiz-photos-iApE4NcY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f95-xJahJfjq3OcOwKU3Mg304jiqUrw\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 8085,
		"path": "../client/assets/quiz-photos-iApE4NcY.js"
	},
	"/assets/quizUpload-BfMKh5ei.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c2-BstOhueUJsKblVYRV6zwldiIcLs\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 1218,
		"path": "../client/assets/quizUpload-BfMKh5ei.js"
	},
	"/assets/quote-DJTYmwnE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"185-YIcKDDcpZD5JIo3axiRXMonfVJA\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 389,
		"path": "../client/assets/quote-DJTYmwnE.js"
	},
	"/assets/quiz-vs-modal-BTu3R0gz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"199e-H04ITbWxOH9Vhd0XF0VJ+v2AcKw\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 6558,
		"path": "../client/assets/quiz-vs-modal-BTu3R0gz.js"
	},
	"/assets/radio-group-DDlCD7pW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1911-X5TCfGCKfk5tedcq7P1Lc7wu7H0\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 6417,
		"path": "../client/assets/radio-group-DDlCD7pW.js"
	},
	"/assets/react-dom-DzXIxXX_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e06-FEx/L2SrLmibNv61H6cxo7Y71lM\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 3590,
		"path": "../client/assets/react-dom-DzXIxXX_.js"
	},
	"/assets/recuperacao-dados-CGsnBF-3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"236e-6FA9VgkiMyc5S8Z0yHpW710i6fI\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 9070,
		"path": "../client/assets/recuperacao-dados-CGsnBF-3.js"
	},
	"/assets/refresh-ccw-BPqgbrCo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"141-zerxQl91ir24AjYWbdudm08CoaE\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 321,
		"path": "../client/assets/refresh-ccw-BPqgbrCo.js"
	},
	"/assets/refresh-cw-C4jN5YDt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"141-9M276jeZCzwnGZ5B9cG7a+UTBlA\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 321,
		"path": "../client/assets/refresh-cw-C4jN5YDt.js"
	},
	"/assets/rede-wifi-D903Pwjx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43c8-szDpfhgr0p4hbdyDTDhaWqPx08Q\"",
		"mtime": "2026-08-23T05:10:53.992Z",
		"size": 17352,
		"path": "../client/assets/rede-wifi-D903Pwjx.js"
	},
	"/assets/reparo-iphone-araucaria-CBcjkAA_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d0-zApBiXz+rR4pkVVuOSSSq1pqdr0\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 208,
		"path": "../client/assets/reparo-iphone-araucaria-CBcjkAA_.js"
	},
	"/assets/reparo-iphone-campo-largo-BVD3TCCU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d3-AAiTfkvxgXjkQqsnCgw22V5Lpuw\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 211,
		"path": "../client/assets/reparo-iphone-campo-largo-BVD3TCCU.js"
	},
	"/assets/refrigerator-CJX67Xj_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"103-IkEcRVRkx41cX+ZTxj/6lJd3IBA\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 259,
		"path": "../client/assets/refrigerator-CJX67Xj_.js"
	},
	"/assets/reparo-iphone-sao-jose-dos-pinhais-gRONVNrk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e7-60GeiGCTM73GZfPCJEL7P4Xttl0\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 231,
		"path": "../client/assets/reparo-iphone-sao-jose-dos-pinhais-gRONVNrk.js"
	},
	"/assets/reparo-iphone-colombo-CxmWMWD0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cb-9X0c4SAeEp3z398ywnYWtb2tBDk\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 203,
		"path": "../client/assets/reparo-iphone-colombo-CxmWMWD0.js"
	},
	"/assets/reparo-iphone-curitiba-HWBMkIG5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cd-MXMt7JUaHZw+qOs84Wj7P38rRgg\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 205,
		"path": "../client/assets/reparo-iphone-curitiba-HWBMkIG5.js"
	},
	"/assets/reparo-iphone-pinhais-ByPS6B1x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cb-uKMAlg3mVAzC8ON1y/UhzxXcfnw\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 203,
		"path": "../client/assets/reparo-iphone-pinhais-ByPS6B1x.js"
	},
	"/assets/reparo-macbook-araucaria-0sjhChCS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d1-RCcanFS9um1a0wbyzVpwY7yEQ74\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 209,
		"path": "../client/assets/reparo-macbook-araucaria-0sjhChCS.js"
	},
	"/assets/reparo-macbook-campo-largo-B8H4291o.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d4-Sx3A6TXAm04Hdp3hhvJJLyS3idU\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 212,
		"path": "../client/assets/reparo-macbook-campo-largo-B8H4291o.js"
	},
	"/assets/reparo-macbook-colombo-Ccd1Up3U.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc-G0ekAvxharCEcUcEgcO9XzXu4Uc\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 204,
		"path": "../client/assets/reparo-macbook-colombo-Ccd1Up3U.js"
	},
	"/assets/reparo-macbook-curitiba-DqTZ2t97.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"52-EBEqTgYaXgc4t4wP0/EdDhVlOIE\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 82,
		"path": "../client/assets/reparo-macbook-curitiba-DqTZ2t97.js"
	},
	"/assets/reparo-macbook-pinhais-DxKs9Acz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc-BHgd+xQifoKT5/WnEm/iYXmmiKA\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 204,
		"path": "../client/assets/reparo-macbook-pinhais-DxKs9Acz.js"
	},
	"/assets/reparo-macbook-sao-jose-dos-pinhais-wGEzVNcv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e8-d+hzfktA5a08i8Y6vcxYowuJxTY\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 232,
		"path": "../client/assets/reparo-macbook-sao-jose-dos-pinhais-wGEzVNcv.js"
	},
	"/assets/reparo-placa-de-video-araucaria-BxxZQRce.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d8-um/SQ25pac/gkuM/EIGiyhXJZ8Y\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 216,
		"path": "../client/assets/reparo-placa-de-video-araucaria-BxxZQRce.js"
	},
	"/assets/reparo-placa-de-video-DC2KLWdZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"417c-hX5WygE13YjzPmtL824TC7XSdgc\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 16764,
		"path": "../client/assets/reparo-placa-de-video-DC2KLWdZ.js"
	},
	"/assets/reparo-placa-de-video-colombo-CJ50XCNJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d3-GSDfVKs93sAL1elJTIQR7eivDEU\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 211,
		"path": "../client/assets/reparo-placa-de-video-colombo-CJ50XCNJ.js"
	},
	"/assets/reparo-placa-de-video-curitiba-BYG1ju6S.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d5-i4VgljnhvVFUUr/9FbC26DNO20Q\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 213,
		"path": "../client/assets/reparo-placa-de-video-curitiba-BYG1ju6S.js"
	},
	"/assets/reparo-placa-de-video-pinhais-BH6ut2ml.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d3-9CQJRgH1TyXTNauah91ycKsxM9A\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 211,
		"path": "../client/assets/reparo-placa-de-video-pinhais-BH6ut2ml.js"
	},
	"/assets/reparo-placa-de-video-sao-jose-dos-pinhais-L3_w-z1l.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef-yWe4BYDoZryI9SG4H54xTTiJ6kA\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 239,
		"path": "../client/assets/reparo-placa-de-video-sao-jose-dos-pinhais-L3_w-z1l.js"
	},
	"/assets/repeat-CMRW1ydG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"110-tyUWxicbpGTsOWHLLS66mk8/moI\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 272,
		"path": "../client/assets/repeat-CMRW1ydG.js"
	},
	"/assets/rolldown-runtime-hePW80VL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cc-fA8td6k29UVF6JoPfhOPkceTK1M\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 716,
		"path": "../client/assets/rolldown-runtime-hePW80VL.js"
	},
	"/assets/router-compat-DMBB7_QF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"65d9-qQitrpIVCVmHcotdPCetpcUeALw\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 26073,
		"path": "../client/assets/router-compat-DMBB7_QF.js"
	},
	"/assets/routes-9r0Vj-I7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42-xThBGdgEW8TfPu8gANyLxOWD3Pc\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 66,
		"path": "../client/assets/routes-9r0Vj-I7.js"
	},
	"/assets/rotate-ccw-BqvT4O4b.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c8-NNsS+hNacqcSx8yjaaCrTCAwe20\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 200,
		"path": "../client/assets/rotate-ccw-BqvT4O4b.js"
	},
	"/assets/routesManifest-BGk9X6i1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c97a-wJgDenQJiN9d+91PtS5d+YGqpBk\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 51578,
		"path": "../client/assets/routesManifest-BGk9X6i1.js"
	},
	"/assets/runtime-errors-CgAYtFv4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13a8-H4rsUwrrpw9aBSRKVtp4pIX70ww\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 5032,
		"path": "../client/assets/runtime-errors-CgAYtFv4.js"
	},
	"/assets/santa-felicidade-curitiba-KNAzzaC7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cb-hFMQJLMtgNmFVMjX/UN4JmhlDug\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 715,
		"path": "../client/assets/santa-felicidade-curitiba-KNAzzaC7.js"
	},
	"/assets/sao-jose-dos-pinhais-6-Fp8snC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e-3f+SjOJ5/hju8BUuA1VimVLt1S8\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 78,
		"path": "../client/assets/sao-jose-dos-pinhais-6-Fp8snC.js"
	},
	"/assets/save-zysGQ9Y7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"147-1AJBUC6Y0p73uoTiZjNkjtwFZkw\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 327,
		"path": "../client/assets/save-zysGQ9Y7.js"
	},
	"/assets/scale-B44a26RK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14c-0+A0660Lhdt/kZU7les/+eoqDFw\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 332,
		"path": "../client/assets/scale-B44a26RK.js"
	},
	"/assets/seguranca-dos-dados-64G7ixs6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"610d-UNePIJVgRWBP1znYyCo7WCyzt+g\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 24845,
		"path": "../client/assets/seguranca-dos-dados-64G7ixs6.js"
	},
	"/assets/select-e3M8uBIa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"572d-PIdY4MZRukEYuG0DMUGdM322Ka4\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 22317,
		"path": "../client/assets/select-e3M8uBIa.js"
	},
	"/assets/send-CAuELm9R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"122-MwmHBVh2aSrD49MT+818KulF/XU\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 290,
		"path": "../client/assets/send-CAuELm9R.js"
	},
	"/assets/seo-CebObNk4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a8ad-0zhxj4yHivqNg0E8Ms2XEhfhtz0\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 43181,
		"path": "../client/assets/seo-CebObNk4.js"
	},
	"/assets/seo-status-2Er9g0O6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5c06-Tgz5DwgbClghePMKVfGXO/tGKOM\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 23558,
		"path": "../client/assets/seo-status-2Er9g0O6.js"
	},
	"/assets/serviceCityFaqs-B5YysO5h.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"908-dpzjqM8ywAgjSwLVJSy6gKeoXmM\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 2312,
		"path": "../client/assets/serviceCityFaqs-B5YysO5h.js"
	},
	"/assets/reparo-placa-de-video-campo-largo-CQpKF6b-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"db-QKndtIWmmvurE/4cJdWQmSo6YkI\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 219,
		"path": "../client/assets/reparo-placa-de-video-campo-largo-CQpKF6b-.js"
	},
	"/assets/reviewLink-CR8zJ5ib.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c58-PEwyU9fOLHP/lPOo7vpsOUob2vM\"",
		"mtime": "2026-08-23T05:10:53.993Z",
		"size": 3160,
		"path": "../client/assets/reviewLink-CR8zJ5ib.js"
	},
	"/assets/servicePriceCatalog-DV8lLuc2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"376c-vn7AodvrsClbzpMTTDBG3HGUCI4\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 14188,
		"path": "../client/assets/servicePriceCatalog-DV8lLuc2.js"
	},
	"/assets/serviceStartingCopy-BSresvod.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"817-97fJjvG8UnZZRS+qgkKGGZmaCU4\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 2071,
		"path": "../client/assets/serviceStartingCopy-BSresvod.js"
	},
	"/assets/servicoEnrichment-P02zGoZu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"392e-u10Wp7hQZK7KzgJRmlPm4POnE1s\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 14638,
		"path": "../client/assets/servicoEnrichment-P02zGoZu.js"
	},
	"/assets/servicos-Dm5oW4o-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45-eDs7ZyLRmai+4A4qt9Xbvk4OyDg\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 69,
		"path": "../client/assets/servicos-Dm5oW4o-.js"
	},
	"/assets/settings-CUQX4ibg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e7-c6Hi7TlxKI3l2XgU4g6uUhbtd9o\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 487,
		"path": "../client/assets/settings-CUQX4ibg.js"
	},
	"/assets/share-2-DfdxMcyJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"165-tdNL8G1PlwzYG0Apbs8NZTLQu/U\"",
		"mtime": "2026-08-23T05:10:53.994Z",
		"size": 357,
		"path": "../client/assets/share-2-DfdxMcyJ.js"
	},
	"/assets/shield-alert-CRSnUvDJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"161-VBij+39LF8BYdjD6/tKTh05Cjx0\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 353,
		"path": "../client/assets/shield-alert-CRSnUvDJ.js"
	},
	"/assets/sitemap-status-BL3QqEBf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"54-4390ItAQkpYoP4WMjiCTx3rzdOk\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 84,
		"path": "../client/assets/sitemap-status-BL3QqEBf.js"
	},
	"/assets/smartphone-RFDGTkKw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c5-l9TLrhskBCvv9ZRzfGaP208/9jk\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 197,
		"path": "../client/assets/smartphone-RFDGTkKw.js"
	},
	"/assets/sitemap-status-DQWA4tvl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"54-4390ItAQkpYoP4WMjiCTx3rzdOk\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 84,
		"path": "../client/assets/sitemap-status-DQWA4tvl.js"
	},
	"/assets/sobre-CQ7dIdlz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ce0-4uno29bIHQwB4dewBVlwBOLzkQ0\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 7392,
		"path": "../client/assets/sobre-CQ7dIdlz.js"
	},
	"/assets/sobre-assistencia-tecnica-oe89HdPp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fed-b2AHBiazLewvmDMzYAfUWtQUN6A\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 4077,
		"path": "../client/assets/sobre-assistencia-tecnica-oe89HdPp.js"
	},
	"/assets/sobre-cftv-DUErsK2r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e98-HiD+bMFC6y2N3DJAI3kToQ8dIbU\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 3736,
		"path": "../client/assets/sobre-cftv-DUErsK2r.js"
	},
	"/assets/sobre-hidraulica-sT2Mh42b.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e67-32fKlFvefkLIUOdTQ0SIVwd9pgM\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 3687,
		"path": "../client/assets/sobre-hidraulica-sT2Mh42b.js"
	},
	"/assets/sobre-eletrica-Be7eycty.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f58-HGZpIRJ5IDm7bK52OA47k2vfuvI\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 3928,
		"path": "../client/assets/sobre-eletrica-Be7eycty.js"
	},
	"/assets/sobre-informatica-isLAj_cX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa7-BPrNA89Wd/ZPyZkFsHqYwGGGv/Q\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 4007,
		"path": "../client/assets/sobre-informatica-isLAj_cX.js"
	},
	"/assets/sobre-marido-de-aluguel-QlyYxP3V.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"db0-IvbiGeZSvtHWIZ58KYpTpUymrDw\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 3504,
		"path": "../client/assets/sobre-marido-de-aluguel-QlyYxP3V.js"
	},
	"/assets/sobre-pintura-BDBT9quZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"db0-Najp0NBzNbOJVZdthlonrhl0Uvg\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 3504,
		"path": "../client/assets/sobre-pintura-BDBT9quZ.js"
	},
	"/assets/social-debug-CVTvWOrW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"169c-JcnJ66s6/4IKcPFUZu/1UKgFprw\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 5788,
		"path": "../client/assets/social-debug-CVTvWOrW.js"
	},
	"/assets/solicitacoes-C9PsKNZE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2f10-oUYRkn9Dyi19ZNdHRCS6+OzVU4o\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 12048,
		"path": "../client/assets/solicitacoes-C9PsKNZE.js"
	},
	"/assets/star-eZN0kLzH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d8-aHZVZ94JrB4JlE/WEst3hrUl/fI\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 472,
		"path": "../client/assets/star-eZN0kLzH.js"
	},
	"/assets/status-anuncios-DPQeBNbK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15f0-swjfcAkY0voCgl5ILv2P/Cp32WY\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 5616,
		"path": "../client/assets/status-anuncios-DPQeBNbK.js"
	},
	"/assets/status-os-DSSdCRFF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4073-OTl5wSOeim2sYwOE5wjevO3w+rY\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 16499,
		"path": "../client/assets/status-os-DSSdCRFF.js"
	},
	"/assets/storage-audit-fb3u6oVR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa0-h9zsjcj9Y/VdrrrmCGVb/4bJ7hA\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 4e3,
		"path": "../client/assets/storage-audit-fb3u6oVR.js"
	},
	"/assets/switch-bV2TnCWo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1120-oHA9rofJ+Rd5kaR+fcatWkl9Cx4\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 4384,
		"path": "../client/assets/switch-bV2TnCWo.js"
	},
	"/assets/suporte-tecnico-Bd1zQ02_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4129-tc18a0mLjvj/tN7SnACgQWFzfN4\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 16681,
		"path": "../client/assets/suporte-tecnico-Bd1zQ02_.js"
	},
	"/assets/tabela-de-precos-CKkpnX5n.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"49-i2QDVIWfRJCU5lKIWVn5cSxrV2M\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 73,
		"path": "../client/assets/tabela-de-precos-CKkpnX5n.js"
	},
	"/assets/table-Db4NgilB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"64c-QEfvkNIFnaZlqkEkWeNn1p6RiHE\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 1612,
		"path": "../client/assets/table-Db4NgilB.js"
	},
	"/assets/styles-D09GhM06.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"28d41-cRzz5R+1dh82RTCvP+5sPj70r5w\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 167233,
		"path": "../client/assets/styles-D09GhM06.css"
	},
	"/assets/tabs-DljzuSzw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e66-w7ocqt1JHR1+MUAXjk4CZFWB2Jc\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 3686,
		"path": "../client/assets/tabs-DljzuSzw.js"
	},
	"/assets/tecnicosCategories-BJi9LVV9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42de-jk2CJ9jXHl7ziehLc4041yuo5Bo\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 17118,
		"path": "../client/assets/tecnicosCategories-BJi9LVV9.js"
	},
	"/assets/tecnicos-BF2RwMr3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1100-nl57x0kFT9Hj4Twm2ETBX2qLUpw\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 4352,
		"path": "../client/assets/tecnicos-BF2RwMr3.js"
	},
	"/assets/termos-de-uso-DUyg2UJQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1df4-tG5pXToFRmONp6MA/P8qi49NW6U\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 7668,
		"path": "../client/assets/termos-de-uso-DUyg2UJQ.js"
	},
	"/assets/termos-orcamento-pre-aprovado-_m6yY5VT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58a8-ApQp3l6tTmjYNzM6NBoqgHGSnnw\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 22696,
		"path": "../client/assets/termos-orcamento-pre-aprovado-_m6yY5VT.js"
	},
	"/assets/textarea-DzZIYIfK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"250-M68oCyJ+ojcRm4EZFbQRWpBWc7c\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 592,
		"path": "../client/assets/textarea-DzZIYIfK.js"
	},
	"/assets/termos-eletronicos-e-informatica-BqUl-6dL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2561-ILpAK7FsyUowBZ+EaHv0/mWnAtQ\"",
		"mtime": "2026-08-23T05:10:53.995Z",
		"size": 9569,
		"path": "../client/assets/termos-eletronicos-e-informatica-BqUl-6dL.js"
	},
	"/assets/track-DP65AjYY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d03-FRNX35YEoZUXe1g4rWgZxCm11cY\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 7427,
		"path": "../client/assets/track-DP65AjYY.js"
	},
	"/assets/trackB2B-CI4HcV_K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb-NOg7T2czEFPWJSPnTNj7k1T5jlU\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 699,
		"path": "../client/assets/trackB2B-CI4HcV_K.js"
	},
	"/assets/trash-2-C4Yh15xY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"148-UrEBe7UUgWlScN/6ayA5NKtd2S0\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 328,
		"path": "../client/assets/trash-2-C4Yh15xY.js"
	},
	"/assets/triagem-D5tQFKIh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29ea-xrNPnoMusEhEH4ft6IB+mZTKsKU\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 10730,
		"path": "../client/assets/triagem-D5tQFKIh.js"
	},
	"/assets/triagemMessage-B8v9GEgU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"97e-kGBpc9A2K1t99f4fdC1FRIgQ2wU\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 2430,
		"path": "../client/assets/triagemMessage-B8v9GEgU.js"
	},
	"/assets/triagem-preview-DRWTVkT3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"632a-MKIRojpshBxiuSYN8w/xO3HkD1Y\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 25386,
		"path": "../client/assets/triagem-preview-DRWTVkT3.js"
	},
	"/assets/triangle-alert-DUuOWzrj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"109-3rbOYeCLYx0VQrLb8yndKROcWlA\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 265,
		"path": "../client/assets/triangle-alert-DUuOWzrj.js"
	},
	"/assets/troca-display-tv-curitiba-B3fTgfvh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"55-ay+BUQhh8qOuwmsnSuDxefkkOvc\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 85,
		"path": "../client/assets/troca-display-tv-curitiba-B3fTgfvh.js"
	},
	"/assets/troca-hd-ssd-videogame-CZaahm7x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-Y/4Ri2tgpq04PVFu5pOe5fTtwks\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 83,
		"path": "../client/assets/troca-hd-ssd-videogame-CZaahm7x.js"
	},
	"/assets/troca-tela-tv-colombo-BNXifYPj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-WzRdDbEDpEtnuGDZze5KaOs0GMU\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 83,
		"path": "../client/assets/troca-tela-tv-colombo-BNXifYPj.js"
	},
	"/assets/troca-tela-tv-curitiba-B3fTgfvh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"55-ay+BUQhh8qOuwmsnSuDxefkkOvc\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 85,
		"path": "../client/assets/troca-tela-tv-curitiba-B3fTgfvh.js"
	},
	"/assets/troca-tela-tv-pinhais-BNXifYPj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-WzRdDbEDpEtnuGDZze5KaOs0GMU\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 83,
		"path": "../client/assets/troca-tela-tv-pinhais-BNXifYPj.js"
	},
	"/assets/troca-tela-tv-sao-jose-dos-pinhais-BNXifYPj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-WzRdDbEDpEtnuGDZze5KaOs0GMU\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 83,
		"path": "../client/assets/troca-tela-tv-sao-jose-dos-pinhais-BNXifYPj.js"
	},
	"/assets/tv-smart-bancada-ZX-XNzFA.jpg": {
		"type": "image/jpeg",
		"etag": "\"114fc-Erf8LH7V+rOlEa5s6HERjn6ylAU\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 70908,
		"path": "../client/assets/tv-smart-bancada-ZX-XNzFA.jpg"
	},
	"/assets/tv-smart-ferramentas-H02wO9eu.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a317-OHGoXUtU/Cpo4KtOPi/RyX4LjUY\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 107287,
		"path": "../client/assets/tv-smart-ferramentas-H02wO9eu.jpg"
	},
	"/assets/tvServicoContent-CpmhY52B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3fe9-JWkYDVt1fIJHwFZtTTVBiBc26SY\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 16361,
		"path": "../client/assets/tvServicoContent-CpmhY52B.js"
	},
	"/assets/tvSmartFaqs-BYQcngGW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"695-uQYTcGHDklPZnZa0FPyoul1QJSc\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 1685,
		"path": "../client/assets/tvSmartFaqs-BYQcngGW.js"
	},
	"/assets/typeof-B5XbjTb1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10f-yPXEOGyFHb1Ws7OoWyWNEEBz4mQ\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 271,
		"path": "../client/assets/typeof-B5XbjTb1.js"
	},
	"/assets/types-CabHi02A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dce2-ww03kUmNL++7M7apd/kGnBp+uPU\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 56546,
		"path": "../client/assets/types-CabHi02A.js"
	},
	"/assets/upgrade-ssd-videogame-CZaahm7x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-Y/4Ri2tgpq04PVFu5pOe5fTtwks\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 83,
		"path": "../client/assets/upgrade-ssd-videogame-CZaahm7x.js"
	},
	"/assets/upgrade-hardware-D11kkjSF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21e1-R4pGXeSf/1dGPdGQ6ZPOyGeJTuM\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 8673,
		"path": "../client/assets/upgrade-hardware-D11kkjSF.js"
	},
	"/assets/upload-CB1ak7LE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e6-tIxvgGBAWMXfR28le9Us1Dn70ko\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 230,
		"path": "../client/assets/upload-CB1ak7LE.js"
	},
	"/assets/urgencyWindow-BG7uqy0u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d9-Ii37BU6toXszAaOHwqc9E3YOvA8\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 217,
		"path": "../client/assets/urgencyWindow-BG7uqy0u.js"
	},
	"/assets/tv-smart-curitiba-CafEXujG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"59-tfsDbE3qlKp0A6jTgRKQfXsl9A4\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 89,
		"path": "../client/assets/tv-smart-curitiba-CafEXujG.js"
	},
	"/assets/user-check-CwQypTep.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f3-9Y+2UgaA2KjWZn2nRpVq29RWnTU\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 243,
		"path": "../client/assets/user-check-CwQypTep.js"
	},
	"/assets/truck-BLn56NCf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"196-6KjlmcVDy94YZl44nfuAYOd3zQk\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 406,
		"path": "../client/assets/truck-BLn56NCf.js"
	},
	"/assets/tv-troca-tela-DatspfuL.jpg": {
		"type": "image/jpeg",
		"etag": "\"fe37-iciRzCqt8GtL4N43QJZWZyVqaLw\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 65079,
		"path": "../client/assets/tv-troca-tela-DatspfuL.jpg"
	},
	"/assets/utils-pd4cSVW-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7621-YRbOaB1AlYFikB6ccbhOxoqRXCM\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 30241,
		"path": "../client/assets/utils-pd4cSVW-.js"
	},
	"/assets/userLocation-Bf5g9NQY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d5d-yaVh+ykHFdUtiL2iqOn2LQIagjs\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 3421,
		"path": "../client/assets/userLocation-Bf5g9NQY.js"
	},
	"/assets/verificar-LI0RYOwg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30f1-od12my/0o0e7QDD2TTvfyJWRzGI\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 12529,
		"path": "../client/assets/verificar-LI0RYOwg.js"
	},
	"/assets/wallet-CIRF0sYP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11e-aOEnJ7er3pCLAjNMnYtltcSysF0\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 286,
		"path": "../client/assets/wallet-CIRF0sYP.js"
	},
	"/assets/washing-machine-BxOS6vKa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15c-FQLm1PjPvxvYpezpdnI29g3tsZA\"",
		"mtime": "2026-08-23T05:10:53.996Z",
		"size": 348,
		"path": "../client/assets/washing-machine-BxOS6vKa.js"
	},
	"/assets/web-vitals-ClDrnjco.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2152-4dxCJZZyZleTXQDKKR3u1K0eL8o\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 8530,
		"path": "../client/assets/web-vitals-ClDrnjco.js"
	},
	"/assets/whatsappB2B-sRXpZUEj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c9-DVqGmsrBOaoKyjeT2LOR4H7M5qQ\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 1225,
		"path": "../client/assets/whatsappB2B-sRXpZUEj.js"
	},
	"/assets/whatsappTemplates-CXEbB2uL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6f5-T30yK+42fFJ0Qn6Rar+frhtQANs\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 1781,
		"path": "../client/assets/whatsappTemplates-CXEbB2uL.js"
	},
	"/assets/wifi-D7Z_tGYQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"118-kKRoX1fdRnHNaWmJVvoXOhuoOZ0\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 280,
		"path": "../client/assets/wifi-D7Z_tGYQ.js"
	},
	"/assets/wifi-mesh-instalacao-CJWLr8Xu.jpg": {
		"type": "image/jpeg",
		"etag": "\"10a05-m+tADLvPuO/7jKbujXhvqNClajE\"",
		"mtime": "2026-08-23T05:10:53.998Z",
		"size": 68101,
		"path": "../client/assets/wifi-mesh-instalacao-CJWLr8Xu.jpg"
	},
	"/assets/x-BseqGY2W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9a-qJpDqJ+m5SEwIYtGzCYyYTNylc8\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 154,
		"path": "../client/assets/x-BseqGY2W.js"
	},
	"/assets/xaxim-curitiba-D2li3r4v.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b2-91VfuTEpFSxM+q9FOZiRliKPJUU\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 690,
		"path": "../client/assets/xaxim-curitiba-D2li3r4v.js"
	},
	"/assets/zeladoria-predial-curitiba-B1F8ZYUC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"55-mLUy50+PXWWB3/wwlgIBdQhoM0g\"",
		"mtime": "2026-08-23T05:10:53.997Z",
		"size": 85,
		"path": "../client/assets/zeladoria-predial-curitiba-B1F8ZYUC.js"
	},
	"/blog/assistencia-tecnica-solda.jpg": {
		"type": "image/jpeg",
		"etag": "\"3dbd5-soyAHcxAOx9mXRufpXgT3HQsB5o\"",
		"mtime": "2026-08-23T05:10:57.075Z",
		"size": 252885,
		"path": "../client/blog/assistencia-tecnica-solda.jpg"
	},
	"/blog/casa-container-2-dormitorios.jpg": {
		"type": "image/jpeg",
		"etag": "\"1eab6-f19GlXzQurAMiqajzg9E4no5A/4\"",
		"mtime": "2026-08-23T05:10:57.071Z",
		"size": 125622,
		"path": "../client/blog/casa-container-2-dormitorios.jpg"
	},
	"/blog/conserto-maquina-lavar-sjp.jpg": {
		"type": "image/jpeg",
		"etag": "\"19fd6-noa/JG3+KAnBLND5UeY8mLxcIPc\"",
		"mtime": "2026-08-23T05:10:57.075Z",
		"size": 106454,
		"path": "../client/blog/conserto-maquina-lavar-sjp.jpg"
	},
	"/blog/casa-steel-frame.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ff4a-Ab+W5Ajo6boZvR+Uo6yLHmVK67c\"",
		"mtime": "2026-08-23T05:10:57.077Z",
		"size": 130890,
		"path": "../client/blog/casa-steel-frame.jpg"
	},
	"/blog/instalacao-ar-condicionado-curitiba.jpg": {
		"type": "image/jpeg",
		"etag": "\"1152b-VyM4gJj55wTzDL5Eq2zwtrY4gFw\"",
		"mtime": "2026-08-23T05:10:57.073Z",
		"size": 70955,
		"path": "../client/blog/instalacao-ar-condicionado-curitiba.jpg"
	},
	"/blog/casa-container-suspensa.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c196-djX6ag4+PuVXFDAVjmRJ0N16bbo\"",
		"mtime": "2026-08-23T05:10:57.066Z",
		"size": 115094,
		"path": "../client/blog/casa-container-suspensa.jpg"
	},
	"/blog/cpu-cooler-heatsink.jpg": {
		"type": "image/jpeg",
		"etag": "\"456b1-u7z/Rd7Jmxo8OVDT+hBNtATqOeQ\"",
		"mtime": "2026-08-23T05:10:57.075Z",
		"size": 284337,
		"path": "../client/blog/cpu-cooler-heatsink.jpg"
	},
	"/blog/manutencao-computador-tecnico.jpg": {
		"type": "image/jpeg",
		"etag": "\"527bd-URT7/hQqyGp/96750TADEUjKk1M\"",
		"mtime": "2026-08-23T05:10:57.072Z",
		"size": 337853,
		"path": "../client/blog/manutencao-computador-tecnico.jpg"
	},
	"/blog/manutencao-pc-gamer-watercooler.jpg": {
		"type": "image/jpeg",
		"etag": "\"2d94b-bhS0dif5oy6kLDD5adZaWH7OCts\"",
		"mtime": "2026-08-23T05:10:57.073Z",
		"size": 186699,
		"path": "../client/blog/manutencao-pc-gamer-watercooler.jpg"
	},
	"/blog/limpeza-interna-pc-fan.jpg": {
		"type": "image/jpeg",
		"etag": "\"639b9-skg/vvmkN4lXSsgbVz/CJVOrSA4\"",
		"mtime": "2026-08-23T05:10:57.073Z",
		"size": 407993,
		"path": "../client/blog/limpeza-interna-pc-fan.jpg"
	},
	"/blog/motherboard-fan-closeup.jpg": {
		"type": "image/jpeg",
		"etag": "\"2fa13-8toQhqZhQMBQsfvr+lGFttZdJts\"",
		"mtime": "2026-08-23T05:10:57.073Z",
		"size": 195091,
		"path": "../client/blog/motherboard-fan-closeup.jpg"
	},
	"/blog/placeholder.svg": {
		"type": "image/svg+xml",
		"etag": "\"287-pceitxxbsLZF1MSducXZvawc+h0\"",
		"mtime": "2026-08-23T05:10:57.073Z",
		"size": 647,
		"path": "../client/blog/placeholder.svg"
	},
	"/blog/pasta-termica-aplicacao.jpg": {
		"type": "image/jpeg",
		"etag": "\"3e5e2-O6H98MMOJRwzmiuNIsrb50KbH9w\"",
		"mtime": "2026-08-23T05:10:57.073Z",
		"size": 255458,
		"path": "../client/blog/pasta-termica-aplicacao.jpg"
	},
	"/blog/provedores-internet-bairro.jpg": {
		"type": "image/jpeg",
		"etag": "\"25f0b-FFrdTyAAbTTmqC4fdfI1qRLsCgk\"",
		"mtime": "2026-08-23T05:10:57.075Z",
		"size": 155403,
		"path": "../client/blog/provedores-internet-bairro.jpg"
	},
	"/blog/reparo-placa-mae.jpg": {
		"type": "image/jpeg",
		"etag": "\"262fb-lVe0RuxgGqhHgF06OSLVkVuDWQ8\"",
		"mtime": "2026-08-23T05:10:57.077Z",
		"size": 156411,
		"path": "../client/blog/reparo-placa-mae.jpg"
	},
	"/blog/pc-gamer-rgb.jpg": {
		"type": "image/jpeg",
		"etag": "\"41168-79WrPUsJbcyjCevV7jGSSeGhoHI\"",
		"mtime": "2026-08-23T05:10:57.075Z",
		"size": 266600,
		"path": "../client/blog/pc-gamer-rgb.jpg"
	},
	"/blog/suporte-remoto-helpdesk.jpg": {
		"type": "image/jpeg",
		"etag": "\"49d67-XdIMpAwxrgVvbIUX/FvuZbsTr5I\"",
		"mtime": "2026-08-23T05:10:57.077Z",
		"size": 302439,
		"path": "../client/blog/suporte-remoto-helpdesk.jpg"
	},
	"/blog/vaso-sanitario-inteligente.jpg": {
		"type": "image/jpeg",
		"etag": "\"f305-5oQmZhZ9mwR4r9SwZrqmQy47whM\"",
		"mtime": "2026-08-23T05:10:57.077Z",
		"size": 62213,
		"path": "../client/blog/vaso-sanitario-inteligente.jpg"
	},
	"/fonts/inter-latin-400-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"5c70-aPZFxrb/EuJcVLE9TtEZ5jHcuyY\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 23664,
		"path": "../client/fonts/inter-latin-400-normal.woff2"
	},
	"/fonts/inter-latin-500-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"5ed0-a2bHQb+Lw84kivBLIFGmSKODkdY\"",
		"mtime": "2026-08-23T05:10:57.077Z",
		"size": 24272,
		"path": "../client/fonts/inter-latin-500-normal.woff2"
	},
	"/fonts/montserrat-latin-400-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"495c-biZYrXPdoYPU+il5gJpzoMKdIck\"",
		"mtime": "2026-08-23T05:10:57.077Z",
		"size": 18780,
		"path": "../client/fonts/montserrat-latin-400-normal.woff2"
	},
	"/fonts/montserrat-latin-600-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"4900-pPZKuKD6IaC1RRHFZpX9X1KzhMA\"",
		"mtime": "2026-08-23T05:10:57.077Z",
		"size": 18688,
		"path": "../client/fonts/montserrat-latin-600-normal.woff2"
	},
	"/fonts/montserrat-latin-700-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"4988-rl2hXWaG6Hb2HUuUr3afIuZcBtU\"",
		"mtime": "2026-08-23T05:10:57.077Z",
		"size": 18824,
		"path": "../client/fonts/montserrat-latin-700-normal.woff2"
	},
	"/relatorios/ads-seo-status.json": {
		"type": "application/json",
		"etag": "\"449-mz0aaZPNM/uRwrYVGs3MZBzIH50\"",
		"mtime": "2026-08-23T05:10:57.066Z",
		"size": 1097,
		"path": "../client/relatorios/ads-seo-status.json"
	},
	"/relatorios/faq-parity.csv": {
		"type": "text/csv; charset=utf-8",
		"etag": "\"234c-Lxwo/3s2XeImpNrsDqCfyNk4KIM\"",
		"mtime": "2026-08-23T05:10:57.080Z",
		"size": 9036,
		"path": "../client/relatorios/faq-parity.csv"
	},
	"/relatorios/indexabilidade.md": {
		"type": "text/markdown; charset=utf-8",
		"etag": "\"4529-hXraTuj5XanWak/Fob2G71l7WBQ\"",
		"mtime": "2026-08-23T05:10:57.080Z",
		"size": 17705,
		"path": "../client/relatorios/indexabilidade.md"
	},
	"/relatorios/midia-real.json": {
		"type": "application/json",
		"etag": "\"177-h+cVdpVLlbs4gCHgTufwlxg/UyY\"",
		"mtime": "2026-08-23T05:10:57.080Z",
		"size": 375,
		"path": "../client/relatorios/midia-real.json"
	},
	"/relatorios/indexabilidade.json": {
		"type": "application/json",
		"etag": "\"2353f-GY0rz07Fkj4GbvAJDZ6qe5MWy+M\"",
		"mtime": "2026-08-23T05:10:57.080Z",
		"size": 144703,
		"path": "../client/relatorios/indexabilidade.json"
	},
	"/relatorios/midia-real.md": {
		"type": "text/markdown; charset=utf-8",
		"etag": "\"1f9-SFTCA7CViO2AIM+t9LzUj5dOkmc\"",
		"mtime": "2026-08-23T05:10:57.080Z",
		"size": 505,
		"path": "../client/relatorios/midia-real.md"
	},
	"/relatorios/schema-alinhamento.md": {
		"type": "text/markdown; charset=utf-8",
		"etag": "\"249-YA2axqlXX48jhyz4BDy6qdT+mLI\"",
		"mtime": "2026-08-23T05:10:57.080Z",
		"size": 585,
		"path": "../client/relatorios/schema-alinhamento.md"
	},
	"/icons/apple-splash-1125-2436.png": {
		"type": "image/png",
		"etag": "\"22ee8-nNWgtW/KaEqWT17jDnrWohv978Q\"",
		"mtime": "2026-08-23T05:10:57.066Z",
		"size": 143080,
		"path": "../client/icons/apple-splash-1125-2436.png"
	},
	"/icons/apple-splash-1170-2532.png": {
		"type": "image/png",
		"etag": "\"254bf-weUyykR8wZW7ZiJvvEiaUGsq/No\"",
		"mtime": "2026-08-23T05:10:57.077Z",
		"size": 152767,
		"path": "../client/icons/apple-splash-1170-2532.png"
	},
	"/reports/social-report-v2.json": {
		"type": "application/json",
		"etag": "\"e2126-X/OILHVFMjKlJrVfjfwl2L+QWmQ\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 925990,
		"path": "../client/reports/social-report-v2.json"
	},
	"/icons/apple-splash-1179-2556.png": {
		"type": "image/png",
		"etag": "\"25e97-LPolVNW5kVzdWivZrE0Ta+0lzbU\"",
		"mtime": "2026-08-23T05:10:57.080Z",
		"size": 155287,
		"path": "../client/icons/apple-splash-1179-2556.png"
	},
	"/icons/apple-splash-1242-2688.png": {
		"type": "image/png",
		"etag": "\"2a203-yA1Kgn+yyvm4pH0bMrtbPhravuk\"",
		"mtime": "2026-08-23T05:10:57.077Z",
		"size": 172547,
		"path": "../client/icons/apple-splash-1242-2688.png"
	},
	"/icons/apple-splash-1284-2778.png": {
		"type": "image/png",
		"etag": "\"2ccd4-Yjsq8NlkgB+gMV63uoQyluGoHHQ\"",
		"mtime": "2026-08-23T05:10:57.077Z",
		"size": 183508,
		"path": "../client/icons/apple-splash-1284-2778.png"
	},
	"/icons/apple-splash-1290-2796.png": {
		"type": "image/png",
		"etag": "\"2d205-2IBpXuYQTvsOon6dlmezSToeFk4\"",
		"mtime": "2026-08-23T05:10:57.078Z",
		"size": 184837,
		"path": "../client/icons/apple-splash-1290-2796.png"
	},
	"/icons/apple-splash-1536-2048.png": {
		"type": "image/png",
		"etag": "\"3e151-84nLakzCsR7FoON+pukHrmGgbYU\"",
		"mtime": "2026-08-23T05:10:57.077Z",
		"size": 254289,
		"path": "../client/icons/apple-splash-1536-2048.png"
	},
	"/icons/apple-splash-750-1334.png": {
		"type": "image/png",
		"etag": "\"f9db-lk/eDtQIKqo7HZ6v28wYMqszlbM\"",
		"mtime": "2026-08-23T05:10:57.077Z",
		"size": 63963,
		"path": "../client/icons/apple-splash-750-1334.png"
	},
	"/icons/apple-splash-1668-2388.png": {
		"type": "image/png",
		"etag": "\"48761-rs1FfqPIzPTHQXBbVbiSrdfYbfk\"",
		"mtime": "2026-08-23T05:10:57.078Z",
		"size": 296801,
		"path": "../client/icons/apple-splash-1668-2388.png"
	},
	"/icons/apple-touch-icon-120.png": {
		"type": "image/png",
		"etag": "\"30fd-1+ipUT+1MWWRPAIQFoUSiv0iXhE\"",
		"mtime": "2026-08-23T05:10:57.078Z",
		"size": 12541,
		"path": "../client/icons/apple-touch-icon-120.png"
	},
	"/icons/apple-splash-828-1792.png": {
		"type": "image/png",
		"etag": "\"14127-joHyLUOZiz1JCxSenhknJXQhhDM\"",
		"mtime": "2026-08-23T05:10:57.079Z",
		"size": 82215,
		"path": "../client/icons/apple-splash-828-1792.png"
	},
	"/icons/apple-splash-2048-2732.png": {
		"type": "image/png",
		"etag": "\"66509-h0CUQhU+jfq4XVK00enYN3eGvaA\"",
		"mtime": "2026-08-23T05:10:57.079Z",
		"size": 419081,
		"path": "../client/icons/apple-splash-2048-2732.png"
	},
	"/icons/apple-touch-icon-152.png": {
		"type": "image/png",
		"etag": "\"4bc0-8o0/N+vmwqG+xbWKCMKklkO2Ij0\"",
		"mtime": "2026-08-23T05:10:57.079Z",
		"size": 19392,
		"path": "../client/icons/apple-touch-icon-152.png"
	},
	"/icons/apple-touch-icon-167.png": {
		"type": "image/png",
		"etag": "\"5aef-qpAOGqJ7jbzDLjJ1wTLqzuNwq8o\"",
		"mtime": "2026-08-23T05:10:57.079Z",
		"size": 23279,
		"path": "../client/icons/apple-touch-icon-167.png"
	},
	"/icons/apple-touch-icon-180.png": {
		"type": "image/png",
		"etag": "\"684c-dXMro/AUNJON17QdpCExjHasQOc\"",
		"mtime": "2026-08-23T05:10:57.079Z",
		"size": 26700,
		"path": "../client/icons/apple-touch-icon-180.png"
	},
	"/icons/icon-512.png": {
		"type": "image/png",
		"etag": "\"35787-3IXQ1qXlwjqlXWYmhi4qfSHpXLk\"",
		"mtime": "2026-08-23T05:10:57.079Z",
		"size": 219015,
		"path": "../client/icons/icon-512.png"
	},
	"/icons/icon-192.png": {
		"type": "image/png",
		"etag": "\"7605-yJxZx/T3vKutWwhxfsLmWMdcWbg\"",
		"mtime": "2026-08-23T05:10:57.079Z",
		"size": 30213,
		"path": "../client/icons/icon-192.png"
	},
	"/icons/icon-maskable-192.png": {
		"type": "image/png",
		"etag": "\"40f4-xBlMVBO1UCSnMhyh5X7cZfXrlW4\"",
		"mtime": "2026-08-23T05:10:57.079Z",
		"size": 16628,
		"path": "../client/icons/icon-maskable-192.png"
	},
	"/icons/icon-maskable-512.png": {
		"type": "image/png",
		"etag": "\"1cabe-7omJ+8rY5JB+CumQij3qcju6xus\"",
		"mtime": "2026-08-23T05:10:57.079Z",
		"size": 117438,
		"path": "../client/icons/icon-maskable-512.png"
	},
	"/blog/covers/ar-condicionado-nao-gela-causas-conserto.webp": {
		"type": "image/webp",
		"etag": "\"9f9c-9MoMLkkeeXixLUHMLepCp/E0eKc\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 40860,
		"path": "../client/blog/covers/ar-condicionado-nao-gela-causas-conserto.webp"
	},
	"/blog/covers/iphone-bateria-viciada-quando-trocar.webp": {
		"type": "image/webp",
		"etag": "\"7de8-zErZuYhaMoVXlZNWmn+vDiD1YxE\"",
		"mtime": "2026-08-23T05:10:57.080Z",
		"size": 32232,
		"path": "../client/blog/covers/iphone-bateria-viciada-quando-trocar.webp"
	},
	"/blog/covers/geladeira-fazendo-barulho-quando-preocupar.webp": {
		"type": "image/webp",
		"etag": "\"10d12-t/+nieOt2dZSp1CqRvNCc7TlKhE\"",
		"mtime": "2026-08-23T05:10:57.080Z",
		"size": 68882,
		"path": "../client/blog/covers/geladeira-fazendo-barulho-quando-preocupar.webp"
	},
	"/blog/covers/tv-com-tela-quebrada-vale-a-pena-consertar.webp": {
		"type": "image/webp",
		"etag": "\"8a04-bHMLd/z0B3WSz22T05zZRu/xroE\"",
		"mtime": "2026-08-23T05:10:57.080Z",
		"size": 35332,
		"path": "../client/blog/covers/tv-com-tela-quebrada-vale-a-pena-consertar.webp"
	},
	"/blog/covers/maquina-de-lavar-nao-centrifuga-causas.webp": {
		"type": "image/webp",
		"etag": "\"18d3c-OVjpw12iwmJaDfZSCIM02cG6TeY\"",
		"mtime": "2026-08-23T05:10:57.080Z",
		"size": 101692,
		"path": "../client/blog/covers/maquina-de-lavar-nao-centrifuga-causas.webp"
	},
	"/reports/og-thumbs-v2/og-aHR0cHM6Ly93d3cubWVzdHJl.jpg": {
		"type": "image/jpeg",
		"etag": "\"48e8-JwyPaQ09SsLWKDogX+mGqAosAT4\"",
		"mtime": "2026-08-23T05:10:57.067Z",
		"size": 18664,
		"path": "../client/reports/og-thumbs-v2/og-aHR0cHM6Ly93d3cubWVzdHJl.jpg"
	},
	"/blog/covers/conserto-placa-mae-notebook-curitiba.webp": {
		"type": "image/webp",
		"etag": "\"b876-8uYOmJMYHt6HpEAImsqDMu4FQRA\"",
		"mtime": "2026-08-23T05:10:57.080Z",
		"size": 47222,
		"path": "../client/blog/covers/conserto-placa-mae-notebook-curitiba.webp"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_j21Qvj = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_j21Qvj
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
