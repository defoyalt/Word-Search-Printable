# Word Search Printable

Word Search Printable is a static site for instant online play and clean printable word search PDFs. The live site is at https://www.wordsearchprintable.net/.

## Highlights
- Play instantly: theme-based word searches render and play in-browser.
- Print-ready: layouts are sized for easy PDF printing.
- Rich themes: `main.js` lists multiple themes with difficulties (easy/medium/difficult/large-grid).
- Custom lists: `custom.html` lets you input your own words to generate a new grid.
- Zero build step: plain HTML/CSS/JS, no bundlers or external deps required.

## Project layout
- `index.html`: home and main play experience.
- `custom.html`: custom word list input flow.
- `about.html` / `privacy.html` / `terms.html` / `contact.html`: static info pages.
- `styles.css`: shared styling.
- `main.js`: core logic, theme data, rendering, and interactions.
- `sitemap.xml`, `ads.txt`: SEO and site files.

## Local development and preview
1. Run any static server from the project root (Python example):
   ```bash
   python -m http.server 8000
   ```
2. Open `http://localhost:8000/index.html` in your browser.

## Deployment
Upload the project directory to any static host (Netlify, Vercel, S3, etc.). To mirror the live site, keep canonical links and navigation pointing at https://www.wordsearchprintable.net/.

## Feedback
Use the contact info in `contact.html` for suggestions or issue reports. To add themes or tweak difficulties, edit the `themes` array in `main.js`.
