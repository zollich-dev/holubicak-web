# Design set — Lukostřelecká stezka Holubičák

Do této složky se nahrávají podklady a výstupy design setu webu.

## Doporučená struktura

```
design-set/
├── logo/               # loga (SVG + PNG, světlá i tmavá verze)
├── maskot/             # maskot plastholub (PNG s průhledným pozadím, source soubory)
├── photography/        # fotky stezky, terčů, akcí (hero, galerie, pozadí bloků)
├── ikony/              # ikonografie (SVG)
├── fonts/              # fonty, pokud nejsou jen z Google Fonts (licence dle souboru)
├── brand-guidelines/   # manuál: barvy, typografie, pravidla použití
└── mockupy/            # exporty designu (Figma/XD exporty, JPG/PNG)
```

## Pravidla

- **Formáty:** vektor vždy jako SVG; fotky min. 2400 px na šířku pro hero, Galerie min. 1200 px
- **Barvy:** současné palety variant najdete v CSS proměnných (`:root`) v `index.html`, `variant-outdoor.html` a `variant-outdoor-mix.html`
- **Názvy souborů:** bez diakritiky a mezer, lowercase, pomlčky (např. `hero-stezka-jaro.jpg`)
- Fotky z Unsplash v prototypech jsou dočasné — nahraďte je soubory z `photography/`

## Použití v prototypech

Po nahrání souborů se odkazy v prototypech upraví z externích (Unsplash) na lokální cesty, např.:

```html
background: url('design-set/photography/hero-stezka-jaro.jpg') center/cover
```
