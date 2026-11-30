# Journal des jalons : Portfolio v3

## Lancer

- Serveur de Nathan : `portfolio` (port 5500), ne pas y toucher. Ouvrir `http://localhost:5500/v3/`.
- Serveur de test J0 : `python -m http.server 4180` à la racine du projet, puis `http://localhost:4180/v3/`.
- Syntaxe : copier chaque module en `.mjs` puis `node --check` (voir J0).
- Test navigateur : script Python Playwright hors du dépôt (Chromium de `AppData/Local/ms-playwright`, `--use-angle=swiftshader`).

## État

| Jalon | État | Vérifié par Diapason |
|---|---|---|
| J0 Squelette | fait | oui, 2026-11-30 : navigateur intégré, http://localhost:5500/v3/ en 1280×800 ; Présentation affichée, 5 touches, Expériences : étagère, cassette, panneau ; console propre après Ctrl+F5 (une erreur `TEXTES_V3` venait de l'ancien data.js en cache) ; node --check des 10 modules ; js/, index.html, simple/ inchangés |
| J1 Parcours complet | fait | oui, 2026-11-30 : navigateur intégré 1280×800, entrée auto, Tab → focus visible sur les touches, Entrée sur Projets → étagère 7 cassettes = 7 PROJECTS, flèche + Entrée → fiche Latice, Échap → étagère ; console sans erreur. À reprendre : au retour, le focus revient sur la 1re cassette et non sur celle ouverte ; étiquettes de l'étagère qui se chevauchent (J2) ; bouton Retour qui mord sur le panneau de la fiche (J4) ; `window.__v3` et `console.info` de diagnostic à retirer au J4 |
| J2 Réalisme | à faire | non |
| J3 Audio | à faire | non |
| J4 Accessibilité et mobile | à faire | non |

## J0 : Squelette

### Fait
- `v3/` : `index.html` (importmap `../vendor/…`, `data.js`, GSAP, noscript, repli sans WebGL), `style.css` (reprise de la maquette), `js/` : `main`, `stage`, `materials`, `geometry` (roundedBox par ExtrudeGeometry, utilisé pour le boîtier et les touches), `device`, `cassette`, `director`, `screen`, `views`, `sound` (stub sans effet, pas de Tone).
- `TEXTES_V3` ajouté à la fin de `data.js` (autres blocs intacts) : bienvenue, bienvenueSous, retour, face, touches, son, muet, chargement, aCompleter, aVenir, sansWebgl, sansWebglLien, onglet.
- Au-delà du minimum : le parcours de la maquette est porté en entier (Projets, étagère, plongée, Retour, Compétences, Classique), sans l'avoir testé hors Expériences et Présentation.

### Critères mesurés
- Syntaxe : `for f in v3/js/*.js; do cp $f /tmp/x.mjs; node --check /tmp/x.mjs; done` : 10 modules `ok`, et `node --check data.js` : ok.
- Console sur `http://localhost:4180/v3/` (Chromium Playwright, 1280x800) : aucune erreur, aucune `pageerror`, aucune requête échouée. Restent des avertissements du pilote GL logiciel (« GPU stall due to ReadPixels », un « Blit feedback loop » de `glBlitFramebuffer`). L'avertissement `THREE.Clock` deprecated a été supprimé (horloge par `performance.now`).
- 5 touches : 5 boutons `#keys button` présents et visibles.
- Expériences : clic sur la touche, captures `j0-eject.png` (éjection puis travelling vers l'étagère des parties, cassette Compétences visible), puis `j0-experiences.png` (panneau « EXPÉRIENCES / AUTO-ENTREPRENEUR … » sur le verre, cassette Expériences dans l'appareil). Captures dans le dossier temporaire de la session, non versionnées. Les états intermédiaires « étagère » et « cassette en vol » n'ont pas de capture propre (rendu logiciel lent, instants manqués).
- Présentation : panneau lu après l'entrée (« NATHAN BILLAUD, Développeur full stack junior… »).
- Chaînes françaises dans `v3/js` : `grep -nE "\"[^\"]*(Bienvenue|Retour|Face|Chargement|Présentation|Votre )[^\"]*\"" v3/js/*.js` ne renvoie rien ; `grep -nE "[éèêàùçôîÉÀ]" v3/js/*.js` ne renvoie que deux commentaires (`director.js:44`, `main.js:58`). Aucun `aria-label` en dur dans `js/` : ceux de `views.js` viennent de `data.js` ; les autres sont dans `index.html`.
- Site racine : `git diff --stat -- js index.html simple` : sortie vide. `git status` : seuls `data.js` (ajout), `docs/JOURNAL.md`, `v3/`.

