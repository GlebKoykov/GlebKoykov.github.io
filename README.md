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

If a change to `style.css` does not show up, reload with **Ctrl+F5** before looking for a fault in
the CSS: `python -m http.server` sends `Last-Modified` but no `Cache-Control`, so a browser is free
to keep serving the copy of the stylesheet it already has (a heuristic cache, roughly 10% of the
file's age) while it re-fetches the HTML - the page then looks half new, with the new markup and the
old styling. GitHub Pages behaves the same way for about ten minutes. Every page therefore asks for
the stylesheet with a version stamp, `style.css?v=20261216n`, which no cache has a copy of: **bump
the stamp in the `<link rel="stylesheet">` of `index.html`, `404.html` and the eight pages in
`projects/` whenever `style.css` changes** - the date, then a letter for each further edit that day
(`20261216`, `20261216b`, `20261216c`, `20261216d`, `20261216e`, `20261216f`, `20261216g`, `20261216h`, `20261216i`, `20261216j`, and so on).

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

The **site owner runs `git push`**: edits are committed locally and checked against the local
server first, and nothing goes to `origin` until the owner pushes it.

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
| `index.html` | Homepage, in this order: intro with the portrait beside it and the facts (address, age, email, phone, mobility) under the portrait, about (the ECLift team photo beside its text), experience and education, one three-column grid of eight project cards, skills, contact |
| `projects/*.html` | Eight project pages using the same Objective / Contribution / Approach / Results / Takeaways structure |
| `style.css` | All styling. Design tokens in `:root` - change `--accent` to restyle the site |
| `script.js` | Sets the footer year, and the age in the hero facts from the date of birth in `data-age` |
| `favicon.svg` | Monogram icon |
| `404.html` | Fallback page for GitHub Pages |
| `assets/images/` | 31 project figures in eight per-page folders, eight 640x400 card thumbnails in `cards/`, the homepage portrait in `profile/` and the ECLift team photo in `about/` |
| `assets/icons/` | The 28 icons (24x24 SVG) the Technical skills list and the project cards' tags put in front of a name, plus `LICENSE.txt` |
| `.nojekyll` | Stops GitHub Pages from running Jekyll over the files |

## Images

30 of the 31 figures come from `Gleb KOYKOV project portfolio.pdf`, which numbers them and captions
them; where the PDF copy was cropped or downsampled, the original media inside `Portfolio 1.docx` was
used instead (18 EMF vector drawings re-rendered at 2880 px, 12 native rasters). The shaft model,
figure 24, is the one redraw: the PDF copy is a 342x193 px scan, so the drawing was rebuilt as vector
at the same 1400x785 size and ships as SVG. The thirty-first - the Pontryagin equation sheet - is set
as text now instead of shipped as a picture (see *Equations* below).
The site ships 40 image files totalling about 1.2 MB, and the largest is 102 KB.

- `assets/images/<page>/figNN-<name>.webp` - the figures of that page, numbered as in the portfolio
  PDF (1-31). 1400 px on the long edge for a full-width figure, 1000 px for a figure inside a
  `.figure-grid`. The extension is `.webp` everywhere except the redrawn shaft model
  (`shaft-nonlinear/fig24-shaft-blisk.svg`).
- `assets/images/cards/<page>.webp` - 640x400 centre crops for the homepage cards, at the same 16:10
  the cards use. Three of them show their figure a little further out than that crop keeps: Psyche
  by 20 %, the asteroid-belt spacecraft by 38 % and the SMA solar array by 45 %. The window is then
  wider than the figure itself, and the farther sides are filled by repeating the edge column -
  background only, in these CAD screenshots (`ZOOM` in the scratch `thumbs.py`). Where the figure's
  own centre is not the centre of the object it draws, `NUDGE` moves the content a few pixels
  inside the finished card: the SMA picture sits 10 px further left and 12 px lower, so the CubeSat
  has the same room above and below and on either side.
- `assets/images/profile/gleb-koykov.webp` - the homepage portrait, 640x823 from the 796x1024
  original, at 28 KB, made from `_ghub_ignore_my_pdfs/My_Photoes/Gleb Koykov 2.jpg`.
- `assets/images/about/eclift-xtrachallenge-2025.webp` - the ECLift team holding the wing of its
  fixed-wing UAV at XtraChallenge 2025 in Valencia, with the About text wrapping round it. 1200x800
  WebP at 102 KB from the 6000x4000 `_ghub_ignore_my_pdfs/My_Photoes/ECLift.png` (a Lightroom export
  dated 7 July 2025), so the 3:2 of the source is kept exactly and nothing is cropped; quality 80,
  like the card thumbnails. It is drawn 31.5 rem wide (504 px, half again the 21 rem aside column),
  which the 1200 px original still covers at a little over twice the pixel density.
  `_ghub_ignore_my_pdfs/My_Photoes/make_about_photo.py` rebuilds it.
  These two photographs are the only images on the site that are neither a project figure nor a
  card, and both originals stay in the gitignored `_ghub_ignore_my_pdfs/My_Photoes/`.

Every `<img>` carries `width`/`height` so the page does not shift while loading, a real `alt`
description, and `loading="lazy"` - except the hero image, which is `loading="eager"` with
`fetchpriority="high"`: the portrait on the homepage, the opening figure on a project page. The
first project card is also `loading="eager"` (it sits in the first screen) but leaves the priority
to the portrait. `style.css` sets `.figure img { width: 100%; height: auto }`, so an image never
needs sizing of its own. The one deliberate exception to the `alt` and lazy rules is the tool icon
of the skills list at 18 px and the card tag's at 16 px, which are labels' pictures rather than
pictures (see *Icons* below).

Modifiers cover the layouts that do not want the plain full-width treatment:

- `.figure-aside` - for a section whose figure belongs beside its text rather than under it. The
  paragraph goes in `.figure-aside-text`, the figure - or figures, one per row - in `.figure-stack`,
  and from 960 px up they share a row: the text keeps `minmax(0, 1fr)` on the left, the figures take
  a `minmax(0, 21rem)` column on the right. Below 960 px the figures drop under the paragraph in the
  order they are written, which is why no size modifier is put on them - `figure--half` inside the
  21 rem column would halve it twice - with `.figure--narrow` the one exception, where the portrait
  diagram still wants its 28 rem cap once it is back on the full column. `.figure-aside--wide` is the
  same row with the figure column a quarter wider (21 rem x 1.25 = 26.25 rem) - a per-aside opt-in,
  so the asides that want the bigger plate ask for it and the rest keep 21 rem. `.figure-aside--flow`
  is the homepage About's variant, for one photo the copy should run round: the photo is half again
  the plain column (21 rem x 1.5 = 31.5 rem = 504 px) and floats to the right from 960 px up, so the
  opening paragraphs set to its left - 396 px of text at the 936 px `.wrap`, about 48 characters a
  line - and once the copy clears the foot of the photo it carries on at the full column width, the
  68 ch paragraph cap lifted for it. Because a float only reaches what follows it in the markup, the
  About writes its `.figure-stack` first and the text second; below 960 px a flex `order` puts the
  paragraphs back in front, so a phone still reads the text and then the photo at full width, as it
  did in the plain row.
- `.figure--narrow` - for a portrait diagram (a flowchart, a cross-section). 28 rem wide, so it
  does not take over the page, and centred - except inside a `.plain-list`, where it keeps the
  bullet's left edge so it reads as part of that point.
- `.figure--four-fifths` - a plate that fills the column but wants a step off it: 80% of the text
  measure, centred, caption still under the image. The Solar System simulation plot (fig. 1) is the
  one figure that uses it.
- `.figure-grid--even` - for a grid whose figures differ in aspect ratio. Every image is contained
  inside one 16:10 plate, so all the figures share a height and the rows line up; any figure left
  alone on the last row of a two-column grid centres itself automatically. The plate leaves white
  bars beside the narrower image, so reach for it only where level rows are worth that.
- `.figure--match-height` - for one nearly square source (496x486) next to a 6:5 one (978x815) in a
  `.figure-grid`. It drops to 85% of its column - the ratio of the two aspect ratios - so both images
  reach the same height and the row keeps a single caption line, without the white bars a plate would
  leave. Its own card gives up 68 px to the page margin on the one row that uses it.
- `.project-body--full-measure` - on the `.project-body` of a project page whose paragraphs have to
  close on the same right edge as the `.plain-list` items above and below them. The default `p` is
  capped at 68 ch, which ends its lines short of the column the lists run to; this lifts the cap so
  the paragraphs fill the column. Pages without it keep the 68 ch measure.
- `.hero-layout` / `.hero-photo` / `.hero-facts` - the homepage intro. At every width the portrait
  keeps the left of the row in a track of its own and the intro - headline, lede, paragraph, link
  row - shares the `minmax(0, 1fr)` column beside it, so the whole section reads as one block next
  to the face. The photo track is `clamp(6rem, 30vw, 15rem)`, so it grows with the viewport, stops
  at 15 rem on a desktop and holds at 6 rem on the narrowest phone; the gap is
  `clamp(1rem, 3vw, 2.5rem)`. The portrait is centred on the height of the intro
  (`align-items: center`), so the column left of the text is balanced rather than hung from the
  first line with an empty gap under it.
  Under the portrait, in the same track, sits `.hero-facts`: the address, the age, the email, the
  phone and the mobility, one row each, each with a 16 px inline SVG icon in front of it - the
  icons are written into the page, so there is no icon font and no extra request. The age is the
  one piece of the block that is not typed into the markup: `script.js` counts it from the date of
  birth in the row's `data-age` (`1999-12-23`), whole years only, and the `26` in the HTML is what
  a reader with JS off sees. From 720 px up the facts are the second grid row of the photo's
  column (`grid-template-rows: auto 1fr`) and the intro takes both rows (`grid-row: 1 / span 2`),
  so it stays centred on the whole left column - photo plus facts - while the facts hang from the
  top of their row (`align-self: start`). Below 720 px the photo track is too narrow to carry a
  five-line list, so the facts step out below both columns at full width
  (`grid-column: 1 / -1`). The `<figure>` takes the same hairline border and radius as a
  `.figure img`, which is what keeps a white-background headshot from floating on the off-white
  page.
- `.card` / `.card-body` / `.tags` - the homepage project cards are column flex boxes. The
  description stays where it is and the tags take the height left over (`margin-top: auto`, with
  0.9 rem under them for the link), so the tags and the "View project" link of all three cards in a
  row sit at the foot of the card and line up along the row however long the descriptions above
  them run. The last paragraph drops its own 1 rem bottom margin, which leaves the card's 1.3 rem
  padding as the indent under the link. The picture at the top is wrapped in an anchor to the same
  project, so a card offers three ways into the page - picture, heading, "View project". The anchor
  is blockified as a flex item (`.card > a`) and needs no other styling; the card hides its
  overflow, so the focus ring of that link is drawn 4 px inside the picture
  (`.card > a:focus-visible`) instead of being clipped at the card edge. Every tag opens with an
  icon at 16 px (`.tags img`): a tag that names a skill of the Technical skills list takes that
  skill's icon, and a tag that names an idea rather than a skill - "optimal control", "electric
  propulsion", "propellant budget", "smart materials", "mechanism design" - takes a pictogram of
  its own from the same family. The thumbnail rule is `.card > a img` rather than `.card img` for
  that reason: the tag icons live in `.card-body` and would otherwise be stretched to the full
  width of the card.

### Justified text

The prose is set justified, so every paragraph closes on a straight right edge: on a project page
the `.project-body` paragraphs, the `.plain-list` bullets and the `.page-head .lede`; on the
homepage the paragraph that opens each section, the About paragraphs (`.figure-aside-text p` - they
wrap round the team photo inside `.figure-aside--flow`, out of reach of the `.section > .wrap > p`
rule), the note under each entry of the timeline, the project-card descriptions, and - from 720 px
up - the hero lede and paragraph. Everything that is a
label rather than prose keeps its ragged right: headings, captions, the `.meta` rows, the eyebrow
(the "All projects" link on a project page), the `.skill-list` rows with their tool pills and the
facts under the portrait, because justifying a line or two of label only stretches its first line
across the plate. (The "View project" line closes each card, but it is a single line, which justification
leaves alone.) The 68 ch paragraph cap is what keeps the word spacing even - lifted only for the
About paragraphs, whose lines run the full column once they are past the team photo; the hero's copy
is left ragged on a phone, where its column shares the row with the portrait and is only some 225-350
px wide, too narrow to justify.

### Equations

The Pontryagin system on `psyche-spacecraft.html` is the one thing not shipped as an image:
`.math-block` holds a `<math display="block">` element, so it is real text - it follows the reader's
font size, can be selected, copied and searched, and needs no script, no downloaded font and no
WebP. It is set at 1.5 rem (half again body text, so the formula reads as the loudest thing in the
bullet and the sub- and superscripts stay open), and because display maths centres itself the set sits
in the middle of the column while `.math-block` scrolls sideways rather than let the widest line (about
600 px) push the page wide on a phone. `.figure--equation` wraps it in a `<figure>` so the sheet keeps
the description it had as an image, as a `<figcaption>`, and drops the card's 1.5 rem bottom margin
because it closes its bullet.
The accent bars are `<mover accent="true">`, the partial-derivative fractions are plain `<mfrac>`, and
the left brace is a `<mo stretchy="true">{` in front of an `<mtable>` of one `<mtr>` per equation.

To add or replace a figure, drop the WebP next to the others and keep the markup shape:

```html
<figure class="figure">
  <img src="../assets/images/pipeline-shm/fig19-pipe-defect.webp" alt="Pipe model with a defect"
       width="1000" height="834" loading="lazy" decoding="async">
  <figcaption>Fig. 4 &mdash; Pipe model containing a defect.</figcaption>
</figure>
```

On every project page the prose refers to its figures, and every `figcaption` opens with
`Fig. N &mdash; `, numbered from 1 in the order the figures appear in the document - not in the order
of the file names, which follow the portfolio PDF. The text cites them the same way the prose reads:
`(fig. 1)`, `(figs. 3 and 4)`, `Figures 3&ndash;6` for a run.
Numbering is per page, so an aside figure counts as one of the numbers the way the reader meets it - on
`psyche-spacecraft` that includes the typeset Pontryagin sheet, which is fig. 3 in a bullet, on
`shaft-nonlinear` the redrawn shaft model, which is fig. 1 while its file keeps the portfolio number
(`fig24-shaft-blisk.svg`), and on `solar-system` the single plot, fig. 1 on the page and
`fig31-simulation-result.webp` on disk.

Always write a real `alt` description - it is what a recruiter with a screen reader, and Google,
will read. `check_site.py` (kept outside the repository) verifies that every `src` resolves, sits
under `assets/images/`, has a non-placeholder `alt`, declares the same `width`/`height` as the file
on disk, stays under 250 KB, and that no file in `assets/images/` is left unreferenced.

## Icons

The Technical skills list on the homepage puts a mark in front of every name: all five rows - CAD,
FEA, Programming, Methods and Languages - are a `<ul class="tool-list">` of pills, one per entry,
each pill opening with its icon at 18 px. The "My projects" cards above the list use the same files
in their `.tags` pills, at 16 px, and every tag opens with one: a tag that names a skill of the list
takes that skill's icon, "Astrodynamics", "Non-linear dynamics" and "HBM", which are in the cards
but not in the list, borrow the closest pictogram it has - the Earth-to-Mars transfer arc of space
trajectory optimisation, the beam of structural dynamics and the leaning resonance peak of
non-linear vibration and harmonic balance - and the five tags that are ideas of their own, "optimal
control", "electric propulsion", "propellant budget", "smart materials" and "mechanism design", have
a pictogram each drawn for them (see below). The folder holds twenty-eight files: twenty-three files
behind the twenty-four pills of the skills list (the Ansys mark serves two of them), fifteen in the
card tags, five of those in the cards only.

Five of the twenty-eight are real vendor marks: Python, NumPy, MATLAB and Ansys come from Devicon (MIT)
and the Autodesk Inventor badge is cropped out of theSVG's lockup (MIT). Three are the shape of a
mark redrawn by hand on the 24 unit grid after pictures the owner supplied, with no pixel of the
pictures used: Siemens NX's red and grey star, Femap's magenta triangle with its grey facet, and
COMSOL's blue cylinder with the yellow field lines - shaded light at the top to dark at the bottom,
the near end face ringed in pale blue and the far rim an arc just inside the right edge, so the body
reads as a tube rather than a block, with the field lines a duller gold than the core (the glass
cube it sits in is left out - an outline that would be gone at 18 px). Five tools have neither a
licence-clean square icon nor a shape that reads at 18 px - theSVG's Ansys file is a wordmark, and
SolidWorks, CATIA, Abaqus and PyAnsys exist in none of the free sets - so four of those are letter
badges drawn for this site, a rounded square in a brand-family colour with the two initials in white,
and Nastran/Patran is the same badge on one tile split "N | P" (its reference picture is two red tiles
reading "Na" and "Pa", no symbol, and two 4 px letters would not read). The fifth CAD pill, Ansys
SpaceClaim, is an Ansys product and wears the Ansys mark itself - the same `ansys.svg` as Ansys
Mechanical in the FEA row, one file for the two pills, which sit in different rows of the list.
The Languages row is the same badge three times over, in the site's own navy rather than a brand
colour: RU, EN and FR, the two-letter code of each language, because a language is no more a product
than a method is and a flag would claim a country the row does not mean.
The six Methods entries are not tools at all, so nothing is sourced for them either: each icon is a
pictogram drawn here for the idea, the one picture an engineer would put on the whiteboard - a beam
in its second mode on two supports for structural dynamics, a frequency-response peak leaning to the
right for non-linear vibration and harmonic balance, Earth, Mars and the transfer arc for space
trajectory optimisation, three stacked plies for composite materials, a pulse trace for structural
health monitoring, and an Ashby chart of property bubbles for material selection. The one skill in
the Programming row that is not a tool, "numerical methods", gets the same treatment: an integral
sign in the site's navy. The five tags the cards needed for the same reason draw theirs from the
same hand: a feedback control loop for optimal control (grey in and out arrows either side of a navy
block, the amber measurement returning underneath), a thruster with its plume of amber ions for
electric propulsion, a capsule tank half full beside a three-mark gauge for propellant budget, a
strip lifted out of its dashed flat shape for smart materials, and a four-bar linkage with amber
pins for mechanism design. They share the site's own colours (accent navy, steel blue, amber, grey)
rather than a vendor's, so the rows read as one family and claim no logo.

`assets/icons/LICENSE.txt` records the source and licence of every file, keeps the two MIT notices
and says what the sets themselves say: the licence covers the artwork, the names and logos stay
their owners' trademarks, used here only to name the tool in a list of tools.

`_ghub_ignore_my_pdfs/icons/build_icons.py` (scratch, gitignored, beside `figures/tools/thumbs.py`)
rebuilds the whole folder: it downloads the Devicon and theSVG files into `icons/raw/`, rescales the
128 viewBoxes into 24x24, crops the Inventor badge out of the lockup, and writes the three hand
drawings (`SYMBOLS`), the twelve pictograms (`PICTOGRAMS`: the six of the Methods row, the
"numerical methods" pill and the five project-card tags), the tiled Nastran badge (`TILED`), the
four tool letter badges (`BADGES`) and the three language badges (`LANGUAGES`).
It asserts that each badge colour leaves white text at 4.5:1 or better. The scratch `sheet.py` lays
every file in the folder out at 96 px and at 18 px for eyeballing (`zoom_pills.py` blows the 18 px pills up
6x), `preview.py comsol` puts one icon at 160, 72, 36, 24 and 18 px with a 4x blow-up of the small
sizes for a single iteration, `shots.py` serves the site, checks that every icon returns 200 and
parses as XML, and screenshots the skills section at 1280 px and 390 px, and `shot_cards.py` does
the same for the project-card grid, one tall shot at 1280 px and two cards per shot at 390 px.

Every icon is one self-contained file: a 24x24 square viewBox, `width`/`height="24"`, colour baked
into the fills (Python, MATLAB and COMSOL carry a `<linearGradient>` defined in the same file), no
`<title>`, nothing external. The page asks for 18 px and writes the name next to it:

```html
<li><img src="assets/icons/inventor.svg" width="18" height="18" alt="">Autodesk Inventor</li>
```

and a card tag asks for 16 px the same way:

```html
<li><img src="assets/icons/trajectory.svg" width="16" height="16" alt="">Astrodynamics</li>
```

`alt=""` because the name beside it is the label a screen reader reads, and no `loading="lazy"` or
`decoding="async"` because the files are a few hundred bytes and a lazy icon would pop in after its
own name - the deliberate exception to the `<img>` rule under *Images*. Every pill in the list and
every tag on the cards opens with an icon; the Methods pictograms, the one for "numerical methods"
and the five card-tag pictograms are where a picture is made up rather than found, and each draws
the idea, never a product. The pill itself is `.tool-list` in
`style.css`, wrapping inside `.skill-list`; `.tags` on the cards is the same
pill a step smaller (0.78 rem against 0.85 rem, the icon 16 px against 18 px, the pull into the left
padding the same 0.25 rem). Note for the outside `check_site.py`: these `src`s sit under
`assets/icons/`, not `assets/images/`, and carry an empty `alt` on purpose - the checker needs to
allow both.

From 720 px up `.skill-list` is two columns of rows, and each column is a stack of its own: two
`<dl class="skill-col">` side by side - CAD, Programming and Languages on the left, FEA and
simulation and Methods on the right - instead of one grid where the rows of the left and the right
share a height. A shared row takes the height of its taller member, and the six Methods pills on the
right were stretching the Programming row until the gap under it, before Languages, was several
times the one between CAD and Programming. As two stacks every gap is the same 1rem. The rows are
therefore written column by column in the HTML; below 720 px the two `<dl>`s dissolve
(`display: contents`) so their rows become items of the one flex column again, and `order` in
`style.css` puts them back in the reading order of the list: CAD, FEA and simulation, Programming,
Methods, Languages.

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
