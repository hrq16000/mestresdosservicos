/**
 * Rotas /bairro/* efetivamente registradas no App.
 * Fonte única para links internos — evita apontar para URLs inexistentes (404)
 * e duplicidade de slugs (ex.: "centro-sao-jose" vs "centro-sao-jose-dos-pinhais").
 */
export interface BairroRoute {
  slug: string;
  neighborhood: string;
  citySlug: string;
  city: string;
}

export const BAIRRO_ROUTES: BairroRoute[] = [
  { slug: "centro-curitiba", neighborhood: "Centro", citySlug: "curitiba", city: "Curitiba" },
  { slug: "batel-curitiba", neighborhood: "Batel", citySlug: "curitiba", city: "Curitiba" },
  { slug: "agua-verde-curitiba", neighborhood: "Água Verde", citySlug: "curitiba", city: "Curitiba" },
  { slug: "boa-vista-curitiba", neighborhood: "Boa Vista", citySlug: "curitiba", city: "Curitiba" },
  { slug: "boqueirao-curitiba", neighborhood: "Boqueirão", citySlug: "curitiba", city: "Curitiba" },
  { slug: "cajuru-curitiba", neighborhood: "Cajuru", citySlug: "curitiba", city: "Curitiba" },
  { slug: "portao-curitiba", neighborhood: "Portão", citySlug: "curitiba", city: "Curitiba" },
  { slug: "santa-felicidade-curitiba", neighborhood: "Santa Felicidade", citySlug: "curitiba", city: "Curitiba" },
  { slug: "xaxim-curitiba", neighborhood: "Xaxim", citySlug: "curitiba", city: "Curitiba" },
  { slug: "centro-sao-jose", neighborhood: "Centro", citySlug: "sao-jose-dos-pinhais", city: "São José dos Pinhais" },
  { slug: "afonso-pena-sao-jose", neighborhood: "Afonso Pena", citySlug: "sao-jose-dos-pinhais", city: "São José dos Pinhais" },
  { slug: "centro-pinhais", neighborhood: "Centro", citySlug: "pinhais", city: "Pinhais" },
  { slug: "centro-colombo", neighborhood: "Centro", citySlug: "colombo", city: "Colombo" },
  { slug: "centro-araucaria", neighborhood: "Centro", citySlug: "araucaria", city: "Araucária" },
  { slug: "centro-campo-largo", neighborhood: "Centro", citySlug: "campo-largo", city: "Campo Largo" },
];

export const getBairroRoute = (neighborhood: string, citySlug: string) =>
  BAIRRO_ROUTES.find((r) => r.citySlug === citySlug && r.neighborhood === neighborhood);

export const getBairroRoutesByCity = (citySlug: string) =>
  BAIRRO_ROUTES.filter((r) => r.citySlug === citySlug);
