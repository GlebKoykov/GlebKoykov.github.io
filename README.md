# Portfolio - Gleb Koykov

Static portfolio site: plain HTML, CSS and ~10 lines of JavaScript. No build step, no
dependencies, no framework. It is designed to be published directly from this repository with
GitHub Pages.

## Preview locally

From this folder:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` straight from the file system also works,
but a local server is closer to the real thing (relative paths, 404 page).

## Deploy to GitHub Pages

1. Create a **public** repository named `<your-username>.github.io` (for example
   `Sega7654.github.io`). A repository with that exact name gives you the short URL
   `https://<your-username>.github.io`, which produces a smaller, easier-to-scan QR code.
2. This folder is **already a Git repository with an initial commit**, so you only need to
   rename the branch, add the remote and push:

   ```powershell
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```

   (`git init` and the first commit were already done for you; if you ever need to recreate them,
   use `git init`, `git add .`, `git commit -m "Initial portfolio"`.)

3. In the repository: **Settings -> Pages -> Build and deployment**, Source
   "Deploy from a branch", Branch `main`, folder `/ (root)`. Save.
4. The site is live at `https://<your-username>.github.io` after a minute or two.

Then search for `USERNAME` in `index.html` and `projects/*.html` and replace the placeholder
canonical/OG URLs with your real address.

## What is in here

| Path | Purpose |
| --- | --- |
| `index.html` | Homepage: hero, selected projects, skills, about + experience, contact |
| `projects/*.html` | Three project pages using the same Objective / Contribution / Approach / Results / Takeaways structure |
| `style.css` | All styling. Design tokens in `:root` - change `--accent` to restyle the site |
| `script.js` | Only sets the footer year |
| `favicon.svg` | Monogram icon |
| `404.html` | Fallback page for GitHub Pages |
| `assets/images/` | Put exported figures here (see `assets/images/.gitkeep`) |
| `.nojekyll` | Stops GitHub Pages from running Jekyll over the files |

## Adding images

Every figure is currently placeholder markup:

```html
<figure class="figure">
  <div class="figure-ph" aria-hidden="true">Project image</div>
  <figcaption>Caption text.</figcaption>
</figure>
```

Replace the `<div class="figure-ph">` line with a real image and keep the caption:

```html
<img src="../assets/images/pipeline-shm-1.webp" alt="Pipe model with a defect and its mesh" width="1600" height="1000" loading="lazy">
```

Always write a real `alt` description - it is what a recruiter with a screen reader, and Google,
will read. Compress images before committing (1200-1600 px wide, `.webp` or `.jpg`).

## Enabling the CV download

The download link in the hero is commented out on purpose, because the source documents in
`_ghub_ignore_my_pdfs/` are private. To publish a CV:

1. Put the PDF you are happy to make public at `assets/cv.pdf`.
2. Uncomment the `<li>` block in the hero of `index.html`.

`_ghub_ignore_my_pdfs/` is listed in `.gitignore`, so those files can never be committed by
accident.

## Next step: the QR code

Once the site is live, generate the QR code from the **homepage** URL (not from a PDF or a single
project), print it on the CV at roughly 22-25 mm with the URL written next to it, and test a scan
from a printed copy.

## Content checklist

See `CONTENT.md` for the list of items still to replace or confirm.
