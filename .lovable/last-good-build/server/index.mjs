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
		"mtime": "2026-08-23T04:52:03.595Z",
		"size": 32,
		"path": "../client/3230f397867a870af9beb5f596be2737.txt"
	},
	"/ads.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"5c-uyVuYPUPJuhBPG1azHB6XdmcjEg\"",
		"mtime": "2026-08-23T04:52:03.585Z",
		"size": 92,
		"path": "../client/ads.txt"
	},
	"/favicon-32.png": {
		"type": "image/png",
		"etag": "\"713-2UyVsDc8PcY9hmLV9qe2Q14RTSk\"",
		"mtime": "2026-08-23T04:52:03.595Z",
		"size": 1811,
		"path": "../client/favicon-32.png"
	},
	"/atom.xml": {
		"type": "application/xml",
		"etag": "\"92be-hk0YWU5SmWYwe7fvNv0SUmA6LuA\"",
		"mtime": "2026-08-23T04:52:03.595Z",
		"size": 37566,
		"path": "../client/atom.xml"
	},
	"/favicon-16.png": {
		"type": "image/png",
		"etag": "\"298-X3IGx+nZyqXVIhFuxQDWlBpLDiI\"",
		"mtime": "2026-08-23T04:52:03.586Z",
		"size": 664,
		"path": "../client/favicon-16.png"
	},
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"9e5-Zwj6rxStrZROPEe0OxaqpZEzIZM\"",
		"mtime": "2026-08-23T04:52:03.586Z",
		"size": 2533,
		"path": "../client/favicon.ico"
	},
	"/llms.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"1994-2De8Hu2gpGfVnnUi4exKSZTHzQc\"",
		"mtime": "2026-08-23T04:52:03.586Z",
		"size": 6548,
		"path": "../client/llms.txt"
	},
	"/manifest.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"83d-LCDM+Uyk4R8qrp61dBmNRS0o7TY\"",
		"mtime": "2026-08-23T04:52:03.586Z",
		"size": 2109,
		"path": "../client/manifest.webmanifest"
	},
	"/logo.jpg": {
		"type": "image/jpeg",
		"etag": "\"d5cd-+39zIYBHQYVhgNXuN5nT4JSLvXs\"",
		"mtime": "2026-08-23T04:52:03.586Z",
		"size": 54733,
		"path": "../client/logo.jpg"
	},
	"/sitemap-auto.xml": {
		"type": "application/xml",
		"etag": "\"39b8-5imlR2A17g80qG74jDgws/y4eQs\"",
		"mtime": "2026-08-23T04:52:03.586Z",
		"size": 14776,
		"path": "../client/sitemap-auto.xml"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"1b975-G9t6hbiAXgFY7AnxckPkhW55oTg\"",
		"mtime": "2026-08-23T04:52:03.586Z",
		"size": 113013,
		"path": "../client/favicon.png"
	},
	"/rss.xml": {
		"type": "application/xml",
		"etag": "\"6e61-V/IEX3r2rl9g+zk4ytrC+SRkD+A\"",
		"mtime": "2026-08-23T04:52:03.586Z",
		"size": 28257,
		"path": "../client/rss.xml"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a8f-yYR/hfa19EkWy5T5OLCZcDaX1zg\"",
		"mtime": "2026-08-23T04:52:03.586Z",
		"size": 2703,
		"path": "../client/robots.txt"
	},
	"/sitemap-blog.xml": {
		"type": "application/xml",
		"etag": "\"4466-eFeDrSlzAFNCm6t9pzDEYYrs5fQ\"",
		"mtime": "2026-08-23T04:52:03.587Z",
		"size": 17510,
		"path": "../client/sitemap-blog.xml"
	},
	"/og-image.jpg": {
		"type": "image/jpeg",
		"etag": "\"1963e-cr64DqZ3qNFMhXCdVJ618veq9Bw\"",
		"mtime": "2026-08-23T04:52:03.587Z",
		"size": 103998,
		"path": "../client/og-image.jpg"
	},
	"/placeholder.svg": {
		"type": "image/svg+xml",
		"etag": "\"cb5-3cfZ/x0uNhX4kurZGAkOBE4K/G0\"",
		"mtime": "2026-08-23T04:52:03.587Z",
		"size": 3253,
		"path": "../client/placeholder.svg"
	},
	"/sitemap-facilities.xml": {
		"type": "application/xml",
		"etag": "\"829-Uxk1Gr01Pnvs5EYTd+6b8Us2r18\"",
		"mtime": "2026-08-23T04:52:03.588Z",
		"size": 2089,
		"path": "../client/sitemap-facilities.xml"
	},
	"/sitemap-hidraulica.xml": {
		"type": "application/xml",
		"etag": "\"156c-96FNavecvRTiArrDj5h1RWmA5ow\"",
		"mtime": "2026-08-23T04:52:03.587Z",
		"size": 5484,
		"path": "../client/sitemap-hidraulica.xml"
	},
	"/sitemap-eletronicos.xml": {
		"type": "application/xml",
		"etag": "\"db94-vzPphoI0R+JWOwWfwBPvJR6kRQE\"",
		"mtime": "2026-08-23T04:52:03.587Z",
		"size": 56212,
		"path": "../client/sitemap-eletronicos.xml"
	},
	"/sitemap-index.xml": {
		"type": "application/xml",
		"etag": "\"5db-BSfEUkn2TGCzGjcB9nYA7qR2y7g\"",
		"mtime": "2026-08-23T04:52:03.588Z",
		"size": 1499,
		"path": "../client/sitemap-index.xml"
	},
	"/sitemap-interfones.xml": {
		"type": "application/xml",
		"etag": "\"1552-0Qor3krRFeqGAHzwdZFK5G7aKF8\"",
		"mtime": "2026-08-23T04:52:03.588Z",
		"size": 5458,
		"path": "../client/sitemap-interfones.xml"
	},
	"/sitemap-marcas-silos.xml": {
		"type": "application/xml",
		"etag": "\"409c-1RzRIKH0cG0GFJugtIsQAWBaprY\"",
		"mtime": "2026-08-23T04:52:03.588Z",
		"size": 16540,
		"path": "../client/sitemap-marcas-silos.xml"
	},
	"/apple-touch-icon.png": {
		"type": "image/png",
		"etag": "\"500e-27Jyps6TSZBT0indqApe8dYl8ck\"",
		"mtime": "2026-08-23T04:52:03.587Z",
		"size": 20494,
		"path": "../client/apple-touch-icon.png"
	},
	"/sitemap-construcao.xml": {
		"type": "application/xml",
		"etag": "\"1728f-EZin2b8RG7czylFQY7RthKPsFhM\"",
		"mtime": "2026-08-23T04:52:03.587Z",
		"size": 94863,
		"path": "../client/sitemap-construcao.xml"
	},
	"/sitemap-locations.xml": {
		"type": "application/xml",
		"etag": "\"25f72-hawvj3YfCSnILT9KH2sW1RluZoE\"",
		"mtime": "2026-08-23T04:52:03.587Z",
		"size": 155506,
		"path": "../client/sitemap-locations.xml"
	},
	"/sitemap-neighborhoods.xml": {
		"type": "application/xml",
		"etag": "\"3c7a-vlV/Snjrp6qS0Sq6zKfeBHDY488\"",
		"mtime": "2026-08-23T04:52:03.588Z",
		"size": 15482,
		"path": "../client/sitemap-neighborhoods.xml"
	},
	"/sitemap-services.xml": {
		"type": "application/xml",
		"etag": "\"3f7d-1bFJ7LkRYt6d5X/oN8iQEaTKsLU\"",
		"mtime": "2026-08-23T04:52:03.588Z",
		"size": 16253,
		"path": "../client/sitemap-services.xml"
	},
	"/sitemap-premium.xml": {
		"type": "application/xml",
		"etag": "\"8fb-4hL0fLDldrXKtJ2IxCrAbe/pw+E\"",
		"mtime": "2026-08-23T04:52:03.588Z",
		"size": 2299,
		"path": "../client/sitemap-premium.xml"
	},
	"/sitemap-tecnicos.xml": {
		"type": "application/xml",
		"etag": "\"d776-M7aTf3DBWSQuwA1ueib+2CdBqvM\"",
		"mtime": "2026-08-23T04:52:03.588Z",
		"size": 55158,
		"path": "../client/sitemap-tecnicos.xml"
	},
	"/sitemap-tecnicos-bairros.xml": {
		"type": "application/xml",
		"etag": "\"2b60-Nsn0NVx9YHlCaIKrA1dev+rGn+o\"",
		"mtime": "2026-08-23T04:52:03.588Z",
		"size": 11104,
		"path": "../client/sitemap-tecnicos-bairros.xml"
	},
	"/sitemap-servicos-cidade.xml": {
		"type": "application/xml",
		"etag": "\"1e3f-rmUYmvkcZRj3A+tJ588WCtnas/Q\"",
		"mtime": "2026-08-23T04:52:03.588Z",
		"size": 7743,
		"path": "../client/sitemap-servicos-cidade.xml"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"5db-BSfEUkn2TGCzGjcB9nYA7qR2y7g\"",
		"mtime": "2026-08-23T04:52:03.588Z",
		"size": 1499,
		"path": "../client/sitemap.xml"
	},
	"/assets/AboutServiceTemplate-CRQYx5zx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d69-CZAo7WEFiTSJEsHFC2cYwEqsI0E\"",
		"mtime": "2026-08-23T04:52:00.915Z",
		"size": 7529,
		"path": "../client/assets/AboutServiceTemplate-CRQYx5zx.js"
	},
	"/assets/AlarmesPage-C1-b3J3W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19a-DprBmg9j1o9fwqE5I5zVC5FdtLc\"",
		"mtime": "2026-08-23T04:52:00.915Z",
		"size": 410,
		"path": "../client/assets/AlarmesPage-C1-b3J3W.js"
	},
	"/assets/ArCondicionado-BvTcQtSU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bed-jJhrPCqtX2dUVojHILArvZDMMZg\"",
		"mtime": "2026-08-23T04:52:00.915Z",
		"size": 3053,
		"path": "../client/assets/ArCondicionado-BvTcQtSU.js"
	},
	"/assets/Araucaria-UElu1dfl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"349-gvlCCINuWpOQOO0uJJzUhxPuijI\"",
		"mtime": "2026-08-23T04:52:00.915Z",
		"size": 841,
		"path": "../client/assets/Araucaria-UElu1dfl.js"
	},
	"/assets/AssistenciaPremium-CzYlnJZK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2af3-aPLXzt/vQqdl02HhiML6jg5icRI\"",
		"mtime": "2026-08-23T04:52:00.915Z",
		"size": 10995,
		"path": "../client/assets/AssistenciaPremium-CzYlnJZK.js"
	},
	"/assets/AssistenciaTecnica-ltSUmWC5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2e22-24NZZ4Zl+MS8IR+P6yFMdUvFI5Y\"",
		"mtime": "2026-08-23T04:52:00.915Z",
		"size": 11810,
		"path": "../client/assets/AssistenciaTecnica-ltSUmWC5.js"
	},
	"/assets/B2BCnpjQuickForm-CX4X59ve.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16f4-oWe38Lmi8jrCiXswUjZsfuuj/yY\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 5876,
		"path": "../client/assets/B2BCnpjQuickForm-CX4X59ve.js"
	},
	"/assets/B2BIntake-D1rFb4nh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ab8-MiLtzbG3YPIN/5IJIYR75a8JbUY\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 19128,
		"path": "../client/assets/B2BIntake-D1rFb4nh.js"
	},
	"/assets/AudioRepairPageTemplate-3pECdAFb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"25d9-v8QgQvXLNCiTC+ZstfHYLXdBu+8\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 9689,
		"path": "../client/assets/AudioRepairPageTemplate-3pECdAFb.js"
	},
	"/assets/B2BWhatsAppCTA-DM01pYzS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"706-n+y+ZCQ54cuf+ZCsnLKOLMRJS50\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 1798,
		"path": "../client/assets/B2BWhatsAppCTA-DM01pYzS.js"
	},
	"/assets/BairroServicoPage-DFDZwOZd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4da5-f1nDlnqvD+ssOXhsjGjPXcWvvQA\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 19877,
		"path": "../client/assets/BairroServicoPage-DFDZwOZd.js"
	},
	"/assets/Blog-CgIzZt1n.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38a1-HxUjN5QNI7RnxCAphKy/J2lXwO8\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 14497,
		"path": "../client/assets/Blog-CgIzZt1n.js"
	},
	"/assets/BlogPost-CBCUU62h.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2539-FsAI8wusRlAfhfPWw/wvBhpDHAk\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 9529,
		"path": "../client/assets/BlogPost-CBCUU62h.js"
	},
	"/assets/BusinessInlineCTA-DWrSoyLq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29b-Cxi92gCvnf/NKk8JxLH/1agNEOY\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 667,
		"path": "../client/assets/BusinessInlineCTA-DWrSoyLq.js"
	},
	"/assets/BusinessContinuityPillars-B5yjCMrL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"387-LqyoB/8BkWJLf55jRFCCq7QHL6M\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 903,
		"path": "../client/assets/BusinessContinuityPillars-B5yjCMrL.js"
	},
	"/assets/BairrosAtendidos-C0a4sWmy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d98-4o7jmtlvjK2hqSPv3U5oXtPpLEY\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 7576,
		"path": "../client/assets/BairrosAtendidos-C0a4sWmy.js"
	},
	"/assets/BusinessScopeIndicators-D81lNaf1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ae-YU1KVWLODwJ0W6aKChxTAOO/upw\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 686,
		"path": "../client/assets/BusinessScopeIndicators-D81lNaf1.js"
	},
	"/assets/BarChart-GqpXtBD4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a525-FLrlpWq023+itK2tNw0YZOAE0ss\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 369957,
		"path": "../client/assets/BarChart-GqpXtBD4.js"
	},
	"/assets/CFTV-P7GrJH0i.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"be5-2AGgguJovgIuloeZBZLEvkQgAmk\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 3045,
		"path": "../client/assets/CFTV-P7GrJH0i.js"
	},
	"/assets/BusinessTrustStrip-ZFN0MXK2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ce-v37qhJZINkcPhbY6zjd8Ktr/0xw\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 974,
		"path": "../client/assets/BusinessTrustStrip-ZFN0MXK2.js"
	},
	"/assets/CampoLargo-DnqQf9pL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"336-gYBtWtTfksnekREo/td9gocqSHw\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 822,
		"path": "../client/assets/CampoLargo-DnqQf9pL.js"
	},
	"/assets/CasesRelacionadosBlock-DARo1ek3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"84b-iF0c6Iju/u9ghDLEfo7Oi1DqoZs\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 2123,
		"path": "../client/assets/CasesRelacionadosBlock-DARo1ek3.js"
	},
	"/assets/CidadesAtendidas-D8pWVtoI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21d3-IO2V3GId3ZGsKBcqwXlfA8Qh4uw\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 8659,
		"path": "../client/assets/CidadesAtendidas-D8pWVtoI.js"
	},
	"/assets/ClientTypes-lKKgVZJN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8df-N7n7xw5goK2rhSn17LZrT5Brx70\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 2271,
		"path": "../client/assets/ClientTypes-lKKgVZJN.js"
	},
	"/assets/Colombo-BjvWLO60.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"371-AZlFaj6/FWkomkqluZ4vyh7K4ZY\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 881,
		"path": "../client/assets/Colombo-BjvWLO60.js"
	},
	"/assets/ConfiguracaoWifiCidade-BT3Cx0_j.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"611-SOYYpRF41T8FzCxWVTzTCSCJxTM\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 1553,
		"path": "../client/assets/ConfiguracaoWifiCidade-BT3Cx0_j.js"
	},
	"/assets/ConfiguracaoWifiCuritiba-MEzrZqls.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2196-D67xlZC7foBys/U2a+xKz50bB68\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 8598,
		"path": "../client/assets/ConfiguracaoWifiCuritiba-MEzrZqls.js"
	},
	"/assets/Combination-BRtzDXww.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"56d7-j2m2t9OqJsR73v3YTYnNpMYHYuE\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 22231,
		"path": "../client/assets/Combination-BRtzDXww.js"
	},
	"/assets/ConsertoTVSmartCidade-4snJYknv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"69f-6z9i9J4kevhjBAsKTUoT7mP0JDY\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 1695,
		"path": "../client/assets/ConsertoTVSmartCidade-4snJYknv.js"
	},
	"/assets/ConsertoTVSmartCuritiba-BqSNwyG7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ba3-wlG8ucRfK9AsEgJRE1tVDJQJHsQ\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 7075,
		"path": "../client/assets/ConsertoTVSmartCuritiba-BqSNwyG7.js"
	},
	"/assets/Comunidade-BIHSLKQa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2269-IEKgzOiji5FyhyofBSoByDgPWV4\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 8809,
		"path": "../client/assets/Comunidade-BIHSLKQa.js"
	},
	"/assets/ConsertoVideoGame-CsNcp5qF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"583d-ityv+kZWorsl3X+YBvwYaHEMgsw\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 22589,
		"path": "../client/assets/ConsertoVideoGame-CsNcp5qF.js"
	},
	"/assets/ConstrucaoCategoria-zvhdwvNA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"25d-52KGWD41mh4bpGk2bTIhLtajYlI\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 605,
		"path": "../client/assets/ConstrucaoCategoria-zvhdwvNA.js"
	},
	"/assets/ConstructionPageTemplate-kjY1sNj9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d88-1LrUnam+zF05HgyJZDg2r+cP98Q\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 19848,
		"path": "../client/assets/ConstructionPageTemplate-kjY1sNj9.js"
	},
	"/assets/ContextualServiceLinks-evL6AfaJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41b-4Zpe4ivj7dPPFFFLpDb/p8zHTvo\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 1051,
		"path": "../client/assets/ContextualServiceLinks-evL6AfaJ.js"
	},
	"/assets/Contato-B2tspcRB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24cc-drEky3QjoThCh1Xofn9/5KO/ISA\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 9420,
		"path": "../client/assets/Contato-B2tspcRB.js"
	},
	"/assets/CtaQrCode-DPUlB9nF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a0-K8SSC05YeQtkEuOltF/yrKkHnjY\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 1696,
		"path": "../client/assets/CtaQrCode-DPUlB9nF.js"
	},
	"/assets/Curitiba-BaKWIcel.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"572-CFIJlLnphE4zF+cPBXb0caeNIFQ\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 1394,
		"path": "../client/assets/Curitiba-BaKWIcel.js"
	},
	"/assets/Drywall-BUb6VYNb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cbe-ELVFKZm5iW48o3mwxVffi3L1kPw\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 3262,
		"path": "../client/assets/Drywall-BUb6VYNb.js"
	},
	"/assets/EditorialCallout-hTVgapLE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"469-sIoTNIAf82vEldbv3etJJ05mWEE\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 1129,
		"path": "../client/assets/EditorialCallout-hTVgapLE.js"
	},
	"/assets/ConsertoTelaTV-UFvAc7Sp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"370a-2QQ0eZpwmsHTVFLj7vzWIiBSffs\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 14090,
		"path": "../client/assets/ConsertoTelaTV-UFvAc7Sp.js"
	},
	"/assets/ConsertoTVTCLRoku-BMr_rpIj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8be8-dBu4VaTbY6gwJ/q8k5eLYW2azT0\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 35816,
		"path": "../client/assets/ConsertoTVTCLRoku-BMr_rpIj.js"
	},
	"/assets/CasosPrediais-CN4cjTI9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1415-+4AxVNA1Uy4QeLpQnb5brQSEGaU\"",
		"mtime": "2026-08-23T04:52:00.916Z",
		"size": 5141,
		"path": "../client/assets/CasosPrediais-CN4cjTI9.js"
	},
	"/assets/EletronicosCategoria-B_UZedd9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7e6-o8oWM6T1rM1s3ehpklcZSSo1GkY\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 2022,
		"path": "../client/assets/EletronicosCategoria-B_UZedd9.js"
	},
	"/assets/ExitIntentPopup-Yk7zSHEu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a67-m/oc6jiabhBZzYLxq3LRGpeYrqY\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 2663,
		"path": "../client/assets/ExitIntentPopup-Yk7zSHEu.js"
	},
	"/assets/FAQPageTemplate-D9z6cwBi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d3b-SYiOw3IVKGmqImTWcE3l77roZHk\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 3387,
		"path": "../client/assets/FAQPageTemplate-D9z6cwBi.js"
	},
	"/assets/FacilitiesAltoPadrao-D1J_tOyG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fbd-M799SEL3MKHZoDY9ibh/cS/rd7E\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 8125,
		"path": "../client/assets/FacilitiesAltoPadrao-D1J_tOyG.js"
	},
	"/assets/FacilitiesCondominios-ChKkFfk-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"222a-VQjz6U8QWt31H1C1nAV/vWvZ2j0\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 8746,
		"path": "../client/assets/FacilitiesCondominios-ChKkFfk-.js"
	},
	"/assets/FacilitiesImobiliarias-CCK6TR3Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f7c-ah/JHuw3ngdT8tQBQJBDr/PgziI\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 8060,
		"path": "../client/assets/FacilitiesImobiliarias-CCK6TR3Q.js"
	},
	"/assets/FacilitiesPageShell-LYPWMvN5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6d3-BDBtO+a3dUFaKqQMcx7jRMB3Wbc\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 1747,
		"path": "../client/assets/FacilitiesPageShell-LYPWMvN5.js"
	},
	"/assets/EnterpriseSchemas-DatjQXPx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41d-HkWWv80Az3iFYPsPLQraIp1tyeo\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 1053,
		"path": "../client/assets/EnterpriseSchemas-DatjQXPx.js"
	},
	"/assets/Fechaduras-C7cDuc5B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b66-kr4UkCaLM/zPjMO/nJWmGf5xOEo\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 7014,
		"path": "../client/assets/Fechaduras-C7cDuc5B.js"
	},
	"/assets/FacilitiesNav-t012kDT6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36a0-56A5/Pj1OUpIh8YuNVAB1eCwUtE\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 13984,
		"path": "../client/assets/FacilitiesNav-t012kDT6.js"
	},
	"/assets/Garantia30Anos-4OOfERz4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2234-4d7NSCvXt6eE/M+MJw2PLNpq8tY\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 8756,
		"path": "../client/assets/Garantia30Anos-4OOfERz4.js"
	},
	"/assets/GarantiaBadge-D7KT2sc2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e4-4IDVwxbkSfNZQQ3t1p2/r+leeiQ\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 996,
		"path": "../client/assets/GarantiaBadge-D7KT2sc2.js"
	},
	"/assets/FurnitureAssemblyPageTemplate-BRX_Pn3G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2537-ddpHGyYE6ur59aS3lv9puXt1nCE\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 9527,
		"path": "../client/assets/FurnitureAssemblyPageTemplate-BRX_Pn3G.js"
	},
	"/assets/Garantia15Anos-ScM-ov64.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"221c-xx61k5nW+oQ/W20aGt+J7zygny8\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 8732,
		"path": "../client/assets/Garantia15Anos-ScM-ov64.js"
	},
	"/assets/Garantias-CwjndlX4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"459a-UdJ+UEtIiWXOCEW/Pz797m1wIEA\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 17818,
		"path": "../client/assets/Garantias-CwjndlX4.js"
	},
	"/assets/Guincho-aBSVoZTU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1451-TGIfZ8Y1Z0oAdD2ymnOi+VSm4Sw\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 5201,
		"path": "../client/assets/Guincho-aBSVoZTU.js"
	},
	"/assets/HidraulicaLocal-B8--3VA3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2884-GtOygwUINyqcGqV8c0/7SUNxzzg\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 10372,
		"path": "../client/assets/HidraulicaLocal-B8--3VA3.js"
	},
	"/assets/Hidraulica-BffJHi6q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c1c-ukgKxtti9Ivb5DUwUu4UrpkbF9U\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 7196,
		"path": "../client/assets/Hidraulica-BffJHi6q.js"
	},
	"/assets/HomeFAQ-WJSb1SHn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"abc-D9gi17U83QmsSIwYcNmNc3eBjxQ\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 2748,
		"path": "../client/assets/HomeFAQ-WJSb1SHn.js"
	},
	"/assets/Informatica-9pzWenLr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10cb-au336X31AbjHeIT4JUU+gNaHanw\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 4299,
		"path": "../client/assets/Informatica-9pzWenLr.js"
	},
	"/assets/InformaticaClusterLinks-D_0zBhgN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1154-e0+EcpCedZyS6dY0+MbbcNbhFWE\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 4436,
		"path": "../client/assets/InformaticaClusterLinks-D_0zBhgN.js"
	},
	"/assets/EnterpriseHero-Ct_Kj6Gs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"945-NlgpM5ibMdp9ToWsPpO3VS3WBSI\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 2373,
		"path": "../client/assets/EnterpriseHero-Ct_Kj6Gs.js"
	},
	"/assets/Eletrica-DGi6Z-BT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d99-4ewOmZxDngmJxxwHq6bvNAAB/Sw\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 3481,
		"path": "../client/assets/Eletrica-DGi6Z-BT.js"
	},
	"/assets/Index-DpzeeRYt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9c9e-jM/GRXIqRluy9E0oV2dglioGR4E\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 40094,
		"path": "../client/assets/Index-DpzeeRYt.js"
	},
	"/assets/Facilities-hwRMTNmT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b1d-S3w1dkDupItq5ICS4cPFSDVsPL0\"",
		"mtime": "2026-08-23T04:52:00.917Z",
		"size": 15133,
		"path": "../client/assets/Facilities-hwRMTNmT.js"
	},
	"/assets/Interfones-BMADT3SO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1eaf-XVBhrbNNSejbbPJrX9xq+0pCtgI\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 7855,
		"path": "../client/assets/Interfones-BMADT3SO.js"
	},
	"/assets/InterfonesLocal-wXgBaDNI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2723-+fQlzUeHJvy9/Go94vv4KK+eXb0\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 10019,
		"path": "../client/assets/InterfonesLocal-wXgBaDNI.js"
	},
	"/assets/InternalLinkHub-MylO7e3h.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3dd-W1WXUMTvPCau3dsMdAjnu6lsP94\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 989,
		"path": "../client/assets/InternalLinkHub-MylO7e3h.js"
	},
	"/assets/LazyWhatsAppQuizDialog-Dhxj0Pxe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"975-j6BLkinIODcP7QrdVbIrupCPWAo\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 2421,
		"path": "../client/assets/LazyWhatsAppQuizDialog-Dhxj0Pxe.js"
	},
	"/assets/LeadMagnetPMOC-IhUDPaVC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c69-v9pgj/24rRHDuN3BRUkL8mydCEY\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 15465,
		"path": "../client/assets/LeadMagnetPMOC-IhUDPaVC.js"
	},
	"/assets/LocalBusinessSchema-FnarmPnf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9cd-LxiTddtnzk3yrLugMmvMHwI9Gkg\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 2509,
		"path": "../client/assets/LocalBusinessSchema-FnarmPnf.js"
	},
	"/assets/LineChart-ByhxHq6G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b07-l/J3lT/VI9VMW7X7nJijtqgv6Uo\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 11015,
		"path": "../client/assets/LineChart-ByhxHq6G.js"
	},
	"/assets/InterfoniaPage-_l2jlX2P.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19d-s0e55ZywMM+3Xm3xH2fuIntvdWY\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 413,
		"path": "../client/assets/InterfoniaPage-_l2jlX2P.js"
	},
	"/assets/LocationCard-DCQGSAGt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"503-DLCIJOe6Mz3OrkJTjvXF2HEkq6U\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 1283,
		"path": "../client/assets/LocationCard-DCQGSAGt.js"
	},
	"/assets/LocalServiceGallery-C1wbsbYt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c9b-gpHaOVF4AEZuumDVCKmFJ0ueJ+0\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 3227,
		"path": "../client/assets/LocalServiceGallery-C1wbsbYt.js"
	},
	"/assets/LocationPageTemplate-facK3wHs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8db3-2xcimG5bqp6GEcBlm08k/Jn72xs\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 36275,
		"path": "../client/assets/LocationPageTemplate-facK3wHs.js"
	},
	"/assets/ManutencaoPredialCuritiba-aS2BxMIQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d2e-jgkOWbqkPcjd7qGOeklEkPTvAJ4\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 7470,
		"path": "../client/assets/ManutencaoPredialCuritiba-aS2BxMIQ.js"
	},
	"/assets/LocationsSection-vVho2VZe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c00-a+5PyyyFNMjbSKE3muGKqd1ZjnM\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 15360,
		"path": "../client/assets/LocationsSection-vVho2VZe.js"
	},
	"/assets/MaridoDeAluguel-DXj9YMI_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"83f-ldiOEZK4LD8FFf6kJdYX1iOWp6Q\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 2111,
		"path": "../client/assets/MaridoDeAluguel-DXj9YMI_.js"
	},
	"/assets/MidPriceCTA-CtGHllMA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8f0-5SNSlDBsCyVtF2EAdLZVRxeEzbU\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 2288,
		"path": "../client/assets/MidPriceCTA-CtGHllMA.js"
	},
	"/assets/MediaRequiredNotice-C4K3B33U.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"64c-kiLuxrc+wUREc0/Th6CqlE7fnCU\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 1612,
		"path": "../client/assets/MediaRequiredNotice-C4K3B33U.js"
	},
	"/assets/NeighborhoodPageTemplate-BGAaqT8k.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"27ba-0AqRcqydr8S+3Gad5WRQ0q2WY7s\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 10170,
		"path": "../client/assets/NeighborhoodPageTemplate-BGAaqT8k.js"
	},
	"/assets/NeighborhoodWhatsAppCTA-BDyZOC_r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5ba-UI8d46hploI7sQ9MU/Bwdngp+90\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 1466,
		"path": "../client/assets/NeighborhoodWhatsAppCTA-BDyZOC_r.js"
	},
	"/assets/NetworkPeripheralsSection-CwJ1n_YQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e40-pQqj/x0ee06TqG48JpVLsHba7Xw\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 3648,
		"path": "../client/assets/NetworkPeripheralsSection-CwJ1n_YQ.js"
	},
	"/assets/OQueEFacilities-B2sMeCWY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"200c-WplrPZx/N87nYxLP4rV0bytVG4s\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 8204,
		"path": "../client/assets/OQueEFacilities-B2sMeCWY.js"
	},
	"/assets/PageBreadcrumbs-DD37q69r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39f-nuK0kXQXJMMtLfke+8r2UbBVfbs\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 927,
		"path": "../client/assets/PageBreadcrumbs-DD37q69r.js"
	},
	"/assets/PageTableOfContents-CvadNDjs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"738-IZR21Doo0+aCLgjz5eEjGM2G4RI\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 1848,
		"path": "../client/assets/PageTableOfContents-CvadNDjs.js"
	},
	"/assets/Pinhais-BypGLrWx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39e-+ezGWfk/uXKq80rNpnit7WB/1uw\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 926,
		"path": "../client/assets/Pinhais-BypGLrWx.js"
	},
	"/assets/Pintura-zu_gs2Ji.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d04-SKu+YnNlrARSVu9hgvpNLl9AyWI\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 3332,
		"path": "../client/assets/Pintura-zu_gs2Ji.js"
	},
	"/assets/PrecisoTecnicoBanner-OtlA2tzA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa6-Zjzj6sHyTDBbtziynY1j+qpKbLU\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 4006,
		"path": "../client/assets/PrecisoTecnicoBanner-OtlA2tzA.js"
	},
	"/assets/PremiumRepairPageTemplate-ImUuliK8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2482-hLml92iPHGx7btU7tJfle002Fyc\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 9346,
		"path": "../client/assets/PremiumRepairPageTemplate-ImUuliK8.js"
	},
	"/assets/PriceSection-CY_m8w2a.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b81-tQEi1kSpwsN+CcGeF0EMeqyXOHc\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 2945,
		"path": "../client/assets/PriceSection-CY_m8w2a.js"
	},
	"/assets/Precos-CY9Ls5z-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"381a-rAI5a+cPOkygF/V3NWGkeMiOqg0\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 14362,
		"path": "../client/assets/Precos-CY9Ls5z-.js"
	},
	"/assets/PriceWhatsAppCTA-CeGJQP0s.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"828-TXadgbHVGJg0n98wowS4Cp4wCv8\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 2088,
		"path": "../client/assets/PriceWhatsAppCTA-CeGJQP0s.js"
	},
	"/assets/ReparoMacBookCuritiba-Bls5RmZu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc-1yc7bZCiGyoP5YGA4Tn2NhGOayI\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 204,
		"path": "../client/assets/ReparoMacBookCuritiba-Bls5RmZu.js"
	},
	"/assets/ProblemSignals-BWEBPvhI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"191d-AOQe+e3jACnKcbPl7jXDBZP32Lo\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 6429,
		"path": "../client/assets/ProblemSignals-BWEBPvhI.js"
	},
	"/assets/ServiceAreaMapCuritiba-BKCHn1Ha.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"178a-U1JM2zgO5RuiuZN8bs6xBtqcoBQ\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 6026,
		"path": "../client/assets/ServiceAreaMapCuritiba-BKCHn1Ha.js"
	},
	"/assets/ServiceOrderForm-6k5vh3Nd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c6e-ux2iEvIvQL+hSxLERUKKDHlk25g\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 19566,
		"path": "../client/assets/ServiceOrderForm-6k5vh3Nd.js"
	},
	"/assets/ServiceLocationPageTemplate-C7o9GeNN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6b14-PbXKL23QEeJPHqHfDfddg9cbBwY\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 27412,
		"path": "../client/assets/ServiceLocationPageTemplate-C7o9GeNN.js"
	},
	"/assets/SaoJoseDosPinhais-h7JmTuIM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"402-7fllNQZBRv6ocF+hfTs6Gi1vGtI\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 1026,
		"path": "../client/assets/SaoJoseDosPinhais-h7JmTuIM.js"
	},
	"/assets/QuizPhotoThumb-BozOZeHG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4bb-tREmqXhTTp/JeE1XwVYbqb/F/dI\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 1211,
		"path": "../client/assets/QuizPhotoThumb-BozOZeHG.js"
	},
	"/assets/ServicesSection-D3OvRBt6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17ef-4ZfMHmF4x01mY9hJk20QE8dEnss\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 6127,
		"path": "../client/assets/ServicesSection-D3OvRBt6.js"
	},
	"/assets/ServicePageTemplate-CMhv3rF5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ad5-rBsDxDKMnErZOSwtlLq/658Yujo\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 19157,
		"path": "../client/assets/ServicePageTemplate-CMhv3rF5.js"
	},
	"/assets/PriceDisclaimer-DI53Fv-R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c5-IUdKyQMHN3lUQ03RG4S2BhV+cD4\"",
		"mtime": "2026-08-23T04:52:00.918Z",
		"size": 453,
		"path": "../client/assets/PriceDisclaimer-DI53Fv-R.js"
	},
	"/assets/SiloLocalTemplate-kANicGqR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e47-LAFlJH/QEQJc882glYdH3QdMxoc\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 7751,
		"path": "../client/assets/SiloLocalTemplate-kANicGqR.js"
	},
	"/assets/Servicos-S1fHGc1v.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fca-B7uH2r7WF6J1GSUXn2rYbs6ecjM\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 8138,
		"path": "../client/assets/Servicos-S1fHGc1v.js"
	},
	"/assets/SitemapStatusPanel-BX_2woE-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1927-ne5TDHVSbQHdro4F8j2B9KLt/AM\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 6439,
		"path": "../client/assets/SitemapStatusPanel-BX_2woE-.js"
	},
	"/assets/SocialProofNotifications-bqRimfFZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10cd-OHlCwGbkjnknkbo7D0PVluOCtT4\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 4301,
		"path": "../client/assets/SocialProofNotifications-bqRimfFZ.js"
	},
	"/assets/SupportModelComparison-CQ5SR_cR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"33b-eMBZYF4pGnO+n6B3ke7MphODOqs\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 827,
		"path": "../client/assets/SupportModelComparison-CQ5SR_cR.js"
	},
	"/assets/TabelaPrecos-C205W4eQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21ea-Di+dGSX2aK09JO+hZFFvO1Aa58M\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 8682,
		"path": "../client/assets/TabelaPrecos-C205W4eQ.js"
	},
	"/assets/Testimonials-CdlL9Q3C.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2755-yJ+h2BskhsXw/prF0s1j9WtbOvw\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 10069,
		"path": "../client/assets/Testimonials-CdlL9Q3C.js"
	},
	"/assets/ThirdPartyLimits-Dq66zJb6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a6-T31d/5vZQQNC09EPRd0ZCQy7mZY\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 1446,
		"path": "../client/assets/ThirdPartyLimits-Dq66zJb6.js"
	},
	"/assets/TecnicosBairro-k2fX1yPZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"287c-zvzkdVEYWWQ/G918io/5E3OvWD0\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 10364,
		"path": "../client/assets/TecnicosBairro-k2fX1yPZ.js"
	},
	"/assets/TopServicesByCitySection-ChZiQUhl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"abd-oye4UMaHdWnUuOFBGHYS4AULRNM\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 2749,
		"path": "../client/assets/TopServicesByCitySection-ChZiQUhl.js"
	},
	"/assets/TrocaHDSSDConsole-BIv8WeE7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"52d1-uK8GREQHWAq35cLZiwPnCrMINOA\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 21201,
		"path": "../client/assets/TrocaHDSSDConsole-BIv8WeE7.js"
	},
	"/assets/TrocaTelaTVCidade-ClZqUpYW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"614-DLksW2G0cC4Io5+c/bd0oJOy7mk\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 1556,
		"path": "../client/assets/TrocaTelaTVCidade-ClZqUpYW.js"
	},
	"/assets/TrustStrip-BTi-eKki.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"399-clmBVkf7v5dMRnwyEY5Bsbw1778\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 921,
		"path": "../client/assets/TrustStrip-BTi-eKki.js"
	},
	"/assets/VideoGameQuizDialog-BMh4rd5b.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"109c-uNrH/kLWaA95K6cEed10ZkibjBE\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 4252,
		"path": "../client/assets/VideoGameQuizDialog-BMh4rd5b.js"
	},
	"/assets/WhatsAppFloat-CeMj_C3V.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"698-H/00hIhOnvgSnDlyQ7if72RdW0I\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 1688,
		"path": "../client/assets/WhatsAppFloat-CeMj_C3V.js"
	},
	"/assets/TrocaTelaTVCuritiba-DHx1_pVH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1baf-MUuL6GYEn8P4aJiasrYPo9VqjXI\"",
		"mtime": "2026-08-23T04:52:00.919Z",
		"size": 7087,
		"path": "../client/assets/TrocaTelaTVCuritiba-DHx1_pVH.js"
	},
	"/assets/WhyChooseUs-CxUPzgKC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c85-zE68qX1rTZs/SFfzL0zsN+9osgo\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 3205,
		"path": "../client/assets/WhyChooseUs-CxUPzgKC.js"
	},
	"/assets/WhatsAppQuizDialog-BXtN1GE0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f2b5-cRqKyIQqPEu06pZ6bqjxalpOI+k\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 62133,
		"path": "../client/assets/WhatsAppQuizDialog-BXtN1GE0.js"
	},
	"/assets/_._lovable.oauth.consent-BwZJT03q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a18-1zva13YfqTjYdf6QkZjiQBFajOk\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 2584,
		"path": "../client/assets/_._lovable.oauth.consent-BwZJT03q.js"
	},
	"/assets/ZeladoriaPredialCuritiba-BjYfOEDb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19a6-IvMhNK5QZKXCgRaVwlCvn1e6vn0\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 6566,
		"path": "../client/assets/ZeladoriaPredialCuritiba-BjYfOEDb.js"
	},
	"/assets/_bairro-DsgFQ1Ne.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6d7-F4Lrd1gq+CM7WZbrUHa4TaJlG0w\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 1751,
		"path": "../client/assets/_bairro-DsgFQ1Ne.js"
	},
	"/assets/_bairroCidadeSlug-g-4jRwbs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-BbQgTm0eUeq9IDs6Re1RTIXhOrA\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 75,
		"path": "../client/assets/_bairroCidadeSlug-g-4jRwbs.js"
	},
	"/assets/_bairro-JSXdDTkB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"689-hAUkU82a4mA7/A0g5u2D2MzrSlU\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 1673,
		"path": "../client/assets/_bairro-JSXdDTkB.js"
	},
	"/assets/_bairroSlug-B3SUQGMd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-zQFoiMNvqCDBHw3+i55gKlhQwb0\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 76,
		"path": "../client/assets/_bairroSlug-B3SUQGMd.js"
	},
	"/assets/_bairroSlug-BDn_qZXo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-mvs6uQtqi2gxZhTBCmT3MRwd1KE\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 76,
		"path": "../client/assets/_bairroSlug-BDn_qZXo.js"
	},
	"/assets/_bairroSlug-BuV-sGh8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10f6-t+xbaFOKpCUHgNJfJv4TAg5MB/E\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 4342,
		"path": "../client/assets/_bairroSlug-BuV-sGh8.js"
	},
	"/assets/_categorySlug-CIfRKCsG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41-EKz6jiIjb5KxnUwHQodwmZ8fQ20\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 65,
		"path": "../client/assets/_categorySlug-CIfRKCsG.js"
	},
	"/assets/_bairroSlug-xca7Ygf9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"457d-SoiGumfHud4CZcBhZ+3NAhE5WQA\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 17789,
		"path": "../client/assets/_bairroSlug-xca7Ygf9.js"
	},
	"/assets/_cidadeSlug-CIfRKCsG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41-EKz6jiIjb5KxnUwHQodwmZ8fQ20\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 65,
		"path": "../client/assets/_cidadeSlug-CIfRKCsG.js"
	},
	"/assets/_citySlug-B3SUQGMd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-zQFoiMNvqCDBHw3+i55gKlhQwb0\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 76,
		"path": "../client/assets/_citySlug-B3SUQGMd.js"
	},
	"/assets/_citySlug-BDn_qZXo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-mvs6uQtqi2gxZhTBCmT3MRwd1KE\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 76,
		"path": "../client/assets/_citySlug-BDn_qZXo.js"
	},
	"/assets/_slug-BBjoUY84.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2279-wsCxbfMEQ43+xQT7m3VmLJ70zCM\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 8825,
		"path": "../client/assets/_slug-BBjoUY84.js"
	},
	"/assets/_slug-Bf3iv76M.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45-VRftiMpf++r4gqQwNnDgjOAAqiM\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 69,
		"path": "../client/assets/_slug-Bf3iv76M.js"
	},
	"/assets/_slug-CUIQGfhk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1047-u3XTQD7OvdvZXOSulKWoLDAAdOk\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 4167,
		"path": "../client/assets/_slug-CUIQGfhk.js"
	},
	"/assets/_slug-C_DLs11S.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e-Z/mQkVIg7LEftRrAEELDa9lgUQc\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 78,
		"path": "../client/assets/_slug-C_DLs11S.js"
	},
	"/assets/_slug-CqZLZtw3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f9e-vV1iRyoPvwdSMpRLvpbfEBGp6Qg\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 8094,
		"path": "../client/assets/_slug-CqZLZtw3.js"
	},
	"/assets/_slug-D3FJOu57.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"51-XAM61PaSONQRXXIn/N3vN2IhoZg\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 81,
		"path": "../client/assets/_slug-D3FJOu57.js"
	},
	"/assets/_slug-DSRncwQG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ad8-RomTVMxRuHpDm5gKa3Xe+rWlkrE\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 6872,
		"path": "../client/assets/_slug-DSRncwQG.js"
	},
	"/assets/abrir-chamado-4G_0Z3gh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"46-efa5+dGvKPLXUHkJdlOd+5fRVq8\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 70,
		"path": "../client/assets/abrir-chamado-4G_0Z3gh.js"
	},
	"/assets/_slug-KUm1QSt6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-xX26zAZM9tJCg2CVv3HshJmipwA\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 80,
		"path": "../client/assets/_slug-KUm1QSt6.js"
	},
	"/assets/accordion-BSrUxh6U.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c62-PCUP0KKNk7nMrDT7JtnvqIImsvA\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 7266,
		"path": "../client/assets/accordion-BSrUxh6U.js"
	},
	"/assets/acompanhar-os-CPPmDe51.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"27c5-VnQksjC76kmXntco3VF2RyciQ8E\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 10181,
		"path": "../client/assets/acompanhar-os-CPPmDe51.js"
	},
	"/assets/addressHistory-c9juJ2aR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"684-c96b+bvf9QoZO875djUhe4qFKes\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 1668,
		"path": "../client/assets/addressHistory-c9juJ2aR.js"
	},
	"/assets/afonso-pena-sao-jose-CgQB8caz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2e5-JWz0bEZW/O8oD+pJOyuCyLsDNi8\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 741,
		"path": "../client/assets/afonso-pena-sao-jose-CgQB8caz.js"
	},
	"/assets/agendar-diagnostico-NfxQ6MCQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14e23-I6/NPpz1X8k0AsSJYcq6LXH2jcA\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 85539,
		"path": "../client/assets/agendar-diagnostico-NfxQ6MCQ.js"
	},
	"/assets/admin-BwVVpn4a.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d760-9BCV3uImx+lxRMv8zkFe2+g1XSQ\"",
		"mtime": "2026-08-23T04:52:00.920Z",
		"size": 55136,
		"path": "../client/assets/admin-BwVVpn4a.js"
	},
	"/assets/agua-verde-curitiba-Y2_wGMKS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb-pbxQSP4qm73x8jmQN7raUQjtieY\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 699,
		"path": "../client/assets/agua-verde-curitiba-Y2_wGMKS.js"
	},
	"/assets/air-vent-CGEogicb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"155-h2UQu3m52KWW4xXJk0f91eOLtrw\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 341,
		"path": "../client/assets/air-vent-CGEogicb.js"
	},
	"/assets/ajuda-urgente-DebHh1bc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2345-kfGc/e4ukAtdoF+HRQpCrRiMzuA\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 9029,
		"path": "../client/assets/ajuda-urgente-DebHh1bc.js"
	},
	"/assets/alarmes-CRgLXTMI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d-GAwHOpYVUY31UUo9IsVF/CcCd3M\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 77,
		"path": "../client/assets/alarmes-CRgLXTMI.js"
	},
	"/assets/alarmes-__citySlug_-CRgLXTMI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d-GAwHOpYVUY31UUo9IsVF/CcCd3M\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 77,
		"path": "../client/assets/alarmes-__citySlug_-CRgLXTMI.js"
	},
	"/assets/alarmes-pilar-Dx--ewFm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c51-H8qgTRo7Vz7fZHTOc0TzDMRQ72A\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 3153,
		"path": "../client/assets/alarmes-pilar-Dx--ewFm.js"
	},
	"/assets/alto-padrao-D1hsZkxI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"51-NqYPPJ51eTRV0rwTpo4+S86d3wc\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 81,
		"path": "../client/assets/alto-padrao-D1hsZkxI.js"
	},
	"/assets/analytics-conversao-DpmOBzzg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2032-uKXLi1/7ltAEGD01J8Ve8RvCJzk\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 8242,
		"path": "../client/assets/analytics-conversao-DpmOBzzg.js"
	},
	"/assets/antiSpam-DeffJGyo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2dc-MiN57I48CStjnPpk7gVBdRNibmw\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 732,
		"path": "../client/assets/antiSpam-DeffJGyo.js"
	},
	"/assets/ar-condicionado-BtGp_P-F.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-wrxZ2Kjx2CNgiHfAnUXydwNOczQ\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 75,
		"path": "../client/assets/ar-condicionado-BtGp_P-F.js"
	},
	"/assets/araucaria-C9EAD0TD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"46-39FC/fRNW5iRSaH1uQAosStUoyg\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 70,
		"path": "../client/assets/araucaria-C9EAD0TD.js"
	},
	"/assets/areaLinks-CE0w7axu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44f-qirI85CmTX4R7rQAbXBlL8ryrpU\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 1103,
		"path": "../client/assets/areaLinks-CE0w7axu.js"
	},
	"/assets/areas-atendidas-3p3XvAK5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"31a5-miJ77blASf4ZMwmLzDqxgd3E0WE\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 12709,
		"path": "../client/assets/areas-atendidas-3p3XvAK5.js"
	},
	"/assets/arrow-left-jlVBZl-3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-tg6gMVb7om0Htt6KS6lNYdQewYc\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 165,
		"path": "../client/assets/arrow-left-jlVBZl-3.js"
	},
	"/assets/armchair-C6RwRcDk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16c-GEX4bCfx21f5ox5BgFAI3/nHjFk\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 364,
		"path": "../client/assets/armchair-C6RwRcDk.js"
	},
	"/assets/arrow-right-BAISyOlv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-1PPaEPmHOQuCbGCnkPSnavec8ik\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 165,
		"path": "../client/assets/arrow-right-BAISyOlv.js"
	},
	"/assets/assistencia-premium-Cp2mQcI_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40-V2NR+taKkiyX9yvN00tQWKp4Upk\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 64,
		"path": "../client/assets/assistencia-premium-Cp2mQcI_.js"
	},
	"/assets/assistencia-tecnica-C-vOvXrV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f-3uq1AYhATEoD3SkAiyzDHihKWi4\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 79,
		"path": "../client/assets/assistencia-tecnica-C-vOvXrV.js"
	},
	"/assets/article-assets-RnUTUwVW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e8b-Db3rUUpOvreCsMhMXIZwFoHTWRw\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 7819,
		"path": "../client/assets/article-assets-RnUTUwVW.js"
	},
	"/assets/assistencia-premium-pyun57Ci.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f-Ei0OL57pZByfPv/PSNIGquVifcQ\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 79,
		"path": "../client/assets/assistencia-premium-pyun57Ci.js"
	},
	"/assets/assistencia-tecnica-E1pPC9ET.jpg": {
		"type": "image/jpeg",
		"etag": "\"9590-DppLKnZcooRUqargaPEB5Ked0mo\"",
		"mtime": "2026-08-23T04:52:00.942Z",
		"size": 38288,
		"path": "../client/assets/assistencia-tecnica-E1pPC9ET.jpg"
	},
	"/assets/assistencia-tecnica-campo-largo-DPMx2955.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40d-x6/gl8JsoQiYdM7kBB129x5G9xE\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 1037,
		"path": "../client/assets/assistencia-tecnica-campo-largo-DPMx2955.js"
	},
	"/assets/assistencia-tecnica-araucaria-B3J5dGiZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"400-xukEAVZlacV66ba3Q6uM0OG2xHM\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 1024,
		"path": "../client/assets/assistencia-tecnica-araucaria-B3J5dGiZ.js"
	},
	"/assets/assistencia-tecnica-colombo-vGh1XdO6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ee-HU99r/JaqayHTL8XA1yeeZ/IVJs\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 1006,
		"path": "../client/assets/assistencia-tecnica-colombo-vGh1XdO6.js"
	},
	"/assets/assistencia-tecnica-curitiba-Cl1SMbFY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c28-upaKel/dnbxajttl0GEs+neLK1M\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 3112,
		"path": "../client/assets/assistencia-tecnica-curitiba-Cl1SMbFY.js"
	},
	"/assets/assistencia-tecnica-empresas-curitiba-CNeqnedb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6837-C8UpF5mOGR3Vc+Bp858h+X0+lmw\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 26679,
		"path": "../client/assets/assistencia-tecnica-empresas-curitiba-CNeqnedb.js"
	},
	"/assets/assistencia-premium-DIJhOkvG.jpg": {
		"type": "image/jpeg",
		"etag": "\"14feb-rzCyByjg249aLehMiYPIe37ITHg\"",
		"mtime": "2026-08-23T04:52:00.942Z",
		"size": 85995,
		"path": "../client/assets/assistencia-premium-DIJhOkvG.jpg"
	},
	"/assets/assistencia-tecnica-pinhais-BUDg_9WO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ee-iTLQK+vMVhfek+4inmAe2VtKrXw\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 1006,
		"path": "../client/assets/assistencia-tecnica-pinhais-BUDg_9WO.js"
	},
	"/assets/assistencia-tecnica-sao-jose-dos-pinhais-r6POCgJX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"454-jLCOrgtcE2YWrINTvb3vayEoo/0\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 1108,
		"path": "../client/assets/assistencia-tecnica-sao-jose-dos-pinhais-r6POCgJX.js"
	},
	"/assets/atendimento-remoto-Bv4JpNoD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4bde-FbE1MbDnzk0rJ+0SP963Veg6dsk\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 19422,
		"path": "../client/assets/atendimento-remoto-Bv4JpNoD.js"
	},
	"/assets/audioRepair-B1H6QSB7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a24-YYP1MtqUgQs12SqOL/EnDbkbK6w\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 23076,
		"path": "../client/assets/audioRepair-B1H6QSB7.js"
	},
	"/assets/auth-dzVaSs3i.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f62-w5ZyVevj3ueOtT05Sw5elTXqqLg\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 3938,
		"path": "../client/assets/auth-dzVaSs3i.js"
	},
	"/assets/avaliar-CmbLZFjh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20ed-fVlEUF5yjhHH/KEEQn/hCms1aq4\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 8429,
		"path": "../client/assets/avaliar-CmbLZFjh.js"
	},
	"/assets/badge-D29jTmHP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"341-HHPBAil8iJobAif2VTph7oFIoYw\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 833,
		"path": "../client/assets/badge-D29jTmHP.js"
	},
	"/assets/badge-check-BC46FsNw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13c-qAFFl33swPE600ZZzPwlhAI/FHg\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 316,
		"path": "../client/assets/badge-check-BC46FsNw.js"
	},
	"/assets/badge-dollar-sign-CopXm8d1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"182-ib7hATbbBhmNs/fPDsvWJCQDC08\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 386,
		"path": "../client/assets/badge-dollar-sign-CopXm8d1.js"
	},
	"/assets/bairros-atendidos-CfbfuhN0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d-Ckz+Ocv+bD3pa1ASG/x/Iegbey4\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 77,
		"path": "../client/assets/bairros-atendidos-CfbfuhN0.js"
	},
	"/assets/bairroMatch-CVCpzibF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"317-whhRxilviwSYgTP459r1qh0oNyQ\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 791,
		"path": "../client/assets/bairroMatch-CVCpzibF.js"
	},
	"/assets/backup-dados-CmrqbrlV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4500-XyNlH88xeCL8ylm1kpKT7dasDQM\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 17664,
		"path": "../client/assets/backup-dados-CmrqbrlV.js"
	},
	"/assets/assistencia-tecnica-BBJCIo67.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40-QsseifU563ia/uDupwZdZhqU2l0\"",
		"mtime": "2026-08-23T04:52:00.921Z",
		"size": 64,
		"path": "../client/assets/assistencia-tecnica-BBJCIo67.js"
	},
	"/assets/batel-curitiba-3EJCzSyn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b2-g6FD74Emr+JyjWNCi0oE+jP0WK4\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 690,
		"path": "../client/assets/batel-curitiba-3EJCzSyn.js"
	},
	"/assets/blog-CIfRKCsG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41-EKz6jiIjb5KxnUwHQodwmZ8fQ20\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 65,
		"path": "../client/assets/blog-CIfRKCsG.js"
	},
	"/assets/boa-vista-curitiba-xhVbTXxZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b4-pkt1Y/hiKz+dWx3yx9aMYSMehqA\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 692,
		"path": "../client/assets/boa-vista-curitiba-xhVbTXxZ.js"
	},
	"/assets/bell-ring-D8io1O8G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18d-8wGQpXpr4z0avov6jv0zMKwuml0\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 397,
		"path": "../client/assets/bell-ring-D8io1O8G.js"
	},
	"/assets/boqueirao-curitiba-DyRzJgD8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c5-Icz6kPXNmA1BhWKnNQNtwHkEZfY\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 709,
		"path": "../client/assets/boqueirao-curitiba-DyRzJgD8.js"
	},
	"/assets/browser-Bg25_sDh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5bb5-e3s3wmPUZJZZ3aI9OoV3R4Ssaho\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 23477,
		"path": "../client/assets/browser-Bg25_sDh.js"
	},
	"/assets/buscar-MJnB-p-Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2898-yKavaH1xNsQeI8UutIRvs/W9rVY\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 10392,
		"path": "../client/assets/buscar-MJnB-p-Q.js"
	},
	"/assets/button-DCSCMwIr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6af-MCYuX2xibSRMQlyAs5T22qBNOtg\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 1711,
		"path": "../client/assets/button-DCSCMwIr.js"
	},
	"/assets/cadastro-prestador-DdKvBzAD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"382b-RBitX1JQVyG0wIuzGC4h/8lGJ8g\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 14379,
		"path": "../client/assets/cadastro-prestador-DdKvBzAD.js"
	},
	"/assets/cajuru-curitiba-1s-IqJX3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b6-PufbyUOJDKFGZGz/kOAhCJo8F4A\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 694,
		"path": "../client/assets/cajuru-curitiba-1s-IqJX3.js"
	},
	"/assets/calculator-BSZRQCXF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"212-YNdMF4c/w0w/P+1iCpoNBsYzPmQ\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 530,
		"path": "../client/assets/calculator-BSZRQCXF.js"
	},
	"/assets/calendar-ClFnioNn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"101-TGXL5OlX72N73R5JdZBK3SKS7RA\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 257,
		"path": "../client/assets/calendar-ClFnioNn.js"
	},
	"/assets/calendar-clock-BiczearJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17a-2QJA74I5rUVLtzwXv+Eon9Kz824\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 378,
		"path": "../client/assets/calendar-clock-BiczearJ.js"
	},
	"/assets/campo-largo-156Uwo10.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-5wmdEVpQtN4kTuEvN7Q8l6JO7CM\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 71,
		"path": "../client/assets/campo-largo-156Uwo10.js"
	},
	"/assets/card-igGMneAL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"451-XOqg0bBPOO4kYjgSz0pGsscaGJg\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 1105,
		"path": "../client/assets/card-igGMneAL.js"
	},
	"/assets/capitaisBrasil-CzTcbAm8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53b-yiXkZgHPtjOsh9+mHhFoNUvHxgc\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 1339,
		"path": "../client/assets/capitaisBrasil-CzTcbAm8.js"
	},
	"/assets/cases-aDMEtSW_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4a-OWXrJLPXCHUGVg0Eq0Tn7OOWUjw\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 74,
		"path": "../client/assets/cases-aDMEtSW_.js"
	},
	"/assets/cases-b2b-DVkMyjcx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21ff-SzXtFbNZI5J3eNTtQTxRXcpHHCM\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 8703,
		"path": "../client/assets/cases-b2b-DVkMyjcx.js"
	},
	"/assets/casesByService-CFXHN3fI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f1-22K+fzEH/DhqlvS8m2DbhtbMyxk\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 497,
		"path": "../client/assets/casesByService-CFXHN3fI.js"
	},
	"/assets/casesPrediais-BZMpJOYn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d49-stUGM6CGGUPMBVqeOH2x9mKHy54\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 7497,
		"path": "../client/assets/casesPrediais-BZMpJOYn.js"
	},
	"/assets/centro-araucaria-DNeqWy3b.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c1-l6qeWZmnbLFenxvJPj5qk1BT7KA\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 705,
		"path": "../client/assets/centro-araucaria-DNeqWy3b.js"
	},
	"/assets/centro-campo-largo-Brff0NAR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c8-eni4EJ8NxWu4llSu3W9rqF406YM\"",
		"mtime": "2026-08-23T04:52:00.922Z",
		"size": 712,
		"path": "../client/assets/centro-campo-largo-Brff0NAR.js"
	},
	"/assets/centro-colombo-DxjBXeYK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b4-bxueR8lHxaeYc6g6wVW7+rWvqT8\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 692,
		"path": "../client/assets/centro-colombo-DxjBXeYK.js"
	},
	"/assets/centro-curitiba-BqK1YWGc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b9-2gO+gq0aBUfXFz802HemABnGcas\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 697,
		"path": "../client/assets/centro-curitiba-BqK1YWGc.js"
	},
	"/assets/centro-pinhais-Dfed70RX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b4-S95m35Zb2VqzwipWXx+IxN3OAmo\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 692,
		"path": "../client/assets/centro-pinhais-Dfed70RX.js"
	},
	"/assets/centro-sao-jose-CRCO3vag.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2de-OluAFAOiciosm8/2Cd2e0S8TI+Q\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 734,
		"path": "../client/assets/centro-sao-jose-CRCO3vag.js"
	},
	"/assets/cftv-B59N1grZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41-HVzcQCmwS2cqgHOw842HUK/HYP0\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 65,
		"path": "../client/assets/cftv-B59N1grZ.js"
	},
	"/assets/cftv-campo-largo-BWvnhcmx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b4-Dz8y4qWmGFdn4Ifi5ArgqKFtVaI\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 948,
		"path": "../client/assets/cftv-campo-largo-BWvnhcmx.js"
	},
	"/assets/cftv-curitiba-TeH2EyY0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39c-DQUmj+gFUWLDn7t45sHziqtnZo0\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 924,
		"path": "../client/assets/cftv-curitiba-TeH2EyY0.js"
	},
	"/assets/cftv-araucaria-BviX4wSh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a7-SBzIFMroJrms5HZp0D4VZ+loZgA\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 935,
		"path": "../client/assets/cftv-araucaria-BviX4wSh.js"
	},
	"/assets/cftv-colombo-BTCzWMLs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"395-arHxVFJxo7xtknJ2vSgOrEgcsB8\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 917,
		"path": "../client/assets/cftv-colombo-BTCzWMLs.js"
	},
	"/assets/cftv-edFGnk3x.jpg": {
		"type": "image/jpeg",
		"etag": "\"79ed-7SMOeV1/PEH9ioodb98SmeYMp7E\"",
		"mtime": "2026-08-23T04:52:00.942Z",
		"size": 31213,
		"path": "../client/assets/cftv-edFGnk3x.jpg"
	},
	"/assets/cftv-pinhais-CA47f57c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"395-tgCnK4N4QqGb5Dhwld6kFb3JGW8\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 917,
		"path": "../client/assets/cftv-pinhais-CA47f57c.js"
	},
	"/assets/chamado-recebido-A8JbeHeV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1193-7k4XEj4jzG9vIKoK3VHkcG9hWAk\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 4499,
		"path": "../client/assets/chamado-recebido-A8JbeHeV.js"
	},
	"/assets/cftv-sao-jose-dos-pinhais-B4w4OIyS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d4-u9MeZa/mlMk9VIH77Ja0Rb7hEtc\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 980,
		"path": "../client/assets/cftv-sao-jose-dos-pinhais-B4w4OIyS.js"
	},
	"/assets/chart-column-0OUErSyu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fb-4tzxHgphZGwtg7+DQnsXOWWPBOw\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 251,
		"path": "../client/assets/chart-column-0OUErSyu.js"
	},
	"/assets/checkbox-CtTyJTYO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11ee-dDvsopRggIkhtUzjruTHfiyWkgw\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 4590,
		"path": "../client/assets/checkbox-CtTyJTYO.js"
	},
	"/assets/checklist-pmoc-k1_RG_X-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-AytdrcnLCG8Ego/D+PaLavujgfM\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 75,
		"path": "../client/assets/checklist-pmoc-k1_RG_X-.js"
	},
	"/assets/chevron-left-uypiTO90.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"82-SgJ+gOShxtUGRPyazoV6LSI314U\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 130,
		"path": "../client/assets/chevron-left-uypiTO90.js"
	},
	"/assets/chevron-right-CD5abmsM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"82-Dr4CwM6CV3FKYwFuWuypM4Q+NvI\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 130,
		"path": "../client/assets/chevron-right-CD5abmsM.js"
	},
	"/assets/chevron-up-BIVdwRaA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"80-60C7qm2Mgn4PXyiQC5oJ/fsx+D4\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 128,
		"path": "../client/assets/chevron-up-BIVdwRaA.js"
	},
	"/assets/cidades-atendidas-fGqX1kz0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d-Eja8NpPxl67Fru660z0G0ifzFuU\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 77,
		"path": "../client/assets/cidades-atendidas-fGqX1kz0.js"
	},
	"/assets/cidadesAtendidas-Dhc1UUrj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1390-a52TpwKCdpzoQX0CiJZojuQpXr0\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 5008,
		"path": "../client/assets/cidadesAtendidas-Dhc1UUrj.js"
	},
	"/assets/circle-alert-BNcN97N9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa-NALI7ntAEgx2cnSp7GqJAyIC8TI\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 250,
		"path": "../client/assets/circle-alert-BNcN97N9.js"
	},
	"/assets/circle-check-C6VETZJi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b2-ahdV6RhOue1kuXcDsTpyUAyka58\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 178,
		"path": "../client/assets/circle-check-C6VETZJi.js"
	},
	"/assets/circle-x-CE8MQikB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cf-Sv1prRptaSCpIC0NDu0mwfRzTJI\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 207,
		"path": "../client/assets/circle-x-CE8MQikB.js"
	},
	"/assets/clipboard-check-CrBXdjOf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"130-X/5V34TJLaTQobpINe9WkNa4uRs\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 304,
		"path": "../client/assets/clipboard-check-CrBXdjOf.js"
	},
	"/assets/clipboard-list-BSOdGpPo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19b-/w1NWGo3jDVykMjYUg8dooBgHkk\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 411,
		"path": "../client/assets/clipboard-list-BSOdGpPo.js"
	},
	"/assets/circle-question-mark-BtxhcQ4C.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f8-4esnHPXEJjjhiTBqDR2V8nFxT2o\"",
		"mtime": "2026-08-23T04:52:00.923Z",
		"size": 248,
		"path": "../client/assets/circle-question-mark-BtxhcQ4C.js"
	},
	"/assets/client-BJ90SyZJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3305e-SjLMTR4tBOgFMB3yu0uIba+JM6E\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 208990,
		"path": "../client/assets/client-BJ90SyZJ.js"
	},
	"/assets/colombo-FE2KNfXJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-etJwNbgwoI61OIzCZatWNvuanE8\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 68,
		"path": "../client/assets/colombo-FE2KNfXJ.js"
	},
	"/assets/como-avaliar-CJ991OFo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a24-UjUULL5aFAtz8Xcw7KB52zwTrO4\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 6692,
		"path": "../client/assets/como-avaliar-CJ991OFo.js"
	},
	"/assets/como-escolher-tecnico-preco-prazo-B2O7mfOm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"274c-9TplsVnZx/YwIvnHokfVjfzPlEE\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 10060,
		"path": "../client/assets/como-escolher-tecnico-preco-prazo-B2O7mfOm.js"
	},
	"/assets/como-escolher-uma-workstation-BMi3VpPE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2760-K9QLULT/R8/4aSWS7IcwhYEYNYQ\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 10080,
		"path": "../client/assets/como-escolher-uma-workstation-BMi3VpPE.js"
	},
	"/assets/como-funciona-BZUHkkwq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e05-grksP95LIoQL5oJPRlSHLtS0OxI\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 7685,
		"path": "../client/assets/como-funciona-BZUHkkwq.js"
	},
	"/assets/computador-lento-B6jS-KTJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c42-POD5Mfou4SWvNc5nwnLulmlTprg\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 11330,
		"path": "../client/assets/computador-lento-B6jS-KTJ.js"
	},
	"/assets/como-funciona-BfTHKQ6E.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ee8-K7UhXUl5Zwr0AHW8k/g220cJVdQ\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 7912,
		"path": "../client/assets/como-funciona-BfTHKQ6E.js"
	},
	"/assets/comunidade-CQU4-Mrt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-M21Buurhn/rh004+UOfVF+QMit0\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 71,
		"path": "../client/assets/comunidade-CQU4-Mrt.js"
	},
	"/assets/condominios-Dsq_gFYu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"52-SSD7MswIE4nHVmQGsLtw8rUg6yo\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 82,
		"path": "../client/assets/condominios-Dsq_gFYu.js"
	},
	"/assets/configuracao-wifi-colombo-DfCRo7iK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58-EJQY6Z56bx7a0XNAmhsOqfQdznA\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 88,
		"path": "../client/assets/configuracao-wifi-colombo-DfCRo7iK.js"
	},
	"/assets/configuracao-wifi-curitiba-CZn6tZrh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a-AIE6YL8BoE5NnsipAyX3iapFBVg\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 90,
		"path": "../client/assets/configuracao-wifi-curitiba-CZn6tZrh.js"
	},
	"/assets/configuracao-wifi-pinhais-DfCRo7iK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58-EJQY6Z56bx7a0XNAmhsOqfQdznA\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 88,
		"path": "../client/assets/configuracao-wifi-pinhais-DfCRo7iK.js"
	},
	"/assets/configuracao-wifi-sao-jose-dos-pinhais-DfCRo7iK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58-EJQY6Z56bx7a0XNAmhsOqfQdznA\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 88,
		"path": "../client/assets/configuracao-wifi-sao-jose-dos-pinhais-DfCRo7iK.js"
	},
	"/assets/conserto-amplificador-Bz3EOIYY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-OoAkIabEKW/YaRiS/B+5b3oeiHg\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 237,
		"path": "../client/assets/conserto-amplificador-Bz3EOIYY.js"
	},
	"/assets/conserto-ar-condicionado-ChXNsHUM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43e-jV0YOzfv06y7qlRMWg/i1Drkeyk\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 1086,
		"path": "../client/assets/conserto-ar-condicionado-ChXNsHUM.js"
	},
	"/assets/conserto-ar-condicionado-curitiba-BWu6eVKY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3fa-WSb4++CGHs7MtVa0ZA+1gUSw7fE\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 1018,
		"path": "../client/assets/conserto-ar-condicionado-curitiba-BWu6eVKY.js"
	},
	"/assets/conserto-ar-condicionado-colombo-D0_icjNc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c5-VIJUGbdrDjxniUQ1+p3MrTz5p3I\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 965,
		"path": "../client/assets/conserto-ar-condicionado-colombo-D0_icjNc.js"
	},
	"/assets/conserto-ar-condicionado-pinhais-BoFi2s8r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c5-xoLSK+VC/jnNDZCJhj3hZ2/ykLk\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 965,
		"path": "../client/assets/conserto-ar-condicionado-pinhais-BoFi2s8r.js"
	},
	"/assets/conserto-ar-condicionado-sao-jose-dos-pinhais-B2qtI8up.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42b-CjwHvA3ds++FyXJnKB4+Lm5bKCc\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 1067,
		"path": "../client/assets/conserto-ar-condicionado-sao-jose-dos-pinhais-B2qtI8up.js"
	},
	"/assets/conserto-caixa-de-som-BhUnJP9j.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-hZCQQl5VqZEXmf3dDpBKkugAr6E\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 237,
		"path": "../client/assets/conserto-caixa-de-som-BhUnJP9j.js"
	},
	"/assets/conserto-console-DUP4gDSS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-BRc2DlzQTroUJFKD+gRrkPiOi9g\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 83,
		"path": "../client/assets/conserto-console-DUP4gDSS.js"
	},
	"/assets/conserto-display-tv-Bg_USeQl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-MMTTzJf+S3cbziKK8SixuQpTDPc\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 80,
		"path": "../client/assets/conserto-display-tv-Bg_USeQl.js"
	},
	"/assets/conserto-ferramentas-gFBbDMNj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"541-otWiPUkLFUkcIrSJrYcTADVx3a0\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 1345,
		"path": "../client/assets/conserto-ferramentas-gFBbDMNj.js"
	},
	"/assets/conserto-fogao-cYdSVlwn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37b-rECKJiAUyEyB9uQs+tLdPs/X3lo\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 891,
		"path": "../client/assets/conserto-fogao-cYdSVlwn.js"
	},
	"/assets/conserto-fonte-scooter-Cokulm54.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ee-250iKM/ycOKO5LrW8I6PY/XqaJY\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 238,
		"path": "../client/assets/conserto-fonte-scooter-Cokulm54.js"
	},
	"/assets/conserto-geladeira-BswILXgB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ac-S5tjF6c/QWjaOXl7mEVyAJWhnnU\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 940,
		"path": "../client/assets/conserto-geladeira-BswILXgB.js"
	},
	"/assets/conserto-geladeira-colombo-B-6HiIxs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b4-NjQqt8kEr+lF6tJA2UIst8/OYE0\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 948,
		"path": "../client/assets/conserto-geladeira-colombo-B-6HiIxs.js"
	},
	"/assets/conserto-geladeira-pinhais-DgqQCJnE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b4-WOtPeIB9E0q7B8QahdBxo9DJfEM\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 948,
		"path": "../client/assets/conserto-geladeira-pinhais-DgqQCJnE.js"
	},
	"/assets/conserto-geladeira-curitiba-DRsis8mg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"402-Qt4/1JVYSfSkMuJa2ZiC91vWZbE\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 1026,
		"path": "../client/assets/conserto-geladeira-curitiba-DRsis8mg.js"
	},
	"/assets/conserto-geladeira-sao-jose-dos-pinhais-s53QR_87.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41a-/u7GOQmYw89hIk6udeocN39BXG8\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 1050,
		"path": "../client/assets/conserto-geladeira-sao-jose-dos-pinhais-s53QR_87.js"
	},
	"/assets/conserto-maquina-de-lavar-colombo-BIlJ4Cki.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d4-RT5J4OQUfQ2q1JydRBTahIXzxbA\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 980,
		"path": "../client/assets/conserto-maquina-de-lavar-colombo-BIlJ4Cki.js"
	},
	"/assets/conserto-maquina-de-lavar-D5QD3fhk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c2-RXe/FKyebQGk1jKIFoC3OfrxT4M\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 962,
		"path": "../client/assets/conserto-maquina-de-lavar-D5QD3fhk.js"
	},
	"/assets/conserto-maquina-de-lavar-curitiba-DhaFAE9c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"401-G+MT+lLxdJXXlS8M/PlEzZR0f7I\"",
		"mtime": "2026-08-23T04:52:00.924Z",
		"size": 1025,
		"path": "../client/assets/conserto-maquina-de-lavar-curitiba-DhaFAE9c.js"
	},
	"/assets/conserto-maquina-de-lavar-pinhais-ByNeXJEx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d4-gSmYZm38j9CuZJ2wwc1F1yHDA1s\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 980,
		"path": "../client/assets/conserto-maquina-de-lavar-pinhais-ByNeXJEx.js"
	},
	"/assets/conserto-maquina-de-lavar-sao-jose-dos-pinhais-CLSoREF7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43a-w6fLwXRgKYucs1lUZchd/t3JzKQ\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 1082,
		"path": "../client/assets/conserto-maquina-de-lavar-sao-jose-dos-pinhais-CLSoREF7.js"
	},
	"/assets/conserto-micro-system-BcpEQ6Lc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-i1eS+4yoNt3X6YSdhqPYKgWVVxA\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 237,
		"path": "../client/assets/conserto-micro-system-BcpEQ6Lc.js"
	},
	"/assets/conserto-micro-ondas-C3-t1ZkS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4a8-z9dx2TFmqD11tDNCtq9jIaxDico\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 1192,
		"path": "../client/assets/conserto-micro-ondas-C3-t1ZkS.js"
	},
	"/assets/conserto-radio-1fAR33wJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e6-YqZsMjn463VTnS1SEZeQRg5yaHw\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 230,
		"path": "../client/assets/conserto-radio-1fAR33wJ.js"
	},
	"/assets/conserto-tela-tv-Bg_USeQl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-MMTTzJf+S3cbziKK8SixuQpTDPc\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 80,
		"path": "../client/assets/conserto-tela-tv-Bg_USeQl.js"
	},
	"/assets/conserto-som-audio-Dl7eovIm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"263c-FIxFQlsGlMkatysYfSvPeI44sCY\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 9788,
		"path": "../client/assets/conserto-som-audio-Dl7eovIm.js"
	},
	"/assets/conserto-monitor-DcjynCm_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"558c-m9dvFVQBk2LYsIlfO7X5poPC5cQ\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 21900,
		"path": "../client/assets/conserto-monitor-DcjynCm_.js"
	},
	"/assets/conserto-tv-DT_JB6Xe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4441-xnCbnA1b+6M/UDxgEgya2k53Rd0\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 17473,
		"path": "../client/assets/conserto-tv-DT_JB6Xe.js"
	},
	"/assets/conserto-tv-colombo-DcJte0bu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"370-+TxKjMgF8vtzHx/F9Oy1E1TWIW0\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 880,
		"path": "../client/assets/conserto-tv-colombo-DcJte0bu.js"
	},
	"/assets/conserto-tv-curitiba-DH430BpS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a5-1MlVx/KQJFUMlVKK/lCmS2mw+8o\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 933,
		"path": "../client/assets/conserto-tv-curitiba-DH430BpS.js"
	},
	"/assets/conserto-tv-pinhais-CnyXqvUK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"370-UiNzAACwPpYYatiq43JBJ6Gxh+Y\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 880,
		"path": "../client/assets/conserto-tv-pinhais-CnyXqvUK.js"
	},
	"/assets/conserto-tv-roku-Cw082iPW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-AGjZfjuEk2fy0mmCtR6hQ1PZqTk\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 83,
		"path": "../client/assets/conserto-tv-roku-Cw082iPW.js"
	},
	"/assets/conserto-tv-sao-jose-dos-pinhais-blYZiNHw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d6-UGXhNUMyJrLaK5/yNf/0k4aRKvs\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 982,
		"path": "../client/assets/conserto-tv-sao-jose-dos-pinhais-blYZiNHw.js"
	},
	"/assets/conserto-tv-smart-colombo-BBWWcA4z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"57-QQ8d5q7789oBNWLbH55E/2X7vMc\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 87,
		"path": "../client/assets/conserto-tv-smart-colombo-BBWWcA4z.js"
	},
	"/assets/conserto-tv-smart-curitiba-DnjGMN1T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"59-VNVmgjjNB369cXSOYeZGFmqS9zA\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 89,
		"path": "../client/assets/conserto-tv-smart-curitiba-DnjGMN1T.js"
	},
	"/assets/conserto-tv-smart-pinhais-BBWWcA4z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"57-QQ8d5q7789oBNWLbH55E/2X7vMc\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 87,
		"path": "../client/assets/conserto-tv-smart-pinhais-BBWWcA4z.js"
	},
	"/assets/conserto-tv-tcl-Cw082iPW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-AGjZfjuEk2fy0mmCtR6hQ1PZqTk\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 83,
		"path": "../client/assets/conserto-tv-tcl-Cw082iPW.js"
	},
	"/assets/conserto-tv-smart-sao-jose-dos-pinhais-BBWWcA4z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"57-QQ8d5q7789oBNWLbH55E/2X7vMc\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 87,
		"path": "../client/assets/conserto-tv-smart-sao-jose-dos-pinhais-BBWWcA4z.js"
	},
	"/assets/conserto-tv-tcl-roku-Cw082iPW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-AGjZfjuEk2fy0mmCtR6hQ1PZqTk\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 83,
		"path": "../client/assets/conserto-tv-tcl-roku-Cw082iPW.js"
	},
	"/assets/conserto-video-game-DUP4gDSS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-BRc2DlzQTroUJFKD+gRrkPiOi9g\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 83,
		"path": "../client/assets/conserto-video-game-DUP4gDSS.js"
	},
	"/assets/conserto-videogame-DUP4gDSS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-BRc2DlzQTroUJFKD+gRrkPiOi9g\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 83,
		"path": "../client/assets/conserto-videogame-DUP4gDSS.js"
	},
	"/assets/construcao-CYd0zs5h.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"109c-E/1KMxa32AVVSf7kI4klDiWxJig\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 4252,
		"path": "../client/assets/construcao-CYd0zs5h.js"
	},
	"/assets/constructionBairros-BJBM7RKu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b1-tqL4V7bgf9N7KztWM/TYGcofkI0\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 2225,
		"path": "../client/assets/constructionBairros-BJBM7RKu.js"
	},
	"/assets/contato-BXNQtvSz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-F4Tdk6VBjBBcrSGc8S9l9fCc9Sc\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 68,
		"path": "../client/assets/contato-BXNQtvSz.js"
	},
	"/assets/conversoes-CvdgyKBd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5299-4qFbTRR5s3fnW9sxjYkv/83YMWE\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 21145,
		"path": "../client/assets/conversoes-CvdgyKBd.js"
	},
	"/assets/consulta-DT72tTsQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18f5-MScpCFekf8EG6PXCF2EuWzLauts\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 6389,
		"path": "../client/assets/consulta-DT72tTsQ.js"
	},
	"/assets/constructionCategories-GMX3h2tr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5fab-nqqvaB4Q7Oa7jLUoybnSMp1ZhbU\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 24491,
		"path": "../client/assets/constructionCategories-GMX3h2tr.js"
	},
	"/assets/copy-Boeswze0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ec-b4oU7vXH1jrNA21K+yLLei4esoM\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 236,
		"path": "../client/assets/copy-Boeswze0.js"
	},
	"/assets/createLucideIcon-BZ5eRbaK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d7-g/26xvi/vWue4XqxziOynuKv2qM\"",
		"mtime": "2026-08-23T04:52:00.925Z",
		"size": 1239,
		"path": "../client/assets/createLucideIcon-BZ5eRbaK.js"
	},
	"/assets/curitiba-DFvQM3ut.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45-TYNElznxBlUVxB8s2vtdN3gmFl4\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 69,
		"path": "../client/assets/curitiba-DFvQM3ut.js"
	},
	"/assets/database-Ca7cARMR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f3-TDteij9KqtmoSu24oABKmPA8Akk\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 243,
		"path": "../client/assets/database-Ca7cARMR.js"
	},
	"/assets/depoimentos-Dcv52K1P.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"187f-065rRUDQKQDOkfJVUY3BWXdMbnM\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 6271,
		"path": "../client/assets/depoimentos-Dcv52K1P.js"
	},
	"/assets/depoimentos-Dh28Qz49.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44c2-FUrhi1zmliUIDShqC1QsKNrQw/8\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 17602,
		"path": "../client/assets/depoimentos-Dh28Qz49.js"
	},
	"/assets/diagnosticos-DQYZIUx9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2a51-6EI184TK/IptG2CG3U1io0EyKH8\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 10833,
		"path": "../client/assets/diagnosticos-DQYZIUx9.js"
	},
	"/assets/diretorio-de-localidades-CxgdvXZF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"134c-nxuAu5SXyQ98CcADzON2uEXQprI\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 4940,
		"path": "../client/assets/diretorio-de-localidades-CxgdvXZF.js"
	},
	"/assets/dist-B2fi-U3D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"150-dcnnswXumarqU9tYzMLf1q71n7g\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 336,
		"path": "../client/assets/dist-B2fi-U3D.js"
	},
	"/assets/dist-Bie3bepP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"112d-IpIUKbX2LeGdYAYfKboypOLGVSo\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 4397,
		"path": "../client/assets/dist-Bie3bepP.js"
	},
	"/assets/dist-Br6oN7BI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17b-algAkW40KufwVfiflCVBkT3ew7Y\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 379,
		"path": "../client/assets/dist-Br6oN7BI.js"
	},
	"/assets/dist-ByAeHszY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"281-tGrf/0gA54eTv/FkdA6ya16qJ0s\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 641,
		"path": "../client/assets/dist-ByAeHszY.js"
	},
	"/assets/dist-CFuz5qLT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13a-uRix0Z4S11DBduoIjsKXfkWEXe0\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 314,
		"path": "../client/assets/dist-CFuz5qLT.js"
	},
	"/assets/dist-DDIW5gND.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ad8-wOO9CPKV9w1ftNfM59Ew6XhZDtQ\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 2776,
		"path": "../client/assets/dist-DDIW5gND.js"
	},
	"/assets/dist-GY8ZEu8J.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2eb-1z70KtFtLkIUXGLRaUVztFOGuKI\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 747,
		"path": "../client/assets/dist-GY8ZEu8J.js"
	},
	"/assets/dist-Dun0RY62.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a94-XPpieZdKPD72Q6kcUBonwCp3l7A\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 2708,
		"path": "../client/assets/dist-Dun0RY62.js"
	},
	"/assets/dist-DzJhatB6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"70d-kI8eMcGPOmr0lbWxw6QyljMq3Po\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 1805,
		"path": "../client/assets/dist-DzJhatB6.js"
	},
	"/assets/droplet-CoE4XneS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d4-rd0fYZCttEsoMWZ3iQIo/FralOA\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 212,
		"path": "../client/assets/droplet-CoE4XneS.js"
	},
	"/assets/drywall-B34zGhjE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-HmhC2BoOHRxD6jBGz7/4hH5jnZ8\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 68,
		"path": "../client/assets/drywall-B34zGhjE.js"
	},
	"/assets/earth-BdtFRDFz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"189-uI+u3oZwd/TwNbsNeSnQ5eDGXYg\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 393,
		"path": "../client/assets/earth-BdtFRDFz.js"
	},
	"/assets/electronicsCategories-BQyt-8G9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3620-ZlwkDLJ2o2qfvixAkMmZj3A5j3M\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 13856,
		"path": "../client/assets/electronicsCategories-BQyt-8G9.js"
	},
	"/assets/eletrica-D7eCQBhP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45-MfjcDDw6CUPgyo7R40u5hODd9kM\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 69,
		"path": "../client/assets/eletrica-D7eCQBhP.js"
	},
	"/assets/eletricista-araucaria-Ccu66jqL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a7-M5bMncr/1uaGJA8VGrZg0FdaMGw\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 935,
		"path": "../client/assets/eletricista-araucaria-Ccu66jqL.js"
	},
	"/assets/eletrica-B9z4OhzT.jpg": {
		"type": "image/jpeg",
		"etag": "\"91c9-Z/taAc2hAt+klXLmPh8hWdGerVA\"",
		"mtime": "2026-08-23T04:52:00.942Z",
		"size": 37321,
		"path": "../client/assets/eletrica-B9z4OhzT.jpg"
	},
	"/assets/eletricista-campo-largo-bCig8-b6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b4-tHKAVQ7q4oFT6JzxagM9e/qhvyA\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 948,
		"path": "../client/assets/eletricista-campo-largo-bCig8-b6.js"
	},
	"/assets/eletricista-colombo-9tnq9tIO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"395-36Gzu9Ex/GnzSUAwXzhk8H/j390\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 917,
		"path": "../client/assets/eletricista-colombo-9tnq9tIO.js"
	},
	"/assets/eletricista-curitiba-C-6TMQm1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50f-nzj2vdSvVGFFwlKfPyqu5BK2vBo\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 1295,
		"path": "../client/assets/eletricista-curitiba-C-6TMQm1.js"
	},
	"/assets/eletricista-sao-jose-dos-pinhais-DbQdgakp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e4-MCgj8540br0Cz9Brw+NWYZNJCiw\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 996,
		"path": "../client/assets/eletricista-sao-jose-dos-pinhais-DbQdgakp.js"
	},
	"/assets/eletronicos-DzSqguUw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1119-Sv/7bd94ZvFPh1Go+FDu5GoZBEg\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 4377,
		"path": "../client/assets/eletronicos-DzSqguUw.js"
	},
	"/assets/encanador-campo-largo-CpJBpQL8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c2-kFAKcwR0IROyMqXUd/aKHCaaldw\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 962,
		"path": "../client/assets/encanador-campo-largo-CpJBpQL8.js"
	},
	"/assets/encanador-araucaria-BaQ5zQ43.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b5-pM192XP2Ki4rK60YJrEHq4CwEtM\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 949,
		"path": "../client/assets/encanador-araucaria-BaQ5zQ43.js"
	},
	"/assets/encanador-colombo-BHysdhZO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a3-Ws/jFVGN1AIOjZrCQE3AZ+xoU6Y\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 931,
		"path": "../client/assets/encanador-colombo-BHysdhZO.js"
	},
	"/assets/encanador-curitiba-Cq723HJ6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f4-z/yR0wdRoc+yKzQpQ75/MO8WZ+8\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 1268,
		"path": "../client/assets/encanador-curitiba-Cq723HJ6.js"
	},
	"/assets/encanador-pinhais-CoWfGhVx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a3-l/ZREfQuGgIwWiU0D7uhg+GdH1M\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 931,
		"path": "../client/assets/encanador-pinhais-CoWfGhVx.js"
	},
	"/assets/eletricista-pinhais-BLH8DhVV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"395-odoqJW5yOXxPKTohAa0QAzkYOaI\"",
		"mtime": "2026-08-23T04:52:00.926Z",
		"size": 917,
		"path": "../client/assets/eletricista-pinhais-BLH8DhVV.js"
	},
	"/assets/encanador-sao-jose-dos-pinhais-2LXpSCAj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d8-2jhqY5z3y6MxRwcUoMEnPSWNzKA\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 984,
		"path": "../client/assets/encanador-sao-jose-dos-pinhais-2LXpSCAj.js"
	},
	"/assets/equipment-CFamlrew.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"213a-sv+GLoclXkONakEZQComQXDsYs8\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 8506,
		"path": "../client/assets/equipment-CFamlrew.js"
	},
	"/assets/excluir-meus-dados-BPqwNa4O.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e0d-j9z1PEq96MBZNT8lSzVxZr2QH8o\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 7693,
		"path": "../client/assets/excluir-meus-dados-BPqwNa4O.js"
	},
	"/assets/external-link-BbQ5Xx1L.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fb-Tmv6T83Vz/B0/FGmEztUjGdgLiI\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 251,
		"path": "../client/assets/external-link-BbQ5Xx1L.js"
	},
	"/assets/eye-C3tyjqVz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"100-Zo4swAd+Cki2PM3dpElhD9k89iU\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 256,
		"path": "../client/assets/eye-C3tyjqVz.js"
	},
	"/assets/facilities-fVSDexL7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-9wcHvAlYp7TVGFmm+o+8exgl7js\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 71,
		"path": "../client/assets/facilities-fVSDexL7.js"
	},
	"/assets/faq-eletrica-BzgQGIAP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f70-iJVkJqXeMz5tty6tXkpQ8CXgE30\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 3952,
		"path": "../client/assets/faq-eletrica-BzgQGIAP.js"
	},
	"/assets/faq-assistencia-tecnica-CcpZ0nS5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1501-Ox7xNl5rJZEVdpwismWs5j0SMxA\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 5377,
		"path": "../client/assets/faq-assistencia-tecnica-CcpZ0nS5.js"
	},
	"/assets/faq-cftv-DhUPG2pZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"eb7-dW51kYg/e8V7aRxIIG3lm2AJE5Y\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 3767,
		"path": "../client/assets/faq-cftv-DhUPG2pZ.js"
	},
	"/assets/faq-hidraulica-CRNwyBPD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"eac-APJ/vC7qnAZmfMX0J706ynTJEkg\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 3756,
		"path": "../client/assets/faq-hidraulica-CRNwyBPD.js"
	},
	"/assets/faq-informatica-BxVN-5yY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1370-b5vLeDEX0LHnkKZNlmHCuXzKAac\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 4976,
		"path": "../client/assets/faq-informatica-BxVN-5yY.js"
	},
	"/assets/faq-marido-de-aluguel-CwutfwUp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e9b-vq1NbqViR9rv62gRYT+ZtQmD8RA\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 3739,
		"path": "../client/assets/faq-marido-de-aluguel-CwutfwUp.js"
	},
	"/assets/faq-montagem-moveis-4sU38evi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10d9-53IwsWJ9THilNUlZtCQxmruhmKg\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 4313,
		"path": "../client/assets/faq-montagem-moveis-4sU38evi.js"
	},
	"/assets/faq-pintura-iJl6SWDv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e44-k5W1PwP7HLDjuYHz4CizDGvxhxI\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 3652,
		"path": "../client/assets/faq-pintura-iJl6SWDv.js"
	},
	"/assets/featureFlags-CrLQFP0x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ae-qyf4fkY0YvMITQlN36VxxIeVPj4\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 1198,
		"path": "../client/assets/featureFlags-CrLQFP0x.js"
	},
	"/assets/fechaduras-DrBaOJ4I.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-rQd8nhwOxofLVOudo0sxB25TgU8\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 71,
		"path": "../client/assets/fechaduras-DrBaOJ4I.js"
	},
	"/assets/flame-z_LkCQfJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c7-uO1WiMPRafYiidJAVj5istLsqwc\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 199,
		"path": "../client/assets/flame-z_LkCQfJ.js"
	},
	"/assets/file-down-CfPCSc8o.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"163-2dd/MPamsmwcvQYv1USmIqgmhh4\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 355,
		"path": "../client/assets/file-down-CfPCSc8o.js"
	},
	"/assets/flask-conical-_2xMnek-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12e-RsuhNa5StKuHSiPw5Gaz0r5GHHU\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 302,
		"path": "../client/assets/flask-conical-_2xMnek-.js"
	},
	"/assets/formatacao-computador-wnyG6my0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c42-8ZAZYqPKqMD/xTlaNJaAC7dkulk\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 7234,
		"path": "../client/assets/formatacao-computador-wnyG6my0.js"
	},
	"/assets/fotos-bairro-BSNRF3JZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"119b-SLSp4M2qUX2ZrJQSe1B0LROthJM\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 4507,
		"path": "../client/assets/fotos-bairro-BSNRF3JZ.js"
	},
	"/assets/funnel-BN05vGXZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"100-D9obYNMPwvzSrO6YKBTdRR/gilY\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 256,
		"path": "../client/assets/funnel-BN05vGXZ.js"
	},
	"/assets/gamepad-2-2-HojTXg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26d-4B+TuhsdJSC+ULWtBhQSq3TNT9c\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 621,
		"path": "../client/assets/gamepad-2-2-HojTXg.js"
	},
	"/assets/garantia-15-anos-XFLKTi-O.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-QfFJw0Mm6h9CYXVgy7MClsozQAk\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 75,
		"path": "../client/assets/garantia-15-anos-XFLKTi-O.js"
	},
	"/assets/garantia-30-anos-_C_45BF2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-Wz03Odd6R+O1G30MpaZKjZKUoxE\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 75,
		"path": "../client/assets/garantia-30-anos-_C_45BF2.js"
	},
	"/assets/garantias-Bz7hiDZg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"46-e0tlhf4AEqtZsnCKl27T8iu+EPE\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 70,
		"path": "../client/assets/garantias-Bz7hiDZg.js"
	},
	"/assets/gauge-Ci0zj10D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b0-yj3j0J0DmwPRyr5t4J7dtkOqaRc\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 176,
		"path": "../client/assets/gauge-Ci0zj10D.js"
	},
	"/assets/google-business-dWZzxmTH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f38-guMDpYm7vmJeDS3JuFiEhv5EYPo\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 7992,
		"path": "../client/assets/google-business-dWZzxmTH.js"
	},
	"/assets/guia-tecnico-informatica-AyXhoKnj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"414c-n/GJugRCrq+B6zCjirXZ2eSJ4cQ\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 16716,
		"path": "../client/assets/guia-tecnico-informatica-AyXhoKnj.js"
	},
	"/assets/handshake-CG9XgmQ4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1be-xGNaE20IlNyZy2XVcOAwSbNqBBo\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 446,
		"path": "../client/assets/handshake-CG9XgmQ4.js"
	},
	"/assets/guincho-CYAc0DK4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-pt3nK4FK4ZIPy4tUEaTXzK0qcGE\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 68,
		"path": "../client/assets/guincho-CYAc0DK4.js"
	},
	"/assets/hard-drive-BZtRztrm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"184-tjAELqanl7msl/DmUuy1atWutHg\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 388,
		"path": "../client/assets/hard-drive-BZtRztrm.js"
	},
	"/assets/headphones-DCcu3Q6N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-gEBCBN7m3gxDVdVR8288H1tZ11Q\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 237,
		"path": "../client/assets/headphones-DCcu3Q6N.js"
	},
	"/assets/hard-hat-Cj-ndtNh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13f-3GbCpJIRc97FEyN4eKna42AhxZM\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 319,
		"path": "../client/assets/hard-hat-Cj-ndtNh.js"
	},
	"/assets/hidraulica-29bBENzE.jpg": {
		"type": "image/jpeg",
		"etag": "\"6f33-C2ebos3Io5WGyD2wKO5zzKTu/Nc\"",
		"mtime": "2026-08-23T04:52:00.942Z",
		"size": 28467,
		"path": "../client/assets/hidraulica-29bBENzE.jpg"
	},
	"/assets/hidraulica-erYdUI-c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-XSNMeq+QEW+hX1cIFvnKHnvzRAc\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 71,
		"path": "../client/assets/hidraulica-erYdUI-c.js"
	},
	"/assets/history-CIxNUot8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-7ox891CxGtmMH7Rp034jmv4gnaA\"",
		"mtime": "2026-08-23T04:52:00.927Z",
		"size": 237,
		"path": "../client/assets/history-CIxNUot8.js"
	},
	"/assets/hubFaqs-BSiwKL0p.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1af2-cLtBKj7cGGy9n+bSA+VmlsQBrck\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 6898,
		"path": "../client/assets/hubFaqs-BSiwKL0p.js"
	},
	"/assets/image-B9YgBFp8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10d-yRx1TNnB0KXqpSM820T9fWI6+eY\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 269,
		"path": "../client/assets/image-B9YgBFp8.js"
	},
	"/assets/imageCredits-DXaDvkOs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"22e-/jvVaW/QN89utO9LShavl7+OYTU\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 558,
		"path": "../client/assets/imageCredits-DXaDvkOs.js"
	},
	"/assets/imobiliarias-CtruFFos.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-mqkpbV3sbn8AMPRZqguAmWSgkds\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 83,
		"path": "../client/assets/imobiliarias-CtruFFos.js"
	},
	"/assets/html2canvas-CA7kyov8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30b46-1bD3NUT0o78L/KUDivNJ6s7fDy4\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 199494,
		"path": "../client/assets/html2canvas-CA7kyov8.js"
	},
	"/assets/info-sQlt_2Y8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc-vjCoxEwzPaJu1QV99phoQhDdVTA\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 204,
		"path": "../client/assets/info-sQlt_2Y8.js"
	},
	"/assets/hub-prestadores-CUwXDVxC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5235-5nHAP4+akVcvrDW3zyyF6QIv6w0\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 21045,
		"path": "../client/assets/hub-prestadores-CUwXDVxC.js"
	},
	"/assets/informatica-BLHXlUOD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38-SLJjsjloFsjGRPcKZ/8o9PyfsfI\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 56,
		"path": "../client/assets/informatica-BLHXlUOD.js"
	},
	"/assets/informatica-D-KlgByR.jpg": {
		"type": "image/jpeg",
		"etag": "\"8406-J5cRr7Dz4k9U167bV914aPFHr8k\"",
		"mtime": "2026-08-23T04:52:00.942Z",
		"size": 33798,
		"path": "../client/assets/informatica-D-KlgByR.jpg"
	},
	"/assets/informatica-araucaria-CxcX59Fk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3fa-HAycy8ClZjguEdrXvkb23ZoUerI\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 1018,
		"path": "../client/assets/informatica-araucaria-CxcX59Fk.js"
	},
	"/assets/informatica-campo-largo-z9wQFJrs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"407-YocjHQV8z6+uekQFvIpvAMQhThA\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 1031,
		"path": "../client/assets/informatica-campo-largo-z9wQFJrs.js"
	},
	"/assets/informatica-colombo-D718qP_W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e8-EH1zKh9NPa7teL6b+A17dpxpzx8\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 1e3,
		"path": "../client/assets/informatica-colombo-D718qP_W.js"
	},
	"/assets/informatica-curitiba-BkpB8lCv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c36-sS/ZfLKJvVEErw8PEO5w7HPAI5c\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 3126,
		"path": "../client/assets/informatica-curitiba-BkpB8lCv.js"
	},
	"/assets/informatica-pinhais-BPrhwiPe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e8-MG9M+I1L7LsR3nlq1o9v7du0g0Q\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 1e3,
		"path": "../client/assets/informatica-pinhais-BPrhwiPe.js"
	},
	"/assets/index.es-CNHAvOs8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24f83-uM3XoghEGgYVKaC3WGtIZse9Amc\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 151427,
		"path": "../client/assets/index.es-CNHAvOs8.js"
	},
	"/assets/informatica-sao-jose-dos-pinhais-DyMyH-HP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42f-JU1sqzQl0PFD8N0dK/cO8MSWEVc\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 1071,
		"path": "../client/assets/informatica-sao-jose-dos-pinhais-DyMyH-HP.js"
	},
	"/assets/informatica-sapedMB_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"48-3JQpFiSPIxo7iaewez2/w2ADST4\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 72,
		"path": "../client/assets/informatica-sapedMB_.js"
	},
	"/assets/instalacao-wifi-curitiba-CZn6tZrh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a-AIE6YL8BoE5NnsipAyX3iapFBVg\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 90,
		"path": "../client/assets/instalacao-wifi-curitiba-CZn6tZrh.js"
	},
	"/assets/informaticaPackages-Cov0H2nc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"469-z/5mP9wjDR1QBkYRQdY+2O1NmE4\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 1129,
		"path": "../client/assets/informaticaPackages-Cov0H2nc.js"
	},
	"/assets/interfones-C8REe8uN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-ZABH8Yk+E5YSuKbjH7oF3FfQMU4\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 71,
		"path": "../client/assets/interfones-C8REe8uN.js"
	},
	"/assets/interfonia-CIbgVvsW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-DkCrAo22BkCLNDad8W7XE+pODXs\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 80,
		"path": "../client/assets/interfonia-CIbgVvsW.js"
	},
	"/assets/interfonia-__citySlug_-CIbgVvsW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-DkCrAo22BkCLNDad8W7XE+pODXs\"",
		"mtime": "2026-08-23T04:52:00.928Z",
		"size": 80,
		"path": "../client/assets/interfonia-__citySlug_-CIbgVvsW.js"
	},
	"/assets/leads-CR1bTbFm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"209c-O6vdDOIBG3JqAGSztSyTDxyaveY\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 8348,
		"path": "../client/assets/leads-CR1bTbFm.js"
	},
	"/assets/jspdf.plugin.autotable-B3WrGla8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"74d8-5h9/0wRC80YGQLug3O4dww0QZVA\"",
		"mtime": "2026-08-23T04:52:00.930Z",
		"size": 29912,
		"path": "../client/assets/jspdf.plugin.autotable-B3WrGla8.js"
	},
	"/assets/jsx-runtime-DE3RlOCf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1edb-++aNIhyKgQeSqFVy8og9djQ1xvw\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 7899,
		"path": "../client/assets/jsx-runtime-DE3RlOCf.js"
	},
	"/assets/limpeza-virus-B68hnZbG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21ec-Be66tzAzdiKxsKIkjPQdaL13OaI\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 8684,
		"path": "../client/assets/limpeza-virus-B68hnZbG.js"
	},
	"/assets/locais-BvlZ4Xv5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c2b-QsqkGHWQesENUgez5S3A+5Mow8Y\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 3115,
		"path": "../client/assets/locais-BvlZ4Xv5.js"
	},
	"/assets/leads-b2b-BeLjNL_l.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44d2-gCK/iPgo17m/C/QJsyWxGwldPXk\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 17618,
		"path": "../client/assets/leads-b2b-BeLjNL_l.js"
	},
	"/assets/list-checks-C0nuDiNH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"117-0nCqiB4oppLC3SdznUGdQRzktWk\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 279,
		"path": "../client/assets/list-checks-C0nuDiNH.js"
	},
	"/assets/localFaqs-BdsHU--Y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"778-IOY04WaUdCb9sJ9mwr11sIJfdg0\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 1912,
		"path": "../client/assets/localFaqs-BdsHU--Y.js"
	},
	"/assets/locationSchemas-DCjIdDmQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bcf-2FQ9e8NCw+fWM10GUN21NGyAMIM\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 3023,
		"path": "../client/assets/locationSchemas-DCjIdDmQ.js"
	},
	"/assets/localizacao-CIj0A3A_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"356a-IUWREMAy6kAtt9gMNYByOW4BsYU\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 13674,
		"path": "../client/assets/localizacao-CIj0A3A_.js"
	},
	"/assets/manifesto-provas-BgGPojVK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e75-dI8WaYCaDGqkV+kYp/nZxf2akQk\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 7797,
		"path": "../client/assets/manifesto-provas-BgGPojVK.js"
	},
	"/assets/logo-Cj5LPImX.webp": {
		"type": "image/webp",
		"etag": "\"fcfc-CebkdeCHkLc8tBwTxw1w9bvamj0\"",
		"mtime": "2026-08-23T04:52:00.942Z",
		"size": 64764,
		"path": "../client/assets/logo-Cj5LPImX.webp"
	},
	"/assets/manutencao-notebook-Ch69uba9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2063-zutekWn2INpQZO0iSTzMN9EGzRA\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 8291,
		"path": "../client/assets/manutencao-notebook-Ch69uba9.js"
	},
	"/assets/manutencao-preventiva-empresas-BF7RP9-h.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"360c-KZp0cAPiAZmSdZfsbsbqySv5GNw\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 13836,
		"path": "../client/assets/manutencao-preventiva-empresas-BF7RP9-h.js"
	},
	"/assets/manutencao-predial-curitiba-CUFYeCvF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"56-r8iEaAxZnj+d+I4UhrPuDzGhTWk\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 86,
		"path": "../client/assets/manutencao-predial-curitiba-CUFYeCvF.js"
	},
	"/assets/mapa-do-site-Bj2JZ3BY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e8f-TpnZJFsKqNspxzpRAhZXOap89Ls\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 3727,
		"path": "../client/assets/mapa-do-site-Bj2JZ3BY.js"
	},
	"/assets/jspdf.es.min-R1pQYTRV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"617f0-6iYDD13W+Fx9v4hWmG+RmqF4ENQ\"",
		"mtime": "2026-08-23T04:52:00.930Z",
		"size": 399344,
		"path": "../client/assets/jspdf.es.min-R1pQYTRV.js"
	},
	"/assets/index-BQE_sXw1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14d35f-nT6ruxmyYxT8uN+Ga7O9i0FaJpk\"",
		"mtime": "2026-08-23T04:52:00.915Z",
		"size": 1364831,
		"path": "../client/assets/index-BQE_sXw1.js"
	},
	"/assets/marido-aluguel-CJjqBq5-.jpg": {
		"type": "image/jpeg",
		"etag": "\"982e-6j0BJnZWa70tsi5vA/WvAt4fRks\"",
		"mtime": "2026-08-23T04:52:00.942Z",
		"size": 38958,
		"path": "../client/assets/marido-aluguel-CJjqBq5-.jpg"
	},
	"/assets/marido-de-aluguel-Cid5fvDH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-nU9Goh6DC+IHv9PSLIsprSxfL4Y\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 76,
		"path": "../client/assets/marido-de-aluguel-Cid5fvDH.js"
	},
	"/assets/marido-de-aluguel-araucaria-7V9xVtM2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b0-105BkksDkjKhb98CcwxuRE9t7Z4\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 944,
		"path": "../client/assets/marido-de-aluguel-araucaria-7V9xVtM2.js"
	},
	"/assets/marido-de-aluguel-campo-largo-DSUUZmxL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3bd-Kq29YOSI/oLsBk+dWetHHamWCpc\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 957,
		"path": "../client/assets/marido-de-aluguel-campo-largo-DSUUZmxL.js"
	},
	"/assets/marido-de-aluguel-colombo-DXtGrejZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39e-HdWwA4e4+hj+mGj1tDIhv/6amgw\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 926,
		"path": "../client/assets/marido-de-aluguel-colombo-DXtGrejZ.js"
	},
	"/assets/marido-de-aluguel-curitiba-DeoOl5zD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b7-6WVO1yQhkc96CAFcIcMpiY+hYs0\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 951,
		"path": "../client/assets/marido-de-aluguel-curitiba-DeoOl5zD.js"
	},
	"/assets/marido-de-aluguel-pinhais-XE1VjUcM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39e-Kf6gOx/YcNaV3TqpQdxVCFGaArs\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 926,
		"path": "../client/assets/marido-de-aluguel-pinhais-XE1VjUcM.js"
	},
	"/assets/matriz-p0-BDKsZQq3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"236f-FVZNri5i8byOQiUyWiU0imH6LmQ\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 9071,
		"path": "../client/assets/matriz-p0-BDKsZQq3.js"
	},
	"/assets/marido-de-aluguel-sao-jose-dos-pinhais-82I915Yh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3f7-l2fXmn+EKXlmpyx1arCtztY3/J4\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 1015,
		"path": "../client/assets/marido-de-aluguel-sao-jose-dos-pinhais-82I915Yh.js"
	},
	"/assets/megaphone-BarsyDzn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15a-qai0Qk9b1G8pVD78mljUm5REFPE\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 346,
		"path": "../client/assets/megaphone-BarsyDzn.js"
	},
	"/assets/message-circle-D5bBz-Fu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f1-dLb88mMPNMIz1yXAKBagTLnhTZo\"",
		"mtime": "2026-08-23T04:52:00.931Z",
		"size": 241,
		"path": "../client/assets/message-circle-D5bBz-Fu.js"
	},
	"/assets/metricas-anziKJAE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"889a-CUZFGI0Jv4dmgs7SsC9UolAAN6o\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 34970,
		"path": "../client/assets/metricas-anziKJAE.js"
	},
	"/assets/meu-cadastro-prestador-BqMiGs88.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b99-O1ksvUHe6M2+FJzyHSLabxca/y4\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 7065,
		"path": "../client/assets/meu-cadastro-prestador-BqMiGs88.js"
	},
	"/assets/modelos-whatsapp-DGWd09Ir.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ee4-JC3xLF5GGzZv8vfhpGvrorIHkuw\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 7908,
		"path": "../client/assets/modelos-whatsapp-DGWd09Ir.js"
	},
	"/assets/monitor-OtBZqp8B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"103-geKYbFP2n+3MxgRcxkkjcLSMtBc\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 259,
		"path": "../client/assets/monitor-OtBZqp8B.js"
	},
	"/assets/monitor-cog-Bf01AJ5k.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb-gKH0R7zvumdWjeZIiwpU9oT3osc\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 699,
		"path": "../client/assets/monitor-cog-Bf01AJ5k.js"
	},
	"/assets/monitor-smartphone-BqEtuCKQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"146-i+kstmNNz4VOgS+xGBBvu4D0njY\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 326,
		"path": "../client/assets/monitor-smartphone-BqEtuCKQ.js"
	},
	"/assets/montagem-de-pc-BI4KF6Di.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dc41-ocM5/Z2TX3FjLISOI1Zpa7DFWvg\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 56385,
		"path": "../client/assets/montagem-de-pc-BI4KF6Di.js"
	},
	"/assets/montagem-moveis-BUpJWdkE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"107-bTPAbFhqz0S2vP034AZmqYAGE6E\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 263,
		"path": "../client/assets/montagem-moveis-BUpJWdkE.js"
	},
	"/assets/montagem-moveis-3i4AE_Jj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c19-qw8Z4do8KfSzQfircHoVuXOoEkQ\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 19481,
		"path": "../client/assets/montagem-moveis-3i4AE_Jj.js"
	},
	"/assets/montagem-moveis-afonso-pena-sao-jose-nmh-SOKV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fff-qOfwbpylqwMibsHNAB36zPmP87o\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 4095,
		"path": "../client/assets/montagem-moveis-afonso-pena-sao-jose-nmh-SOKV.js"
	},
	"/assets/montagem-moveis-DH1iEFud.jpg": {
		"type": "image/jpeg",
		"etag": "\"c489-jMMD5I+x1aQOoVE5b/09RhcRbgg\"",
		"mtime": "2026-08-23T04:52:00.942Z",
		"size": 50313,
		"path": "../client/assets/montagem-moveis-DH1iEFud.jpg"
	},
	"/assets/montagem-moveis-agua-verde-curitiba-DVIq8aAD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11ed-0XNuxotdNXPr0eaHtGMkNdrFCDo\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 4589,
		"path": "../client/assets/montagem-moveis-agua-verde-curitiba-DVIq8aAD.js"
	},
	"/assets/montagem-moveis-alto-maracana-colombo-DXd8lfa4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37b-x9uAsBM5gdcDrKGdMpgLTMJKoxw\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 891,
		"path": "../client/assets/montagem-moveis-alto-maracana-colombo-DXd8lfa4.js"
	},
	"/assets/montagem-moveis-araucaria-X3IpFZo7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ea-96WDYKGxIwpejOc18cKvPOq0LRI\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 1258,
		"path": "../client/assets/montagem-moveis-araucaria-X3IpFZo7.js"
	},
	"/assets/montagem-moveis-aristocrata-sao-jose-vv1OSwnz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"393-7d0qbJr+YFT6wchiHpPgVbWfEbg\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 915,
		"path": "../client/assets/montagem-moveis-aristocrata-sao-jose-vv1OSwnz.js"
	},
	"/assets/montagem-moveis-atuba-colombo-BzPvkkqy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f8b-njM2aYDJcLcI+ua4q2BcRF9U9Pw\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 3979,
		"path": "../client/assets/montagem-moveis-atuba-colombo-BzPvkkqy.js"
	},
	"/assets/montagem-moveis-bacacheri-curitiba-Bw6mNsqC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"152a-o1umd3kbnRB0M0Pa7IyrptGtDtY\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 5418,
		"path": "../client/assets/montagem-moveis-bacacheri-curitiba-Bw6mNsqC.js"
	},
	"/assets/montagem-moveis-batel-curitiba-CpKA7b8W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1532-SyBo1mTiq+frldVnvgWtl91S+B4\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 5426,
		"path": "../client/assets/montagem-moveis-batel-curitiba-CpKA7b8W.js"
	},
	"/assets/montagem-moveis-bigorrilho-curitiba-Wjbm8upa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36d-BhV742PnpemBStVjXBYLbm2aXFs\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 877,
		"path": "../client/assets/montagem-moveis-bigorrilho-curitiba-Wjbm8upa.js"
	},
	"/assets/montagem-moveis-boa-vista-curitiba-OKvD8v7Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1528-B9we2k92sZjoLI0JpETYS2Eo2U8\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 5416,
		"path": "../client/assets/montagem-moveis-boa-vista-curitiba-OKvD8v7Q.js"
	},
	"/assets/montagem-moveis-boqueirao-curitiba-CuhCUe0Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fb3-3RvphFwEAJ6D4H8cmaF4GlL/LKM\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 4019,
		"path": "../client/assets/montagem-moveis-boqueirao-curitiba-CuhCUe0Q.js"
	},
	"/assets/montagem-moveis-boqueirao-sao-jose-DhRdKEQU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"397-l67wZ78CHSgCBZjsVJls3/mgq7k\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 919,
		"path": "../client/assets/montagem-moveis-boqueirao-sao-jose-DhRdKEQU.js"
	},
	"/assets/montagem-moveis-cabral-curitiba-DLLbv12z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"351-ehghPJhcr5EFaNeQgQ+rPUVGZCo\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 849,
		"path": "../client/assets/montagem-moveis-cabral-curitiba-DLLbv12z.js"
	},
	"/assets/montagem-moveis-cachoeira-araucaria-6BCPfOPW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"371-evnK8xiQnJIkvQA5fJ+iQjC8Da0\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 881,
		"path": "../client/assets/montagem-moveis-cachoeira-araucaria-6BCPfOPW.js"
	},
	"/assets/montagem-moveis-cajuru-curitiba-MxMi4Rp-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"151d-7hk3GHpeDhDyGrtvGd1D2wx9pcM\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 5405,
		"path": "../client/assets/montagem-moveis-cajuru-curitiba-MxMi4Rp-.js"
	},
	"/assets/montagem-moveis-capao-raso-curitiba-DLLXJnAK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1543-TdMM7aAQVMw2M2KW/BOkv4TueJc\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 5443,
		"path": "../client/assets/montagem-moveis-capao-raso-curitiba-DLLXJnAK.js"
	},
	"/assets/montagem-moveis-campo-largo-DgL0QcJ3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ea-rlbfLoF6QFFgNHXOcBi6lYKIy7M\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 1258,
		"path": "../client/assets/montagem-moveis-campo-largo-DgL0QcJ3.js"
	},
	"/assets/montagem-moveis-centro-araucaria-BeVWCx1B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"363-nf+RxvPLMEt3JbKLm1Pz5yYUzRw\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 867,
		"path": "../client/assets/montagem-moveis-centro-araucaria-BeVWCx1B.js"
	},
	"/assets/montagem-moveis-centro-campo-largo-BCvLP93w.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36d-7nIcKZNz4eOHD0Z++6GjZP5l8t4\"",
		"mtime": "2026-08-23T04:52:00.932Z",
		"size": 877,
		"path": "../client/assets/montagem-moveis-centro-campo-largo-BCvLP93w.js"
	},
	"/assets/montagem-moveis-centro-colombo-CkEP6ZL1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f98-2fjc6vGDf1AYFSku6Ybox94svpc\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 3992,
		"path": "../client/assets/montagem-moveis-centro-colombo-CkEP6ZL1.js"
	},
	"/assets/montagem-moveis-centro-curitiba-BWd5-PEK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f9f-AJv4p/KaJDJHmMjrqP0FmBO1xFQ\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 3999,
		"path": "../client/assets/montagem-moveis-centro-curitiba-BWd5-PEK.js"
	},
	"/assets/montagem-moveis-centro-pinhais-BNWLJHti.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f98-5TpVwjyfZgx14Lp17ZiAFhZZxhw\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 3992,
		"path": "../client/assets/montagem-moveis-centro-pinhais-BNWLJHti.js"
	},
	"/assets/montagem-moveis-chapada-araucaria-Ds7L59hP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"362-m2UpwJHSFWT+7Iwr9kU0xT7xuQU\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 866,
		"path": "../client/assets/montagem-moveis-chapada-araucaria-Ds7L59hP.js"
	},
	"/assets/montagem-moveis-centro-sao-jose-dos-pinhais-CyJcZV3C.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ffd-oQwYn/ltooKL5Q5CmGDeyD5MVyg\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 4093,
		"path": "../client/assets/montagem-moveis-centro-sao-jose-dos-pinhais-CyJcZV3C.js"
	},
	"/assets/montagem-moveis-cic-curitiba-8NRzH9aA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"358-4Z/H0VSxhWZUSlpqzmpuXV0xqfk\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 856,
		"path": "../client/assets/montagem-moveis-cic-curitiba-8NRzH9aA.js"
	},
	"/assets/montagem-moveis-cidade-jardim-sao-jose-fhYjbiPt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"100d-JHk/yVAHCIC5ZYOTvUdZbxSf9b0\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 4109,
		"path": "../client/assets/montagem-moveis-cidade-jardim-sao-jose-fhYjbiPt.js"
	},
	"/assets/montagem-moveis-colombo-EEsnlaNU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"631-j2R+Ui0SYjiTICxwm6v38rlybGA\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 1585,
		"path": "../client/assets/montagem-moveis-colombo-EEsnlaNU.js"
	},
	"/assets/montagem-moveis-colonia-rio-grande-sao-jose-VuQamfw5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ad-EWVPrHjk+HxUVuc2YtYGQsRnifM\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 941,
		"path": "../client/assets/montagem-moveis-colonia-rio-grande-sao-jose-VuQamfw5.js"
	},
	"/assets/montagem-moveis-costeira-araucaria-DQmsSDMw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"369-z4gFnAymB+xisQ2EENtCgQLQYqg\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 873,
		"path": "../client/assets/montagem-moveis-costeira-araucaria-DQmsSDMw.js"
	},
	"/assets/montagem-moveis-cristo-rei-curitiba-CnhVyXYf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36d-1leVLhh75XKAYxWq4pfhAb/O7tk\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 877,
		"path": "../client/assets/montagem-moveis-cristo-rei-curitiba-CnhVyXYf.js"
	},
	"/assets/montagem-moveis-cruzeiro-sao-jose-DgfBVuya.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38c-5uK2h6aC1kD4w8rgKhWhECiQKso\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 908,
		"path": "../client/assets/montagem-moveis-cruzeiro-sao-jose-DgfBVuya.js"
	},
	"/assets/montagem-moveis-curitiba-Ch1mfmqt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7d6-6qHavfliPjTV4E3z2WpogHB+e28\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 2006,
		"path": "../client/assets/montagem-moveis-curitiba-Ch1mfmqt.js"
	},
	"/assets/montagem-moveis-emiliano-perneta-pinhais-IW_jkG6O.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"388-Y5d00/s6+BKGWj6tlaiK2JJfopo\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 904,
		"path": "../client/assets/montagem-moveis-emiliano-perneta-pinhais-IW_jkG6O.js"
	},
	"/assets/montagem-moveis-estancia-pinhais-CEis28s9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36c-l/xA0q7gcfD36rm8ud5gqXkWyIo\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 876,
		"path": "../client/assets/montagem-moveis-estancia-pinhais-CEis28s9.js"
	},
	"/assets/montagem-moveis-ferraria-campo-largo-z2Q3jPd6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"371-l/RahRT0q5w1SrQUGMKyWN+L2xM\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 881,
		"path": "../client/assets/montagem-moveis-ferraria-campo-largo-z2Q3jPd6.js"
	},
	"/assets/montagem-moveis-guatupe-sao-jose-DSxk1Ntu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fe9-u4LjkBs5ikSubeyecCRgytzgxek\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 4073,
		"path": "../client/assets/montagem-moveis-guatupe-sao-jose-DSxk1Ntu.js"
	},
	"/assets/montagem-moveis-guaraituba-colombo-CypxAYpD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"364-EL8pu/PUQGcz8QKV21e4UgxeV7w\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 868,
		"path": "../client/assets/montagem-moveis-guaraituba-colombo-CypxAYpD.js"
	},
	"/assets/montagem-moveis-ipe-sao-jose-UgEnze5A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"380-PBlL0s1v9TX7bVfdILVKgTNysxQ\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 896,
		"path": "../client/assets/montagem-moveis-ipe-sao-jose-UgEnze5A.js"
	},
	"/assets/montagem-moveis-iguacu-araucaria-CZtwxfY3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"361-3RtVgeisO4XWllCsCv0bIbq+TJs\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 865,
		"path": "../client/assets/montagem-moveis-iguacu-araucaria-CZtwxfY3.js"
	},
	"/assets/montagem-moveis-jardim-bom-pastor-campo-largo-D4bUm-DJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"391-Xsj3tcD8aXPzbvgnmTY51WXiPc8\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 913,
		"path": "../client/assets/montagem-moveis-jardim-bom-pastor-campo-largo-D4bUm-DJ.js"
	},
	"/assets/montagem-moveis-juveve-curitiba-DdD4lQME.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"357-72IhoHBzv0twjglMkgZW1VKiKks\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 855,
		"path": "../client/assets/montagem-moveis-juveve-curitiba-DdD4lQME.js"
	},
	"/assets/montagem-moveis-jardim-botanico-curitiba-DjPurdRm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"385-PR1EerEyRBzGau0YrsPINGMtPpQ\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 901,
		"path": "../client/assets/montagem-moveis-jardim-botanico-curitiba-DjPurdRm.js"
	},
	"/assets/montagem-moveis-maracana-colombo-DeW-MhMg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa6-veGbLtdgVazZ7GL0fhs0sgoEwzo\"",
		"mtime": "2026-08-23T04:52:00.933Z",
		"size": 4006,
		"path": "../client/assets/montagem-moveis-maracana-colombo-DeW-MhMg.js"
	},
	"/assets/montagem-moveis-maria-antonieta-pinhais-_2TS2MFx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"382-yHQAE1sslMhCrN+Jy3eotn6i2w4\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 898,
		"path": "../client/assets/montagem-moveis-maria-antonieta-pinhais-_2TS2MFx.js"
	},
	"/assets/montagem-moveis-merces-curitiba-C40XKXwB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"358-pjjpPExmt7kh25QmizWPwRpIAWY\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 856,
		"path": "../client/assets/montagem-moveis-merces-curitiba-C40XKXwB.js"
	},
	"/assets/montagem-moveis-novo-mundo-curitiba-oZI1n0N-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1537-4uawbdRkDMDlHn+T8wtAiszhWZE\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 5431,
		"path": "../client/assets/montagem-moveis-novo-mundo-curitiba-oZI1n0N-.js"
	},
	"/assets/montagem-moveis-osasco-colombo-B6uiSuhf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"34b-U32GosYHO6DYjxSK+T/9DbBa/Uk\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 843,
		"path": "../client/assets/montagem-moveis-osasco-colombo-B6uiSuhf.js"
	},
	"/assets/montagem-moveis-pedro-moro-sao-jose-kgRykHXC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"398-gYxicvaaJzLPmjWyrkndzq8pLJs\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 920,
		"path": "../client/assets/montagem-moveis-pedro-moro-sao-jose-kgRykHXC.js"
	},
	"/assets/montagem-moveis-palmital-colombo-DCn1rJbc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"359-bsFhY2vPAHLjDbnepcc3l/5XEGg\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 857,
		"path": "../client/assets/montagem-moveis-palmital-colombo-DCn1rJbc.js"
	},
	"/assets/montagem-moveis-pinhais-DB_SzNWE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"639-/+GdBsnU0Ey5XzIMz0gNiEE56DE\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 1593,
		"path": "../client/assets/montagem-moveis-pinhais-DB_SzNWE.js"
	},
	"/assets/montagem-moveis-pinheirinho-curitiba-CIyajsCd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1550-w45J1j/WL4noM2hgp6AYjHuqvDU\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 5456,
		"path": "../client/assets/montagem-moveis-pinheirinho-curitiba-CIyajsCd.js"
	},
	"/assets/montagem-moveis-portao-curitiba-BSTg7lzq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f9e-c0is0bMsyj7NW6PPS2YzX2sWyL4\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 3998,
		"path": "../client/assets/montagem-moveis-portao-curitiba-BSTg7lzq.js"
	},
	"/assets/montagem-moveis-roca-grande-colombo-BKGX5Ben.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36f-Z73RlnymYT8KUy3LOhSbgCUhYWg\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 879,
		"path": "../client/assets/montagem-moveis-roca-grande-colombo-BKGX5Ben.js"
	},
	"/assets/montagem-moveis-rondinha-campo-largo-C7tYk8eV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"371-dUVYp7P05d7xBA4EN3FNPRVFFTI\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 881,
		"path": "../client/assets/montagem-moveis-rondinha-campo-largo-C7tYk8eV.js"
	},
	"/assets/montagem-moveis-santa-felicidade-curitiba-B8z--PBg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fd7-u+AA77B0iFkyRhQx1Y5heRHdL8c\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 4055,
		"path": "../client/assets/montagem-moveis-santa-felicidade-curitiba-B8z--PBg.js"
	},
	"/assets/montagem-moveis-sao-jose-dos-pinhais-CdDIUD7w.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"702-S/6vIWbeAy2LAiPQvWMqtcNC2o4\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 1794,
		"path": "../client/assets/montagem-moveis-sao-jose-dos-pinhais-CdDIUD7w.js"
	},
	"/assets/montagem-moveis-sao-silvestre-campo-largo-D3yD87iC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"397-SEai76ozqY+zya9oW1VVDLqTOAI\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 919,
		"path": "../client/assets/montagem-moveis-sao-silvestre-campo-largo-D3yD87iC.js"
	},
	"/assets/montagem-moveis-sitio-cercado-curitiba-DVRSTWYB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"379-arnSiNkjRXZkU/kEYIJ10achc3w\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 889,
		"path": "../client/assets/montagem-moveis-sitio-cercado-curitiba-DVRSTWYB.js"
	},
	"/assets/montagem-moveis-tatuquara-curitiba-8QW32KcX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35d-IhuydWUf8jGcFgxxnecNFwVIB6Y\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 861,
		"path": "../client/assets/montagem-moveis-tatuquara-curitiba-8QW32KcX.js"
	},
	"/assets/montagem-moveis-thomaz-coelho-araucaria-Cxxkim0w.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"389-7asyNHdVzb2j7+QkLXIfuI0jKQU\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 905,
		"path": "../client/assets/montagem-moveis-thomaz-coelho-araucaria-Cxxkim0w.js"
	},
	"/assets/montagem-moveis-uberaba-curitiba-BhdUo8Yc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"358-PZSuJ6qrJL83T99WhjBQvFVm0M0\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 856,
		"path": "../client/assets/montagem-moveis-uberaba-curitiba-BhdUo8Yc.js"
	},
	"/assets/montagem-moveis-vargem-grande-pinhais-mnTXnE2k.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fc3-A+5HWV50DkDFboJeAj8DkHTi8Ac\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 4035,
		"path": "../client/assets/montagem-moveis-vargem-grande-pinhais-mnTXnE2k.js"
	},
	"/assets/montagem-moveis-weissopolis-pinhais-DB3jy3mi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fbb-i7Eyf6+Ykg+txEEB3T0Dd5+JAf0\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 4027,
		"path": "../client/assets/montagem-moveis-weissopolis-pinhais-DB3jy3mi.js"
	},
	"/assets/orcamento-quiz-BoqG7XQd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4bb0-QcYw2dvUSGwpSd4I+vqIIAqL0g4\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 19376,
		"path": "../client/assets/orcamento-quiz-BoqG7XQd.js"
	},
	"/assets/o-que-e-facilities-C8p3P_IP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-M5AYTZU8TEaSglJCytYniyqqyP4\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 76,
		"path": "../client/assets/o-que-e-facilities-C8p3P_IP.js"
	},
	"/assets/montagem-moveis-xaxim-curitiba-DJx38SLF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1505-3Fm1Gmb5UCkBZA2J2I/Nwo9mKQs\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 5381,
		"path": "../client/assets/montagem-moveis-xaxim-curitiba-DJx38SLF.js"
	},
	"/assets/ordem-de-servico-DTRo9IHk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"695-g+D55pdZCN9a4DWf01vc1oPC/A4\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 1685,
		"path": "../client/assets/ordem-de-servico-DTRo9IHk.js"
	},
	"/assets/ordens-servico-Dvv_rRf3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3075-5abFOs64n7hPznsg2MrJCXhXRG8\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 12405,
		"path": "../client/assets/ordens-servico-Dvv_rRf3.js"
	},
	"/assets/montagem-moveis-vila-taruma-pinhais-CZo77lGc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36f-eDLe2z+yxuDuOFiChNOqw10hUzQ\"",
		"mtime": "2026-08-23T04:52:00.934Z",
		"size": 879,
		"path": "../client/assets/montagem-moveis-vila-taruma-pinhais-CZo77lGc.js"
	},
	"/assets/notebook-nao-liga-oUNdyenv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39f3-wFabc0rJtzbzBfWo6zK5QUGhohc\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 14835,
		"path": "../client/assets/notebook-nao-liga-oUNdyenv.js"
	},
	"/assets/organizacao-de-ti-para-pequenos-escritorios-DQCC0WJE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23f1-qDKkNVzXP1bZQ6jpGH+UT7XA/hk\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 9201,
		"path": "../client/assets/organizacao-de-ti-para-pequenos-escritorios-DQCC0WJE.js"
	},
	"/assets/os-audit-Nm_LHNPU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1bc9-+xbpdWXZ6uPcy4/anoUwqEA0Y78\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 7113,
		"path": "../client/assets/os-audit-Nm_LHNPU.js"
	},
	"/assets/osStatusPdf-D_soI7kF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d34-B8M5d9W/5YG9aVOZCOmfIYYIhN0\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 3380,
		"path": "../client/assets/osStatusPdf-D_soI7kF.js"
	},
	"/assets/outra-cidade-BWO_fqKy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1913-Fd3aU2yhoz5YnF9CmUW+5etDwKs\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 6419,
		"path": "../client/assets/outra-cidade-BWO_fqKy.js"
	},
	"/assets/package-check-Cj8HSXqC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1aa-0TIG/RFAS1UK6kwtxR/3IVOAxlc\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 426,
		"path": "../client/assets/package-check-Cj8HSXqC.js"
	},
	"/assets/paintbrush-I8zS01Gu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21b-YMq1wrTV+YcNvM7CS1jCBi1oAv4\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 539,
		"path": "../client/assets/paintbrush-I8zS01Gu.js"
	},
	"/assets/parceiros-CQ89N-zJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23b3-iKsh8z8PwQ+hR+4xAV06BwCKedA\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 9139,
		"path": "../client/assets/parceiros-CQ89N-zJ.js"
	},
	"/assets/pasta-termica-B6PeLDjq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38e1-wPdeh6IKqhi06gdvOngVEerwuiQ\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 14561,
		"path": "../client/assets/pasta-termica-B6PeLDjq.js"
	},
	"/assets/pencil-Juccfjn5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"114-MVHK4ccm8ZovPSFGqrFK5/Fx7pk\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 276,
		"path": "../client/assets/pencil-Juccfjn5.js"
	},
	"/assets/pillarServices-BoMR5gef.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e057-8qa6xqzX4HIGzxvK/Zj+V5SKP04\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 57431,
		"path": "../client/assets/pillarServices-BoMR5gef.js"
	},
	"/assets/pinhais-96WmFsHz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-aEUi/QQMEjXsbxirJXNvdATigkg\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 68,
		"path": "../client/assets/pinhais-96WmFsHz.js"
	},
	"/assets/pintor-araucaria-Dfz4_FOn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39c-QlxAqYzn9kcj3wHqtPnB52dKKXg\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 924,
		"path": "../client/assets/pintor-araucaria-Dfz4_FOn.js"
	},
	"/assets/pintor-campo-largo-DQpdjeFj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a9-Z9aBbrAQ7zsUaq3GfSmkNabUAPQ\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 937,
		"path": "../client/assets/pintor-campo-largo-DQpdjeFj.js"
	},
	"/assets/pintor-colombo-Ct4-v6Km.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38a-UHNh0TYLOQ6KplAtWC8m6iXBw/k\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 906,
		"path": "../client/assets/pintor-colombo-Ct4-v6Km.js"
	},
	"/assets/pintor-curitiba-jYgKFzYF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"391-ucR7AyvlDp84zR+0W0i0hSX0PFQ\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 913,
		"path": "../client/assets/pintor-curitiba-jYgKFzYF.js"
	},
	"/assets/pintor-pinhais-DL51bWdn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38a-uf0m5DJ7v/hV3+bHehMfi4tUsmc\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 906,
		"path": "../client/assets/pintor-pinhais-DL51bWdn.js"
	},
	"/assets/pintor-sao-jose-dos-pinhais-h8_G3aVe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c0-omqycsJcmVdOD/oy4MCB2uFI8ek\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 960,
		"path": "../client/assets/pintor-sao-jose-dos-pinhais-h8_G3aVe.js"
	},
	"/assets/pintura-C_NFknGR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-/5+f9KIemPSuSOc5CMAEjuGBPLg\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 68,
		"path": "../client/assets/pintura-C_NFknGR.js"
	},
	"/assets/pintura-DP-cAYZq.jpg": {
		"type": "image/jpeg",
		"etag": "\"4246-E9idBJ9t9TuH/LypNkBdrdu8se0\"",
		"mtime": "2026-08-23T04:52:00.942Z",
		"size": 16966,
		"path": "../client/assets/pintura-DP-cAYZq.jpg"
	},
	"/assets/piraquara-CctO7Zmg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40f-sk9fMVGO3/AEoLAq75Qqzwlm3k8\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 1039,
		"path": "../client/assets/piraquara-CctO7Zmg.js"
	},
	"/assets/plus-DPfq4jFJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-bl6Dz3FwdHzxIDqjkUMa4um4SBc\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 153,
		"path": "../client/assets/plus-DPfq4jFJ.js"
	},
	"/assets/politica-de-privacidade-DKeYKZ20.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f8a-QVf41OimkflFJxXla5Hau5fTMr0\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 8074,
		"path": "../client/assets/politica-de-privacidade-DKeYKZ20.js"
	},
	"/assets/politica-de-cookies-e-anuncios-CAWbXafl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1909-d6KBIIGdkzPIhEVZk2si8aoTbHc\"",
		"mtime": "2026-08-23T04:52:00.935Z",
		"size": 6409,
		"path": "../client/assets/politica-de-cookies-e-anuncios-CAWbXafl.js"
	},
	"/assets/politica-pecas-do-cliente-BpAep6Hf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2621-tPU55eOLiQ13dlZvyUoYog01mE0\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 9761,
		"path": "../client/assets/politica-pecas-do-cliente-BpAep6Hf.js"
	},
	"/assets/portao-curitiba-rzQSRlO0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b9-nZuC5MmEO0U7Zl2V5xT00QkSTUI\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 697,
		"path": "../client/assets/portao-curitiba-rzQSRlO0.js"
	},
	"/assets/precos-B7U5qCN2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43-jIDNfbUdwZwIel3/rQbYHocd69c\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 67,
		"path": "../client/assets/precos-B7U5qCN2.js"
	},
	"/assets/power-BQ3R64bT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ad-iGRofPU23UPBCC/agKAoRaYHTlE\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 173,
		"path": "../client/assets/power-BQ3R64bT.js"
	},
	"/assets/preload-helper-Czpn1I53.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ac-sE+5KsaRXTMfwOfrOATQajMSGV4\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 1196,
		"path": "../client/assets/preload-helper-Czpn1I53.js"
	},
	"/assets/precos-Lp9kWcns.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13c8-nP0wtXtkskbQgyYCWVgmsqctl0o\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 5064,
		"path": "../client/assets/precos-Lp9kWcns.js"
	},
	"/assets/precos-e-politicas-DQYbFzFY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"290b-bK7Yz6MGQGOmo6RzYk8ZHzYsdRk\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 10507,
		"path": "../client/assets/precos-e-politicas-DQYbFzFY.js"
	},
	"/assets/printer-CHnJLfDk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13f-8EICi6Dlf14Se3Mbj6gt3mx4viE\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 319,
		"path": "../client/assets/printer-CHnJLfDk.js"
	},
	"/assets/progress-B2rpehNh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"91b-Gkc2j9jRtUnWis3SV5Q2yYdF3yg\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 2331,
		"path": "../client/assets/progress-B2rpehNh.js"
	},
	"/assets/publicidade-7J2wTVVT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"438b-NTyGob2Rmd7iXuiO+xgBH8jdUMM\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 17291,
		"path": "../client/assets/publicidade-7J2wTVVT.js"
	},
	"/assets/purify.es-BVMDmQta.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"68ba-eN4IIuogHYJkQf/Tocsd/Egdkvc\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 26810,
		"path": "../client/assets/purify.es-BVMDmQta.js"
	},
	"/assets/qr-code-D6dbmgta.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"28a-AKIPDpv4KmljVFwvJaS/+qHXZhY\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 650,
		"path": "../client/assets/qr-code-D6dbmgta.js"
	},
	"/assets/quiz-photos-CxSvRHfb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f95-4osy71zOPgHxvqTtvMSCP9JM8FY\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 8085,
		"path": "../client/assets/quiz-photos-CxSvRHfb.js"
	},
	"/assets/quiz-vs-modal-BJOWJJ-C.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"199e-tz3UvBwhfSoSTj/4Ytfb0cJepvI\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 6558,
		"path": "../client/assets/quiz-vs-modal-BJOWJJ-C.js"
	},
	"/assets/quizUpload-BXBr27Do.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c2-FVrBrn6I+X/lrxIh1q31MIEzQcU\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 1218,
		"path": "../client/assets/quizUpload-BXBr27Do.js"
	},
	"/assets/quote-DJTYmwnE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"185-YIcKDDcpZD5JIo3axiRXMonfVJA\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 389,
		"path": "../client/assets/quote-DJTYmwnE.js"
	},
	"/assets/radio-group-CmRX2jdd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1911-aedYSs6dZNhvkT59V/l+Cc3v0so\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 6417,
		"path": "../client/assets/radio-group-CmRX2jdd.js"
	},
	"/assets/react-dom-DzXIxXX_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e06-FEx/L2SrLmibNv61H6cxo7Y71lM\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 3590,
		"path": "../client/assets/react-dom-DzXIxXX_.js"
	},
	"/assets/recuperacao-dados-CVUPIIMd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"236e-BsV9fps9lSH3IW2rGwEXsZqdJqg\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 9070,
		"path": "../client/assets/recuperacao-dados-CVUPIIMd.js"
	},
	"/assets/rede-wifi-DO2lqbdv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43c8-2VZGubGrV9fYXt9PLLiw2aRGgtg\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 17352,
		"path": "../client/assets/rede-wifi-DO2lqbdv.js"
	},
	"/assets/refresh-ccw-BPqgbrCo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"141-zerxQl91ir24AjYWbdudm08CoaE\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 321,
		"path": "../client/assets/refresh-ccw-BPqgbrCo.js"
	},
	"/assets/refresh-cw-C4jN5YDt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"141-9M276jeZCzwnGZ5B9cG7a+UTBlA\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 321,
		"path": "../client/assets/refresh-cw-C4jN5YDt.js"
	},
	"/assets/refrigerator-CJX67Xj_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"103-IkEcRVRkx41cX+ZTxj/6lJd3IBA\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 259,
		"path": "../client/assets/refrigerator-CJX67Xj_.js"
	},
	"/assets/reparo-iphone-araucaria-C6uPLijU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d0-ehjkEhOl4Wkvp64okbRaWxzY7qg\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 208,
		"path": "../client/assets/reparo-iphone-araucaria-C6uPLijU.js"
	},
	"/assets/reparo-iphone-campo-largo-OXbm3U3y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d3-qPR5Kcy/Ux/Q95DKDkznf4p61PY\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 211,
		"path": "../client/assets/reparo-iphone-campo-largo-OXbm3U3y.js"
	},
	"/assets/reparo-iphone-colombo-Dq-_Wrkm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cb-XYFGK/Dsozey2KREdEaCDTgDKfk\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 203,
		"path": "../client/assets/reparo-iphone-colombo-Dq-_Wrkm.js"
	},
	"/assets/reparo-iphone-curitiba-CmtuUsfZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cd-9cKyEjuGyd5j2Kn8WFQVHAB/fc0\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 205,
		"path": "../client/assets/reparo-iphone-curitiba-CmtuUsfZ.js"
	},
	"/assets/reparo-iphone-sao-jose-dos-pinhais-BSK8mVIx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e7-+WRAbpQPxqiLfaC17cMxHTX3R6o\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 231,
		"path": "../client/assets/reparo-iphone-sao-jose-dos-pinhais-BSK8mVIx.js"
	},
	"/assets/reparo-macbook-araucaria-yUrH5YxH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d1-KSj4Hwk19HW0Wcqn4FZua/n1qRk\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 209,
		"path": "../client/assets/reparo-macbook-araucaria-yUrH5YxH.js"
	},
	"/assets/reparo-macbook-colombo-lVvgS7l4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc-LSUPZS+KjZdYH6Y3NvTmRbkrVvs\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 204,
		"path": "../client/assets/reparo-macbook-colombo-lVvgS7l4.js"
	},
	"/assets/reparo-macbook-campo-largo-xkXP-tBK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d4-qemKs0NvlzbLuI0QyX9LhQihnQM\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 212,
		"path": "../client/assets/reparo-macbook-campo-largo-xkXP-tBK.js"
	},
	"/assets/reparo-iphone-pinhais-BGDdzgUn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cb-v6tvrXXOVH8A5xTQPTIp9pgFuQA\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 203,
		"path": "../client/assets/reparo-iphone-pinhais-BGDdzgUn.js"
	},
	"/assets/reparo-macbook-curitiba-Cde2ucc7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"52-kg5WUk9cvBSmRi1D3qanFHgVDIU\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 82,
		"path": "../client/assets/reparo-macbook-curitiba-Cde2ucc7.js"
	},
	"/assets/reparo-macbook-pinhais-D7Df0oJM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc-trqZXFTdJkrLMR9yU1KICP5A5wY\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 204,
		"path": "../client/assets/reparo-macbook-pinhais-D7Df0oJM.js"
	},
	"/assets/reparo-macbook-sao-jose-dos-pinhais-AjMKJvRG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e8-WQINTBVsPXlMXuQFRBqNZ0xdOJk\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 232,
		"path": "../client/assets/reparo-macbook-sao-jose-dos-pinhais-AjMKJvRG.js"
	},
	"/assets/reparo-placa-de-video-araucaria-DIcfQaph.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d8-kPhiaId5wldtiIj6E9O0a5ewpAY\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 216,
		"path": "../client/assets/reparo-placa-de-video-araucaria-DIcfQaph.js"
	},
	"/assets/reparo-placa-de-video-campo-largo-DoFstXgQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"db-ICiY8XZdN57SEzNg2kpWh5kQPKM\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 219,
		"path": "../client/assets/reparo-placa-de-video-campo-largo-DoFstXgQ.js"
	},
	"/assets/reparo-placa-de-video-colombo-26ErxObl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d3-sbD3BjBtKJRv2iG/EAxnkxJ+PbM\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 211,
		"path": "../client/assets/reparo-placa-de-video-colombo-26ErxObl.js"
	},
	"/assets/reparo-placa-de-video-curitiba-9HqcetI0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d5-epNftpfXmrXTQmiPjMcX9VwpUKo\"",
		"mtime": "2026-08-23T04:52:00.936Z",
		"size": 213,
		"path": "../client/assets/reparo-placa-de-video-curitiba-9HqcetI0.js"
	},
	"/assets/reparo-placa-de-video-ddFRVxa4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"417c-6WZpvUQQpSyl49efW5STnRYC0ys\"",
		"mtime": "2026-08-23T04:52:00.937Z",
		"size": 16764,
		"path": "../client/assets/reparo-placa-de-video-ddFRVxa4.js"
	},
	"/assets/reparo-placa-de-video-pinhais-C5-brDJR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d3-FMdFFKKACs1vnZ0GR2QjtOX9dDg\"",
		"mtime": "2026-08-23T04:52:00.937Z",
		"size": 211,
		"path": "../client/assets/reparo-placa-de-video-pinhais-C5-brDJR.js"
	},
	"/assets/reparo-placa-de-video-sao-jose-dos-pinhais-BpSyA2Ec.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef-6hn/FwxTTd+bGH5w6WBqbzBq6Fk\"",
		"mtime": "2026-08-23T04:52:00.937Z",
		"size": 239,
		"path": "../client/assets/reparo-placa-de-video-sao-jose-dos-pinhais-BpSyA2Ec.js"
	},
	"/assets/repeat-CMRW1ydG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"110-tyUWxicbpGTsOWHLLS66mk8/moI\"",
		"mtime": "2026-08-23T04:52:00.937Z",
		"size": 272,
		"path": "../client/assets/repeat-CMRW1ydG.js"
	},
	"/assets/reviewLink-CR8zJ5ib.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c58-PEwyU9fOLHP/lPOo7vpsOUob2vM\"",
		"mtime": "2026-08-23T04:52:00.937Z",
		"size": 3160,
		"path": "../client/assets/reviewLink-CR8zJ5ib.js"
	},
	"/assets/rolldown-runtime-hePW80VL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cc-fA8td6k29UVF6JoPfhOPkceTK1M\"",
		"mtime": "2026-08-23T04:52:00.937Z",
		"size": 716,
		"path": "../client/assets/rolldown-runtime-hePW80VL.js"
	},
	"/assets/router-compat-DMBB7_QF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"65d9-qQitrpIVCVmHcotdPCetpcUeALw\"",
		"mtime": "2026-08-23T04:52:00.937Z",
		"size": 26073,
		"path": "../client/assets/router-compat-DMBB7_QF.js"
	},
	"/assets/rotate-ccw-BqvT4O4b.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c8-NNsS+hNacqcSx8yjaaCrTCAwe20\"",
		"mtime": "2026-08-23T04:52:00.937Z",
		"size": 200,
		"path": "../client/assets/rotate-ccw-BqvT4O4b.js"
	},
	"/assets/routes-CWAjNshj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42-4IjrCalXgxFmf0EXY/RUZCA7w3U\"",
		"mtime": "2026-08-23T04:52:00.937Z",
		"size": 66,
		"path": "../client/assets/routes-CWAjNshj.js"
	},
	"/assets/runtime-errors-ClyCrlLD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13a8-kmL397or4VX8jx5k2BTFUy/kFWQ\"",
		"mtime": "2026-08-23T04:52:00.937Z",
		"size": 5032,
		"path": "../client/assets/runtime-errors-ClyCrlLD.js"
	},
	"/assets/santa-felicidade-curitiba-D4wmih1I.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cb-sMzxKc33lcYou5+gLMKAqGnnExQ\"",
		"mtime": "2026-08-23T04:52:00.937Z",
		"size": 715,
		"path": "../client/assets/santa-felicidade-curitiba-D4wmih1I.js"
	},
	"/assets/routesManifest-YezZmOr0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c97a-4PmLNRdTWLS00Y8PHpcxDNOLFjo\"",
		"mtime": "2026-08-23T04:52:00.937Z",
		"size": 51578,
		"path": "../client/assets/routesManifest-YezZmOr0.js"
	},
	"/assets/sao-jose-dos-pinhais-ZsqQU4WT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e-C8dubXOR9FJQk7ainIRmcr4spuo\"",
		"mtime": "2026-08-23T04:52:00.937Z",
		"size": 78,
		"path": "../client/assets/sao-jose-dos-pinhais-ZsqQU4WT.js"
	},
	"/assets/save-zysGQ9Y7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"147-1AJBUC6Y0p73uoTiZjNkjtwFZkw\"",
		"mtime": "2026-08-23T04:52:00.937Z",
		"size": 327,
		"path": "../client/assets/save-zysGQ9Y7.js"
	},
	"/assets/scale-B44a26RK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14c-0+A0660Lhdt/kZU7les/+eoqDFw\"",
		"mtime": "2026-08-23T04:52:00.937Z",
		"size": 332,
		"path": "../client/assets/scale-B44a26RK.js"
	},
	"/assets/seguranca-dos-dados-B5vJEBrz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"610d-/o04h7fffuB8IbcESukm0gfcOWQ\"",
		"mtime": "2026-08-23T04:52:00.938Z",
		"size": 24845,
		"path": "../client/assets/seguranca-dos-dados-B5vJEBrz.js"
	},
	"/assets/send-CAuELm9R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"122-MwmHBVh2aSrD49MT+818KulF/XU\"",
		"mtime": "2026-08-23T04:52:00.938Z",
		"size": 290,
		"path": "../client/assets/send-CAuELm9R.js"
	},
	"/assets/select-Dpp4RyVu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"572d-eL51OLkQbFA+MajMZ5YtkWuD5Go\"",
		"mtime": "2026-08-23T04:52:00.938Z",
		"size": 22317,
		"path": "../client/assets/select-Dpp4RyVu.js"
	},
	"/assets/seo-5C97MCBH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a8ad-MkTV336zm/TAwBj8rJDp6RUje1w\"",
		"mtime": "2026-08-23T04:52:00.938Z",
		"size": 43181,
		"path": "../client/assets/seo-5C97MCBH.js"
	},
	"/assets/seo-status-CU6CGUyH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5c06-Gi/avFNGZ3H/gGn5qVl9NBcLyOg\"",
		"mtime": "2026-08-23T04:52:00.938Z",
		"size": 23558,
		"path": "../client/assets/seo-status-CU6CGUyH.js"
	},
	"/assets/serviceCityFaqs-CPdsz4_q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"908-O7pPDjSwLiYpvf2VJDJyXQAHF8M\"",
		"mtime": "2026-08-23T04:52:00.938Z",
		"size": 2312,
		"path": "../client/assets/serviceCityFaqs-CPdsz4_q.js"
	},
	"/assets/servicePriceCatalog-DV8lLuc2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"376c-vn7AodvrsClbzpMTTDBG3HGUCI4\"",
		"mtime": "2026-08-23T04:52:00.938Z",
		"size": 14188,
		"path": "../client/assets/servicePriceCatalog-DV8lLuc2.js"
	},
	"/assets/serviceStartingCopy-BSresvod.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"817-97fJjvG8UnZZRS+qgkKGGZmaCU4\"",
		"mtime": "2026-08-23T04:52:00.938Z",
		"size": 2071,
		"path": "../client/assets/serviceStartingCopy-BSresvod.js"
	},
	"/assets/servicos-_nMNyKYt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45-JufAl1BeWMyO/7KOLubFPxU9lNM\"",
		"mtime": "2026-08-23T04:52:00.938Z",
		"size": 69,
		"path": "../client/assets/servicos-_nMNyKYt.js"
	},
	"/assets/servicoEnrichment-P02zGoZu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"392e-u10Wp7hQZK7KzgJRmlPm4POnE1s\"",
		"mtime": "2026-08-23T04:52:00.938Z",
		"size": 14638,
		"path": "../client/assets/servicoEnrichment-P02zGoZu.js"
	},
	"/assets/settings-CUQX4ibg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e7-c6Hi7TlxKI3l2XgU4g6uUhbtd9o\"",
		"mtime": "2026-08-23T04:52:00.938Z",
		"size": 487,
		"path": "../client/assets/settings-CUQX4ibg.js"
	},
	"/assets/share-2-DfdxMcyJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"165-tdNL8G1PlwzYG0Apbs8NZTLQu/U\"",
		"mtime": "2026-08-23T04:52:00.938Z",
		"size": 357,
		"path": "../client/assets/share-2-DfdxMcyJ.js"
	},
	"/assets/shield-alert-CRSnUvDJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"161-VBij+39LF8BYdjD6/tKTh05Cjx0\"",
		"mtime": "2026-08-23T04:52:00.938Z",
		"size": 353,
		"path": "../client/assets/shield-alert-CRSnUvDJ.js"
	},
	"/assets/sitemap-status-Bw7cTB1K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"54-DBjUDppQdiHxqf0xmJ/qSNzkK5I\"",
		"mtime": "2026-08-23T04:52:00.938Z",
		"size": 84,
		"path": "../client/assets/sitemap-status-Bw7cTB1K.js"
	},
	"/assets/sitemap-status-DAMPogsc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"54-DBjUDppQdiHxqf0xmJ/qSNzkK5I\"",
		"mtime": "2026-08-23T04:52:00.938Z",
		"size": 84,
		"path": "../client/assets/sitemap-status-DAMPogsc.js"
	},
	"/assets/smartphone-RFDGTkKw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c5-l9TLrhskBCvv9ZRzfGaP208/9jk\"",
		"mtime": "2026-08-23T04:52:00.938Z",
		"size": 197,
		"path": "../client/assets/smartphone-RFDGTkKw.js"
	},
	"/assets/sobre-assistencia-tecnica-C1d1z6WW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fed-82thpXWlIX+rTNiXdhVw3z9gxZ0\"",
		"mtime": "2026-08-23T04:52:00.938Z",
		"size": 4077,
		"path": "../client/assets/sobre-assistencia-tecnica-C1d1z6WW.js"
	},
	"/assets/sobre-Bp71QBVR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ce0-+XRsLVT4aKSG+HIKODHW3hBOt6w\"",
		"mtime": "2026-08-23T04:52:00.938Z",
		"size": 7392,
		"path": "../client/assets/sobre-Bp71QBVR.js"
	},
	"/assets/sobre-cftv-DqbqvU6O.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e98-3PtsuBdi1pKJB1gXyGyZq41FzFw\"",
		"mtime": "2026-08-23T04:52:00.938Z",
		"size": 3736,
		"path": "../client/assets/sobre-cftv-DqbqvU6O.js"
	},
	"/assets/sobre-eletrica-CkSqNqr2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f58-JuU5+9ORxHKfxX+q8qJvEVPhYPY\"",
		"mtime": "2026-08-23T04:52:00.939Z",
		"size": 3928,
		"path": "../client/assets/sobre-eletrica-CkSqNqr2.js"
	},
	"/assets/sobre-hidraulica-CFn3qsgU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e67-B3zC/6eN584QaDthL1++4EYYwC0\"",
		"mtime": "2026-08-23T04:52:00.939Z",
		"size": 3687,
		"path": "../client/assets/sobre-hidraulica-CFn3qsgU.js"
	},
	"/assets/sobre-informatica-CkIAE1yG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa7-e3R4B8haqXhv3PBnkJ1iSKewddM\"",
		"mtime": "2026-08-23T04:52:00.939Z",
		"size": 4007,
		"path": "../client/assets/sobre-informatica-CkIAE1yG.js"
	},
	"/assets/sobre-marido-de-aluguel-DkJHWIYl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"db0-gDrwZbPbWBJea2BqKYy3MX4ymkg\"",
		"mtime": "2026-08-23T04:52:00.939Z",
		"size": 3504,
		"path": "../client/assets/sobre-marido-de-aluguel-DkJHWIYl.js"
	},
	"/assets/star-eZN0kLzH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d8-aHZVZ94JrB4JlE/WEst3hrUl/fI\"",
		"mtime": "2026-08-23T04:52:00.939Z",
		"size": 472,
		"path": "../client/assets/star-eZN0kLzH.js"
	},
	"/assets/status-anuncios-waCSSxc2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15f0-jyVeJF08cA6XG9KGkEviytZ0CFw\"",
		"mtime": "2026-08-23T04:52:00.939Z",
		"size": 5616,
		"path": "../client/assets/status-anuncios-waCSSxc2.js"
	},
	"/assets/social-debug-CO3TnfF0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"169c-HjoREQZjUg791KPe3Lk9g00Qww4\"",
		"mtime": "2026-08-23T04:52:00.939Z",
		"size": 5788,
		"path": "../client/assets/social-debug-CO3TnfF0.js"
	},
	"/assets/sobre-pintura-CaFnHlYa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"db0-QcLLPxu78o/tLFWIs6cEgQoDChQ\"",
		"mtime": "2026-08-23T04:52:00.939Z",
		"size": 3504,
		"path": "../client/assets/sobre-pintura-CaFnHlYa.js"
	},
	"/assets/solicitacoes-BE0wvaYs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2f10-rMGfsxyWUdp0N7WEySZKcEVNQNw\"",
		"mtime": "2026-08-23T04:52:00.939Z",
		"size": 12048,
		"path": "../client/assets/solicitacoes-BE0wvaYs.js"
	},
	"/assets/storage-audit-BHnvqKhI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa0-H5H9lmBuSEuBMXentTg8duSWcwU\"",
		"mtime": "2026-08-23T04:52:00.939Z",
		"size": 4e3,
		"path": "../client/assets/storage-audit-BHnvqKhI.js"
	},
	"/assets/suporte-tecnico-CpZZ5XW1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4129-mb9Aj88BjnIbnPII90TeKVxnFPs\"",
		"mtime": "2026-08-23T04:52:00.939Z",
		"size": 16681,
		"path": "../client/assets/suporte-tecnico-CpZZ5XW1.js"
	},
	"/assets/status-os-DphJai4v.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4073-jLWdvgiElaXZR9fBv/X8xLjGH+c\"",
		"mtime": "2026-08-23T04:52:00.939Z",
		"size": 16499,
		"path": "../client/assets/status-os-DphJai4v.js"
	},
	"/assets/styles-D09GhM06.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"28d41-cRzz5R+1dh82RTCvP+5sPj70r5w\"",
		"mtime": "2026-08-23T04:52:00.942Z",
		"size": 167233,
		"path": "../client/assets/styles-D09GhM06.css"
	},
	"/assets/switch-DXCCFGRY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1120-mxOilynXtQoUSpGzHHL30lGcMOs\"",
		"mtime": "2026-08-23T04:52:00.939Z",
		"size": 4384,
		"path": "../client/assets/switch-DXCCFGRY.js"
	},
	"/assets/tabela-de-precos-DWrLVg1Y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"49-Y7My/MB7MhXsH8gP8wwIcfbX+Fc\"",
		"mtime": "2026-08-23T04:52:00.939Z",
		"size": 73,
		"path": "../client/assets/tabela-de-precos-DWrLVg1Y.js"
	},
	"/assets/table-Db4NgilB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"64c-QEfvkNIFnaZlqkEkWeNn1p6RiHE\"",
		"mtime": "2026-08-23T04:52:00.939Z",
		"size": 1612,
		"path": "../client/assets/table-Db4NgilB.js"
	},
	"/assets/tabs-BNkcvay0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e66-l2jX8knhkgtG3Dn14zrHup/dukU\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 3686,
		"path": "../client/assets/tabs-BNkcvay0.js"
	},
	"/assets/tecnicos-DPtf2c3v.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1100-FTxQw6nVsjD9/QXhAuWvVVRDxmg\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 4352,
		"path": "../client/assets/tecnicos-DPtf2c3v.js"
	},
	"/assets/tecnicosCategories-BJi9LVV9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42de-jk2CJ9jXHl7ziehLc4041yuo5Bo\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 17118,
		"path": "../client/assets/tecnicosCategories-BJi9LVV9.js"
	},
	"/assets/termos-eletronicos-e-informatica-D7ST8DC8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2561-0F1tIeT85HfJ5lH9HBuULfUh9Ms\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 9569,
		"path": "../client/assets/termos-eletronicos-e-informatica-D7ST8DC8.js"
	},
	"/assets/termos-de-uso-DVzIXXP8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1df4-7XS8IEzMonZJMErvBG+WoREqh8g\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 7668,
		"path": "../client/assets/termos-de-uso-DVzIXXP8.js"
	},
	"/assets/termos-orcamento-pre-aprovado-CS85_7Mm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58a8-7GxTkfBTHTiBSTgZDUdpBs2ZRiM\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 22696,
		"path": "../client/assets/termos-orcamento-pre-aprovado-CS85_7Mm.js"
	},
	"/assets/textarea-DzZIYIfK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"250-M68oCyJ+ojcRm4EZFbQRWpBWc7c\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 592,
		"path": "../client/assets/textarea-DzZIYIfK.js"
	},
	"/assets/track-DP65AjYY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d03-FRNX35YEoZUXe1g4rWgZxCm11cY\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 7427,
		"path": "../client/assets/track-DP65AjYY.js"
	},
	"/assets/trackB2B-CI4HcV_K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb-NOg7T2czEFPWJSPnTNj7k1T5jlU\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 699,
		"path": "../client/assets/trackB2B-CI4HcV_K.js"
	},
	"/assets/triagem-QoXzSsSK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29ea-cy/+stnwLYlsRnwmziaVCvr3I4w\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 10730,
		"path": "../client/assets/triagem-QoXzSsSK.js"
	},
	"/assets/trash-2-C4Yh15xY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"148-UrEBe7UUgWlScN/6ayA5NKtd2S0\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 328,
		"path": "../client/assets/trash-2-C4Yh15xY.js"
	},
	"/assets/triagem-preview-DbXWttLs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"632a-Z166A1FVrsyuNR0+kmvuyXFp9OY\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 25386,
		"path": "../client/assets/triagem-preview-DbXWttLs.js"
	},
	"/assets/triangle-alert-DUuOWzrj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"109-3rbOYeCLYx0VQrLb8yndKROcWlA\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 265,
		"path": "../client/assets/triangle-alert-DUuOWzrj.js"
	},
	"/assets/triagemMessage-B8v9GEgU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"97e-kGBpc9A2K1t99f4fdC1FRIgQ2wU\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 2430,
		"path": "../client/assets/triagemMessage-B8v9GEgU.js"
	},
	"/assets/troca-display-tv-curitiba-hjCN9CWU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"55-mv14rj+jIKslXaXMHrHPXEDVL3M\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 85,
		"path": "../client/assets/troca-display-tv-curitiba-hjCN9CWU.js"
	},
	"/assets/troca-hd-ssd-videogame-Db-h9hH3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-fqaq8EzaQlgwm8LWv2DOeRncX/0\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 83,
		"path": "../client/assets/troca-hd-ssd-videogame-Db-h9hH3.js"
	},
	"/assets/troca-tela-tv-curitiba-hjCN9CWU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"55-mv14rj+jIKslXaXMHrHPXEDVL3M\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 85,
		"path": "../client/assets/troca-tela-tv-curitiba-hjCN9CWU.js"
	},
	"/assets/troca-tela-tv-colombo-BCwYwXXS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-RXudF+RMHyDCoPfJwQStuWLEuZc\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 83,
		"path": "../client/assets/troca-tela-tv-colombo-BCwYwXXS.js"
	},
	"/assets/troca-tela-tv-pinhais-BCwYwXXS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-RXudF+RMHyDCoPfJwQStuWLEuZc\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 83,
		"path": "../client/assets/troca-tela-tv-pinhais-BCwYwXXS.js"
	},
	"/assets/troca-tela-tv-sao-jose-dos-pinhais-BCwYwXXS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-RXudF+RMHyDCoPfJwQStuWLEuZc\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 83,
		"path": "../client/assets/troca-tela-tv-sao-jose-dos-pinhais-BCwYwXXS.js"
	},
	"/assets/truck-BLn56NCf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"196-6KjlmcVDy94YZl44nfuAYOd3zQk\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 406,
		"path": "../client/assets/truck-BLn56NCf.js"
	},
	"/assets/tv-smart-bancada-ZX-XNzFA.jpg": {
		"type": "image/jpeg",
		"etag": "\"114fc-Erf8LH7V+rOlEa5s6HERjn6ylAU\"",
		"mtime": "2026-08-23T04:52:00.942Z",
		"size": 70908,
		"path": "../client/assets/tv-smart-bancada-ZX-XNzFA.jpg"
	},
	"/assets/tv-smart-curitiba-DnjGMN1T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"59-VNVmgjjNB369cXSOYeZGFmqS9zA\"",
		"mtime": "2026-08-23T04:52:00.940Z",
		"size": 89,
		"path": "../client/assets/tv-smart-curitiba-DnjGMN1T.js"
	},
	"/assets/tvServicoContent-DkKuTW3f.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3fe9-Kq/ceCDzkK3crR5cq9Svvqr8nwU\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 16361,
		"path": "../client/assets/tvServicoContent-DkKuTW3f.js"
	},
	"/assets/tv-smart-ferramentas-H02wO9eu.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a317-OHGoXUtU/Cpo4KtOPi/RyX4LjUY\"",
		"mtime": "2026-08-23T04:52:00.943Z",
		"size": 107287,
		"path": "../client/assets/tv-smart-ferramentas-H02wO9eu.jpg"
	},
	"/assets/tvSmartFaqs-BYQcngGW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"695-uQYTcGHDklPZnZa0FPyoul1QJSc\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 1685,
		"path": "../client/assets/tvSmartFaqs-BYQcngGW.js"
	},
	"/assets/tv-troca-tela-DatspfuL.jpg": {
		"type": "image/jpeg",
		"etag": "\"fe37-iciRzCqt8GtL4N43QJZWZyVqaLw\"",
		"mtime": "2026-08-23T04:52:00.943Z",
		"size": 65079,
		"path": "../client/assets/tv-troca-tela-DatspfuL.jpg"
	},
	"/assets/typeof-B5XbjTb1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10f-yPXEOGyFHb1Ws7OoWyWNEEBz4mQ\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 271,
		"path": "../client/assets/typeof-B5XbjTb1.js"
	},
	"/assets/upgrade-hardware-Bx0TLkfa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21e1-GojW+zA2M9hHx4YBh0x64l79WNY\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 8673,
		"path": "../client/assets/upgrade-hardware-Bx0TLkfa.js"
	},
	"/assets/types-CabHi02A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dce2-ww03kUmNL++7M7apd/kGnBp+uPU\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 56546,
		"path": "../client/assets/types-CabHi02A.js"
	},
	"/assets/upload-CB1ak7LE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e6-tIxvgGBAWMXfR28le9Us1Dn70ko\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 230,
		"path": "../client/assets/upload-CB1ak7LE.js"
	},
	"/assets/urgencyWindow-BG7uqy0u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d9-Ii37BU6toXszAaOHwqc9E3YOvA8\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 217,
		"path": "../client/assets/urgencyWindow-BG7uqy0u.js"
	},
	"/assets/upgrade-ssd-videogame-Db-h9hH3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-fqaq8EzaQlgwm8LWv2DOeRncX/0\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 83,
		"path": "../client/assets/upgrade-ssd-videogame-Db-h9hH3.js"
	},
	"/assets/user-check-CwQypTep.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f3-9Y+2UgaA2KjWZn2nRpVq29RWnTU\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 243,
		"path": "../client/assets/user-check-CwQypTep.js"
	},
	"/assets/userLocation-Bf5g9NQY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d5d-yaVh+ykHFdUtiL2iqOn2LQIagjs\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 3421,
		"path": "../client/assets/userLocation-Bf5g9NQY.js"
	},
	"/assets/utils-pd4cSVW-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7621-YRbOaB1AlYFikB6ccbhOxoqRXCM\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 30241,
		"path": "../client/assets/utils-pd4cSVW-.js"
	},
	"/assets/verificar-B8HPIyll.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30f1-wYm/eObmIQ6O1/7ZrvO+dXVi5Ls\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 12529,
		"path": "../client/assets/verificar-B8HPIyll.js"
	},
	"/assets/wallet-CIRF0sYP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11e-aOEnJ7er3pCLAjNMnYtltcSysF0\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 286,
		"path": "../client/assets/wallet-CIRF0sYP.js"
	},
	"/assets/washing-machine-BxOS6vKa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15c-FQLm1PjPvxvYpezpdnI29g3tsZA\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 348,
		"path": "../client/assets/washing-machine-BxOS6vKa.js"
	},
	"/assets/web-vitals-BabqXrmG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2152-eI56jh4efKj3DhWrABvc0jS+t+0\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 8530,
		"path": "../client/assets/web-vitals-BabqXrmG.js"
	},
	"/assets/whatsappB2B-sRXpZUEj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c9-DVqGmsrBOaoKyjeT2LOR4H7M5qQ\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 1225,
		"path": "../client/assets/whatsappB2B-sRXpZUEj.js"
	},
	"/assets/whatsappTemplates-CXEbB2uL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6f5-T30yK+42fFJ0Qn6Rar+frhtQANs\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 1781,
		"path": "../client/assets/whatsappTemplates-CXEbB2uL.js"
	},
	"/assets/wifi-D7Z_tGYQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"118-kKRoX1fdRnHNaWmJVvoXOhuoOZ0\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 280,
		"path": "../client/assets/wifi-D7Z_tGYQ.js"
	},
	"/assets/wifi-mesh-instalacao-CJWLr8Xu.jpg": {
		"type": "image/jpeg",
		"etag": "\"10a05-m+tADLvPuO/7jKbujXhvqNClajE\"",
		"mtime": "2026-08-23T04:52:00.943Z",
		"size": 68101,
		"path": "../client/assets/wifi-mesh-instalacao-CJWLr8Xu.jpg"
	},
	"/assets/x-BseqGY2W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9a-qJpDqJ+m5SEwIYtGzCYyYTNylc8\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 154,
		"path": "../client/assets/x-BseqGY2W.js"
	},
	"/assets/zeladoria-predial-curitiba-HDv_LhcN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"55-w8+ujvfD14ciwNTwJDg38uFXit0\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 85,
		"path": "../client/assets/zeladoria-predial-curitiba-HDv_LhcN.js"
	},
	"/icons/apple-splash-1125-2436.png": {
		"type": "image/png",
		"etag": "\"22ee8-nNWgtW/KaEqWT17jDnrWohv978Q\"",
		"mtime": "2026-08-23T04:52:03.584Z",
		"size": 143080,
		"path": "../client/icons/apple-splash-1125-2436.png"
	},
	"/assets/xaxim-curitiba-CaobB_Ll.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b2-jSKjo+Tex16WS2iOz+oNPoQGR0A\"",
		"mtime": "2026-08-23T04:52:00.941Z",
		"size": 690,
		"path": "../client/assets/xaxim-curitiba-CaobB_Ll.js"
	},
	"/icons/apple-splash-1170-2532.png": {
		"type": "image/png",
		"etag": "\"254bf-weUyykR8wZW7ZiJvvEiaUGsq/No\"",
		"mtime": "2026-08-23T04:52:03.598Z",
		"size": 152767,
		"path": "../client/icons/apple-splash-1170-2532.png"
	},
	"/icons/apple-splash-1179-2556.png": {
		"type": "image/png",
		"etag": "\"25e97-LPolVNW5kVzdWivZrE0Ta+0lzbU\"",
		"mtime": "2026-08-23T04:52:03.597Z",
		"size": 155287,
		"path": "../client/icons/apple-splash-1179-2556.png"
	},
	"/icons/apple-splash-1290-2796.png": {
		"type": "image/png",
		"etag": "\"2d205-2IBpXuYQTvsOon6dlmezSToeFk4\"",
		"mtime": "2026-08-23T04:52:03.598Z",
		"size": 184837,
		"path": "../client/icons/apple-splash-1290-2796.png"
	},
	"/icons/apple-splash-1242-2688.png": {
		"type": "image/png",
		"etag": "\"2a203-yA1Kgn+yyvm4pH0bMrtbPhravuk\"",
		"mtime": "2026-08-23T04:52:03.601Z",
		"size": 172547,
		"path": "../client/icons/apple-splash-1242-2688.png"
	},
	"/icons/apple-splash-1284-2778.png": {
		"type": "image/png",
		"etag": "\"2ccd4-Yjsq8NlkgB+gMV63uoQyluGoHHQ\"",
		"mtime": "2026-08-23T04:52:03.598Z",
		"size": 183508,
		"path": "../client/icons/apple-splash-1284-2778.png"
	},
	"/icons/apple-splash-1536-2048.png": {
		"type": "image/png",
		"etag": "\"3e151-84nLakzCsR7FoON+pukHrmGgbYU\"",
		"mtime": "2026-08-23T04:52:03.601Z",
		"size": 254289,
		"path": "../client/icons/apple-splash-1536-2048.png"
	},
	"/icons/apple-splash-1668-2388.png": {
		"type": "image/png",
		"etag": "\"48761-rs1FfqPIzPTHQXBbVbiSrdfYbfk\"",
		"mtime": "2026-08-23T04:52:03.599Z",
		"size": 296801,
		"path": "../client/icons/apple-splash-1668-2388.png"
	},
	"/icons/apple-splash-750-1334.png": {
		"type": "image/png",
		"etag": "\"f9db-lk/eDtQIKqo7HZ6v28wYMqszlbM\"",
		"mtime": "2026-08-23T04:52:03.599Z",
		"size": 63963,
		"path": "../client/icons/apple-splash-750-1334.png"
	},
	"/icons/apple-touch-icon-152.png": {
		"type": "image/png",
		"etag": "\"4bc0-8o0/N+vmwqG+xbWKCMKklkO2Ij0\"",
		"mtime": "2026-08-23T04:52:03.599Z",
		"size": 19392,
		"path": "../client/icons/apple-touch-icon-152.png"
	},
	"/icons/apple-splash-2048-2732.png": {
		"type": "image/png",
		"etag": "\"66509-h0CUQhU+jfq4XVK00enYN3eGvaA\"",
		"mtime": "2026-08-23T04:52:03.600Z",
		"size": 419081,
		"path": "../client/icons/apple-splash-2048-2732.png"
	},
	"/icons/apple-touch-icon-120.png": {
		"type": "image/png",
		"etag": "\"30fd-1+ipUT+1MWWRPAIQFoUSiv0iXhE\"",
		"mtime": "2026-08-23T04:52:03.600Z",
		"size": 12541,
		"path": "../client/icons/apple-touch-icon-120.png"
	},
	"/icons/apple-touch-icon-167.png": {
		"type": "image/png",
		"etag": "\"5aef-qpAOGqJ7jbzDLjJ1wTLqzuNwq8o\"",
		"mtime": "2026-08-23T04:52:03.599Z",
		"size": 23279,
		"path": "../client/icons/apple-touch-icon-167.png"
	},
	"/icons/apple-splash-828-1792.png": {
		"type": "image/png",
		"etag": "\"14127-joHyLUOZiz1JCxSenhknJXQhhDM\"",
		"mtime": "2026-08-23T04:52:03.599Z",
		"size": 82215,
		"path": "../client/icons/apple-splash-828-1792.png"
	},
	"/icons/icon-192.png": {
		"type": "image/png",
		"etag": "\"7605-yJxZx/T3vKutWwhxfsLmWMdcWbg\"",
		"mtime": "2026-08-23T04:52:03.599Z",
		"size": 30213,
		"path": "../client/icons/icon-192.png"
	},
	"/icons/apple-touch-icon-180.png": {
		"type": "image/png",
		"etag": "\"684c-dXMro/AUNJON17QdpCExjHasQOc\"",
		"mtime": "2026-08-23T04:52:03.599Z",
		"size": 26700,
		"path": "../client/icons/apple-touch-icon-180.png"
	},
	"/icons/icon-512.png": {
		"type": "image/png",
		"etag": "\"35787-3IXQ1qXlwjqlXWYmhi4qfSHpXLk\"",
		"mtime": "2026-08-23T04:52:03.601Z",
		"size": 219015,
		"path": "../client/icons/icon-512.png"
	},
	"/icons/icon-maskable-192.png": {
		"type": "image/png",
		"etag": "\"40f4-xBlMVBO1UCSnMhyh5X7cZfXrlW4\"",
		"mtime": "2026-08-23T04:52:03.600Z",
		"size": 16628,
		"path": "../client/icons/icon-maskable-192.png"
	},
	"/icons/icon-maskable-512.png": {
		"type": "image/png",
		"etag": "\"1cabe-7omJ+8rY5JB+CumQij3qcju6xus\"",
		"mtime": "2026-08-23T04:52:03.599Z",
		"size": 117438,
		"path": "../client/icons/icon-maskable-512.png"
	},
	"/banners/preciso-de-um-tecnico-640.png": {
		"type": "image/png",
		"etag": "\"1156a-z9Mh2hMTfp8CeXOu/ms/LdCvEkA\"",
		"mtime": "2026-08-23T04:52:03.584Z",
		"size": 71018,
		"path": "../client/banners/preciso-de-um-tecnico-640.png"
	},
	"/banners/preciso-de-um-tecnico-640.gif": {
		"type": "image/gif",
		"etag": "\"570b0-wkWuzoL3wuRRKrxumd4wA7brAU8\"",
		"mtime": "2026-08-23T04:52:03.590Z",
		"size": 356528,
		"path": "../client/banners/preciso-de-um-tecnico-640.gif"
	},
	"/banners/preciso-de-um-tecnico-ar-condicionado.png": {
		"type": "image/png",
		"etag": "\"a8c5-uXFrRQkHMS8LJmMi6FfmRHD7KP8\"",
		"mtime": "2026-08-23T04:52:03.589Z",
		"size": 43205,
		"path": "../client/banners/preciso-de-um-tecnico-ar-condicionado.png"
	},
	"/banners/preciso-de-um-tecnico-ar-condicionado-640.png": {
		"type": "image/png",
		"etag": "\"114f3-cH7Dhn07gR7GRrfTbSQB4btuywc\"",
		"mtime": "2026-08-23T04:52:03.589Z",
		"size": 70899,
		"path": "../client/banners/preciso-de-um-tecnico-ar-condicionado-640.png"
	},
	"/banners/preciso-de-um-tecnico-cftv-640.gif": {
		"type": "image/gif",
		"etag": "\"562bb-56OfPGbz3RYG4emAerDevcHJC88\"",
		"mtime": "2026-08-23T04:52:03.590Z",
		"size": 352955,
		"path": "../client/banners/preciso-de-um-tecnico-cftv-640.gif"
	},
	"/banners/preciso-de-um-tecnico-ar-condicionado-640.gif": {
		"type": "image/gif",
		"etag": "\"5722e-kiNvR2jWZf1qng8B23OLL1uZHs4\"",
		"mtime": "2026-08-23T04:52:03.589Z",
		"size": 356910,
		"path": "../client/banners/preciso-de-um-tecnico-ar-condicionado-640.gif"
	},
	"/banners/preciso-de-um-tecnico-ar-condicionado.gif": {
		"type": "image/gif",
		"etag": "\"9f321-y0UBOHAZ2QfTntHryN76eG5RI8I\"",
		"mtime": "2026-08-23T04:52:03.589Z",
		"size": 652065,
		"path": "../client/banners/preciso-de-um-tecnico-ar-condicionado.gif"
	},
	"/banners/preciso-de-um-tecnico-cftv-640.png": {
		"type": "image/png",
		"etag": "\"11293-9w/Zk79bnvi8PySgWElI3ZVcrJY\"",
		"mtime": "2026-08-23T04:52:03.591Z",
		"size": 70291,
		"path": "../client/banners/preciso-de-um-tecnico-cftv-640.png"
	},
	"/banners/preciso-de-um-tecnico-cftv.png": {
		"type": "image/png",
		"etag": "\"a830-8ORrRC6hQhrweoS6SSBarAfJmqw\"",
		"mtime": "2026-08-23T04:52:03.592Z",
		"size": 43056,
		"path": "../client/banners/preciso-de-um-tecnico-cftv.png"
	},
	"/banners/preciso-de-um-tecnico-eletrica-640.png": {
		"type": "image/png",
		"etag": "\"11615-XeWcGNC71s0LEL8e8OuBozBbkpY\"",
		"mtime": "2026-08-23T04:52:03.590Z",
		"size": 71189,
		"path": "../client/banners/preciso-de-um-tecnico-eletrica-640.png"
	},
	"/banners/preciso-de-um-tecnico-eletrica.png": {
		"type": "image/png",
		"etag": "\"aadc-07mgWvGYc+MRXYJ4LITemvOgoHA\"",
		"mtime": "2026-08-23T04:52:03.593Z",
		"size": 43740,
		"path": "../client/banners/preciso-de-um-tecnico-eletrica.png"
	},
	"/banners/preciso-de-um-tecnico-eletrica-640.gif": {
		"type": "image/gif",
		"etag": "\"57104-lMJn5dFJ4xhDK3QK7llixy3pN40\"",
		"mtime": "2026-08-23T04:52:03.591Z",
		"size": 356612,
		"path": "../client/banners/preciso-de-um-tecnico-eletrica-640.gif"
	},
	"/banners/preciso-de-um-tecnico-informatica-640.gif": {
		"type": "image/gif",
		"etag": "\"56393-MPr5/6XjDYj9gvBuodqzDaSid2s\"",
		"mtime": "2026-08-23T04:52:03.593Z",
		"size": 353171,
		"path": "../client/banners/preciso-de-um-tecnico-informatica-640.gif"
	},
	"/banners/preciso-de-um-tecnico-informatica-640.png": {
		"type": "image/png",
		"etag": "\"11268-C01d57JhWCaJQ/y3KTPXg26VVq4\"",
		"mtime": "2026-08-23T04:52:03.592Z",
		"size": 70248,
		"path": "../client/banners/preciso-de-um-tecnico-informatica-640.png"
	},
	"/banners/preciso-de-um-tecnico-informatica.png": {
		"type": "image/png",
		"etag": "\"aa0e-qFdkq2HRibULBcTt0dy8sBdpQg4\"",
		"mtime": "2026-08-23T04:52:03.591Z",
		"size": 43534,
		"path": "../client/banners/preciso-de-um-tecnico-informatica.png"
	},
	"/fonts/inter-latin-500-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"5ed0-a2bHQb+Lw84kivBLIFGmSKODkdY\"",
		"mtime": "2026-08-23T04:52:03.584Z",
		"size": 24272,
		"path": "../client/fonts/inter-latin-500-normal.woff2"
	},
	"/fonts/inter-latin-400-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"5c70-aPZFxrb/EuJcVLE9TtEZ5jHcuyY\"",
		"mtime": "2026-08-23T04:52:03.596Z",
		"size": 23664,
		"path": "../client/fonts/inter-latin-400-normal.woff2"
	},
	"/fonts/montserrat-latin-700-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"4988-rl2hXWaG6Hb2HUuUr3afIuZcBtU\"",
		"mtime": "2026-08-23T04:52:03.597Z",
		"size": 18824,
		"path": "../client/fonts/montserrat-latin-700-normal.woff2"
	},
	"/fonts/montserrat-latin-400-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"495c-biZYrXPdoYPU+il5gJpzoMKdIck\"",
		"mtime": "2026-08-23T04:52:03.596Z",
		"size": 18780,
		"path": "../client/fonts/montserrat-latin-400-normal.woff2"
	},
	"/banners/preciso-de-um-tecnico.png": {
		"type": "image/png",
		"etag": "\"a836-uY8JhhMZXyInTL0gxjcb0NCUSvQ\"",
		"mtime": "2026-08-23T04:52:03.593Z",
		"size": 43062,
		"path": "../client/banners/preciso-de-um-tecnico.png"
	},
	"/fonts/montserrat-latin-600-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"4900-pPZKuKD6IaC1RRHFZpX9X1KzhMA\"",
		"mtime": "2026-08-23T04:52:03.601Z",
		"size": 18688,
		"path": "../client/fonts/montserrat-latin-600-normal.woff2"
	},
	"/banners/preciso-de-um-tecnico-cftv.gif": {
		"type": "image/gif",
		"etag": "\"9e92b-6wRJFs0K4qmq9Qy2WoCy/LVIgZs\"",
		"mtime": "2026-08-23T04:52:03.592Z",
		"size": 649515,
		"path": "../client/banners/preciso-de-um-tecnico-cftv.gif"
	},
	"/banners/preciso-de-um-tecnico-eletrica.gif": {
		"type": "image/gif",
		"etag": "\"9f486-vNPtkYWXxacJG3PWGXEYhCGgSKE\"",
		"mtime": "2026-08-23T04:52:03.591Z",
		"size": 652422,
		"path": "../client/banners/preciso-de-um-tecnico-eletrica.gif"
	},
	"/blog/casa-container-2-dormitorios.jpg": {
		"type": "image/jpeg",
		"etag": "\"1eab6-f19GlXzQurAMiqajzg9E4no5A/4\"",
		"mtime": "2026-08-23T04:52:03.584Z",
		"size": 125622,
		"path": "../client/blog/casa-container-2-dormitorios.jpg"
	},
	"/blog/assistencia-tecnica-solda.jpg": {
		"type": "image/jpeg",
		"etag": "\"3dbd5-soyAHcxAOx9mXRufpXgT3HQsB5o\"",
		"mtime": "2026-08-23T04:52:03.599Z",
		"size": 252885,
		"path": "../client/blog/assistencia-tecnica-solda.jpg"
	},
	"/banners/preciso-de-um-tecnico-informatica.gif": {
		"type": "image/gif",
		"etag": "\"9ee7c-r0UEf/X4yyYCYVAA6Tu9y2IEA4g\"",
		"mtime": "2026-08-23T04:52:03.593Z",
		"size": 650876,
		"path": "../client/banners/preciso-de-um-tecnico-informatica.gif"
	},
	"/blog/casa-container-suspensa.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c196-djX6ag4+PuVXFDAVjmRJ0N16bbo\"",
		"mtime": "2026-08-23T04:52:03.593Z",
		"size": 115094,
		"path": "../client/blog/casa-container-suspensa.jpg"
	},
	"/blog/casa-steel-frame.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ff4a-Ab+W5Ajo6boZvR+Uo6yLHmVK67c\"",
		"mtime": "2026-08-23T04:52:03.593Z",
		"size": 130890,
		"path": "../client/blog/casa-steel-frame.jpg"
	},
	"/blog/conserto-maquina-lavar-sjp.jpg": {
		"type": "image/jpeg",
		"etag": "\"19fd6-noa/JG3+KAnBLND5UeY8mLxcIPc\"",
		"mtime": "2026-08-23T04:52:03.597Z",
		"size": 106454,
		"path": "../client/blog/conserto-maquina-lavar-sjp.jpg"
	},
	"/banners/preciso-de-um-tecnico.gif": {
		"type": "image/gif",
		"etag": "\"9f229-+M/P2xrgax3Fx7DABG8++5PjHSQ\"",
		"mtime": "2026-08-23T04:52:03.594Z",
		"size": 651817,
		"path": "../client/banners/preciso-de-um-tecnico.gif"
	},
	"/blog/cpu-cooler-heatsink.jpg": {
		"type": "image/jpeg",
		"etag": "\"456b1-u7z/Rd7Jmxo8OVDT+hBNtATqOeQ\"",
		"mtime": "2026-08-23T04:52:03.596Z",
		"size": 284337,
		"path": "../client/blog/cpu-cooler-heatsink.jpg"
	},
	"/blog/instalacao-ar-condicionado-curitiba.jpg": {
		"type": "image/jpeg",
		"etag": "\"1152b-VyM4gJj55wTzDL5Eq2zwtrY4gFw\"",
		"mtime": "2026-08-23T04:52:03.594Z",
		"size": 70955,
		"path": "../client/blog/instalacao-ar-condicionado-curitiba.jpg"
	},
	"/blog/limpeza-interna-pc-fan.jpg": {
		"type": "image/jpeg",
		"etag": "\"639b9-skg/vvmkN4lXSsgbVz/CJVOrSA4\"",
		"mtime": "2026-08-23T04:52:03.594Z",
		"size": 407993,
		"path": "../client/blog/limpeza-interna-pc-fan.jpg"
	},
	"/blog/manutencao-computador-tecnico.jpg": {
		"type": "image/jpeg",
		"etag": "\"527bd-URT7/hQqyGp/96750TADEUjKk1M\"",
		"mtime": "2026-08-23T04:52:03.595Z",
		"size": 337853,
		"path": "../client/blog/manutencao-computador-tecnico.jpg"
	},
	"/blog/manutencao-pc-gamer-watercooler.jpg": {
		"type": "image/jpeg",
		"etag": "\"2d94b-bhS0dif5oy6kLDD5adZaWH7OCts\"",
		"mtime": "2026-08-23T04:52:03.595Z",
		"size": 186699,
		"path": "../client/blog/manutencao-pc-gamer-watercooler.jpg"
	},
	"/blog/motherboard-fan-closeup.jpg": {
		"type": "image/jpeg",
		"etag": "\"2fa13-8toQhqZhQMBQsfvr+lGFttZdJts\"",
		"mtime": "2026-08-23T04:52:03.595Z",
		"size": 195091,
		"path": "../client/blog/motherboard-fan-closeup.jpg"
	},
	"/blog/pasta-termica-aplicacao.jpg": {
		"type": "image/jpeg",
		"etag": "\"3e5e2-O6H98MMOJRwzmiuNIsrb50KbH9w\"",
		"mtime": "2026-08-23T04:52:03.596Z",
		"size": 255458,
		"path": "../client/blog/pasta-termica-aplicacao.jpg"
	},
	"/blog/pc-gamer-rgb.jpg": {
		"type": "image/jpeg",
		"etag": "\"41168-79WrPUsJbcyjCevV7jGSSeGhoHI\"",
		"mtime": "2026-08-23T04:52:03.597Z",
		"size": 266600,
		"path": "../client/blog/pc-gamer-rgb.jpg"
	},
	"/blog/placeholder.svg": {
		"type": "image/svg+xml",
		"etag": "\"287-pceitxxbsLZF1MSducXZvawc+h0\"",
		"mtime": "2026-08-23T04:52:03.596Z",
		"size": 647,
		"path": "../client/blog/placeholder.svg"
	},
	"/blog/provedores-internet-bairro.jpg": {
		"type": "image/jpeg",
		"etag": "\"25f0b-FFrdTyAAbTTmqC4fdfI1qRLsCgk\"",
		"mtime": "2026-08-23T04:52:03.595Z",
		"size": 155403,
		"path": "../client/blog/provedores-internet-bairro.jpg"
	},
	"/blog/reparo-placa-mae.jpg": {
		"type": "image/jpeg",
		"etag": "\"262fb-lVe0RuxgGqhHgF06OSLVkVuDWQ8\"",
		"mtime": "2026-08-23T04:52:03.596Z",
		"size": 156411,
		"path": "../client/blog/reparo-placa-mae.jpg"
	},
	"/relatorios/ads-seo-status.json": {
		"type": "application/json",
		"etag": "\"449-bIccYXh2wBTPq7zhx0oTSTJ3Xpo\"",
		"mtime": "2026-08-23T04:52:03.584Z",
		"size": 1097,
		"path": "../client/relatorios/ads-seo-status.json"
	},
	"/blog/vaso-sanitario-inteligente.jpg": {
		"type": "image/jpeg",
		"etag": "\"f305-5oQmZhZ9mwR4r9SwZrqmQy47whM\"",
		"mtime": "2026-08-23T04:52:03.596Z",
		"size": 62213,
		"path": "../client/blog/vaso-sanitario-inteligente.jpg"
	},
	"/relatorios/faq-parity.csv": {
		"type": "text/csv; charset=utf-8",
		"etag": "\"234c-Lxwo/3s2XeImpNrsDqCfyNk4KIM\"",
		"mtime": "2026-08-23T04:52:03.601Z",
		"size": 9036,
		"path": "../client/relatorios/faq-parity.csv"
	},
	"/blog/suporte-remoto-helpdesk.jpg": {
		"type": "image/jpeg",
		"etag": "\"49d67-XdIMpAwxrgVvbIUX/FvuZbsTr5I\"",
		"mtime": "2026-08-23T04:52:03.597Z",
		"size": 302439,
		"path": "../client/blog/suporte-remoto-helpdesk.jpg"
	},
	"/relatorios/indexabilidade.md": {
		"type": "text/markdown; charset=utf-8",
		"etag": "\"4529-hXraTuj5XanWak/Fob2G71l7WBQ\"",
		"mtime": "2026-08-23T04:52:03.601Z",
		"size": 17705,
		"path": "../client/relatorios/indexabilidade.md"
	},
	"/relatorios/indexabilidade.json": {
		"type": "application/json",
		"etag": "\"2353f-GZKteWdC3jVlWNjGw+C++1xtRM8\"",
		"mtime": "2026-08-23T04:52:03.601Z",
		"size": 144703,
		"path": "../client/relatorios/indexabilidade.json"
	},
	"/relatorios/midia-real.json": {
		"type": "application/json",
		"etag": "\"177-FvuL5mr/bh5L+Ee9SKR6iA+dmig\"",
		"mtime": "2026-08-23T04:52:03.600Z",
		"size": 375,
		"path": "../client/relatorios/midia-real.json"
	},
	"/relatorios/schema-alinhamento.md": {
		"type": "text/markdown; charset=utf-8",
		"etag": "\"249-YA2axqlXX48jhyz4BDy6qdT+mLI\"",
		"mtime": "2026-08-23T04:52:03.601Z",
		"size": 585,
		"path": "../client/relatorios/schema-alinhamento.md"
	},
	"/relatorios/midia-real.md": {
		"type": "text/markdown; charset=utf-8",
		"etag": "\"1f9-SFTCA7CViO2AIM+t9LzUj5dOkmc\"",
		"mtime": "2026-08-23T04:52:03.601Z",
		"size": 505,
		"path": "../client/relatorios/midia-real.md"
	},
	"/blog/covers/ar-condicionado-nao-gela-causas-conserto.webp": {
		"type": "image/webp",
		"etag": "\"9f9c-9MoMLkkeeXixLUHMLepCp/E0eKc\"",
		"mtime": "2026-08-23T04:52:03.584Z",
		"size": 40860,
		"path": "../client/blog/covers/ar-condicionado-nao-gela-causas-conserto.webp"
	},
	"/blog/covers/iphone-bateria-viciada-quando-trocar.webp": {
		"type": "image/webp",
		"etag": "\"7de8-zErZuYhaMoVXlZNWmn+vDiD1YxE\"",
		"mtime": "2026-08-23T04:52:03.602Z",
		"size": 32232,
		"path": "../client/blog/covers/iphone-bateria-viciada-quando-trocar.webp"
	},
	"/blog/covers/conserto-placa-mae-notebook-curitiba.webp": {
		"type": "image/webp",
		"etag": "\"b876-8uYOmJMYHt6HpEAImsqDMu4FQRA\"",
		"mtime": "2026-08-23T04:52:03.601Z",
		"size": 47222,
		"path": "../client/blog/covers/conserto-placa-mae-notebook-curitiba.webp"
	},
	"/blog/covers/geladeira-fazendo-barulho-quando-preocupar.webp": {
		"type": "image/webp",
		"etag": "\"10d12-t/+nieOt2dZSp1CqRvNCc7TlKhE\"",
		"mtime": "2026-08-23T04:52:03.601Z",
		"size": 68882,
		"path": "../client/blog/covers/geladeira-fazendo-barulho-quando-preocupar.webp"
	},
	"/blog/covers/maquina-de-lavar-nao-centrifuga-causas.webp": {
		"type": "image/webp",
		"etag": "\"18d3c-OVjpw12iwmJaDfZSCIM02cG6TeY\"",
		"mtime": "2026-08-23T04:52:03.601Z",
		"size": 101692,
		"path": "../client/blog/covers/maquina-de-lavar-nao-centrifuga-causas.webp"
	},
	"/reports/social-report-v2.json": {
		"type": "application/json",
		"etag": "\"e2126-X/OILHVFMjKlJrVfjfwl2L+QWmQ\"",
		"mtime": "2026-08-23T04:52:03.586Z",
		"size": 925990,
		"path": "../client/reports/social-report-v2.json"
	},
	"/blog/covers/tv-com-tela-quebrada-vale-a-pena-consertar.webp": {
		"type": "image/webp",
		"etag": "\"8a04-bHMLd/z0B3WSz22T05zZRu/xroE\"",
		"mtime": "2026-08-23T04:52:03.601Z",
		"size": 35332,
		"path": "../client/blog/covers/tv-com-tela-quebrada-vale-a-pena-consertar.webp"
	},
	"/reports/og-thumbs-v2/og-aHR0cHM6Ly93d3cubWVzdHJl.jpg": {
		"type": "image/jpeg",
		"etag": "\"48e8-JwyPaQ09SsLWKDogX+mGqAosAT4\"",
		"mtime": "2026-08-23T04:52:03.587Z",
		"size": 18664,
		"path": "../client/reports/og-thumbs-v2/og-aHR0cHM6Ly93d3cubWVzdHJl.jpg"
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
