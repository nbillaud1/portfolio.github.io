# Architecture : Portfolio v3 « lecteur cassette »

Date : 2026-11-30. Sources : `docs/FICHE.md` (validée), `maquette/v3/index.html` (mouvements validés), `js/audio.js`, `js/genres.js`, `index.html`, `vendor/`, `data.js`.

## 1. Décision

On reprend la maquette telle quelle pour les mouvements et l'enchaînement, et on la découpe en modules ES dans `v3/` (importmap, sans build). Le réalisme vient de l'option B (§4) : bords arrondis par `ExtrudeGeometry`, PBR, environnement PMREM fait en code, textures générées sur canvas, une seule ombre douce et une lueur sur les LED, avec un palier allégé (option C) pour les téléphones. La musique réutilise `js/audio.js` sans le modifier.

Trois raisons :
1. La maquette validée contient déjà toute la logique (poses, `eject`, `visit`, `bring`, `divePose`, `placeScreen`) : on la découpe, on ne la réécrit pas.
2. Tout est déjà dans `vendor/` : Three r186, postprocessing 6.39.6 (déjà utilisé avec cette version de Three par `js/scene.js` à la racine), GSAP, Tone, smplr. Rien à installer.
3. L'ordre de `GENRES` (ambient 0, house 1, soul 2, boom bap 3) suit déjà celui des quatre premières touches, donc `audio.goTo(index)` suffit.

Le prix à payer :
- Moins fin qu'un modèle sculpté : ni micro-rayures ni usure peinte.
- `vendor/three` n'a que `three.module.js` et `three.core.js`, sans `examples/jsm` (vérifié) : ni `RoundedBoxGeometry`, ni `RoomEnvironment`, ni `EffectComposer` de Three, ni `Stats`. Remplacés par environ 60 lignes maison et le composer de `postprocessing`.
- Deux pièges de `js/audio.js` à contourner depuis `v3/` (§3.6).

## 2. Options écartées

- Réécrire depuis zéro : perd les mouvements validés. glTF, framework, build : écartés par la fiche.
- Copier `js/audio.js` dans `v3/` : deux moteurs à maintenir. On l'importe par `../js/audio.js`.
- Option A « tout physique » (§4) : trop lourde pour un téléphone moyen.

## 3. Découpage de `v3/`

```
v3/index.html      canvas, calque HTML (touches, écran, étagère, Retour), importmap
v3/style.css       DA v3, verre, focus, reduced-motion, mobile
v3/js/main.js      état (intro|section|shelf|project), touches, clavier
v3/js/stage.js     renderer, PMREM, lumières, ombre, post-traitement, boucle, palier
v3/js/materials.js textures canvas (alu, grille, étiquettes), matériaux partagés
v3/js/geometry.js  roundedBox via ExtrudeGeometry + bevel
v3/js/device.js    boîtier, touches, fenêtre, LED, vis ; SLOT, coins de l'écran
v3/js/cassette.js  makeCassette, bobines, makeShelf
v3/js/director.js  poses, moveCam, eject, visit, bring, entrée, plongée, retour
v3/js/screen.js    placeScreen, showPanel, hidePanel, focus
v3/js/views.js     HTML depuis data.js (4 parties + fiche projet)
v3/js/sound.js     createAudio, bruits mécaniques, muet
```

