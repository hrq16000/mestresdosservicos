//#region node_modules/.nitro/vite/services/ssr/assets/nap-CofUWAM9.js
/**
* Fonte única de verdade do NAP (Name, Address, Phone) usado em todo JSON-LD
* de LocalBusiness do site. Divergências são bloqueadas no CI por
* `scripts/check-nap-consistency.ts`.
*/
var NAP = {
	name: "Mestre dos Serviços",
	/** E.164 — mesmo número usado nos links wa.me/tel: (não exibido em texto). */
	telephone: "+5541997452053",
	priceRange: "R$ 99,99+",
	url: "https://www.mestredosservicos.com.br",
	image: "https://www.mestredosservicos.com.br/og-image.jpg",
	address: {
		"@type": "PostalAddress",
		addressLocality: "Curitiba",
		addressRegion: "PR",
		addressCountry: "BR"
	},
	/** Horário exibido no rodapé — deve bater com o JSON-LD. */
	openingHours: {
		dayOfWeek: [
			"Monday",
			"Tuesday",
			"Wednesday",
			"Thursday",
			"Friday",
			"Saturday"
		],
		opens: "08:00",
		closes: "20:00"
	},
	sameAs: ["https://wa.me/5541997452053", "https://www.mestredosservicos.com.br"]
};
var NAP_OPENING_HOURS_SPEC = {
	"@type": "OpeningHoursSpecification",
	dayOfWeek: [...NAP.openingHours.dayOfWeek],
	opens: NAP.openingHours.opens,
	closes: NAP.openingHours.closes
};
//#endregion
export { NAP_OPENING_HOURS_SPEC as n, NAP as t };
