# Pet Shop Market Intelligence (Colombia & US)

**EN** â€” Sample market study for the Market Intelligence product (desk research, public sources, real brands; not a client case). Bilingual (EN/ES) read-only report built with React 19, Vite 7, Tailwind 3.4 and Recharts 3.7. Texts live in `src/content.js` (copied from the approved sheet); chart numbers are in the same file.

**ES** â€” Estudio de mercado de ejemplo del producto Market Intelligence (investigaciÃ³n documental, fuentes pÃºblicas, marcas reales; no es un caso de cliente). Informe bilingÃ¼e (EN/ES) de solo lectura. Los textos estÃ¡n en `src/content.js` (copiados de la ficha aprobada); las cifras de los grÃ¡ficos, en el mismo archivo.

## Run / Ejecutar

```bash
npm install
npm run dev      # desarrollo
npm run build    # producciÃ³n (dist/)
npm run lint
```

## Deploy / Despliegue

GitHub Pages via `.github/workflows/deploy.yml` (push a `main`). `vite.config.js` uses `base: '/Pet_Shop_market/'`. In Settings > Pages the source must be "GitHub Actions".

## Notes / Notas

- Market shares are estimated ranges, not audited. Capture scenarios (SOM) are not a forecast. Not investment advice.
- Las cuotas son rangos estimados no auditados. Los escenarios (SOM) no son pronÃ³stico. No es asesorÃ­a de inversiÃ³n.
- Logo: `src/assets/myriskexp-logo.png`, shown in the header.

