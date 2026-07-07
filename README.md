# Pavitra Khandelwal — Portfolio Site

A single-page academic portfolio built from Pavitra Khandelwal's CV: static HTML/CSS/JS,
no build tools or frameworks required. Ready to deploy straight to GitHub Pages.

## Design

- **Palette (60/30/10 rule):** linen canvas (60%, backgrounds) · ink (30%, type & structure) ·
  rust (10%, accents) — a nod to the rust-dyeing research featured on the Research tab.
- **Type:** Fraunces (display headings) + Source Serif 4 (body) — serif throughout, no sans-serif.
- **Navigation:** each section is styled as a fabric swatch tag; the active tab shows a
  rust "thread" through its punched hole.
- Sections: **Home, Research, Experience, Awards, Certifications, Expertise** — switch
  instantly via tabs, no page reloads. Each has its own shareable URL (e.g. `#research`).

## File structure

```
index.html
css/style.css
js/script.js
```

## Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g. `pavitra-portfolio`).
2. Upload these three items (`index.html`, `css/`, `js/`) to the root of the repository —
   either by dragging the files into the GitHub web UI, or via git:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Set **Branch** to `main` and folder to `/ (root)`, then **Save**.
6. GitHub will publish the site at:
   `https://<your-username>.github.io/<repo-name>/`
   (this can take a minute or two the first time).

## Editing content later

- All text lives directly in `index.html` inside clearly labelled `<section id="...">` blocks
  (`home`, `research`, `experience`, `awards`, `certifications`, `expertise`).
- Colours and fonts are defined once, at the top of `css/style.css`, under `:root { ... }` —
  change a value there and it updates everywhere.
- To add a photo: drop an image into a new `assets/` folder and reference it inside the
  `#home` section (a placeholder monogram badge is currently used instead).
