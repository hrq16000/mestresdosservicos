//#region node_modules/.nitro/vite/services/ssr/assets/bairroMatch-rxIsStPw.js
/**
* Correspondência tolerante de nomes de bairro.
*
* Usado para evitar limpar o campo "Bairro" no quiz quando o usuário
* trocar a cidade ou quando o reverse-geocode devolver uma variação
* (ex.: "Centro/Sede" vs "Centro", "S. Felicidade" vs "Santa Felicidade").
*
* - normalize: lowercase + sem acentos + sem pontuação supérflua
* - findCanonicalBairro: tenta resolver o nome digitado/sugerido para
*   um bairro canônico da lista da cidade
*/
var STOPWORDS = /* @__PURE__ */ new Set([
	"sede",
	"centro",
	"vila",
	"jardim",
	"bairro",
	"do",
	"da",
	"de",
	"dos",
	"das"
]);
var ABREV = {
	"s.": "santa",
	"sta": "santa",
	"sta.": "santa",
	"n.": "nova",
	"n.s.": "nossa senhora",
	"j.": "jardim",
	"v.": "vila",
	"pq.": "parque"
};
var normalizeBairro = (s) => {
	if (!s) return "";
	let v = s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[/\\,;()-]+/g, " ").replace(/\s+/g, " ").trim();
	v = v.split(" ").map((tok) => ABREV[tok] || tok).filter((tok) => tok && !STOPWORDS.has(tok)).join(" ");
	return v.trim();
};
/**
* Tenta encontrar um bairro canônico em `list` que corresponda a `input`.
* Estratégias, em ordem:
*   1. Match exato case-insensitive
*   2. Match após normalização (acentos, pontuação, abreviações, stopwords)
*   3. Substring após normalização (ex.: "centro sede" ⊃ "centro")
* Retorna o nome canônico (string da lista) ou null se não houver match.
*/
var findCanonicalBairro = (input, list) => {
	if (!input || !list || list.length === 0) return null;
	const raw = input.trim();
	if (!raw) return null;
	const ci = list.find((b) => b.toLowerCase() === raw.toLowerCase());
	if (ci) return ci;
	const inputNorm = normalizeBairro(raw);
	if (!inputNorm) return null;
	const normMap = list.map((b) => [b, normalizeBairro(b)]);
	const exact = normMap.find(([, n]) => n === inputNorm);
	if (exact) return exact[0];
	if (inputNorm.length >= 4) {
		const sub = normMap.find(([, n]) => n && (n.includes(inputNorm) || inputNorm.includes(n)));
		if (sub) return sub[0];
	}
	return null;
};
//#endregion
export { normalizeBairro as n, findCanonicalBairro as t };
