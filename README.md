# Eight — presentation site

Static landing page for **Eight** (8 minutes. Someone listens.). Spanish by default; English via `?lang=en` or the language toggle. No build step, no dependencies, no external services.

## Local preview

`ash
npx serve .
`

Then open the URL printed (usually http://localhost:3000).

## Contents

- `index.html` · `styles.css` · `app.js`
- `fonts/` — Fraunces and Source Sans 3 (see `fonts/OFL.txt`)
- `.nojekyll` — so GitHub Pages serves files as-is

## Beta form

The closed-beta form **does not send or store** the email. It only validates locally and shows a thank-you message. Wiring it to a real backend is out of scope for this repo.

## Legal links

Privacy, Terms and Community guidelines are marked as drafts until published.

## GitHub Pages

Published from `main` at the repository root: https://carlosnoguez.github.io/eight-web/
