Project: Portfolio v3 "cassette player" — the whole portfolio site is an old cassette player in 3D (Three.js). Folder: C:/Users/natbi/OneDrive/Desktop/progammation/BUT3/Portfolio (run all commands from this folder). Today's date: 2026-11-30. Language: French (files and report).
Read first: CLAUDE.md, then docs/FICHE.md (validated sheet), then maquette/v3/index.html (validated mock-up: the reference for movements and flow; its rendering is NOT the reference, assets must become realistic). Then, by searching only: js/audio.js and js/genres.js (existing music engine to reuse: exports, start(), genre switch), index.html at the root (importmap, vendor loading), vendor/ listing, data.js block names.
Useful user context: expert student developer; Windows 11; Pro plan, so milestones run one after another; budget 0, nothing to install.
You write ONLY: docs/ARCHITECTURE.md. Do not touch anything else. In parallel: nobody.
Progress: create docs/ARCHITECTURE.md early and complete it as you go.
Budget: about 60 k tokens. Reached: write your file and report TERMINÉ AVEC RÉSERVES.
Project dependencies allowed: none (Three.js r-version in vendor/three, GSAP in vendor/gsap, Tone/smplr in vendor/).
Filter your commands' output (grep, tail, head).

Role: architect. Produce docs/ARCHITECTURE.md (1500 words at most, no padding) with:
- the decision at the top (3 reasons, the price to pay);
- module split of v3/ (static, no build, ES modules + importmap like the root index.html): scene/device building, cassettes and shelves, camera director (entrance, section change via the section shelf, projects shelf, dive into the screen, back), glass screen (HTML panel projected on the window), content rendering from data.js (+ new TEXTES_V3 block to add to data.js: welcome, key labels, Retour), audio (reuse js/audio.js genres: Présentation ambient, Projets house, Expériences soul/funk, Compétences boom bap; mechanical sounds: key click, motor, tape hiss, eject — generated with Tone or Web Audio, no download), accessibility (keyboard, focus, prefers-reduced-motion, AA), mobile framing;
- the realism approach in code, compared on 2 or 3 options (e.g. RoundedBoxGeometry + MeshPhysicalMaterial + RoomEnvironment/PMREM + canvas-generated brushed-metal and label textures + soft shadows + light bloom on LEDs, vs lighter variants), with the performance budget (target 60 fps desktop, smooth on a mid phone; draw calls, texture sizes, pixel ratio cap) and what is checked in vendor/ (which three/examples/jsm add-ons are present: verify, do not assume);
- milestones J0…Jn, each with measurable criteria and how to measure them (screenshot, console, fps counter, keyboard path). J0 = smallest skeleton that runs in v3/ (device + keys + one section via the shelf, texts from data.js). Include a dedicated realism milestone and an audio milestone. Estimate each milestone's size (small / medium);
- risks and open points (things to decide by Nathan are listed, never decided by you).
Report: 10 lines max, first line a status (TERMINÉ / TERMINÉ AVEC RÉSERVES / BESOIN DE CONTEXTE / BLOQUÉ).
