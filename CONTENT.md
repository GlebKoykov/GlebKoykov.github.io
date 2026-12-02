# Content checklist

Everything below is already filled in with information taken from the CV, the project portfolio PDF
and `Portfolio 1.docx`. Items marked **TODO** still need a decision or a file from you.

## Confirm or correct

- [ ] **Email** - `gkojkov@gmail.com` is used in the hero and the contact section.
- [ ] **Phone number** - `+33 7 86 15 61 99` is currently public on the contact section. Phone
      numbers on public pages attract spam; delete the `<li><a href="tel:...">` line in the contact
      section of `index.html` if you would rather not publish it.
- [ ] **LinkedIn URL** - assumed `https://www.linkedin.com/in/gkoykov` (from the `@gkoykov` handle
      on your CV). Check the exact profile slug.
- [ ] **GitHub URL** - `https://github.com/GlebKoykov` (the account was renamed from
      `Sega7654`; GitHub redirects the old address, but the site and `CONTENT.md` now use the new
      one).
- [ ] **Location and availability** - "Lyon, France / Mobility: Europe / open to freelance" was
      taken from the CV.
- [ ] **Two overlapping entries** in the timeline: the MSc at Bauman (2021-2023) and the junior
      engineer role at Salut (2021-2023) share the same dates. Confirm whether both should be
      listed, and whether they were part-time.
- [ ] **Project wording** - I rewrote the PDF bullet points in the first person, added an
      Objective/Takeaways framing, and kept the honest statement that the optimal-control system for
      the Psyche low-thrust case was not fully solved. Read the three pages and adjust anything that
      overstates or understates your contribution.

## TODO before publishing

- [x] Canonical and Open Graph URLs point at `https://glebkoykov.github.io/` in `index.html` and
      at `https://glebkoykov.github.io/projects/<page>.html` in the three files in `projects/`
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
- [ ] Decide whether the three featured projects are the right ones. The candidates that are
      currently only listed under "Other projects and coursework" are: piezoelectric wing vibration
      control (Ansys + Granta EduPack), CubeSat SMA solar-array deployment (COMSOL), and electric
      propulsion descent to Psyche.
- [ ] Decide on English-only for now, or a French version under `/fr/` (recommended: separate
      folder, not a JavaScript toggle, so both versions stay indexable).

## Deliberately not included in this first version

- Dark mode, analytics, custom domain, animations - all easy to add later.
- Separate "other project" pages - they are summarised on the homepage for now.
