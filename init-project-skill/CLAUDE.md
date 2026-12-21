# Project guidelines

A quick prototype. Run it with `npm run dev` (Vite on port 8080). Before calling a change done, run `npm run lint` and `npm run build`; `npm run format` handles formatting.

- Keep components in `src/App.jsx` and styles in `src/App.scss` until the prototype outgrows them, because one file of each is faster to change while the idea is still moving.
- Name classes with BEM (`.block__element--modifier`, nested with `&` in SCSS), because the linter can't check class names and the convention keeps styles from leaking between parts.
- Use the CSS custom properties at the top of `src/App.scss` for colors, type sizes and spacing instead of hard-coded values, so a theme change happens in one place.
- Environment variables need the `VITE_` prefix (read with `import.meta.env.VITE_*`), because Vite leaves any other name out of the client bundle. Local values go in `.env.local`.
