//#region node_modules/.nitro/vite/services/ssr/assets/imageCredits-0lMdiBxV.js
var OWN = {
	credit: "Acervo Mestre dos Serviços",
	license: "Uso proprietário autorizado",
	licenseUrl: "https://www.mestredosservicos.com.br/termos-de-uso",
	source: "Registro fotográfico de atendimentos próprios",
	realPhoto: true
};
var IMAGE_CREDITS = [
	{
		file: "eletrica.jpg",
		...OWN
	},
	{
		file: "hidraulica.jpg",
		...OWN
	},
	{
		file: "pintura.jpg",
		...OWN
	},
	{
		file: "marido-aluguel.jpg",
		...OWN
	},
	{
		file: "informatica.jpg",
		...OWN
	},
	{
		file: "cftv.jpg",
		...OWN
	},
	{
		file: "montagem-moveis.jpg",
		...OWN
	},
	{
		file: "assistencia-tecnica.jpg",
		...OWN
	},
	{
		file: "assistencia-premium.jpg",
		...OWN
	}
];
function getImageCredit(file) {
	return IMAGE_CREDITS.find((c) => c.file === file);
}
//#endregion
export { getImageCredit as t };
