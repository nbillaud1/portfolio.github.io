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
| J1 Parcours complet | à faire | non |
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