### Non mesuré
- Images par seconde, appels de dessin, triangles (J2) ; son (J3) ; mobile 360 px, tactile, reduced-motion, contraste (J4) ; Retour, plongée projet, Classique, parcours clavier (J1) ; repli sans WebGL (code écrit, non déclenché) ; carte graphique réelle (rendu logiciel seulement) ; navigateurs autres que Chromium.
- Le serveur de Nathan (5500) n'a pas été utilisé ; test sur mon serveur 4180, arrêté ensuite.

### Écarts et décisions
- La maquette complète a été portée d'un coup plutôt que Présentation + Expériences seulement (découpage identique, coût nul).
- Le texte `À compléter` (valeur factice des projets) est lu dans `TEXTES_V3.aCompleter` au lieu d'être en dur.
- Étiquette de cassette : `Face A` vient de `TEXTES_V3.face`. Teinte du verre laissée à .62 (la règle AA de .72 est du J4).
- `<noscript>` : texte français dans le HTML (inévitable sans JavaScript).
- Boîtier et touches en `roundedBox` dès J0 ; reste en `BoxGeometry` (J2).

### Bugs connus
- Aucun constaté. Le nom de la méthode `Clock` n'existe plus ; `dt` est plafonné à 0,1 s.

## J1 : Parcours complet

(2026-11-30)

### Fait
- Boutons de touches : `pointer-events: none` retiré (`v3/style.css`), ils reçoivent maintenant clic et toucher ; le raycast 3D reste en secours. Flèches pour passer d'une touche à l'autre et d'une cassette à l'autre dans la liste de l'étagère, focus sur le titre du panneau après une touche au clavier, Échap depuis le panneau rend le focus à la touche active.
- Chevauchement : choix = les clics sont **ignorés** tant que `state.busy` (pas de file d'attente).
- Entrée, 4 parties, étagère (une cassette par projet), plongée, Retour, Classique : déjà portés au J0, testés ici de bout en bout.
- Bug J0 des touches : corrigé (cause : `pointer-events: none` sur les boutons, donc seul le raycast 3D recevait le clic). Vérifié : `elementFromPoint` au centre d'une touche renvoie le bouton « Présentation ».

### Mesuré (Chromium Playwright, rendu logiciel, 1280x800, serveur 4180 arrêté ensuite)
- Souris : Expériences, Compétences, Présentation, Projets (étagère), fiche du projet 2, Retour (étagère), Retour (partie) : tous atteints, titres lus dans `#screen`.
- Toucher (`has_touch`, `tap`) : même parcours, même résultat.
- Cassettes : `shelf tapes 7 PROJECTS 7` (console) ; boutons de la liste d'étagère : 7.
- Clavier seul : Tab jusqu'à la touche Présentation (focus), flèche droite : Projets, flèche droite : Expériences, Entrée : panneau Expériences et focus sur son titre (H1), Échap : focus rendu à la touche Expériences, flèche droite + Entrée : Compétences ; Échap, flèche gauche x2 (Projets), Entrée : étagère, focus sur la première cassette (Brick Breaker) ; flèche droite : Latice ; Entrée : fiche, focus sur `#screen` ; Échap : étagère ; Échap : retour à Compétences. Anneau de focus : `:focus-visible` du CSS (aspect non vérifié sur capture).
- Clics rapides : 5 clics (Expériences, Compétences, Présentation, Expériences, Compétences) espacés de 180 ms. Politique : ignorés pendant un changement, donc seul le premier compte. Fin : 1 `#screen.on`, titre « Expériences », `state = section/experiences/busy=false`, `aria-current` sur une seule touche, caméra `pos (0,0,10.47)` `look (0,0.1,0)` = `frontPose()` (lue dans `window.__v3`). Puis clic Classique : URL `/simple/`.
- Console : aucune erreur, aucune `pageerror`, aucune requête échouée sur les 4 parcours (souris, toucher, clavier, rapide). Avertissements GL logiciel filtrés.
- `git diff --stat -- js index.html simple` : vide. `grep [éèêà…] v3/js` : commentaires seulement (plus de chaîne française dans le code).

### Non mesuré / réserves
- Pas de capture d'écran examinée (position des boutons sur les touches 3D mesurée par `elementFromPoint`, pas à l'œil). Mobile 360 px, reduced-motion, son, performances : J2 à J4. Téléphone réel et GPU réel non testés.
- `window.__v3` (diagnostic) et `console.info` laissés dans `main.js`. Retour pendant une animation : ignoré, comme les touches.
- Le chevauchement d'un clic sur une cassette pendant `back()` n'a pas été testé en rafale.
