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

## Deployment

The site is **already published** as a GitHub Pages *user site*:

- URL: <https://glebkoykov.github.io/>
- Repository: <https://github.com/GlebKoykov/GlebKoykov.github.io>
- Pages settings: **Settings -> Pages**, Source "Deploy from a branch", branch `main`,
  folder `/ (root)`

There is no build step: Pages serves the files in the repository root exactly as they are.

Because the repository is named `<username>.github.io`, it is served at the **domain root**
rather than under a `/repository-name/` path. That is why:

- `style.css`, `favicon.svg` and the links to `projects/*.html` work with plain relative paths;
- `404.html` can use root-absolute paths (`/style.css`, `/#projects`) and still hit the right
  files from any depth;
- the homepage URL is short enough for a clean QR code (`https://glebkoykov.github.io/`).

> **Do not rename the repository.** The name `GlebKoykov.github.io` is the only thing that makes
> this a user site at the root. Renaming it moves the site to
> `https://glebkoykov.github.io/<new-name>/`, which breaks every link and QR code already printed.

### Updating the published site

```powershell
git add .
git commit -m "Describe the change"
git push
```

GitHub rebuilds within a minute or two. Hard-refresh (`Ctrl+F5`) to bypass the CDN cache.

### If you later buy a custom domain

Add it in **Settings -> Pages -> Custom domain** (this creates the `CNAME` file for you), then at
your registrar point the apex domain at GitHub's A records - `185.199.108.153`, `185.199.109.153`,
`185.199.110.153`, `185.199.111.153` - or point `www` with a CNAME to `glebkoykov.github.io`.
GitHub keeps redirecting the `glebkoykov.github.io` address to the domain, so nothing printed
stops working. Remember to update the `canonical` and `og:url` tags afterwards.

## What is in here

| Path | Purpose |
| --- | --- |
| `index.html` | Homepage: hero, one three-column grid of eight project cards, skills, about + experience, contact |
| `projects/*.html` | Eight project pages using the same Objective / Contribution / Approach / Results / Takeaways structure |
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

Generate the QR code from the **homepage** URL, `https://glebkoykov.github.io/`, not from a PDF or
a single project. Print it on the CV at roughly 22-25 mm with the URL written next to it, and test
a scan from a printed copy (not from the screen).

## Content checklist

See `CONTENT.md` for the list of items still to replace or confirm.
