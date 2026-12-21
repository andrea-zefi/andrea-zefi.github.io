# Andrea Zefi — Personal Portfolio

Front-end portfolio for **Andrea Zefi**, 4th-year Computer Science student at **I.I.S. "G. Vallauri" Fossano**, built for GitHub Pages with zero build step.

## Features

- **Bilingual (English / Italian)** with `EN | IT` toggle, automatic browser-language detection, and `localStorage` persistence.
- **Dark & Light theme** toggle respecting system preference.
- **Interactive terminal** in the hero (`cat profile.json`, `ls skills/`, `school`, `clear`).
- **Filterable skills grid** covering **C, C#, Python, HTML, CSS, JavaScript, JSON, and Bash**.
- **Responsive layout** with mobile navigation, smooth scroll reveal, and accessible semantics.
- **Starter project templates** ready to replace with real GitHub repositories.
- **Client-side validated contact form** (front-end preview).

## Structure

```text
andrea-zefi.github.io/
├── index.html          # Semantic HTML5 markup
├── css/
│   └── styles.css      # Design tokens, dark/light themes, responsive styles
├── js/
│   ├── data.js         # EN/IT translations, skills, and projects data
│   └── main.js         # i18n, theme toggle, terminal, filters, form logic
└── assets/
    └── favicon.svg     # Geometric AZ favicon
```

## Customization

Edit [`js/data.js`](js/data.js) to:
1. Update any English or Italian copy under `i18n.en` and `i18n.it`.
2. Replace the starter entries in `projects` with your real GitHub repositories (`status: "live"` switches the badge style to green).
3. Add or edit entries in `skills`.

To preview locally, open `index.html` directly in your browser or use a local server (e.g., VS Code Live Server).
