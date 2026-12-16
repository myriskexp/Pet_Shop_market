# Pet Shop Market Intelligence (Colombia & US)

**EN** — Sample market study for the Market Intelligence product (desk research, public sources, real brands; not a client case). Bilingual (EN/ES) read-only report built with React 19, Vite 7, Tailwind 3.4 and Recharts 3.7. Texts live in `src/content.js` (copied from the approved sheet); chart numbers are in the same file.

**ES** — Estudio de mercado de ejemplo del producto Market Intelligence (investigación documental, fuentes públicas, marcas reales; no es un caso de cliente). Informe bilingüe (EN/ES) de solo lectura. Los textos están en `src/content.js` (copiados de la ficha aprobada); las cifras de los gráficos, en el mismo archivo.

## Run / Ejecutar

```bash
npm install
npm run dev      # desarrollo
npm run build    # producción (dist/)
npm run lint
```

## Deploy / Despliegue

GitHub Pages via `.github/workflows/deploy.yml` (push a `main`). `vite.config.js` uses `base: '/Pet_Shop_market/'`. In Settings > Pages the source must be "GitHub Actions".

## Notes / Notas

- Market shares are estimated ranges, not audited. Capture scenarios (SOM) are not a forecast. Not investment advice.
- Las cuotas son rangos estimados no auditados. Los escenarios (SOM) no son pronóstico. No es asesoría de inversión.
- The logo is a placeholder in the header (`src/App.jsx`). / El logo es un espacio reservado en la cabecera.
