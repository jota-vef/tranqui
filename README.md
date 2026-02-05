# Tranqui

Herramienta mínima para bajar ruido digital en 1–5 minutos. Entrás, hacés una cosa, te vas.

## Stack

- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS
- React Router
- Sin backend, sin DB, sin analytics, sin cookies

## Desarrollo local

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Genera archivos estáticos en `dist/`.

## Desplegar en GitHub Pages

### Opción 1: Project Page (`https://usuario.github.io/tranqui/`)

Si deployás en `https://usuario.github.io/proyecto-name/`, necesitás configurar `base`:

**En `vite.config.ts`:**

```typescript
export default defineConfig({
  base: '/proyecto-name/',
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
```

Reemplazá `proyecto-name` con el nombre real del repo.

### Opción 2: User/Org Page (`https://usuario.github.io/`)

Si deployás en tu dominio de usuario (`https://usuario.github.io/`), deja `base` sin configurar (default es `/`):

```typescript
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
```

### Deep Links y SPA Fallback

GitHub Pages no sabe que esto es una SPA. Para que deep links funcionen (ej: `/micropausas/arranque`), usamos `public/404.html`:

- Cuando visitás una ruta que no existe en GitHub Pages, carga `404.html`
- El script en `404.html` redirige a `index.html` preservando la ruta
- React Router maneja la navegación desde `index.html`

**Esto funciona automáticamente.** No hay que hacer nada extra.

### Deploy Workflow

1. Actualiza `base` en `vite.config.ts` según donde deployés
2. Corre `npm run build`
3. Sube `dist/` a GitHub Pages:
   - Opción A: Settings → Pages → Source: Deploy from branch (rama `main` o `gh-pages`)
   - Opción B: Usa un Action manual o automático que haga push a `gh-pages`

Ejemplo mínimo con GitHub Actions (`.github/workflows/deploy.yml`):

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## Desarrollo

- **Componentes UI:** `src/components/ui/`
- **Páginas:** `src/pages/`
- **Layout:** `src/components/layout/`
- **Rutas:** `src/router.tsx`

No uses shadcn, Radix, o MUI. Los componentes están escritos con Tailwind puro.

## Principios

- 1 acción principal por pantalla
- Motion mínimo
- Sin tracking, sin cookies, sin backend
- Tono sobrio, directo, rioplatense
- Recordación, no retención
