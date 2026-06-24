# Instant Navigation — Refer\u00eancia T\u00e9cnica

Arquitetura de navega\u00e7\u00e3o instant\u00e2nea aplicada ao portal **Mestre dos Servi\u00e7os**.
Objetivo: percep\u00e7\u00e3o de **TTI < 100 ms** em rotas pr\u00e9-aquecidas, **zero tela branca**
e transi\u00e7\u00e3o visual cont\u00ednua.

## Os 5 pilares

### 1. Shell est\u00e1tico inline (`index.html`)
Dentro de `<div id="root">` h\u00e1 um `<div id="app-shell">` com **logo + headline + CTA**
pintados com CSS inline cr\u00edtico (gradiente navy da marca, `system-ui` como fallback
m\u00e9trico de Montserrat/Inter, anima\u00e7\u00e3o `shellPulse` 720 ms).
Quando o React hidrata, `createRoot.render()` substitui o conte\u00fado de `#root` \u2192
o shell some sem flicker.

### 2. Warm de rotas com cache (`src/lib/warmRoute.ts`)
`warmRoute(pathname)` resolve o pathname para um `import()` din\u00e2mico
(registry de exatos + matchers de prefixo) e guarda a `Promise` em `Map<string, Promise>`.
Chamadas repetidas devolvem a **mesma Promise**.
`prewarmTopRoutes()` \u00e9 disparado 40 ms ap\u00f3s o mount (via `requestIdleCallback`).

### 3. Pr\u00e9-fetch agressivo por inten\u00e7\u00e3o (`src/lib/instantNav.ts`)
Listeners globais com `capture: true` em `pointerover`, `pointerdown`,
`focusin` e `touchstart`. Detectam `<a href>` interno e chamam `warmRoute()`.
O chunk come\u00e7a a baixar antes do `click` acontecer.

### 4. Intercepta\u00e7\u00e3o de clique + React Router (h\u00edbrido)
`InstantNavBridge` exp\u00f5e `window.__instantNavigate = navigate` (do hook
`useNavigate` do React Router v6).
O handler de `click` (capture):

- Ignora `metaKey/ctrlKey/shiftKey/altKey` e `button !== 0`.
- Ignora `target="_blank"`, `download`, `data-no-instant="true"`, hosts externos.
- Faz `preventDefault()`, espera `warmRoute()` (timeout de seguran\u00e7a 700 ms),
  ent\u00e3o `scrollTo(0)` + `navigate(to)`.
- Para rotas j\u00e1 cacheadas (`isWarmed`) navega **na mesma microtarefa**.

### 5. `RouteLoader` com delay de 90 ms (`src/components/RouteLoader.tsx`)
Fallback de **todos os `<Suspense>`**. Renderiza `null` por 90 ms \u2014 se a transi\u00e7\u00e3o
resolver antes, **nada aparece** (sem flash). Caso passe, mostra o mesmo gradiente +
logo + pulse do shell est\u00e1tico.

## Resili\u00eancia

`src/main.tsx`:
- Escuta `vite:preloadError` e `ChunkLoadError`.
- Em falha de chunk (deploy novo): `sessionStorage` flag \u2192 `reload()` \u00fanico.
- `initSentry` e `initWebVitals` adiados via `requestIdleCallback`.
- `prefers-reduced-motion` respeitado nas anima\u00e7\u00f5es.

## Snippets

### `src/App.tsx`
```tsx
import RouteLoader from "./components/RouteLoader";
import InstantNavBridge from "./components/InstantNavBridge";

<BrowserRouter>
  <ScrollToTop />
  <InstantNavBridge />
  ...
  <Suspense fallback={<RouteLoader />}>
    <Routes>{/* ... */}</Routes>
  </Suspense>
</BrowserRouter>
```

### `src/components/RouteLoader.tsx`
```tsx
const RouteLoader = ({ delayMs = 90 }) => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), delayMs);
    return () => clearTimeout(t);
  }, [delayMs]);
  if (!show) return null;
  return (
    <div role="status" aria-busy="true"
         className="min-h-screen flex items-center justify-center bg-hero">
      <img src={logo} className="route-loader-pulse rounded-xl" />
    </div>
  );
};
```

### `src/components/InstantNavBridge.tsx`
```tsx
const InstantNavBridge = () => {
  const navigate = useNavigate();
  useEffect(() => {
    window.__instantNavigate = (to) => navigate(to);
    installInstantNav();
    const t = setTimeout(() => prewarmTopRoutes(), 40);
    return () => clearTimeout(t);
  }, [navigate]);
  return null;
};
```

## Como adicionar uma rota nova ao warm

Edite `src/lib/warmRoute.ts`:
- Rotas est\u00e1ticas \u2192 `EXACT`.
- Rotas din\u00e2micas (`/blog/:slug`) \u2192 `PREFIX` (regex + importer).

Sem registry: a navega\u00e7\u00e3o ainda funciona normalmente via React Router
(o pilar 4 deixa o browser/Router seguir o fluxo se n\u00e3o houver warmer).

## Opt-out por link

`<a href="/foo" data-no-instant="true">` ou `target="_blank"` ou atributo `download`
\u2192 o browser trata normalmente, sem intercepta\u00e7\u00e3o.