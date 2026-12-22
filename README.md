# Andrea Zefi — Portfolio

Minimal bilingual (`EN` / `IT`) front-end portfolio for **Andrea Zefi**, 4th-year Computer Science student at **I.I.S. "G. Vallauri" Fossano**.

## Features

- Minimal neutral layout inspired by Swiss grids and Figma wireframe placeholders.
- **English / Italian** language switch (`localStorage` + browser-language detection).
- **Light** (default) and **dark** monochrome theme toggle.
- Filterable skills grid: **C, C#, Python, HTML, CSS, JavaScript, JSON, Bash**.
- Wireframe placeholder slots for upcoming GitHub projects.
- Client-side validated contact form (demo mode).

## Files

- `index.html` — Semantic markup and placeholder frames.
- `file-converter.html` — Universal client-side file converter (`audio`, `video`, `text`, `code`, `image`, `pdf`).
- `css/styles.css` — Flat hairline design system and themes.
- `css/converter.css` — Converter workspace styles.
- `js/data.js` — Bilingual text, skills, and project placeholders.
- `js/main.js` — Language switch, theme toggle, dropdown navigation, filters, and form validation.
- `js/converter.js` — Zero-dependency client-side conversion engine (Canvas, BMP, ICO, WAV, pure-JS PDF, text/code).
- `img/github-profile.jpeg` — Profile portrait displayed in the hero frame.
- `assets/favicon.svg` — Minimal monochrome `AZ` favicon.

## Customize

Edit [`js/data.js`](js/data.js) to update copy, swap in real project entries (set `status: "live"` when published), and replace the placeholder image boxes with real screenshots when ready.
