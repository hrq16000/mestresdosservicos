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
		"mtime": "2026-08-23T06:17:11.102Z",
		"size": 32,
		"path": "../client/3230f397867a870af9beb5f596be2737.txt"
	},
	"/ads.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"5c-uyVuYPUPJuhBPG1azHB6XdmcjEg\"",
		"mtime": "2026-08-23T06:17:11.102Z",
		"size": 92,
		"path": "../client/ads.txt"
	},
	"/atom.xml": {
		"type": "application/xml",
		"etag": "\"92be-hk0YWU5SmWYwe7fvNv0SUmA6LuA\"",
		"mtime": "2026-08-23T06:17:11.102Z",
		"size": 37566,
		"path": "../client/atom.xml"
	},
	"/apple-touch-icon.png": {
		"type": "image/png",
		"etag": "\"500e-27Jyps6TSZBT0indqApe8dYl8ck\"",
		"mtime": "2026-08-23T06:17:11.102Z",
		"size": 20494,
		"path": "../client/apple-touch-icon.png"
	},
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"9e5-Zwj6rxStrZROPEe0OxaqpZEzIZM\"",
		"mtime": "2026-08-23T06:17:11.102Z",
		"size": 2533,
		"path": "../client/favicon.ico"
	},
	"/favicon-16.png": {
		"type": "image/png",
		"etag": "\"298-X3IGx+nZyqXVIhFuxQDWlBpLDiI\"",
		"mtime": "2026-08-23T06:17:11.102Z",
		"size": 664,
		"path": "../client/favicon-16.png"
	},
	"/favicon-32.png": {
		"type": "image/png",
		"etag": "\"713-2UyVsDc8PcY9hmLV9qe2Q14RTSk\"",
		"mtime": "2026-08-23T06:17:11.102Z",
		"size": 1811,
		"path": "../client/favicon-32.png"
	},
	"/llms.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"1994-2De8Hu2gpGfVnnUi4exKSZTHzQc\"",
		"mtime": "2026-08-23T06:17:11.102Z",
		"size": 6548,
		"path": "../client/llms.txt"
	},
	"/manifest.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"83d-LCDM+Uyk4R8qrp61dBmNRS0o7TY\"",
		"mtime": "2026-08-23T06:17:11.102Z",
		"size": 2109,
		"path": "../client/manifest.webmanifest"
	},
	"/logo.jpg": {
		"type": "image/jpeg",
		"etag": "\"d5cd-+39zIYBHQYVhgNXuN5nT4JSLvXs\"",
		"mtime": "2026-08-23T06:17:11.102Z",
		"size": 54733,
		"path": "../client/logo.jpg"
	},
	"/placeholder.svg": {
		"type": "image/svg+xml",
		"etag": "\"cb5-3cfZ/x0uNhX4kurZGAkOBE4K/G0\"",
		"mtime": "2026-08-23T06:17:11.102Z",
		"size": 3253,
		"path": "../client/placeholder.svg"
	},
	"/og-image.jpg": {
		"type": "image/jpeg",
		"etag": "\"1963e-cr64DqZ3qNFMhXCdVJ618veq9Bw\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 103998,
		"path": "../client/og-image.jpg"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a8f-yYR/hfa19EkWy5T5OLCZcDaX1zg\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 2703,
		"path": "../client/robots.txt"
	},
	"/sitemap-auto.xml": {
		"type": "application/xml",
		"etag": "\"39b8-5imlR2A17g80qG74jDgws/y4eQs\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 14776,
		"path": "../client/sitemap-auto.xml"
	},
	"/sitemap-blog.xml": {
		"type": "application/xml",
		"etag": "\"4466-eFeDrSlzAFNCm6t9pzDEYYrs5fQ\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 17510,
		"path": "../client/sitemap-blog.xml"
	},
	"/rss.xml": {
		"type": "application/xml",
		"etag": "\"6e61-V/IEX3r2rl9g+zk4ytrC+SRkD+A\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 28257,
		"path": "../client/rss.xml"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"1b975-G9t6hbiAXgFY7AnxckPkhW55oTg\"",
		"mtime": "2026-08-23T06:17:11.102Z",
		"size": 113013,
		"path": "../client/favicon.png"
	},
	"/sitemap-construcao.xml": {
		"type": "application/xml",
		"etag": "\"1728f-EZin2b8RG7czylFQY7RthKPsFhM\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 94863,
		"path": "../client/sitemap-construcao.xml"
	},
	"/sitemap-eletronicos.xml": {
		"type": "application/xml",
		"etag": "\"db94-vzPphoI0R+JWOwWfwBPvJR6kRQE\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 56212,
		"path": "../client/sitemap-eletronicos.xml"
	},
	"/sitemap-index.xml": {
		"type": "application/xml",
		"etag": "\"5db-BSfEUkn2TGCzGjcB9nYA7qR2y7g\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 1499,
		"path": "../client/sitemap-index.xml"
	},
	"/sitemap-facilities.xml": {
		"type": "application/xml",
		"etag": "\"829-Uxk1Gr01Pnvs5EYTd+6b8Us2r18\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 2089,
		"path": "../client/sitemap-facilities.xml"
	},
	"/sitemap-marcas-silos.xml": {
		"type": "application/xml",
		"etag": "\"409c-1RzRIKH0cG0GFJugtIsQAWBaprY\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 16540,
		"path": "../client/sitemap-marcas-silos.xml"
	},
	"/sitemap-hidraulica.xml": {
		"type": "application/xml",
		"etag": "\"156c-96FNavecvRTiArrDj5h1RWmA5ow\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 5484,
		"path": "../client/sitemap-hidraulica.xml"
	},
	"/sitemap-locations.xml": {
		"type": "application/xml",
		"etag": "\"25f72-hawvj3YfCSnILT9KH2sW1RluZoE\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 155506,
		"path": "../client/sitemap-locations.xml"
	},
	"/sitemap-interfones.xml": {
		"type": "application/xml",
		"etag": "\"1552-0Qor3krRFeqGAHzwdZFK5G7aKF8\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 5458,
		"path": "../client/sitemap-interfones.xml"
	},
	"/sitemap-neighborhoods.xml": {
		"type": "application/xml",
		"etag": "\"3c7a-vlV/Snjrp6qS0Sq6zKfeBHDY488\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 15482,
		"path": "../client/sitemap-neighborhoods.xml"
	},
	"/sitemap-servicos-cidade.xml": {
		"type": "application/xml",
		"etag": "\"1e3f-rmUYmvkcZRj3A+tJ588WCtnas/Q\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 7743,
		"path": "../client/sitemap-servicos-cidade.xml"
	},
	"/sitemap-services.xml": {
		"type": "application/xml",
		"etag": "\"3f7d-1bFJ7LkRYt6d5X/oN8iQEaTKsLU\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 16253,
		"path": "../client/sitemap-services.xml"
	},
	"/sitemap-premium.xml": {
		"type": "application/xml",
		"etag": "\"8fb-4hL0fLDldrXKtJ2IxCrAbe/pw+E\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 2299,
		"path": "../client/sitemap-premium.xml"
	},
	"/sitemap-tecnicos-bairros.xml": {
		"type": "application/xml",
		"etag": "\"2b60-Nsn0NVx9YHlCaIKrA1dev+rGn+o\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 11104,
		"path": "../client/sitemap-tecnicos-bairros.xml"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"5db-BSfEUkn2TGCzGjcB9nYA7qR2y7g\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 1499,
		"path": "../client/sitemap.xml"
	},
	"/banners/preciso-de-um-tecnico-640.png": {
		"type": "image/png",
		"etag": "\"1156a-z9Mh2hMTfp8CeXOu/ms/LdCvEkA\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 71018,
		"path": "../client/banners/preciso-de-um-tecnico-640.png"
	},
	"/banners/preciso-de-um-tecnico-ar-condicionado-640.png": {
		"type": "image/png",
		"etag": "\"114f3-cH7Dhn07gR7GRrfTbSQB4btuywc\"",
		"mtime": "2026-08-23T06:17:11.106Z",
		"size": 70899,
		"path": "../client/banners/preciso-de-um-tecnico-ar-condicionado-640.png"
	},
	"/sitemap-tecnicos.xml": {
		"type": "application/xml",
		"etag": "\"d776-M7aTf3DBWSQuwA1ueib+2CdBqvM\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 55158,
		"path": "../client/sitemap-tecnicos.xml"
	},
	"/banners/preciso-de-um-tecnico-ar-condicionado-640.gif": {
		"type": "image/gif",
		"etag": "\"5722e-kiNvR2jWZf1qng8B23OLL1uZHs4\"",
		"mtime": "2026-08-23T06:17:11.104Z",
		"size": 356910,
		"path": "../client/banners/preciso-de-um-tecnico-ar-condicionado-640.gif"
	},
	"/banners/preciso-de-um-tecnico-640.gif": {
		"type": "image/gif",
		"etag": "\"570b0-wkWuzoL3wuRRKrxumd4wA7brAU8\"",
		"mtime": "2026-08-23T06:17:11.101Z",
		"size": 356528,
		"path": "../client/banners/preciso-de-um-tecnico-640.gif"
	},
	"/banners/preciso-de-um-tecnico-ar-condicionado.png": {
		"type": "image/png",
		"etag": "\"a8c5-uXFrRQkHMS8LJmMi6FfmRHD7KP8\"",
		"mtime": "2026-08-23T06:17:11.103Z",
		"size": 43205,
		"path": "../client/banners/preciso-de-um-tecnico-ar-condicionado.png"
	},
	"/banners/preciso-de-um-tecnico-cftv-640.gif": {
		"type": "image/gif",
		"etag": "\"562bb-56OfPGbz3RYG4emAerDevcHJC88\"",
		"mtime": "2026-08-23T06:17:11.104Z",
		"size": 352955,
		"path": "../client/banners/preciso-de-um-tecnico-cftv-640.gif"
	},
	"/banners/preciso-de-um-tecnico-cftv-640.png": {
		"type": "image/png",
		"etag": "\"11293-9w/Zk79bnvi8PySgWElI3ZVcrJY\"",
		"mtime": "2026-08-23T06:17:11.105Z",
		"size": 70291,
		"path": "../client/banners/preciso-de-um-tecnico-cftv-640.png"
	},
	"/banners/preciso-de-um-tecnico-cftv.png": {
		"type": "image/png",
		"etag": "\"a830-8ORrRC6hQhrweoS6SSBarAfJmqw\"",
		"mtime": "2026-08-23T06:17:11.106Z",
		"size": 43056,
		"path": "../client/banners/preciso-de-um-tecnico-cftv.png"
	},
	"/banners/preciso-de-um-tecnico-eletrica-640.gif": {
		"type": "image/gif",
		"etag": "\"57104-lMJn5dFJ4xhDK3QK7llixy3pN40\"",
		"mtime": "2026-08-23T06:17:11.105Z",
		"size": 356612,
		"path": "../client/banners/preciso-de-um-tecnico-eletrica-640.gif"
	},
	"/banners/preciso-de-um-tecnico-eletrica.png": {
		"type": "image/png",
		"etag": "\"aadc-07mgWvGYc+MRXYJ4LITemvOgoHA\"",
		"mtime": "2026-08-23T06:17:11.105Z",
		"size": 43740,
		"path": "../client/banners/preciso-de-um-tecnico-eletrica.png"
	},
	"/banners/preciso-de-um-tecnico-informatica-640.png": {
		"type": "image/png",
		"etag": "\"11268-C01d57JhWCaJQ/y3KTPXg26VVq4\"",
		"mtime": "2026-08-23T06:17:11.105Z",
		"size": 70248,
		"path": "../client/banners/preciso-de-um-tecnico-informatica-640.png"
	},
	"/banners/preciso-de-um-tecnico-informatica-640.gif": {
		"type": "image/gif",
		"etag": "\"56393-MPr5/6XjDYj9gvBuodqzDaSid2s\"",
		"mtime": "2026-08-23T06:17:11.105Z",
		"size": 353171,
		"path": "../client/banners/preciso-de-um-tecnico-informatica-640.gif"
	},
	"/banners/preciso-de-um-tecnico-eletrica-640.png": {
		"type": "image/png",
		"etag": "\"11615-XeWcGNC71s0LEL8e8OuBozBbkpY\"",
		"mtime": "2026-08-23T06:17:11.105Z",
		"size": 71189,
		"path": "../client/banners/preciso-de-um-tecnico-eletrica-640.png"
	},
	"/banners/preciso-de-um-tecnico-informatica.png": {
		"type": "image/png",
		"etag": "\"aa0e-qFdkq2HRibULBcTt0dy8sBdpQg4\"",
		"mtime": "2026-08-23T06:17:11.107Z",
		"size": 43534,
		"path": "../client/banners/preciso-de-um-tecnico-informatica.png"
	},
	"/banners/preciso-de-um-tecnico-ar-condicionado.gif": {
		"type": "image/gif",
		"etag": "\"9f321-y0UBOHAZ2QfTntHryN76eG5RI8I\"",
		"mtime": "2026-08-23T06:17:11.105Z",
		"size": 652065,
		"path": "../client/banners/preciso-de-um-tecnico-ar-condicionado.gif"
	},
	"/banners/preciso-de-um-tecnico-cftv.gif": {
		"type": "image/gif",
		"etag": "\"9e92b-6wRJFs0K4qmq9Qy2WoCy/LVIgZs\"",
		"mtime": "2026-08-23T06:17:11.104Z",
		"size": 649515,
		"path": "../client/banners/preciso-de-um-tecnico-cftv.gif"
	},
	"/banners/preciso-de-um-tecnico-eletrica.gif": {
		"type": "image/gif",
		"etag": "\"9f486-vNPtkYWXxacJG3PWGXEYhCGgSKE\"",
		"mtime": "2026-08-23T06:17:11.105Z",
		"size": 652422,
		"path": "../client/banners/preciso-de-um-tecnico-eletrica.gif"
	},
	"/banners/preciso-de-um-tecnico-informatica.gif": {
		"type": "image/gif",
		"etag": "\"9ee7c-r0UEf/X4yyYCYVAA6Tu9y2IEA4g\"",
		"mtime": "2026-08-23T06:17:11.106Z",
		"size": 650876,
		"path": "../client/banners/preciso-de-um-tecnico-informatica.gif"
	},
	"/banners/preciso-de-um-tecnico.png": {
		"type": "image/png",
		"etag": "\"a836-uY8JhhMZXyInTL0gxjcb0NCUSvQ\"",
		"mtime": "2026-08-23T06:17:11.107Z",
		"size": 43062,
		"path": "../client/banners/preciso-de-um-tecnico.png"
	},
	"/blog/assistencia-tecnica-solda.jpg": {
		"type": "image/jpeg",
		"etag": "\"3dbd5-soyAHcxAOx9mXRufpXgT3HQsB5o\"",
		"mtime": "2026-08-23T06:17:11.107Z",
		"size": 252885,
		"path": "../client/blog/assistencia-tecnica-solda.jpg"
	},
	"/blog/casa-container-2-dormitorios.jpg": {
		"type": "image/jpeg",
		"etag": "\"1eab6-f19GlXzQurAMiqajzg9E4no5A/4\"",
		"mtime": "2026-08-23T06:17:11.102Z",
		"size": 125622,
		"path": "../client/blog/casa-container-2-dormitorios.jpg"
	},
	"/blog/casa-container-suspensa.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c196-djX6ag4+PuVXFDAVjmRJ0N16bbo\"",
		"mtime": "2026-08-23T06:17:11.106Z",
		"size": 115094,
		"path": "../client/blog/casa-container-suspensa.jpg"
	},
	"/blog/conserto-maquina-lavar-sjp.jpg": {
		"type": "image/jpeg",
		"etag": "\"19fd6-noa/JG3+KAnBLND5UeY8mLxcIPc\"",
		"mtime": "2026-08-23T06:17:11.107Z",
		"size": 106454,
		"path": "../client/blog/conserto-maquina-lavar-sjp.jpg"
	},
	"/blog/casa-steel-frame.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ff4a-Ab+W5Ajo6boZvR+Uo6yLHmVK67c\"",
		"mtime": "2026-08-23T06:17:11.106Z",
		"size": 130890,
		"path": "../client/blog/casa-steel-frame.jpg"
	},
	"/blog/instalacao-ar-condicionado-curitiba.jpg": {
		"type": "image/jpeg",
		"etag": "\"1152b-VyM4gJj55wTzDL5Eq2zwtrY4gFw\"",
		"mtime": "2026-08-23T06:17:11.108Z",
		"size": 70955,
		"path": "../client/blog/instalacao-ar-condicionado-curitiba.jpg"
	},
	"/blog/cpu-cooler-heatsink.jpg": {
		"type": "image/jpeg",
		"etag": "\"456b1-u7z/Rd7Jmxo8OVDT+hBNtATqOeQ\"",
		"mtime": "2026-08-23T06:17:11.107Z",
		"size": 284337,
		"path": "../client/blog/cpu-cooler-heatsink.jpg"
	},
	"/blog/manutencao-computador-tecnico.jpg": {
		"type": "image/jpeg",
		"etag": "\"527bd-URT7/hQqyGp/96750TADEUjKk1M\"",
		"mtime": "2026-08-23T06:17:11.109Z",
		"size": 337853,
		"path": "../client/blog/manutencao-computador-tecnico.jpg"
	},
	"/blog/manutencao-pc-gamer-watercooler.jpg": {
		"type": "image/jpeg",
		"etag": "\"2d94b-bhS0dif5oy6kLDD5adZaWH7OCts\"",
		"mtime": "2026-08-23T06:17:11.107Z",
		"size": 186699,
		"path": "../client/blog/manutencao-pc-gamer-watercooler.jpg"
	},
	"/blog/limpeza-interna-pc-fan.jpg": {
		"type": "image/jpeg",
		"etag": "\"639b9-skg/vvmkN4lXSsgbVz/CJVOrSA4\"",
		"mtime": "2026-08-23T06:17:11.107Z",
		"size": 407993,
		"path": "../client/blog/limpeza-interna-pc-fan.jpg"
	},
	"/blog/motherboard-fan-closeup.jpg": {
		"type": "image/jpeg",
		"etag": "\"2fa13-8toQhqZhQMBQsfvr+lGFttZdJts\"",
		"mtime": "2026-08-23T06:17:11.108Z",
		"size": 195091,
		"path": "../client/blog/motherboard-fan-closeup.jpg"
	},
	"/blog/pasta-termica-aplicacao.jpg": {
		"type": "image/jpeg",
		"etag": "\"3e5e2-O6H98MMOJRwzmiuNIsrb50KbH9w\"",
		"mtime": "2026-08-23T06:17:11.107Z",
		"size": 255458,
		"path": "../client/blog/pasta-termica-aplicacao.jpg"
	},
	"/blog/placeholder.svg": {
		"type": "image/svg+xml",
		"etag": "\"287-pceitxxbsLZF1MSducXZvawc+h0\"",
		"mtime": "2026-08-23T06:17:11.107Z",
		"size": 647,
		"path": "../client/blog/placeholder.svg"
	},
	"/blog/provedores-internet-bairro.jpg": {
		"type": "image/jpeg",
		"etag": "\"25f0b-FFrdTyAAbTTmqC4fdfI1qRLsCgk\"",
		"mtime": "2026-08-23T06:17:11.108Z",
		"size": 155403,
		"path": "../client/blog/provedores-internet-bairro.jpg"
	},
	"/blog/pc-gamer-rgb.jpg": {
		"type": "image/jpeg",
		"etag": "\"41168-79WrPUsJbcyjCevV7jGSSeGhoHI\"",
		"mtime": "2026-08-23T06:17:11.107Z",
		"size": 266600,
		"path": "../client/blog/pc-gamer-rgb.jpg"
	},
	"/blog/reparo-placa-mae.jpg": {
		"type": "image/jpeg",
		"etag": "\"262fb-lVe0RuxgGqhHgF06OSLVkVuDWQ8\"",
		"mtime": "2026-08-23T06:17:11.107Z",
		"size": 156411,
		"path": "../client/blog/reparo-placa-mae.jpg"
	},
	"/blog/vaso-sanitario-inteligente.jpg": {
		"type": "image/jpeg",
		"etag": "\"f305-5oQmZhZ9mwR4r9SwZrqmQy47whM\"",
		"mtime": "2026-08-23T06:17:11.108Z",
		"size": 62213,
		"path": "../client/blog/vaso-sanitario-inteligente.jpg"
	},
	"/assets/AboutServiceTemplate-BzmWKTD5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d69-Bvkj6zFYFzJcfB48ivJvHygyYuM\"",
		"mtime": "2026-08-23T06:17:08.221Z",
		"size": 7529,
		"path": "../client/assets/AboutServiceTemplate-BzmWKTD5.js"
	},
	"/blog/suporte-remoto-helpdesk.jpg": {
		"type": "image/jpeg",
		"etag": "\"49d67-XdIMpAwxrgVvbIUX/FvuZbsTr5I\"",
		"mtime": "2026-08-23T06:17:11.108Z",
		"size": 302439,
		"path": "../client/blog/suporte-remoto-helpdesk.jpg"
	},
	"/banners/preciso-de-um-tecnico.gif": {
		"type": "image/gif",
		"etag": "\"9f229-+M/P2xrgax3Fx7DABG8++5PjHSQ\"",
		"mtime": "2026-08-23T06:17:11.106Z",
		"size": 651817,
		"path": "../client/banners/preciso-de-um-tecnico.gif"
	},
	"/assets/AlarmesPage-CBuxD2lk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19a-0qjqkVJIdhb7OCexJnZ7Q/kK/pA\"",
		"mtime": "2026-08-23T06:17:08.221Z",
		"size": 410,
		"path": "../client/assets/AlarmesPage-CBuxD2lk.js"
	},
	"/assets/AssistenciaPremium-ZerSfGxw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2af3-S/ua3ncClSUYk8cJgNg9nUlF+Yo\"",
		"mtime": "2026-08-23T06:17:08.221Z",
		"size": 10995,
		"path": "../client/assets/AssistenciaPremium-ZerSfGxw.js"
	},
	"/assets/Araucaria-Ck95cx1T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"349-2NiGOjcXDqIDkIZvYbkGHyrfZFc\"",
		"mtime": "2026-08-23T06:17:08.221Z",
		"size": 841,
		"path": "../client/assets/Araucaria-Ck95cx1T.js"
	},
	"/assets/ArCondicionado-CAkHg-h8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bed-L/UgwA30uc8dMbgJ/bjKZs3jBDg\"",
		"mtime": "2026-08-23T06:17:08.221Z",
		"size": 3053,
		"path": "../client/assets/ArCondicionado-CAkHg-h8.js"
	},
	"/assets/AssistenciaTecnica-D1XsbYhP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2e22-vZKrD9RQqKSXNuQMVByM4VbIQ8g\"",
		"mtime": "2026-08-23T06:17:08.221Z",
		"size": 11810,
		"path": "../client/assets/AssistenciaTecnica-D1XsbYhP.js"
	},
	"/assets/B2BCnpjQuickForm-COKGh58D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16c1-qUetZ6zTtiM88XiKKqlPolIvccs\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 5825,
		"path": "../client/assets/B2BCnpjQuickForm-COKGh58D.js"
	},
	"/assets/B2BIntake-BXFnGopQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ab0-I3FYhAIy0z4RPxzCX+/TYuQ2uss\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 19120,
		"path": "../client/assets/B2BIntake-BXFnGopQ.js"
	},
	"/assets/BairrosAtendidos-DjKcXBDR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d98-jjyEuGgdkSGhKmXB8/wdPUjsdTE\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 7576,
		"path": "../client/assets/BairrosAtendidos-DjKcXBDR.js"
	},
	"/assets/B2BWhatsAppCTA-DM01pYzS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"706-n+y+ZCQ54cuf+ZCsnLKOLMRJS50\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 1798,
		"path": "../client/assets/B2BWhatsAppCTA-DM01pYzS.js"
	},
	"/assets/BairroServicoPage-B25pbgup.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d96-sXVsWnoSoDvBEcRotQ6IArGvWZc\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 19862,
		"path": "../client/assets/BairroServicoPage-B25pbgup.js"
	},
	"/assets/BlogPost-BmYN-TXC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2534-OdY7E0FD8+xXmPMby6hqWu4x2uM\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 9524,
		"path": "../client/assets/BlogPost-BmYN-TXC.js"
	},
	"/assets/AudioRepairPageTemplate-CYFZ6Fta.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"25d9-mO5SkYOHZqa+My3UYl61f3cBXk8\"",
		"mtime": "2026-08-23T06:17:08.221Z",
		"size": 9689,
		"path": "../client/assets/AudioRepairPageTemplate-CYFZ6Fta.js"
	},
	"/assets/BusinessContinuityPillars-B5yjCMrL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"387-LqyoB/8BkWJLf55jRFCCq7QHL6M\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 903,
		"path": "../client/assets/BusinessContinuityPillars-B5yjCMrL.js"
	},
	"/assets/Blog-bELJpxim.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38a1-zmTaF1kQLdJjuDiJRbvos3doB4s\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 14497,
		"path": "../client/assets/Blog-bELJpxim.js"
	},
	"/assets/BusinessInlineCTA-FsYN8UIW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29b-ZwFT3Yb2znVZtegVs1kxtPiQpPU\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 667,
		"path": "../client/assets/BusinessInlineCTA-FsYN8UIW.js"
	},
	"/assets/BusinessScopeIndicators-D81lNaf1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ae-YU1KVWLODwJ0W6aKChxTAOO/upw\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 686,
		"path": "../client/assets/BusinessScopeIndicators-D81lNaf1.js"
	},
	"/assets/BusinessTrustStrip-DHgU6OHz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ce-rWzJMC+35vHRDdDe+qlpJ192wRA\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 974,
		"path": "../client/assets/BusinessTrustStrip-DHgU6OHz.js"
	},
	"/assets/CampoLargo-Bt0yvkel.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"336-jUP2FH8TujpUDAXqU6Z/PCxkonk\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 822,
		"path": "../client/assets/CampoLargo-Bt0yvkel.js"
	},
	"/assets/CFTV-DP5-W0-G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"be5-tElszSyciAdbKtjSz7RQ/azF8sk\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 3045,
		"path": "../client/assets/CFTV-DP5-W0-G.js"
	},
	"/assets/CasesRelacionadosBlock-DfntdePA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"84b-EfkGTOS6SWAPu4xVPAB2nH9II6Q\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 2123,
		"path": "../client/assets/CasesRelacionadosBlock-DfntdePA.js"
	},
	"/assets/CasosPrediais-DeLBd5EE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1415-kz7sgXnzldigU2MkCFgoHgkhR5k\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 5141,
		"path": "../client/assets/CasosPrediais-DeLBd5EE.js"
	},
	"/assets/CidadesAtendidas-kxgxPJop.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21d3-uTe267rwBMhuJGLwZ1tmV3uBY2Y\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 8659,
		"path": "../client/assets/CidadesAtendidas-kxgxPJop.js"
	},
	"/assets/ClientTypes-2HoYBsuR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8df-KKhRzDbfL71+plJUW7eN+hXlqAA\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 2271,
		"path": "../client/assets/ClientTypes-2HoYBsuR.js"
	},
	"/assets/BarChart-GqpXtBD4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a525-FLrlpWq023+itK2tNw0YZOAE0ss\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 369957,
		"path": "../client/assets/BarChart-GqpXtBD4.js"
	},
	"/assets/Colombo-CzPyUAf_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"371-sXbnAxpMlflzTFOZB2dd0V5MuSo\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 881,
		"path": "../client/assets/Colombo-CzPyUAf_.js"
	},
	"/assets/Combination-BRtzDXww.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"56d7-j2m2t9OqJsR73v3YTYnNpMYHYuE\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 22231,
		"path": "../client/assets/Combination-BRtzDXww.js"
	},
	"/assets/ConfiguracaoWifiCidade-BJMALAs1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"611-2GqNCr2Ud7z4iZEntkIRtPslUGU\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 1553,
		"path": "../client/assets/ConfiguracaoWifiCidade-BJMALAs1.js"
	},
	"/assets/Comunidade-DezvGxva.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2269-VQAGTIGbZRUOR2RTV/n/ryV6bO8\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 8809,
		"path": "../client/assets/Comunidade-DezvGxva.js"
	},
	"/assets/ConfiguracaoWifiCuritiba-Qda1ORsZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2191-HouBEA1BAaqQrAPeAlr9qDqFpl0\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 8593,
		"path": "../client/assets/ConfiguracaoWifiCuritiba-Qda1ORsZ.js"
	},
	"/assets/ConsertoTVSmartCidade-Baiqr4oV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"69f-1TwRusSALGE5HHLwjg/ZU4pM1Ik\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 1695,
		"path": "../client/assets/ConsertoTVSmartCidade-Baiqr4oV.js"
	},
	"/assets/ConsertoVideoGame-DvUsO_ke.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"583d-MoVBV2JmMC/wKO6o6q/jBr4DLXc\"",
		"mtime": "2026-08-23T06:17:08.223Z",
		"size": 22589,
		"path": "../client/assets/ConsertoVideoGame-DvUsO_ke.js"
	},
	"/assets/ConsertoTVSmartCuritiba-B4WUQUbJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b9e-729864+iVFwivJDhlpVYDAh1WR0\"",
		"mtime": "2026-08-23T06:17:08.222Z",
		"size": 7070,
		"path": "../client/assets/ConsertoTVSmartCuritiba-B4WUQUbJ.js"
	},
	"/assets/ConsertoTVTCLRoku-FTlWTECo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8be8-GMr+jtf5g5RKrJUjNEEi7udhs9k\"",
		"mtime": "2026-08-23T06:17:08.223Z",
		"size": 35816,
		"path": "../client/assets/ConsertoTVTCLRoku-FTlWTECo.js"
	},
	"/assets/ConsertoTelaTV-mF3Uo7lK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"370a-xK3AsKZ6d8IphzWjKfJV2kMRSMM\"",
		"mtime": "2026-08-23T06:17:08.223Z",
		"size": 14090,
		"path": "../client/assets/ConsertoTelaTV-mF3Uo7lK.js"
	},
	"/assets/ConstrucaoCategoria-xiObDSoc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"25d-HoITr1cGC09BguUMwABg8a3y2B0\"",
		"mtime": "2026-08-23T06:17:08.223Z",
		"size": 605,
		"path": "../client/assets/ConstrucaoCategoria-xiObDSoc.js"
	},
	"/assets/ConstructionPageTemplate-GMtKl_Wh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d88-b2p6OwgE2LSKiPyCwf0cbusRnmM\"",
		"mtime": "2026-08-23T06:17:08.223Z",
		"size": 19848,
		"path": "../client/assets/ConstructionPageTemplate-GMtKl_Wh.js"
	},
	"/assets/Contato-GfgG7IXi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24cc-wKn1CPEdDui5fuTb8sQo46iOXac\"",
		"mtime": "2026-08-23T06:17:08.223Z",
		"size": 9420,
		"path": "../client/assets/Contato-GfgG7IXi.js"
	},
	"/assets/ContextualServiceLinks-evL6AfaJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41b-4Zpe4ivj7dPPFFFLpDb/p8zHTvo\"",
		"mtime": "2026-08-23T06:17:08.223Z",
		"size": 1051,
		"path": "../client/assets/ContextualServiceLinks-evL6AfaJ.js"
	},
	"/assets/CtaQrCode-BFmG5DtT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a0-2/U4co5P2ghoXu40DhRX82YW988\"",
		"mtime": "2026-08-23T06:17:08.223Z",
		"size": 1696,
		"path": "../client/assets/CtaQrCode-BFmG5DtT.js"
	},
	"/assets/Curitiba-CUQd6iMQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"572-lUF4FIK3g/rjC3G6VaQlDEit9TA\"",
		"mtime": "2026-08-23T06:17:08.223Z",
		"size": 1394,
		"path": "../client/assets/Curitiba-CUQd6iMQ.js"
	},
	"/assets/Drywall-DSHuKYCO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cbe-XC+vE5MOOQxlnwRcIyAHRanVHQg\"",
		"mtime": "2026-08-23T06:17:08.223Z",
		"size": 3262,
		"path": "../client/assets/Drywall-DSHuKYCO.js"
	},
	"/assets/EditorialCallout-hTVgapLE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"469-sIoTNIAf82vEldbv3etJJ05mWEE\"",
		"mtime": "2026-08-23T06:17:08.223Z",
		"size": 1129,
		"path": "../client/assets/EditorialCallout-hTVgapLE.js"
	},
	"/assets/EletronicosCategoria-BxsIIk4r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7e6-OFn0zJuZFSblgkUE/SE8gewA+fw\"",
		"mtime": "2026-08-23T06:17:08.223Z",
		"size": 2022,
		"path": "../client/assets/EletronicosCategoria-BxsIIk4r.js"
	},
	"/assets/Eletrica-DiTieIPx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d99-6/Ko62jVne1L+KVT1+abKzfqlh4\"",
		"mtime": "2026-08-23T06:17:08.223Z",
		"size": 3481,
		"path": "../client/assets/Eletrica-DiTieIPx.js"
	},
	"/assets/EnterpriseSchemas-CJrvkP40.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41d-+AVNfjwftAtT+5PYvqS30En+/nY\"",
		"mtime": "2026-08-23T06:17:08.223Z",
		"size": 1053,
		"path": "../client/assets/EnterpriseSchemas-CJrvkP40.js"
	},
	"/assets/EnterpriseHero-CKwPdsFI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"945-i0ZJN2sXaug+gxCq74vbl8snIKI\"",
		"mtime": "2026-08-23T06:17:08.223Z",
		"size": 2373,
		"path": "../client/assets/EnterpriseHero-CKwPdsFI.js"
	},
	"/assets/ExitIntentPopup-DdbKBi1d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a67-IOBR0K0LEQIk/Jrn4Mu5vmKEeME\"",
		"mtime": "2026-08-23T06:17:08.223Z",
		"size": 2663,
		"path": "../client/assets/ExitIntentPopup-DdbKBi1d.js"
	},
	"/assets/FAQPageTemplate-AotvW9LI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d3b-SFiQuop1k148jDhGilO7J6fTBHg\"",
		"mtime": "2026-08-23T06:17:08.223Z",
		"size": 3387,
		"path": "../client/assets/FAQPageTemplate-AotvW9LI.js"
	},
	"/assets/Facilities-BEQlQGE6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b1d-N4+LlF5zYyQwdoRY5fP4VgTuiYU\"",
		"mtime": "2026-08-23T06:17:08.224Z",
		"size": 15133,
		"path": "../client/assets/Facilities-BEQlQGE6.js"
	},
	"/assets/FacilitiesAltoPadrao-D4RBDSE9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fbd-x588EK4Ua9OkgGdWuZzhjCQSOfs\"",
		"mtime": "2026-08-23T06:17:08.224Z",
		"size": 8125,
		"path": "../client/assets/FacilitiesAltoPadrao-D4RBDSE9.js"
	},
	"/assets/FacilitiesCondominios-WWgiJVnt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"222a-TRZBGCVcG0IBik/Iq8z8HYyMUpw\"",
		"mtime": "2026-08-23T06:17:08.224Z",
		"size": 8746,
		"path": "../client/assets/FacilitiesCondominios-WWgiJVnt.js"
	},
	"/assets/FacilitiesImobiliarias-avspT2Us.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f7c-MKLwYfU2TYNHP0M52y7kFl/zxsA\"",
		"mtime": "2026-08-23T06:17:08.224Z",
		"size": 8060,
		"path": "../client/assets/FacilitiesImobiliarias-avspT2Us.js"
	},
	"/assets/FacilitiesNav-DfmCxeEk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36a0-bwduVwU0imcpavziIVonvAN4BC4\"",
		"mtime": "2026-08-23T06:17:08.224Z",
		"size": 13984,
		"path": "../client/assets/FacilitiesNav-DfmCxeEk.js"
	},
	"/assets/FacilitiesPageShell-BbX3LrqR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6d3-rPV6rENcIlV8U/fa8cP9aZmefIw\"",
		"mtime": "2026-08-23T06:17:08.224Z",
		"size": 1747,
		"path": "../client/assets/FacilitiesPageShell-BbX3LrqR.js"
	},
	"/assets/Fechaduras-BL2KNHsq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b66-xWdBZKgHkISOojnnoXFqgmcM3sk\"",
		"mtime": "2026-08-23T06:17:08.224Z",
		"size": 7014,
		"path": "../client/assets/Fechaduras-BL2KNHsq.js"
	},
	"/assets/FurnitureAssemblyPageTemplate-BjSNbcv9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2537-Pt4JBYIWmgO4UZkVQRH8VqEmGVY\"",
		"mtime": "2026-08-23T06:17:08.224Z",
		"size": 9527,
		"path": "../client/assets/FurnitureAssemblyPageTemplate-BjSNbcv9.js"
	},
	"/assets/Garantia15Anos-mADgqnHO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"221c-LbrIPaaN/ZzG6DnXIN8efsGYjso\"",
		"mtime": "2026-08-23T06:17:08.224Z",
		"size": 8732,
		"path": "../client/assets/Garantia15Anos-mADgqnHO.js"
	},
	"/assets/GarantiaBadge-Dx46VNjp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e4-XZq6fnga+DMsMNTnBnutD0CuwhI\"",
		"mtime": "2026-08-23T06:17:08.224Z",
		"size": 996,
		"path": "../client/assets/GarantiaBadge-Dx46VNjp.js"
	},
	"/assets/Garantia30Anos-BmawPiNe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2234-yNyIrKBzvwqLEYrxAF/keMc5YcM\"",
		"mtime": "2026-08-23T06:17:08.224Z",
		"size": 8756,
		"path": "../client/assets/Garantia30Anos-BmawPiNe.js"
	},
	"/assets/Guincho-B_AUYLrM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1451-JIMRWHEMZIEVsz/UOUOVL3AnzWw\"",
		"mtime": "2026-08-23T06:17:08.225Z",
		"size": 5201,
		"path": "../client/assets/Guincho-B_AUYLrM.js"
	},
	"/assets/Garantias-BgbtiSTT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"459a-BnWC53OJhcY6z1Q1g1PiRW6dbSQ\"",
		"mtime": "2026-08-23T06:17:08.224Z",
		"size": 17818,
		"path": "../client/assets/Garantias-BgbtiSTT.js"
	},
	"/assets/Hidraulica-CbomH7aE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c1c-PHQJsH+m72qKHu2JrSg9lmlRiyk\"",
		"mtime": "2026-08-23T06:17:08.225Z",
		"size": 7196,
		"path": "../client/assets/Hidraulica-CbomH7aE.js"
	},
	"/assets/HidraulicaLocal-DNdUQhZ5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2884-XG5d/3CeYujOIS+2R6qSNOaq/Nc\"",
		"mtime": "2026-08-23T06:17:08.225Z",
		"size": 10372,
		"path": "../client/assets/HidraulicaLocal-DNdUQhZ5.js"
	},
	"/assets/HomeFAQ-CPnMwSq1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"abc-SQPgaDJKtktkHbt2e4ylI0l16GE\"",
		"mtime": "2026-08-23T06:17:08.225Z",
		"size": 2748,
		"path": "../client/assets/HomeFAQ-CPnMwSq1.js"
	},
	"/assets/Informatica-CINRmLb2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10cb-uru7OA2EJukqoKQA+N8aactcnAw\"",
		"mtime": "2026-08-23T06:17:08.225Z",
		"size": 4299,
		"path": "../client/assets/Informatica-CINRmLb2.js"
	},
	"/assets/InformaticaClusterLinks-D_0zBhgN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1154-e0+EcpCedZyS6dY0+MbbcNbhFWE\"",
		"mtime": "2026-08-23T06:17:08.225Z",
		"size": 4436,
		"path": "../client/assets/InformaticaClusterLinks-D_0zBhgN.js"
	},
	"/assets/Index-_al5R73o.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9c9e-LHfOkr+UGxsgENj4I2nMAL0d1hs\"",
		"mtime": "2026-08-23T06:17:08.225Z",
		"size": 40094,
		"path": "../client/assets/Index-_al5R73o.js"
	},
	"/assets/Interfones-DbpvRQV0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1eaf-CqaLYwg88rzVvVaXKtDrk7ZKXrU\"",
		"mtime": "2026-08-23T06:17:08.225Z",
		"size": 7855,
		"path": "../client/assets/Interfones-DbpvRQV0.js"
	},
	"/assets/InterfonesLocal-qjVqz1Zk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2723-SwBChXdsu6l8SakDRgIs48UHoRA\"",
		"mtime": "2026-08-23T06:17:08.226Z",
		"size": 10019,
		"path": "../client/assets/InterfonesLocal-qjVqz1Zk.js"
	},
	"/assets/InternalLinkHub-MylO7e3h.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3dd-W1WXUMTvPCau3dsMdAjnu6lsP94\"",
		"mtime": "2026-08-23T06:17:08.226Z",
		"size": 989,
		"path": "../client/assets/InternalLinkHub-MylO7e3h.js"
	},
	"/assets/InterfoniaPage-NTwjVQES.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19d-xliZ7r57y8z15TN/QY2NT6HVGjE\"",
		"mtime": "2026-08-23T06:17:08.226Z",
		"size": 413,
		"path": "../client/assets/InterfoniaPage-NTwjVQES.js"
	},
	"/assets/LazyWhatsAppQuizDialog-5WvU2TJh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"975-Jv9hQ4xxNnxU2WkbmSm9syB1/2k\"",
		"mtime": "2026-08-23T06:17:08.226Z",
		"size": 2421,
		"path": "../client/assets/LazyWhatsAppQuizDialog-5WvU2TJh.js"
	},
	"/assets/LineChart-ByhxHq6G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b07-l/J3lT/VI9VMW7X7nJijtqgv6Uo\"",
		"mtime": "2026-08-23T06:17:08.226Z",
		"size": 11015,
		"path": "../client/assets/LineChart-ByhxHq6G.js"
	},
	"/assets/LeadMagnetPMOC-DjsOkcQD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c5f-P3iNMQdBagW1oads07ZMYDmNooI\"",
		"mtime": "2026-08-23T06:17:08.226Z",
		"size": 15455,
		"path": "../client/assets/LeadMagnetPMOC-DjsOkcQD.js"
	},
	"/assets/LocalBusinessSchema-D2sR8_8j.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9cd-5Kr2I8HnnJYgxEKHw14KEj1qalY\"",
		"mtime": "2026-08-23T06:17:08.226Z",
		"size": 2509,
		"path": "../client/assets/LocalBusinessSchema-D2sR8_8j.js"
	},
	"/assets/LocalServiceGallery-BmVoJkIY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c9b-jpdBJCZR1LqDAeIVFmJ32Fv0Qh4\"",
		"mtime": "2026-08-23T06:17:08.226Z",
		"size": 3227,
		"path": "../client/assets/LocalServiceGallery-BmVoJkIY.js"
	},
	"/assets/LocationCard-VVDjXC8S.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"503-uIm43b75ZqzASFyyAZl2L/36ZBE\"",
		"mtime": "2026-08-23T06:17:08.226Z",
		"size": 1283,
		"path": "../client/assets/LocationCard-VVDjXC8S.js"
	},
	"/assets/LocationPageTemplate-LLsyYBRw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8db3-P8WCX41TaX/8zhKRxYrcixTnYpA\"",
		"mtime": "2026-08-23T06:17:08.226Z",
		"size": 36275,
		"path": "../client/assets/LocationPageTemplate-LLsyYBRw.js"
	},
	"/assets/LocationsSection-BYECbWYd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c00-vRSAXZknegZlXyFHKhzJPwjHaU8\"",
		"mtime": "2026-08-23T06:17:08.227Z",
		"size": 15360,
		"path": "../client/assets/LocationsSection-BYECbWYd.js"
	},
	"/assets/MaridoDeAluguel-MoXw7Lrf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"83f-lVuXOpl0qL6NHjI3aNEKGEvaXrM\"",
		"mtime": "2026-08-23T06:17:08.227Z",
		"size": 2111,
		"path": "../client/assets/MaridoDeAluguel-MoXw7Lrf.js"
	},
	"/assets/NeighborhoodWhatsAppCTA-Bvqa4GHD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5ba-H2P+bTaGzPPdFKuPBoCA0F61dfU\"",
		"mtime": "2026-08-23T06:17:08.227Z",
		"size": 1466,
		"path": "../client/assets/NeighborhoodWhatsAppCTA-Bvqa4GHD.js"
	},
	"/assets/NetworkPeripheralsSection-CwJ1n_YQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e40-pQqj/x0ee06TqG48JpVLsHba7Xw\"",
		"mtime": "2026-08-23T06:17:08.227Z",
		"size": 3648,
		"path": "../client/assets/NetworkPeripheralsSection-CwJ1n_YQ.js"
	},
	"/assets/PageBreadcrumbs-DD37q69r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39f-nuK0kXQXJMMtLfke+8r2UbBVfbs\"",
		"mtime": "2026-08-23T06:17:08.227Z",
		"size": 927,
		"path": "../client/assets/PageBreadcrumbs-DD37q69r.js"
	},
	"/assets/MediaRequiredNotice-Cag1hgfz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"64c-G9COAzr4gz08qUXO3xRh/D+AEm4\"",
		"mtime": "2026-08-23T06:17:08.227Z",
		"size": 1612,
		"path": "../client/assets/MediaRequiredNotice-Cag1hgfz.js"
	},
	"/assets/ManutencaoPredialCuritiba-HvIwQJUT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d2e-lKl3UxauTScry8aIMNw1BD1m7ho\"",
		"mtime": "2026-08-23T06:17:08.227Z",
		"size": 7470,
		"path": "../client/assets/ManutencaoPredialCuritiba-HvIwQJUT.js"
	},
	"/assets/OQueEFacilities-D_lfj2X8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"200c-l56pFF6VGe5L3lfSo7VEoTWGANM\"",
		"mtime": "2026-08-23T06:17:08.227Z",
		"size": 8204,
		"path": "../client/assets/OQueEFacilities-D_lfj2X8.js"
	},
	"/assets/PrecisoTecnicoBanner-OtlA2tzA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa6-Zjzj6sHyTDBbtziynY1j+qpKbLU\"",
		"mtime": "2026-08-23T06:17:08.227Z",
		"size": 4006,
		"path": "../client/assets/PrecisoTecnicoBanner-OtlA2tzA.js"
	},
	"/assets/Precos-DrmAASXt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"381a-KhpMfYq3Q+a+f6Q3TZ1VzTA2Ego\"",
		"mtime": "2026-08-23T06:17:08.227Z",
		"size": 14362,
		"path": "../client/assets/Precos-DrmAASXt.js"
	},
	"/assets/MidPriceCTA-C_nMuawA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8f0-BRz6ZsVULok5R6Eoe96tR1Vq0q0\"",
		"mtime": "2026-08-23T06:17:08.227Z",
		"size": 2288,
		"path": "../client/assets/MidPriceCTA-C_nMuawA.js"
	},
	"/assets/PriceDisclaimer-DI53Fv-R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c5-IUdKyQMHN3lUQ03RG4S2BhV+cD4\"",
		"mtime": "2026-08-23T06:17:08.227Z",
		"size": 453,
		"path": "../client/assets/PriceDisclaimer-DI53Fv-R.js"
	},
	"/assets/PriceSection-B1Yo4ydL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b81-ya2Bd1rU7VrtAy63f5nu65/iKws\"",
		"mtime": "2026-08-23T06:17:08.227Z",
		"size": 2945,
		"path": "../client/assets/PriceSection-B1Yo4ydL.js"
	},
	"/assets/PriceWhatsAppCTA-gkOWHcck.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"828-A3gLYkF+jag5BPfiQpAjz1MZPrI\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 2088,
		"path": "../client/assets/PriceWhatsAppCTA-gkOWHcck.js"
	},
	"/assets/ProblemSignals-CvY9sLEa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"191d-UM0H5hm1+pqz+CfAhOJ+giAf8fo\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 6429,
		"path": "../client/assets/ProblemSignals-CvY9sLEa.js"
	},
	"/assets/QuizPhotoThumb-BozOZeHG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4bb-tREmqXhTTp/JeE1XwVYbqb/F/dI\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 1211,
		"path": "../client/assets/QuizPhotoThumb-BozOZeHG.js"
	},
	"/assets/PageTableOfContents-fIGS4-qn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"738-bzxFCBcl6s82xlQlT4r2qUQLgiM\"",
		"mtime": "2026-08-23T06:17:08.227Z",
		"size": 1848,
		"path": "../client/assets/PageTableOfContents-fIGS4-qn.js"
	},
	"/assets/Pinhais-W8zTSe-2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39e-Lh3u6oDqPBJWcgRd3mf+dLeHj1k\"",
		"mtime": "2026-08-23T06:17:08.227Z",
		"size": 926,
		"path": "../client/assets/Pinhais-W8zTSe-2.js"
	},
	"/assets/NeighborhoodPageTemplate-CCTsvWy7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"27ba-X6N2lJ2vT51Po7YGxX+rQHkhh+Q\"",
		"mtime": "2026-08-23T06:17:08.227Z",
		"size": 10170,
		"path": "../client/assets/NeighborhoodPageTemplate-CCTsvWy7.js"
	},
	"/assets/PremiumRepairPageTemplate-BwB7JULX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2482-Mez0cYQ42K8hVgUiKJUcm00zVjo\"",
		"mtime": "2026-08-23T06:17:08.227Z",
		"size": 9346,
		"path": "../client/assets/PremiumRepairPageTemplate-BwB7JULX.js"
	},
	"/assets/Pintura-Cub18jTU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d04-xdpMepiIGMDghhakz4+cKCPCmVo\"",
		"mtime": "2026-08-23T06:17:08.227Z",
		"size": 3332,
		"path": "../client/assets/Pintura-Cub18jTU.js"
	},
	"/assets/ReparoMacBookCuritiba-D-P-fzip.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc-3ISGTeufWnn6Ia5WyRqH/P+kxTQ\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 204,
		"path": "../client/assets/ReparoMacBookCuritiba-D-P-fzip.js"
	},
	"/assets/SaoJoseDosPinhais-CovkeGXh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"402-aK6/WrgKODCpi51pxEz3hnnUsg8\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 1026,
		"path": "../client/assets/SaoJoseDosPinhais-CovkeGXh.js"
	},
	"/assets/ServiceAreaMapCuritiba-w5V0yia8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"178a-FF1KDmq/NgExf4PIBT9oW3f0Hws\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 6026,
		"path": "../client/assets/ServiceAreaMapCuritiba-w5V0yia8.js"
	},
	"/assets/ServiceLocationPageTemplate-Co7HtfBs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6b14-bhntvkIYtllQsHX7fIOa/5+hsFs\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 27412,
		"path": "../client/assets/ServiceLocationPageTemplate-Co7HtfBs.js"
	},
	"/assets/ServiceOrderForm-DnqQFOge.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c6e-lfXOeZkiO6vFJaEArUw4oHoMMYI\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 19566,
		"path": "../client/assets/ServiceOrderForm-DnqQFOge.js"
	},
	"/assets/ServicesSection-DposCxeR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17ef-WmAdAitGfRuKhZccBeC57IL6mcA\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 6127,
		"path": "../client/assets/ServicesSection-DposCxeR.js"
	},
	"/assets/SiloLocalTemplate-BY-fATtD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e42-oIOGW9vdad4YXnZRFXyhqyO5oG0\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 7746,
		"path": "../client/assets/SiloLocalTemplate-BY-fATtD.js"
	},
	"/assets/SocialProofNotifications-DDgL6fQA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10e0-KFBlsTk5lJKq82nnEJI6za6W46U\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 4320,
		"path": "../client/assets/SocialProofNotifications-DDgL6fQA.js"
	},
	"/assets/SupportModelComparison-CQ5SR_cR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"33b-eMBZYF4pGnO+n6B3ke7MphODOqs\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 827,
		"path": "../client/assets/SupportModelComparison-CQ5SR_cR.js"
	},
	"/assets/TabelaPrecos-DvLCgajR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21ea-famYgfsfKYjzFvxNmuLDXnPXORU\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 8682,
		"path": "../client/assets/TabelaPrecos-DvLCgajR.js"
	},
	"/assets/TecnicosBairro-DQXdwvi0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"287c-cqRxLY/P7VhxYHWikUXt48FOJzQ\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 10364,
		"path": "../client/assets/TecnicosBairro-DQXdwvi0.js"
	},
	"/assets/Testimonials-B5e5Js0d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2755-s8VFldcrE9cmB2ynVUahXFQyP88\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 10069,
		"path": "../client/assets/Testimonials-B5e5Js0d.js"
	},
	"/assets/TopServicesByCitySection-BF21u9Eq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"abd-fPZhHRIFsmiNuf/ex0h12D5pvno\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 2749,
		"path": "../client/assets/TopServicesByCitySection-BF21u9Eq.js"
	},
	"/assets/ThirdPartyLimits-Dq66zJb6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a6-T31d/5vZQQNC09EPRd0ZCQy7mZY\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 1446,
		"path": "../client/assets/ThirdPartyLimits-Dq66zJb6.js"
	},
	"/assets/TrocaHDSSDConsole-C-93V2tv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"52d1-cYsU4A5EvX4nLN2XNDzr0gNxfGQ\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 21201,
		"path": "../client/assets/TrocaHDSSDConsole-C-93V2tv.js"
	},
	"/assets/TrocaTelaTVCuritiba-6snnKi8a.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1baa-lCmwUiA1JyvUbRHtxH5s03aF6HQ\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 7082,
		"path": "../client/assets/TrocaTelaTVCuritiba-6snnKi8a.js"
	},
	"/assets/TrustStrip-DmWy7iR7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"399-63hW4q5SIdg+9ufE/1DOXVGNwOs\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 921,
		"path": "../client/assets/TrustStrip-DmWy7iR7.js"
	},
	"/assets/TrocaTelaTVCidade-CRa3bVlc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"614-BxOR0RXXxribRsYMfKaD/BPHHjQ\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 1556,
		"path": "../client/assets/TrocaTelaTVCidade-CRa3bVlc.js"
	},
	"/assets/WhatsAppFloat-CAu4S8nc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"698-rOgsyr+p2DgdiuljT1D705mClYA\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 1688,
		"path": "../client/assets/WhatsAppFloat-CAu4S8nc.js"
	},
	"/assets/VideoGameQuizDialog-Bz-THXn0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"109c-P442Qkpt9QZK7OL+zwdjKz1ARp8\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 4252,
		"path": "../client/assets/VideoGameQuizDialog-Bz-THXn0.js"
	},
	"/assets/WhyChooseUs-vbMSaUXi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c85-OcccY7r4sz0S3otteucdLRWdAdY\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 3205,
		"path": "../client/assets/WhyChooseUs-vbMSaUXi.js"
	},
	"/assets/WhatsAppQuizDialog-DEgSo7pf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f2ab-NbseVe8Mi/AayguZmRYRO8B+gNQ\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 62123,
		"path": "../client/assets/WhatsAppQuizDialog-DEgSo7pf.js"
	},
	"/assets/Servicos-p1fY7Cer.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fca-WQPekf9S+Eo7fgVNu6CRAutbL3s\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 8138,
		"path": "../client/assets/Servicos-p1fY7Cer.js"
	},
	"/assets/SitemapStatusPanel-B79GPXlD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"191d-P+vykBeyTtkkns16p4jxCOYE32U\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 6429,
		"path": "../client/assets/SitemapStatusPanel-B79GPXlD.js"
	},
	"/assets/ServicePageTemplate-BHcUVHYa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ad5-TvcbijXDSBBrEMLyPX3keAIIZzs\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 19157,
		"path": "../client/assets/ServicePageTemplate-BHcUVHYa.js"
	},
	"/assets/ZeladoriaPredialCuritiba-DosTEVBH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19a6-pjY1OiUrUGM1gvUzWr9OUXXNGdg\"",
		"mtime": "2026-08-23T06:17:08.228Z",
		"size": 6566,
		"path": "../client/assets/ZeladoriaPredialCuritiba-DosTEVBH.js"
	},
	"/assets/_bairro-CWLITCSe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"689-C72Lc04rNLxUVueeRyeA1uLLvjk\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 1673,
		"path": "../client/assets/_bairro-CWLITCSe.js"
	},
	"/assets/_._lovable.oauth.consent-CZZ1ms-F.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a18-oqWo/8CY8Xa2tVvmqRU02aJiz1E\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 2584,
		"path": "../client/assets/_._lovable.oauth.consent-CZZ1ms-F.js"
	},
	"/assets/_bairro-OM6UDy0i.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6d7-vbL1IOPNF5OYELle1uxmqnunYqw\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 1751,
		"path": "../client/assets/_bairro-OM6UDy0i.js"
	},
	"/assets/_bairroCidadeSlug-Co-22ggV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-gmpXSG7UpJjdthNf+wv6VZoJq6E\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 75,
		"path": "../client/assets/_bairroCidadeSlug-Co-22ggV.js"
	},
	"/assets/_bairroSlug-BIHkIKz7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-piUn057o9/yQXY/ZOB6MDn1Yqcc\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 76,
		"path": "../client/assets/_bairroSlug-BIHkIKz7.js"
	},
	"/assets/_categorySlug-D2F3PcBF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41-rb8Ws50CEnhysUYKoMBNV+0KL5A\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 65,
		"path": "../client/assets/_categorySlug-D2F3PcBF.js"
	},
	"/assets/_bairroSlug-BngwsrlA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"457d-Cf8uAgOus+uZUmMJWixgKuC5eR0\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 17789,
		"path": "../client/assets/_bairroSlug-BngwsrlA.js"
	},
	"/assets/_bairroSlug-qgiXlTMy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-2bzJX42NvuHHr00psh5zmL+zuow\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 76,
		"path": "../client/assets/_bairroSlug-qgiXlTMy.js"
	},
	"/assets/_bairroSlug-88vfdg_-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10f6-85AsjzfuvHv0GoTUPxOH9eUz7wU\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 4342,
		"path": "../client/assets/_bairroSlug-88vfdg_-.js"
	},
	"/assets/_cidadeSlug-D2F3PcBF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41-rb8Ws50CEnhysUYKoMBNV+0KL5A\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 65,
		"path": "../client/assets/_cidadeSlug-D2F3PcBF.js"
	},
	"/assets/_slug-CZA1dmRP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-/5DerqxpoJtP6+D8V5mn3l9x6Zw\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 80,
		"path": "../client/assets/_slug-CZA1dmRP.js"
	},
	"/assets/_citySlug-BIHkIKz7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-piUn057o9/yQXY/ZOB6MDn1Yqcc\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 76,
		"path": "../client/assets/_citySlug-BIHkIKz7.js"
	},
	"/assets/_citySlug-qgiXlTMy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-2bzJX42NvuHHr00psh5zmL+zuow\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 76,
		"path": "../client/assets/_citySlug-qgiXlTMy.js"
	},
	"/assets/_slug-B6ZoBrGv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2279-1WPQW/j4KDq+VuYIrWzt3efUNd0\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 8825,
		"path": "../client/assets/_slug-B6ZoBrGv.js"
	},
	"/assets/_slug-DyzwLOyN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45-vBBv10ay3GlILT/eTTnA3snUlTM\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 69,
		"path": "../client/assets/_slug-DyzwLOyN.js"
	},
	"/assets/_slug-pL9k32pM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e-LpWl9z4OU03yJhN5VSrSnEUHcfg\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 78,
		"path": "../client/assets/_slug-pL9k32pM.js"
	},
	"/assets/abrir-chamado-CmGKeeHd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"46-TBS+z57+gJvBKsepqQUZBSFBD0w\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 70,
		"path": "../client/assets/abrir-chamado-CmGKeeHd.js"
	},
	"/assets/_slug-pq1LdxtK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ad8-B2WA89yIKVcBgMRnp8xwCWgiuRs\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 6872,
		"path": "../client/assets/_slug-pq1LdxtK.js"
	},
	"/assets/accordion-Bd0huDll.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c62-MqbwXjmOffwExLxT2YAzLXpjMdk\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 7266,
		"path": "../client/assets/accordion-Bd0huDll.js"
	},
	"/assets/_slug-AvR6Uqvk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1047-cNg8OktQaa7/EkTariF465UCa/8\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 4167,
		"path": "../client/assets/_slug-AvR6Uqvk.js"
	},
	"/assets/_slug-D4OvGzhu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f9e-2gMFQFiL5e/5SAY6TpAnQRUDB5M\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 8094,
		"path": "../client/assets/_slug-D4OvGzhu.js"
	},
	"/assets/_slug-BE-U-YT5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"51-fg1eNvhxyPeYMluZD4rbtdkgA10\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 81,
		"path": "../client/assets/_slug-BE-U-YT5.js"
	},
	"/assets/addressHistory-c9juJ2aR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"684-c96b+bvf9QoZO875djUhe4qFKes\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 1668,
		"path": "../client/assets/addressHistory-c9juJ2aR.js"
	},
	"/assets/acompanhar-os-B8wukRAv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"27c5-uYjeSUOJvWJNO1zunexYEv1kTQQ\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 10181,
		"path": "../client/assets/acompanhar-os-B8wukRAv.js"
	},
	"/assets/admin-DmLg3_Nb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d766-+vLiZhhOO8BmWvtNp8j0so8IIBs\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 55142,
		"path": "../client/assets/admin-DmLg3_Nb.js"
	},
	"/assets/afonso-pena-sao-jose-BF8Vj-vX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2e5-D9OkGtmCwG1VWVFTpEgPuCfRksc\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 741,
		"path": "../client/assets/afonso-pena-sao-jose-BF8Vj-vX.js"
	},
	"/assets/agendar-diagnostico-DWd8BjkW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14e21-aKrRoep8z/q9TU2O2VQDQlUzYt0\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 85537,
		"path": "../client/assets/agendar-diagnostico-DWd8BjkW.js"
	},
	"/assets/agua-verde-curitiba-CcW0QZBM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb-XKiZ4/lIqtWyOzUtMPceml4oNXQ\"",
		"mtime": "2026-08-23T06:17:08.229Z",
		"size": 699,
		"path": "../client/assets/agua-verde-curitiba-CcW0QZBM.js"
	},
	"/assets/air-vent-CGEogicb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"155-h2UQu3m52KWW4xXJk0f91eOLtrw\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 341,
		"path": "../client/assets/air-vent-CGEogicb.js"
	},
	"/assets/ajuda-urgente-DeqlPAb6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2345-F5yxxh50qnSX2pCWrVnevmcuHyg\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 9029,
		"path": "../client/assets/ajuda-urgente-DeqlPAb6.js"
	},
	"/assets/alarmes-CEgplPDb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d-ywBM8NyCCqzdzp8c/YdlDPMQk24\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 77,
		"path": "../client/assets/alarmes-CEgplPDb.js"
	},
	"/assets/alarmes-__citySlug_-CEgplPDb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d-ywBM8NyCCqzdzp8c/YdlDPMQk24\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 77,
		"path": "../client/assets/alarmes-__citySlug_-CEgplPDb.js"
	},
	"/assets/alarmes-pilar-DvgoUltq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c51-ZgyYRzHv6kwyPJ2yGGqezgyioT8\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 3153,
		"path": "../client/assets/alarmes-pilar-DvgoUltq.js"
	},
	"/assets/alto-padrao-DzPBkBdg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"51-Fi+1iqTq4jhTrRZtqSWEyXTqdLE\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 81,
		"path": "../client/assets/alto-padrao-DzPBkBdg.js"
	},
	"/assets/areaLinks-DdKmx2s_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44f-LklsHBlqcnUtKpEWEVISQW5uSyI\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 1103,
		"path": "../client/assets/areaLinks-DdKmx2s_.js"
	},
	"/assets/araucaria-dlh5CFY2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"46-w5x30eePAykx4Jwa95foodjsRI8\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 70,
		"path": "../client/assets/araucaria-dlh5CFY2.js"
	},
	"/assets/ar-condicionado-CL5YULZQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-Uc9rC+d6wzy4K+eR6D8CyG6Uf4I\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 75,
		"path": "../client/assets/ar-condicionado-CL5YULZQ.js"
	},
	"/assets/areas-atendidas-TIxj9Wu6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"31a5-CHSX6CqLCIXrfhTI1vU7Ce1CN34\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 12709,
		"path": "../client/assets/areas-atendidas-TIxj9Wu6.js"
	},
	"/assets/arrow-left-jlVBZl-3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-tg6gMVb7om0Htt6KS6lNYdQewYc\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 165,
		"path": "../client/assets/arrow-left-jlVBZl-3.js"
	},
	"/assets/arrow-right-BAISyOlv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-1PPaEPmHOQuCbGCnkPSnavec8ik\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 165,
		"path": "../client/assets/arrow-right-BAISyOlv.js"
	},
	"/assets/armchair-C6RwRcDk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16c-GEX4bCfx21f5ox5BgFAI3/nHjFk\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 364,
		"path": "../client/assets/armchair-C6RwRcDk.js"
	},
	"/assets/article-assets-D5dtNkWq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e81-Z93nN5V+dSIRkzzb1rh9gBOgt1g\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 7809,
		"path": "../client/assets/article-assets-D5dtNkWq.js"
	},
	"/assets/assistencia-premium-Cp2mQcI_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40-V2NR+taKkiyX9yvN00tQWKp4Upk\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 64,
		"path": "../client/assets/assistencia-premium-Cp2mQcI_.js"
	},
	"/assets/assistencia-premium-DIJhOkvG.jpg": {
		"type": "image/jpeg",
		"etag": "\"14feb-rzCyByjg249aLehMiYPIe37ITHg\"",
		"mtime": "2026-08-23T06:17:08.252Z",
		"size": 85995,
		"path": "../client/assets/assistencia-premium-DIJhOkvG.jpg"
	},
	"/assets/assistencia-premium-HcHfn24t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f-53sJUI+F0vGz8TRt2Ujbp1R1EoY\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 79,
		"path": "../client/assets/assistencia-premium-HcHfn24t.js"
	},
	"/assets/assistencia-tecnica-BBJCIo67.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40-QsseifU563ia/uDupwZdZhqU2l0\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 64,
		"path": "../client/assets/assistencia-tecnica-BBJCIo67.js"
	},
	"/assets/analytics-conversao-Bfv9UzcW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2032-AszkkG9QXPBYCep7dtL8V1xDpig\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 8242,
		"path": "../client/assets/analytics-conversao-Bfv9UzcW.js"
	},
	"/assets/antiSpam-DeffJGyo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2dc-MiN57I48CStjnPpk7gVBdRNibmw\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 732,
		"path": "../client/assets/antiSpam-DeffJGyo.js"
	},
	"/assets/assistencia-tecnica-BTzZnOvG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f-xmo5nOQJzeLmyftQ8fjRbrUcu0o\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 79,
		"path": "../client/assets/assistencia-tecnica-BTzZnOvG.js"
	},
	"/assets/assistencia-tecnica-E1pPC9ET.jpg": {
		"type": "image/jpeg",
		"etag": "\"9590-DppLKnZcooRUqargaPEB5Ked0mo\"",
		"mtime": "2026-08-23T06:17:08.253Z",
		"size": 38288,
		"path": "../client/assets/assistencia-tecnica-E1pPC9ET.jpg"
	},
	"/assets/assistencia-tecnica-campo-largo-CwaTk4S-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40d-dVaFZHuIC+RfMl/6f0Baehdx44Q\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 1037,
		"path": "../client/assets/assistencia-tecnica-campo-largo-CwaTk4S-.js"
	},
	"/assets/assistencia-tecnica-araucaria-CLOhtzJY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"400-5I7I5AfOuDo0/7unj0S3rti6kEI\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 1024,
		"path": "../client/assets/assistencia-tecnica-araucaria-CLOhtzJY.js"
	},
	"/assets/assistencia-tecnica-colombo-7ap2UWSe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ee-6upx3mSlLeZHg107WkC7D6FdbXE\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 1006,
		"path": "../client/assets/assistencia-tecnica-colombo-7ap2UWSe.js"
	},
	"/assets/assistencia-tecnica-curitiba-DTKNPz89.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c28-OLOG1H3twK6aKaY2eYmDFVM9p/0\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 3112,
		"path": "../client/assets/assistencia-tecnica-curitiba-DTKNPz89.js"
	},
	"/assets/assistencia-tecnica-empresas-curitiba-DyiToBkP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6837-zwhNEo70DHUA/5iZBX5sfpkXk5I\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 26679,
		"path": "../client/assets/assistencia-tecnica-empresas-curitiba-DyiToBkP.js"
	},
	"/assets/assistencia-tecnica-sao-jose-dos-pinhais-Cr7gl4F2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"454-PPXQjjkUAkhFzuuLAfgPkmXYb9U\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 1108,
		"path": "../client/assets/assistencia-tecnica-sao-jose-dos-pinhais-Cr7gl4F2.js"
	},
	"/assets/assistencia-tecnica-pinhais-CLGsNNFY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ee-BsCuOR3RMiZX8LS8MaVBBuK4kx4\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 1006,
		"path": "../client/assets/assistencia-tecnica-pinhais-CLGsNNFY.js"
	},
	"/assets/atendimento-remoto-Bbc6LKif.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4bde-t+hUejNtTuhvtYUsxBBTg5iKRi8\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 19422,
		"path": "../client/assets/atendimento-remoto-Bbc6LKif.js"
	},
	"/assets/avaliar-BvVnyyUB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20ed-lf7xCODslaTOnPvxsMRKYYXILRk\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 8429,
		"path": "../client/assets/avaliar-BvVnyyUB.js"
	},
	"/assets/audioRepair-B1H6QSB7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a24-YYP1MtqUgQs12SqOL/EnDbkbK6w\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 23076,
		"path": "../client/assets/audioRepair-B1H6QSB7.js"
	},
	"/assets/auth-Nr6Iitao.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f62-deel/V1UoIuOmpt8T9nsNN71lLI\"",
		"mtime": "2026-08-23T06:17:08.230Z",
		"size": 3938,
		"path": "../client/assets/auth-Nr6Iitao.js"
	},
	"/assets/badge-D29jTmHP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"341-HHPBAil8iJobAif2VTph7oFIoYw\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 833,
		"path": "../client/assets/badge-D29jTmHP.js"
	},
	"/assets/backup-dados-C54tYtgQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4500-CCSQh7VoGrCfTbdGjZLHGo2j/PI\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 17664,
		"path": "../client/assets/backup-dados-C54tYtgQ.js"
	},
	"/assets/badge-check-BC46FsNw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13c-qAFFl33swPE600ZZzPwlhAI/FHg\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 316,
		"path": "../client/assets/badge-check-BC46FsNw.js"
	},
	"/assets/badge-dollar-sign-CopXm8d1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"182-ib7hATbbBhmNs/fPDsvWJCQDC08\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 386,
		"path": "../client/assets/badge-dollar-sign-CopXm8d1.js"
	},
	"/assets/boqueirao-curitiba-BINOvVRQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c5-06Hi718LFQ5+t+YRwLxOA71FbRo\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 709,
		"path": "../client/assets/boqueirao-curitiba-BINOvVRQ.js"
	},
	"/assets/blog-D2F3PcBF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41-rb8Ws50CEnhysUYKoMBNV+0KL5A\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 65,
		"path": "../client/assets/blog-D2F3PcBF.js"
	},
	"/assets/boa-vista-curitiba-BiWbV3XH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b4-3GCxlVV6kgbSylX2lMy3j3h3fGw\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 692,
		"path": "../client/assets/boa-vista-curitiba-BiWbV3XH.js"
	},
	"/assets/bell-ring-D8io1O8G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18d-8wGQpXpr4z0avov6jv0zMKwuml0\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 397,
		"path": "../client/assets/bell-ring-D8io1O8G.js"
	},
	"/assets/browser-Bg25_sDh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5bb5-e3s3wmPUZJZZ3aI9OoV3R4Ssaho\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 23477,
		"path": "../client/assets/browser-Bg25_sDh.js"
	},
	"/assets/buscar-L6mUtAHu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2898-9UaPTr2DiyaJdAvqAdQYTURFmow\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 10392,
		"path": "../client/assets/buscar-L6mUtAHu.js"
	},
	"/assets/bairroMatch-CVCpzibF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"317-whhRxilviwSYgTP459r1qh0oNyQ\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 791,
		"path": "../client/assets/bairroMatch-CVCpzibF.js"
	},
	"/assets/bairros-atendidos-BbFcbz6U.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d-a1ps+jZ05UvIhGfWus9JAdJLgqU\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 77,
		"path": "../client/assets/bairros-atendidos-BbFcbz6U.js"
	},
	"/assets/batel-curitiba-6szcejwD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b2-7LZMe9bVPLV9a1D95+zI1GWHkzo\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 690,
		"path": "../client/assets/batel-curitiba-6szcejwD.js"
	},
	"/assets/button-DCSCMwIr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6af-MCYuX2xibSRMQlyAs5T22qBNOtg\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 1711,
		"path": "../client/assets/button-DCSCMwIr.js"
	},
	"/assets/cadastro-prestador-Bbyv7Wo8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3823-i3I7zA9Zkt7eZdbaXYiIDRZJzHU\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 14371,
		"path": "../client/assets/cadastro-prestador-Bbyv7Wo8.js"
	},
	"/assets/cajuru-curitiba-C5O1cbWW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b6-k8txK+QnmKPZLMkMYgHHjZ0l+NI\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 694,
		"path": "../client/assets/cajuru-curitiba-C5O1cbWW.js"
	},
	"/assets/calculator-BSZRQCXF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"212-YNdMF4c/w0w/P+1iCpoNBsYzPmQ\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 530,
		"path": "../client/assets/calculator-BSZRQCXF.js"
	},
	"/assets/calendar-ClFnioNn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"101-TGXL5OlX72N73R5JdZBK3SKS7RA\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 257,
		"path": "../client/assets/calendar-ClFnioNn.js"
	},
	"/assets/calendar-clock-BiczearJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17a-2QJA74I5rUVLtzwXv+Eon9Kz824\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 378,
		"path": "../client/assets/calendar-clock-BiczearJ.js"
	},
	"/assets/capitaisBrasil-CzTcbAm8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53b-yiXkZgHPtjOsh9+mHhFoNUvHxgc\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 1339,
		"path": "../client/assets/capitaisBrasil-CzTcbAm8.js"
	},
	"/assets/campo-largo-BJzg4ylO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-S7BtPE3lYMT9p1ehQN5r4uPCuEE\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 71,
		"path": "../client/assets/campo-largo-BJzg4ylO.js"
	},
	"/assets/card-igGMneAL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"451-XOqg0bBPOO4kYjgSz0pGsscaGJg\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 1105,
		"path": "../client/assets/card-igGMneAL.js"
	},
	"/assets/cases-BTQ_qRH_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4a-W3UL2rIW3IJXKn/D8RICWRoVEHE\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 74,
		"path": "../client/assets/cases-BTQ_qRH_.js"
	},
	"/assets/cases-b2b-DsQuPIMk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21ff-rnYD1s0DBm39EXfahdWLBi3xZjs\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 8703,
		"path": "../client/assets/cases-b2b-DsQuPIMk.js"
	},
	"/assets/casesByService-CFXHN3fI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f1-22K+fzEH/DhqlvS8m2DbhtbMyxk\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 497,
		"path": "../client/assets/casesByService-CFXHN3fI.js"
	},
	"/assets/casesPrediais-BZMpJOYn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d49-stUGM6CGGUPMBVqeOH2x9mKHy54\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 7497,
		"path": "../client/assets/casesPrediais-BZMpJOYn.js"
	},
	"/assets/centro-campo-largo-Cnd0u3vy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c8-fv5xHtX2UDxAEDXAFK0ey5MqCCw\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 712,
		"path": "../client/assets/centro-campo-largo-Cnd0u3vy.js"
	},
	"/assets/centro-araucaria-B5ggLA1n.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c1-Vs8CEYmac0gi2V2oJpgLFH+6pBM\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 705,
		"path": "../client/assets/centro-araucaria-B5ggLA1n.js"
	},
	"/assets/centro-colombo-Cz0Cukij.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b4-5mgbm0Yp01YiboLOdalAcrOWnks\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 692,
		"path": "../client/assets/centro-colombo-Cz0Cukij.js"
	},
	"/assets/centro-curitiba-Dazz4uKP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b9-g/cXuc/9yee4LNKXGCUWVf9L4e0\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 697,
		"path": "../client/assets/centro-curitiba-Dazz4uKP.js"
	},
	"/assets/centro-pinhais-BxrnkRX_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b4-lE0wzuj4jN1yFVbv+tzxEPjEYPc\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 692,
		"path": "../client/assets/centro-pinhais-BxrnkRX_.js"
	},
	"/assets/centro-sao-jose-DWsg9WQ0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2de-Q2h3ChH0j/vk6+QOAXqgX236Mo0\"",
		"mtime": "2026-08-23T06:17:08.231Z",
		"size": 734,
		"path": "../client/assets/centro-sao-jose-DWsg9WQ0.js"
	},
	"/assets/cftv-D0hLe7EA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41-H4M5n7QJSTcWHTrQc4T9Civ+3ZI\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 65,
		"path": "../client/assets/cftv-D0hLe7EA.js"
	},
	"/assets/cftv-araucaria-HL5IQAbD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a7-Q+qlJynyz7aTdF+wS3WOS9ZJZ9g\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 935,
		"path": "../client/assets/cftv-araucaria-HL5IQAbD.js"
	},
	"/assets/cftv-campo-largo-BCbPKdTn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b4-tW8y46PekZsD6VoMg3w1LXjXsNw\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 948,
		"path": "../client/assets/cftv-campo-largo-BCbPKdTn.js"
	},
	"/assets/cftv-curitiba-CHeCBOs8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39c-bUuZrknb6YTXsdhmsSsJZ4s00ug\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 924,
		"path": "../client/assets/cftv-curitiba-CHeCBOs8.js"
	},
	"/assets/cftv-pinhais-B2JaTiq-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"395-mBmUTfyeD4t+fW2uIpY3Dl7YWdo\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 917,
		"path": "../client/assets/cftv-pinhais-B2JaTiq-.js"
	},
	"/assets/cftv-edFGnk3x.jpg": {
		"type": "image/jpeg",
		"etag": "\"79ed-7SMOeV1/PEH9ioodb98SmeYMp7E\"",
		"mtime": "2026-08-23T06:17:08.253Z",
		"size": 31213,
		"path": "../client/assets/cftv-edFGnk3x.jpg"
	},
	"/assets/chart-column-0OUErSyu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fb-4tzxHgphZGwtg7+DQnsXOWWPBOw\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 251,
		"path": "../client/assets/chart-column-0OUErSyu.js"
	},
	"/assets/cftv-colombo-CFljuU9Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"395-j0ljhN9s7bR7KgsVC2Cy2BmqEI0\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 917,
		"path": "../client/assets/cftv-colombo-CFljuU9Q.js"
	},
	"/assets/checkbox-CW5aIXap.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11ee-nEmy82FPfq2feRdLNKH5W2Yq9xU\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 4590,
		"path": "../client/assets/checkbox-CW5aIXap.js"
	},
	"/assets/cftv-sao-jose-dos-pinhais-Bsuj-sp2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d4-9la9tGdJF24815jP+DtXxsRFNkk\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 980,
		"path": "../client/assets/cftv-sao-jose-dos-pinhais-Bsuj-sp2.js"
	},
	"/assets/chamado-recebido-DT_dUjn4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1193-e5sd05JFiOR3qTg2S2QZDTIVRA0\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 4499,
		"path": "../client/assets/chamado-recebido-DT_dUjn4.js"
	},
	"/assets/checklist-pmoc-BWPUW94l.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-6esb42QK9xxcH2YAm7SHAJQE5Yo\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 75,
		"path": "../client/assets/checklist-pmoc-BWPUW94l.js"
	},
	"/assets/chevron-right-CD5abmsM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"82-Dr4CwM6CV3FKYwFuWuypM4Q+NvI\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 130,
		"path": "../client/assets/chevron-right-CD5abmsM.js"
	},
	"/assets/chevron-left-uypiTO90.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"82-SgJ+gOShxtUGRPyazoV6LSI314U\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 130,
		"path": "../client/assets/chevron-left-uypiTO90.js"
	},
	"/assets/chevron-up-BIVdwRaA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"80-60C7qm2Mgn4PXyiQC5oJ/fsx+D4\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 128,
		"path": "../client/assets/chevron-up-BIVdwRaA.js"
	},
	"/assets/cidades-atendidas-DjjNsFdT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d-+gMLXfRteoqBQjirvIMvuDyIuyU\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 77,
		"path": "../client/assets/cidades-atendidas-DjjNsFdT.js"
	},
	"/assets/cidadesAtendidas-Dhc1UUrj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1390-a52TpwKCdpzoQX0CiJZojuQpXr0\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 5008,
		"path": "../client/assets/cidadesAtendidas-Dhc1UUrj.js"
	},
	"/assets/circle-check-C6VETZJi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b2-ahdV6RhOue1kuXcDsTpyUAyka58\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 178,
		"path": "../client/assets/circle-check-C6VETZJi.js"
	},
	"/assets/circle-question-mark-BtxhcQ4C.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f8-4esnHPXEJjjhiTBqDR2V8nFxT2o\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 248,
		"path": "../client/assets/circle-question-mark-BtxhcQ4C.js"
	},
	"/assets/circle-x-CE8MQikB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cf-Sv1prRptaSCpIC0NDu0mwfRzTJI\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 207,
		"path": "../client/assets/circle-x-CE8MQikB.js"
	},
	"/assets/client-BJ90SyZJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3305e-SjLMTR4tBOgFMB3yu0uIba+JM6E\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 208990,
		"path": "../client/assets/client-BJ90SyZJ.js"
	},
	"/assets/clipboard-list-BSOdGpPo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19b-/w1NWGo3jDVykMjYUg8dooBgHkk\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 411,
		"path": "../client/assets/clipboard-list-BSOdGpPo.js"
	},
	"/assets/colombo-CJRGNKc2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-z3iL7mzWLyMldgQHp7zVjMvW74k\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 68,
		"path": "../client/assets/colombo-CJRGNKc2.js"
	},
	"/assets/como-avaliar-TYT3YZJO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a24-MeeOTHB7h/xeGdGz/V/lV6YkH3k\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 6692,
		"path": "../client/assets/como-avaliar-TYT3YZJO.js"
	},
	"/assets/como-escolher-tecnico-preco-prazo-BuFoFACh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"274c-lC9k50GLKK5C9JQDdylxMlYCJHI\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 10060,
		"path": "../client/assets/como-escolher-tecnico-preco-prazo-BuFoFACh.js"
	},
	"/assets/como-escolher-uma-workstation-B0ffWNUk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2760-GG31hkpTVYML4escidW0lqh05T4\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 10080,
		"path": "../client/assets/como-escolher-uma-workstation-B0ffWNUk.js"
	},
	"/assets/clipboard-check-CrBXdjOf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"130-X/5V34TJLaTQobpINe9WkNa4uRs\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 304,
		"path": "../client/assets/clipboard-check-CrBXdjOf.js"
	},
	"/assets/circle-alert-BNcN97N9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa-NALI7ntAEgx2cnSp7GqJAyIC8TI\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 250,
		"path": "../client/assets/circle-alert-BNcN97N9.js"
	},
	"/assets/como-funciona-BWmg3jlr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ee8-v3qVInqQSiRHbUXtCztkdN81jaM\"",
		"mtime": "2026-08-23T06:17:08.232Z",
		"size": 7912,
		"path": "../client/assets/como-funciona-BWmg3jlr.js"
	},
	"/assets/como-funciona-DuAbjegb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e05-gG21pB0Uka04l4ZAskVHJg59NaQ\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 7685,
		"path": "../client/assets/como-funciona-DuAbjegb.js"
	},
	"/assets/computador-lento-Cz6Mtyr-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c42-WJWE73g0Z0gOgWTpyVrvdAMbqEo\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 11330,
		"path": "../client/assets/computador-lento-Cz6Mtyr-.js"
	},
	"/assets/condominios-DBejv2Uu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"52-6MuSY7Ydl/7TCt7bp6Bet3cbMJI\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 82,
		"path": "../client/assets/condominios-DBejv2Uu.js"
	},
	"/assets/configuracao-wifi-colombo-CIzW3pxO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58-hOBaGQ43JNW/urv1owR2zeiGGPM\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 88,
		"path": "../client/assets/configuracao-wifi-colombo-CIzW3pxO.js"
	},
	"/assets/comunidade-BvORLpdE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-XT6/9d82b7daxidewOqVduU0PNI\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 71,
		"path": "../client/assets/comunidade-BvORLpdE.js"
	},
	"/assets/configuracao-wifi-curitiba-DqDcYYbW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a-vJeIV7/g2yQAGayHtK5NjxO/SFM\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 90,
		"path": "../client/assets/configuracao-wifi-curitiba-DqDcYYbW.js"
	},
	"/assets/configuracao-wifi-pinhais-CIzW3pxO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58-hOBaGQ43JNW/urv1owR2zeiGGPM\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 88,
		"path": "../client/assets/configuracao-wifi-pinhais-CIzW3pxO.js"
	},
	"/assets/configuracao-wifi-sao-jose-dos-pinhais-CIzW3pxO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58-hOBaGQ43JNW/urv1owR2zeiGGPM\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 88,
		"path": "../client/assets/configuracao-wifi-sao-jose-dos-pinhais-CIzW3pxO.js"
	},
	"/assets/conserto-ar-condicionado-CdxqyRzg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43e-vIZxjC0SXN1NLpqtgdfUaOgyAvo\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 1086,
		"path": "../client/assets/conserto-ar-condicionado-CdxqyRzg.js"
	},
	"/assets/conserto-ar-condicionado-colombo-DPmvAEa8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c5-ccnhvZWpmf34pTuzTCEB611N0j0\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 965,
		"path": "../client/assets/conserto-ar-condicionado-colombo-DPmvAEa8.js"
	},
	"/assets/conserto-amplificador-DwqovuY6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-umnIgg9Ordil6l+7SQZs6RbXY8A\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 237,
		"path": "../client/assets/conserto-amplificador-DwqovuY6.js"
	},
	"/assets/conserto-ar-condicionado-pinhais-BzbR3pbV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c5-R/39l0Xwm6Wxw2WexPWFJIYWlFs\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 965,
		"path": "../client/assets/conserto-ar-condicionado-pinhais-BzbR3pbV.js"
	},
	"/assets/conserto-ar-condicionado-curitiba-CX4eG8s7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3fa-m0UaiUOl4RpiVkhoE/XCYSW/anY\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 1018,
		"path": "../client/assets/conserto-ar-condicionado-curitiba-CX4eG8s7.js"
	},
	"/assets/conserto-console-C3029BDM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-Ywp/YWjJF9fvDXsCfVowUoQqSzI\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 83,
		"path": "../client/assets/conserto-console-C3029BDM.js"
	},
	"/assets/conserto-ar-condicionado-sao-jose-dos-pinhais-DHvQL_0b.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42b-Y345wmraK9NpAk37HDKJo/8wJAA\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 1067,
		"path": "../client/assets/conserto-ar-condicionado-sao-jose-dos-pinhais-DHvQL_0b.js"
	},
	"/assets/conserto-caixa-de-som-PelIUQhE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-8JmVY8WjH6idvYdawkXRW2qlhr0\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 237,
		"path": "../client/assets/conserto-caixa-de-som-PelIUQhE.js"
	},
	"/assets/conserto-display-tv-XEzNnLWc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-5wiy8u333TKrPhaO7mUG3bqoMq0\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 80,
		"path": "../client/assets/conserto-display-tv-XEzNnLWc.js"
	},
	"/assets/conserto-fogao-Vlz9AfT-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37b-R2PTwto80L/f0j7lNaNQ2prgi1w\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 891,
		"path": "../client/assets/conserto-fogao-Vlz9AfT-.js"
	},
	"/assets/conserto-ferramentas-DEyjiP2g.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"541-lZlpXJs8ZrpNLsAgk5hRa1Lfgqk\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 1345,
		"path": "../client/assets/conserto-ferramentas-DEyjiP2g.js"
	},
	"/assets/conserto-fonte-scooter-DtO4J2YX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ee-AOw7ylq7IHdtSUei7l/U1z16Xvg\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 238,
		"path": "../client/assets/conserto-fonte-scooter-DtO4J2YX.js"
	},
	"/assets/conserto-geladeira-DbgIA_Ea.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ac-QkbKa9Tx7za8cX7Krn632m4dBYw\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 940,
		"path": "../client/assets/conserto-geladeira-DbgIA_Ea.js"
	},
	"/assets/conserto-geladeira-colombo-DuesVk5M.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b4-HlQfRyqfF8dsEhCk3LI5WlU1xbE\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 948,
		"path": "../client/assets/conserto-geladeira-colombo-DuesVk5M.js"
	},
	"/assets/conserto-geladeira-curitiba-BNGZJMvW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"402-bXQToyKkvy5AjgFhy/kERNwOQdM\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 1026,
		"path": "../client/assets/conserto-geladeira-curitiba-BNGZJMvW.js"
	},
	"/assets/conserto-geladeira-pinhais-DWHeZEe7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b4-eZcltRDNSfTLVmrhfxp3YJDvNvY\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 948,
		"path": "../client/assets/conserto-geladeira-pinhais-DWHeZEe7.js"
	},
	"/assets/conserto-maquina-de-lavar-colombo-BrHxIDyo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d4-++Mrt7KJukyXYNSfU2UHkgZ3St4\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 980,
		"path": "../client/assets/conserto-maquina-de-lavar-colombo-BrHxIDyo.js"
	},
	"/assets/conserto-maquina-de-lavar-Cq-PTL3d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c2-TkaubBX16uBtz3Xo3lQCp15WuIU\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 962,
		"path": "../client/assets/conserto-maquina-de-lavar-Cq-PTL3d.js"
	},
	"/assets/conserto-geladeira-sao-jose-dos-pinhais-DZM0_pt9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41a-Tbed3z50DFYTeCE+8qUaDKG60qM\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 1050,
		"path": "../client/assets/conserto-geladeira-sao-jose-dos-pinhais-DZM0_pt9.js"
	},
	"/assets/conserto-maquina-de-lavar-curitiba-XLSSIEcT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"401-SBHA4+17doo93vqZcG85SxwhrKs\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 1025,
		"path": "../client/assets/conserto-maquina-de-lavar-curitiba-XLSSIEcT.js"
	},
	"/assets/conserto-maquina-de-lavar-pinhais-DzskXV0t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d4-g56r8a+vvQivgBds7AjSdouyrl0\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 980,
		"path": "../client/assets/conserto-maquina-de-lavar-pinhais-DzskXV0t.js"
	},
	"/assets/conserto-maquina-de-lavar-sao-jose-dos-pinhais-CDZWIG4o.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43a-tuiG9AsSnFLh8RnLHqQQMKuUWr4\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 1082,
		"path": "../client/assets/conserto-maquina-de-lavar-sao-jose-dos-pinhais-CDZWIG4o.js"
	},
	"/assets/conserto-micro-ondas-DnUUF6ti.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4a8-OP+Z68Z1wwgZi5uAFlxF5bk0Mrs\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 1192,
		"path": "../client/assets/conserto-micro-ondas-DnUUF6ti.js"
	},
	"/assets/conserto-micro-system-DfIvO1GK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-8scTzXjT2Ciu/9z6vTjzblYc9YY\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 237,
		"path": "../client/assets/conserto-micro-system-DfIvO1GK.js"
	},
	"/assets/conserto-monitor-BBetWX9D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"558c-IrVvwlMXd9Dm5924hnt16/JGR0A\"",
		"mtime": "2026-08-23T06:17:08.233Z",
		"size": 21900,
		"path": "../client/assets/conserto-monitor-BBetWX9D.js"
	},
	"/assets/conserto-radio-Cz-W4T4F.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e6-1e5i5MWAS8Q4JKtFyEsTJefq+Qs\"",
		"mtime": "2026-08-23T06:17:08.234Z",
		"size": 230,
		"path": "../client/assets/conserto-radio-Cz-W4T4F.js"
	},
	"/assets/conserto-som-audio-UegxWBum.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"263c-Cbw25bs9ptXcHZuaBs+mdwgM1BI\"",
		"mtime": "2026-08-23T06:17:08.234Z",
		"size": 9788,
		"path": "../client/assets/conserto-som-audio-UegxWBum.js"
	},
	"/assets/conserto-tela-tv-XEzNnLWc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-5wiy8u333TKrPhaO7mUG3bqoMq0\"",
		"mtime": "2026-08-23T06:17:08.234Z",
		"size": 80,
		"path": "../client/assets/conserto-tela-tv-XEzNnLWc.js"
	},
	"/assets/conserto-tv-DDGEHhUj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4441-wTgi9V4Wsw91xDVAXUKMES8bsF0\"",
		"mtime": "2026-08-23T06:17:08.234Z",
		"size": 17473,
		"path": "../client/assets/conserto-tv-DDGEHhUj.js"
	},
	"/assets/conserto-tv-curitiba-CFf-_VPg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a5-U51z94kHiJH82rp2nQONUHCMni0\"",
		"mtime": "2026-08-23T06:17:08.234Z",
		"size": 933,
		"path": "../client/assets/conserto-tv-curitiba-CFf-_VPg.js"
	},
	"/assets/conserto-tv-pinhais-BqERNjqP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"370-iLEU5+XiWVDE5wOdImfUYtsJUh8\"",
		"mtime": "2026-08-23T06:17:08.234Z",
		"size": 880,
		"path": "../client/assets/conserto-tv-pinhais-BqERNjqP.js"
	},
	"/assets/conserto-tv-colombo-CM12zZeT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"370-2rsejCSetY3bt/Aiv1FgJyi1NXs\"",
		"mtime": "2026-08-23T06:17:08.234Z",
		"size": 880,
		"path": "../client/assets/conserto-tv-colombo-CM12zZeT.js"
	},
	"/assets/conserto-tv-roku-NcP6sPaV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-yi9/7xkNAJ0hQ0mEEO3Sf7cSzPA\"",
		"mtime": "2026-08-23T06:17:08.234Z",
		"size": 83,
		"path": "../client/assets/conserto-tv-roku-NcP6sPaV.js"
	},
	"/assets/conserto-tv-smart-colombo-BjsL7o0W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"57-DZEl2vBsuEaVXmwa7it1STMNzrk\"",
		"mtime": "2026-08-23T06:17:08.234Z",
		"size": 87,
		"path": "../client/assets/conserto-tv-smart-colombo-BjsL7o0W.js"
	},
	"/assets/conserto-tv-smart-pinhais-BjsL7o0W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"57-DZEl2vBsuEaVXmwa7it1STMNzrk\"",
		"mtime": "2026-08-23T06:17:08.234Z",
		"size": 87,
		"path": "../client/assets/conserto-tv-smart-pinhais-BjsL7o0W.js"
	},
	"/assets/conserto-tv-sao-jose-dos-pinhais-CjnYS-tc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d6-UzpH3ltVgzTqsl8nFN9qWz8Ld+8\"",
		"mtime": "2026-08-23T06:17:08.234Z",
		"size": 982,
		"path": "../client/assets/conserto-tv-sao-jose-dos-pinhais-CjnYS-tc.js"
	},
	"/assets/conserto-tv-smart-curitiba-DnaFe8vF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"59-YNAUJEc2ONQUZvn+wbMjQRlegw4\"",
		"mtime": "2026-08-23T06:17:08.234Z",
		"size": 89,
		"path": "../client/assets/conserto-tv-smart-curitiba-DnaFe8vF.js"
	},
	"/assets/conserto-tv-smart-sao-jose-dos-pinhais-BjsL7o0W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"57-DZEl2vBsuEaVXmwa7it1STMNzrk\"",
		"mtime": "2026-08-23T06:17:08.234Z",
		"size": 87,
		"path": "../client/assets/conserto-tv-smart-sao-jose-dos-pinhais-BjsL7o0W.js"
	},
	"/assets/conserto-tv-tcl-NcP6sPaV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-yi9/7xkNAJ0hQ0mEEO3Sf7cSzPA\"",
		"mtime": "2026-08-23T06:17:08.234Z",
		"size": 83,
		"path": "../client/assets/conserto-tv-tcl-NcP6sPaV.js"
	},
	"/assets/conserto-tv-tcl-roku-NcP6sPaV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-yi9/7xkNAJ0hQ0mEEO3Sf7cSzPA\"",
		"mtime": "2026-08-23T06:17:08.234Z",
		"size": 83,
		"path": "../client/assets/conserto-tv-tcl-roku-NcP6sPaV.js"
	},
	"/assets/conserto-video-game-C3029BDM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-Ywp/YWjJF9fvDXsCfVowUoQqSzI\"",
		"mtime": "2026-08-23T06:17:08.234Z",
		"size": 83,
		"path": "../client/assets/conserto-video-game-C3029BDM.js"
	},
	"/assets/conserto-videogame-C3029BDM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-Ywp/YWjJF9fvDXsCfVowUoQqSzI\"",
		"mtime": "2026-08-23T06:17:08.234Z",
		"size": 83,
		"path": "../client/assets/conserto-videogame-C3029BDM.js"
	},
	"/assets/construcao-BgXQepGm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"109c-BEY2p2OWBLoxEf1TtucHggPPTP0\"",
		"mtime": "2026-08-23T06:17:08.234Z",
		"size": 4252,
		"path": "../client/assets/construcao-BgXQepGm.js"
	},
	"/assets/constructionBairros-BJBM7RKu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b1-tqL4V7bgf9N7KztWM/TYGcofkI0\"",
		"mtime": "2026-08-23T06:17:08.234Z",
		"size": 2225,
		"path": "../client/assets/constructionBairros-BJBM7RKu.js"
	},
	"/assets/constructionCategories-GMX3h2tr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5fab-nqqvaB4Q7Oa7jLUoybnSMp1ZhbU\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 24491,
		"path": "../client/assets/constructionCategories-GMX3h2tr.js"
	},
	"/assets/consulta-sz_tyeCd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18f5-5Iz5bHI8+6F2nDldMBJCROcbUEg\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 6389,
		"path": "../client/assets/consulta-sz_tyeCd.js"
	},
	"/assets/contato-C1zMZu1H.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-F+mf7e4jc/bDBK6hdHePJR/Ua20\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 68,
		"path": "../client/assets/contato-C1zMZu1H.js"
	},
	"/assets/conversoes-CCC5l3k5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5299-45cuJwyojXMkpY4a26sDkh7Z8Og\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 21145,
		"path": "../client/assets/conversoes-CCC5l3k5.js"
	},
	"/assets/copy-Boeswze0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ec-b4oU7vXH1jrNA21K+yLLei4esoM\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 236,
		"path": "../client/assets/copy-Boeswze0.js"
	},
	"/assets/curitiba-BpiO0ctU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45-Yos4X4NqA1Ob/cLm3kLB6wEhPcY\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 69,
		"path": "../client/assets/curitiba-BpiO0ctU.js"
	},
	"/assets/createLucideIcon-BZ5eRbaK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d7-g/26xvi/vWue4XqxziOynuKv2qM\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 1239,
		"path": "../client/assets/createLucideIcon-BZ5eRbaK.js"
	},
	"/assets/database-Ca7cARMR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f3-TDteij9KqtmoSu24oABKmPA8Akk\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 243,
		"path": "../client/assets/database-Ca7cARMR.js"
	},
	"/assets/depoimentos-B4qiMOd7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"187f-rPavWWV0YXKWGFnbaHwBmFWxfxg\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 6271,
		"path": "../client/assets/depoimentos-B4qiMOd7.js"
	},
	"/assets/depoimentos-BfBX_i2m.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44c2-KUB6p/20OvsWcWEFFX66cV6a9UM\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 17602,
		"path": "../client/assets/depoimentos-BfBX_i2m.js"
	},
	"/assets/diagnosticos-MDNBUWdx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2a51-arNZqaS/jUSAGWBWqmEwGxRozt4\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 10833,
		"path": "../client/assets/diagnosticos-MDNBUWdx.js"
	},
	"/assets/diretorio-de-localidades-Dp1hmykH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"134c-7BImtp1NUCO1fUHPJswOWr/riHQ\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 4940,
		"path": "../client/assets/diretorio-de-localidades-Dp1hmykH.js"
	},
	"/assets/dist-B2fi-U3D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"150-dcnnswXumarqU9tYzMLf1q71n7g\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 336,
		"path": "../client/assets/dist-B2fi-U3D.js"
	},
	"/assets/dist-Br6oN7BI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17b-algAkW40KufwVfiflCVBkT3ew7Y\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 379,
		"path": "../client/assets/dist-Br6oN7BI.js"
	},
	"/assets/dist-CFuz5qLT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13a-uRix0Z4S11DBduoIjsKXfkWEXe0\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 314,
		"path": "../client/assets/dist-CFuz5qLT.js"
	},
	"/assets/dist-ByAeHszY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"281-tGrf/0gA54eTv/FkdA6ya16qJ0s\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 641,
		"path": "../client/assets/dist-ByAeHszY.js"
	},
	"/assets/dist-DDIW5gND.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ad8-wOO9CPKV9w1ftNfM59Ew6XhZDtQ\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 2776,
		"path": "../client/assets/dist-DDIW5gND.js"
	},
	"/assets/dist-DC539dWU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"112d-LgYmtPvfsk1sWArbj1kk5RQwJJE\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 4397,
		"path": "../client/assets/dist-DC539dWU.js"
	},
	"/assets/dist-Dun0RY62.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a94-XPpieZdKPD72Q6kcUBonwCp3l7A\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 2708,
		"path": "../client/assets/dist-Dun0RY62.js"
	},
	"/assets/dist-DzJhatB6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"70d-kI8eMcGPOmr0lbWxw6QyljMq3Po\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 1805,
		"path": "../client/assets/dist-DzJhatB6.js"
	},
	"/assets/dist-GY8ZEu8J.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2eb-1z70KtFtLkIUXGLRaUVztFOGuKI\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 747,
		"path": "../client/assets/dist-GY8ZEu8J.js"
	},
	"/assets/droplet-CoE4XneS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d4-rd0fYZCttEsoMWZ3iQIo/FralOA\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 212,
		"path": "../client/assets/droplet-CoE4XneS.js"
	},
	"/assets/drywall-qHq9xANt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-nN4CNZAcxNyu6FT0tM6SBT8bAo0\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 68,
		"path": "../client/assets/drywall-qHq9xANt.js"
	},
	"/assets/earth-BdtFRDFz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"189-uI+u3oZwd/TwNbsNeSnQ5eDGXYg\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 393,
		"path": "../client/assets/earth-BdtFRDFz.js"
	},
	"/assets/eletrica-B9z4OhzT.jpg": {
		"type": "image/jpeg",
		"etag": "\"91c9-Z/taAc2hAt+klXLmPh8hWdGerVA\"",
		"mtime": "2026-08-23T06:17:08.253Z",
		"size": 37321,
		"path": "../client/assets/eletrica-B9z4OhzT.jpg"
	},
	"/assets/eletricista-campo-largo-C-M88YCf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b4-cGKyo4BkWLBB5Ls9Htdg0Eq2BIQ\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 948,
		"path": "../client/assets/eletricista-campo-largo-C-M88YCf.js"
	},
	"/assets/eletricista-araucaria-D95CBTBZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a7-FvxRocaYM2tfD6Nd3qRlSd3mUMM\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 935,
		"path": "../client/assets/eletricista-araucaria-D95CBTBZ.js"
	},
	"/assets/eletricista-colombo-BGTzGvXF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"395-d1/4eJqp+zY0UFNLhYcTqI92w38\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 917,
		"path": "../client/assets/eletricista-colombo-BGTzGvXF.js"
	},
	"/assets/eletrica-3LXRAqhP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45-HsPrfIBt3qKIpQi8vm8PmiIUjkE\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 69,
		"path": "../client/assets/eletrica-3LXRAqhP.js"
	},
	"/assets/electronicsCategories-BQyt-8G9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3620-ZlwkDLJ2o2qfvixAkMmZj3A5j3M\"",
		"mtime": "2026-08-23T06:17:08.235Z",
		"size": 13856,
		"path": "../client/assets/electronicsCategories-BQyt-8G9.js"
	},
	"/assets/eletricista-curitiba-tmVtSnz5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50f-ybN3Nkz+GBxT3hjGUIfDDvdK+/E\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 1295,
		"path": "../client/assets/eletricista-curitiba-tmVtSnz5.js"
	},
	"/assets/eletricista-pinhais-GQgRBnlB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"395-Lnn/BH66Kg66aAii7+u/rtJQrcs\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 917,
		"path": "../client/assets/eletricista-pinhais-GQgRBnlB.js"
	},
	"/assets/eletricista-sao-jose-dos-pinhais-C3iQ_0tu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e4-MnoIGYGF0hrjWZbm1numwnACQgA\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 996,
		"path": "../client/assets/eletricista-sao-jose-dos-pinhais-C3iQ_0tu.js"
	},
	"/assets/eletronicos-93wQm2Gq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1119-fHBduXyOFt6zKej9mgumJwc4TOQ\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 4377,
		"path": "../client/assets/eletronicos-93wQm2Gq.js"
	},
	"/assets/encanador-campo-largo-D_f9VMrr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c2-d9IKf2JxGvCnCil9mFF3caTG2HA\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 962,
		"path": "../client/assets/encanador-campo-largo-D_f9VMrr.js"
	},
	"/assets/encanador-colombo-fJJVlazN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a3-GMFOVLMiiY9BzPQlZRUbNYt6Rpk\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 931,
		"path": "../client/assets/encanador-colombo-fJJVlazN.js"
	},
	"/assets/encanador-curitiba-C7bm5a78.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f4-UpCWpwxxLGcbPu8vuvw/JWTHDHc\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 1268,
		"path": "../client/assets/encanador-curitiba-C7bm5a78.js"
	},
	"/assets/encanador-pinhais-CVFdBTPZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a3-kz0Fq9OVH/x1EYRQBfFY1/FIY4o\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 931,
		"path": "../client/assets/encanador-pinhais-CVFdBTPZ.js"
	},
	"/assets/encanador-araucaria-7PsMcc2_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b5-I1wTRpMpYvO/A4STxEfljFAdK4U\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 949,
		"path": "../client/assets/encanador-araucaria-7PsMcc2_.js"
	},
	"/assets/encanador-sao-jose-dos-pinhais-Cx-DVi7Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d8-rnOjZnCS40KXIXlzome6bHRWgIg\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 984,
		"path": "../client/assets/encanador-sao-jose-dos-pinhais-Cx-DVi7Q.js"
	},
	"/assets/external-link-BbQ5Xx1L.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fb-Tmv6T83Vz/B0/FGmEztUjGdgLiI\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 251,
		"path": "../client/assets/external-link-BbQ5Xx1L.js"
	},
	"/assets/equipment-DASz9afb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"213a-7DeNuJDP1opfMTUO0RdPpF4aaTg\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 8506,
		"path": "../client/assets/equipment-DASz9afb.js"
	},
	"/assets/excluir-meus-dados-BUrbqdBj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e0d-FABg8USINgshklk1bVUHdFNk7SI\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 7693,
		"path": "../client/assets/excluir-meus-dados-BUrbqdBj.js"
	},
	"/assets/eye-C3tyjqVz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"100-Zo4swAd+Cki2PM3dpElhD9k89iU\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 256,
		"path": "../client/assets/eye-C3tyjqVz.js"
	},
	"/assets/facilities-D1W9ANeR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-w3HN/2Ri7PCxgy70HyKH0/+zZxw\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 71,
		"path": "../client/assets/facilities-D1W9ANeR.js"
	},
	"/assets/faq-cftv-UPiLhr4J.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"eb7-BPxKLtS77gKBZkJdKqmpCr5ZJ6k\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 3767,
		"path": "../client/assets/faq-cftv-UPiLhr4J.js"
	},
	"/assets/faq-eletrica-DJwqrN-e.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f70-ShkS8FYKdy4HImA4Z47b49scZME\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 3952,
		"path": "../client/assets/faq-eletrica-DJwqrN-e.js"
	},
	"/assets/faq-hidraulica-DViCTbLy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"eac-ID+vIhWOpWAYlXujlkAG15QgAag\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 3756,
		"path": "../client/assets/faq-hidraulica-DViCTbLy.js"
	},
	"/assets/faq-assistencia-tecnica-pZX6cseM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1501-T8LCKuCUnh3KTyFXnrqF+k95F1g\"",
		"mtime": "2026-08-23T06:17:08.236Z",
		"size": 5377,
		"path": "../client/assets/faq-assistencia-tecnica-pZX6cseM.js"
	},
	"/assets/faq-informatica-B_YwssJ1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1370-ZCL4RkckqOzmQKyaqbek+5lvvu8\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 4976,
		"path": "../client/assets/faq-informatica-B_YwssJ1.js"
	},
	"/assets/faq-marido-de-aluguel-YDq_rX_w.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e9b-W8XCMjvJXyYp8H5i/9Q8tnOBrbY\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 3739,
		"path": "../client/assets/faq-marido-de-aluguel-YDq_rX_w.js"
	},
	"/assets/faq-montagem-moveis-BGyZHmFF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10d9-+ixq9O/1VPALKVCiaEBS11bL2p0\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 4313,
		"path": "../client/assets/faq-montagem-moveis-BGyZHmFF.js"
	},
	"/assets/faq-pintura-7ARFKJzX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e44-Hm9q4bJgLIHGash3XzrUtjh94aU\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 3652,
		"path": "../client/assets/faq-pintura-7ARFKJzX.js"
	},
	"/assets/featureFlags-BFADqXf2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ae-GIzoHo569QhCN2YrMH6OWQ/5a1g\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 1198,
		"path": "../client/assets/featureFlags-BFADqXf2.js"
	},
	"/assets/fechaduras-DSo26lFP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-0WyBebuKfnGeYqNyFQXEsOvxbzs\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 71,
		"path": "../client/assets/fechaduras-DSo26lFP.js"
	},
	"/assets/flame-z_LkCQfJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c7-uO1WiMPRafYiidJAVj5istLsqwc\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 199,
		"path": "../client/assets/flame-z_LkCQfJ.js"
	},
	"/assets/file-down-CfPCSc8o.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"163-2dd/MPamsmwcvQYv1USmIqgmhh4\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 355,
		"path": "../client/assets/file-down-CfPCSc8o.js"
	},
	"/assets/flask-conical-_2xMnek-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12e-RsuhNa5StKuHSiPw5Gaz0r5GHHU\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 302,
		"path": "../client/assets/flask-conical-_2xMnek-.js"
	},
	"/assets/formatacao-computador-B8Efv5tS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c42-UUUH0EoEGPAzQpYFOeccVMn48RM\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 7234,
		"path": "../client/assets/formatacao-computador-B8Efv5tS.js"
	},
	"/assets/fotos-bairro-B2OSZMpS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"119b-Ee7ymtsW/qoUnx15bfT3WDqu8K8\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 4507,
		"path": "../client/assets/fotos-bairro-B2OSZMpS.js"
	},
	"/assets/funnel-BN05vGXZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"100-D9obYNMPwvzSrO6YKBTdRR/gilY\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 256,
		"path": "../client/assets/funnel-BN05vGXZ.js"
	},
	"/assets/gamepad-2-2-HojTXg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26d-4B+TuhsdJSC+ULWtBhQSq3TNT9c\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 621,
		"path": "../client/assets/gamepad-2-2-HojTXg.js"
	},
	"/assets/garantia-30-anos-5Ppiyu_C.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-LBD6AVh7kSecJjgoGgDdEuVSvLo\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 75,
		"path": "../client/assets/garantia-30-anos-5Ppiyu_C.js"
	},
	"/assets/garantia-15-anos-ReDPca4n.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-H8lDfOCRIzITdrqquaD9sJLjsmk\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 75,
		"path": "../client/assets/garantia-15-anos-ReDPca4n.js"
	},
	"/assets/garantias-CyVpiGdx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"46-n/mI2ABoBGqihMbS30lLubekPAc\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 70,
		"path": "../client/assets/garantias-CyVpiGdx.js"
	},
	"/assets/gauge-Ci0zj10D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b0-yj3j0J0DmwPRyr5t4J7dtkOqaRc\"",
		"mtime": "2026-08-23T06:17:08.237Z",
		"size": 176,
		"path": "../client/assets/gauge-Ci0zj10D.js"
	},
	"/assets/google-business-BNRVI747.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f38-m9CoBPnKtBf4xVlUypveGn4PUBU\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 7992,
		"path": "../client/assets/google-business-BNRVI747.js"
	},
	"/assets/guia-tecnico-informatica-CR0WgrQU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"414c-B92zDcfpsUlBcPG0UpvlbZJzri8\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 16716,
		"path": "../client/assets/guia-tecnico-informatica-CR0WgrQU.js"
	},
	"/assets/guincho-8Q3UUK2h.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-LES8myZw+0l3RW7r1p62YABjrhk\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 68,
		"path": "../client/assets/guincho-8Q3UUK2h.js"
	},
	"/assets/hard-drive-BZtRztrm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"184-tjAELqanl7msl/DmUuy1atWutHg\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 388,
		"path": "../client/assets/hard-drive-BZtRztrm.js"
	},
	"/assets/handshake-CG9XgmQ4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1be-xGNaE20IlNyZy2XVcOAwSbNqBBo\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 446,
		"path": "../client/assets/handshake-CG9XgmQ4.js"
	},
	"/assets/hard-hat-Cj-ndtNh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13f-3GbCpJIRc97FEyN4eKna42AhxZM\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 319,
		"path": "../client/assets/hard-hat-Cj-ndtNh.js"
	},
	"/assets/headphones-DCcu3Q6N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-gEBCBN7m3gxDVdVR8288H1tZ11Q\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 237,
		"path": "../client/assets/headphones-DCcu3Q6N.js"
	},
	"/assets/hidraulica-29bBENzE.jpg": {
		"type": "image/jpeg",
		"etag": "\"6f33-C2ebos3Io5WGyD2wKO5zzKTu/Nc\"",
		"mtime": "2026-08-23T06:17:08.253Z",
		"size": 28467,
		"path": "../client/assets/hidraulica-29bBENzE.jpg"
	},
	"/assets/hidraulica-DvJ_RjZ6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-ADK1dPRdKfjQwIyR9byS6N7Z38A\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 71,
		"path": "../client/assets/hidraulica-DvJ_RjZ6.js"
	},
	"/assets/history-CIxNUot8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-7ox891CxGtmMH7Rp034jmv4gnaA\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 237,
		"path": "../client/assets/history-CIxNUot8.js"
	},
	"/assets/hubFaqs-CZLOXrPu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1af2-m5QemzPLFexeFM2XeODoqbOjfV8\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 6898,
		"path": "../client/assets/hubFaqs-CZLOXrPu.js"
	},
	"/assets/image-B9YgBFp8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10d-yRx1TNnB0KXqpSM820T9fWI6+eY\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 269,
		"path": "../client/assets/image-B9YgBFp8.js"
	},
	"/assets/html2canvas-CA7kyov8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30b46-1bD3NUT0o78L/KUDivNJ6s7fDy4\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 199494,
		"path": "../client/assets/html2canvas-CA7kyov8.js"
	},
	"/assets/hub-prestadores-CAp0SU9D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5235-I/Eis/94lh1yGP9NkzxEZ9L4Grk\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 21045,
		"path": "../client/assets/hub-prestadores-CAp0SU9D.js"
	},
	"/assets/imageCredits-DXaDvkOs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"22e-/jvVaW/QN89utO9LShavl7+OYTU\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 558,
		"path": "../client/assets/imageCredits-DXaDvkOs.js"
	},
	"/assets/imobiliarias-BdKvZ0Y0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-Jc+SnMGlkobEBjSLtMroF40GBBs\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 83,
		"path": "../client/assets/imobiliarias-BdKvZ0Y0.js"
	},
	"/assets/index.es-CNHAvOs8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24f83-uM3XoghEGgYVKaC3WGtIZse9Amc\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 151427,
		"path": "../client/assets/index.es-CNHAvOs8.js"
	},
	"/assets/info-sQlt_2Y8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc-vjCoxEwzPaJu1QV99phoQhDdVTA\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 204,
		"path": "../client/assets/info-sQlt_2Y8.js"
	},
	"/assets/informatica-BLHXlUOD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38-SLJjsjloFsjGRPcKZ/8o9PyfsfI\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 56,
		"path": "../client/assets/informatica-BLHXlUOD.js"
	},
	"/assets/informatica-D-KlgByR.jpg": {
		"type": "image/jpeg",
		"etag": "\"8406-J5cRr7Dz4k9U167bV914aPFHr8k\"",
		"mtime": "2026-08-23T06:17:08.253Z",
		"size": 33798,
		"path": "../client/assets/informatica-D-KlgByR.jpg"
	},
	"/assets/informatica-LARyjdmn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"48-gXANTvlqY9YgxV9fvkevDG7XqdA\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 72,
		"path": "../client/assets/informatica-LARyjdmn.js"
	},
	"/assets/informatica-campo-largo-Cc4gqbfs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"407-oQihy81XPa6sRbMpf4Du/FWIrs4\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 1031,
		"path": "../client/assets/informatica-campo-largo-Cc4gqbfs.js"
	},
	"/assets/informatica-colombo-IAy8F5y4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e8-qC0mpzi2udbaYkYaOXbc7RkbCaE\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 1e3,
		"path": "../client/assets/informatica-colombo-IAy8F5y4.js"
	},
	"/assets/informatica-araucaria-CC2MdF_u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3fa-PVcleI6J8cFaSd+/Zk9UW64z3Ow\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 1018,
		"path": "../client/assets/informatica-araucaria-CC2MdF_u.js"
	},
	"/assets/informatica-curitiba-Dl7nAVA3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c36-K3yR/9sarjcLmg9bTgQn61t1ycs\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 3126,
		"path": "../client/assets/informatica-curitiba-Dl7nAVA3.js"
	},
	"/assets/informatica-pinhais-CcS06Z-x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e8-jb2m9K2JS97vauCWroRwoeMMDTw\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 1e3,
		"path": "../client/assets/informatica-pinhais-CcS06Z-x.js"
	},
	"/assets/informatica-sao-jose-dos-pinhais-2A7VFRUK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42f-I4JwSrsY+mRgCTJe+lNdU5YgGRk\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 1071,
		"path": "../client/assets/informatica-sao-jose-dos-pinhais-2A7VFRUK.js"
	},
	"/assets/informaticaPackages-Cov0H2nc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"469-z/5mP9wjDR1QBkYRQdY+2O1NmE4\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 1129,
		"path": "../client/assets/informaticaPackages-Cov0H2nc.js"
	},
	"/assets/instalacao-wifi-curitiba-DqDcYYbW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a-vJeIV7/g2yQAGayHtK5NjxO/SFM\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 90,
		"path": "../client/assets/instalacao-wifi-curitiba-DqDcYYbW.js"
	},
	"/assets/interfones-BAB5sxt8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-BSyLywlFIahzu8/qK+SrVargF4I\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 71,
		"path": "../client/assets/interfones-BAB5sxt8.js"
	},
	"/assets/interfonia-De_lADUS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-p9RhX7RHnoGnsvvH0P/FwhFlH3M\"",
		"mtime": "2026-08-23T06:17:08.238Z",
		"size": 80,
		"path": "../client/assets/interfonia-De_lADUS.js"
	},
	"/assets/interfonia-__citySlug_-De_lADUS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-p9RhX7RHnoGnsvvH0P/FwhFlH3M\"",
		"mtime": "2026-08-23T06:17:08.239Z",
		"size": 80,
		"path": "../client/assets/interfonia-__citySlug_-De_lADUS.js"
	},
	"/assets/jspdf.es.min-R1pQYTRV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"617f0-6iYDD13W+Fx9v4hWmG+RmqF4ENQ\"",
		"mtime": "2026-08-23T06:17:08.239Z",
		"size": 399344,
		"path": "../client/assets/jspdf.es.min-R1pQYTRV.js"
	},
	"/assets/jspdf.plugin.autotable-B3WrGla8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"74d8-5h9/0wRC80YGQLug3O4dww0QZVA\"",
		"mtime": "2026-08-23T06:17:08.239Z",
		"size": 29912,
		"path": "../client/assets/jspdf.plugin.autotable-B3WrGla8.js"
	},
	"/assets/jsx-runtime-DE3RlOCf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1edb-++aNIhyKgQeSqFVy8og9djQ1xvw\"",
		"mtime": "2026-08-23T06:17:08.239Z",
		"size": 7899,
		"path": "../client/assets/jsx-runtime-DE3RlOCf.js"
	},
	"/assets/leads-LQjzeTrr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"209c-ItuL4PgZP3hTPFf1eLkeQmvNu+Q\"",
		"mtime": "2026-08-23T06:17:08.239Z",
		"size": 8348,
		"path": "../client/assets/leads-LQjzeTrr.js"
	},
	"/assets/leads-b2b-1tAKyHK4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44d2-1fA7X3lpiXaqdacoh9R0hZU6lsw\"",
		"mtime": "2026-08-23T06:17:08.239Z",
		"size": 17618,
		"path": "../client/assets/leads-b2b-1tAKyHK4.js"
	},
	"/assets/limpeza-virus-CDOo5QK7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21ec-Cd6H4z7x25H3dceM0PcXl6SH2x8\"",
		"mtime": "2026-08-23T06:17:08.239Z",
		"size": 8684,
		"path": "../client/assets/limpeza-virus-CDOo5QK7.js"
	},
	"/assets/index-Bpl6OLZ_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14d8eb-4ta9PW5MuBqZE4O6L9Bf0BqOEN8\"",
		"mtime": "2026-08-23T06:17:08.221Z",
		"size": 1366251,
		"path": "../client/assets/index-Bpl6OLZ_.js"
	},
	"/assets/list-checks-C0nuDiNH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"117-0nCqiB4oppLC3SdznUGdQRzktWk\"",
		"mtime": "2026-08-23T06:17:08.239Z",
		"size": 279,
		"path": "../client/assets/list-checks-C0nuDiNH.js"
	},
	"/assets/locais-zOihmNOp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c2b-WUFBYJCbzVxonEmgPZWXgGcuz3w\"",
		"mtime": "2026-08-23T06:17:08.239Z",
		"size": 3115,
		"path": "../client/assets/locais-zOihmNOp.js"
	},
	"/assets/localFaqs-BdsHU--Y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"778-IOY04WaUdCb9sJ9mwr11sIJfdg0\"",
		"mtime": "2026-08-23T06:17:08.239Z",
		"size": 1912,
		"path": "../client/assets/localFaqs-BdsHU--Y.js"
	},
	"/assets/localizacao-BtO3EvRN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"356a-8Kr1tt8VNVksDRaHrX9rN5i+Vhg\"",
		"mtime": "2026-08-23T06:17:08.239Z",
		"size": 13674,
		"path": "../client/assets/localizacao-BtO3EvRN.js"
	},
	"/assets/locationSchemas-BmgaFds5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bcf-uzGWgIx4/C4po4iX7AAQx3IiKiY\"",
		"mtime": "2026-08-23T06:17:08.239Z",
		"size": 3023,
		"path": "../client/assets/locationSchemas-BmgaFds5.js"
	},
	"/assets/logo-Cj5LPImX.webp": {
		"type": "image/webp",
		"etag": "\"fcfc-CebkdeCHkLc8tBwTxw1w9bvamj0\"",
		"mtime": "2026-08-23T06:17:08.253Z",
		"size": 64764,
		"path": "../client/assets/logo-Cj5LPImX.webp"
	},
	"/assets/manifesto-provas-Bl3ML4R1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e75-FTQwTTOvqzq3QKAgNcz5E4DmVyk\"",
		"mtime": "2026-08-23T06:17:08.239Z",
		"size": 7797,
		"path": "../client/assets/manifesto-provas-Bl3ML4R1.js"
	},
	"/assets/manutencao-notebook-DyAzCjfr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2063-0kDMPuagak1PdLu8MqKrnJrl6bM\"",
		"mtime": "2026-08-23T06:17:08.239Z",
		"size": 8291,
		"path": "../client/assets/manutencao-notebook-DyAzCjfr.js"
	},
	"/assets/manutencao-preventiva-empresas-BOCTrECY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"360c-jvLI/zdtcojXT7v6At5kjfDvwEA\"",
		"mtime": "2026-08-23T06:17:08.239Z",
		"size": 13836,
		"path": "../client/assets/manutencao-preventiva-empresas-BOCTrECY.js"
	},
	"/assets/manutencao-predial-curitiba-DWvuOOfg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"56-oZgiz6FwAgWyiTH4HTxIFvx+MBs\"",
		"mtime": "2026-08-23T06:17:08.239Z",
		"size": 86,
		"path": "../client/assets/manutencao-predial-curitiba-DWvuOOfg.js"
	},
	"/assets/mapa-do-site-CaDoZ00d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e8f-9HCkY3P9XP+Iqx2BhDiwD0KLZBY\"",
		"mtime": "2026-08-23T06:17:08.239Z",
		"size": 3727,
		"path": "../client/assets/mapa-do-site-CaDoZ00d.js"
	},
	"/assets/marido-aluguel-CJjqBq5-.jpg": {
		"type": "image/jpeg",
		"etag": "\"982e-6j0BJnZWa70tsi5vA/WvAt4fRks\"",
		"mtime": "2026-08-23T06:17:08.253Z",
		"size": 38958,
		"path": "../client/assets/marido-aluguel-CJjqBq5-.jpg"
	},
	"/assets/marido-de-aluguel-BEdZhGyg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-luZDCaDFPUg+KAE0InoS6Ayr0YY\"",
		"mtime": "2026-08-23T06:17:08.239Z",
		"size": 76,
		"path": "../client/assets/marido-de-aluguel-BEdZhGyg.js"
	},
	"/assets/marido-de-aluguel-araucaria-Be5FrUH0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b0-2BvkmQTv36ecR/2v8oDB3mv713I\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 944,
		"path": "../client/assets/marido-de-aluguel-araucaria-Be5FrUH0.js"
	},
	"/assets/marido-de-aluguel-campo-largo-BNkH1boQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3bd-Jaglm4bDPGXgfzp73gwuk/WF6A4\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 957,
		"path": "../client/assets/marido-de-aluguel-campo-largo-BNkH1boQ.js"
	},
	"/assets/marido-de-aluguel-pinhais-CZTt0e7b.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39e-iYzJTS1ZAF5y8Uew1lLAcuikZw8\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 926,
		"path": "../client/assets/marido-de-aluguel-pinhais-CZTt0e7b.js"
	},
	"/assets/marido-de-aluguel-curitiba-DKbcsfHt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b7-yD1YPGf3wUYKMaPUuIzt3i0JKQA\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 951,
		"path": "../client/assets/marido-de-aluguel-curitiba-DKbcsfHt.js"
	},
	"/assets/marido-de-aluguel-sao-jose-dos-pinhais-De6ayzqS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3f7-PpTKtg9OzSTHnkju3YaIqzHf+cs\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 1015,
		"path": "../client/assets/marido-de-aluguel-sao-jose-dos-pinhais-De6ayzqS.js"
	},
	"/assets/marido-de-aluguel-colombo-C6516CMD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39e-JgpSa1CQqGlrd/1WjWrRt9R6H5A\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 926,
		"path": "../client/assets/marido-de-aluguel-colombo-C6516CMD.js"
	},
	"/assets/megaphone-BarsyDzn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15a-qai0Qk9b1G8pVD78mljUm5REFPE\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 346,
		"path": "../client/assets/megaphone-BarsyDzn.js"
	},
	"/assets/matriz-p0-4Lsym0ei.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"236f-eYPfGSopTq/a5Jz8Mz/6NdQA2Os\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 9071,
		"path": "../client/assets/matriz-p0-4Lsym0ei.js"
	},
	"/assets/message-circle-D5bBz-Fu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f1-dLb88mMPNMIz1yXAKBagTLnhTZo\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 241,
		"path": "../client/assets/message-circle-D5bBz-Fu.js"
	},
	"/assets/modelos-whatsapp-CC2vMt_R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ee4-E4lGmwboYpINd8UvbsuzBH7cfYg\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 7908,
		"path": "../client/assets/modelos-whatsapp-CC2vMt_R.js"
	},
	"/assets/metricas-BC8iU-8S.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"889a-mx/zwfBaPavW3sdmh/iUCB3HiFk\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 34970,
		"path": "../client/assets/metricas-BC8iU-8S.js"
	},
	"/assets/monitor-cog-Bf01AJ5k.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb-gKH0R7zvumdWjeZIiwpU9oT3osc\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 699,
		"path": "../client/assets/monitor-cog-Bf01AJ5k.js"
	},
	"/assets/monitor-OtBZqp8B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"103-geKYbFP2n+3MxgRcxkkjcLSMtBc\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 259,
		"path": "../client/assets/monitor-OtBZqp8B.js"
	},
	"/assets/monitor-smartphone-BqEtuCKQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"146-i+kstmNNz4VOgS+xGBBvu4D0njY\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 326,
		"path": "../client/assets/monitor-smartphone-BqEtuCKQ.js"
	},
	"/assets/montagem-de-pc-EWdNru5E.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dc41-u9Jnv6b22ut4EDLej1uvVnvorwg\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 56385,
		"path": "../client/assets/montagem-de-pc-EWdNru5E.js"
	},
	"/assets/montagem-moveis-BUpJWdkE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"107-bTPAbFhqz0S2vP034AZmqYAGE6E\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 263,
		"path": "../client/assets/montagem-moveis-BUpJWdkE.js"
	},
	"/assets/montagem-moveis-afonso-pena-sao-jose-Dt12j0pr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fff-sMPoSSaAIBBil9PXrrmB1/pYCI0\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 4095,
		"path": "../client/assets/montagem-moveis-afonso-pena-sao-jose-Dt12j0pr.js"
	},
	"/assets/montagem-moveis-agua-verde-curitiba-DN-XeL89.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11ed-/6HcOKc8CJP9+CiGUfF5LCnYMBY\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 4589,
		"path": "../client/assets/montagem-moveis-agua-verde-curitiba-DN-XeL89.js"
	},
	"/assets/montagem-moveis-DH1iEFud.jpg": {
		"type": "image/jpeg",
		"etag": "\"c489-jMMD5I+x1aQOoVE5b/09RhcRbgg\"",
		"mtime": "2026-08-23T06:17:08.253Z",
		"size": 50313,
		"path": "../client/assets/montagem-moveis-DH1iEFud.jpg"
	},
	"/assets/montagem-moveis-DMvLE3ep.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c19-hH8bGqeXpbvNbuiV6Ym6Cgu1+i0\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 19481,
		"path": "../client/assets/montagem-moveis-DMvLE3ep.js"
	},
	"/assets/montagem-moveis-alto-maracana-colombo-zuOyu1Wo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37b-wsWu4QjcleE/Ec+9NyaRxv1WZPw\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 891,
		"path": "../client/assets/montagem-moveis-alto-maracana-colombo-zuOyu1Wo.js"
	},
	"/assets/montagem-moveis-araucaria-9Hz1kJ8L.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ea-9NX7rF778VM9FewKhL9E1+HJtcI\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 1258,
		"path": "../client/assets/montagem-moveis-araucaria-9Hz1kJ8L.js"
	},
	"/assets/montagem-moveis-aristocrata-sao-jose--ChlZ1Ja.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"393-At57fbKCLI7SRJZb7Z10jgFBXDA\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 915,
		"path": "../client/assets/montagem-moveis-aristocrata-sao-jose--ChlZ1Ja.js"
	},
	"/assets/montagem-moveis-atuba-colombo-DfoNfKCd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f8b-roACfI9ivWcQBQzJ1zYd0bv1pwQ\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 3979,
		"path": "../client/assets/montagem-moveis-atuba-colombo-DfoNfKCd.js"
	},
	"/assets/montagem-moveis-batel-curitiba-DHTGeI9I.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1532-E9BGWkvXRHGOx9ojyKv4i6dR7/A\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 5426,
		"path": "../client/assets/montagem-moveis-batel-curitiba-DHTGeI9I.js"
	},
	"/assets/montagem-moveis-bacacheri-curitiba-DBhnTT2S.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"152a-zlsk1D+7jAB5dX5wsoPMoU9Cj5k\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 5418,
		"path": "../client/assets/montagem-moveis-bacacheri-curitiba-DBhnTT2S.js"
	},
	"/assets/montagem-moveis-bigorrilho-curitiba-CK-T8sxd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36d-WqQWsyo0ISGbInUEYvdnBIHcwTg\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 877,
		"path": "../client/assets/montagem-moveis-bigorrilho-curitiba-CK-T8sxd.js"
	},
	"/assets/montagem-moveis-boa-vista-curitiba-D3TbJIkf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1528-C/0DrSK3+yulRXoJSNbWch6FKv4\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 5416,
		"path": "../client/assets/montagem-moveis-boa-vista-curitiba-D3TbJIkf.js"
	},
	"/assets/montagem-moveis-boqueirao-sao-jose-C5iq-U8F.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"397-K6lYSXBjsv7sVbDY1/ELy9Mto20\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 919,
		"path": "../client/assets/montagem-moveis-boqueirao-sao-jose-C5iq-U8F.js"
	},
	"/assets/montagem-moveis-boqueirao-curitiba-Bpt0b4uu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fb3-bNG5MH+E+mrjP5bjhVt4ipcNY8k\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 4019,
		"path": "../client/assets/montagem-moveis-boqueirao-curitiba-Bpt0b4uu.js"
	},
	"/assets/montagem-moveis-cabral-curitiba-CBJh2t8T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"351-ZiMR76UPT8w5SvM6jdHf7h2VjPE\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 849,
		"path": "../client/assets/montagem-moveis-cabral-curitiba-CBJh2t8T.js"
	},
	"/assets/montagem-moveis-cachoeira-araucaria-DXpqVwkv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"371-1Prv5CmFCeTp8LFMu3ZFOfpeaME\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 881,
		"path": "../client/assets/montagem-moveis-cachoeira-araucaria-DXpqVwkv.js"
	},
	"/assets/montagem-moveis-cajuru-curitiba-C3FtysAW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"151d-ZuOPRNp3NWlqNW35Lse4rR3p0pE\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 5405,
		"path": "../client/assets/montagem-moveis-cajuru-curitiba-C3FtysAW.js"
	},
	"/assets/montagem-moveis-campo-largo-DrQ688iY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ea-c3kBPDB3DYhC2P30y/hww+6n7d8\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 1258,
		"path": "../client/assets/montagem-moveis-campo-largo-DrQ688iY.js"
	},
	"/assets/montagem-moveis-capao-raso-curitiba-WKeFlp4R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1543-0XEX7cA6N9pVNvH48NhB3SHhU2I\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 5443,
		"path": "../client/assets/montagem-moveis-capao-raso-curitiba-WKeFlp4R.js"
	},
	"/assets/meu-cadastro-prestador-BMeqkfV-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b55-rb1Cr8yvSniqjz9U7lH6eSQW4X8\"",
		"mtime": "2026-08-23T06:17:08.240Z",
		"size": 6997,
		"path": "../client/assets/meu-cadastro-prestador-BMeqkfV-.js"
	},
	"/assets/montagem-moveis-centro-araucaria-Cba_9B1m.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"363-d4Canwm1aTz+OzYNMnJpFs/zWKA\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 867,
		"path": "../client/assets/montagem-moveis-centro-araucaria-Cba_9B1m.js"
	},
	"/assets/montagem-moveis-centro-curitiba-Chawm_tV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f9f-GlIAaneq23E6cq2ZOvP5wMmXuPU\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 3999,
		"path": "../client/assets/montagem-moveis-centro-curitiba-Chawm_tV.js"
	},
	"/assets/montagem-moveis-centro-pinhais-B9j9IRPx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f98-xhVCDDRTKFfWqXoRJFnSqbYJVBU\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 3992,
		"path": "../client/assets/montagem-moveis-centro-pinhais-B9j9IRPx.js"
	},
	"/assets/montagem-moveis-centro-campo-largo-DKhTloWx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36d-cHfF3VqU/bDTZiObMrhpoJdR8JY\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 877,
		"path": "../client/assets/montagem-moveis-centro-campo-largo-DKhTloWx.js"
	},
	"/assets/montagem-moveis-centro-colombo-CSw7VXYv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f98-g3Gf+j9H+kWcjC2EhhrXyPURqNM\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 3992,
		"path": "../client/assets/montagem-moveis-centro-colombo-CSw7VXYv.js"
	},
	"/assets/montagem-moveis-centro-sao-jose-dos-pinhais-BT-H6a0S.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ffd-hVNgkla6PER8D28TmOd/59Aru1s\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 4093,
		"path": "../client/assets/montagem-moveis-centro-sao-jose-dos-pinhais-BT-H6a0S.js"
	},
	"/assets/montagem-moveis-chapada-araucaria-BHQhet7Y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"362-R//KR96dOzLp5a/f2dgpf6Fd/q8\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 866,
		"path": "../client/assets/montagem-moveis-chapada-araucaria-BHQhet7Y.js"
	},
	"/assets/montagem-moveis-cic-curitiba-C23WN6gi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"358-2eiNnR0Vz4Ihtzdy7h0Sj3IZe5M\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 856,
		"path": "../client/assets/montagem-moveis-cic-curitiba-C23WN6gi.js"
	},
	"/assets/montagem-moveis-cidade-jardim-sao-jose-l2OrEfGd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"100d-Su0DKwduK8YhmJm6AuWPQ2ep174\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 4109,
		"path": "../client/assets/montagem-moveis-cidade-jardim-sao-jose-l2OrEfGd.js"
	},
	"/assets/montagem-moveis-colombo-BQ_p7Ig-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"631-yaoZg8fUxWGtUOgBUOymwVmav3o\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 1585,
		"path": "../client/assets/montagem-moveis-colombo-BQ_p7Ig-.js"
	},
	"/assets/montagem-moveis-costeira-araucaria-Br9OWXIA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"369-J9KkD4KFqQPO0SB2t8QLc70uMD0\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 873,
		"path": "../client/assets/montagem-moveis-costeira-araucaria-Br9OWXIA.js"
	},
	"/assets/montagem-moveis-colonia-rio-grande-sao-jose-BdOXuiLy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ad-4EinAD0DFIEuXy/fyx98Ry0R4zw\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 941,
		"path": "../client/assets/montagem-moveis-colonia-rio-grande-sao-jose-BdOXuiLy.js"
	},
	"/assets/montagem-moveis-cristo-rei-curitiba-B-jQpdNj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36d-GTVWwjD9a1T0Uycb8L4Ljwa9KT4\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 877,
		"path": "../client/assets/montagem-moveis-cristo-rei-curitiba-B-jQpdNj.js"
	},
	"/assets/montagem-moveis-cruzeiro-sao-jose-BLtMQvLv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38c-xHp6NO1qfrUzL9QBY85R/RL2R9s\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 908,
		"path": "../client/assets/montagem-moveis-cruzeiro-sao-jose-BLtMQvLv.js"
	},
	"/assets/montagem-moveis-curitiba-BVF0Niut.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7d6-knfA2lIsr34SMRrpD4f8Zcm6i6E\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 2006,
		"path": "../client/assets/montagem-moveis-curitiba-BVF0Niut.js"
	},
	"/assets/montagem-moveis-estancia-pinhais-CceUDZdg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36c-u+kpFyprvcLcl43N5B29kwS4ybE\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 876,
		"path": "../client/assets/montagem-moveis-estancia-pinhais-CceUDZdg.js"
	},
	"/assets/montagem-moveis-emiliano-perneta-pinhais-BahDggkp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"388-Hc8NFGW9JNVHP+gvY9OHl0ouOgQ\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 904,
		"path": "../client/assets/montagem-moveis-emiliano-perneta-pinhais-BahDggkp.js"
	},
	"/assets/montagem-moveis-guaraituba-colombo-D8ElZehW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"364-vYB6bgR9sQSfpBzvdeY2aGCejCY\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 868,
		"path": "../client/assets/montagem-moveis-guaraituba-colombo-D8ElZehW.js"
	},
	"/assets/montagem-moveis-ferraria-campo-largo-CsjKcF0B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"371-jv35LKoOtZO/nExO29hxir1dt68\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 881,
		"path": "../client/assets/montagem-moveis-ferraria-campo-largo-CsjKcF0B.js"
	},
	"/assets/montagem-moveis-guatupe-sao-jose-B_hQgbAP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fe9-yRHT0+x8VliynRdZmELP2nZBFvs\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 4073,
		"path": "../client/assets/montagem-moveis-guatupe-sao-jose-B_hQgbAP.js"
	},
	"/assets/montagem-moveis-iguacu-araucaria-KioXbJMm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"361-yAlkYWykwTOsNszhkL+C2CUAbQo\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 865,
		"path": "../client/assets/montagem-moveis-iguacu-araucaria-KioXbJMm.js"
	},
	"/assets/montagem-moveis-ipe-sao-jose-DEimoIiC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"380-MSYdJG96yH5F61Rocdc70Gj9OOM\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 896,
		"path": "../client/assets/montagem-moveis-ipe-sao-jose-DEimoIiC.js"
	},
	"/assets/montagem-moveis-juveve-curitiba-wJ82TiW1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"357-hGSoSd9BrUM2k3gylix2JBrP3qg\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 855,
		"path": "../client/assets/montagem-moveis-juveve-curitiba-wJ82TiW1.js"
	},
	"/assets/montagem-moveis-jardim-botanico-curitiba-DhnZisf1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"385-RkboC80G41rMLCYQbWKO4+33v80\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 901,
		"path": "../client/assets/montagem-moveis-jardim-botanico-curitiba-DhnZisf1.js"
	},
	"/assets/montagem-moveis-jardim-bom-pastor-campo-largo-r6Q4rZES.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"391-KHz+mquHmRQRA7hiq7P0+DSeEIE\"",
		"mtime": "2026-08-23T06:17:08.241Z",
		"size": 913,
		"path": "../client/assets/montagem-moveis-jardim-bom-pastor-campo-largo-r6Q4rZES.js"
	},
	"/assets/montagem-moveis-maracana-colombo-BUdFPvW9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa6-GiZ17+Vb+tazJF61M6vZ4Q0AKyU\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 4006,
		"path": "../client/assets/montagem-moveis-maracana-colombo-BUdFPvW9.js"
	},
	"/assets/montagem-moveis-maria-antonieta-pinhais-DGStxtdm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"382-SVI+uvOqd7wnSYhZOIgjq+99LEo\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 898,
		"path": "../client/assets/montagem-moveis-maria-antonieta-pinhais-DGStxtdm.js"
	},
	"/assets/montagem-moveis-merces-curitiba-BEGYEWpQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"358-3x2kvzlPOFSMNUDGRo9+WzU+Hy8\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 856,
		"path": "../client/assets/montagem-moveis-merces-curitiba-BEGYEWpQ.js"
	},
	"/assets/montagem-moveis-novo-mundo-curitiba-BooP7e7s.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1537-gDkqwbQio+f2I8NBDnLp8yQ7U94\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 5431,
		"path": "../client/assets/montagem-moveis-novo-mundo-curitiba-BooP7e7s.js"
	},
	"/assets/montagem-moveis-osasco-colombo-CQw_jRmz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"34b-G5nIg1QGbmd9S0YuMZ2rgEw6q/M\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 843,
		"path": "../client/assets/montagem-moveis-osasco-colombo-CQw_jRmz.js"
	},
	"/assets/montagem-moveis-palmital-colombo-C4ySHONm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"359-M8h+9nSSatA1oMixJMNBr9m3K2o\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 857,
		"path": "../client/assets/montagem-moveis-palmital-colombo-C4ySHONm.js"
	},
	"/assets/montagem-moveis-pedro-moro-sao-jose-CE8SLVUJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"398-pC1r+ypKw+swTIjc34LZAJhnbac\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 920,
		"path": "../client/assets/montagem-moveis-pedro-moro-sao-jose-CE8SLVUJ.js"
	},
	"/assets/montagem-moveis-pinhais-BNdoCDR4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"639-oUEmfSYs85V9Ddwd+g4lZsm5w4w\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 1593,
		"path": "../client/assets/montagem-moveis-pinhais-BNdoCDR4.js"
	},
	"/assets/montagem-moveis-pinheirinho-curitiba-gcJA_ze4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1550-NhATyI7Sml37MoUX41fWBMjG4zU\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 5456,
		"path": "../client/assets/montagem-moveis-pinheirinho-curitiba-gcJA_ze4.js"
	},
	"/assets/montagem-moveis-portao-curitiba-ckst7yCg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f9e-dd9tIbA6Gwd2woOSKOTishHBlC0\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 3998,
		"path": "../client/assets/montagem-moveis-portao-curitiba-ckst7yCg.js"
	},
	"/assets/montagem-moveis-rondinha-campo-largo-D_zRW3BX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"371-AAXpLOJb3tkTmD0l/pgJP1I+xKE\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 881,
		"path": "../client/assets/montagem-moveis-rondinha-campo-largo-D_zRW3BX.js"
	},
	"/assets/montagem-moveis-roca-grande-colombo-DVLFWLYe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36f-pktNS9NTaJUiRjo5OztdKS1/Yis\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 879,
		"path": "../client/assets/montagem-moveis-roca-grande-colombo-DVLFWLYe.js"
	},
	"/assets/montagem-moveis-santa-felicidade-curitiba-gHfNNP1n.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fd7-1B8aHzTEuQ3TWpWmrNqx/ZBPSew\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 4055,
		"path": "../client/assets/montagem-moveis-santa-felicidade-curitiba-gHfNNP1n.js"
	},
	"/assets/montagem-moveis-sao-jose-dos-pinhais-B1Z2ch4r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"702-6LtPEBVbhyyMm5aiMyCoLq8Kfgo\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 1794,
		"path": "../client/assets/montagem-moveis-sao-jose-dos-pinhais-B1Z2ch4r.js"
	},
	"/assets/montagem-moveis-sao-silvestre-campo-largo-DXTtvaPr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"397-OMAPRucXcTvj2HFm0287C0gGm1Y\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 919,
		"path": "../client/assets/montagem-moveis-sao-silvestre-campo-largo-DXTtvaPr.js"
	},
	"/assets/montagem-moveis-sitio-cercado-curitiba--6YpKqjQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"379-8PM3Sa3aJYVltnjNgDZbaEp97CU\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 889,
		"path": "../client/assets/montagem-moveis-sitio-cercado-curitiba--6YpKqjQ.js"
	},
	"/assets/montagem-moveis-tatuquara-curitiba-BOyx2ER5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35d-cSOj3TuZij0TktEW4Ddn/Ipv2u0\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 861,
		"path": "../client/assets/montagem-moveis-tatuquara-curitiba-BOyx2ER5.js"
	},
	"/assets/montagem-moveis-thomaz-coelho-araucaria-BQ_H0odv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"389-eE9nwH+aelOeYWFi1H06Uk6uI00\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 905,
		"path": "../client/assets/montagem-moveis-thomaz-coelho-araucaria-BQ_H0odv.js"
	},
	"/assets/montagem-moveis-uberaba-curitiba-CjHJhHUM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"358-dnKuw3QmJl1/hrWzjjhB6igEa8k\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 856,
		"path": "../client/assets/montagem-moveis-uberaba-curitiba-CjHJhHUM.js"
	},
	"/assets/montagem-moveis-vargem-grande-pinhais-DaoLCsSx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fc3-sntXQlHiMT2hIqUItNG1qiTURuM\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 4035,
		"path": "../client/assets/montagem-moveis-vargem-grande-pinhais-DaoLCsSx.js"
	},
	"/assets/montagem-moveis-vila-taruma-pinhais-DEGKpDNn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36f-9tgXTIp4+UwRuGA0rJKV2qvJKZ4\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 879,
		"path": "../client/assets/montagem-moveis-vila-taruma-pinhais-DEGKpDNn.js"
	},
	"/assets/montagem-moveis-weissopolis-pinhais-Cmw2nRMx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fbb-lKBIrBiN8pjV4ebOkirAwDlnaiw\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 4027,
		"path": "../client/assets/montagem-moveis-weissopolis-pinhais-Cmw2nRMx.js"
	},
	"/assets/montagem-moveis-xaxim-curitiba--4-rIeGa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1505-ruAIJmYB+W5MmtYXC8jGI2wogCc\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 5381,
		"path": "../client/assets/montagem-moveis-xaxim-curitiba--4-rIeGa.js"
	},
	"/assets/notebook-nao-liga-Deb_m_jt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39f3-TAGKsEv5pYL71StvMsB4bxLQkhk\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 14835,
		"path": "../client/assets/notebook-nao-liga-Deb_m_jt.js"
	},
	"/assets/o-que-e-facilities-BarmNAsg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c-6XCyYERTiWLRltgB8Jyb+nF929g\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 76,
		"path": "../client/assets/o-que-e-facilities-BarmNAsg.js"
	},
	"/assets/orcamento-quiz-BpRKKdZE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4bb0-zer2Jw0Nu50gcGB7GUGESsncUUM\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 19376,
		"path": "../client/assets/orcamento-quiz-BpRKKdZE.js"
	},
	"/assets/ordem-de-servico-JxOOla_E.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"695-LLguTcIsZiogk8BJ780vZZWlP3k\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 1685,
		"path": "../client/assets/ordem-de-servico-JxOOla_E.js"
	},
	"/assets/ordens-servico-MpZpka36.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3075-jPdCRpxSshMopM9ZWS29M4creqc\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 12405,
		"path": "../client/assets/ordens-servico-MpZpka36.js"
	},
	"/assets/organizacao-de-ti-para-pequenos-escritorios-C3G1VS9y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23f1-fYCWUtZxAOqo3JqDH4DQp3OHRu4\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 9201,
		"path": "../client/assets/organizacao-de-ti-para-pequenos-escritorios-C3G1VS9y.js"
	},
	"/assets/os-audit-CFoj7Wvb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1bc9-kV5ePCnT4Z29xwXXzFjGtXgNMSM\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 7113,
		"path": "../client/assets/os-audit-CFoj7Wvb.js"
	},
	"/assets/osStatusPdf-D_soI7kF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d34-B8M5d9W/5YG9aVOZCOmfIYYIhN0\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 3380,
		"path": "../client/assets/osStatusPdf-D_soI7kF.js"
	},
	"/assets/package-check-Cj8HSXqC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1aa-0TIG/RFAS1UK6kwtxR/3IVOAxlc\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 426,
		"path": "../client/assets/package-check-Cj8HSXqC.js"
	},
	"/assets/paintbrush-I8zS01Gu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21b-YMq1wrTV+YcNvM7CS1jCBi1oAv4\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 539,
		"path": "../client/assets/paintbrush-I8zS01Gu.js"
	},
	"/assets/outra-cidade-CtHeCRe_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1913-nkON4FKGXauR2ClRnBQOTaEZv5A\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 6419,
		"path": "../client/assets/outra-cidade-CtHeCRe_.js"
	},
	"/assets/parceiros-CJUfPAyC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23ab-sIJRLBRO8lJDxrkCO96mZsU1YYI\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 9131,
		"path": "../client/assets/parceiros-CJUfPAyC.js"
	},
	"/assets/pencil-Juccfjn5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"114-MVHK4ccm8ZovPSFGqrFK5/Fx7pk\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 276,
		"path": "../client/assets/pencil-Juccfjn5.js"
	},
	"/assets/pasta-termica-BVOcKx87.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38e1-YIMltVa4V7dIf5OIJCMvRVkUdHM\"",
		"mtime": "2026-08-23T06:17:08.242Z",
		"size": 14561,
		"path": "../client/assets/pasta-termica-BVOcKx87.js"
	},
	"/assets/pinhais-D3KR6KUo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-dqai/lTtnvLrL36rPjQt/3R9W3U\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 68,
		"path": "../client/assets/pinhais-D3KR6KUo.js"
	},
	"/assets/pintor-colombo-CkAiarsT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38a-jcfzNa3OIw0gwJLIg1iGlALxsGo\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 906,
		"path": "../client/assets/pintor-colombo-CkAiarsT.js"
	},
	"/assets/pintor-campo-largo-CmaCs3r0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a9-btGMCyp+MeNadAg03ot6hGfKCQk\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 937,
		"path": "../client/assets/pintor-campo-largo-CmaCs3r0.js"
	},
	"/assets/pintor-curitiba-DrZtqOgl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"391-HiVbQ1c2H0RkMdyIoYB55D9mxW0\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 913,
		"path": "../client/assets/pintor-curitiba-DrZtqOgl.js"
	},
	"/assets/pintor-araucaria-DGK_26tQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39c-Tk7Dx8ByyABuEds+Fh1IkFkBdlo\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 924,
		"path": "../client/assets/pintor-araucaria-DGK_26tQ.js"
	},
	"/assets/pillarServices-BoMR5gef.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e057-8qa6xqzX4HIGzxvK/Zj+V5SKP04\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 57431,
		"path": "../client/assets/pillarServices-BoMR5gef.js"
	},
	"/assets/pintor-pinhais-C6kPO733.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38a-0iqVJX35Jv7o6u5yhVJ+CYFKQTw\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 906,
		"path": "../client/assets/pintor-pinhais-C6kPO733.js"
	},
	"/assets/pintor-sao-jose-dos-pinhais-pqKri2_u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c0-AZv0DNg3Xo3V3V2sOfFF9kpTJNg\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 960,
		"path": "../client/assets/pintor-sao-jose-dos-pinhais-pqKri2_u.js"
	},
	"/assets/pintura-DP-cAYZq.jpg": {
		"type": "image/jpeg",
		"etag": "\"4246-E9idBJ9t9TuH/LypNkBdrdu8se0\"",
		"mtime": "2026-08-23T06:17:08.253Z",
		"size": 16966,
		"path": "../client/assets/pintura-DP-cAYZq.jpg"
	},
	"/assets/pintura-DKPq4qoZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44-+TmOI/tv8Z61ZQPckNsBaUU5fhg\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 68,
		"path": "../client/assets/pintura-DKPq4qoZ.js"
	},
	"/assets/piraquara-vfxEuDcg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40f-emLw79kXAy4Af9KjFOYtA47xIJ4\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 1039,
		"path": "../client/assets/piraquara-vfxEuDcg.js"
	},
	"/assets/politica-de-cookies-e-anuncios-9DQokuaX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1909-g/Z5ee9H6sbzsGLY4FX9EacHHhM\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 6409,
		"path": "../client/assets/politica-de-cookies-e-anuncios-9DQokuaX.js"
	},
	"/assets/plus-DPfq4jFJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-bl6Dz3FwdHzxIDqjkUMa4um4SBc\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 153,
		"path": "../client/assets/plus-DPfq4jFJ.js"
	},
	"/assets/politica-de-privacidade-CTaBi2ZC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f8a-5g4yy7ADT8yszNsYnxjZt5BbZFQ\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 8074,
		"path": "../client/assets/politica-de-privacidade-CTaBi2ZC.js"
	},
	"/assets/politica-pecas-do-cliente-B2_Rwfzo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2621-ZivSNcOGd1BomiqG//X3xAVH7DE\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 9761,
		"path": "../client/assets/politica-pecas-do-cliente-B2_Rwfzo.js"
	},
	"/assets/portao-curitiba-CRrtq1I6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b9-t1u7gF2Z6Y/arHh2BKO9TEi679E\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 697,
		"path": "../client/assets/portao-curitiba-CRrtq1I6.js"
	},
	"/assets/power-BQ3R64bT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ad-iGRofPU23UPBCC/agKAoRaYHTlE\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 173,
		"path": "../client/assets/power-BQ3R64bT.js"
	},
	"/assets/precos-CmXkpKHC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13c8-reELWl0xUWcIiOskXTm4aIkxnyQ\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 5064,
		"path": "../client/assets/precos-CmXkpKHC.js"
	},
	"/assets/precos-e-politicas-BNPACesb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"290b-C0bTMxa3xELJHwwD/k19HlsGhtw\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 10507,
		"path": "../client/assets/precos-e-politicas-BNPACesb.js"
	},
	"/assets/printer-CHnJLfDk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13f-8EICi6Dlf14Se3Mbj6gt3mx4viE\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 319,
		"path": "../client/assets/printer-CHnJLfDk.js"
	},
	"/assets/precos-CsRH_ORW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43-Pv8iYWg02bJBQHaaE50vBFsaNHM\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 67,
		"path": "../client/assets/precos-CsRH_ORW.js"
	},
	"/assets/progress-B2rpehNh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"91b-Gkc2j9jRtUnWis3SV5Q2yYdF3yg\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 2331,
		"path": "../client/assets/progress-B2rpehNh.js"
	},
	"/assets/preload-helper-Czpn1I53.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ac-sE+5KsaRXTMfwOfrOATQajMSGV4\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 1196,
		"path": "../client/assets/preload-helper-Czpn1I53.js"
	},
	"/assets/publicidade-B7VgQvPP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"438b-1NlO7b7Jbfw23ikGoAmdsxS7PLI\"",
		"mtime": "2026-08-23T06:17:08.243Z",
		"size": 17291,
		"path": "../client/assets/publicidade-B7VgQvPP.js"
	},
	"/assets/purify.es-BVMDmQta.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"68ba-eN4IIuogHYJkQf/Tocsd/Egdkvc\"",
		"mtime": "2026-08-23T06:17:08.244Z",
		"size": 26810,
		"path": "../client/assets/purify.es-BVMDmQta.js"
	},
	"/assets/quiz-photos-Be9gruIB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f8b-DzyaqvTVUGAYkZJvV8zkiPjVtoE\"",
		"mtime": "2026-08-23T06:17:08.244Z",
		"size": 8075,
		"path": "../client/assets/quiz-photos-Be9gruIB.js"
	},
	"/assets/quiz-vs-modal-Ckm5R2DL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"199e-vu6HUYYK+9ISiSFmYqqqEMb2M7Q\"",
		"mtime": "2026-08-23T06:17:08.244Z",
		"size": 6558,
		"path": "../client/assets/quiz-vs-modal-Ckm5R2DL.js"
	},
	"/assets/qr-code-D6dbmgta.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"28a-AKIPDpv4KmljVFwvJaS/+qHXZhY\"",
		"mtime": "2026-08-23T06:17:08.244Z",
		"size": 650,
		"path": "../client/assets/qr-code-D6dbmgta.js"
	},
	"/assets/quote-DJTYmwnE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"185-YIcKDDcpZD5JIo3axiRXMonfVJA\"",
		"mtime": "2026-08-23T06:17:08.244Z",
		"size": 389,
		"path": "../client/assets/quote-DJTYmwnE.js"
	},
	"/assets/quizUpload-ANGg1qx0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4bc-lDvVBsDk4q5RevTFj/X7d0+diEI\"",
		"mtime": "2026-08-23T06:17:08.244Z",
		"size": 1212,
		"path": "../client/assets/quizUpload-ANGg1qx0.js"
	},
	"/assets/radio-group-BH1uyrDt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1911-ycMSg1rfAj/jxktqRmt3JQYlAZk\"",
		"mtime": "2026-08-23T06:17:08.244Z",
		"size": 6417,
		"path": "../client/assets/radio-group-BH1uyrDt.js"
	},
	"/assets/react-dom-DzXIxXX_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e06-FEx/L2SrLmibNv61H6cxo7Y71lM\"",
		"mtime": "2026-08-23T06:17:08.244Z",
		"size": 3590,
		"path": "../client/assets/react-dom-DzXIxXX_.js"
	},
	"/assets/recuperacao-dados-BvUkjfTB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"236e-2tHXWITBiwqugpjdRmjoNGjXNr0\"",
		"mtime": "2026-08-23T06:17:08.244Z",
		"size": 9070,
		"path": "../client/assets/recuperacao-dados-BvUkjfTB.js"
	},
	"/assets/rede-wifi-Bid2fWnw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"43c8-lKNBew9+hTKLREWuLgW5U+tWd28\"",
		"mtime": "2026-08-23T06:17:08.245Z",
		"size": 17352,
		"path": "../client/assets/rede-wifi-Bid2fWnw.js"
	},
	"/assets/refresh-cw-C4jN5YDt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"141-9M276jeZCzwnGZ5B9cG7a+UTBlA\"",
		"mtime": "2026-08-23T06:17:08.245Z",
		"size": 321,
		"path": "../client/assets/refresh-cw-C4jN5YDt.js"
	},
	"/assets/reparo-iphone-araucaria-CDM-i77T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d0-1VS0tX+/Q0a5lt4uzXsPdhAnHzc\"",
		"mtime": "2026-08-23T06:17:08.245Z",
		"size": 208,
		"path": "../client/assets/reparo-iphone-araucaria-CDM-i77T.js"
	},
	"/assets/refresh-ccw-BPqgbrCo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"141-zerxQl91ir24AjYWbdudm08CoaE\"",
		"mtime": "2026-08-23T06:17:08.245Z",
		"size": 321,
		"path": "../client/assets/refresh-ccw-BPqgbrCo.js"
	},
	"/assets/refrigerator-CJX67Xj_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"103-IkEcRVRkx41cX+ZTxj/6lJd3IBA\"",
		"mtime": "2026-08-23T06:17:08.245Z",
		"size": 259,
		"path": "../client/assets/refrigerator-CJX67Xj_.js"
	},
	"/assets/reparo-iphone-campo-largo-DM6_0Mun.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d3-rAgPiyh4Hg30xbrPuKdm7OLmVXU\"",
		"mtime": "2026-08-23T06:17:08.245Z",
		"size": 211,
		"path": "../client/assets/reparo-iphone-campo-largo-DM6_0Mun.js"
	},
	"/assets/reparo-iphone-colombo-BqziYNVa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cb-FcqK0I11cwDCysbq0Aur87zEDqA\"",
		"mtime": "2026-08-23T06:17:08.245Z",
		"size": 203,
		"path": "../client/assets/reparo-iphone-colombo-BqziYNVa.js"
	},
	"/assets/reparo-iphone-curitiba-Bjyy3iBG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cd-S8U+gW/tbNUcogMDn5SaH2D+ze8\"",
		"mtime": "2026-08-23T06:17:08.245Z",
		"size": 205,
		"path": "../client/assets/reparo-iphone-curitiba-Bjyy3iBG.js"
	},
	"/assets/reparo-iphone-pinhais-CBFQ8Tj8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cb-4gjsBvg4SPfo7tjRWHiWnqMSBzE\"",
		"mtime": "2026-08-23T06:17:08.245Z",
		"size": 203,
		"path": "../client/assets/reparo-iphone-pinhais-CBFQ8Tj8.js"
	},
	"/assets/reparo-iphone-sao-jose-dos-pinhais-8MjOedhU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e7-/YT1I+FWOGgvjbxwZLmDYqaH6LQ\"",
		"mtime": "2026-08-23T06:17:08.245Z",
		"size": 231,
		"path": "../client/assets/reparo-iphone-sao-jose-dos-pinhais-8MjOedhU.js"
	},
	"/assets/reparo-macbook-araucaria-CCbMu8oD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d1-K2Z0c0b+UdnXKmQdte07VAaT9Hs\"",
		"mtime": "2026-08-23T06:17:08.245Z",
		"size": 209,
		"path": "../client/assets/reparo-macbook-araucaria-CCbMu8oD.js"
	},
	"/assets/reparo-macbook-campo-largo-Dk-esRvc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d4-i2Yck7KSsaR6+6/JKQFLad3UYyc\"",
		"mtime": "2026-08-23T06:17:08.245Z",
		"size": 212,
		"path": "../client/assets/reparo-macbook-campo-largo-Dk-esRvc.js"
	},
	"/assets/reparo-macbook-colombo-DXqPoIZo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc-eo36aI5zfj19ANzNOnhNZFI0JQs\"",
		"mtime": "2026-08-23T06:17:08.245Z",
		"size": 204,
		"path": "../client/assets/reparo-macbook-colombo-DXqPoIZo.js"
	},
	"/assets/reparo-macbook-pinhais-BTbmP4ah.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc-Opvgi9sz7/rr4qEtsVGDjyGs10Q\"",
		"mtime": "2026-08-23T06:17:08.246Z",
		"size": 204,
		"path": "../client/assets/reparo-macbook-pinhais-BTbmP4ah.js"
	},
	"/assets/reparo-macbook-curitiba-BtB5_bXp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"52-vKu6ZTY2Me02fv9qejYX7v8k1As\"",
		"mtime": "2026-08-23T06:17:08.245Z",
		"size": 82,
		"path": "../client/assets/reparo-macbook-curitiba-BtB5_bXp.js"
	},
	"/assets/reparo-macbook-sao-jose-dos-pinhais-cBFORZhc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e8-tQT9XaFOijwiDnod9Vg7kXb1U6I\"",
		"mtime": "2026-08-23T06:17:08.246Z",
		"size": 232,
		"path": "../client/assets/reparo-macbook-sao-jose-dos-pinhais-cBFORZhc.js"
	},
	"/assets/reparo-placa-de-video-campo-largo-D6CkEeXp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"db-q9cQE3ATTh6FT3s4nQKqufIjH38\"",
		"mtime": "2026-08-23T06:17:08.246Z",
		"size": 219,
		"path": "../client/assets/reparo-placa-de-video-campo-largo-D6CkEeXp.js"
	},
	"/assets/reparo-placa-de-video-curitiba-DTYZtkiB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d5-eN7+4R9qYXXk+qW7Hvziha6Q4AM\"",
		"mtime": "2026-08-23T06:17:08.246Z",
		"size": 213,
		"path": "../client/assets/reparo-placa-de-video-curitiba-DTYZtkiB.js"
	},
	"/assets/reparo-placa-de-video-pinhais-CzsGxHNf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d3-r7sP8AExIIgZf14x3Xfse32Dq7w\"",
		"mtime": "2026-08-23T06:17:08.246Z",
		"size": 211,
		"path": "../client/assets/reparo-placa-de-video-pinhais-CzsGxHNf.js"
	},
	"/assets/reparo-placa-de-video-colombo-CzCEF7A-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d3-g/P96n7U19SS/eDjYqex2BkZ9IA\"",
		"mtime": "2026-08-23T06:17:08.246Z",
		"size": 211,
		"path": "../client/assets/reparo-placa-de-video-colombo-CzCEF7A-.js"
	},
	"/assets/reparo-placa-de-video-sao-jose-dos-pinhais-pCbIlW6P.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef-jkvkepf99ZhSyE02Kt0w22yaBMg\"",
		"mtime": "2026-08-23T06:17:08.246Z",
		"size": 239,
		"path": "../client/assets/reparo-placa-de-video-sao-jose-dos-pinhais-pCbIlW6P.js"
	},
	"/assets/repeat-CMRW1ydG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"110-tyUWxicbpGTsOWHLLS66mk8/moI\"",
		"mtime": "2026-08-23T06:17:08.246Z",
		"size": 272,
		"path": "../client/assets/repeat-CMRW1ydG.js"
	},
	"/assets/reparo-placa-de-video-BaYXDosv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"417c-wQchAXid1ThlbbKCeSkRb7ampSg\"",
		"mtime": "2026-08-23T06:17:08.246Z",
		"size": 16764,
		"path": "../client/assets/reparo-placa-de-video-BaYXDosv.js"
	},
	"/assets/reviewLink-CR8zJ5ib.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c58-PEwyU9fOLHP/lPOo7vpsOUob2vM\"",
		"mtime": "2026-08-23T06:17:08.247Z",
		"size": 3160,
		"path": "../client/assets/reviewLink-CR8zJ5ib.js"
	},
	"/assets/reparo-placa-de-video-araucaria-BBWPFdrH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d8-EP1Kt/n99B/cBwkjs4ci+kDdM7k\"",
		"mtime": "2026-08-23T06:17:08.246Z",
		"size": 216,
		"path": "../client/assets/reparo-placa-de-video-araucaria-BBWPFdrH.js"
	},
	"/assets/rolldown-runtime-hePW80VL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cc-fA8td6k29UVF6JoPfhOPkceTK1M\"",
		"mtime": "2026-08-23T06:17:08.247Z",
		"size": 716,
		"path": "../client/assets/rolldown-runtime-hePW80VL.js"
	},
	"/assets/rotate-ccw-BqvT4O4b.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c8-NNsS+hNacqcSx8yjaaCrTCAwe20\"",
		"mtime": "2026-08-23T06:17:08.247Z",
		"size": 200,
		"path": "../client/assets/rotate-ccw-BqvT4O4b.js"
	},
	"/assets/router-compat-DMBB7_QF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"65d9-qQitrpIVCVmHcotdPCetpcUeALw\"",
		"mtime": "2026-08-23T06:17:08.247Z",
		"size": 26073,
		"path": "../client/assets/router-compat-DMBB7_QF.js"
	},
	"/assets/routes-DGvnmoGZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42-zIpWGtn2iEuvEfymA9XEX3CzqtA\"",
		"mtime": "2026-08-23T06:17:08.247Z",
		"size": 66,
		"path": "../client/assets/routes-DGvnmoGZ.js"
	},
	"/assets/routesManifest-WFZ0UCVV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c97a-/GpNIIrUaNgXv5NK02hgEKk8eCs\"",
		"mtime": "2026-08-23T06:17:08.247Z",
		"size": 51578,
		"path": "../client/assets/routesManifest-WFZ0UCVV.js"
	},
	"/assets/runtime-errors-D_EGppTX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13a8-zak2uqBk4xby4kLDCvQvKAUtEgg\"",
		"mtime": "2026-08-23T06:17:08.247Z",
		"size": 5032,
		"path": "../client/assets/runtime-errors-D_EGppTX.js"
	},
	"/assets/santa-felicidade-curitiba-D1Boun2w.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cb-G+U+SPhptCOye5A6CxCAsjP/ICE\"",
		"mtime": "2026-08-23T06:17:08.247Z",
		"size": 715,
		"path": "../client/assets/santa-felicidade-curitiba-D1Boun2w.js"
	},
	"/assets/sao-jose-dos-pinhais-B33EDoN-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e-Gn9Tl2ltW4Pu2qJ5h2+xCBFT5M8\"",
		"mtime": "2026-08-23T06:17:08.247Z",
		"size": 78,
		"path": "../client/assets/sao-jose-dos-pinhais-B33EDoN-.js"
	},
	"/assets/save-zysGQ9Y7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"147-1AJBUC6Y0p73uoTiZjNkjtwFZkw\"",
		"mtime": "2026-08-23T06:17:08.247Z",
		"size": 327,
		"path": "../client/assets/save-zysGQ9Y7.js"
	},
	"/assets/scale-B44a26RK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14c-0+A0660Lhdt/kZU7les/+eoqDFw\"",
		"mtime": "2026-08-23T06:17:08.247Z",
		"size": 332,
		"path": "../client/assets/scale-B44a26RK.js"
	},
	"/assets/seguranca-dos-dados-DqDpfjMq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"610d-P2vUY3apn5DRml9U/aAnH9WielA\"",
		"mtime": "2026-08-23T06:17:08.247Z",
		"size": 24845,
		"path": "../client/assets/seguranca-dos-dados-DqDpfjMq.js"
	},
	"/assets/select-CJo5P2Ls.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"572e-6b/4zXd3kIOttjiAShhiwAchhZs\"",
		"mtime": "2026-08-23T06:17:08.247Z",
		"size": 22318,
		"path": "../client/assets/select-CJo5P2Ls.js"
	},
	"/assets/send-CAuELm9R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"122-MwmHBVh2aSrD49MT+818KulF/XU\"",
		"mtime": "2026-08-23T06:17:08.247Z",
		"size": 290,
		"path": "../client/assets/send-CAuELm9R.js"
	},
	"/assets/seo-Xmk0MaVj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a895-nCPJsPedtTLt9QlgeyxpunwQwP0\"",
		"mtime": "2026-08-23T06:17:08.247Z",
		"size": 43157,
		"path": "../client/assets/seo-Xmk0MaVj.js"
	},
	"/assets/seo-status-C5gapty9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5c06-hX8DVXGoH1T2j0qCZ1LSyS/IH94\"",
		"mtime": "2026-08-23T06:17:08.247Z",
		"size": 23558,
		"path": "../client/assets/seo-status-C5gapty9.js"
	},
	"/assets/servicePriceCatalog-DV8lLuc2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"376c-vn7AodvrsClbzpMTTDBG3HGUCI4\"",
		"mtime": "2026-08-23T06:17:08.248Z",
		"size": 14188,
		"path": "../client/assets/servicePriceCatalog-DV8lLuc2.js"
	},
	"/assets/serviceCityFaqs-rTUFIiXn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"908-jn4ol2c5PjXHD28Gux2jHFXJ05w\"",
		"mtime": "2026-08-23T06:17:08.248Z",
		"size": 2312,
		"path": "../client/assets/serviceCityFaqs-rTUFIiXn.js"
	},
	"/assets/serviceStartingCopy-BSresvod.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"817-97fJjvG8UnZZRS+qgkKGGZmaCU4\"",
		"mtime": "2026-08-23T06:17:08.248Z",
		"size": 2071,
		"path": "../client/assets/serviceStartingCopy-BSresvod.js"
	},
	"/assets/servicoEnrichment-P02zGoZu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"392e-u10Wp7hQZK7KzgJRmlPm4POnE1s\"",
		"mtime": "2026-08-23T06:17:08.248Z",
		"size": 14638,
		"path": "../client/assets/servicoEnrichment-P02zGoZu.js"
	},
	"/assets/servicos-B3DtYicv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45-iKIKR3OCkLLPe3gV5Fcg24xzK3I\"",
		"mtime": "2026-08-23T06:17:08.248Z",
		"size": 69,
		"path": "../client/assets/servicos-B3DtYicv.js"
	},
	"/assets/share-2-DfdxMcyJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"165-tdNL8G1PlwzYG0Apbs8NZTLQu/U\"",
		"mtime": "2026-08-23T06:17:08.248Z",
		"size": 357,
		"path": "../client/assets/share-2-DfdxMcyJ.js"
	},
	"/assets/settings-CUQX4ibg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e7-c6Hi7TlxKI3l2XgU4g6uUhbtd9o\"",
		"mtime": "2026-08-23T06:17:08.248Z",
		"size": 487,
		"path": "../client/assets/settings-CUQX4ibg.js"
	},
	"/assets/shield-alert-CRSnUvDJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"161-VBij+39LF8BYdjD6/tKTh05Cjx0\"",
		"mtime": "2026-08-23T06:17:08.248Z",
		"size": 353,
		"path": "../client/assets/shield-alert-CRSnUvDJ.js"
	},
	"/assets/sitemap-status-BTEorm2d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"54-xKt17IuA+8/OpCRJ8y7wrccPWq8\"",
		"mtime": "2026-08-23T06:17:08.248Z",
		"size": 84,
		"path": "../client/assets/sitemap-status-BTEorm2d.js"
	},
	"/assets/sitemap-status-wRPO0d9T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"54-xKt17IuA+8/OpCRJ8y7wrccPWq8\"",
		"mtime": "2026-08-23T06:17:08.248Z",
		"size": 84,
		"path": "../client/assets/sitemap-status-wRPO0d9T.js"
	},
	"/assets/smartphone-RFDGTkKw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c5-l9TLrhskBCvv9ZRzfGaP208/9jk\"",
		"mtime": "2026-08-23T06:17:08.248Z",
		"size": 197,
		"path": "../client/assets/smartphone-RFDGTkKw.js"
	},
	"/assets/sobre-C-Y8P1Zz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ce0-4/UkItfMbuwU96N9wCOj8BxuIfw\"",
		"mtime": "2026-08-23T06:17:08.248Z",
		"size": 7392,
		"path": "../client/assets/sobre-C-Y8P1Zz.js"
	},
	"/assets/sobre-cftv-DOsASzmf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e98-pRvMP4jwfmnPliQf9EDC/q+MFrA\"",
		"mtime": "2026-08-23T06:17:08.248Z",
		"size": 3736,
		"path": "../client/assets/sobre-cftv-DOsASzmf.js"
	},
	"/assets/sobre-assistencia-tecnica-7mV2D-m0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fed-Rr6pLooAoBTY0wIrGQVmr+eOJxA\"",
		"mtime": "2026-08-23T06:17:08.248Z",
		"size": 4077,
		"path": "../client/assets/sobre-assistencia-tecnica-7mV2D-m0.js"
	},
	"/assets/sobre-eletrica-DstFsllp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f58-Z/Rr5wqfVp7s6ZfxquakEKjoooY\"",
		"mtime": "2026-08-23T06:17:08.248Z",
		"size": 3928,
		"path": "../client/assets/sobre-eletrica-DstFsllp.js"
	},
	"/assets/sobre-marido-de-aluguel-BIjy47EH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"db0-zhtuUVt88ihhj645GcdxWrs2dT0\"",
		"mtime": "2026-08-23T06:17:08.249Z",
		"size": 3504,
		"path": "../client/assets/sobre-marido-de-aluguel-BIjy47EH.js"
	},
	"/assets/sobre-hidraulica-tzgbbYZ3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e67-1U9MtlMPbBsVgndBkDl1Cw6aRis\"",
		"mtime": "2026-08-23T06:17:08.248Z",
		"size": 3687,
		"path": "../client/assets/sobre-hidraulica-tzgbbYZ3.js"
	},
	"/assets/sobre-pintura-C9tJd26G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"db0-Sr4m42pwjonvinWJqOojeN4+2ow\"",
		"mtime": "2026-08-23T06:17:08.249Z",
		"size": 3504,
		"path": "../client/assets/sobre-pintura-C9tJd26G.js"
	},
	"/assets/sobre-informatica-DSYJ0NSZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa7-R/gNFwUeseIDOMNVlPXnni86CRo\"",
		"mtime": "2026-08-23T06:17:08.248Z",
		"size": 4007,
		"path": "../client/assets/sobre-informatica-DSYJ0NSZ.js"
	},
	"/assets/social-debug-d2_s1RZl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"169c-VBcoYJ4XMR3Z1Di7sneaASbavdk\"",
		"mtime": "2026-08-23T06:17:08.249Z",
		"size": 5788,
		"path": "../client/assets/social-debug-d2_s1RZl.js"
	},
	"/assets/star-eZN0kLzH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d8-aHZVZ94JrB4JlE/WEst3hrUl/fI\"",
		"mtime": "2026-08-23T06:17:08.249Z",
		"size": 472,
		"path": "../client/assets/star-eZN0kLzH.js"
	},
	"/assets/solicitacoes-BTCNxs4W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2f08-xyrbGIKnE+Yu6LP7yoNPimHpXLA\"",
		"mtime": "2026-08-23T06:17:08.249Z",
		"size": 12040,
		"path": "../client/assets/solicitacoes-BTCNxs4W.js"
	},
	"/assets/status-anuncios-CXm7uUZP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15f0-grNw5B0MvxKiiYJ6n2C42YSoSJI\"",
		"mtime": "2026-08-23T06:17:08.249Z",
		"size": 5616,
		"path": "../client/assets/status-anuncios-CXm7uUZP.js"
	},
	"/assets/status-os-Cpf7OG46.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4040-NziA/t1L0yjLG8HA4gw9Y5pKJEg\"",
		"mtime": "2026-08-23T06:17:08.249Z",
		"size": 16448,
		"path": "../client/assets/status-os-Cpf7OG46.js"
	},
	"/assets/storage-audit-Dr6cYwSr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fa0-BKSRr9j67RrShvlY/dn7FtKQOyo\"",
		"mtime": "2026-08-23T06:17:08.249Z",
		"size": 4e3,
		"path": "../client/assets/storage-audit-Dr6cYwSr.js"
	},
	"/assets/styles-D09GhM06.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"28d41-cRzz5R+1dh82RTCvP+5sPj70r5w\"",
		"mtime": "2026-08-23T06:17:08.253Z",
		"size": 167233,
		"path": "../client/assets/styles-D09GhM06.css"
	},
	"/assets/suporte-tecnico-BOOdAFwu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4129-HvAqSOgdnGEtN7qW+FBXWcjTU1A\"",
		"mtime": "2026-08-23T06:17:08.249Z",
		"size": 16681,
		"path": "../client/assets/suporte-tecnico-BOOdAFwu.js"
	},
	"/assets/switch-bhK82RpS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1120-LwCdj3Erl/zVXEUCfSgt6fiUqXc\"",
		"mtime": "2026-08-23T06:17:08.249Z",
		"size": 4384,
		"path": "../client/assets/switch-bhK82RpS.js"
	},
	"/assets/table-Db4NgilB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"64c-QEfvkNIFnaZlqkEkWeNn1p6RiHE\"",
		"mtime": "2026-08-23T06:17:08.249Z",
		"size": 1612,
		"path": "../client/assets/table-Db4NgilB.js"
	},
	"/assets/tabs-DAN0jKLt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e66-MhLbf3HiSS4GQLgth2n+C8AF+KM\"",
		"mtime": "2026-08-23T06:17:08.249Z",
		"size": 3686,
		"path": "../client/assets/tabs-DAN0jKLt.js"
	},
	"/assets/tabela-de-precos-DkJSafZc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"49-aU2MpHpAzA9+e0NeS9j7vDTkVC0\"",
		"mtime": "2026-08-23T06:17:08.249Z",
		"size": 73,
		"path": "../client/assets/tabela-de-precos-DkJSafZc.js"
	},
	"/assets/tecnicos-CKvcrNNE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1100-J24xBVxRfkW8eJXo6mmerQTMHEQ\"",
		"mtime": "2026-08-23T06:17:08.249Z",
		"size": 4352,
		"path": "../client/assets/tecnicos-CKvcrNNE.js"
	},
	"/assets/tecnicosCategories-BJi9LVV9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42de-jk2CJ9jXHl7ziehLc4041yuo5Bo\"",
		"mtime": "2026-08-23T06:17:08.249Z",
		"size": 17118,
		"path": "../client/assets/tecnicosCategories-BJi9LVV9.js"
	},
	"/assets/termos-eletronicos-e-informatica-gnOQCqH4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2561-Qy56u2qydQEaeqBYVo2QctrJQ9Q\"",
		"mtime": "2026-08-23T06:17:08.249Z",
		"size": 9569,
		"path": "../client/assets/termos-eletronicos-e-informatica-gnOQCqH4.js"
	},
	"/assets/termos-orcamento-pre-aprovado-DfuGdawv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58a8-fVXMdT9MgCdM3k32vH6b6RgJUdE\"",
		"mtime": "2026-08-23T06:17:08.250Z",
		"size": 22696,
		"path": "../client/assets/termos-orcamento-pre-aprovado-DfuGdawv.js"
	},
	"/assets/termos-de-uso-D1hOKpuT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1df4-7B7EZXOPSvM7FFICGoqa3jzMqRs\"",
		"mtime": "2026-08-23T06:17:08.249Z",
		"size": 7668,
		"path": "../client/assets/termos-de-uso-D1hOKpuT.js"
	},
	"/assets/textarea-DzZIYIfK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"250-M68oCyJ+ojcRm4EZFbQRWpBWc7c\"",
		"mtime": "2026-08-23T06:17:08.250Z",
		"size": 592,
		"path": "../client/assets/textarea-DzZIYIfK.js"
	},
	"/assets/trackB2B-CI4HcV_K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bb-NOg7T2czEFPWJSPnTNj7k1T5jlU\"",
		"mtime": "2026-08-23T06:17:08.250Z",
		"size": 699,
		"path": "../client/assets/trackB2B-CI4HcV_K.js"
	},
	"/assets/trash-2-C4Yh15xY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"148-UrEBe7UUgWlScN/6ayA5NKtd2S0\"",
		"mtime": "2026-08-23T06:17:08.251Z",
		"size": 328,
		"path": "../client/assets/trash-2-C4Yh15xY.js"
	},
	"/assets/track-DP65AjYY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d03-FRNX35YEoZUXe1g4rWgZxCm11cY\"",
		"mtime": "2026-08-23T06:17:08.250Z",
		"size": 7427,
		"path": "../client/assets/track-DP65AjYY.js"
	},
	"/assets/triagem-DNUvkBjM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29ea-8+3Tn9BYMGxGjI7xpGph6vHA1Zw\"",
		"mtime": "2026-08-23T06:17:08.251Z",
		"size": 10730,
		"path": "../client/assets/triagem-DNUvkBjM.js"
	},
	"/assets/triagem-preview-CP-ZXhzn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6322-ymLb+mYg3nD9JkNfaXNbkuC6e4c\"",
		"mtime": "2026-08-23T06:17:08.251Z",
		"size": 25378,
		"path": "../client/assets/triagem-preview-CP-ZXhzn.js"
	},
	"/assets/triagemMessage-B8v9GEgU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"97e-kGBpc9A2K1t99f4fdC1FRIgQ2wU\"",
		"mtime": "2026-08-23T06:17:08.251Z",
		"size": 2430,
		"path": "../client/assets/triagemMessage-B8v9GEgU.js"
	},
	"/assets/triangle-alert-DUuOWzrj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"109-3rbOYeCLYx0VQrLb8yndKROcWlA\"",
		"mtime": "2026-08-23T06:17:08.251Z",
		"size": 265,
		"path": "../client/assets/triangle-alert-DUuOWzrj.js"
	},
	"/assets/troca-display-tv-curitiba-CrzpW7Wp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"55-VcxcfpUQLbX0OC552Fl+zUaelro\"",
		"mtime": "2026-08-23T06:17:08.251Z",
		"size": 85,
		"path": "../client/assets/troca-display-tv-curitiba-CrzpW7Wp.js"
	},
	"/assets/troca-tela-tv-colombo-DbxBwdqG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-M/dPNEPKhCB40LHZbqioG2FWPaQ\"",
		"mtime": "2026-08-23T06:17:08.251Z",
		"size": 83,
		"path": "../client/assets/troca-tela-tv-colombo-DbxBwdqG.js"
	},
	"/assets/troca-hd-ssd-videogame-BRHiVMCo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-HbRd8bKZzq/YeLAuQvParRa4O00\"",
		"mtime": "2026-08-23T06:17:08.251Z",
		"size": 83,
		"path": "../client/assets/troca-hd-ssd-videogame-BRHiVMCo.js"
	},
	"/assets/troca-tela-tv-curitiba-CrzpW7Wp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"55-VcxcfpUQLbX0OC552Fl+zUaelro\"",
		"mtime": "2026-08-23T06:17:08.251Z",
		"size": 85,
		"path": "../client/assets/troca-tela-tv-curitiba-CrzpW7Wp.js"
	},
	"/assets/troca-tela-tv-sao-jose-dos-pinhais-DbxBwdqG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-M/dPNEPKhCB40LHZbqioG2FWPaQ\"",
		"mtime": "2026-08-23T06:17:08.251Z",
		"size": 83,
		"path": "../client/assets/troca-tela-tv-sao-jose-dos-pinhais-DbxBwdqG.js"
	},
	"/assets/troca-tela-tv-pinhais-DbxBwdqG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-M/dPNEPKhCB40LHZbqioG2FWPaQ\"",
		"mtime": "2026-08-23T06:17:08.251Z",
		"size": 83,
		"path": "../client/assets/troca-tela-tv-pinhais-DbxBwdqG.js"
	},
	"/assets/truck-BLn56NCf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"196-6KjlmcVDy94YZl44nfuAYOd3zQk\"",
		"mtime": "2026-08-23T06:17:08.251Z",
		"size": 406,
		"path": "../client/assets/truck-BLn56NCf.js"
	},
	"/assets/tv-smart-bancada-ZX-XNzFA.jpg": {
		"type": "image/jpeg",
		"etag": "\"114fc-Erf8LH7V+rOlEa5s6HERjn6ylAU\"",
		"mtime": "2026-08-23T06:17:08.253Z",
		"size": 70908,
		"path": "../client/assets/tv-smart-bancada-ZX-XNzFA.jpg"
	},
	"/assets/tv-smart-curitiba-DnaFe8vF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"59-YNAUJEc2ONQUZvn+wbMjQRlegw4\"",
		"mtime": "2026-08-23T06:17:08.251Z",
		"size": 89,
		"path": "../client/assets/tv-smart-curitiba-DnaFe8vF.js"
	},
	"/assets/tv-troca-tela-DatspfuL.jpg": {
		"type": "image/jpeg",
		"etag": "\"fe37-iciRzCqt8GtL4N43QJZWZyVqaLw\"",
		"mtime": "2026-08-23T06:17:08.254Z",
		"size": 65079,
		"path": "../client/assets/tv-troca-tela-DatspfuL.jpg"
	},
	"/assets/tvSmartFaqs-BYQcngGW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"695-uQYTcGHDklPZnZa0FPyoul1QJSc\"",
		"mtime": "2026-08-23T06:17:08.251Z",
		"size": 1685,
		"path": "../client/assets/tvSmartFaqs-BYQcngGW.js"
	},
	"/assets/typeof-B5XbjTb1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10f-yPXEOGyFHb1Ws7OoWyWNEEBz4mQ\"",
		"mtime": "2026-08-23T06:17:08.251Z",
		"size": 271,
		"path": "../client/assets/typeof-B5XbjTb1.js"
	},
	"/assets/tv-smart-ferramentas-H02wO9eu.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a317-OHGoXUtU/Cpo4KtOPi/RyX4LjUY\"",
		"mtime": "2026-08-23T06:17:08.254Z",
		"size": 107287,
		"path": "../client/assets/tv-smart-ferramentas-H02wO9eu.jpg"
	},
	"/assets/tvServicoContent-CbRC4qCj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3fe4-sxWU6s4Sjzyzti7K/gqx3I+qg8w\"",
		"mtime": "2026-08-23T06:17:08.251Z",
		"size": 16356,
		"path": "../client/assets/tvServicoContent-CbRC4qCj.js"
	},
	"/assets/upgrade-hardware-D_3bWWPe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21e1-XZbeExErnnF5JG1YKjmrTDLQCS8\"",
		"mtime": "2026-08-23T06:17:08.251Z",
		"size": 8673,
		"path": "../client/assets/upgrade-hardware-D_3bWWPe.js"
	},
	"/assets/types-CabHi02A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dce2-ww03kUmNL++7M7apd/kGnBp+uPU\"",
		"mtime": "2026-08-23T06:17:08.251Z",
		"size": 56546,
		"path": "../client/assets/types-CabHi02A.js"
	},
	"/assets/upgrade-ssd-videogame-BRHiVMCo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-HbRd8bKZzq/YeLAuQvParRa4O00\"",
		"mtime": "2026-08-23T06:17:08.252Z",
		"size": 83,
		"path": "../client/assets/upgrade-ssd-videogame-BRHiVMCo.js"
	},
	"/assets/upload-CB1ak7LE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e6-tIxvgGBAWMXfR28le9Us1Dn70ko\"",
		"mtime": "2026-08-23T06:17:08.252Z",
		"size": 230,
		"path": "../client/assets/upload-CB1ak7LE.js"
	},
	"/assets/user-check-CwQypTep.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f3-9Y+2UgaA2KjWZn2nRpVq29RWnTU\"",
		"mtime": "2026-08-23T06:17:08.252Z",
		"size": 243,
		"path": "../client/assets/user-check-CwQypTep.js"
	},
	"/assets/urgencyWindow-BG7uqy0u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d9-Ii37BU6toXszAaOHwqc9E3YOvA8\"",
		"mtime": "2026-08-23T06:17:08.252Z",
		"size": 217,
		"path": "../client/assets/urgencyWindow-BG7uqy0u.js"
	},
	"/assets/userLocation-Bf5g9NQY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d5d-yaVh+ykHFdUtiL2iqOn2LQIagjs\"",
		"mtime": "2026-08-23T06:17:08.252Z",
		"size": 3421,
		"path": "../client/assets/userLocation-Bf5g9NQY.js"
	},
	"/assets/utils-pd4cSVW-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7621-YRbOaB1AlYFikB6ccbhOxoqRXCM\"",
		"mtime": "2026-08-23T06:17:08.252Z",
		"size": 30241,
		"path": "../client/assets/utils-pd4cSVW-.js"
	},
	"/assets/verificar-CE2yGDAs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30f1-Ms62qOlMHOJMGkMuIMnt5EFelQo\"",
		"mtime": "2026-08-23T06:17:08.252Z",
		"size": 12529,
		"path": "../client/assets/verificar-CE2yGDAs.js"
	},
	"/assets/wallet-CIRF0sYP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11e-aOEnJ7er3pCLAjNMnYtltcSysF0\"",
		"mtime": "2026-08-23T06:17:08.252Z",
		"size": 286,
		"path": "../client/assets/wallet-CIRF0sYP.js"
	},
	"/assets/washing-machine-BxOS6vKa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15c-FQLm1PjPvxvYpezpdnI29g3tsZA\"",
		"mtime": "2026-08-23T06:17:08.252Z",
		"size": 348,
		"path": "../client/assets/washing-machine-BxOS6vKa.js"
	},
	"/assets/web-vitals-BlA9k_sz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2152-b6jVIeRVBe/JpKV+hXUN3DfYS+c\"",
		"mtime": "2026-08-23T06:17:08.252Z",
		"size": 8530,
		"path": "../client/assets/web-vitals-BlA9k_sz.js"
	},
	"/assets/whatsappB2B-sRXpZUEj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c9-DVqGmsrBOaoKyjeT2LOR4H7M5qQ\"",
		"mtime": "2026-08-23T06:17:08.252Z",
		"size": 1225,
		"path": "../client/assets/whatsappB2B-sRXpZUEj.js"
	},
	"/assets/whatsappTemplates-CXEbB2uL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6f5-T30yK+42fFJ0Qn6Rar+frhtQANs\"",
		"mtime": "2026-08-23T06:17:08.252Z",
		"size": 1781,
		"path": "../client/assets/whatsappTemplates-CXEbB2uL.js"
	},
	"/assets/wifi-D7Z_tGYQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"118-kKRoX1fdRnHNaWmJVvoXOhuoOZ0\"",
		"mtime": "2026-08-23T06:17:08.252Z",
		"size": 280,
		"path": "../client/assets/wifi-D7Z_tGYQ.js"
	},
	"/assets/wifi-mesh-instalacao-CJWLr8Xu.jpg": {
		"type": "image/jpeg",
		"etag": "\"10a05-m+tADLvPuO/7jKbujXhvqNClajE\"",
		"mtime": "2026-08-23T06:17:08.254Z",
		"size": 68101,
		"path": "../client/assets/wifi-mesh-instalacao-CJWLr8Xu.jpg"
	},
	"/assets/x-BseqGY2W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9a-qJpDqJ+m5SEwIYtGzCYyYTNylc8\"",
		"mtime": "2026-08-23T06:17:08.252Z",
		"size": 154,
		"path": "../client/assets/x-BseqGY2W.js"
	},
	"/assets/xaxim-curitiba-BPAGDCyA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b2-/FDBZGmyRIMoEVWPnwAsOfZtYeU\"",
		"mtime": "2026-08-23T06:17:08.252Z",
		"size": 690,
		"path": "../client/assets/xaxim-curitiba-BPAGDCyA.js"
	},
	"/assets/zeladoria-predial-curitiba-CeThA-PJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"55-xYiEt0pSYyMjfJdd2TYGCWGGNKI\"",
		"mtime": "2026-08-23T06:17:08.252Z",
		"size": 85,
		"path": "../client/assets/zeladoria-predial-curitiba-CeThA-PJ.js"
	},
	"/fonts/inter-latin-400-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"5c70-aPZFxrb/EuJcVLE9TtEZ5jHcuyY\"",
		"mtime": "2026-08-23T06:17:11.102Z",
		"size": 23664,
		"path": "../client/fonts/inter-latin-400-normal.woff2"
	},
	"/fonts/inter-latin-500-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"5ed0-a2bHQb+Lw84kivBLIFGmSKODkdY\"",
		"mtime": "2026-08-23T06:17:11.109Z",
		"size": 24272,
		"path": "../client/fonts/inter-latin-500-normal.woff2"
	},
	"/fonts/montserrat-latin-600-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"4900-pPZKuKD6IaC1RRHFZpX9X1KzhMA\"",
		"mtime": "2026-08-23T06:17:11.111Z",
		"size": 18688,
		"path": "../client/fonts/montserrat-latin-600-normal.woff2"
	},
	"/icons/apple-splash-1179-2556.png": {
		"type": "image/png",
		"etag": "\"25e97-LPolVNW5kVzdWivZrE0Ta+0lzbU\"",
		"mtime": "2026-08-23T06:17:11.108Z",
		"size": 155287,
		"path": "../client/icons/apple-splash-1179-2556.png"
	},
	"/fonts/montserrat-latin-700-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"4988-rl2hXWaG6Hb2HUuUr3afIuZcBtU\"",
		"mtime": "2026-08-23T06:17:11.110Z",
		"size": 18824,
		"path": "../client/fonts/montserrat-latin-700-normal.woff2"
	},
	"/icons/apple-splash-1125-2436.png": {
		"type": "image/png",
		"etag": "\"22ee8-nNWgtW/KaEqWT17jDnrWohv978Q\"",
		"mtime": "2026-08-23T06:17:11.101Z",
		"size": 143080,
		"path": "../client/icons/apple-splash-1125-2436.png"
	},
	"/icons/apple-splash-1242-2688.png": {
		"type": "image/png",
		"etag": "\"2a203-yA1Kgn+yyvm4pH0bMrtbPhravuk\"",
		"mtime": "2026-08-23T06:17:11.108Z",
		"size": 172547,
		"path": "../client/icons/apple-splash-1242-2688.png"
	},
	"/icons/apple-splash-1170-2532.png": {
		"type": "image/png",
		"etag": "\"254bf-weUyykR8wZW7ZiJvvEiaUGsq/No\"",
		"mtime": "2026-08-23T06:17:11.108Z",
		"size": 152767,
		"path": "../client/icons/apple-splash-1170-2532.png"
	},
	"/icons/apple-splash-1284-2778.png": {
		"type": "image/png",
		"etag": "\"2ccd4-Yjsq8NlkgB+gMV63uoQyluGoHHQ\"",
		"mtime": "2026-08-23T06:17:11.108Z",
		"size": 183508,
		"path": "../client/icons/apple-splash-1284-2778.png"
	},
	"/icons/apple-splash-1290-2796.png": {
		"type": "image/png",
		"etag": "\"2d205-2IBpXuYQTvsOon6dlmezSToeFk4\"",
		"mtime": "2026-08-23T06:17:11.108Z",
		"size": 184837,
		"path": "../client/icons/apple-splash-1290-2796.png"
	},
	"/icons/apple-splash-1668-2388.png": {
		"type": "image/png",
		"etag": "\"48761-rs1FfqPIzPTHQXBbVbiSrdfYbfk\"",
		"mtime": "2026-08-23T06:17:11.109Z",
		"size": 296801,
		"path": "../client/icons/apple-splash-1668-2388.png"
	},
	"/fonts/montserrat-latin-400-normal.woff2": {
		"type": "font/woff2",
		"etag": "\"495c-biZYrXPdoYPU+il5gJpzoMKdIck\"",
		"mtime": "2026-08-23T06:17:11.109Z",
		"size": 18780,
		"path": "../client/fonts/montserrat-latin-400-normal.woff2"
	},
	"/icons/apple-splash-1536-2048.png": {
		"type": "image/png",
		"etag": "\"3e151-84nLakzCsR7FoON+pukHrmGgbYU\"",
		"mtime": "2026-08-23T06:17:11.110Z",
		"size": 254289,
		"path": "../client/icons/apple-splash-1536-2048.png"
	},
	"/icons/apple-splash-750-1334.png": {
		"type": "image/png",
		"etag": "\"f9db-lk/eDtQIKqo7HZ6v28wYMqszlbM\"",
		"mtime": "2026-08-23T06:17:11.109Z",
		"size": 63963,
		"path": "../client/icons/apple-splash-750-1334.png"
	},
	"/icons/apple-splash-2048-2732.png": {
		"type": "image/png",
		"etag": "\"66509-h0CUQhU+jfq4XVK00enYN3eGvaA\"",
		"mtime": "2026-08-23T06:17:11.110Z",
		"size": 419081,
		"path": "../client/icons/apple-splash-2048-2732.png"
	},
	"/icons/apple-splash-828-1792.png": {
		"type": "image/png",
		"etag": "\"14127-joHyLUOZiz1JCxSenhknJXQhhDM\"",
		"mtime": "2026-08-23T06:17:11.109Z",
		"size": 82215,
		"path": "../client/icons/apple-splash-828-1792.png"
	},
	"/icons/apple-touch-icon-120.png": {
		"type": "image/png",
		"etag": "\"30fd-1+ipUT+1MWWRPAIQFoUSiv0iXhE\"",
		"mtime": "2026-08-23T06:17:11.109Z",
		"size": 12541,
		"path": "../client/icons/apple-touch-icon-120.png"
	},
	"/icons/apple-touch-icon-152.png": {
		"type": "image/png",
		"etag": "\"4bc0-8o0/N+vmwqG+xbWKCMKklkO2Ij0\"",
		"mtime": "2026-08-23T06:17:11.109Z",
		"size": 19392,
		"path": "../client/icons/apple-touch-icon-152.png"
	},
	"/icons/apple-touch-icon-167.png": {
		"type": "image/png",
		"etag": "\"5aef-qpAOGqJ7jbzDLjJ1wTLqzuNwq8o\"",
		"mtime": "2026-08-23T06:17:11.109Z",
		"size": 23279,
		"path": "../client/icons/apple-touch-icon-167.png"
	},
	"/icons/apple-touch-icon-180.png": {
		"type": "image/png",
		"etag": "\"684c-dXMro/AUNJON17QdpCExjHasQOc\"",
		"mtime": "2026-08-23T06:17:11.109Z",
		"size": 26700,
		"path": "../client/icons/apple-touch-icon-180.png"
	},
	"/icons/icon-192.png": {
		"type": "image/png",
		"etag": "\"7605-yJxZx/T3vKutWwhxfsLmWMdcWbg\"",
		"mtime": "2026-08-23T06:17:11.109Z",
		"size": 30213,
		"path": "../client/icons/icon-192.png"
	},
	"/icons/icon-512.png": {
		"type": "image/png",
		"etag": "\"35787-3IXQ1qXlwjqlXWYmhi4qfSHpXLk\"",
		"mtime": "2026-08-23T06:17:11.109Z",
		"size": 219015,
		"path": "../client/icons/icon-512.png"
	},
	"/icons/icon-maskable-192.png": {
		"type": "image/png",
		"etag": "\"40f4-xBlMVBO1UCSnMhyh5X7cZfXrlW4\"",
		"mtime": "2026-08-23T06:17:11.109Z",
		"size": 16628,
		"path": "../client/icons/icon-maskable-192.png"
	},
	"/icons/icon-maskable-512.png": {
		"type": "image/png",
		"etag": "\"1cabe-7omJ+8rY5JB+CumQij3qcju6xus\"",
		"mtime": "2026-08-23T06:17:11.109Z",
		"size": 117438,
		"path": "../client/icons/icon-maskable-512.png"
	},
	"/relatorios/ads-seo-status.json": {
		"type": "application/json",
		"etag": "\"449-LxKyCmPUnFdsCK8WUep+JAk8VX4\"",
		"mtime": "2026-08-23T06:17:11.101Z",
		"size": 1097,
		"path": "../client/relatorios/ads-seo-status.json"
	},
	"/relatorios/faq-parity.csv": {
		"type": "text/csv; charset=utf-8",
		"etag": "\"234c-Lxwo/3s2XeImpNrsDqCfyNk4KIM\"",
		"mtime": "2026-08-23T06:17:11.110Z",
		"size": 9036,
		"path": "../client/relatorios/faq-parity.csv"
	},
	"/relatorios/indexabilidade.json": {
		"type": "application/json",
		"etag": "\"2353f-dQgs/VrnvNaJZFdX+M5hag4WaF4\"",
		"mtime": "2026-08-23T06:17:11.110Z",
		"size": 144703,
		"path": "../client/relatorios/indexabilidade.json"
	},
	"/relatorios/indexabilidade.md": {
		"type": "text/markdown; charset=utf-8",
		"etag": "\"4529-hXraTuj5XanWak/Fob2G71l7WBQ\"",
		"mtime": "2026-08-23T06:17:11.110Z",
		"size": 17705,
		"path": "../client/relatorios/indexabilidade.md"
	},
	"/relatorios/midia-real.json": {
		"type": "application/json",
		"etag": "\"177-AACs3ff0/diJwcC/h5kdN57m/2o\"",
		"mtime": "2026-08-23T06:17:11.110Z",
		"size": 375,
		"path": "../client/relatorios/midia-real.json"
	},
	"/relatorios/midia-real.md": {
		"type": "text/markdown; charset=utf-8",
		"etag": "\"1f9-SFTCA7CViO2AIM+t9LzUj5dOkmc\"",
		"mtime": "2026-08-23T06:17:11.110Z",
		"size": 505,
		"path": "../client/relatorios/midia-real.md"
	},
	"/relatorios/schema-alinhamento.md": {
		"type": "text/markdown; charset=utf-8",
		"etag": "\"249-YA2axqlXX48jhyz4BDy6qdT+mLI\"",
		"mtime": "2026-08-23T06:17:11.110Z",
		"size": 585,
		"path": "../client/relatorios/schema-alinhamento.md"
	},
	"/blog/covers/ar-condicionado-nao-gela-causas-conserto.webp": {
		"type": "image/webp",
		"etag": "\"9f9c-9MoMLkkeeXixLUHMLepCp/E0eKc\"",
		"mtime": "2026-08-23T06:17:11.102Z",
		"size": 40860,
		"path": "../client/blog/covers/ar-condicionado-nao-gela-causas-conserto.webp"
	},
	"/blog/covers/geladeira-fazendo-barulho-quando-preocupar.webp": {
		"type": "image/webp",
		"etag": "\"10d12-t/+nieOt2dZSp1CqRvNCc7TlKhE\"",
		"mtime": "2026-08-23T06:17:11.111Z",
		"size": 68882,
		"path": "../client/blog/covers/geladeira-fazendo-barulho-quando-preocupar.webp"
	},
	"/blog/covers/conserto-placa-mae-notebook-curitiba.webp": {
		"type": "image/webp",
		"etag": "\"b876-8uYOmJMYHt6HpEAImsqDMu4FQRA\"",
		"mtime": "2026-08-23T06:17:11.110Z",
		"size": 47222,
		"path": "../client/blog/covers/conserto-placa-mae-notebook-curitiba.webp"
	},
	"/blog/covers/iphone-bateria-viciada-quando-trocar.webp": {
		"type": "image/webp",
		"etag": "\"7de8-zErZuYhaMoVXlZNWmn+vDiD1YxE\"",
		"mtime": "2026-08-23T06:17:11.110Z",
		"size": 32232,
		"path": "../client/blog/covers/iphone-bateria-viciada-quando-trocar.webp"
	},
	"/blog/covers/maquina-de-lavar-nao-centrifuga-causas.webp": {
		"type": "image/webp",
		"etag": "\"18d3c-OVjpw12iwmJaDfZSCIM02cG6TeY\"",
		"mtime": "2026-08-23T06:17:11.110Z",
		"size": 101692,
		"path": "../client/blog/covers/maquina-de-lavar-nao-centrifuga-causas.webp"
	},
	"/blog/covers/tv-com-tela-quebrada-vale-a-pena-consertar.webp": {
		"type": "image/webp",
		"etag": "\"8a04-bHMLd/z0B3WSz22T05zZRu/xroE\"",
		"mtime": "2026-08-23T06:17:11.110Z",
		"size": 35332,
		"path": "../client/blog/covers/tv-com-tela-quebrada-vale-a-pena-consertar.webp"
	},
	"/reports/social-report-v2.json": {
		"type": "application/json",
		"etag": "\"e2126-X/OILHVFMjKlJrVfjfwl2L+QWmQ\"",
		"mtime": "2026-08-23T06:17:11.102Z",
		"size": 925990,
		"path": "../client/reports/social-report-v2.json"
	},
	"/reports/og-thumbs-v2/og-aHR0cHM6Ly93d3cubWVzdHJl.jpg": {
		"type": "image/jpeg",
		"etag": "\"48e8-JwyPaQ09SsLWKDogX+mGqAosAT4\"",
		"mtime": "2026-08-23T06:17:11.102Z",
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
