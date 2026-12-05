# Catatumbo — Menú Diario, Domicilios y Plan de Almuerzos

Proyecto completo organizado por carpetas (`src/`, `public/`, `docs/`) listo para publicar en **GitHub Pages** y conectado a tu Google Sheets mediante **Google Apps Script** (`public/deploy/codigo.gs`).

## Estructura de carpetas

- `src/components/`: Componentes modulares (`Navbar`, `DailyMenuHero`, `RegularMenuTab`, `PlanLookupSection`, `OrderDrawer`, `OrderQueueSection`, `AdminConsole`, `CatatumboArtwork`).
- `src/data/`: Catálogo, presets de combinaciones y precios de Catatumbo.
- `src/services/`: Conexión con Google Apps Script (`portalStore.ts`) y generador/plantilla de backend (`appsScriptCode.ts`).
- `src/types/`: Tipos TypeScript.
- `public/assets/`: Imágenes y carta visual.
- `public/deploy/codigo.gs`: Código de Google Apps Script para Google Sheets.
- `public/deploy/index.html`: Versión alternativa de 1 solo archivo HTML.
- `docs/`: Versión ya compilada lista para servir directo desde la rama `main`.
- `.github/workflows/deploy.yml`: Flujo automático de GitHub Actions para compilar `src/` en cada cambio.

## Cómo publicarlo en GitHub Pages (2 opciones)

### Opción 1 (Automática recomendada — usa las carpetas `src/` directamente)
1. Sube todo el contenido descomprimido a tu repositorio en GitHub (rama `main`).
2. Entra en tu repositorio a **Settings → Pages**.
3. En **Build and deployment → Source**, elige **GitHub Actions**.
4. Cada vez que edites algo en `src/` y hagas push, GitHub compilará y actualizará tu página automáticamente.

### Opción 2 (Directa sin compilación — usando la carpeta `/docs`)
1. Sube todo el contenido descomprimido a tu repositorio en GitHub (rama `main`).
2. Entra a **Settings → Pages**.
3. En **Source**, elige **Deploy from a branch**.
4. Selecciona rama **`main`** y carpeta **`/docs`**, y guarda.

## Desarrollo local en tu computador
```bash
npm install
npm run dev
```
