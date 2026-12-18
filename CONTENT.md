# Content checklist

Everything below is already filled in with information taken from the CV, the project portfolio PDF
and `Portfolio 1.docx`. Items marked **TODO** still need a decision or a file from you.

## Confirm or correct

- [ ] **Email** - `gkojkov@gmail.com` is used in the hero facts and the contact section.
- [ ] **Phone numbers** - two numbers are public in the contact section: `+995 511 47 61 99`
      (primary) and `+33 7 86 15 61 99` (France); the primary one is also in the hero facts.
      Phone numbers on public pages attract spam; delete the matching `<li><a href="tel:...">`
      lines in `index.html` if you change your mind.
- [ ] **LinkedIn URL** - assumed `https://www.linkedin.com/in/gkoykov` (from the `@gkoykov` handle
      on your CV). Check the exact profile slug.
- [ ] **GitHub URL** - `https://github.com/GlebKoykov` (the account was renamed from
      `Sega7654`; GitHub redirects the old address, but the site and `CONTENT.md` now use the new
      one).
- [x] **Location and availability** - the hero eyebrow is gone; the hero now carries the facts
      under the portrait: `49 Tbel-Abuseridze St, 6000, Batumi, Georgia`, the age, the email, the
      primary phone and `Mobility: Europe`. Note that this **does** publish the street address from
      the CV, which the earlier version of the site deliberately kept off a public page - say the
      word and the line goes back to city level ("Batumi, Georgia").
- [ ] **Mobility wording** - the hero facts read "Mobility: Europe" (taken from the profile
      screenshot) while the About and Contact paragraphs still say "available across Europe and
      Asia". Decide which one is right and align the other two statements with it.
- [ ] **Two overlapping entries** in the timeline: the MSc at Bauman (2021-2023) and the junior
      engineer role at Salut (2021-2023) share the same dates. Confirm whether both should be
      listed, and whether they were part-time.
- [ ] **Project wording** - I rewrote the PDF bullet points in the first person, added an
      Objective/Takeaways framing, and kept the honest statement that the optimal-control system for
      the Psyche low-thrust case was not fully solved. Read the eight pages and adjust anything that
      overstates or understates your contribution. All eight pages have since been checked against
      their sources: the bachelor's thesis, the electric-propulsion project, the smart-materials
      report, the SMA deployment report (57 pages) and, for Solar System, the repository itself.
- [ ] **SMA deployment is a two-author project** - the report cover lists Manaf Abualghanam and Gleb
      Koykov under Prof. Mohammad Ichcou. The abstract names the co-author, linked to his LinkedIn
      profile (`https://www.linkedin.com/in/manafabualghanam/`), and links the published report on
      DUMAS (`https://dumas.ccsd.cnrs.fr/dumas-05050156`); the Role line also names the co-author, and
      the closing note now says the page summarises the published report instead of offering it on
      request. Check that the five *My contribution* bullets read as your own share of the work
      rather than the pair's.
- [x] **Portrait** - the homepage intro now opens with your photo on the left, in the same section
      as the headline, lede, paragraph and links, centred on the height of that intro, with the
      facts (address, age, email, phone, mobility) directly under the photo in its column and the
      intro centred on photo plus facts together; on a phone the facts step below both columns at
      full width. It is
      `assets/images/profile/gleb-koykov.webp`, 640x823 WebP at 28 KB, made from
      `_ghub_ignore_my_pdfs/My_Photoes/Gleb Koykov 2.jpg` (796x1024); the JPEG itself stays
      gitignored and is not published.
- [x] **Age** - the years in the "26 years old" row are counted by `script.js` from the date of
      birth `1999-12-23` in the row's `data-age`, whole years, so the number steps on the birthday
      itself and nothing has to be edited by hand next December. The `26` written in `index.html`
      is the fallback for a reader with JS off - bump it there only if you care about that case.
