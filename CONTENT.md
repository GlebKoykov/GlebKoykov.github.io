# Content checklist

Everything below is already filled in with information taken from the CV, the project portfolio PDF
and `Portfolio 1.docx`. Items marked **TODO** still need a decision or a file from you.

## Confirm or correct

- [ ] **Email** - `gkojkov@gmail.com` is used in the hero and the contact section.
- [ ] **Phone numbers** - two numbers are public in the contact section: `+995 511 47 61 99`
      (primary) and `+33 7 86 15 61 99` (France). Phone numbers on public pages attract spam;
      delete the matching `<li><a href="tel:...">` lines in `index.html` if you change your mind.
- [ ] **LinkedIn URL** - assumed `https://www.linkedin.com/in/gkoykov` (from the `@gkoykov` handle
      on your CV). Check the exact profile slug.
- [ ] **GitHub URL** - `https://github.com/GlebKoykov` (the account was renamed from
      `Sega7654`; GitHub redirects the old address, but the site and `CONTENT.md` now use the new
      one).
- [x] **Location and availability** - now "Batumi, Georgia / Mobility: Europe and Asia / open to
      freelance", from the updated CV. The street address on the CV is deliberately **not** published
      on the site: city level is enough for recruiters and keeps the postal address off a public page.
- [ ] **Two overlapping entries** in the timeline: the MSc at Bauman (2021-2023) and the junior
      engineer role at Salut (2021-2023) share the same dates. Confirm whether both should be
      listed, and whether they were part-time.
- [ ] **Project wording** - I rewrote the PDF bullet points in the first person, added an
      Objective/Takeaways framing, and kept the honest statement that the optimal-control system for
      the Psyche low-thrust case was not fully solved. Read the eight pages and adjust anything that
      overstates or understates your contribution. The five newer pages (bachelor's thesis, electric
      propulsion, smart materials, SMA deployment, Solar System simulation) were written from the
      portfolio PDF only, so they still need a pass against the full reports.

## TODO before publishing

- [x] Canonical and Open Graph URLs point at `https://glebkoykov.github.io/` in `index.html` and
      at `https://glebkoykov.github.io/projects/<page>.html` in the eight files in `projects/`
      (done when the site moved to the user-site root).
- [ ] Decide on the CV download (see "Enabling the CV download" in `README.md`).
- [ ] Add images: each `figure-ph` placeholder marks a figure. Captions already describe what the
      figure should show, taken from the portfolio PDF:
      - `pipeline-shm.html`: SHM configuration, pipe models with/without defect, mesh, amplitude
        comparison, program block scheme
      - `psyche-spacecraft.html`: transfer solutions, Mercury simplified solution, internal
        configuration, general view, descent trajectory
      - `shaft-nonlinear.html`: shaft-blisk model, contact and damper models, linear solution, FRF
        comparisons
      - `asteroid-belt-bsc.html`: transfer solutions over the departure window, 3D spacecraft model
      - `electric-propulsion.html`: stationary plasma engine, descent trajectory
      - `piezo-wing.html`: Granta EduPack selection, simplified model and its deformation, full model
        and its deformation
      - `sma-solar-array.html`: folded-panel CubeSat model, von Mises stress at the end of the
        packaging phase
      - `solar-system.html`: plotted result of the simulation (the repository README can supply more)
- [x] Every project now has its own card and its own page (eight in total), so none of them is demoted
      to a bullet list any more. All eight cards live in a single continuous grid, three columns wide
      (two below 960 px, one below 720 px), so they fill the rows in order - three, three, then two -
      with the strongest projects first and the coursework and personal projects at the end.
- [ ] Decide on English-only for now, or a French version under `/fr/` (recommended: separate
      folder, not a JavaScript toggle, so both versions stay indexable).

## Deliberately not included in this first version

- Dark mode, analytics, custom domain, animations - all easy to add later.
- Deep technical detail on the coursework pages - they summarise the portfolio PDF for now; the full
  reports can be mined for numbers and extra figures later.
