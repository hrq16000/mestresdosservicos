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
		"mtime": "2026-08-23T05:47:53.004Z",
		"size": 32,
		"path": "../client/3230f397867a870af9beb5f596be2737.txt"
	},
	"/apple-touch-icon.png": {
		"type": "image/png",
		"etag": "\"500e-27Jyps6TSZBT0indqApe8dYl8ck\"",
		"mtime": "2026-08-23T05:47:53.004Z",
		"size": 20494,
		"path": "../client/apple-touch-icon.png"
	},
	"/favicon-16.png": {
		"type": "image/png",
		"etag": "\"298-X3IGx+nZyqXVIhFuxQDWlBpLDiI\"",
		"mtime": "2026-08-23T05:47:53.004Z",
		"size": 664,
		"path": "../client/favicon-16.png"
	},
	"/ads.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"5c-uyVuYPUPJuhBPG1azHB6XdmcjEg\"",
		"mtime": "2026-08-23T05:47:53.004Z",
		"size": 92,
		"path": "../client/ads.txt"
	},
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"9e5-Zwj6rxStrZROPEe0OxaqpZEzIZM\"",
		"mtime": "2026-08-23T05:47:53.004Z",
		"size": 2533,
		"path": "../client/favicon.ico"
	},
	"/favicon-32.png": {
		"type": "image/png",
		"etag": "\"713-2UyVsDc8PcY9hmLV9qe2Q14RTSk\"",
		"mtime": "2026-08-23T05:47:53.004Z",
		"size": 1811,
		"path": "../client/favicon-32.png"
	},
	"/atom.xml": {
		"type": "application/xml",
		"etag": "\"92be-hk0YWU5SmWYwe7fvNv0SUmA6LuA\"",
		"mtime": "2026-08-23T05:47:53.004Z",
		"size": 37566,
		"path": "../client/atom.xml"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"1b975-G9t6hbiAXgFY7AnxckPkhW55oTg\"",
		"mtime": "2026-08-23T05:47:53.004Z",
		"size": 113013,
		"path": "../client/favicon.png"
	},
	"/rss.xml": {
		"type": "application/xml",
		"etag": "\"6e61-V/IEX3r2rl9g+zk4ytrC+SRkD+A\"",
		"mtime": "2026-08-23T05:47:53.005Z",
		"size": 28257,
		"path": "../client/rss.xml"
	},
	"/logo.jpg": {
		"type": "image/jpeg",
		"etag": "\"d5cd-+39zIYBHQYVhgNXuN5nT4JSLvXs\"",
		"mtime": "2026-08-23T05:47:53.005Z",
		"size": 54733,
		"path": "../client/logo.jpg"
	},
	"/sitemap-auto.xml": {
		"type": "application/xml",
		"etag": "\"39b8-5imlR2A17g80qG74jDgws/y4eQs\"",
		"mtime": "2026-08-23T05:47:53.005Z",
		"size": 14776,
		"path": "../client/sitemap-auto.xml"
	},
	"/sitemap-blog.xml": {
		"type": "application/xml",
		"etag": "\"4466-eFeDrSlzAFNCm6t9pzDEYYrs5fQ\"",
		"mtime": "2026-08-23T05:47:53.005Z",
		"size": 17510,
		"path": "../client/sitemap-blog.xml"
	},
	"/og-image.jpg": {
		"type": "image/jpeg",
		"etag": "\"1963e-cr64DqZ3qNFMhXCdVJ618veq9Bw\"",
		"mtime": "2026-08-23T05:47:53.004Z",
		"size": 103998,
		"path": "../client/og-image.jpg"
	},
	"/manifest.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"83d-LCDM+Uyk4R8qrp61dBmNRS0o7TY\"",
		"mtime": "2026-08-23T05:47:53.005Z",
		"size": 2109,
		"path": "../client/manifest.webmanifest"
	},
	"/sitemap-facilities.xml": {
		"type": "application/xml",
		"etag": "\"829-Uxk1Gr01Pnvs5EYTd+6b8Us2r18\"",
		"mtime": "2026-08-23T05:47:53.005Z",
		"size": 2089,
		"path": "../client/sitemap-facilities.xml"
	},
	"/sitemap-eletronicos.xml": {
		"type": "application/xml",
		"etag": "\"db94-vzPphoI0R+JWOwWfwBPvJR6kRQE\"",
		"mtime": "2026-08-23T05:47:53.005Z",
		"size": 56212,
		"path": "../client/sitemap-eletronicos.xml"
	},
	"/sitemap-construcao.xml": {
		"type": "application/xml",
		"etag": "\"1728f-EZin2b8RG7czylFQY7RthKPsFhM\"",
		"mtime": "2026-08-23T05:47:53.006Z",
		"size": 94863,
		"path": "../client/sitemap-construcao.xml"
	},
	"/sitemap-index.xml": {
		"type": "application/xml",
		"etag": "\"5db-BSfEUkn2TGCzGjcB9nYA7qR2y7g\"",
		"mtime": "2026-08-23T05:47:53.005Z",
		"size": 1499,
		"path": "../client/sitemap-index.xml"
	},
	"/sitemap-interfones.xml": {
		"type": "application/xml",
		"etag": "\"1552-0Qor3krRFeqGAHzwdZFK5G7aKF8\"",
		"mtime": "2026-08-23T05:47:53.005Z",
		"size": 5458,
		"path": "../client/sitemap-interfones.xml"
	},
	"/sitemap-hidraulica.xml": {
		"type": "application/xml",
		"etag": "\"156c-96FNavecvRTiArrDj5h1RWmA5ow\"",
		"mtime": "2026-08-23T05:47:53.005Z",
		"size": 5484,
		"path": "../client/sitemap-hidraulica.xml"
	},
	"/sitemap-marcas-silos.xml": {
		"type": "application/xml",
		"etag": "\"409c-1RzRIKH0cG0GFJugtIsQAWBaprY\"",
		"mtime": "2026-08-23T05:47:53.005Z",
		"size": 16540,
		"path": "../client/sitemap-marcas-silos.xml"
	},
	"/placeholder.svg": {
		"type": "image/svg+xml",
		"etag": "\"cb5-3cfZ/x0uNhX4kurZGAkOBE4K/G0\"",
		"mtime": "2026-08-23T05:47:53.005Z",
		"size": 3253,
		"path": "../client/placeholder.svg"
	},
	"/sitemap-locations.xml": {
		"type": "application/xml",
		"etag": "\"25f72-hawvj3YfCSnILT9KH2sW1RluZoE\"",
		"mtime": "2026-08-23T05:47:53.005Z",
		"size": 155506,
		"path": "../client/sitemap-locations.xml"
	},
	"/llms.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"1994-2De8Hu2gpGfVnnUi4exKSZTHzQc\"",
		"mtime": "2026-08-23T05:47:53.004Z",
		"size": 6548,
		"path": "../client/llms.txt"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a8f-yYR/hfa19EkWy5T5OLCZcDaX1zg\"",
		"mtime": "2026-08-23T05:47:53.005Z",
		"size": 2703,
		"path": "../client/robots.txt"
	},
	"/sitemap-neighborhoods.xml": {
		"type": "application/xml",
		"etag": "\"3c7a-vlV/Snjrp6qS0Sq6zKfeBHDY488\"",
		"mtime": "2026-08-23T05:47:53.005Z",
		"size": 15482,
		"path": "../client/sitemap-neighborhoods.xml"
	},
	"/sitemap-servicos-cidade.xml": {
		"type": "application/xml",
		"etag": "\"1e3f-rmUYmvkcZRj3A+tJ588WCtnas/Q\"",
		"mtime": "2026-08-23T05:47:53.005Z",
		"size": 7743,
		"path": "../client/sitemap-servicos-cidade.xml"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"5db-BSfEUkn2TGCzGjcB9nYA7qR2y7g\"",
		"mtime": "2026-08-23T05:47:53.005Z",
		"size": 1499,
		"path": "../client/sitemap.xml"
	},
	"/fonts/inter-latin-500-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"5ed0-a2bHQb+Lw84kivBLIFGmSKODkdY\"",
		"mtime": "2026-08-23T05:47:53.012Z",
		"size": 24272,
		"path": "../client/fonts/inter-latin-500-normal.woff2"
	},
	"/sitemap-tecnicos.xml": {
		"type": "application/xml",
		"etag": "\"d776-M7aTf3DBWSQuwA1ueib+2CdBqvM\"",
		"mtime": "2026-08-23T05:47:53.006Z",
		"size": 55158,
		"path": "../client/sitemap-tecnicos.xml"
	},
	"/fonts/inter-latin-400-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"5c70-aPZFxrb/EuJcVLE9TtEZ5jHcuyY\"",
		"mtime": "2026-08-23T05:47:53.012Z",
		"size": 23664,
		"path": "../client/fonts/inter-latin-400-normal.woff2"
	},
	"/fonts/montserrat-latin-700-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"4988-rl2hXWaG6Hb2HUuUr3afIuZcBtU\"",
		"mtime": "2026-08-23T05:47:53.012Z",
		"size": 18824,
		"path": "../client/fonts/montserrat-latin-700-normal.woff2"
	},
	"/fonts/montserrat-latin-400-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"495c-biZYrXPdoYPU+il5gJpzoMKdIck\"",
		"mtime": "2026-08-23T05:47:53.003Z",
		"size": 18780,
		"path": "../client/fonts/montserrat-latin-400-normal.woff2"
	},
	"/fonts/montserrat-latin-600-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"4900-pPZKuKD6IaC1RRHFZpX9X1KzhMA\"",
		"mtime": "2026-08-23T05:47:53.013Z",
		"size": 18688,
		"path": "../client/fonts/montserrat-latin-600-normal.woff2"
	},
	"/assets/Araucaria-BMgVRD3T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"349-uIjcmvGeEa6yGNNGs/IymStP7bc\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 841,
		"path": "../client/assets/Araucaria-BMgVRD3T.js"
	},
	"/assets/AboutServiceTemplate-LpXtmUQF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d69-Md2bSrVnHWHzcCyXgkMYIZNrYEI\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 7529,
		"path": "../client/assets/AboutServiceTemplate-LpXtmUQF.js"
	},
	"/assets/AlarmesPage-DXqjVZgG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19a-cGTZbLbIeLqHabQ5sj3clHgquTM\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 410,
		"path": "../client/assets/AlarmesPage-DXqjVZgG.js"
	},
	"/assets/AssistenciaPremium-BGrINIE-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2af3-1kSOrnbkV+dg75Ykp7ythVLZQA4\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 10995,
		"path": "../client/assets/AssistenciaPremium-BGrINIE-.js"
	},
	"/assets/ArCondicionado-NWlHJXPv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bed-UrsZefSw9QccuuJTWJk33umeEFU\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 3053,
		"path": "../client/assets/ArCondicionado-NWlHJXPv.js"
	},
	"/assets/AssistenciaTecnica-7PZdpTg-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2e22-xRug8qiBxGM7kdXGRGNffav0VV8\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 11810,
		"path": "../client/assets/AssistenciaTecnica-7PZdpTg-.js"
	},
	"/sitemap-premium.xml": {
		"type": "application/xml",
		"etag": "\"8fb-4hL0fLDldrXKtJ2IxCrAbe/pw+E\"",
		"mtime": "2026-08-23T05:47:53.006Z",
		"size": 2299,
		"path": "../client/sitemap-premium.xml"
	},
	"/assets/AudioRepairPageTemplate-DmJtxQqR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"25d9-K15Q5rn3E57RPEZB56TY/U0L9rE\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 9689,
		"path": "../client/assets/AudioRepairPageTemplate-DmJtxQqR.js"
	},
	"/assets/B2BCnpjQuickForm-Bf6Jv1EE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16f4-DMbNjTC+1XOoCfXUlcByx/KYm90\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 5876,
		"path": "../client/assets/B2BCnpjQuickForm-Bf6Jv1EE.js"
	},
	"/assets/B2BWhatsAppCTA-DM01pYzS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"706-n+y+ZCQ54cuf+ZCsnLKOLMRJS50\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 1798,
		"path": "../client/assets/B2BWhatsAppCTA-DM01pYzS.js"
	},
	"/assets/B2BIntake-jPd2qkG6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ab8-yG/eY4w0PKQHHIId92jQEGJZzfU\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 19128,
		"path": "../client/assets/B2BIntake-jPd2qkG6.js"
	},
	"/assets/BairroServicoPage-BS-b1Eff.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d96-OrZOXmOoGljbgE/0SemLZWQrno4\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 19862,
		"path": "../client/assets/BairroServicoPage-BS-b1Eff.js"
	},
	"/assets/BairrosAtendidos-CzKVjREV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d98-64HEu6jd7tZaX/vRrL1vFqTFxDc\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 7576,
		"path": "../client/assets/BairrosAtendidos-CzKVjREV.js"
	},
	"/sitemap-services.xml": {
		"type": "application/xml",
		"etag": "\"3f7d-1bFJ7LkRYt6d5X/oN8iQEaTKsLU\"",
		"mtime": "2026-08-23T05:47:53.006Z",
		"size": 16253,
		"path": "../client/sitemap-services.xml"
	},
	"/assets/BarChart-GqpXtBD4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a525-FLrlpWq023+itK2tNw0YZOAE0ss\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 369957,
		"path": "../client/assets/BarChart-GqpXtBD4.js"
	},
	"/sitemap-tecnicos-bairros.xml": {
		"type": "application/xml",
		"etag": "\"2b60-Nsn0NVx9YHlCaIKrA1dev+rGn+o\"",
		"mtime": "2026-08-23T05:47:53.006Z",
		"size": 11104,
		"path": "../client/sitemap-tecnicos-bairros.xml"
	},
	"/assets/Blog-C6SogsLq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38a1-CPt3XpFq0IcYLpO+vlAWDip6VhM\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 14497,
		"path": "../client/assets/Blog-C6SogsLq.js"
	},
	"/assets/BusinessInlineCTA-DoobzlE8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29b-9B04pwrjEam2t4J028J00xSnUOs\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 667,
		"path": "../client/assets/BusinessInlineCTA-DoobzlE8.js"
	},
	"/assets/BlogPost-CKjKRlJf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2539-OgKOGv7nNA9RiLMkbL009j1Zkt8\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 9529,
		"path": "../client/assets/BlogPost-CKjKRlJf.js"
	},
	"/assets/BusinessContinuityPillars-B5yjCMrL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"387-LqyoB/8BkWJLf55jRFCCq7QHL6M\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 903,
		"path": "../client/assets/BusinessContinuityPillars-B5yjCMrL.js"
	},
	"/assets/CasesRelacionadosBlock-DGdp4NeI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"84b-hfhXw1SN1OeZwS7JWdUJSxali6A\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 2123,
		"path": "../client/assets/CasesRelacionadosBlock-DGdp4NeI.js"
	},
	"/assets/CampoLargo-DXuaeIU6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"336-Di+nfd/bm3FRYDmERyflHvoSf1o\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 822,
		"path": "../client/assets/CampoLargo-DXuaeIU6.js"
	},
	"/assets/CasosPrediais-BAJGWQpa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1415-AtVJQnDSwCQmNdlm9WyrcxBW+Wo\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 5141,
		"path": "../client/assets/CasosPrediais-BAJGWQpa.js"
	},
	"/assets/ClientTypes-h_9rbRGd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8df-A1mVlG9bv1qYisW9NOAFcpFjoso\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 2271,
		"path": "../client/assets/ClientTypes-h_9rbRGd.js"
	},
	"/assets/Colombo-C39yGLLR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"371-NjWjaYiI56YDgXW+eNIL5PffRno\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 881,
		"path": "../client/assets/Colombo-C39yGLLR.js"
	},
	"/assets/CFTV-BrLaSwri.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"be5-Wkt2xC47SxkJb/GwKhPJDAKvomk\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 3045,
		"path": "../client/assets/CFTV-BrLaSwri.js"
	},
	"/assets/Combination-BRtzDXww.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"56d7-j2m2t9OqJsR73v3YTYnNpMYHYuE\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 22231,
		"path": "../client/assets/Combination-BRtzDXww.js"
	},
	"/assets/Comunidade-CS5Tx3Kn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2269-SItdr29h4kbLjtfocU8Gvoe8Xbo\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 8809,
		"path": "../client/assets/Comunidade-CS5Tx3Kn.js"
	},
	"/assets/ConfiguracaoWifiCidade-CBc8E8xk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"611-Vobp4f/UVltvNl9iSBEDCap9+Ug\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 1553,
		"path": "../client/assets/ConfiguracaoWifiCidade-CBc8E8xk.js"
	},
	"/assets/ConsertoTVSmartCuritiba-Ce6G7Hfi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ba3-WwGe/7tLEuHvjqxjPfE2i6W1RyE\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 7075,
		"path": "../client/assets/ConsertoTVSmartCuritiba-Ce6G7Hfi.js"
	},
	"/assets/ConfiguracaoWifiCuritiba-DOk5mFnf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2196-C+xqBghu0KPA1GvESLmvDZUl30k\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 8598,
		"path": "../client/assets/ConfiguracaoWifiCuritiba-DOk5mFnf.js"
	},
	"/assets/ConsertoTVSmartCidade-Dncskpzs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"69f-r851QhePkH5qPjxhrTDGxKTjBnI\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 1695,
		"path": "../client/assets/ConsertoTVSmartCidade-Dncskpzs.js"
	},
	"/assets/BusinessTrustStrip-DnL5vZp-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ce-WLqPGz/yOrrZBdbZdEw2EgcBqRw\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 974,
		"path": "../client/assets/BusinessTrustStrip-DnL5vZp-.js"
	},
	"/assets/ConsertoTVTCLRoku-DyQmf6OR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8be8-S/aOicczN0gI+judzs+5D569X/Q\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 35816,
		"path": "../client/assets/ConsertoTVTCLRoku-DyQmf6OR.js"
	},
	"/assets/ConsertoTelaTV-C-zfixdf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"370a-+DAHY1LSUvatfSZQp0b+1Drbfvo\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 14090,
		"path": "../client/assets/ConsertoTelaTV-C-zfixdf.js"
	},
	"/assets/ConstrucaoCategoria-59vC-VRw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"25d-inJVBBVagI/ir2/GqUgPW5Zx0dM\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 605,
		"path": "../client/assets/ConstrucaoCategoria-59vC-VRw.js"
	},
	"/assets/ConstructionPageTemplate-CYHpYt68.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d88-za3H/VonfTkyACfMEK8+ezq1dTU\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 19848,
		"path": "../client/assets/ConstructionPageTemplate-CYHpYt68.js"
	},
	"/assets/ConsertoVideoGame-BxUk9eSb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"583d-dqN/T9xCtHThJSjkJf7ZCZM11DE\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 22589,
		"path": "../client/assets/ConsertoVideoGame-BxUk9eSb.js"
	},
	"/assets/BusinessScopeIndicators-D81lNaf1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ae-YU1KVWLODwJ0W6aKChxTAOO/upw\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 686,
		"path": "../client/assets/BusinessScopeIndicators-D81lNaf1.js"
	},
	"/assets/Contato-C47CKUqt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24cc-7OZB+eQWSARKbNyVkiJpJfu0pFo\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 9420,
		"path": "../client/assets/Contato-C47CKUqt.js"
	},
	"/assets/CidadesAtendidas-Df_v1b2m.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21d3-lf3z9fYMm96/mOwG2U+djlNaRvw\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 8659,
		"path": "../client/assets/CidadesAtendidas-Df_v1b2m.js"
	},
	"/assets/ContextualServiceLinks-evL6AfaJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41b-4Zpe4ivj7dPPFFFLpDb/p8zHTvo\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 1051,
		"path": "../client/assets/ContextualServiceLinks-evL6AfaJ.js"
	},
	"/assets/CtaQrCode-B83zVggZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a0-ZK+m09wDI7pd8HIbXpGmdtLtoqg\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 1696,
		"path": "../client/assets/CtaQrCode-B83zVggZ.js"
	},
	"/assets/Curitiba-DXE47xyB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"572-UAN6lYg1g5NHAutnARUJs7j9EFk\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 1394,
		"path": "../client/assets/Curitiba-DXE47xyB.js"
	},
	"/assets/Drywall-CwL--XM2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cbe-Vwub6GcQUFyPTbx8fciGaA46ZIc\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 3262,
		"path": "../client/assets/Drywall-CwL--XM2.js"
	},
	"/assets/EditorialCallout-hTVgapLE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"469-sIoTNIAf82vEldbv3etJJ05mWEE\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 1129,
		"path": "../client/assets/EditorialCallout-hTVgapLE.js"
	},
	"/assets/Eletrica-D8xvnLOv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d99-h4lLZcl1pSH7jawK7D3xOhLkzxE\"",
		"mtime": "2026-08-23T05:47:50.409Z",
		"size": 3481,
		"path": "../client/assets/Eletrica-D8xvnLOv.js"
	},
	"/assets/EnterpriseHero-DqhnF8Ya.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"945-KsjRj3bQYNtf66DbRpWI/yozS9w\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 2373,
		"path": "../client/assets/EnterpriseHero-DqhnF8Ya.js"
	},
	"/assets/EletronicosCategoria-BONg97oJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7e6-Ih5ogzwIga7ZKXOXJCg1dvxDMmg\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 2022,
		"path": "../client/assets/EletronicosCategoria-BONg97oJ.js"
	},
	"/assets/ExitIntentPopup-xEjc4F8q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a67-AgMRv63tv/2ZBFB/GDOAWuPGW5g\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 2663,
		"path": "../client/assets/ExitIntentPopup-xEjc4F8q.js"
	},
	"/assets/EnterpriseSchemas-DYbyvAjQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41d-UQuOLeuviMIeuqDcxsKH14CuK/Y\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 1053,
		"path": "../client/assets/EnterpriseSchemas-DYbyvAjQ.js"
	},
	"/assets/FAQPageTemplate-DUMeCK_S.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d3b-fXlMln/xHDYEqj1xM7Fq4oZnCck\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 3387,
		"path": "../client/assets/FAQPageTemplate-DUMeCK_S.js"
	},
	"/assets/Facilities-CdYv9QKG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b1d-NxdbZPhycaXG1Caq25Rca6Tw4gA\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 15133,
		"path": "../client/assets/Facilities-CdYv9QKG.js"
	},
	"/assets/FacilitiesAltoPadrao-DNSFek2z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fbd-IrnKlGA894fnF9lTlbF8ehKLwVk\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 8125,
		"path": "../client/assets/FacilitiesAltoPadrao-DNSFek2z.js"
	},
	"/assets/FacilitiesCondominios-DYuyeQsd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"222a-eBIcd88ViCYxWiIdcLc4/avwod8\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 8746,
		"path": "../client/assets/FacilitiesCondominios-DYuyeQsd.js"
	},
	"/assets/FacilitiesImobiliarias-BqpX8DTO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f7c-4dZ2njbiD7kbWTV0fbrqd7zLd4E\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 8060,
		"path": "../client/assets/FacilitiesImobiliarias-BqpX8DTO.js"
	},
	"/assets/FacilitiesNav-CrVDnuGc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36a0-MKQ0S/eGUJCsPqcic9rGDmyDmvA\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 13984,
		"path": "../client/assets/FacilitiesNav-CrVDnuGc.js"
	},
	"/assets/FacilitiesPageShell-BVAaTvBf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6d3-r+oum+wBThgzb1rb1iilYYtVAX8\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 1747,
		"path": "../client/assets/FacilitiesPageShell-BVAaTvBf.js"
	},
	"/assets/Fechaduras-BC6iHbKL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b66-iIHbCIZ4lKmeIfDEXk+nUC3Bbbk\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 7014,
		"path": "../client/assets/Fechaduras-BC6iHbKL.js"
	},
	"/assets/Garantia15Anos-uoBUHtr4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"221c-vlIZkaiMRVzyX5zCDt2383/8CeM\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 8732,
		"path": "../client/assets/Garantia15Anos-uoBUHtr4.js"
	},
	"/assets/FurnitureAssemblyPageTemplate-BPeeutXS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2537-xf/Ae30n7ZX+ZvNfdwvvZxwqabE\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 9527,
		"path": "../client/assets/FurnitureAssemblyPageTemplate-BPeeutXS.js"
	},
	"/assets/Garantia30Anos-D7dTNR5N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2234-Z2gGJYTgysZZlj/XfuP5Mba5nUc\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 8756,
		"path": "../client/assets/Garantia30Anos-D7dTNR5N.js"
	},
	"/assets/GarantiaBadge-cFGW9vnm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e4-vTxhqUmHBDfdA5JIwpNs5nS/uAc\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 996,
		"path": "../client/assets/GarantiaBadge-cFGW9vnm.js"
	},
	"/assets/Garantias-CBQdwr7b.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"459a-MRD5dIl5aeElye7zbb/uPc/ljrY\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 17818,
		"path": "../client/assets/Garantias-CBQdwr7b.js"
	},
	"/assets/Guincho-Bg7ApTz4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1451-xonRmsQLjkySxb5wL2DZuLKyhFs\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 5201,
		"path": "../client/assets/Guincho-Bg7ApTz4.js"
	},
	"/assets/Hidraulica-DIEwy9GO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c1c-DKhx2kH/cys3XIiafMOlc47SjQY\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 7196,
		"path": "../client/assets/Hidraulica-DIEwy9GO.js"
	},
	"/assets/HidraulicaLocal-bGzRQ-j8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2884-fTKfZ4wy1/W/E3Ax3B2fYvpt/M4\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 10372,
		"path": "../client/assets/HidraulicaLocal-bGzRQ-j8.js"
	},
	"/assets/HomeFAQ-DP-P4UH0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"abc-3WGLi87C2KMGVoKnAKSNTFQtch0\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 2748,
		"path": "../client/assets/HomeFAQ-DP-P4UH0.js"
	},
	"/assets/Index-Djoj81NB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9c9e-raGDuBqOgENwI4vt/7Yn4GrUNss\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 40094,
		"path": "../client/assets/Index-Djoj81NB.js"
	},
	"/assets/Informatica-FLLUxqa1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10cb-XH58RQ+rscsbEwudmEF2wEZfGgs\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 4299,
		"path": "../client/assets/Informatica-FLLUxqa1.js"
	},
	"/assets/InformaticaClusterLinks-D_0zBhgN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1154-e0+EcpCedZyS6dY0+MbbcNbhFWE\"",
		"mtime": "2026-08-23T05:47:50.410Z",
		"size": 4436,
		"path": "../client/assets/InformaticaClusterLinks-D_0zBhgN.js"
	},
	"/assets/Interfones-CnU6JMiN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1eaf-u/mqTs8UvuUyvB+aB1h70mDLnZs\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 7855,
		"path": "../client/assets/Interfones-CnU6JMiN.js"
	},
	"/assets/InterfonesLocal-Db8Ra1ox.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2723-muQQRW7hVVj+jSIplxTXEIrTgSw\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 10019,
		"path": "../client/assets/InterfonesLocal-Db8Ra1ox.js"
	},
	"/assets/LazyWhatsAppQuizDialog-C9UjvC46.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"975-U0xJpyACtny7rfTLf8A3GRhXwUQ\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 2421,
		"path": "../client/assets/LazyWhatsAppQuizDialog-C9UjvC46.js"
	},
	"/assets/InterfoniaPage-CTkMAqDj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19d-SLifcBPWgjspHyI2BIOJsuQcTLg\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 413,
		"path": "../client/assets/InterfoniaPage-CTkMAqDj.js"
	},
	"/assets/LineChart-ByhxHq6G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b07-l/J3lT/VI9VMW7X7nJijtqgv6Uo\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 11015,
		"path": "../client/assets/LineChart-ByhxHq6G.js"
	},
	"/assets/LocalBusinessSchema-BKRXzKUF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9cd-tJ0+bma3RfpYuehx0pCJeFKRJhk\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 2509,
		"path": "../client/assets/LocalBusinessSchema-BKRXzKUF.js"
	},
	"/assets/LeadMagnetPMOC-D-DvrpnQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c69-SKaE/b/toVQzzjjUjEMKqeUsfQc\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 15465,
		"path": "../client/assets/LeadMagnetPMOC-D-DvrpnQ.js"
	},
	"/assets/LocalServiceGallery-B4z5q3zl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c9b-lBVnjxXqzDNVNPl/AEZqrdEHlcY\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 3227,
		"path": "../client/assets/LocalServiceGallery-B4z5q3zl.js"
	},
	"/assets/LocationCard-82eNWJkW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"503-jgo7RfgRgCF1bX8EpK35K+LC0Bo\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 1283,
		"path": "../client/assets/LocationCard-82eNWJkW.js"
	},
	"/assets/InternalLinkHub-MylO7e3h.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3dd-W1WXUMTvPCau3dsMdAjnu6lsP94\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 989,
		"path": "../client/assets/InternalLinkHub-MylO7e3h.js"
	},
	"/assets/LocationsSection-CKE7r4RE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c00-onSDCuY7oZoHMnP2PHJCpzEXHlU\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 15360,
		"path": "../client/assets/LocationsSection-CKE7r4RE.js"
	},
	"/assets/LocationPageTemplate-BlFEtyZm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8db3-nnA4iRMaKJR6A64DSMxKTYWESOo\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 36275,
		"path": "../client/assets/LocationPageTemplate-BlFEtyZm.js"
	},
	"/assets/ManutencaoPredialCuritiba-D3ud4o12.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d2e-0V/v1hfYbgXKN7XBoNd5o5E1hEk\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 7470,
		"path": "../client/assets/ManutencaoPredialCuritiba-D3ud4o12.js"
	},
	"/assets/MediaRequiredNotice-CYHzjpjL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"64c-yEM7cqpeExz5COPZb7XrF0zffrg\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 1612,
		"path": "../client/assets/MediaRequiredNotice-CYHzjpjL.js"
	},
	"/assets/NeighborhoodPageTemplate-Dwjr2ReA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"27ba-C7StN7ev1wvNlan0Q5IwI8CQU+M\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 10170,
		"path": "../client/assets/NeighborhoodPageTemplate-Dwjr2ReA.js"
	},
	"/assets/MidPriceCTA-Bq-mMcFS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8f0-plgpOPh2eAbXGHCZz0CSnPksJL8\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 2288,
		"path": "../client/assets/MidPriceCTA-Bq-mMcFS.js"
	},
	"/assets/NeighborhoodWhatsAppCTA-Bq5zQ5qK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5ba-Fi3RCnkKqypl6hogWmhnFUBnWEU\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 1466,
		"path": "../client/assets/NeighborhoodWhatsAppCTA-Bq5zQ5qK.js"
	},
	"/assets/NetworkPeripheralsSection-CwJ1n_YQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e40-pQqj/x0ee06TqG48JpVLsHba7Xw\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 3648,
		"path": "../client/assets/NetworkPeripheralsSection-CwJ1n_YQ.js"
	},
	"/assets/OQueEFacilities-Bhd-sOyz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"200c-jf6qigwsPG6PcfhLjWDLNpOxRXM\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 8204,
		"path": "../client/assets/OQueEFacilities-Bhd-sOyz.js"
	},
	"/assets/MaridoDeAluguel-SBSj6jrF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"83f-LLTA1x7/6ryf7tJ7oYDw5qgKpD8\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 2111,
		"path": "../client/assets/MaridoDeAluguel-SBSj6jrF.js"
	},
	"/assets/PageBreadcrumbs-DD37q69r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39f-nuK0kXQXJMMtLfke+8r2UbBVfbs\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 927,
		"path": "../client/assets/PageBreadcrumbs-DD37q69r.js"
	},
	"/assets/Pinhais-BdmfoCK7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39e-JcpoFALuybV6j0UZ26ebczGaVj4\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 926,
		"path": "../client/assets/Pinhais-BdmfoCK7.js"
	},
	"/assets/PageTableOfContents-C9j_57Jj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"738-/yPW/KeINF5PCfaAdLIP1F2M2G8\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 1848,
		"path": "../client/assets/PageTableOfContents-C9j_57Jj.js"
	},
	"/assets/Pintura-2JhySzHX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d04-Km0OAVtzVSB/8h6qIFImdNQz7fY\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 3332,
		"path": "../client/assets/Pintura-2JhySzHX.js"
	},
	"/assets/Precos-CFYA8EUn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"381a-3o2TiBhDO113R/dCKwoIqiop5NM\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 14362,
		"path": "../client/assets/Precos-CFYA8EUn.js"
	},
	"/assets/PrecisoTecnicoBanner-OtlA2tzA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa6-Zjzj6sHyTDBbtziynY1j+qpKbLU\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 4006,
		"path": "../client/assets/PrecisoTecnicoBanner-OtlA2tzA.js"
	},
	"/assets/PremiumRepairPageTemplate-DcpiQWbD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2482-YRAsFbVwAFgD7AAczkSlKX3VpYs\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 9346,
		"path": "../client/assets/PremiumRepairPageTemplate-DcpiQWbD.js"
	},
	"/assets/PriceWhatsAppCTA-DRhDvE_s.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"828-odYuB+Lwcb//IauIKla6j8fapFQ\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 2088,
		"path": "../client/assets/PriceWhatsAppCTA-DRhDvE_s.js"
	},
	"/assets/PriceDisclaimer-DI53Fv-R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c5-IUdKyQMHN3lUQ03RG4S2BhV+cD4\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 453,
		"path": "../client/assets/PriceDisclaimer-DI53Fv-R.js"
	},
	"/assets/ProblemSignals-DxHBt5oc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"191d-+VIqj7f8iEA9D1GDbzW6hoa3lvo\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 6429,
		"path": "../client/assets/ProblemSignals-DxHBt5oc.js"
	},
	"/assets/QuizPhotoThumb-BozOZeHG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4bb-tREmqXhTTp/JeE1XwVYbqb/F/dI\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 1211,
		"path": "../client/assets/QuizPhotoThumb-BozOZeHG.js"
	},
	"/assets/PriceSection-D_9OnXkB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b81-TQEfYVBbFNsG4LYWe7+Qoxguw9g\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 2945,
		"path": "../client/assets/PriceSection-D_9OnXkB.js"
	},
	"/assets/ReparoMacBookCuritiba-DULTeHuB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc-0wo3+lA1xbaCb8Yhu977HB2jfTc\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 204,
		"path": "../client/assets/ReparoMacBookCuritiba-DULTeHuB.js"
	},
	"/assets/SaoJoseDosPinhais-DWQQi7A9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"402-aeiY9A2aKcROGgLAgNeeBgHMx6w\"",
		"mtime": "2026-08-23T05:47:50.411Z",
		"size": 1026,
		"path": "../client/assets/SaoJoseDosPinhais-DWQQi7A9.js"
	},
	"/assets/ServiceLocationPageTemplate-BrJCZopz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6b14-HWaJhI+MEf8VK0PxyKgU/p8otZ0\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 27412,
		"path": "../client/assets/ServiceLocationPageTemplate-BrJCZopz.js"
	},
	"/assets/ServiceAreaMapCuritiba-DeLRCmw5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"178a-h7ld+RpH7LuhGA5tYBgezuSoN8U\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 6026,
		"path": "../client/assets/ServiceAreaMapCuritiba-DeLRCmw5.js"
	},
	"/assets/ServiceOrderForm--GLcmLVC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c6e-u7VgRGoUCUz2Q6GIq2GWmXf4LDg\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 19566,
		"path": "../client/assets/ServiceOrderForm--GLcmLVC.js"
	},
	"/assets/ServicesSection-DbpBkApq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17ef-Wc20roafkdBVJTK6XmfUN4+ROu4\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 6127,
		"path": "../client/assets/ServicesSection-DbpBkApq.js"
	},
	"/assets/ServicePageTemplate-CbyJ0MX1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ad5-JhpVM2zRkdIEMCXPVgzJ4fwgOxU\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 19157,
		"path": "../client/assets/ServicePageTemplate-CbyJ0MX1.js"
	},
	"/assets/Servicos-DNm7mxZR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fca-LDIYlHAxZi4qY+ywxDvl3athzNc\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 8138,
		"path": "../client/assets/Servicos-DNm7mxZR.js"
	},
	"/assets/SiloLocalTemplate-Dv2qzKgD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e47-N4VFw145QnAlDOu+E7CrR37RwQo\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 7751,
		"path": "../client/assets/SiloLocalTemplate-Dv2qzKgD.js"
	},
	"/assets/SitemapStatusPanel-DjSkILSV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1927-gf05vW+/TjGQETJnQYTHlwXBKJY\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 6439,
		"path": "../client/assets/SitemapStatusPanel-DjSkILSV.js"
	},
	"/assets/SocialProofNotifications-BQoI26qp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10e0-hMk1Jwxco3WCzEebkGPWC4uMwJs\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 4320,
		"path": "../client/assets/SocialProofNotifications-BQoI26qp.js"
	},
	"/assets/SupportModelComparison-CQ5SR_cR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"33b-eMBZYF4pGnO+n6B3ke7MphODOqs\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 827,
		"path": "../client/assets/SupportModelComparison-CQ5SR_cR.js"
	},
	"/assets/TabelaPrecos-B2SbmTtL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21ea-4f+v2vfxJxy2SW3fEfa8CQnuoxw\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 8682,
		"path": "../client/assets/TabelaPrecos-B2SbmTtL.js"
	},
	"/assets/ThirdPartyLimits-Dq66zJb6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a6-T31d/5vZQQNC09EPRd0ZCQy7mZY\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 1446,
		"path": "../client/assets/ThirdPartyLimits-Dq66zJb6.js"
	},
	"/assets/TecnicosBairro-Bgh2MVYF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"287c-CeJO5XlurNY7PTebJ8wijLQwwK0\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 10364,
		"path": "../client/assets/TecnicosBairro-Bgh2MVYF.js"
	},
	"/assets/Testimonials-COv5NeJ1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2755-Ka8gqQCHT0gr+DBbaQp2VqRQrJ8\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 10069,
		"path": "../client/assets/Testimonials-COv5NeJ1.js"
	},
	"/assets/TopServicesByCitySection-CKuAoEuU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"abd-ZVPvrKjCN1VNoZUtlY4mWlKBFZo\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 2749,
		"path": "../client/assets/TopServicesByCitySection-CKuAoEuU.js"
	},
	"/assets/TrustStrip-BI_7Wd2j.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"399-vCEyKlymjgDC9YXwbB55e3dwMRw\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 921,
		"path": "../client/assets/TrustStrip-BI_7Wd2j.js"
	},
	"/assets/VideoGameQuizDialog-DR7TH8b2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"109c-WJ8WoZNquh4DZ2y9VlOYgHokW/s\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 4252,
		"path": "../client/assets/VideoGameQuizDialog-DR7TH8b2.js"
	},
	"/assets/WhatsAppFloat-EanQqleG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"698-MknKbXOK4Lt+Qx9RY/d2WUfWphA\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 1688,
		"path": "../client/assets/WhatsAppFloat-EanQqleG.js"
	},
	"/assets/TrocaTelaTVCuritiba-Ctaoqqv1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1baf-OxhCf82rhnKSLp/W/oVcY1BqPzo\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 7087,
		"path": "../client/assets/TrocaTelaTVCuritiba-Ctaoqqv1.js"
	},
	"/assets/WhatsAppQuizDialog-s27AmaMo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f2b5-yy4kp2WRHOSq9YLAjPGjJxQxPl0\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 62133,
		"path": "../client/assets/WhatsAppQuizDialog-s27AmaMo.js"
	},
	"/assets/ZeladoriaPredialCuritiba-DrkUsZkK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19a6-hgD2/r/opVm8zUV4PypGwQM7AO0\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 6566,
		"path": "../client/assets/ZeladoriaPredialCuritiba-DrkUsZkK.js"
	},
	"/assets/_._lovable.oauth.consent-CN3CXcgl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a18-9c8sPqH8B2B7zgyE/ThyGTPv1d0\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 2584,
		"path": "../client/assets/_._lovable.oauth.consent-CN3CXcgl.js"
	},
	"/assets/WhyChooseUs-CCog8CL5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c85-ayj7pNJeRiAAZpc8aN6ZoY/73u0\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 3205,
		"path": "../client/assets/WhyChooseUs-CCog8CL5.js"
	},
	"/assets/_bairro-DKf0t4qu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"689-4Nhc/An2Ea5Iz1K84NSr8Vm4Fj8\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 1673,
		"path": "../client/assets/_bairro-DKf0t4qu.js"
	},
	"/assets/_bairro-f19-_ZlA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6d7-MtzM7gAEujvVRcDoq6qpKD6m4Rw\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 1751,
		"path": "../client/assets/_bairro-f19-_ZlA.js"
	},
	"/assets/TrocaTelaTVCidade-Bft2tZFx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"614-J/rW2OCw9j3RYdvMNVqeBCD+Fkg\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 1556,
		"path": "../client/assets/TrocaTelaTVCidade-Bft2tZFx.js"
	},
	"/assets/_bairroCidadeSlug-DJgB4eUW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-QVEB41sda79onp83Newrg/TyYlY\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 75,
		"path": "../client/assets/_bairroCidadeSlug-DJgB4eUW.js"
	},
	"/assets/TrocaHDSSDConsole-DrEZCZcS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"52d1-c1OTXpXTgiy5kxyET0uEXPuJOJg\"",
		"mtime": "2026-08-23T05:47:50.412Z",
		"size": 21201,
		"path": "../client/assets/TrocaHDSSDConsole-DrEZCZcS.js"
	},
	"/assets/_bairroSlug-BbgiHG6M.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10f6-YvVEAVdUc5bMdfrEWZNwGvY8xHk\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 4342,
		"path": "../client/assets/_bairroSlug-BbgiHG6M.js"
	},
	"/assets/_categorySlug-CxwY8VAh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41-Pbg3vHuI0AnjkaMkkO6qm6RrJcQ\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 65,
		"path": "../client/assets/_categorySlug-CxwY8VAh.js"
	},
	"/assets/_bairroSlug-BoFWXL4X.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-yH9y9OaDxaZ/8l/sutUoEndCQG4\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 76,
		"path": "../client/assets/_bairroSlug-BoFWXL4X.js"
	},
	"/assets/_cidadeSlug-CxwY8VAh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41-Pbg3vHuI0AnjkaMkkO6qm6RrJcQ\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 65,
		"path": "../client/assets/_cidadeSlug-CxwY8VAh.js"
	},
	"/assets/_bairroSlug-sUDcwlav.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-fvF2jxq5WRRTu6UOyWjo9E+03Bk\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 76,
		"path": "../client/assets/_bairroSlug-sUDcwlav.js"
	},
	"/assets/_citySlug-BoFWXL4X.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-yH9y9OaDxaZ/8l/sutUoEndCQG4\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 76,
		"path": "../client/assets/_citySlug-BoFWXL4X.js"
	},
	"/assets/_bairroSlug-Cenc7IV9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"457d-tT6v86KSID/5CQroMriJOLlehaQ\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 17789,
		"path": "../client/assets/_bairroSlug-Cenc7IV9.js"
	},
	"/assets/_citySlug-sUDcwlav.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-fvF2jxq5WRRTu6UOyWjo9E+03Bk\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 76,
		"path": "../client/assets/_citySlug-sUDcwlav.js"
	},
	"/assets/_slug-3Zk-3q5Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ad8-BsiOArhs/oF5eg8gnMIdbE7qKVw\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 6872,
		"path": "../client/assets/_slug-3Zk-3q5Q.js"
	},
	"/assets/_slug-B4rcw3yI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f9e-uSaeJ3r7JWti/6ff8Fo3W5RQwCk\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 8094,
		"path": "../client/assets/_slug-B4rcw3yI.js"
	},
	"/assets/_slug-Cx-U7yGJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45-j3jFWJscNp+WG8GvsgodpCNwG2s\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 69,
		"path": "../client/assets/_slug-Cx-U7yGJ.js"
	},
	"/assets/_slug-Cz1xQVoX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-bvgLQCJyzeit7Ozz9n4Uu4mOtd8\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 80,
		"path": "../client/assets/_slug-Cz1xQVoX.js"
	},
	"/assets/_slug-Cz8HPIc_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"51-i2kKc3hv34NNSSEQPEHbbbfMe2k\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 81,
		"path": "../client/assets/_slug-Cz8HPIc_.js"
	},
	"/assets/_slug-DZVwyg7a.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1047-ky0Jp8HZqLMsBGjFocDotSdKHhU\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 4167,
		"path": "../client/assets/_slug-DZVwyg7a.js"
	},
	"/assets/_slug-ndSxp1UI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e-xmk8CvvAh/T5bGac6rIzXVgAXuc\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 78,
		"path": "../client/assets/_slug-ndSxp1UI.js"
	},
	"/assets/abrir-chamado-DzvVF17-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"46-clY5lkFyBYw/s+Zz7MlbAvo0e48\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 70,
		"path": "../client/assets/abrir-chamado-DzvVF17-.js"
	},
	"/assets/accordion-CvGfvE7D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c62-5vy7J7DY0mnVgX299SwhIdWq6fg\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 7266,
		"path": "../client/assets/accordion-CvGfvE7D.js"
	},
	"/assets/_slug-DF5jQjr-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2279-uzqzyky688t0IYhsSiFpQdAQA/8\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 8825,
		"path": "../client/assets/_slug-DF5jQjr-.js"
	},
	"/assets/addressHistory-c9juJ2aR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"684-c96b+bvf9QoZO875djUhe4qFKes\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 1668,
		"path": "../client/assets/addressHistory-c9juJ2aR.js"
	},
	"/assets/acompanhar-os-BtYYRfqp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"27c5-xzkDYfnibO7wGgJlcPK1E2VhHyA\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 10181,
		"path": "../client/assets/acompanhar-os-BtYYRfqp.js"
	},
	"/assets/afonso-pena-sao-jose-B4_apxpi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2e5-OxLcXSbeVm6tjtXHTXroNXx235w\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 741,
		"path": "../client/assets/afonso-pena-sao-jose-B4_apxpi.js"
	},
	"/assets/air-vent-CGEogicb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"155-h2UQu3m52KWW4xXJk0f91eOLtrw\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 341,
		"path": "../client/assets/air-vent-CGEogicb.js"
	},
	"/assets/agua-verde-curitiba-Dj47tEal.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb-c4BbIt2XUsrb6rCAuJhqHlypVkY\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 699,
		"path": "../client/assets/agua-verde-curitiba-Dj47tEal.js"
	},
	"/assets/alarmes-Df3nNRzQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d-PRw/18nZI63VbWr7/NE73lKJcDM\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 77,
		"path": "../client/assets/alarmes-Df3nNRzQ.js"
	},
	"/assets/ajuda-urgente-cLcjopKo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2345-6NnaxsyIfYj18XAAsVniuqL41jM\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 9029,
		"path": "../client/assets/ajuda-urgente-cLcjopKo.js"
	},
	"/assets/alarmes-__citySlug_-Df3nNRzQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d-PRw/18nZI63VbWr7/NE73lKJcDM\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 77,
		"path": "../client/assets/alarmes-__citySlug_-Df3nNRzQ.js"
	},
	"/assets/alarmes-pilar-CJafxEMS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c51-5tls7Fi98IdEXBsHN5/wqpGpaf0\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 3153,
		"path": "../client/assets/alarmes-pilar-CJafxEMS.js"
	},
	"/assets/admin-eQHd6olz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d760-6fdtMhTwcHwIn55yW0s9Feh62dQ\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 55136,
		"path": "../client/assets/admin-eQHd6olz.js"
	},
	"/assets/analytics-conversao-C0D4zyxE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2032-vcWUlyMb4M1/4tMg1iowOE/hOsA\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 8242,
		"path": "../client/assets/analytics-conversao-C0D4zyxE.js"
	},
	"/assets/antiSpam-DeffJGyo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2dc-MiN57I48CStjnPpk7gVBdRNibmw\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 732,
		"path": "../client/assets/antiSpam-DeffJGyo.js"
	},
	"/assets/alto-padrao-DyU0mnnJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"51-Kjv+AA0S1ycQiiRk0ZTXwc5D99c\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 81,
		"path": "../client/assets/alto-padrao-DyU0mnnJ.js"
	},
	"/assets/ar-condicionado-Dbg6bUnz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-U9AT+9UO9xqm67WKm0phE5+YzWE\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 75,
		"path": "../client/assets/ar-condicionado-Dbg6bUnz.js"
	},
	"/assets/agendar-diagnostico-DOVCylyH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14e23-OJLkQt8oJAlV9WJ2881C2mHbsuc\"",
		"mtime": "2026-08-23T05:47:50.413Z",
		"size": 85539,
		"path": "../client/assets/agendar-diagnostico-DOVCylyH.js"
	},
	"/assets/araucaria-CDqTpaai.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"46-ThE8BMSfThXYyabfu+gHScxUO/M\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 70,
		"path": "../client/assets/araucaria-CDqTpaai.js"
	},
	"/assets/areas-atendidas-BxmvdZMt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"31a5-B3f3C1WtOCXZlw1911T9gGkW7Fw\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 12709,
		"path": "../client/assets/areas-atendidas-BxmvdZMt.js"
	},
	"/assets/areaLinks-CNzKpKRt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44f-nLE4JcJoVM7AcNge0A/TRHFcytM\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 1103,
		"path": "../client/assets/areaLinks-CNzKpKRt.js"
	},
	"/assets/armchair-C6RwRcDk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16c-GEX4bCfx21f5ox5BgFAI3/nHjFk\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 364,
		"path": "../client/assets/armchair-C6RwRcDk.js"
	},
	"/assets/arrow-right-BAISyOlv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-1PPaEPmHOQuCbGCnkPSnavec8ik\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 165,
		"path": "../client/assets/arrow-right-BAISyOlv.js"
	},
	"/assets/arrow-left-jlVBZl-3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-tg6gMVb7om0Htt6KS6lNYdQewYc\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 165,
		"path": "../client/assets/arrow-left-jlVBZl-3.js"
	},
	"/assets/article-assets-Dr6Q9GAr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e8b-G4CDuUGPng7ff7IYQEGFYH2zBDA\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 7819,
		"path": "../client/assets/article-assets-Dr6Q9GAr.js"
	},
	"/assets/assistencia-premium-DYObvcWg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f-TqfUQ298q4+sXzv45rFmoOSY7Co\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 79,
		"path": "../client/assets/assistencia-premium-DYObvcWg.js"
	},
	"/assets/assistencia-premium-Cp2mQcI_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40-V2NR+taKkiyX9yvN00tQWKp4Upk\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 64,
		"path": "../client/assets/assistencia-premium-Cp2mQcI_.js"
	},
	"/assets/assistencia-tecnica-DPY5n5H0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f-in5se9YA8mD/SQWd6q+GFjJlOX8\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 79,
		"path": "../client/assets/assistencia-tecnica-DPY5n5H0.js"
	},
	"/assets/assistencia-tecnica-BBJCIo67.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40-QsseifU563ia/uDupwZdZhqU2l0\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 64,
		"path": "../client/assets/assistencia-tecnica-BBJCIo67.js"
	},
	"/assets/assistencia-tecnica-campo-largo-CbQbLifT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40d-eC0fvtpgLgiXDypJ8WVEcVqYiME\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 1037,
		"path": "../client/assets/assistencia-tecnica-campo-largo-CbQbLifT.js"
	},
	"/assets/assistencia-premium-DIJhOkvG.jpg": {
		"type": "image/jpeg",
		"etag": "\"14feb-rzCyByjg249aLehMiYPIe37ITHg\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 85995,
		"path": "../client/assets/assistencia-premium-DIJhOkvG.jpg"
	},
	"/assets/assistencia-tecnica-colombo-_Sotn_9t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ee-LSaq4AanyKQCR292hVAmA/HSzVg\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 1006,
		"path": "../client/assets/assistencia-tecnica-colombo-_Sotn_9t.js"
	},
	"/assets/assistencia-tecnica-pinhais-Bq2khlos.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ee-kMx53K02VKzX4KRa+P4QdDDKzyo\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 1006,
		"path": "../client/assets/assistencia-tecnica-pinhais-Bq2khlos.js"
	},
	"/assets/assistencia-tecnica-empresas-curitiba-CCtjxdjS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6837-LWDs9h/Nma0ysojZovnVj0TnI8Y\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 26679,
		"path": "../client/assets/assistencia-tecnica-empresas-curitiba-CCtjxdjS.js"
	},
	"/assets/assistencia-tecnica-sao-jose-dos-pinhais-BYkYqKyd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"454-6ZL3S4+RckZD6paQMlP4gjT6/NQ\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 1108,
		"path": "../client/assets/assistencia-tecnica-sao-jose-dos-pinhais-BYkYqKyd.js"
	},
	"/assets/atendimento-remoto-CHAqBvuz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4bde-wPXMfg+VzzIdu9Bb7uEkAdeNOOc\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 19422,
		"path": "../client/assets/atendimento-remoto-CHAqBvuz.js"
	},
	"/assets/avaliar-BJ-5ka-l.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20ed-okS030zr02291xMKCO3H+F5ByMw\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 8429,
		"path": "../client/assets/avaliar-BJ-5ka-l.js"
	},
	"/assets/auth-NJaXefbk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f62-OCcSHuZIlFk5R7Rz2IH0FtwVh6k\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 3938,
		"path": "../client/assets/auth-NJaXefbk.js"
	},
	"/assets/audioRepair-B1H6QSB7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a24-YYP1MtqUgQs12SqOL/EnDbkbK6w\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 23076,
		"path": "../client/assets/audioRepair-B1H6QSB7.js"
	},
	"/assets/assistencia-tecnica-E1pPC9ET.jpg": {
		"type": "image/jpeg",
		"etag": "\"9590-DppLKnZcooRUqargaPEB5Ked0mo\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 38288,
		"path": "../client/assets/assistencia-tecnica-E1pPC9ET.jpg"
	},
	"/assets/backup-dados-B5ywpJZY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4500-lKXikMnrAyExCLFCvkNuyS0x37s\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 17664,
		"path": "../client/assets/backup-dados-B5ywpJZY.js"
	},
	"/assets/assistencia-tecnica-araucaria-DvdWMA2m.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"400-1tWoelYLrkbchPW8YaNgQHyD4Sc\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 1024,
		"path": "../client/assets/assistencia-tecnica-araucaria-DvdWMA2m.js"
	},
	"/assets/assistencia-tecnica-curitiba-a4-HERa3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c28-ui3MN6PbnDxzmc1j5Trgvhh2InE\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 3112,
		"path": "../client/assets/assistencia-tecnica-curitiba-a4-HERa3.js"
	},
	"/assets/badge-D29jTmHP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"341-HHPBAil8iJobAif2VTph7oFIoYw\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 833,
		"path": "../client/assets/badge-D29jTmHP.js"
	},
	"/assets/badge-check-BC46FsNw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13c-qAFFl33swPE600ZZzPwlhAI/FHg\"",
		"mtime": "2026-08-23T05:47:50.414Z",
		"size": 316,
		"path": "../client/assets/badge-check-BC46FsNw.js"
	},
	"/assets/badge-dollar-sign-CopXm8d1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"182-ib7hATbbBhmNs/fPDsvWJCQDC08\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 386,
		"path": "../client/assets/badge-dollar-sign-CopXm8d1.js"
	},
	"/assets/bairroMatch-CVCpzibF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"317-whhRxilviwSYgTP459r1qh0oNyQ\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 791,
		"path": "../client/assets/bairroMatch-CVCpzibF.js"
	},
	"/assets/bell-ring-D8io1O8G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18d-8wGQpXpr4z0avov6jv0zMKwuml0\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 397,
		"path": "../client/assets/bell-ring-D8io1O8G.js"
	},
	"/assets/blog-CxwY8VAh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41-Pbg3vHuI0AnjkaMkkO6qm6RrJcQ\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 65,
		"path": "../client/assets/blog-CxwY8VAh.js"
	},
	"/assets/boqueirao-curitiba-C0I-5EpL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c5-ruIHIWsXDRZrd5ZYE4SpTCtgB5c\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 709,
		"path": "../client/assets/boqueirao-curitiba-C0I-5EpL.js"
	},
	"/assets/browser-Bg25_sDh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5bb5-e3s3wmPUZJZZ3aI9OoV3R4Ssaho\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 23477,
		"path": "../client/assets/browser-Bg25_sDh.js"
	},
	"/assets/bairros-atendidos-Fjtfp3i9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d-jY9Z1XXpMaaJKEYg+Uut4NS7kec\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 77,
		"path": "../client/assets/bairros-atendidos-Fjtfp3i9.js"
	},
	"/assets/cadastro-prestador-_RAwmCVZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"382b-HVtbhOxq/p43Wn7pJhZr1zJ7u/k\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 14379,
		"path": "../client/assets/cadastro-prestador-_RAwmCVZ.js"
	},
	"/assets/cajuru-curitiba-CsY0-jD4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b6-Rqt999xRzJlzTbrRtyh73t7HQaM\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 694,
		"path": "../client/assets/cajuru-curitiba-CsY0-jD4.js"
	},
	"/assets/button-DCSCMwIr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6af-MCYuX2xibSRMQlyAs5T22qBNOtg\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 1711,
		"path": "../client/assets/button-DCSCMwIr.js"
	},
	"/assets/buscar-DxiHyTPt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2898-Myh8L+l3X5RObDtFGkM7CD/6qWY\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 10392,
		"path": "../client/assets/buscar-DxiHyTPt.js"
	},
	"/assets/calculator-BSZRQCXF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"212-YNdMF4c/w0w/P+1iCpoNBsYzPmQ\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 530,
		"path": "../client/assets/calculator-BSZRQCXF.js"
	},
	"/assets/calendar-clock-BiczearJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17a-2QJA74I5rUVLtzwXv+Eon9Kz824\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 378,
		"path": "../client/assets/calendar-clock-BiczearJ.js"
	},
	"/assets/capitaisBrasil-CzTcbAm8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53b-yiXkZgHPtjOsh9+mHhFoNUvHxgc\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 1339,
		"path": "../client/assets/capitaisBrasil-CzTcbAm8.js"
	},
	"/assets/card-igGMneAL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"451-XOqg0bBPOO4kYjgSz0pGsscaGJg\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 1105,
		"path": "../client/assets/card-igGMneAL.js"
	},
	"/assets/casesByService-CFXHN3fI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f1-22K+fzEH/DhqlvS8m2DbhtbMyxk\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 497,
		"path": "../client/assets/casesByService-CFXHN3fI.js"
	},
	"/assets/cases-DdjHxR4v.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4a-L0V3jVuwHoifs/+BJmtNbDK+IGQ\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 74,
		"path": "../client/assets/cases-DdjHxR4v.js"
	},
	"/assets/cases-b2b-JTrxoyrC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21ff-j2xRu0cC5kWvEq5waCJMl9jBA0Y\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 8703,
		"path": "../client/assets/cases-b2b-JTrxoyrC.js"
	},
	"/assets/boa-vista-curitiba-Dir6K-Zn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b4-E4LvGqjb0YywMOo4npNh/aiMWBI\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 692,
		"path": "../client/assets/boa-vista-curitiba-Dir6K-Zn.js"
	},
	"/assets/casesPrediais-BZMpJOYn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d49-stUGM6CGGUPMBVqeOH2x9mKHy54\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 7497,
		"path": "../client/assets/casesPrediais-BZMpJOYn.js"
	},
	"/assets/batel-curitiba-Cjs1lM1i.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b2-nvzvD5tGBsIZGLyon1Wm77iMiyo\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 690,
		"path": "../client/assets/batel-curitiba-Cjs1lM1i.js"
	},
	"/assets/campo-largo-BueVmdqk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-RNWB88aANPlaZGlS2VIZE3n3hj4\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 71,
		"path": "../client/assets/campo-largo-BueVmdqk.js"
	},
	"/assets/calendar-ClFnioNn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"101-TGXL5OlX72N73R5JdZBK3SKS7RA\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 257,
		"path": "../client/assets/calendar-ClFnioNn.js"
	},
	"/assets/centro-araucaria-Bs6z-8-l.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c1-/IjzEgfYZm8cuXkm/glS49Fs22I\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 705,
		"path": "../client/assets/centro-araucaria-Bs6z-8-l.js"
	},
	"/assets/centro-campo-largo-cwwh2P8i.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c8-CFgOx6cOGzQ6CfS9gtP/kcTq6zo\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 712,
		"path": "../client/assets/centro-campo-largo-cwwh2P8i.js"
	},
	"/assets/centro-colombo-BYcHt4cq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b4-3Y6auRESGNf00ma+QBp2LIWSHMQ\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 692,
		"path": "../client/assets/centro-colombo-BYcHt4cq.js"
	},
	"/assets/centro-curitiba-Dhz9z6DU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b9-bNs57+adQQyrF/60QYUPhezZkwY\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 697,
		"path": "../client/assets/centro-curitiba-Dhz9z6DU.js"
	},
	"/assets/cftv-D3D2G0Li.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41-aYMBnEZQaxS9jDAR+DjLypdXfwE\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 65,
		"path": "../client/assets/cftv-D3D2G0Li.js"
	},
	"/assets/centro-sao-jose-CUbK-ONM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2de-tpP9iO9PWyMDzBCJfy7Fef6/v1Y\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 734,
		"path": "../client/assets/centro-sao-jose-CUbK-ONM.js"
	},
	"/assets/centro-pinhais-xwS3W2Z6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b4-rSNW1b/PuQ5PKWf5O8X5YzdpbDk\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 692,
		"path": "../client/assets/centro-pinhais-xwS3W2Z6.js"
	},
	"/assets/cftv-colombo-C9gMBgx5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"395-jHXrKXXMoJT2Muwvp4t5tP069p8\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 917,
		"path": "../client/assets/cftv-colombo-C9gMBgx5.js"
	},
	"/assets/cftv-araucaria-BHCSGffj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a7-Zco3YfduKR/4Ni4HAeKnNmDKJPs\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 935,
		"path": "../client/assets/cftv-araucaria-BHCSGffj.js"
	},
	"/assets/cftv-campo-largo-hoVfk1lC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b4-4yhMLlyxd8b52dOFoV2MnrDRlqU\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 948,
		"path": "../client/assets/cftv-campo-largo-hoVfk1lC.js"
	},
	"/assets/cftv-curitiba-CD4nDUIU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39c-NQIfgZwzChRBOCDpQwpGIBBM240\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 924,
		"path": "../client/assets/cftv-curitiba-CD4nDUIU.js"
	},
	"/assets/cftv-pinhais-B7IhBq45.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"395-4KRMRUzW6ttxtw8PUaaLhrffdF4\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 917,
		"path": "../client/assets/cftv-pinhais-B7IhBq45.js"
	},
	"/assets/cftv-edFGnk3x.jpg": {
		"type": "image/jpeg",
		"etag": "\"79ed-7SMOeV1/PEH9ioodb98SmeYMp7E\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 31213,
		"path": "../client/assets/cftv-edFGnk3x.jpg"
	},
	"/assets/cftv-sao-jose-dos-pinhais-RJL_aI0H.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d4-100Uyuub3F9+ZNaCt1ljSdtTjRQ\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 980,
		"path": "../client/assets/cftv-sao-jose-dos-pinhais-RJL_aI0H.js"
	},
	"/assets/chamado-recebido-Ah0c5Dcb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1193-KV2KG/CgNeCQwru57EP7b9yF06c\"",
		"mtime": "2026-08-23T05:47:50.415Z",
		"size": 4499,
		"path": "../client/assets/chamado-recebido-Ah0c5Dcb.js"
	},
	"/assets/chart-column-0OUErSyu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fb-4tzxHgphZGwtg7+DQnsXOWWPBOw\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 251,
		"path": "../client/assets/chart-column-0OUErSyu.js"
	},
	"/assets/checkbox-CjdaV1Ko.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11ee-ITNHr5dXXdaGzeP0U7yqU2n9csM\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 4590,
		"path": "../client/assets/checkbox-CjdaV1Ko.js"
	},
	"/assets/checklist-pmoc-w1ZmoRtY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-2zIQ6EW91dx1ABhBxu7hpWGVIEc\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 75,
		"path": "../client/assets/checklist-pmoc-w1ZmoRtY.js"
	},
	"/assets/chevron-left-uypiTO90.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"82-SgJ+gOShxtUGRPyazoV6LSI314U\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 130,
		"path": "../client/assets/chevron-left-uypiTO90.js"
	},
	"/assets/chevron-right-CD5abmsM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"82-Dr4CwM6CV3FKYwFuWuypM4Q+NvI\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 130,
		"path": "../client/assets/chevron-right-CD5abmsM.js"
	},
	"/assets/chevron-up-BIVdwRaA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"80-60C7qm2Mgn4PXyiQC5oJ/fsx+D4\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 128,
		"path": "../client/assets/chevron-up-BIVdwRaA.js"
	},
	"/assets/cidades-atendidas-8kaPOJA8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d-ynQaMcEfw8FoY1fbe464UqWZhXs\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 77,
		"path": "../client/assets/cidades-atendidas-8kaPOJA8.js"
	},
	"/assets/cidadesAtendidas-Dhc1UUrj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1390-a52TpwKCdpzoQX0CiJZojuQpXr0\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 5008,
		"path": "../client/assets/cidadesAtendidas-Dhc1UUrj.js"
	},
	"/assets/circle-alert-BNcN97N9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa-NALI7ntAEgx2cnSp7GqJAyIC8TI\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 250,
		"path": "../client/assets/circle-alert-BNcN97N9.js"
	},
	"/assets/circle-check-C6VETZJi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b2-ahdV6RhOue1kuXcDsTpyUAyka58\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 178,
		"path": "../client/assets/circle-check-C6VETZJi.js"
	},
	"/assets/circle-question-mark-BtxhcQ4C.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f8-4esnHPXEJjjhiTBqDR2V8nFxT2o\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 248,
		"path": "../client/assets/circle-question-mark-BtxhcQ4C.js"
	},
	"/assets/circle-x-CE8MQikB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cf-Sv1prRptaSCpIC0NDu0mwfRzTJI\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 207,
		"path": "../client/assets/circle-x-CE8MQikB.js"
	},
	"/assets/clipboard-check-CrBXdjOf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"130-X/5V34TJLaTQobpINe9WkNa4uRs\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 304,
		"path": "../client/assets/clipboard-check-CrBXdjOf.js"
	},
	"/assets/colombo-0CUs107n.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-KlKGC3aSvSjw6Ac2MHj/XTXAkCk\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 68,
		"path": "../client/assets/colombo-0CUs107n.js"
	},
	"/assets/clipboard-list-BSOdGpPo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19b-/w1NWGo3jDVykMjYUg8dooBgHkk\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 411,
		"path": "../client/assets/clipboard-list-BSOdGpPo.js"
	},
	"/assets/como-avaliar-KtKgsKKE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a24-ID6B3Rg9th6kypWkq8pwY8UWGRU\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 6692,
		"path": "../client/assets/como-avaliar-KtKgsKKE.js"
	},
	"/assets/como-escolher-tecnico-preco-prazo-CqpWRqK-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"274c-y0iQGSzy6UqrmAnC+fo8GPX0okY\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 10060,
		"path": "../client/assets/como-escolher-tecnico-preco-prazo-CqpWRqK-.js"
	},
	"/assets/como-funciona-DoYJCM6T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ee8-tM5STDbia1AumvfwVPuyxuDqDug\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 7912,
		"path": "../client/assets/como-funciona-DoYJCM6T.js"
	},
	"/assets/como-funciona-dT12s4ij.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e05-jkTO00KnIyHFm/9IldY1w7GFUO0\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 7685,
		"path": "../client/assets/como-funciona-dT12s4ij.js"
	},
	"/assets/como-escolher-uma-workstation-D_qYY2Xg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2760-u79REOHTMT6j6ERdS/oQdXRHdFM\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 10080,
		"path": "../client/assets/como-escolher-uma-workstation-D_qYY2Xg.js"
	},
	"/assets/computador-lento-CS19do_D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c42-iNNAw/f6w3W9ixtWxKcOJRp48fY\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 11330,
		"path": "../client/assets/computador-lento-CS19do_D.js"
	},
	"/assets/condominios-Dh8qNa1B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"52-0Zh+J5Q8l9fYHqoXiBQv207whcU\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 82,
		"path": "../client/assets/condominios-Dh8qNa1B.js"
	},
	"/assets/comunidade-BfuSn86s.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-w+gOpPJ+fBsPKn9WRX/W60CD3sE\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 71,
		"path": "../client/assets/comunidade-BfuSn86s.js"
	},
	"/assets/configuracao-wifi-colombo-CFztbkH8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58-ZZsIWsrN4pYSIw7BnOCV/R1Y8qE\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 88,
		"path": "../client/assets/configuracao-wifi-colombo-CFztbkH8.js"
	},
	"/assets/configuracao-wifi-curitiba-_cfC61ra.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a-H+Szo2LG5d81E4La6+UCi6kyAls\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 90,
		"path": "../client/assets/configuracao-wifi-curitiba-_cfC61ra.js"
	},
	"/assets/configuracao-wifi-pinhais-CFztbkH8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58-ZZsIWsrN4pYSIw7BnOCV/R1Y8qE\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 88,
		"path": "../client/assets/configuracao-wifi-pinhais-CFztbkH8.js"
	},
	"/assets/client-BJ90SyZJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3305e-SjLMTR4tBOgFMB3yu0uIba+JM6E\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 208990,
		"path": "../client/assets/client-BJ90SyZJ.js"
	},
	"/assets/configuracao-wifi-sao-jose-dos-pinhais-CFztbkH8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58-ZZsIWsrN4pYSIw7BnOCV/R1Y8qE\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 88,
		"path": "../client/assets/configuracao-wifi-sao-jose-dos-pinhais-CFztbkH8.js"
	},
	"/assets/conserto-amplificador-mRl5P4Ac.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-lfJN98edQUrzdWDe2nRNPtuXCdM\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 237,
		"path": "../client/assets/conserto-amplificador-mRl5P4Ac.js"
	},
	"/assets/conserto-ar-condicionado-B0AdDFbU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43e-IIvRXC+crGU1eOyeLshw+oZ24fw\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 1086,
		"path": "../client/assets/conserto-ar-condicionado-B0AdDFbU.js"
	},
	"/assets/conserto-ar-condicionado-colombo-ob4ZubzV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c5-3w45aPF/cLnLkPSJnKZ8cr4vITM\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 965,
		"path": "../client/assets/conserto-ar-condicionado-colombo-ob4ZubzV.js"
	},
	"/assets/conserto-ar-condicionado-curitiba-DFmq9qJy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3fa-KGcBf4Qf0koSH6iT9GRhwhkbnOM\"",
		"mtime": "2026-08-23T05:47:50.416Z",
		"size": 1018,
		"path": "../client/assets/conserto-ar-condicionado-curitiba-DFmq9qJy.js"
	},
	"/assets/conserto-ar-condicionado-pinhais-CQJBFPAe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c5-LpMZOJkg6YfP6KabKAsb1T57tLc\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 965,
		"path": "../client/assets/conserto-ar-condicionado-pinhais-CQJBFPAe.js"
	},
	"/assets/conserto-ar-condicionado-sao-jose-dos-pinhais-DL29gRzS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42b-PXfEUvRxG2/ERr0i9vcElYpieRU\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 1067,
		"path": "../client/assets/conserto-ar-condicionado-sao-jose-dos-pinhais-DL29gRzS.js"
	},
	"/assets/conserto-caixa-de-som--Z9rAMWP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-HR8/Z5Oi/dCJF9bRsp5DbABp+Ug\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 237,
		"path": "../client/assets/conserto-caixa-de-som--Z9rAMWP.js"
	},
	"/assets/conserto-console-DLIwoE8c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-I5/QbOHSAyNQpilxK/L3WYp+27E\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 83,
		"path": "../client/assets/conserto-console-DLIwoE8c.js"
	},
	"/assets/conserto-display-tv-KBTvMmMq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-y7euMGkD7OilfZZCrHb1wdg1eo8\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 80,
		"path": "../client/assets/conserto-display-tv-KBTvMmMq.js"
	},
	"/assets/conserto-fonte-scooter-1rI8GA-W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ee-refWiGyGEuntBGrtO2ciSL0fLxs\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 238,
		"path": "../client/assets/conserto-fonte-scooter-1rI8GA-W.js"
	},
	"/assets/conserto-ferramentas-Bn71fV6v.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"541-F7FFGAbXkAej2fvSx5Ae7cXeTy8\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 1345,
		"path": "../client/assets/conserto-ferramentas-Bn71fV6v.js"
	},
	"/assets/conserto-geladeira-pinhais-u0LCUbGZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b4-w0a3ArBrPQYc9BpIGJme+cj8hC8\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 948,
		"path": "../client/assets/conserto-geladeira-pinhais-u0LCUbGZ.js"
	},
	"/assets/conserto-fogao-BjUvmWyV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37b-lclca5T41r+9nY7/eey0TQpwp58\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 891,
		"path": "../client/assets/conserto-fogao-BjUvmWyV.js"
	},
	"/assets/conserto-geladeira-sao-jose-dos-pinhais-BBpzEYlr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41a-Nbai2sdSrsUlhajgjolk5Lq2yyg\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 1050,
		"path": "../client/assets/conserto-geladeira-sao-jose-dos-pinhais-BBpzEYlr.js"
	},
	"/assets/conserto-geladeira-curitiba-6fE76GJ5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"402-9kYq590VmXGwjMREfwwoIyNgdW4\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 1026,
		"path": "../client/assets/conserto-geladeira-curitiba-6fE76GJ5.js"
	},
	"/assets/conserto-maquina-de-lavar-CocYD8GC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c2-8ryEywypjiqzfhLflwsMyE0vSHk\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 962,
		"path": "../client/assets/conserto-maquina-de-lavar-CocYD8GC.js"
	},
	"/assets/conserto-maquina-de-lavar-colombo-exeIHmKH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d4-19vqLI8awLBfh0LdeRIjdxQJN9M\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 980,
		"path": "../client/assets/conserto-maquina-de-lavar-colombo-exeIHmKH.js"
	},
	"/assets/conserto-maquina-de-lavar-sao-jose-dos-pinhais-AgZr7Hp5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43a-onXiM2jF9Xz1F96mUJF4Mt4D3bI\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 1082,
		"path": "../client/assets/conserto-maquina-de-lavar-sao-jose-dos-pinhais-AgZr7Hp5.js"
	},
	"/assets/conserto-micro-ondas-gsQYtbcM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4a8-3Z/15rZCJTJGDCM77azJ+SLGOMk\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 1192,
		"path": "../client/assets/conserto-micro-ondas-gsQYtbcM.js"
	},
	"/assets/conserto-maquina-de-lavar-curitiba-BgjAGB3k.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"401-DI3FRpMIe8aP8oWBQReTMlpP/8I\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 1025,
		"path": "../client/assets/conserto-maquina-de-lavar-curitiba-BgjAGB3k.js"
	},
	"/assets/conserto-maquina-de-lavar-pinhais-CiGlmnfx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d4-AP7UCL0PC8vTXOWJrBzSFAyAWL4\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 980,
		"path": "../client/assets/conserto-maquina-de-lavar-pinhais-CiGlmnfx.js"
	},
	"/assets/conserto-micro-system-CjfP9Qr7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-4GLUExz8TUrah/UF5ToV7yusk7o\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 237,
		"path": "../client/assets/conserto-micro-system-CjfP9Qr7.js"
	},
	"/assets/conserto-radio-DFFftbtp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e6-T7u5WvvqcmXWYyKHUDGlyCa0OXc\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 230,
		"path": "../client/assets/conserto-radio-DFFftbtp.js"
	},
	"/assets/conserto-geladeira-BWFK2yRL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ac-CgkexEsVjtgACw4jv53tIxCJl50\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 940,
		"path": "../client/assets/conserto-geladeira-BWFK2yRL.js"
	},
	"/assets/conserto-geladeira-colombo-DjqHlZoh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b4-3HE3vV0qRI1DpuwrHUnN0gic0SQ\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 948,
		"path": "../client/assets/conserto-geladeira-colombo-DjqHlZoh.js"
	},
	"/assets/conserto-monitor-B1f6PL-R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"558c-z0OYiRpFFGnBva9uJwLf1J8TcAo\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 21900,
		"path": "../client/assets/conserto-monitor-B1f6PL-R.js"
	},
	"/assets/conserto-som-audio-pQSwVgvl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"263c-z9VnkBZaV7Z/302fFJI8+QWxEAM\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 9788,
		"path": "../client/assets/conserto-som-audio-pQSwVgvl.js"
	},
	"/assets/conserto-tela-tv-KBTvMmMq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-y7euMGkD7OilfZZCrHb1wdg1eo8\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 80,
		"path": "../client/assets/conserto-tela-tv-KBTvMmMq.js"
	},
	"/assets/conserto-tv-D-PQco7c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4441-fM7GlhavGjnDa6kGLJ2R9+N/jbo\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 17473,
		"path": "../client/assets/conserto-tv-D-PQco7c.js"
	},
	"/assets/conserto-tv-pinhais-QUl5kvGI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"370-A5yhcToSZfyUoEWmXxx00LrTIPc\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 880,
		"path": "../client/assets/conserto-tv-pinhais-QUl5kvGI.js"
	},
	"/assets/conserto-tv-colombo-XjS3ihTW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"370-/wvhaRXXI6tkv1WEKEh+ks39eok\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 880,
		"path": "../client/assets/conserto-tv-colombo-XjS3ihTW.js"
	},
	"/assets/conserto-tv-curitiba-DmOohXvE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a5-BGCCus2bi54PXw9ZpSBpe/qHdqw\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 933,
		"path": "../client/assets/conserto-tv-curitiba-DmOohXvE.js"
	},
	"/assets/conserto-tv-roku-Be7rDuBQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-F0ebM0D+XhTvPV6b0FVudPZK0F8\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 83,
		"path": "../client/assets/conserto-tv-roku-Be7rDuBQ.js"
	},
	"/assets/conserto-tv-sao-jose-dos-pinhais-CriwCT6d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d6-toI1bl+yjaDBwwtSdWy2aig1ULM\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 982,
		"path": "../client/assets/conserto-tv-sao-jose-dos-pinhais-CriwCT6d.js"
	},
	"/assets/conserto-tv-smart-curitiba-DbMqb3Hl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"59-EsXfLujrwrsetJavU66CjP6JfnY\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 89,
		"path": "../client/assets/conserto-tv-smart-curitiba-DbMqb3Hl.js"
	},
	"/assets/conserto-tv-smart-colombo-DhFnFUvw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"57-oS2+Yve+yOC7CMme1ajw9JWZFVM\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 87,
		"path": "../client/assets/conserto-tv-smart-colombo-DhFnFUvw.js"
	},
	"/assets/conserto-tv-smart-pinhais-DhFnFUvw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"57-oS2+Yve+yOC7CMme1ajw9JWZFVM\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 87,
		"path": "../client/assets/conserto-tv-smart-pinhais-DhFnFUvw.js"
	},
	"/assets/conserto-tv-smart-sao-jose-dos-pinhais-DhFnFUvw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"57-oS2+Yve+yOC7CMme1ajw9JWZFVM\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 87,
		"path": "../client/assets/conserto-tv-smart-sao-jose-dos-pinhais-DhFnFUvw.js"
	},
	"/assets/conserto-tv-tcl-roku-Be7rDuBQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-F0ebM0D+XhTvPV6b0FVudPZK0F8\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 83,
		"path": "../client/assets/conserto-tv-tcl-roku-Be7rDuBQ.js"
	},
	"/assets/conserto-tv-tcl-Be7rDuBQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-F0ebM0D+XhTvPV6b0FVudPZK0F8\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 83,
		"path": "../client/assets/conserto-tv-tcl-Be7rDuBQ.js"
	},
	"/assets/conserto-video-game-DLIwoE8c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-I5/QbOHSAyNQpilxK/L3WYp+27E\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 83,
		"path": "../client/assets/conserto-video-game-DLIwoE8c.js"
	},
	"/assets/conserto-videogame-DLIwoE8c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-I5/QbOHSAyNQpilxK/L3WYp+27E\"",
		"mtime": "2026-08-23T05:47:50.417Z",
		"size": 83,
		"path": "../client/assets/conserto-videogame-DLIwoE8c.js"
	},
	"/assets/constructionBairros-BJBM7RKu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b1-tqL4V7bgf9N7KztWM/TYGcofkI0\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 2225,
		"path": "../client/assets/constructionBairros-BJBM7RKu.js"
	},
	"/assets/constructionCategories-GMX3h2tr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5fab-nqqvaB4Q7Oa7jLUoybnSMp1ZhbU\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 24491,
		"path": "../client/assets/constructionCategories-GMX3h2tr.js"
	},
	"/assets/construcao-t65Bm_Xr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"109c-Ixy50sCR4e9eMEZ4w4r8fMLoapI\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 4252,
		"path": "../client/assets/construcao-t65Bm_Xr.js"
	},
	"/assets/consulta-BCDYhUHn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18f5-rFq8CsEYTtHeVe9o2VIeCOeq+IE\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 6389,
		"path": "../client/assets/consulta-BCDYhUHn.js"
	},
	"/assets/contato-BzT3Qh1i.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-4bh+zBtcBbFcOiZFXMMilzCNwjc\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 68,
		"path": "../client/assets/contato-BzT3Qh1i.js"
	},
	"/assets/copy-Boeswze0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ec-b4oU7vXH1jrNA21K+yLLei4esoM\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 236,
		"path": "../client/assets/copy-Boeswze0.js"
	},
	"/assets/conversoes-BlhP-H4f.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5299-8kyTrapjOWLzkugHYgmkyvTAXms\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 21145,
		"path": "../client/assets/conversoes-BlhP-H4f.js"
	},
	"/assets/curitiba-C0JXhV8i.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45-QKmARE3CfX5tP9GG034DEAa1NTU\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 69,
		"path": "../client/assets/curitiba-C0JXhV8i.js"
	},
	"/assets/createLucideIcon-BZ5eRbaK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d7-g/26xvi/vWue4XqxziOynuKv2qM\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 1239,
		"path": "../client/assets/createLucideIcon-BZ5eRbaK.js"
	},
	"/assets/database-Ca7cARMR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f3-TDteij9KqtmoSu24oABKmPA8Akk\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 243,
		"path": "../client/assets/database-Ca7cARMR.js"
	},
	"/assets/depoimentos-CogCbAXn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44c2-KpvKSeg1ZvKf7dUiZoPRvWC5SbY\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 17602,
		"path": "../client/assets/depoimentos-CogCbAXn.js"
	},
	"/assets/depoimentos-CvFcFayN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"187f-kvpX8ViqR2mf0C/eCcfuYvd3KKU\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 6271,
		"path": "../client/assets/depoimentos-CvFcFayN.js"
	},
	"/assets/dist-B2fi-U3D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"150-dcnnswXumarqU9tYzMLf1q71n7g\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 336,
		"path": "../client/assets/dist-B2fi-U3D.js"
	},
	"/assets/diagnosticos-ftWnqR9f.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2a51-8t5qMCZwWLfzHVQiB+eR5aCkADo\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 10833,
		"path": "../client/assets/diagnosticos-ftWnqR9f.js"
	},
	"/assets/diretorio-de-localidades-wc_juhCA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"134c-SV6h1KAqu7KzoQGrhz8o5+uw6sI\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 4940,
		"path": "../client/assets/diretorio-de-localidades-wc_juhCA.js"
	},
	"/assets/dist-Br6oN7BI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17b-algAkW40KufwVfiflCVBkT3ew7Y\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 379,
		"path": "../client/assets/dist-Br6oN7BI.js"
	},
	"/assets/dist-ByrkXXRb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"112d-Jzv5qjS2T3QabTktw4hXJxQ9lYU\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 4397,
		"path": "../client/assets/dist-ByrkXXRb.js"
	},
	"/assets/dist-CFuz5qLT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13a-uRix0Z4S11DBduoIjsKXfkWEXe0\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 314,
		"path": "../client/assets/dist-CFuz5qLT.js"
	},
	"/assets/dist-ByAeHszY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"281-tGrf/0gA54eTv/FkdA6ya16qJ0s\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 641,
		"path": "../client/assets/dist-ByAeHszY.js"
	},
	"/assets/dist-DDIW5gND.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ad8-wOO9CPKV9w1ftNfM59Ew6XhZDtQ\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 2776,
		"path": "../client/assets/dist-DDIW5gND.js"
	},
	"/assets/dist-Dun0RY62.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a94-XPpieZdKPD72Q6kcUBonwCp3l7A\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 2708,
		"path": "../client/assets/dist-Dun0RY62.js"
	},
	"/assets/dist-GY8ZEu8J.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2eb-1z70KtFtLkIUXGLRaUVztFOGuKI\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 747,
		"path": "../client/assets/dist-GY8ZEu8J.js"
	},
	"/assets/dist-DzJhatB6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"70d-kI8eMcGPOmr0lbWxw6QyljMq3Po\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 1805,
		"path": "../client/assets/dist-DzJhatB6.js"
	},
	"/assets/droplet-CoE4XneS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d4-rd0fYZCttEsoMWZ3iQIo/FralOA\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 212,
		"path": "../client/assets/droplet-CoE4XneS.js"
	},
	"/assets/drywall-5PrP4U3K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-cS5xpeHA3K2ruD2F8VhE/U4xbCc\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 68,
		"path": "../client/assets/drywall-5PrP4U3K.js"
	},
	"/assets/earth-BdtFRDFz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"189-uI+u3oZwd/TwNbsNeSnQ5eDGXYg\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 393,
		"path": "../client/assets/earth-BdtFRDFz.js"
	},
	"/assets/electronicsCategories-BQyt-8G9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3620-ZlwkDLJ2o2qfvixAkMmZj3A5j3M\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 13856,
		"path": "../client/assets/electronicsCategories-BQyt-8G9.js"
	},
	"/assets/eletrica-B9z4OhzT.jpg": {
		"type": "image/jpeg",
		"etag": "\"91c9-Z/taAc2hAt+klXLmPh8hWdGerVA\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 37321,
		"path": "../client/assets/eletrica-B9z4OhzT.jpg"
	},
	"/assets/eletrica-CZFbsG07.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45-0jbT8Z520Pl5XZwL+T8FlECVakA\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 69,
		"path": "../client/assets/eletrica-CZFbsG07.js"
	},
	"/assets/eletricista-araucaria-ETNEyM_k.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a7-DHyCYpSWMc5ocK5QlS0wRBYanr4\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 935,
		"path": "../client/assets/eletricista-araucaria-ETNEyM_k.js"
	},
	"/assets/eletricista-campo-largo-Cp1dX07q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b4-ANC6BNxT3Cme3IkD96WzCRoT+wg\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 948,
		"path": "../client/assets/eletricista-campo-largo-Cp1dX07q.js"
	},
	"/assets/eletricista-colombo-ktD2TXaY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"395-rfvjxnaH8aoN/YwnUl7shB65lVE\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 917,
		"path": "../client/assets/eletricista-colombo-ktD2TXaY.js"
	},
	"/assets/eletricista-curitiba-BNQtDj12.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50f-y2C633laMQOJY7SGtCFwsHs4/Nk\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 1295,
		"path": "../client/assets/eletricista-curitiba-BNQtDj12.js"
	},
	"/assets/eletricista-pinhais-B6cH3fDO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"395-fVtLxvbi0CvXKXfw/sSmHRM6ZRw\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 917,
		"path": "../client/assets/eletricista-pinhais-B6cH3fDO.js"
	},
	"/assets/eletricista-sao-jose-dos-pinhais-DztqxSuk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e4-x18AKovlFpbU9uYuI6c0rGPJQPU\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 996,
		"path": "../client/assets/eletricista-sao-jose-dos-pinhais-DztqxSuk.js"
	},
	"/assets/eletronicos-yJG1nO9u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1119-Ah/iHzt99faiO3RZfzmw4aRnrDY\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 4377,
		"path": "../client/assets/eletronicos-yJG1nO9u.js"
	},
	"/assets/encanador-campo-largo-CUk67GXf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c2-mPnuNv2N2kDlxtsr8bdBXSZZnu8\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 962,
		"path": "../client/assets/encanador-campo-largo-CUk67GXf.js"
	},
	"/assets/encanador-araucaria-BT04cJKS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b5-h11JVI4NpZy7eL+Eq+IDzAFv8vw\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 949,
		"path": "../client/assets/encanador-araucaria-BT04cJKS.js"
	},
	"/assets/encanador-colombo-DrATL9T1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a3-HGt+Sw2zOQQPB5BBW98YEz4hi7Q\"",
		"mtime": "2026-08-23T05:47:50.418Z",
		"size": 931,
		"path": "../client/assets/encanador-colombo-DrATL9T1.js"
	},
	"/assets/encanador-curitiba-q_p4-I5Z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f4-gWeG9dNAnChG4HDdneXcnDZQFJE\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 1268,
		"path": "../client/assets/encanador-curitiba-q_p4-I5Z.js"
	},
	"/assets/encanador-pinhais-DvCdseaN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a3-lKmLV9Han+H4RHUxmIeMxAixyvQ\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 931,
		"path": "../client/assets/encanador-pinhais-DvCdseaN.js"
	},
	"/assets/encanador-sao-jose-dos-pinhais-D6zXDy9W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d8-JMu+IuLsQ7wBjO7VNqatXu9lkuQ\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 984,
		"path": "../client/assets/encanador-sao-jose-dos-pinhais-D6zXDy9W.js"
	},
	"/assets/equipment-q82ePYjI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"213a-UZgW3AqTm0IV10p3YUD8whf/r7w\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 8506,
		"path": "../client/assets/equipment-q82ePYjI.js"
	},
	"/assets/excluir-meus-dados-sHmrSNeP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e0d-YfgKB+7OJ9EOP+vGntSczlkAOI0\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 7693,
		"path": "../client/assets/excluir-meus-dados-sHmrSNeP.js"
	},
	"/assets/external-link-BbQ5Xx1L.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fb-Tmv6T83Vz/B0/FGmEztUjGdgLiI\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 251,
		"path": "../client/assets/external-link-BbQ5Xx1L.js"
	},
	"/assets/eye-C3tyjqVz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"100-Zo4swAd+Cki2PM3dpElhD9k89iU\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 256,
		"path": "../client/assets/eye-C3tyjqVz.js"
	},
	"/assets/facilities-CCn8cEAI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-efDlySC9z1tw0gQSdkBhPZzTALw\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 71,
		"path": "../client/assets/facilities-CCn8cEAI.js"
	},
	"/assets/faq-assistencia-tecnica-IHNI7LrU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1501-SUTOkXhMdkrXpPNghngk7Vr0MVU\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 5377,
		"path": "../client/assets/faq-assistencia-tecnica-IHNI7LrU.js"
	},
	"/assets/faq-cftv-CVeebONA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"eb7-PuNuQnX9z1oBxzjnDCAaTS/AcNs\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 3767,
		"path": "../client/assets/faq-cftv-CVeebONA.js"
	},
	"/assets/faq-hidraulica-Boeh4Nxe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"eac-sEzv1IA9z0IjIhTRmuJmkQjwQ/g\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 3756,
		"path": "../client/assets/faq-hidraulica-Boeh4Nxe.js"
	},
	"/assets/faq-eletrica-DI118SEk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f70-f3mM56Anl8nH3uD43l3XRB0T5zM\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 3952,
		"path": "../client/assets/faq-eletrica-DI118SEk.js"
	},
	"/assets/faq-informatica-h5a3RlLj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1370-xnCJSbtwTVn5MVWIjRZI0ZMDXUw\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 4976,
		"path": "../client/assets/faq-informatica-h5a3RlLj.js"
	},
	"/assets/faq-marido-de-aluguel-DBt5PfhK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e9b-aaZF9GTYlYlYTfVP0DX4onlfgJk\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 3739,
		"path": "../client/assets/faq-marido-de-aluguel-DBt5PfhK.js"
	},
	"/assets/faq-pintura-C60OzmJg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e44-GF2qMrhVPQbLKEXz9BbYjXX5a4Y\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 3652,
		"path": "../client/assets/faq-pintura-C60OzmJg.js"
	},
	"/assets/faq-montagem-moveis-CldckrAB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10d9-CbNBn+U4Fw5IaWaE9ncNiDvhCys\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 4313,
		"path": "../client/assets/faq-montagem-moveis-CldckrAB.js"
	},
	"/assets/featureFlags-BW176WAQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ae-KAqzp3uZWxQG54N78LteGmgSMxo\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 1198,
		"path": "../client/assets/featureFlags-BW176WAQ.js"
	},
	"/assets/fechaduras-0rTVn4xR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-pyKO8WMAgwLZ2jFgRyGvm7UCAPQ\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 71,
		"path": "../client/assets/fechaduras-0rTVn4xR.js"
	},
	"/assets/file-down-CfPCSc8o.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"163-2dd/MPamsmwcvQYv1USmIqgmhh4\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 355,
		"path": "../client/assets/file-down-CfPCSc8o.js"
	},
	"/assets/flame-z_LkCQfJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c7-uO1WiMPRafYiidJAVj5istLsqwc\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 199,
		"path": "../client/assets/flame-z_LkCQfJ.js"
	},
	"/assets/flask-conical-_2xMnek-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12e-RsuhNa5StKuHSiPw5Gaz0r5GHHU\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 302,
		"path": "../client/assets/flask-conical-_2xMnek-.js"
	},
	"/assets/formatacao-computador-BNN-oRRt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c42-yYl/psCie2b6EKWVHRcvOe/KQGQ\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 7234,
		"path": "../client/assets/formatacao-computador-BNN-oRRt.js"
	},
	"/assets/fotos-bairro-CSOqovnk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"119b-objNwd3u4MvVBrnqJ2GzDorv3E4\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 4507,
		"path": "../client/assets/fotos-bairro-CSOqovnk.js"
	},
	"/assets/gamepad-2-2-HojTXg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26d-4B+TuhsdJSC+ULWtBhQSq3TNT9c\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 621,
		"path": "../client/assets/gamepad-2-2-HojTXg.js"
	},
	"/assets/funnel-BN05vGXZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"100-D9obYNMPwvzSrO6YKBTdRR/gilY\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 256,
		"path": "../client/assets/funnel-BN05vGXZ.js"
	},
	"/assets/garantia-15-anos-rsOLtKoS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-bEVtwJeKBsHn/GCG4+EbDE8Xn3k\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 75,
		"path": "../client/assets/garantia-15-anos-rsOLtKoS.js"
	},
	"/assets/garantia-30-anos-D92-pWCn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-GkgWybYd1kHzvD4+UDSBuiV3b3Q\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 75,
		"path": "../client/assets/garantia-30-anos-D92-pWCn.js"
	},
	"/assets/garantias-DE8pMjTp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"46-DaIAWFLW6dIEAfG9J2e4AdmDhmI\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 70,
		"path": "../client/assets/garantias-DE8pMjTp.js"
	},
	"/assets/gauge-Ci0zj10D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b0-yj3j0J0DmwPRyr5t4J7dtkOqaRc\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 176,
		"path": "../client/assets/gauge-Ci0zj10D.js"
	},
	"/assets/google-business-gS2P_RK4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f38-B/MsT8l2IRWw9HrfjWI2z8D2aUo\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 7992,
		"path": "../client/assets/google-business-gS2P_RK4.js"
	},
	"/assets/guincho-DgMfNLKf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-CUQXdsxvuhZjC8bXR4GIl6zKrwQ\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 68,
		"path": "../client/assets/guincho-DgMfNLKf.js"
	},
	"/assets/guia-tecnico-informatica-BmY3bO_W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"414c-H8KngaxUhfdtoewxZbARq59g0bk\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 16716,
		"path": "../client/assets/guia-tecnico-informatica-BmY3bO_W.js"
	},
	"/assets/handshake-CG9XgmQ4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1be-xGNaE20IlNyZy2XVcOAwSbNqBBo\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 446,
		"path": "../client/assets/handshake-CG9XgmQ4.js"
	},
	"/assets/hard-drive-BZtRztrm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"184-tjAELqanl7msl/DmUuy1atWutHg\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 388,
		"path": "../client/assets/hard-drive-BZtRztrm.js"
	},
	"/assets/hard-hat-Cj-ndtNh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13f-3GbCpJIRc97FEyN4eKna42AhxZM\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 319,
		"path": "../client/assets/hard-hat-Cj-ndtNh.js"
	},
	"/assets/headphones-DCcu3Q6N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-gEBCBN7m3gxDVdVR8288H1tZ11Q\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 237,
		"path": "../client/assets/headphones-DCcu3Q6N.js"
	},
	"/assets/hidraulica-29bBENzE.jpg": {
		"type": "image/jpeg",
		"etag": "\"6f33-C2ebos3Io5WGyD2wKO5zzKTu/Nc\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 28467,
		"path": "../client/assets/hidraulica-29bBENzE.jpg"
	},
	"/assets/hidraulica-Db-iCcYC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-w88VpbCC4T56RIk4TWP0vcpkwWk\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 71,
		"path": "../client/assets/hidraulica-Db-iCcYC.js"
	},
	"/assets/history-CIxNUot8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-7ox891CxGtmMH7Rp034jmv4gnaA\"",
		"mtime": "2026-08-23T05:47:50.419Z",
		"size": 237,
		"path": "../client/assets/history-CIxNUot8.js"
	},
	"/assets/hub-prestadores-LV1dUTuD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5235-3yG6oWWy4enZaGeIvY5gMZBtjhE\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 21045,
		"path": "../client/assets/hub-prestadores-LV1dUTuD.js"
	},
	"/assets/hubFaqs-CBUoKCKG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1af2-O4z76M2KMwxwYubbf5+vcENhPW8\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 6898,
		"path": "../client/assets/hubFaqs-CBUoKCKG.js"
	},
	"/assets/image-B9YgBFp8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10d-yRx1TNnB0KXqpSM820T9fWI6+eY\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 269,
		"path": "../client/assets/image-B9YgBFp8.js"
	},
	"/assets/imageCredits-DXaDvkOs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"22e-/jvVaW/QN89utO9LShavl7+OYTU\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 558,
		"path": "../client/assets/imageCredits-DXaDvkOs.js"
	},
	"/assets/imobiliarias-DbDPAONF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-8ef9+O1Ql2cQW6K0Fi0n68LpQuM\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 83,
		"path": "../client/assets/imobiliarias-DbDPAONF.js"
	},
	"/assets/html2canvas-CA7kyov8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30b46-1bD3NUT0o78L/KUDivNJ6s7fDy4\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 199494,
		"path": "../client/assets/html2canvas-CA7kyov8.js"
	},
	"/assets/info-sQlt_2Y8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc-vjCoxEwzPaJu1QV99phoQhDdVTA\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 204,
		"path": "../client/assets/info-sQlt_2Y8.js"
	},
	"/assets/informatica-6_TcY3Dx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"48-aOM9gFtuDdS0cUgsV/qUUCchyH0\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 72,
		"path": "../client/assets/informatica-6_TcY3Dx.js"
	},
	"/assets/index.es-CNHAvOs8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24f83-uM3XoghEGgYVKaC3WGtIZse9Amc\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 151427,
		"path": "../client/assets/index.es-CNHAvOs8.js"
	},
	"/assets/informatica-BLHXlUOD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38-SLJjsjloFsjGRPcKZ/8o9PyfsfI\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 56,
		"path": "../client/assets/informatica-BLHXlUOD.js"
	},
	"/assets/informatica-D-KlgByR.jpg": {
		"type": "image/jpeg",
		"etag": "\"8406-J5cRr7Dz4k9U167bV914aPFHr8k\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 33798,
		"path": "../client/assets/informatica-D-KlgByR.jpg"
	},
	"/assets/informatica-campo-largo-BcRpBhCu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"407-t+DInFg3mVL9pIKLtvFYO7wffdI\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 1031,
		"path": "../client/assets/informatica-campo-largo-BcRpBhCu.js"
	},
	"/assets/informatica-araucaria-CnleEwKT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3fa-5qc+u2y0L+0eTNl/n5f7BUZR+nM\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 1018,
		"path": "../client/assets/informatica-araucaria-CnleEwKT.js"
	},
	"/assets/index-DOO3ymI7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14d4ef-wN2le6devCODkRnWo7KJVq0tQrY\"",
		"mtime": "2026-08-23T05:47:50.408Z",
		"size": 1365231,
		"path": "../client/assets/index-DOO3ymI7.js"
	},
	"/assets/informatica-colombo-3U40r4i_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e8-O8tIoP5z9t0Mfnf+6uOCVP93VfU\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 1e3,
		"path": "../client/assets/informatica-colombo-3U40r4i_.js"
	},
	"/assets/informatica-curitiba-CAQPhdhG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c36-uoaFYPtOTvVS1nrQvXYDr5IdAtM\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 3126,
		"path": "../client/assets/informatica-curitiba-CAQPhdhG.js"
	},
	"/assets/informatica-pinhais-Chsah0at.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e8-u7Pf2DAtule9rLF3hgmY1xQsTeE\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 1e3,
		"path": "../client/assets/informatica-pinhais-Chsah0at.js"
	},
	"/assets/informatica-sao-jose-dos-pinhais-D0OD-44Z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42f-3pVOqmeWktQq9dH+SBSE/ZtuT+k\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 1071,
		"path": "../client/assets/informatica-sao-jose-dos-pinhais-D0OD-44Z.js"
	},
	"/assets/informaticaPackages-Cov0H2nc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"469-z/5mP9wjDR1QBkYRQdY+2O1NmE4\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 1129,
		"path": "../client/assets/informaticaPackages-Cov0H2nc.js"
	},
	"/assets/instalacao-wifi-curitiba-_cfC61ra.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a-H+Szo2LG5d81E4La6+UCi6kyAls\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 90,
		"path": "../client/assets/instalacao-wifi-curitiba-_cfC61ra.js"
	},
	"/assets/interfones-DI7FUM8E.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-QXd5+vYAnk5s5p32iim90nAHC6E\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 71,
		"path": "../client/assets/interfones-DI7FUM8E.js"
	},
	"/assets/interfonia-C6zSNOpT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-zEHd6jPbkXPyJ2VQeY5f7cjBbMI\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 80,
		"path": "../client/assets/interfonia-C6zSNOpT.js"
	},
	"/assets/interfonia-__citySlug_-C6zSNOpT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-zEHd6jPbkXPyJ2VQeY5f7cjBbMI\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 80,
		"path": "../client/assets/interfonia-__citySlug_-C6zSNOpT.js"
	},
	"/assets/jspdf.plugin.autotable-B3WrGla8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"74d8-5h9/0wRC80YGQLug3O4dww0QZVA\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 29912,
		"path": "../client/assets/jspdf.plugin.autotable-B3WrGla8.js"
	},
	"/assets/leads-b2b-CQnTr4ez.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44d2-V+RQsff70AlxW2mroWMNIl+D6Lo\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 17618,
		"path": "../client/assets/leads-b2b-CQnTr4ez.js"
	},
	"/assets/jsx-runtime-DE3RlOCf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1edb-++aNIhyKgQeSqFVy8og9djQ1xvw\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 7899,
		"path": "../client/assets/jsx-runtime-DE3RlOCf.js"
	},
	"/assets/leads-qRhYN-KK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"209c-aut+lnJ572z5jJrQ4tX0XyFsqbQ\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 8348,
		"path": "../client/assets/leads-qRhYN-KK.js"
	},
	"/assets/list-checks-C0nuDiNH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"117-0nCqiB4oppLC3SdznUGdQRzktWk\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 279,
		"path": "../client/assets/list-checks-C0nuDiNH.js"
	},
	"/assets/limpeza-virus-BGXll0CZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21ec-xi2EGwGozFWgKxusI0slxO6jS9E\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 8684,
		"path": "../client/assets/limpeza-virus-BGXll0CZ.js"
	},
	"/assets/locais-J3IKvvMG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c2b-itDIJ0rJeBQ+pZ4xHj4fztlOi/0\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 3115,
		"path": "../client/assets/locais-J3IKvvMG.js"
	},
	"/assets/jspdf.es.min-R1pQYTRV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"617f0-6iYDD13W+Fx9v4hWmG+RmqF4ENQ\"",
		"mtime": "2026-08-23T05:47:50.420Z",
		"size": 399344,
		"path": "../client/assets/jspdf.es.min-R1pQYTRV.js"
	},
	"/assets/localFaqs-BdsHU--Y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"778-IOY04WaUdCb9sJ9mwr11sIJfdg0\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 1912,
		"path": "../client/assets/localFaqs-BdsHU--Y.js"
	},
	"/assets/localizacao-67p8PEX7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"356a-M+UZkVnFav3cgTu2anbUQo9U5NM\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 13674,
		"path": "../client/assets/localizacao-67p8PEX7.js"
	},
	"/assets/locationSchemas-BexvXd2H.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bcf-bv3KxiyL/agmq/iKlgprIX0p/PQ\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 3023,
		"path": "../client/assets/locationSchemas-BexvXd2H.js"
	},
	"/assets/logo-Cj5LPImX.webp": {
		"type": "image/webp",
		"etag": "\"fcfc-CebkdeCHkLc8tBwTxw1w9bvamj0\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 64764,
		"path": "../client/assets/logo-Cj5LPImX.webp"
	},
	"/assets/manifesto-provas-xAvWNokC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e75-NK4Gor1EJlxoFFKD8Rj+pQNdNsg\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 7797,
		"path": "../client/assets/manifesto-provas-xAvWNokC.js"
	},
	"/assets/manutencao-predial-curitiba-anEUewCp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"56-EG5rob9sRnbCnl1gbtFis/WXNB0\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 86,
		"path": "../client/assets/manutencao-predial-curitiba-anEUewCp.js"
	},
	"/assets/manutencao-notebook-DaIfX6Pe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2063-e5OxQxywgAeUvPv3SuEtVSFEoNo\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 8291,
		"path": "../client/assets/manutencao-notebook-DaIfX6Pe.js"
	},
	"/assets/manutencao-preventiva-empresas-DW790_E-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"360c-MpO+0TqJQ/aDzENE1dbv07gqX6c\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 13836,
		"path": "../client/assets/manutencao-preventiva-empresas-DW790_E-.js"
	},
	"/assets/mapa-do-site-PvhIGqDV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e8f-pQoL9/qHd6XWyL050xxPFTf+8IM\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 3727,
		"path": "../client/assets/mapa-do-site-PvhIGqDV.js"
	},
	"/assets/marido-aluguel-CJjqBq5-.jpg": {
		"type": "image/jpeg",
		"etag": "\"982e-6j0BJnZWa70tsi5vA/WvAt4fRks\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 38958,
		"path": "../client/assets/marido-aluguel-CJjqBq5-.jpg"
	},
	"/assets/marido-de-aluguel-DCjL6LcQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-WDnJ0WCVNjGlciO1qZbMcIug8c8\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 76,
		"path": "../client/assets/marido-de-aluguel-DCjL6LcQ.js"
	},
	"/assets/marido-de-aluguel-araucaria-Cmp6ARCV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b0-WaA91dNsm63M0ZGIrCrEe0LMAOI\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 944,
		"path": "../client/assets/marido-de-aluguel-araucaria-Cmp6ARCV.js"
	},
	"/assets/marido-de-aluguel-campo-largo--es0fKPM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3bd-Mc3H31qCUuvyKpDyHxG9Iz3q/4k\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 957,
		"path": "../client/assets/marido-de-aluguel-campo-largo--es0fKPM.js"
	},
	"/assets/marido-de-aluguel-colombo-Becq8Jke.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39e-97LdRZt5+HYyc1qNid9oPDZ3tyM\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 926,
		"path": "../client/assets/marido-de-aluguel-colombo-Becq8Jke.js"
	},
	"/assets/marido-de-aluguel-curitiba-yzuCBqDh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b7-dilJvrHtr89/cnOoLEy5DnG2YQk\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 951,
		"path": "../client/assets/marido-de-aluguel-curitiba-yzuCBqDh.js"
	},
	"/assets/marido-de-aluguel-pinhais-BbpIlkpU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39e-qrjNFP9IdyUfo65pd4ltH2p7V5o\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 926,
		"path": "../client/assets/marido-de-aluguel-pinhais-BbpIlkpU.js"
	},
	"/assets/marido-de-aluguel-sao-jose-dos-pinhais-C8NYsKWw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3f7-mFaI+Mg1LYE3pP/Mc5hm7ZSCpUU\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 1015,
		"path": "../client/assets/marido-de-aluguel-sao-jose-dos-pinhais-C8NYsKWw.js"
	},
	"/assets/matriz-p0-ji7pU_kr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"236f-abhupkeO7Z2E+7gw04u3LkpVkp0\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 9071,
		"path": "../client/assets/matriz-p0-ji7pU_kr.js"
	},
	"/assets/metricas-D_2iuTNo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"889a-u19qpcQAcRpFTTdj0a/tVee4f9A\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 34970,
		"path": "../client/assets/metricas-D_2iuTNo.js"
	},
	"/assets/message-circle-D5bBz-Fu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f1-dLb88mMPNMIz1yXAKBagTLnhTZo\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 241,
		"path": "../client/assets/message-circle-D5bBz-Fu.js"
	},
	"/assets/meu-cadastro-prestador-BC5wBG-8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b99-FNs3LNn8YvhU1hZkuC74XONvx8k\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 7065,
		"path": "../client/assets/meu-cadastro-prestador-BC5wBG-8.js"
	},
	"/assets/modelos-whatsapp-DK9wema9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ee4-zmHE7KtJiQiCkdQ9NVuVNN1/QrU\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 7908,
		"path": "../client/assets/modelos-whatsapp-DK9wema9.js"
	},
	"/assets/megaphone-BarsyDzn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15a-qai0Qk9b1G8pVD78mljUm5REFPE\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 346,
		"path": "../client/assets/megaphone-BarsyDzn.js"
	},
	"/assets/monitor-OtBZqp8B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"103-geKYbFP2n+3MxgRcxkkjcLSMtBc\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 259,
		"path": "../client/assets/monitor-OtBZqp8B.js"
	},
	"/assets/monitor-cog-Bf01AJ5k.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb-gKH0R7zvumdWjeZIiwpU9oT3osc\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 699,
		"path": "../client/assets/monitor-cog-Bf01AJ5k.js"
	},
	"/assets/monitor-smartphone-BqEtuCKQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"146-i+kstmNNz4VOgS+xGBBvu4D0njY\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 326,
		"path": "../client/assets/monitor-smartphone-BqEtuCKQ.js"
	},
	"/assets/montagem-de-pc-Bymm3V_T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dc41-g5z4mjSiiS2UJHjFyh2u2QgVt0k\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 56385,
		"path": "../client/assets/montagem-de-pc-Bymm3V_T.js"
	},
	"/assets/montagem-moveis-BUpJWdkE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"107-bTPAbFhqz0S2vP034AZmqYAGE6E\"",
		"mtime": "2026-08-23T05:47:50.421Z",
		"size": 263,
		"path": "../client/assets/montagem-moveis-BUpJWdkE.js"
	},
	"/assets/montagem-moveis-DH1iEFud.jpg": {
		"type": "image/jpeg",
		"etag": "\"c489-jMMD5I+x1aQOoVE5b/09RhcRbgg\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 50313,
		"path": "../client/assets/montagem-moveis-DH1iEFud.jpg"
	},
	"/assets/montagem-moveis-Dd_JfHg6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c19-ahbmERlcDKubsY7BdRgNFioV8BE\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 19481,
		"path": "../client/assets/montagem-moveis-Dd_JfHg6.js"
	},
	"/assets/montagem-moveis-afonso-pena-sao-jose-Dy87Rdhp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fff-l3HsJUdf7CoIgBZeleOoFkVDRgM\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 4095,
		"path": "../client/assets/montagem-moveis-afonso-pena-sao-jose-Dy87Rdhp.js"
	},
	"/assets/montagem-moveis-agua-verde-curitiba-fsgNnz7v.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11ed-/+t7/djEPhs9xAzwLZope+DiKl8\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 4589,
		"path": "../client/assets/montagem-moveis-agua-verde-curitiba-fsgNnz7v.js"
	},
	"/assets/montagem-moveis-alto-maracana-colombo-CJ7zv4DA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37b-3Qg5C13WGIWa/JYNA/zeJQV66qw\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 891,
		"path": "../client/assets/montagem-moveis-alto-maracana-colombo-CJ7zv4DA.js"
	},
	"/assets/montagem-moveis-aristocrata-sao-jose-FtZ1WgcC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"393-nGBDy51MfEST+b4vKtFGetIingg\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 915,
		"path": "../client/assets/montagem-moveis-aristocrata-sao-jose-FtZ1WgcC.js"
	},
	"/assets/montagem-moveis-araucaria-0urOnhCU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ea-hLALO7JLXBuy6EFiCn3xJpXIvUU\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 1258,
		"path": "../client/assets/montagem-moveis-araucaria-0urOnhCU.js"
	},
	"/assets/montagem-moveis-atuba-colombo-CbN0YdDY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f8b-czEA4Sy9uWj7ZR7orwu628VzWwY\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 3979,
		"path": "../client/assets/montagem-moveis-atuba-colombo-CbN0YdDY.js"
	},
	"/assets/montagem-moveis-bacacheri-curitiba-D5VL4X3p.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"152a-v1cpbzQRF3AQTZBy4eZLWsJugE4\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 5418,
		"path": "../client/assets/montagem-moveis-bacacheri-curitiba-D5VL4X3p.js"
	},
	"/assets/montagem-moveis-batel-curitiba-CUw3mOSe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1532-Z0ShybIF7nIbxLQ0eb6030uUJmk\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 5426,
		"path": "../client/assets/montagem-moveis-batel-curitiba-CUw3mOSe.js"
	},
	"/assets/montagem-moveis-bigorrilho-curitiba-Z7szpcMS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36d-ekRjJ+C3b41lWrHFyfvehE5BK0A\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 877,
		"path": "../client/assets/montagem-moveis-bigorrilho-curitiba-Z7szpcMS.js"
	},
	"/assets/montagem-moveis-boa-vista-curitiba-kBlytKZf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1528-sMLWQVrO/U/vczSZ3lHioKoBLvw\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 5416,
		"path": "../client/assets/montagem-moveis-boa-vista-curitiba-kBlytKZf.js"
	},
	"/assets/montagem-moveis-cabral-curitiba-OQmn8DV3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"351-XP9M79ENw1gK6LS9oMsOZUZvN1g\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 849,
		"path": "../client/assets/montagem-moveis-cabral-curitiba-OQmn8DV3.js"
	},
	"/assets/montagem-moveis-boqueirao-sao-jose-BzFLXAnO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"397-NY3r1mgmo+yEI7LTfSa8dCu7JcI\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 919,
		"path": "../client/assets/montagem-moveis-boqueirao-sao-jose-BzFLXAnO.js"
	},
	"/assets/montagem-moveis-boqueirao-curitiba-BjEj5PeZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fb3-Qkv/8GlnA5XeFZvEPOJtYjAILJg\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 4019,
		"path": "../client/assets/montagem-moveis-boqueirao-curitiba-BjEj5PeZ.js"
	},
	"/assets/montagem-moveis-cachoeira-araucaria-B3mwmux5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"371-AmNzfbSqAAtO8GaYA2fkojWduWM\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 881,
		"path": "../client/assets/montagem-moveis-cachoeira-araucaria-B3mwmux5.js"
	},
	"/assets/montagem-moveis-cajuru-curitiba-CMhLHSJX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"151d-xTdhcLmgS+GMZW/mDJ1WOW2j5zU\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 5405,
		"path": "../client/assets/montagem-moveis-cajuru-curitiba-CMhLHSJX.js"
	},
	"/assets/montagem-moveis-capao-raso-curitiba-C657FhWX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1543-ZmmweSxIM9Y2gSzdagAavdR1Xrk\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 5443,
		"path": "../client/assets/montagem-moveis-capao-raso-curitiba-C657FhWX.js"
	},
	"/assets/montagem-moveis-centro-araucaria-CcHHETVT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"363-kljDrxT59Te6a4Hj0xhRgeesFUc\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 867,
		"path": "../client/assets/montagem-moveis-centro-araucaria-CcHHETVT.js"
	},
	"/assets/montagem-moveis-campo-largo-GbXfcjkN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ea-qule3EsP6bT7C0sQ3IJAvo8jJ+4\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 1258,
		"path": "../client/assets/montagem-moveis-campo-largo-GbXfcjkN.js"
	},
	"/assets/montagem-moveis-centro-campo-largo-sl3Hs_Ay.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36d-ZvklSCQV4HhEtm/xlnCiB6HQmGw\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 877,
		"path": "../client/assets/montagem-moveis-centro-campo-largo-sl3Hs_Ay.js"
	},
	"/assets/montagem-moveis-centro-colombo-TcQEyKPQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f98-O+httJ35RSwqFeWI0WpB58LCWdU\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 3992,
		"path": "../client/assets/montagem-moveis-centro-colombo-TcQEyKPQ.js"
	},
	"/assets/montagem-moveis-centro-curitiba-BaJIOJ8K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f9f-8+TMXephjfmRYMQ2u/DkpXs/6nM\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 3999,
		"path": "../client/assets/montagem-moveis-centro-curitiba-BaJIOJ8K.js"
	},
	"/assets/montagem-moveis-centro-pinhais-8pC66TJF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f98-EwMnSDKjAKg052yEQGyAFqFBc2U\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 3992,
		"path": "../client/assets/montagem-moveis-centro-pinhais-8pC66TJF.js"
	},
	"/assets/montagem-moveis-centro-sao-jose-dos-pinhais-CMyRFhm7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ffd-WiIVetfCiyJGnua3rdBsGSpvWL0\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 4093,
		"path": "../client/assets/montagem-moveis-centro-sao-jose-dos-pinhais-CMyRFhm7.js"
	},
	"/assets/montagem-moveis-chapada-araucaria-Bmhxo2JR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"362-geXuj820lF8APnn28Jw5OfxU5QM\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 866,
		"path": "../client/assets/montagem-moveis-chapada-araucaria-Bmhxo2JR.js"
	},
	"/assets/montagem-moveis-cic-curitiba-HHrWrlTd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"358-Th+Myogwk26zFeQExJqWVsP6o6Q\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 856,
		"path": "../client/assets/montagem-moveis-cic-curitiba-HHrWrlTd.js"
	},
	"/assets/montagem-moveis-cidade-jardim-sao-jose-CF7vBuAM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"100d-6WNtkaOfhiKMf/8VUUr+VDebW1E\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 4109,
		"path": "../client/assets/montagem-moveis-cidade-jardim-sao-jose-CF7vBuAM.js"
	},
	"/assets/montagem-moveis-colombo-BdFEqkoy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"631-DfaoKPrwtG11L9sPKlJFXtL+jPc\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 1585,
		"path": "../client/assets/montagem-moveis-colombo-BdFEqkoy.js"
	},
	"/assets/montagem-moveis-costeira-araucaria-BPzKAUYp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"369-zlJNEmwkfn+mcEYocbcjC8F4j98\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 873,
		"path": "../client/assets/montagem-moveis-costeira-araucaria-BPzKAUYp.js"
	},
	"/assets/montagem-moveis-colonia-rio-grande-sao-jose-CGj0g29R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ad-SfHgQ4XB/k+aTj9EaMWOT+qgzvI\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 941,
		"path": "../client/assets/montagem-moveis-colonia-rio-grande-sao-jose-CGj0g29R.js"
	},
	"/assets/montagem-moveis-cristo-rei-curitiba-DiHXaKTR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36d-ZIOT2NJhEya7Fo7k2ZY61knNQOE\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 877,
		"path": "../client/assets/montagem-moveis-cristo-rei-curitiba-DiHXaKTR.js"
	},
	"/assets/montagem-moveis-cruzeiro-sao-jose-CilkmpCk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38c-9TTgXIyFqBlBKeiYQZPPiYYr10g\"",
		"mtime": "2026-08-23T05:47:50.422Z",
		"size": 908,
		"path": "../client/assets/montagem-moveis-cruzeiro-sao-jose-CilkmpCk.js"
	},
	"/assets/montagem-moveis-curitiba-CXj64Wg6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7d6-eUqeHMVQQbfNAsmPnWOyFA+4/q8\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 2006,
		"path": "../client/assets/montagem-moveis-curitiba-CXj64Wg6.js"
	},
	"/assets/montagem-moveis-emiliano-perneta-pinhais-BE0WTtfU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"388-pjW83/GsHGwUuwTAo65gV7WhGkU\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 904,
		"path": "../client/assets/montagem-moveis-emiliano-perneta-pinhais-BE0WTtfU.js"
	},
	"/assets/montagem-moveis-estancia-pinhais-CE_H_296.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36c-WnjvaK7Dwt2QKEn7PDoKqszOO28\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 876,
		"path": "../client/assets/montagem-moveis-estancia-pinhais-CE_H_296.js"
	},
	"/assets/montagem-moveis-ferraria-campo-largo-b2lpc5Rk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"371-mgFtJphfnrC9p+M7xr/ipykHoGw\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 881,
		"path": "../client/assets/montagem-moveis-ferraria-campo-largo-b2lpc5Rk.js"
	},
	"/assets/montagem-moveis-guatupe-sao-jose-wt4jIfUZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fe9-+D7BSWU5PY8ZLGaBi9EekWIn2bQ\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 4073,
		"path": "../client/assets/montagem-moveis-guatupe-sao-jose-wt4jIfUZ.js"
	},
	"/assets/montagem-moveis-guaraituba-colombo-BQjZ3u7l.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"364-gfSIaQaFkAMeYT+9ZKXsYLuWCXc\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 868,
		"path": "../client/assets/montagem-moveis-guaraituba-colombo-BQjZ3u7l.js"
	},
	"/assets/montagem-moveis-iguacu-araucaria-BW1O4Eu-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"361-hKYxsQjt18F7K8AK2VJB2mWrrks\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 865,
		"path": "../client/assets/montagem-moveis-iguacu-araucaria-BW1O4Eu-.js"
	},
	"/assets/montagem-moveis-ipe-sao-jose-upneFA6D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"380-2Pk6CqCfNwgjkM0hFDcoaqBnWCU\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 896,
		"path": "../client/assets/montagem-moveis-ipe-sao-jose-upneFA6D.js"
	},
	"/assets/montagem-moveis-jardim-bom-pastor-campo-largo-CgtF_0qC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"391-iWJynXP06MjmG9adBey/Ol5qAak\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 913,
		"path": "../client/assets/montagem-moveis-jardim-bom-pastor-campo-largo-CgtF_0qC.js"
	},
	"/assets/montagem-moveis-jardim-botanico-curitiba-BxaqyLln.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"385-tx1N8gSn/MYoq18QWOTSkB1qPkI\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 901,
		"path": "../client/assets/montagem-moveis-jardim-botanico-curitiba-BxaqyLln.js"
	},
	"/assets/montagem-moveis-juveve-curitiba-CTp3uhHl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"357-EJAXxVRP08748vMO7uYma7Gyds4\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 855,
		"path": "../client/assets/montagem-moveis-juveve-curitiba-CTp3uhHl.js"
	},
	"/assets/montagem-moveis-maracana-colombo-l7awFufw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa6-5yxpmUtwpTLBeY85mVgNF2CMPe0\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 4006,
		"path": "../client/assets/montagem-moveis-maracana-colombo-l7awFufw.js"
	},
	"/assets/montagem-moveis-maria-antonieta-pinhais-BCt-X4is.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"382-X07Bbk/JL5R+pNeX80kRDhEoRlI\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 898,
		"path": "../client/assets/montagem-moveis-maria-antonieta-pinhais-BCt-X4is.js"
	},
	"/assets/montagem-moveis-merces-curitiba-UgPpP55b.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"358-dwE0FihGcBHOT9DiSjbeU4ynYmo\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 856,
		"path": "../client/assets/montagem-moveis-merces-curitiba-UgPpP55b.js"
	},
	"/assets/montagem-moveis-novo-mundo-curitiba-DWJYARWI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1537-mThBa2G4bMsQB5PUiRIAWPttLeg\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 5431,
		"path": "../client/assets/montagem-moveis-novo-mundo-curitiba-DWJYARWI.js"
	},
	"/assets/montagem-moveis-osasco-colombo-C3YLZsid.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"34b-xvo9r+GCEyqECpOs+S7nqpb3y7g\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 843,
		"path": "../client/assets/montagem-moveis-osasco-colombo-C3YLZsid.js"
	},
	"/assets/montagem-moveis-pedro-moro-sao-jose-CIxnVFJ8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"398-HWiV86n322QPhQ8uqr4eQMKgMAQ\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 920,
		"path": "../client/assets/montagem-moveis-pedro-moro-sao-jose-CIxnVFJ8.js"
	},
	"/assets/montagem-moveis-palmital-colombo-C1X0tloj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"359-UFMVIYEVohH1YtH0hiCwGKF4hGQ\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 857,
		"path": "../client/assets/montagem-moveis-palmital-colombo-C1X0tloj.js"
	},
	"/assets/montagem-moveis-pinhais-D9Nwz4d-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"639-uanOC0nrHhvJhLnPYe8GN3jVA5w\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 1593,
		"path": "../client/assets/montagem-moveis-pinhais-D9Nwz4d-.js"
	},
	"/assets/montagem-moveis-pinheirinho-curitiba-Cl0tlC9K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1550-xWvYFNbkHAUKV674vwbebS1aDFk\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 5456,
		"path": "../client/assets/montagem-moveis-pinheirinho-curitiba-Cl0tlC9K.js"
	},
	"/assets/montagem-moveis-roca-grande-colombo-Db38nQQ1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36f-yTaAaHNqWYrHiGoWTX3l8H/pZGs\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 879,
		"path": "../client/assets/montagem-moveis-roca-grande-colombo-Db38nQQ1.js"
	},
	"/assets/montagem-moveis-portao-curitiba-DjR-UuSv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f9e-Gshac1B89qYL8zLnRlDrGnsWolg\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 3998,
		"path": "../client/assets/montagem-moveis-portao-curitiba-DjR-UuSv.js"
	},
	"/assets/montagem-moveis-rondinha-campo-largo-B9eOtMmE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"371-ncWbugSC4mj2VoIsJTXEvLeeNdc\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 881,
		"path": "../client/assets/montagem-moveis-rondinha-campo-largo-B9eOtMmE.js"
	},
	"/assets/montagem-moveis-santa-felicidade-curitiba-Be8BooE1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fd7-OKbX9fWgwCpBfZQFHkxjDB2M49Q\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 4055,
		"path": "../client/assets/montagem-moveis-santa-felicidade-curitiba-Be8BooE1.js"
	},
	"/assets/montagem-moveis-sao-jose-dos-pinhais-DDs1opRi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"702-zvIT/u1I8ZeumFHBZUCp3SvDDWU\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 1794,
		"path": "../client/assets/montagem-moveis-sao-jose-dos-pinhais-DDs1opRi.js"
	},
	"/assets/montagem-moveis-sao-silvestre-campo-largo-CluNrPVw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"397-1v3xQcfaLTyRTkXeB0gpI6hFFG0\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 919,
		"path": "../client/assets/montagem-moveis-sao-silvestre-campo-largo-CluNrPVw.js"
	},
	"/assets/montagem-moveis-sitio-cercado-curitiba-CrZqdzae.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"379-s4OUxlYKk3Jv295Ly/jG7lKFAeQ\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 889,
		"path": "../client/assets/montagem-moveis-sitio-cercado-curitiba-CrZqdzae.js"
	},
	"/assets/montagem-moveis-tatuquara-curitiba-C1BBCSSI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35d-/E500gnHua+OmA4BxcW044t42Mg\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 861,
		"path": "../client/assets/montagem-moveis-tatuquara-curitiba-C1BBCSSI.js"
	},
	"/assets/montagem-moveis-thomaz-coelho-araucaria-BgUU_VM6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"389-9mvVW6Z4AqcU91xWAKWMiJydnmg\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 905,
		"path": "../client/assets/montagem-moveis-thomaz-coelho-araucaria-BgUU_VM6.js"
	},
	"/assets/montagem-moveis-uberaba-curitiba-C7syPwNw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"358-AVgPytY9C5QmFaANxaCLN/WIfmM\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 856,
		"path": "../client/assets/montagem-moveis-uberaba-curitiba-C7syPwNw.js"
	},
	"/assets/montagem-moveis-vargem-grande-pinhais-xNVmdfdP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fc3-PtWy5K6kMQjZTMk3I6QnhUnWSsY\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 4035,
		"path": "../client/assets/montagem-moveis-vargem-grande-pinhais-xNVmdfdP.js"
	},
	"/assets/montagem-moveis-vila-taruma-pinhais-DvpB9fzt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36f-qYo6eYeLduvrCiTB06RNqRaqTDg\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 879,
		"path": "../client/assets/montagem-moveis-vila-taruma-pinhais-DvpB9fzt.js"
	},
	"/assets/montagem-moveis-weissopolis-pinhais-Dzy_qpeT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fbb-y+S3FHLBuJWBJjUOPiDLxGWJH4Y\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 4027,
		"path": "../client/assets/montagem-moveis-weissopolis-pinhais-Dzy_qpeT.js"
	},
	"/assets/montagem-moveis-xaxim-curitiba-UIK9kWAs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1505-sKWQvrB1tlM0PD0uROaeZ0E+3tk\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 5381,
		"path": "../client/assets/montagem-moveis-xaxim-curitiba-UIK9kWAs.js"
	},
	"/assets/notebook-nao-liga-CW79oW6h.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39f3-lbRJ800gSNOopBH5hFrz/jvzniI\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 14835,
		"path": "../client/assets/notebook-nao-liga-CW79oW6h.js"
	},
	"/assets/o-que-e-facilities-CiByv5Ha.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-u/nkAsS4eckBFEdY14Ck1jd1B8w\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 76,
		"path": "../client/assets/o-que-e-facilities-CiByv5Ha.js"
	},
	"/assets/orcamento-quiz-FSr-nb7V.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4bb0-dKKvpsl9b/NMR3UI3hnfDt3J6o4\"",
		"mtime": "2026-08-23T05:47:50.423Z",
		"size": 19376,
		"path": "../client/assets/orcamento-quiz-FSr-nb7V.js"
	},
	"/assets/ordem-de-servico-BebWNP6n.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"695-vXGjYufGiXH3fBVDEwXH3O06vgc\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 1685,
		"path": "../client/assets/ordem-de-servico-BebWNP6n.js"
	},
	"/assets/ordens-servico-DK77vrDB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3075-n1/vqSBt3iJjqkcdYgv8QDfZlXI\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 12405,
		"path": "../client/assets/ordens-servico-DK77vrDB.js"
	},
	"/assets/organizacao-de-ti-para-pequenos-escritorios-BDjCzd_T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23f1-Iq8oaDscoSm/tulQGNEZwx5lKgU\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 9201,
		"path": "../client/assets/organizacao-de-ti-para-pequenos-escritorios-BDjCzd_T.js"
	},
	"/assets/os-audit-tlE2fbOV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1bc9-xHXsHj5yCEalMEgAcH5ZOCLSAds\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 7113,
		"path": "../client/assets/os-audit-tlE2fbOV.js"
	},
	"/assets/osStatusPdf-D_soI7kF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d34-B8M5d9W/5YG9aVOZCOmfIYYIhN0\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 3380,
		"path": "../client/assets/osStatusPdf-D_soI7kF.js"
	},
	"/assets/outra-cidade-qG6-ymui.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1913-DeH94qUAOKC3zQvE+TeDehWU2/0\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 6419,
		"path": "../client/assets/outra-cidade-qG6-ymui.js"
	},
	"/assets/package-check-Cj8HSXqC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1aa-0TIG/RFAS1UK6kwtxR/3IVOAxlc\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 426,
		"path": "../client/assets/package-check-Cj8HSXqC.js"
	},
	"/assets/paintbrush-I8zS01Gu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21b-YMq1wrTV+YcNvM7CS1jCBi1oAv4\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 539,
		"path": "../client/assets/paintbrush-I8zS01Gu.js"
	},
	"/assets/parceiros-DUQluRl1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23b3-89UETHhnYzg/tESySSzUu3ydtyg\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 9139,
		"path": "../client/assets/parceiros-DUQluRl1.js"
	},
	"/assets/pasta-termica-BWKB0dAs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38e1-djFQbn/nE2XXa7ssza7usaOe7zU\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 14561,
		"path": "../client/assets/pasta-termica-BWKB0dAs.js"
	},
	"/assets/pencil-Juccfjn5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"114-MVHK4ccm8ZovPSFGqrFK5/Fx7pk\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 276,
		"path": "../client/assets/pencil-Juccfjn5.js"
	},
	"/assets/pillarServices-BoMR5gef.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e057-8qa6xqzX4HIGzxvK/Zj+V5SKP04\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 57431,
		"path": "../client/assets/pillarServices-BoMR5gef.js"
	},
	"/assets/pintor-araucaria-ZFuvU4Rv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39c-qzcTiCek/fKzkCIkoJvnSrm/240\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 924,
		"path": "../client/assets/pintor-araucaria-ZFuvU4Rv.js"
	},
	"/assets/pinhais-BuwSSkPH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-po9rXIXYlmhwzFuclSE8yjlAsmw\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 68,
		"path": "../client/assets/pinhais-BuwSSkPH.js"
	},
	"/assets/pintor-campo-largo-B-FCEOoy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a9-RqCvMwDjrD/w94LJ6iqcHSEmu6s\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 937,
		"path": "../client/assets/pintor-campo-largo-B-FCEOoy.js"
	},
	"/assets/pintor-colombo-NZNOQzzM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38a-Kp2V55XdNhcAQRJ8dY/oQS67o00\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 906,
		"path": "../client/assets/pintor-colombo-NZNOQzzM.js"
	},
	"/assets/pintor-curitiba-D0DSpfX3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"391-qnxFHG3dBhISUiDTisBAepOmta4\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 913,
		"path": "../client/assets/pintor-curitiba-D0DSpfX3.js"
	},
	"/assets/pintor-pinhais-CN_CD_Gr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38a-bD0TWSyJGNJNvcif3BGjGiHbFIc\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 906,
		"path": "../client/assets/pintor-pinhais-CN_CD_Gr.js"
	},
	"/assets/pintura-CYjQZdGd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-0/rJxLxXHql2T8JajN1o6s7ikus\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 68,
		"path": "../client/assets/pintura-CYjQZdGd.js"
	},
	"/assets/pintor-sao-jose-dos-pinhais-D2-eI97p.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c0-lt+N3U/uOpoNsJ1AlWzEGHxVqXA\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 960,
		"path": "../client/assets/pintor-sao-jose-dos-pinhais-D2-eI97p.js"
	},
	"/assets/piraquara-D47TRLGE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40f-04zcytmxGg7Z0Dg2i8jE5wUQxv0\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 1039,
		"path": "../client/assets/piraquara-D47TRLGE.js"
	},
	"/assets/pintura-DP-cAYZq.jpg": {
		"type": "image/jpeg",
		"etag": "\"4246-E9idBJ9t9TuH/LypNkBdrdu8se0\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 16966,
		"path": "../client/assets/pintura-DP-cAYZq.jpg"
	},
	"/assets/plus-DPfq4jFJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-bl6Dz3FwdHzxIDqjkUMa4um4SBc\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 153,
		"path": "../client/assets/plus-DPfq4jFJ.js"
	},
	"/assets/politica-de-cookies-e-anuncios-xbFQgpKr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1909-B304MBrfC7BAN6xWUDYuEVBG16Y\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 6409,
		"path": "../client/assets/politica-de-cookies-e-anuncios-xbFQgpKr.js"
	},
	"/assets/politica-de-privacidade-q1d-OX96.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f8a-JQSBfpsbtkJr/H9Ommw06Rt5dnQ\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 8074,
		"path": "../client/assets/politica-de-privacidade-q1d-OX96.js"
	},
	"/assets/politica-pecas-do-cliente-IixW75TF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2621-5LMEazhqPjuavyeBuo6GjG70wos\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 9761,
		"path": "../client/assets/politica-pecas-do-cliente-IixW75TF.js"
	},
	"/assets/portao-curitiba-uqDuvlLG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b9-VzFY5xRq3REdAOzYWFBJjXjA5lE\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 697,
		"path": "../client/assets/portao-curitiba-uqDuvlLG.js"
	},
	"/assets/power-BQ3R64bT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ad-iGRofPU23UPBCC/agKAoRaYHTlE\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 173,
		"path": "../client/assets/power-BQ3R64bT.js"
	},
	"/assets/precos-BRtzuB3b.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43-BDZyYYeW2ZnH4nOpj0oWEscOcr0\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 67,
		"path": "../client/assets/precos-BRtzuB3b.js"
	},
	"/assets/precos-CPDo9NFT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13c8-G+uF4/R+DkAXbSQaDX+MUEv23cI\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 5064,
		"path": "../client/assets/precos-CPDo9NFT.js"
	},
	"/assets/precos-e-politicas-Ds7DkI34.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"290b-SrMLD1w8sZlgoqM6AjIn+liUlIk\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 10507,
		"path": "../client/assets/precos-e-politicas-Ds7DkI34.js"
	},
	"/assets/preload-helper-Czpn1I53.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ac-sE+5KsaRXTMfwOfrOATQajMSGV4\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 1196,
		"path": "../client/assets/preload-helper-Czpn1I53.js"
	},
	"/assets/printer-CHnJLfDk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13f-8EICi6Dlf14Se3Mbj6gt3mx4viE\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 319,
		"path": "../client/assets/printer-CHnJLfDk.js"
	},
	"/assets/progress-B2rpehNh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"91b-Gkc2j9jRtUnWis3SV5Q2yYdF3yg\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 2331,
		"path": "../client/assets/progress-B2rpehNh.js"
	},
	"/assets/purify.es-BVMDmQta.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"68ba-eN4IIuogHYJkQf/Tocsd/Egdkvc\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 26810,
		"path": "../client/assets/purify.es-BVMDmQta.js"
	},
	"/assets/publicidade-Dt7Q6qqW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"438b-NokaeCH/+74Dv7CKYhAHWBfyfHo\"",
		"mtime": "2026-08-23T05:47:50.424Z",
		"size": 17291,
		"path": "../client/assets/publicidade-Dt7Q6qqW.js"
	},
	"/assets/qr-code-D6dbmgta.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"28a-AKIPDpv4KmljVFwvJaS/+qHXZhY\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 650,
		"path": "../client/assets/qr-code-D6dbmgta.js"
	},
	"/assets/quiz-vs-modal-CILvB_ez.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"199e-PnzB2zL/DC4612xeEk+VjeK1nSA\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 6558,
		"path": "../client/assets/quiz-vs-modal-CILvB_ez.js"
	},
	"/assets/quizUpload-UsCr9NXs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c2-gvtiWQa/mbAoD51yjhm43rhpm4w\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 1218,
		"path": "../client/assets/quizUpload-UsCr9NXs.js"
	},
	"/assets/quote-DJTYmwnE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"185-YIcKDDcpZD5JIo3axiRXMonfVJA\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 389,
		"path": "../client/assets/quote-DJTYmwnE.js"
	},
	"/assets/quiz-photos-iRNcTEjf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f95-vdIF6hupdEE+5YDCpaWUlX65Dsk\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 8085,
		"path": "../client/assets/quiz-photos-iRNcTEjf.js"
	},
	"/assets/radio-group-1WLcxM4D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1911-bQFmIIDzokJGK4T2vJdAuM1QllI\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 6417,
		"path": "../client/assets/radio-group-1WLcxM4D.js"
	},
	"/assets/react-dom-DzXIxXX_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e06-FEx/L2SrLmibNv61H6cxo7Y71lM\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 3590,
		"path": "../client/assets/react-dom-DzXIxXX_.js"
	},
	"/assets/rede-wifi-HXHU3ckd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43c8-MgDXiOZgl/kjjHU3+bs4xPIMPbI\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 17352,
		"path": "../client/assets/rede-wifi-HXHU3ckd.js"
	},
	"/assets/refresh-ccw-BPqgbrCo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"141-zerxQl91ir24AjYWbdudm08CoaE\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 321,
		"path": "../client/assets/refresh-ccw-BPqgbrCo.js"
	},
	"/assets/refresh-cw-C4jN5YDt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"141-9M276jeZCzwnGZ5B9cG7a+UTBlA\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 321,
		"path": "../client/assets/refresh-cw-C4jN5YDt.js"
	},
	"/assets/recuperacao-dados-DHoKxlwz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"236e-5jKIw2vdGy1/CNbN0z/16Ai+DMo\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 9070,
		"path": "../client/assets/recuperacao-dados-DHoKxlwz.js"
	},
	"/assets/refrigerator-CJX67Xj_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"103-IkEcRVRkx41cX+ZTxj/6lJd3IBA\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 259,
		"path": "../client/assets/refrigerator-CJX67Xj_.js"
	},
	"/assets/reparo-iphone-araucaria-sh1_Vay9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d0-yYRkh9A/bmox0RxizpMSwGxl/sU\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 208,
		"path": "../client/assets/reparo-iphone-araucaria-sh1_Vay9.js"
	},
	"/assets/reparo-iphone-campo-largo-BmqoGu5B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d3-1TvxNhyKM905/j3L+7tz/jppixs\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 211,
		"path": "../client/assets/reparo-iphone-campo-largo-BmqoGu5B.js"
	},
	"/assets/reparo-iphone-colombo-CGZ1LLl3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cb-M4OC5crncA8SDR1LgCRetplWbmI\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 203,
		"path": "../client/assets/reparo-iphone-colombo-CGZ1LLl3.js"
	},
	"/assets/reparo-iphone-curitiba-BtUMvRLj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cd-wRHZsn0hFkuQQdGhzwP2qScfUyQ\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 205,
		"path": "../client/assets/reparo-iphone-curitiba-BtUMvRLj.js"
	},
	"/assets/reparo-iphone-pinhais-CneHag0t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cb-73V8kNdtKVIC6I7V7tEPHT0A3HI\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 203,
		"path": "../client/assets/reparo-iphone-pinhais-CneHag0t.js"
	},
	"/assets/reparo-iphone-sao-jose-dos-pinhais-Bx5eq3Ks.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e7-9qxXWN/h9SVc1X1dUQPY/CHxyJ8\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 231,
		"path": "../client/assets/reparo-iphone-sao-jose-dos-pinhais-Bx5eq3Ks.js"
	},
	"/assets/reparo-macbook-araucaria-BQ7wW2N6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d1-QJzfYbVYu3tEDCDjAYmws3F8q1k\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 209,
		"path": "../client/assets/reparo-macbook-araucaria-BQ7wW2N6.js"
	},
	"/assets/reparo-macbook-campo-largo-TMy0tl-K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d4-iN4bfvqIjhtxowRXIQtHICvgAXA\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 212,
		"path": "../client/assets/reparo-macbook-campo-largo-TMy0tl-K.js"
	},
	"/assets/reparo-macbook-colombo-BHDxcjff.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc-7vJQOf9YQ3maBn0ZlGSnPDDTvQc\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 204,
		"path": "../client/assets/reparo-macbook-colombo-BHDxcjff.js"
	},
	"/assets/reparo-macbook-curitiba-BgUH2j6f.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"52-zKeaBe7kqQocnaZ3rMhx1bG2OBw\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 82,
		"path": "../client/assets/reparo-macbook-curitiba-BgUH2j6f.js"
	},
	"/assets/reparo-macbook-pinhais-BM6V7UGR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc-7H8G9AHtpoGr4EUGlRKaMZoVXA0\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 204,
		"path": "../client/assets/reparo-macbook-pinhais-BM6V7UGR.js"
	},
	"/assets/reparo-macbook-sao-jose-dos-pinhais-DJJ-p7qd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e8-ZgxrMSAPq6JQp/XMas7ZIE7ls8U\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 232,
		"path": "../client/assets/reparo-macbook-sao-jose-dos-pinhais-DJJ-p7qd.js"
	},
	"/assets/reparo-placa-de-video-BzZhphK9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"417c-cEoxiRwb6MIIdQ0XTPpnoYf16fE\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 16764,
		"path": "../client/assets/reparo-placa-de-video-BzZhphK9.js"
	},
	"/assets/reparo-placa-de-video-araucaria-CsbaOnPH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d8-tgGMmSgVa3ikyfvwD44alTwaWy8\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 216,
		"path": "../client/assets/reparo-placa-de-video-araucaria-CsbaOnPH.js"
	},
	"/assets/reparo-placa-de-video-campo-largo-BtuqjWN9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"db-o4quBtvqO5EZPwA1e4JQVWdL81Y\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 219,
		"path": "../client/assets/reparo-placa-de-video-campo-largo-BtuqjWN9.js"
	},
	"/assets/reparo-placa-de-video-colombo-DzeBwI7X.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d3-Q/Mg09OWL1k7mIgsR65UH5Es5a8\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 211,
		"path": "../client/assets/reparo-placa-de-video-colombo-DzeBwI7X.js"
	},
	"/assets/reparo-placa-de-video-curitiba-B7Tt3qPG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d5-lh0+sJBkbaq7hVt8FJgO4p1Es8I\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 213,
		"path": "../client/assets/reparo-placa-de-video-curitiba-B7Tt3qPG.js"
	},
	"/assets/reparo-placa-de-video-pinhais-DYkYaKbx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d3-grzSILCVf3FI8Q8CcooTpTwI/po\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 211,
		"path": "../client/assets/reparo-placa-de-video-pinhais-DYkYaKbx.js"
	},
	"/assets/reparo-placa-de-video-sao-jose-dos-pinhais-DqO-JjoN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef-ap5BIyq1cZzx/Y0XKbatmf73Vis\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 239,
		"path": "../client/assets/reparo-placa-de-video-sao-jose-dos-pinhais-DqO-JjoN.js"
	},
	"/assets/repeat-CMRW1ydG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"110-tyUWxicbpGTsOWHLLS66mk8/moI\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 272,
		"path": "../client/assets/repeat-CMRW1ydG.js"
	},
	"/assets/reviewLink-CR8zJ5ib.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c58-PEwyU9fOLHP/lPOo7vpsOUob2vM\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 3160,
		"path": "../client/assets/reviewLink-CR8zJ5ib.js"
	},
	"/assets/rolldown-runtime-hePW80VL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cc-fA8td6k29UVF6JoPfhOPkceTK1M\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 716,
		"path": "../client/assets/rolldown-runtime-hePW80VL.js"
	},
	"/assets/rotate-ccw-BqvT4O4b.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c8-NNsS+hNacqcSx8yjaaCrTCAwe20\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 200,
		"path": "../client/assets/rotate-ccw-BqvT4O4b.js"
	},
	"/assets/router-compat-DMBB7_QF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"65d9-qQitrpIVCVmHcotdPCetpcUeALw\"",
		"mtime": "2026-08-23T05:47:50.425Z",
		"size": 26073,
		"path": "../client/assets/router-compat-DMBB7_QF.js"
	},
	"/assets/routes-D5wcNL36.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42-BY5f9xutfhwObyDCFlyNbH2Cp98\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 66,
		"path": "../client/assets/routes-D5wcNL36.js"
	},
	"/assets/runtime-errors-CgZqrEe3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13a8-ZlhVbYaF4VVacBgS2I1MfIf88K8\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 5032,
		"path": "../client/assets/runtime-errors-CgZqrEe3.js"
	},
	"/assets/santa-felicidade-curitiba-CUrRXjSX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cb-p0Ka2ba0Z1nA+VuJgGsagt5Rt/k\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 715,
		"path": "../client/assets/santa-felicidade-curitiba-CUrRXjSX.js"
	},
	"/assets/routesManifest-BjfumSpl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c97a-eUxidrFsm2dOHIgrKbweG828Pgk\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 51578,
		"path": "../client/assets/routesManifest-BjfumSpl.js"
	},
	"/assets/sao-jose-dos-pinhais-D9Ws5uhe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e-GoK2Tb11BmT10Hf/1xl0rMNH8Lc\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 78,
		"path": "../client/assets/sao-jose-dos-pinhais-D9Ws5uhe.js"
	},
	"/assets/save-zysGQ9Y7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"147-1AJBUC6Y0p73uoTiZjNkjtwFZkw\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 327,
		"path": "../client/assets/save-zysGQ9Y7.js"
	},
	"/assets/scale-B44a26RK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14c-0+A0660Lhdt/kZU7les/+eoqDFw\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 332,
		"path": "../client/assets/scale-B44a26RK.js"
	},
	"/assets/select-C2Z5rWzW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"572d-oXAhkeRVcQMugdwtJDxoJTYJ3Yg\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 22317,
		"path": "../client/assets/select-C2Z5rWzW.js"
	},
	"/assets/seguranca-dos-dados-COqa6_rO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"610d-VEmT3htDs5Na0p2bJIGRRePwIU8\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 24845,
		"path": "../client/assets/seguranca-dos-dados-COqa6_rO.js"
	},
	"/assets/send-CAuELm9R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"122-MwmHBVh2aSrD49MT+818KulF/XU\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 290,
		"path": "../client/assets/send-CAuELm9R.js"
	},
	"/assets/seo-BrYN414u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a8ad-uKoZTVlhNoC6x1ykx1GuOJ+5XRM\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 43181,
		"path": "../client/assets/seo-BrYN414u.js"
	},
	"/assets/seo-status-BqtETeNL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5c06-WUt1/9it4fGMjfL2r/eZ6Jyivp8\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 23558,
		"path": "../client/assets/seo-status-BqtETeNL.js"
	},
	"/assets/serviceCityFaqs-BuR0Jrp0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"908-u4VAvAYI2brD4vbDO+XabIfCVS4\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 2312,
		"path": "../client/assets/serviceCityFaqs-BuR0Jrp0.js"
	},
	"/assets/servicePriceCatalog-DV8lLuc2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"376c-vn7AodvrsClbzpMTTDBG3HGUCI4\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 14188,
		"path": "../client/assets/servicePriceCatalog-DV8lLuc2.js"
	},
	"/assets/serviceStartingCopy-BSresvod.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"817-97fJjvG8UnZZRS+qgkKGGZmaCU4\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 2071,
		"path": "../client/assets/serviceStartingCopy-BSresvod.js"
	},
	"/assets/servicoEnrichment-P02zGoZu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"392e-u10Wp7hQZK7KzgJRmlPm4POnE1s\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 14638,
		"path": "../client/assets/servicoEnrichment-P02zGoZu.js"
	},
	"/assets/servicos-BLAs1yJV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45-cS0Z2Xc4L4hUIiZdehzqX24EVYA\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 69,
		"path": "../client/assets/servicos-BLAs1yJV.js"
	},
	"/assets/settings-CUQX4ibg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e7-c6Hi7TlxKI3l2XgU4g6uUhbtd9o\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 487,
		"path": "../client/assets/settings-CUQX4ibg.js"
	},
	"/assets/shield-alert-CRSnUvDJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"161-VBij+39LF8BYdjD6/tKTh05Cjx0\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 353,
		"path": "../client/assets/shield-alert-CRSnUvDJ.js"
	},
	"/assets/share-2-DfdxMcyJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"165-tdNL8G1PlwzYG0Apbs8NZTLQu/U\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 357,
		"path": "../client/assets/share-2-DfdxMcyJ.js"
	},
	"/assets/sitemap-status-B40IzfHo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"54-PgWjYhwEe3yzwdsBwpj3ceth2iQ\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 84,
		"path": "../client/assets/sitemap-status-B40IzfHo.js"
	},
	"/assets/sitemap-status-XZIZPafq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"54-PgWjYhwEe3yzwdsBwpj3ceth2iQ\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 84,
		"path": "../client/assets/sitemap-status-XZIZPafq.js"
	},
	"/assets/sobre-C2Gw8J9n.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ce0-6RivDdu4jlfk+eu8DKYil7gM8g4\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 7392,
		"path": "../client/assets/sobre-C2Gw8J9n.js"
	},
	"/assets/smartphone-RFDGTkKw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c5-l9TLrhskBCvv9ZRzfGaP208/9jk\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 197,
		"path": "../client/assets/smartphone-RFDGTkKw.js"
	},
	"/assets/sobre-assistencia-tecnica-4WPF57vH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fed-LxNbufAo5fPDJhPykHtSnEoIfmQ\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 4077,
		"path": "../client/assets/sobre-assistencia-tecnica-4WPF57vH.js"
	},
	"/assets/sobre-eletrica-375OqXHb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f58-GBMXPTxfAxNlaF4GYCUyvFcmNrQ\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 3928,
		"path": "../client/assets/sobre-eletrica-375OqXHb.js"
	},
	"/assets/sobre-cftv-DXdgfQ4c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e98-hSyBgRIlYjpSUM39V+4m9qtYYMo\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 3736,
		"path": "../client/assets/sobre-cftv-DXdgfQ4c.js"
	},
	"/assets/sobre-hidraulica-DEgpM8za.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e67-5OZ1WTXH5uKhkOFsGTdjyYUNISQ\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 3687,
		"path": "../client/assets/sobre-hidraulica-DEgpM8za.js"
	},
	"/assets/sobre-informatica-PGV5CRQ-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa7-aI6/OOagXiCklWzFwgS7swBuMtU\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 4007,
		"path": "../client/assets/sobre-informatica-PGV5CRQ-.js"
	},
	"/assets/sobre-marido-de-aluguel-CXz0Okmy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"db0-3w+4RnhC9kaudBgyoj0ZDwf9yeY\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 3504,
		"path": "../client/assets/sobre-marido-de-aluguel-CXz0Okmy.js"
	},
	"/assets/sobre-pintura-CVSmvJRv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"db0-xpTqqMT/LUNMBGOJmWCfqdIrwzQ\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 3504,
		"path": "../client/assets/sobre-pintura-CVSmvJRv.js"
	},
	"/assets/star-eZN0kLzH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d8-aHZVZ94JrB4JlE/WEst3hrUl/fI\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 472,
		"path": "../client/assets/star-eZN0kLzH.js"
	},
	"/assets/social-debug-BszSIdzT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"169c-OsErprktfHisLjyVie5ZZ8p1NiE\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 5788,
		"path": "../client/assets/social-debug-BszSIdzT.js"
	},
	"/assets/solicitacoes-AtcwdOA4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2f10-gVElPc2n2ZdBY01AAZeI0nCOZkQ\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 12048,
		"path": "../client/assets/solicitacoes-AtcwdOA4.js"
	},
	"/assets/status-anuncios-CYoWjFxC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15f0-y66vaPG0ZKnGitHWPLZGV6puW3Y\"",
		"mtime": "2026-08-23T05:47:50.426Z",
		"size": 5616,
		"path": "../client/assets/status-anuncios-CYoWjFxC.js"
	},
	"/assets/status-os-0dupW7Zx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4073-76n7nFUEfXdb9VxijD8l378+FSo\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 16499,
		"path": "../client/assets/status-os-0dupW7Zx.js"
	},
	"/assets/storage-audit-CZoKiosp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa0-5fBeOaAyYnNYawwiMobyuSvgFCE\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 4e3,
		"path": "../client/assets/storage-audit-CZoKiosp.js"
	},
	"/assets/suporte-tecnico-DdA0nvwm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4129-HyuuOB9s/XZbXUJbTGFsNH6yT08\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 16681,
		"path": "../client/assets/suporte-tecnico-DdA0nvwm.js"
	},
	"/assets/switch-CRhvfreH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1120-1/C0XTTy9B/AUuHVYR5v5r+n1Qw\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 4384,
		"path": "../client/assets/switch-CRhvfreH.js"
	},
	"/assets/table-Db4NgilB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"64c-QEfvkNIFnaZlqkEkWeNn1p6RiHE\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 1612,
		"path": "../client/assets/table-Db4NgilB.js"
	},
	"/assets/tabela-de-precos-DHtbq3EG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"49-qJUdxgGM881wDy3BN0eYpqGCEQw\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 73,
		"path": "../client/assets/tabela-de-precos-DHtbq3EG.js"
	},
	"/assets/tabs-DSvWj-JR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e66-W+cdw7dJUS8rwrG17ufHi5i9IfU\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 3686,
		"path": "../client/assets/tabs-DSvWj-JR.js"
	},
	"/assets/styles-D09GhM06.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"28d41-cRzz5R+1dh82RTCvP+5sPj70r5w\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 167233,
		"path": "../client/assets/styles-D09GhM06.css"
	},
	"/assets/tecnicos-Dte070GY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1100-2k7bKvZPYOa8ScQX6SankO6ESAQ\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 4352,
		"path": "../client/assets/tecnicos-Dte070GY.js"
	},
	"/assets/tecnicosCategories-BJi9LVV9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42de-jk2CJ9jXHl7ziehLc4041yuo5Bo\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 17118,
		"path": "../client/assets/tecnicosCategories-BJi9LVV9.js"
	},
	"/assets/termos-eletronicos-e-informatica-No-uMDLT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2561-eBFDCI6Ho7iJyHEyka+UmYZ5XVk\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 9569,
		"path": "../client/assets/termos-eletronicos-e-informatica-No-uMDLT.js"
	},
	"/assets/termos-de-uso-C5uSa8Jl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1df4-LkW/Y8nQ0RG+DrmzwoWpXUrz4jE\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 7668,
		"path": "../client/assets/termos-de-uso-C5uSa8Jl.js"
	},
	"/assets/termos-orcamento-pre-aprovado-FJRI4RM5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58a8-6tmKFA8SxmlWwHqE1jpwiMD18Ow\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 22696,
		"path": "../client/assets/termos-orcamento-pre-aprovado-FJRI4RM5.js"
	},
	"/assets/textarea-DzZIYIfK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"250-M68oCyJ+ojcRm4EZFbQRWpBWc7c\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 592,
		"path": "../client/assets/textarea-DzZIYIfK.js"
	},
	"/assets/track-DP65AjYY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d03-FRNX35YEoZUXe1g4rWgZxCm11cY\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 7427,
		"path": "../client/assets/track-DP65AjYY.js"
	},
	"/assets/trackB2B-CI4HcV_K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb-NOg7T2czEFPWJSPnTNj7k1T5jlU\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 699,
		"path": "../client/assets/trackB2B-CI4HcV_K.js"
	},
	"/assets/trash-2-C4Yh15xY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"148-UrEBe7UUgWlScN/6ayA5NKtd2S0\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 328,
		"path": "../client/assets/trash-2-C4Yh15xY.js"
	},
	"/assets/triagem-DiGITbvC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29ea-M6GMJCdgIHXztljIaXll7LsJzFo\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 10730,
		"path": "../client/assets/triagem-DiGITbvC.js"
	},
	"/assets/triagem-preview-C-9pTY-P.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"632a-+6oMBpGKKIY1hfkj+w/HA/jn8Yg\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 25386,
		"path": "../client/assets/triagem-preview-C-9pTY-P.js"
	},
	"/assets/triagemMessage-B8v9GEgU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"97e-kGBpc9A2K1t99f4fdC1FRIgQ2wU\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 2430,
		"path": "../client/assets/triagemMessage-B8v9GEgU.js"
	},
	"/assets/triangle-alert-DUuOWzrj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"109-3rbOYeCLYx0VQrLb8yndKROcWlA\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 265,
		"path": "../client/assets/triangle-alert-DUuOWzrj.js"
	},
	"/assets/troca-display-tv-curitiba-Bzr5xJEE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"55-nb/a5Xfrrj35D9aO+GzjMjjgK4U\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 85,
		"path": "../client/assets/troca-display-tv-curitiba-Bzr5xJEE.js"
	},
	"/assets/troca-hd-ssd-videogame-BXLga0an.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-DKbvQdhxhWimYWJxewuFWnzfNMY\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 83,
		"path": "../client/assets/troca-hd-ssd-videogame-BXLga0an.js"
	},
	"/assets/troca-tela-tv-colombo-DPqOnlAd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-Mxtj7Z7waX1E0thSZ4kqyBwmve0\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 83,
		"path": "../client/assets/troca-tela-tv-colombo-DPqOnlAd.js"
	},
	"/assets/troca-tela-tv-curitiba-Bzr5xJEE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"55-nb/a5Xfrrj35D9aO+GzjMjjgK4U\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 85,
		"path": "../client/assets/troca-tela-tv-curitiba-Bzr5xJEE.js"
	},
	"/assets/troca-tela-tv-pinhais-DPqOnlAd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-Mxtj7Z7waX1E0thSZ4kqyBwmve0\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 83,
		"path": "../client/assets/troca-tela-tv-pinhais-DPqOnlAd.js"
	},
	"/assets/truck-BLn56NCf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"196-6KjlmcVDy94YZl44nfuAYOd3zQk\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 406,
		"path": "../client/assets/truck-BLn56NCf.js"
	},
	"/assets/troca-tela-tv-sao-jose-dos-pinhais-DPqOnlAd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-Mxtj7Z7waX1E0thSZ4kqyBwmve0\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 83,
		"path": "../client/assets/troca-tela-tv-sao-jose-dos-pinhais-DPqOnlAd.js"
	},
	"/assets/tv-smart-curitiba-DbMqb3Hl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"59-EsXfLujrwrsetJavU66CjP6JfnY\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 89,
		"path": "../client/assets/tv-smart-curitiba-DbMqb3Hl.js"
	},
	"/assets/tv-smart-bancada-ZX-XNzFA.jpg": {
		"type": "image/jpeg",
		"etag": "\"114fc-Erf8LH7V+rOlEa5s6HERjn6ylAU\"",
		"mtime": "2026-08-23T05:47:50.429Z",
		"size": 70908,
		"path": "../client/assets/tv-smart-bancada-ZX-XNzFA.jpg"
	},
	"/assets/tvServicoContent-DfVbJqtl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3fe9-F1gXikKaohxd3mD9GZNmKCb8CYM\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 16361,
		"path": "../client/assets/tvServicoContent-DfVbJqtl.js"
	},
	"/assets/typeof-B5XbjTb1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10f-yPXEOGyFHb1Ws7OoWyWNEEBz4mQ\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 271,
		"path": "../client/assets/typeof-B5XbjTb1.js"
	},
	"/assets/tvSmartFaqs-BYQcngGW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"695-uQYTcGHDklPZnZa0FPyoul1QJSc\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 1685,
		"path": "../client/assets/tvSmartFaqs-BYQcngGW.js"
	},
	"/assets/tv-smart-ferramentas-H02wO9eu.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a317-OHGoXUtU/Cpo4KtOPi/RyX4LjUY\"",
		"mtime": "2026-08-23T05:47:50.429Z",
		"size": 107287,
		"path": "../client/assets/tv-smart-ferramentas-H02wO9eu.jpg"
	},
	"/assets/tv-troca-tela-DatspfuL.jpg": {
		"type": "image/jpeg",
		"etag": "\"fe37-iciRzCqt8GtL4N43QJZWZyVqaLw\"",
		"mtime": "2026-08-23T05:47:50.429Z",
		"size": 65079,
		"path": "../client/assets/tv-troca-tela-DatspfuL.jpg"
	},
	"/assets/types-CabHi02A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dce2-ww03kUmNL++7M7apd/kGnBp+uPU\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 56546,
		"path": "../client/assets/types-CabHi02A.js"
	},
	"/assets/upgrade-hardware-Bk7L7TJX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21e1-jJ/SZSG2bLl1uX8BFJ5ReVBiSQw\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 8673,
		"path": "../client/assets/upgrade-hardware-Bk7L7TJX.js"
	},
	"/assets/upgrade-ssd-videogame-BXLga0an.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-DKbvQdhxhWimYWJxewuFWnzfNMY\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 83,
		"path": "../client/assets/upgrade-ssd-videogame-BXLga0an.js"
	},
	"/assets/urgencyWindow-BG7uqy0u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d9-Ii37BU6toXszAaOHwqc9E3YOvA8\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 217,
		"path": "../client/assets/urgencyWindow-BG7uqy0u.js"
	},
	"/assets/upload-CB1ak7LE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e6-tIxvgGBAWMXfR28le9Us1Dn70ko\"",
		"mtime": "2026-08-23T05:47:50.427Z",
		"size": 230,
		"path": "../client/assets/upload-CB1ak7LE.js"
	},
	"/assets/user-check-CwQypTep.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f3-9Y+2UgaA2KjWZn2nRpVq29RWnTU\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 243,
		"path": "../client/assets/user-check-CwQypTep.js"
	},
	"/assets/userLocation-Bf5g9NQY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d5d-yaVh+ykHFdUtiL2iqOn2LQIagjs\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 3421,
		"path": "../client/assets/userLocation-Bf5g9NQY.js"
	},
	"/assets/utils-pd4cSVW-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7621-YRbOaB1AlYFikB6ccbhOxoqRXCM\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 30241,
		"path": "../client/assets/utils-pd4cSVW-.js"
	},
	"/assets/verificar-BHbDTa4-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30f1-CUa7P6JLjASRz7eRVGOxRWHnpwg\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 12529,
		"path": "../client/assets/verificar-BHbDTa4-.js"
	},
	"/assets/wallet-CIRF0sYP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11e-aOEnJ7er3pCLAjNMnYtltcSysF0\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 286,
		"path": "../client/assets/wallet-CIRF0sYP.js"
	},
	"/assets/washing-machine-BxOS6vKa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15c-FQLm1PjPvxvYpezpdnI29g3tsZA\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 348,
		"path": "../client/assets/washing-machine-BxOS6vKa.js"
	},
	"/assets/web-vitals-D2-WfnX_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2152-FPO1tohBsInk42BzsWvV/V154hA\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 8530,
		"path": "../client/assets/web-vitals-D2-WfnX_.js"
	},
	"/assets/whatsappB2B-sRXpZUEj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c9-DVqGmsrBOaoKyjeT2LOR4H7M5qQ\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 1225,
		"path": "../client/assets/whatsappB2B-sRXpZUEj.js"
	},
	"/assets/whatsappTemplates-CXEbB2uL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6f5-T30yK+42fFJ0Qn6Rar+frhtQANs\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 1781,
		"path": "../client/assets/whatsappTemplates-CXEbB2uL.js"
	},
	"/assets/wifi-D7Z_tGYQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"118-kKRoX1fdRnHNaWmJVvoXOhuoOZ0\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 280,
		"path": "../client/assets/wifi-D7Z_tGYQ.js"
	},
	"/assets/x-BseqGY2W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9a-qJpDqJ+m5SEwIYtGzCYyYTNylc8\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 154,
		"path": "../client/assets/x-BseqGY2W.js"
	},
	"/assets/wifi-mesh-instalacao-CJWLr8Xu.jpg": {
		"type": "image/jpeg",
		"etag": "\"10a05-m+tADLvPuO/7jKbujXhvqNClajE\"",
		"mtime": "2026-08-23T05:47:50.429Z",
		"size": 68101,
		"path": "../client/assets/wifi-mesh-instalacao-CJWLr8Xu.jpg"
	},
	"/assets/xaxim-curitiba-CWlF0OmG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b2-u7I46MUjLj/TTDwFIFGJfFPqFfE\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 690,
		"path": "../client/assets/xaxim-curitiba-CWlF0OmG.js"
	},
	"/assets/zeladoria-predial-curitiba-B4uPwuql.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"55-Vzvujj+lYiSprxTDCmLBr2WqqF4\"",
		"mtime": "2026-08-23T05:47:50.428Z",
		"size": 85,
		"path": "../client/assets/zeladoria-predial-curitiba-B4uPwuql.js"
	},
	"/relatorios/ads-seo-status.json": {
		"type": "application/json",
		"etag": "\"449-oOhtHIx1O1fo9n/0OtgLjfr5LGM\"",
		"mtime": "2026-08-23T05:47:53.014Z",
		"size": 1097,
		"path": "../client/relatorios/ads-seo-status.json"
	},
	"/relatorios/faq-parity.csv": {
		"type": "text/csv; charset=utf-8",
		"etag": "\"234c-Lxwo/3s2XeImpNrsDqCfyNk4KIM\"",
		"mtime": "2026-08-23T05:47:53.003Z",
		"size": 9036,
		"path": "../client/relatorios/faq-parity.csv"
	},
	"/relatorios/indexabilidade.md": {
		"type": "text/markdown; charset=utf-8",
		"etag": "\"4529-hXraTuj5XanWak/Fob2G71l7WBQ\"",
		"mtime": "2026-08-23T05:47:53.014Z",
		"size": 17705,
		"path": "../client/relatorios/indexabilidade.md"
	},
	"/relatorios/midia-real.json": {
		"type": "application/json",
		"etag": "\"177-3gvYAFoVnLYE3Lgw0At9k8A9FkE\"",
		"mtime": "2026-08-23T05:47:53.014Z",
		"size": 375,
		"path": "../client/relatorios/midia-real.json"
	},
	"/relatorios/midia-real.md": {
		"type": "text/markdown; charset=utf-8",
		"etag": "\"1f9-SFTCA7CViO2AIM+t9LzUj5dOkmc\"",
		"mtime": "2026-08-23T05:47:53.014Z",
		"size": 505,
		"path": "../client/relatorios/midia-real.md"
	},
	"/relatorios/indexabilidade.json": {
		"type": "application/json",
		"etag": "\"2353f-QO4igArs9lHTui37u6FrNjQgD50\"",
		"mtime": "2026-08-23T05:47:53.014Z",
		"size": 144703,
		"path": "../client/relatorios/indexabilidade.json"
	},
	"/relatorios/schema-alinhamento.md": {
		"type": "text/markdown; charset=utf-8",
		"etag": "\"249-YA2axqlXX48jhyz4BDy6qdT+mLI\"",
		"mtime": "2026-08-23T05:47:53.014Z",
		"size": 585,
		"path": "../client/relatorios/schema-alinhamento.md"
	},
	"/icons/apple-splash-1170-2532.png": {
		"type": "image/png",
		"etag": "\"254bf-weUyykR8wZW7ZiJvvEiaUGsq/No\"",
		"mtime": "2026-08-23T05:47:53.003Z",
		"size": 152767,
		"path": "../client/icons/apple-splash-1170-2532.png"
	},
	"/icons/apple-splash-1125-2436.png": {
		"type": "image/png",
		"etag": "\"22ee8-nNWgtW/KaEqWT17jDnrWohv978Q\"",
		"mtime": "2026-08-23T05:47:53.012Z",
		"size": 143080,
		"path": "../client/icons/apple-splash-1125-2436.png"
	},
	"/icons/apple-splash-1179-2556.png": {
		"type": "image/png",
		"etag": "\"25e97-LPolVNW5kVzdWivZrE0Ta+0lzbU\"",
		"mtime": "2026-08-23T05:47:53.013Z",
		"size": 155287,
		"path": "../client/icons/apple-splash-1179-2556.png"
	},
	"/icons/apple-splash-1242-2688.png": {
		"type": "image/png",
		"etag": "\"2a203-yA1Kgn+yyvm4pH0bMrtbPhravuk\"",
		"mtime": "2026-08-23T05:47:53.012Z",
		"size": 172547,
		"path": "../client/icons/apple-splash-1242-2688.png"
	},
	"/icons/apple-splash-1284-2778.png": {
		"type": "image/png",
		"etag": "\"2ccd4-Yjsq8NlkgB+gMV63uoQyluGoHHQ\"",
		"mtime": "2026-08-23T05:47:53.012Z",
		"size": 183508,
		"path": "../client/icons/apple-splash-1284-2778.png"
	},
	"/icons/apple-splash-1290-2796.png": {
		"type": "image/png",
		"etag": "\"2d205-2IBpXuYQTvsOon6dlmezSToeFk4\"",
		"mtime": "2026-08-23T05:47:53.012Z",
		"size": 184837,
		"path": "../client/icons/apple-splash-1290-2796.png"
	},
	"/icons/apple-splash-1536-2048.png": {
		"type": "image/png",
		"etag": "\"3e151-84nLakzCsR7FoON+pukHrmGgbYU\"",
		"mtime": "2026-08-23T05:47:53.013Z",
		"size": 254289,
		"path": "../client/icons/apple-splash-1536-2048.png"
	},
	"/icons/apple-splash-750-1334.png": {
		"type": "image/png",
		"etag": "\"f9db-lk/eDtQIKqo7HZ6v28wYMqszlbM\"",
		"mtime": "2026-08-23T05:47:53.013Z",
		"size": 63963,
		"path": "../client/icons/apple-splash-750-1334.png"
	},
	"/icons/apple-splash-828-1792.png": {
		"type": "image/png",
		"etag": "\"14127-joHyLUOZiz1JCxSenhknJXQhhDM\"",
		"mtime": "2026-08-23T05:47:53.013Z",
		"size": 82215,
		"path": "../client/icons/apple-splash-828-1792.png"
	},
	"/icons/apple-touch-icon-120.png": {
		"type": "image/png",
		"etag": "\"30fd-1+ipUT+1MWWRPAIQFoUSiv0iXhE\"",
		"mtime": "2026-08-23T05:47:53.013Z",
		"size": 12541,
		"path": "../client/icons/apple-touch-icon-120.png"
	},
	"/icons/apple-splash-1668-2388.png": {
		"type": "image/png",
		"etag": "\"48761-rs1FfqPIzPTHQXBbVbiSrdfYbfk\"",
		"mtime": "2026-08-23T05:47:53.013Z",
		"size": 296801,
		"path": "../client/icons/apple-splash-1668-2388.png"
	},
	"/icons/apple-splash-2048-2732.png": {
		"type": "image/png",
		"etag": "\"66509-h0CUQhU+jfq4XVK00enYN3eGvaA\"",
		"mtime": "2026-08-23T05:47:53.013Z",
		"size": 419081,
		"path": "../client/icons/apple-splash-2048-2732.png"
	},
	"/icons/apple-touch-icon-152.png": {
		"type": "image/png",
		"etag": "\"4bc0-8o0/N+vmwqG+xbWKCMKklkO2Ij0\"",
		"mtime": "2026-08-23T05:47:53.013Z",
		"size": 19392,
		"path": "../client/icons/apple-touch-icon-152.png"
	},
	"/reports/social-report-v2.json": {
		"type": "application/json",
		"etag": "\"e2126-X/OILHVFMjKlJrVfjfwl2L+QWmQ\"",
		"mtime": "2026-08-23T05:47:53.004Z",
		"size": 925990,
		"path": "../client/reports/social-report-v2.json"
	},
	"/icons/apple-touch-icon-180.png": {
		"type": "image/png",
		"etag": "\"684c-dXMro/AUNJON17QdpCExjHasQOc\"",
		"mtime": "2026-08-23T05:47:53.013Z",
		"size": 26700,
		"path": "../client/icons/apple-touch-icon-180.png"
	},
	"/icons/apple-touch-icon-167.png": {
		"type": "image/png",
		"etag": "\"5aef-qpAOGqJ7jbzDLjJ1wTLqzuNwq8o\"",
		"mtime": "2026-08-23T05:47:53.013Z",
		"size": 23279,
		"path": "../client/icons/apple-touch-icon-167.png"
	},
	"/icons/icon-192.png": {
		"type": "image/png",
		"etag": "\"7605-yJxZx/T3vKutWwhxfsLmWMdcWbg\"",
		"mtime": "2026-08-23T05:47:53.014Z",
		"size": 30213,
		"path": "../client/icons/icon-192.png"
	},
	"/icons/icon-512.png": {
		"type": "image/png",
		"etag": "\"35787-3IXQ1qXlwjqlXWYmhi4qfSHpXLk\"",
		"mtime": "2026-08-23T05:47:53.014Z",
		"size": 219015,
		"path": "../client/icons/icon-512.png"
	},
	"/icons/icon-maskable-192.png": {
		"type": "image/png",
		"etag": "\"40f4-xBlMVBO1UCSnMhyh5X7cZfXrlW4\"",
		"mtime": "2026-08-23T05:47:53.014Z",
		"size": 16628,
		"path": "../client/icons/icon-maskable-192.png"
	},
	"/icons/icon-maskable-512.png": {
		"type": "image/png",
		"etag": "\"1cabe-7omJ+8rY5JB+CumQij3qcju6xus\"",
		"mtime": "2026-08-23T05:47:53.014Z",
		"size": 117438,
		"path": "../client/icons/icon-maskable-512.png"
	},
	"/banners/preciso-de-um-tecnico-640.gif": {
		"type": "image/gif",
		"etag": "\"570b0-wkWuzoL3wuRRKrxumd4wA7brAU8\"",
		"mtime": "2026-08-23T05:47:53.003Z",
		"size": 356528,
		"path": "../client/banners/preciso-de-um-tecnico-640.gif"
	},
	"/banners/preciso-de-um-tecnico-640.png": {
		"type": "image/png",
		"etag": "\"1156a-z9Mh2hMTfp8CeXOu/ms/LdCvEkA\"",
		"mtime": "2026-08-23T05:47:53.006Z",
		"size": 71018,
		"path": "../client/banners/preciso-de-um-tecnico-640.png"
	},
	"/banners/preciso-de-um-tecnico-ar-condicionado-640.png": {
		"type": "image/png",
		"etag": "\"114f3-cH7Dhn07gR7GRrfTbSQB4btuywc\"",
		"mtime": "2026-08-23T05:47:53.007Z",
		"size": 70899,
		"path": "../client/banners/preciso-de-um-tecnico-ar-condicionado-640.png"
	},
	"/banners/preciso-de-um-tecnico-ar-condicionado-640.gif": {
		"type": "image/gif",
		"etag": "\"5722e-kiNvR2jWZf1qng8B23OLL1uZHs4\"",
		"mtime": "2026-08-23T05:47:53.007Z",
		"size": 356910,
		"path": "../client/banners/preciso-de-um-tecnico-ar-condicionado-640.gif"
	},
	"/banners/preciso-de-um-tecnico-ar-condicionado.png": {
		"type": "image/png",
		"etag": "\"a8c5-uXFrRQkHMS8LJmMi6FfmRHD7KP8\"",
		"mtime": "2026-08-23T05:47:53.008Z",
		"size": 43205,
		"path": "../client/banners/preciso-de-um-tecnico-ar-condicionado.png"
	},
	"/banners/preciso-de-um-tecnico-cftv-640.gif": {
		"type": "image/gif",
		"etag": "\"562bb-56OfPGbz3RYG4emAerDevcHJC88\"",
		"mtime": "2026-08-23T05:47:53.007Z",
		"size": 352955,
		"path": "../client/banners/preciso-de-um-tecnico-cftv-640.gif"
	},
	"/banners/preciso-de-um-tecnico-cftv-640.png": {
		"type": "image/png",
		"etag": "\"11293-9w/Zk79bnvi8PySgWElI3ZVcrJY\"",
		"mtime": "2026-08-23T05:47:53.008Z",
		"size": 70291,
		"path": "../client/banners/preciso-de-um-tecnico-cftv-640.png"
	},
	"/banners/preciso-de-um-tecnico-cftv.png": {
		"type": "image/png",
		"etag": "\"a830-8ORrRC6hQhrweoS6SSBarAfJmqw\"",
		"mtime": "2026-08-23T05:47:53.008Z",
		"size": 43056,
		"path": "../client/banners/preciso-de-um-tecnico-cftv.png"
	},
	"/banners/preciso-de-um-tecnico-eletrica-640.png": {
		"type": "image/png",
		"etag": "\"11615-XeWcGNC71s0LEL8e8OuBozBbkpY\"",
		"mtime": "2026-08-23T05:47:53.008Z",
		"size": 71189,
		"path": "../client/banners/preciso-de-um-tecnico-eletrica-640.png"
	},
	"/banners/preciso-de-um-tecnico-eletrica-640.gif": {
		"type": "image/gif",
		"etag": "\"57104-lMJn5dFJ4xhDK3QK7llixy3pN40\"",
		"mtime": "2026-08-23T05:47:53.012Z",
		"size": 356612,
		"path": "../client/banners/preciso-de-um-tecnico-eletrica-640.gif"
	},
	"/banners/preciso-de-um-tecnico-eletrica.png": {
		"type": "image/png",
		"etag": "\"aadc-07mgWvGYc+MRXYJ4LITemvOgoHA\"",
		"mtime": "2026-08-23T05:47:53.009Z",
		"size": 43740,
		"path": "../client/banners/preciso-de-um-tecnico-eletrica.png"
	},
	"/banners/preciso-de-um-tecnico-ar-condicionado.gif": {
		"type": "image/gif",
		"etag": "\"9f321-y0UBOHAZ2QfTntHryN76eG5RI8I\"",
		"mtime": "2026-08-23T05:47:53.007Z",
		"size": 652065,
		"path": "../client/banners/preciso-de-um-tecnico-ar-condicionado.gif"
	},
	"/banners/preciso-de-um-tecnico-informatica-640.png": {
		"type": "image/png",
		"etag": "\"11268-C01d57JhWCaJQ/y3KTPXg26VVq4\"",
		"mtime": "2026-08-23T05:47:53.009Z",
		"size": 70248,
		"path": "../client/banners/preciso-de-um-tecnico-informatica-640.png"
	},
	"/banners/preciso-de-um-tecnico-informatica-640.gif": {
		"type": "image/gif",
		"etag": "\"56393-MPr5/6XjDYj9gvBuodqzDaSid2s\"",
		"mtime": "2026-08-23T05:47:53.009Z",
		"size": 353171,
		"path": "../client/banners/preciso-de-um-tecnico-informatica-640.gif"
	},
	"/banners/preciso-de-um-tecnico-informatica.png": {
		"type": "image/png",
		"etag": "\"aa0e-qFdkq2HRibULBcTt0dy8sBdpQg4\"",
		"mtime": "2026-08-23T05:47:53.009Z",
		"size": 43534,
		"path": "../client/banners/preciso-de-um-tecnico-informatica.png"
	},
	"/banners/preciso-de-um-tecnico-cftv.gif": {
		"type": "image/gif",
		"etag": "\"9e92b-6wRJFs0K4qmq9Qy2WoCy/LVIgZs\"",
		"mtime": "2026-08-23T05:47:53.008Z",
		"size": 649515,
		"path": "../client/banners/preciso-de-um-tecnico-cftv.gif"
	},
	"/banners/preciso-de-um-tecnico-eletrica.gif": {
		"type": "image/gif",
		"etag": "\"9f486-vNPtkYWXxacJG3PWGXEYhCGgSKE\"",
		"mtime": "2026-08-23T05:47:53.008Z",
		"size": 652422,
		"path": "../client/banners/preciso-de-um-tecnico-eletrica.gif"
	},
	"/banners/preciso-de-um-tecnico-informatica.gif": {
		"type": "image/gif",
		"etag": "\"9ee7c-r0UEf/X4yyYCYVAA6Tu9y2IEA4g\"",
		"mtime": "2026-08-23T05:47:53.010Z",
		"size": 650876,
		"path": "../client/banners/preciso-de-um-tecnico-informatica.gif"
	},
	"/banners/preciso-de-um-tecnico.gif": {
		"type": "image/gif",
		"etag": "\"9f229-+M/P2xrgax3Fx7DABG8++5PjHSQ\"",
		"mtime": "2026-08-23T05:47:53.009Z",
		"size": 651817,
		"path": "../client/banners/preciso-de-um-tecnico.gif"
	},
	"/banners/preciso-de-um-tecnico.png": {
		"type": "image/png",
		"etag": "\"a836-uY8JhhMZXyInTL0gxjcb0NCUSvQ\"",
		"mtime": "2026-08-23T05:47:53.010Z",
		"size": 43062,
		"path": "../client/banners/preciso-de-um-tecnico.png"
	},
	"/blog/casa-container-2-dormitorios.jpg": {
		"type": "image/jpeg",
		"etag": "\"1eab6-f19GlXzQurAMiqajzg9E4no5A/4\"",
		"mtime": "2026-08-23T05:47:53.011Z",
		"size": 125622,
		"path": "../client/blog/casa-container-2-dormitorios.jpg"
	},
	"/blog/assistencia-tecnica-solda.jpg": {
		"type": "image/jpeg",
		"etag": "\"3dbd5-soyAHcxAOx9mXRufpXgT3HQsB5o\"",
		"mtime": "2026-08-23T05:47:53.003Z",
		"size": 252885,
		"path": "../client/blog/assistencia-tecnica-solda.jpg"
	},
	"/blog/casa-container-suspensa.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c196-djX6ag4+PuVXFDAVjmRJ0N16bbo\"",
		"mtime": "2026-08-23T05:47:53.010Z",
		"size": 115094,
		"path": "../client/blog/casa-container-suspensa.jpg"
	},
	"/blog/casa-steel-frame.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ff4a-Ab+W5Ajo6boZvR+Uo6yLHmVK67c\"",
		"mtime": "2026-08-23T05:47:53.010Z",
		"size": 130890,
		"path": "../client/blog/casa-steel-frame.jpg"
	},
	"/blog/conserto-maquina-lavar-sjp.jpg": {
		"type": "image/jpeg",
		"etag": "\"19fd6-noa/JG3+KAnBLND5UeY8mLxcIPc\"",
		"mtime": "2026-08-23T05:47:53.010Z",
		"size": 106454,
		"path": "../client/blog/conserto-maquina-lavar-sjp.jpg"
	},
	"/blog/instalacao-ar-condicionado-curitiba.jpg": {
		"type": "image/jpeg",
		"etag": "\"1152b-VyM4gJj55wTzDL5Eq2zwtrY4gFw\"",
		"mtime": "2026-08-23T05:47:53.010Z",
		"size": 70955,
		"path": "../client/blog/instalacao-ar-condicionado-curitiba.jpg"
	},
	"/blog/cpu-cooler-heatsink.jpg": {
		"type": "image/jpeg",
		"etag": "\"456b1-u7z/Rd7Jmxo8OVDT+hBNtATqOeQ\"",
		"mtime": "2026-08-23T05:47:53.010Z",
		"size": 284337,
		"path": "../client/blog/cpu-cooler-heatsink.jpg"
	},
	"/blog/limpeza-interna-pc-fan.jpg": {
		"type": "image/jpeg",
		"etag": "\"639b9-skg/vvmkN4lXSsgbVz/CJVOrSA4\"",
		"mtime": "2026-08-23T05:47:53.010Z",
		"size": 407993,
		"path": "../client/blog/limpeza-interna-pc-fan.jpg"
	},
	"/blog/manutencao-pc-gamer-watercooler.jpg": {
		"type": "image/jpeg",
		"etag": "\"2d94b-bhS0dif5oy6kLDD5adZaWH7OCts\"",
		"mtime": "2026-08-23T05:47:53.011Z",
		"size": 186699,
		"path": "../client/blog/manutencao-pc-gamer-watercooler.jpg"
	},
	"/blog/manutencao-computador-tecnico.jpg": {
		"type": "image/jpeg",
		"etag": "\"527bd-URT7/hQqyGp/96750TADEUjKk1M\"",
		"mtime": "2026-08-23T05:47:53.011Z",
		"size": 337853,
		"path": "../client/blog/manutencao-computador-tecnico.jpg"
	},
	"/blog/motherboard-fan-closeup.jpg": {
		"type": "image/jpeg",
		"etag": "\"2fa13-8toQhqZhQMBQsfvr+lGFttZdJts\"",
		"mtime": "2026-08-23T05:47:53.011Z",
		"size": 195091,
		"path": "../client/blog/motherboard-fan-closeup.jpg"
	},
	"/blog/pasta-termica-aplicacao.jpg": {
		"type": "image/jpeg",
		"etag": "\"3e5e2-O6H98MMOJRwzmiuNIsrb50KbH9w\"",
		"mtime": "2026-08-23T05:47:53.011Z",
		"size": 255458,
		"path": "../client/blog/pasta-termica-aplicacao.jpg"
	},
	"/blog/pc-gamer-rgb.jpg": {
		"type": "image/jpeg",
		"etag": "\"41168-79WrPUsJbcyjCevV7jGSSeGhoHI\"",
		"mtime": "2026-08-23T05:47:53.011Z",
		"size": 266600,
		"path": "../client/blog/pc-gamer-rgb.jpg"
	},
	"/blog/placeholder.svg": {
		"type": "image/svg+xml",
		"etag": "\"287-pceitxxbsLZF1MSducXZvawc+h0\"",
		"mtime": "2026-08-23T05:47:53.011Z",
		"size": 647,
		"path": "../client/blog/placeholder.svg"
	},
	"/blog/provedores-internet-bairro.jpg": {
		"type": "image/jpeg",
		"etag": "\"25f0b-FFrdTyAAbTTmqC4fdfI1qRLsCgk\"",
		"mtime": "2026-08-23T05:47:53.012Z",
		"size": 155403,
		"path": "../client/blog/provedores-internet-bairro.jpg"
	},
	"/blog/reparo-placa-mae.jpg": {
		"type": "image/jpeg",
		"etag": "\"262fb-lVe0RuxgGqhHgF06OSLVkVuDWQ8\"",
		"mtime": "2026-08-23T05:47:53.012Z",
		"size": 156411,
		"path": "../client/blog/reparo-placa-mae.jpg"
	},
	"/blog/vaso-sanitario-inteligente.jpg": {
		"type": "image/jpeg",
		"etag": "\"f305-5oQmZhZ9mwR4r9SwZrqmQy47whM\"",
		"mtime": "2026-08-23T05:47:53.011Z",
		"size": 62213,
		"path": "../client/blog/vaso-sanitario-inteligente.jpg"
	},
	"/reports/og-thumbs-v2/og-aHR0cHM6Ly93d3cubWVzdHJl.jpg": {
		"type": "image/jpeg",
		"etag": "\"48e8-JwyPaQ09SsLWKDogX+mGqAosAT4\"",
		"mtime": "2026-08-23T05:47:53.004Z",
		"size": 18664,
		"path": "../client/reports/og-thumbs-v2/og-aHR0cHM6Ly93d3cubWVzdHJl.jpg"
	},
	"/blog/suporte-remoto-helpdesk.jpg": {
		"type": "image/jpeg",
		"etag": "\"49d67-XdIMpAwxrgVvbIUX/FvuZbsTr5I\"",
		"mtime": "2026-08-23T05:47:53.012Z",
		"size": 302439,
		"path": "../client/blog/suporte-remoto-helpdesk.jpg"
	},
	"/blog/covers/ar-condicionado-nao-gela-causas-conserto.webp": {
		"type": "image/webp",
		"etag": "\"9f9c-9MoMLkkeeXixLUHMLepCp/E0eKc\"",
		"mtime": "2026-08-23T05:47:53.015Z",
		"size": 40860,
		"path": "../client/blog/covers/ar-condicionado-nao-gela-causas-conserto.webp"
	},
	"/blog/covers/conserto-placa-mae-notebook-curitiba.webp": {
		"type": "image/webp",
		"etag": "\"b876-8uYOmJMYHt6HpEAImsqDMu4FQRA\"",
		"mtime": "2026-08-23T05:47:53.015Z",
		"size": 47222,
		"path": "../client/blog/covers/conserto-placa-mae-notebook-curitiba.webp"
	},
	"/blog/covers/geladeira-fazendo-barulho-quando-preocupar.webp": {
		"type": "image/webp",
		"etag": "\"10d12-t/+nieOt2dZSp1CqRvNCc7TlKhE\"",
		"mtime": "2026-08-23T05:47:53.004Z",
		"size": 68882,
		"path": "../client/blog/covers/geladeira-fazendo-barulho-quando-preocupar.webp"
	},
	"/blog/covers/iphone-bateria-viciada-quando-trocar.webp": {
		"type": "image/webp",
		"etag": "\"7de8-zErZuYhaMoVXlZNWmn+vDiD1YxE\"",
		"mtime": "2026-08-23T05:47:53.014Z",
		"size": 32232,
		"path": "../client/blog/covers/iphone-bateria-viciada-quando-trocar.webp"
	},
	"/blog/covers/tv-com-tela-quebrada-vale-a-pena-consertar.webp": {
		"type": "image/webp",
		"etag": "\"8a04-bHMLd/z0B3WSz22T05zZRu/xroE\"",
		"mtime": "2026-08-23T05:47:53.014Z",
		"size": 35332,
		"path": "../client/blog/covers/tv-com-tela-quebrada-vale-a-pena-consertar.webp"
	},
	"/blog/covers/maquina-de-lavar-nao-centrifuga-causas.webp": {
		"type": "image/webp",
		"etag": "\"18d3c-OVjpw12iwmJaDfZSCIM02cG6TeY\"",
		"mtime": "2026-08-23T05:47:53.014Z",
		"size": 101692,
		"path": "../client/blog/covers/maquina-de-lavar-nao-centrifuga-causas.webp"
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