- [x] **Skill icons** - the Technical skills list shows a 24 px SVG in front of each name, drawn at
      18 px inside a pill: real marks for Autodesk Inventor, Ansys, MATLAB, Python and NumPy from the
      MIT-licensed theSVG and Devicon sets (sources and notices in `assets/icons/LICENSE.txt`); the
      shape of the mark, hand-drawn on the 24 unit grid after the pictures you sent, for Siemens NX,
      Femap and COMSOL (wordmarks dropped, the glass cube round COMSOL's cylinder left out); and
      badges for the rest - SolidWorks, CATIA, Ansys SpaceClaim, Abaqus and PyAnsys as a two-letter
      rounded square, Nastran/Patran as one crimson tile split "N | P", since your picture of it is
      two red tiles reading "Na" and "Pa" with no symbol. Methods got pictures too, as you asked:
      those six are not products, so each is a pictogram drawn for the idea rather than copied from
      a set, in the site's own colours - a beam in its second mode for structural dynamics, a
      frequency-response peak leaning right for non-linear vibration and harmonic balance, Earth,
      Mars and the transfer arc for space trajectory optimisation, three stacked plies for composite
      materials, a pulse trace for structural health monitoring and an Ashby chart for material
      selection. "numerical methods" in the Programming row is not a tool either and had been left
      as a pill with no icon; it now has one in the same style, a navy integral sign, so every pill
      in the list opens with an icon - no skill was added or dropped, and Languages is unchanged.
      Icons8 (a footer credit link on every page, and its CATIA file is Dassault's "DS" mark anyway),
      a Pinterest re-upload of Dassault artwork, the Google-thumbnail and blog copies of the other
      marks (all JPEGs on white, and four of the six are wordmarks that would be 4 px letters at
      18 px) were considered and rejected; the colours and geometry are recorded in
      `build_icons.py`, should you want a different one.
- [x] **Card tag icons** - the project cards above the skills list open every tag with an icon, a
      step smaller than the skills list: 16 px in the 0.78 rem card pills against 18 px in the
      0.85 rem skills pills, the same `alt=""` and no lazy loading, pulled the same 0.25 rem into the
      left padding. A tag naming a skill of the list takes that skill's own icon (Python, PyAnsys,
      Ansys Mechanical, MATLAB, COMSOL, NumPy, Autodesk Inventor), and three topical tags borrow the
      closest pictogram the list already has: "Astrodynamics" the Earth-to-Mars transfer arc of space
      trajectory optimisation, "Non-linear dynamics" the beam of structural dynamics and "HBM" the
      leaning resonance peak of non-linear vibration and harmonic balance. The five tags that are not
      skills of the list got a pictogram each, drawn for the site in the same family: "Optimal
      control" a feedback control loop (grey in and out arrows, navy block, amber return), "Electric
      propulsion" a thruster with its plume of amber ions, "Propellant budget" a capsule tank half
      full beside a three-mark gauge, "Smart materials" a strip lifted out of its dashed flat shape,
      and "Mechanism design" a four-bar linkage with amber pins. "matplotlib" was taken off the
      Solar System simulation in Python card at your request - the card now reads Python, NumPy - so
      all nineteen tags across the eight cards carry an icon, and the icon folder holds 26 files (21
      for the skills list and card tags plus these five). The stylesheet keeps the rules apart: the
      card thumbnail is `.card > a img` instead of `.card img`, which had been catching the tag icons
      and stretching them to the full width of the card, and `.tags img` fixes their 16 px.
- [x] **Language pills** - the Languages row is no longer prose: it is a `<ul class="tool-list">` like
      the four rows above it, three pills each opening with a letter badge drawn for the site - RU,
      EN and FR on the same rounded square as SW, CT, AB and PA, in the site's accent navy, since a
      language belongs to no brand and a flag would claim a country the row does not mean. The levels
      stay as they were written, Russian (native), English (C1), French (B1–B2). No star rating or
      other self-graded scale was added to any row: the list stays categorical, and the evidence of
      depth is the project cards, not a number.
- [x] **Skills column gap** - the Languages row sat far below Programming because the two-column
      list was one grid: the tall Methods row on the right set the height of the row the left shared,
      and the leftover went under Programming. The list is now two columns of their own
      (`<dl class="skill-col">` each, CAD/Programming/Languages left, FEA and simulation/Methods
      right), so every gap between rows is the same 1rem; below 720 px the columns dissolve and the
      rows come back in one list in their original order. Nothing in the list was reworded or
      reordered: it reads CAD, FEA and simulation, Programming, Methods, Languages as before.
- [ ] **About wording** - the About section was rewritten from the *About* block on your LinkedIn
      profile, so it now speaks about the work in general - the walk from concept to CAD to FEA,
      optimisation, smart materials, looking forward to new horizons - instead of retelling the
      internships, which moved to the **Experience and education** section of their own. Read it in
      your own voice and adjust anything that sounds unlike you.
- [x] **ECLift and XtraChallenge** - added to the About section: a third paragraph on ECLift, the
      aeronautical and drone engineering club of École Centrale de Lyon, which won the XtraChallenge
      2024 in Valencia and came back for the 2025 edition in July, and the team photo
      `assets/images/about/eclift-xtrachallenge-2025.webp` with the About text wrapping round it -
      the photo floats to the right at half again the plain aside column (31.5 rem = 504 px), the
      opening paragraphs set beside it and the rest of the copy runs the full column width under it
      (1200x800 WebP at 102 KB from the 6000x4000 `_ghub_ignore_my_pdfs/My_Photoes/ECLift.png`, the
      camera file dated 7 July 2025; the PNG stays gitignored), captioned "The ECLift team with the
      wing of its fixed-wing UAV at XtraChallenge 2025, Valencia." The competition is spelled
      **XtraChallenge** by its organisers (Xtra2 UPV) rather than ExtraChallenge, and the 2025 edition
      ran 8-11 July in Valencia. The paragraph says the photo's team won in 2024 and took part in 2025
      - nothing about a 2025 result, which is not confirmed anywhere.
- [x] **Establishment marks in the timeline - added, then removed** - each heading of the Experience
      and education timeline briefly carried a mark of the establishment it names, right after the
      name at 20 px: Ziegler Aerospace, École Centrale de Lyon, LTDS, Bauman Moscow State Technical
      University (the same file on both the MSc and the BSc) and Salut design bureau, each redrawn by
      eye on the 24 unit grid after the pictures you sent (`ESTABLISHMENTS` in `build_icons.py`),
      since none of the five exists as a square icon in any free set. On 18 Dec. 2026 you asked for
      them to come out rather than stand there as redrawings, so the timeline is plain text again:
      `ziegler.svg`, `ecl.svg`, `ltds.svg`, `bmstu.svg` and `salut.svg` are deleted,
      `ESTABLISHMENTS` is gone from `build_icons.py`, `.timeline .role img` and
      `.timeline .role .nowrap` are gone from `style.css` (the stamp was bumped again), and
      `README.md` and `assets/icons/LICENSE.txt` no longer describe the marks. The folder went from
      29 files to 34 for the marks, to 33 with the SpaceClaim change, and is back to 28 now.
- [x] **Ansys SpaceClaim wears the Ansys mark** - the CAD row's "Ansys SpaceClaim" pill showed a
      "SC" letter badge; it now shows the same `ansys.svg` as "Ansys Mechanical" in the FEA and
      simulation row, because SpaceClaim is an Ansys product and the yellow and black Ansys symbol
      says more at 18 px than two initials. `spaceclaim.svg` was deleted, the `BADGES` table in
      `build_icons.py` lost its entry, and the counts in `LICENSE.txt` and `README.md` went from 34
      to 33 files (nine badges to eight, six tool badges to five). The skills list still has the
      same twenty-four pills, twenty-three of them with a file of their own.
- [x] **Courses under the degrees** - on 18 Dec. 2026 the three university entries of the
      Experience and education timeline dropped their one-line summary and now read
      `Place. Courses: ...` with the five courses closest to that university and program, taken
      from `_ghub_ignore_my_pdfs/Gleb KOYKOV all transcripts.pdf` (which stays gitignored). The
      place and the other three timeline entries are untouched; both theses are still described
      on their project cards, which the timeline never repeated.
      - École Centrale de Lyon, MSc Aeronautics and Space, parcours Aerostructures: from the ECTS
        summaries on pages 1-2 - `ELC_A06` rotor dynamics in mechanical engineering, `MOD_08_1`
        fluid-structure interactions, `MOD_09_2` mechanics of composite materials and structures,
        `MOS_01_4` active control of noise and vibration (those four are in French on the
        transcript) and `S1_SCC_4` numerical simulations for solid and fluid mechanics, already
        written in English there.
      - Bauman Moscow State Technical University, MSc Rocket complexes and cosmonautics
        (2021-2023): from the course table on page 16 and its notarised English translation on
        pages 20-23 - spacecraft propulsion systems (term paper of the same name), design of
        spacecraft elements using composite materials (term project of the same name),
        optimisation of composite structures in rocket systems, dynamics of unfolding large-size
        space structures and design of transportation space systems.
      - Bauman Moscow State Technical University, BSc (2017-2021): from the course table on
        pages 3-5 and its notarised English translation on pages 8-11 - fundamentals of spacecraft
        design and spacecraft design and modelling (both with a term paper), dynamics of
        spacecraft, structural mechanics of spacecraft and software packages for structural
        analysis.
      The two Bauman entries follow the notarised translation, with the site's British spelling
      (`optimisation`, `modelling`); two calques were put into English - "construction mechanics
      of spacecraft" (`Строительная механика космических аппаратов`) and "software complexes for
      calculating structures" (`Программные комплексы расчета конструкций`). Every course named
      is listed on the transcript with a passing grade. No markup or style changed: the courses
      sit in the same `.timeline p` note as the place, so the stylesheet stamp stands.

## TODO before publishing

- [x] Canonical and Open Graph URLs point at `https://glebkoykov.github.io/` in `index.html` and
      at `https://glebkoykov.github.io/projects/<page>.html` in the eight files in `projects/`
      (done when the site moved to the user-site root).
- [ ] Decide on the CV download (see "Enabling the CV download" in `README.md`).
- [x] Images: all 25 `figure-ph` placeholders and the eight homepage card placeholders are now real
      images. They come from `Gleb KOYKOV project portfolio.pdf` (31 numbered figures with their own
      captions) and, wherever the PDF copy was cropped or downsampled, from the original media inside
      `Portfolio 1.docx` (18 EMF vector drawings re-rendered at 2880 px, 12 native rasters). Every
      figure of the PDF is used exactly once, so no image repeats across two pages:
      - `pipeline-shm.html`: SHM configuration, reference and defective pipe, mesh, torsion load case,
        amplitude comparison, plus the program block scheme as its own figure after the Approach
        paragraph
      - `psyche-spacecraft.html`: general view (the drawing sheet from the thesis) as the hero, the
        differential equation system set as text inside the Pontryagin bullet of *My contribution*, then
        internal configuration with the Mercury simplified solution, and the folded solar panels alone
        below them
      - `shaft-nonlinear.html`: shaft-blisk model as the hero, contact and damper models as a pair, then
        the linear solution and the three FRF comparisons
      - `asteroid-belt-bsc.html`: transfer solutions over the departure window, 3D spacecraft model
      - `electric-propulsion.html`: stationary plasma engine, descent trajectory
      - `piezo-wing.html`: Granta EduPack selection, simplified model and its deformation, full model
        and its deformation
      - `sma-solar-array.html`: folded-panel CubeSat model, von Mises stress at the end of the
        packaging phase
      - `solar-system.html`: plotted result of the simulation
- [x] Figure presentation on `pipeline-shm.html`: the configuration drawing and the workflow
      flowchart are portrait sheets, so both sit in a 28 rem centred column instead of the full
      width, and the five Results figures are contained in one 16:10 plate each - the CAD models
      differ in aspect ratio, and matching their height makes the rows line up. The fifth figure is
      alone on the last row, so it takes one column's width and centres itself.
- [x] Figure presentation on `psyche-spacecraft.html`: the Pontryagin system is the one figure that no
      longer ships as a picture - it is set in MathML inside the bullet that produced it, so it is
      selectable text that follows the reader's font size instead of a 1000 px WebP, at 1.5 rem - half
      again body text - so the sub- and superscripts stay open without zooming. The description the
      sheet carried as a caption is kept word for word under the set, in a `<figcaption>` like every
      other figure, and
      `fig05-equations-motion.webp` was deleted (the checker fails on an unreferenced file). In the
      Results grid the figures keep their own aspect ratios and fill their column edge to edge:
      internal configuration and the Mercury solution side by side, then the folded-panel view alone
      and centred. The 16:10 plate that had matched their heights was dropped because the white bars
      it left beside each image read as empty space, which made the first row 380 px against 447 px;
      the nearly square Mercury plot now takes 85% of its column instead, 388x380 against 456x380, so
      the row and both captions sit level again with no plate and no crop. The cost is 68 px of page
      margin to the right of that one card.
- [x] Two captions were re-pointed because the original wording promised something the thesis figures
      did not show: on `psyche-spacecraft.html`, "alternative transfer solutions" and "descent
      trajectory" describe figures that belong to the bachelor's and electric-propulsion pages, so those
      slots now carry the equation system and the folded-panel view, and the captions say so.
- [x] **Thesis drawing sheet** on `psyche-spacecraft.html` (figure 9): the general-view drawing of the
      spacecraft keeps its Russian title block, which names the supervisor (`Пров. Соболев И.А.`) and
      the department and group (`МГТУ им. Н.Э. Баумана, кафедра СМ1, группа СМ1-41М`). Reviewed and
      kept as it is: the drawing is the point of the figure and the block is part of the sheet, so
      cropping it would look like something was hidden.
- [ ] **Lowest-resolution figure**: the folded 3U CubeSat (`sma-solar-array.html`, 366x443) is the only
      source below 1000 px wide, because neither the PDF nor the DOCX holds a larger copy. It now sits
      in the Objective aside at about 1.15x instead of being stretched across the full column at 2.6x,
      so it is sharp on a desktop as well; a fresh export from the original CAD model would still be
      the better fix.
- [x] Every project now has its own card and its own page (eight in total), so none of them is demoted
      to a bullet list any more. All eight cards live in a single continuous grid, three columns wide
      (two below 960 px, one below 720 px), so they fill the rows in order - three, three, then two -
      with the strongest projects first and the coursework and personal projects at the end. Each card
      opens with a 640x400 thumbnail cropped from that project's most visual figure.
- [ ] Decide on English-only for now, or a French version under `/fr/` (recommended: separate
      folder, not a JavaScript toggle, so both versions stay indexable).

## Deliberately not included in this first version

- Dark mode, analytics, custom domain, animations - all easy to add later.
- Extra figures from the full reports - the eight pages now carry the numbers from the reports, but
  only the 31 portfolio figures; further figures (the austenite-fraction plots, the intermediate
  opening state) can be added later if the pages want them.
