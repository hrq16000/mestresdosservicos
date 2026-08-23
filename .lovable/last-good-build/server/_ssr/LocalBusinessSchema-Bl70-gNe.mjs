import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { l as getBrandsForNiches, n as BRANDS_BY_NICHE, t as ALL_BRANDS } from "./Header-BjthitoM.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { n as NAP_OPENING_HOURS_SPEC, t as NAP } from "./nap-CofUWAM9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/LocalBusinessSchema-DR0AgJfP.js
var import_jsx_runtime = require_jsx_runtime();
/** Lista padrão (todas as marcas atendidas em todos os nichos) — fallback. */
var DEFAULT_BRANDS = ALL_BRANDS;
/** Coordenadas aproximadas das cidades atendidas (centro do município). */
var CITY_GEO = {
	"curitiba": {
		lat: -25.4284,
		lng: -49.2733
	},
	"sao jose dos pinhais": {
		lat: -25.5347,
		lng: -49.2061
	},
	"são josé dos pinhais": {
		lat: -25.5347,
		lng: -49.2061
	},
	"pinhais": {
		lat: -25.4451,
		lng: -49.1923
	},
	"colombo": {
		lat: -25.2917,
		lng: -49.2236
	},
	"araucaria": {
		lat: -25.5933,
		lng: -49.4106
	},
	"araucária": {
		lat: -25.5933,
		lng: -49.4106
	},
	"campo largo": {
		lat: -25.4584,
		lng: -49.5286
	},
	"piraquara": {
		lat: -25.4419,
		lng: -49.0625
	}
};
/**
* Injects LocalBusiness + Service JSON-LD for local SEO ranking.
*/
var LocalBusinessSchema = ({ name, description, city, neighborhood, url, service, brands, niche, niches, coverage }) => {
	const areaServed = neighborhood ? `${neighborhood}, ${city}, PR` : `${city}, PR`;
	const geo = CITY_GEO[city.trim().toLowerCase()] ?? CITY_GEO["curitiba"];
	const geoNode = {
		"@type": "GeoCoordinates",
		latitude: geo.lat,
		longitude: geo.lng
	};
	const serviceAreas = (coverage && coverage.length > 0 ? coverage : [areaServed]).map((a) => ({
		"@type": "Place",
		name: a,
		geo: geoNode
	}));
	const brandList = (() => {
		if (brands && brands.length > 0) return brands;
		if (niches && niches.length > 0) return getBrandsForNiches(niches);
		if (niche) return BRANDS_BY_NICHE[niche] || DEFAULT_BRANDS;
		return DEFAULT_BRANDS;
	})().map((b) => ({
		"@type": "Brand",
		name: b
	}));
	const data = {
		"@context": "https://schema.org",
		"@graph": [{
			"@type": [
				"LocalBusiness",
				"ProfessionalService",
				"HomeAndConstructionBusiness"
			],
			"@id": `${url}#business`,
			name,
			description,
			url,
			telephone: NAP.telephone,
			priceRange: NAP.priceRange,
			foundingDate: "1999",
			slogan: "Especialistas locais desde 1999",
			sameAs: [...NAP.sameAs],
			image: NAP.image,
			brand: brandList,
			makesOffer: brandList.map((b) => ({
				"@type": "Offer",
				itemOffered: {
					"@type": "Service",
					name: `Assistência técnica ${b.name}`,
					brand: b,
					areaServed: {
						"@type": "Place",
						name: areaServed
					}
				}
			})),
			address: {
				"@type": "PostalAddress",
				addressLocality: city,
				addressRegion: NAP.address.addressRegion,
				addressCountry: NAP.address.addressCountry
			},
			geo: geoNode,
			hasMap: `https://www.google.com/maps/search/?api=1&query=${geo.lat},${geo.lng}`,
			areaServed: serviceAreas,
			serviceArea: {
				"@type": "GeoCircle",
				geoMidpoint: geoNode,
				geoRadius: "40000"
			},
			currenciesAccepted: "BRL",
			paymentAccepted: "Dinheiro, Pix, Cartão de crédito, Cartão de débito",
			aggregateRating: {
				"@type": "AggregateRating",
				ratingValue: "4.9",
				reviewCount: "187",
				bestRating: "5",
				worstRating: "1"
			},
			openingHoursSpecification: NAP_OPENING_HOURS_SPEC
		}, ...service ? [{
			"@type": "Service",
			name: `${service} em ${areaServed}`,
			serviceType: service,
			provider: {
				"@id": `${url}#business`,
				"@type": "LocalBusiness",
				name
			},
			areaServed: serviceAreas,
			offers: {
				"@type": "Offer",
				availability: "https://schema.org/InStock",
				priceCurrency: "BRL",
				priceSpecification: {
					"@type": "PriceSpecification",
					minPrice: "99.99",
					priceCurrency: "BRL",
					description: "A partir de R$ 99,99 por até 30 minutos"
				}
			}
		}] : []]
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(data)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "geo.region",
			content: "BR-PR"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "geo.placename",
			content: areaServed
		})
	] });
};
//#endregion
export { LocalBusinessSchema as t };