### 3.1 Chargement (`v3/index.html`)
- Importmap reprise de la racine, avec des chemins en `../vendor/…` : `three`, `postprocessing`, `smplr`.
- Scripts classiques, avant le module : `../data.js` (c'est lui qui crée `TEXTES_V2`, que `genres.js` lit au chargement), `../vendor/gsap/gsap.min.js`, et `../vendor/tone/Tone.js` avec `defer` (piège §3.6).
- Polices : `../vendor/fonts/bricolage-grotesque/standard.css`, comme la maquette.
- `<noscript>` et absence de WebGL : un lien vers `../simple/`.

### 3.2 Scène et appareil
`stage.js` possède la boucle unique (`onFrame(fn)`). `device.js` et `cassette.js` construisent des `Group` sans connaître la caméra. Vis en `InstancedMesh` ; les cassettes partagent géométries et matériaux, seule l'étiquette change (`CanvasTexture` 512×256).

### 3.3 Réalisateur (caméra)
Repris de la maquette (`pose {pos, look}` animée par GSAP, `fitDist`). Entrée : orbite de derrière vers l'avant, allumage. Partie : `eject`, `visit(étagère des parties)`, `bring`, face. Projets : `visit(étagère projets)`, choix, `bring`, `divePose` ; Retour recule. Un verrou `busy` empêche deux travellings simultanés. Reduced-motion : fondu au noir de 300 ms et placement direct. Mobile : durées × 0,6, cadrage serré.

### 3.4 Écran en verre
Le calque HTML `#screen` est placé sur la projection des deux coins de la fenêtre (`placeScreen`, à chaque image). Le verre dépoli vient de `backdrop-filter: blur()` sur le canvas, avec une teinte sombre minimale (§3.7). Sous 768 px, le panneau s'étire comme dans la maquette.

### 3.5 Contenu
`views.js` affiche tels quels (échappés) `PROFILE`, `EXPERIENCES`, `PROJECTS`, `COMPETENCES`, `TEXTES.pageProjet`, `TEXTES_V2.presentation`. Nouveau bloc `TEXTES_V3` dans `data.js` (seul ajout hors `v3/`), clés de la maquette : `bienvenue`, `bienvenueSous`, `retour`, `face`, `touches.{presentation, projets, experiences, competences, classique}`, plus `son`, `muet`, `chargement`.

### 3.6 Audio (`sound.js`)
- `createAudio({ mobile, reduced, onStateChange })`, `start()` au premier clic sur une touche, `goTo(i)` à l'arrivée de la cassette, `frame(dt)` dans la boucle, `dispose()` sur `pagehide`.
- Présentation 0 (ambient), Projets 1 (house), Expériences 2 (soul/funk), Compétences 3 (boom bap). Classique navigue vers `../simple/` sans musique.
- Piège 1 : `TONE_URL = 'vendor/tone/Tone.js'` se résout depuis le document, donc vers `v3/vendor/…`, absent. `loadTone()` regardant d'abord `window.Tone`, charger `<script defer src="../vendor/tone/Tone.js">` suffit, sans toucher `audio.js`.
- Piège 2 : smplr télécharge ses échantillons (`smpldsnds.github.io`, `gleitz.github.io`) ; hors ligne, des instruments restent muets, comme à la racine.
- Bruits mécaniques, sans téléchargement, avec `window.Tone` (même contexte qu'`audio.js`, via `T.setContext`) : clic de touche (bruit passe-haut, 15 ms), moteur (oscillateur 50–60 Hz très bas + bruit rose filtré), souffle de bande (bruit rose passe-bande, environ −38 dB, pendant la lecture), éjection (clic puis glissando de bruit filtré, 250 ms). Rien avant le premier clic. Les bruits suivent `audio.muted`. Bus de sortie : `Tone.getDestination()` + gain propre, le plus simple (non vérifié face au limiteur d'`audio.js`, point ouvert 3).

### 3.7 Accessibilité
- Touches = vrais `<button>` posés sur les touches 3D (`placeKeys`), `aria-pressed` sur la touche enfoncée, focus visible (anneau 2 px cobalt doublé de blanc).
- Étagère : liste HTML `#shelfList`, parcourue aux flèches ; Échap et Retour reculent.
- Après un changement de partie, focus sur le titre du panneau (`tabindex="-1"`) et annonce `aria-live="polite"`.
- Reduced-motion : fondus, bobines et LED fixes, pas d'orbite.
- AA : teinte du verre jamais sous `rgba(14,15,18,.72)`, vérifiée sur le pire fond à la pipette des DevTools.
- Mobile : pas de survol au toucher, cibles de 44 px au moins, cadrage vérifié à 360 px.

## 4. Réalisme en code

| | A « tout physique » | B équilibrée (retenue) | C légère (palier mobile) |
|---|---|---|---|
| Formes | `ExtrudeGeometry` arrondi partout, vis et grilles en vraie géométrie | arrondi sur le boîtier, les touches et les cassettes ; vis en `InstancedMesh` ; grille en texture (alpha et normales générées) | arrondi seulement sur le boîtier et les touches |
| Matériaux | `MeshPhysicalMaterial` partout, coque de cassette en `transmission` | Physical sur l'alu (`anisotropy`, présent en r186, vérifié) et sur les touches (`clearcoat`) ; coque de cassette transparente sans transmission ; Standard ailleurs | Standard partout |
| Environnement | PMREM d'une pièce détaillée | PMREM `fromScene` d'une pièce simple (déjà dans la maquette) | le même, calculé une fois |
| Ombres | `PCFSoftShadowMap` 2048, plusieurs lumières | une lumière à ombre, 1024, `VSMShadowMap`, figée après l'entrée (`shadowMap.autoUpdate=false`, mise à jour pendant les travellings seulement), plus une ombre de contact (dégradé canvas) | l'ombre de contact seule |
| Lueur des LED | `BloomEffect` plein écran, plus SMAA et SSAO | `SelectiveBloomEffect` sur les LED et la fenêtre, plus SMAA (postprocessing) | LED émissives et un sprite de halo, sans post-traitement |
| Étiquettes | textures 1024 | canvas 512×256, police manuscrite libre si présente dans `vendor/fonts` (absente : non vérifié qu'il en existe une, Fraunces italique en repli) | les mêmes |

Budget de performance (cibles, non mesurées) :
- Ordinateur, palier B : 60 i/s, moins de 150 appels de dessin (`renderer.info.render.calls`), moins de 300 k triangles, textures de 1024² au plus, `pixelRatio` plafonné à 2.
- Téléphone, palier C : 30 à 60 i/s réguliers, moins de 100 appels de dessin, `pixelRatio` plafonné à 1,5, pas de post-traitement.
- Choix du palier : C si `innerWidth < 768` ou `hardwareConcurrency <= 4`. Si la moyenne tombe sous 45 i/s pendant 2 s, on passe automatiquement à C, sans revenir en arrière.

## 5. Jalons

Chaque jalon se mesure sur le serveur `portfolio` (`http://localhost:5500/v3/`), avec `?debug=1` pour afficher le compteur d'images par seconde et le nombre d'appels de dessin.

- **J0 Squelette** (petit). Contenu : `v3/` avec les modules de §3 (géométrie de la maquette, simple), le bloc `TEXTES_V3` dans `data.js`, la touche Présentation et une partie atteinte par l'étagère des parties.
  Critères : console sans erreur ; 5 touches visibles ; Expériences enchaîne éjection, étagère, cassette, panneau (capture) ; un `grep` des chaînes françaises dans `v3/js` ne renvoie que des `aria-label`.
- **J1 Parcours complet** (moyen). Contenu : les 4 parties, l'étagère projets, la plongée, Retour, Classique vers `../simple/`, l'entrée automatique.
  Critères : chaque partie est atteinte à la souris, au doigt (émulation tactile des DevTools) et au clavier seul (Tab, Entrée, flèches, Échap), avec un parcours écrit pas à pas. Tous les projets de `PROJECTS` sont sur l'étagère. Aucun travelling ne se chevauche en cliquant vite.
- **J2 Réalisme** (moyen). Contenu : option B, avec le palier C.
  Critères : captures avant et après, sous le même angle, jugées par Nathan. En palier B, 60 i/s (compteur) et moins de 150 appels de dessin ; en palier C, moins de 100. Aucune texture au-dessus de 1024 (vérification dans la console sur les matériaux).
- **J3 Audio** (petit). Contenu : `sound.js`, la musique par partie, les 4 bruits, le bouton de son.
  Critères : aucun son avant le premier clic. Le genre change à l'arrivée de la cassette (`audio.active` dans la console). Les bruits sont entendus, et le bouton muet coupe tout. Pas d'erreur Tone dans la console. Test à l'oreille par Nathan sur sa carte à 96 kHz.
- **J4 Accessibilité et mobile** (petit). Contenu : focus, `aria-live`, reduced-motion, cadrage à 360 px.
  Critères : contraste d'au moins 4,5:1 mesuré à la pipette sur le pire fond. Avec reduced-motion émulé : aucun travelling, que des fondus (capture vidéo ou constat noté). Aucun débordement horizontal à 360 × 640 (capture). Téléphone de Nathan : fluide, de son avis.

## 6. Risques

- `backdrop-filter` sur un canvas qui change à chaque image coûte cher sur mobile. Repli palier C : teinte à 0,85 sans flou.
- Bloom sélectif et ombre VSM sous 60 i/s : repli SMAA seul, ombre figée.
- `Tone.js` (345 ko) en `defer` alourdit la première visite : repli, l'injecter au premier survol d'une touche.
- Panneau HTML décalé d'une image pendant la plongée : garder `placeScreen` après `render`, comme la maquette.

## 7. Points ouverts (à trancher par Nathan)

1. Police manuscrite des étiquettes : `vendor/fonts` ne contient que Bricolage Grotesque et Fraunces. En ajouter une, libre, est un téléchargement qui demande son accord.
2. Bouton de son visible en permanence (et son emplacement), ou seulement un raccourci clavier ?
3. Bus des bruits mécaniques : sous le limiteur d'`audio.js` (il faudrait alors exporter `masterIn` en dehors de `debug`, donc modifier `audio.js`) ou à part ?
4. Accepter que des instruments restent muets hors ligne (échantillons smplr) ?
5. Seuils du palier C (largeur sous 768 px, 4 cœurs au plus) : à confirmer sur son téléphone.

Réponses du 2026-11-30 : 1. Fraunces italique, rien à télécharger (Nathan). 2. Bouton visible + raccourci M (Nathan). 3. Bus à part, `audio.js` intact (Nathan). 4. Accepté par défaut, comme à la racine (délégué). 5. Seuils proposés gardés, à vérifier au J4 sur le téléphone de Nathan (délégué).
