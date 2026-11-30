Project: Portfolio v3 "cassette player" — the whole portfolio site is an old cassette player in 3D. Folder: C:/Users/natbi/OneDrive/Desktop/progammation/BUT3/Portfolio (run all commands from this folder). Today's date: 2026-11-30. Language: French (files and report).
Read first: CLAUDE.md, then docs/FICHE.md (validated sheet, the reference), then maquette/v3-apercu-projet.html (rough approved preview: reuse its scene, camera helpers and glass-screen projection), then data.js by searching (grep) PROFILE, EXPERIENCES, PROJECTS, COMPETENCES, TEXTES_V2 and reading only those blocks.
Useful user context: expert student developer (BUT3), Windows 11, judges the feel himself in the browser.
You write ONLY: maquette/v3/ (index.html and, if needed, one .js file). Do not touch: data.js, anything else in the repo, maquette/v3-apercu-projet.html. In parallel: nobody.
Progress: create maquette/v3/index.html early and complete it as you go; a cut must lose nothing.
Budget: about 160 k tokens. Reached: write your file and report TERMINÉ AVEC RÉSERVES.
Project dependencies allowed: none to install. Load Three.js and GSAP from the repo's vendor/ folder (see how index.html at the root uses an importmap for vendor/three/three.module.js; look in vendor/gsap/ for the file). No network call, no remote font (use local fonts from vendor/fonts/ if useful, else system fonts).
Filter your commands' output (grep, tail, head).
Server: a static server already runs on port 5500 at the repo root (http://localhost:5500/maquette/v3/). Use it; do not start another one on 5500, kill no process.

Role: interface designer; you write ONE clickable mock-up, nothing else. It is a mock-up, not the product: plausible, readable code, but no audio, no polish of every edge case.

To deliver (maquette/v3/index.html), all screens linked together, real texts read from ../../data.js (load it with a classic <script src>, it defines globals; never copy texts by hand):
1. Entrance, automatic: the camera starts behind the player in the dark (back panel visible), travels around to the front (≈4 s), the player powers on (LEDs, screen light), a welcome message appears on the screen (temporary text in a single const at the top of the file, marked as to move to data.js TEXTES_V3 later). Then the Présentation screen.
2. The device, built in code: brushed aluminium case, window with a cassette (label with the section name, two reels that turn), LED strip top right, 5 cream keys at the bottom with their labels: Présentation, Projets, Expériences, Compétences, Classique. Keys clickable (raycast) AND keyboard-reachable (hidden HTML buttons or a visible key bar mirrored to the 3D keys; focus visible). Pressed key goes down.
3. Section change: the cassette ejects (up), the camera travels around the device (short orbit, ≈1.5 s total), a new cassette with the section name on its label comes in, the camera returns front. "Classique" key: link to ../../simple/.
4. Screen: HTML glass panel (backdrop-filter blur) placed over the cassette window by projecting its corners every frame (as in the preview), reels visible behind. Présentation: name, roles/intro, Limoges, e-mail, GitHub, LinkedIn. Expériences: list from EXPERIENCES (title, dates, role, text or bullets), scrollable inside the panel. Compétences: list from COMPETENCES.
5. Projets: camera centres on a shelf of cassettes beside the device (one per project, title on the label); the user chooses on the shelf (click a cassette, or keyboard list); the chosen cassette flies into the device, then the camera dives into the screen until it fills ~90% of the view; the panel shows the project (title, tagline, the sections present, images from ../../simple/<image path>, links). A "Retour" control backs the camera out and returns to the shelf.
6. Mobile (< 768 px wide): same 3D, tighter camera framing (screen up, keys within thumb reach), shorter travels. Desktop and 360 px must both work, no horizontal scroll.
7. prefers-reduced-motion: no travelling, cuts or fades instead, reels still.
Colours: background #0e0f12, case #b9bcc2 (metal), keys #e9e6dc, LEDs #3bd16f and #e5484d, accent #2337d8. No brand name, logo or label text copied from any real product.

Visual check: open the page in a headless browser if one is available (e.g. Playwright already installed; do not install anything), take AT MOST ONE screenshot per screen (entrance end, Présentation, Projets shelf, project open, Expériences, a 375 px wide view), look, fix. If no tool exists, say "contrôle visuel non fait". Check the browser console has no errors (if you can).

Report (10 lines max, first line a status TERMINÉ / TERMINÉ AVEC RÉSERVES / BESOIN DE CONTEXTE / BLOQUÉ): the file path, screens done, visual check done or not, deviations from the sheet, what is not verified.
