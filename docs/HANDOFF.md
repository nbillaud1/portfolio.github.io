# Handoff : Portfolio v3 « lecteur cassette » (2026-11-30)

Dernière visite : 2026-12-04 (J2 lancé ; dossier déplacé de OneDrive vers C:/Users/natbi/Desktop/progammation/BUT3/Portfolio)
Jalon : J1 fait et vérifié ; prochain J2 (réalisme)
Fiche : validée le 2026-11-30 · Maquette : `maquette/v3/index.html` validée le 2026-11-30 (mouvements et enchaînement ; rendu à refaire)

Ordre de lecture : `CLAUDE.md`, ce fichier, `docs/FICHE.md`.

## Reprise
- Avec le skill : `/diapason C:/Users/natbi/OneDrive/Desktop/progammation/BUT3/Portfolio`.
- Sans le skill : « Tu es le Diapason de ce projet. Lis CLAUDE.md puis docs/HANDOFF.md. Tu pilotes, tu délègues chaque tâche à un agent du bon modèle, tu vérifies toi-même avant de dire que c'est fini, et tu rends compte brièvement. Commence par "Reprise immédiate". »

Git : 7fdd27f avant la v3. Plafond 8 Ko.

## Demandes de Nathan (mot pour mot)
- 2026-11-30 : « Je veux que tu fasses une v3 au site, que tu ne publie pas pour l'instant, je veux que tout le site soit un "old music player" (voir capture), fait en TriJS, il faut que l'on puisse naviguer via les boutons du bas et que le centre soit un écran (quand il y a du texte, il est sur un fond glass morphisme et derrière, une animation des deux cercles de l'objet qui tournent). »
- 2026-11-30 (vue projet) : « quand on clique sur le bouton de projet, on se centre sur l'étagère et c'est depuis là-bas que l'on le choisit, pour revenir dans l'appareil et plonger dans l'écran »

## État
- [V 2026-11-30] Fiche validée (`docs/FICHE.md`).
- [V 2026-11-30] Aperçu vue projet testé dans le navigateur intégré (variantes A et B fonctionnent), artifact privé https://claude.ai/artifact/FvziZJtWwV4Dn3Y6nzpaki.
- Hypothèses : genres musicaux par partie repris de la version actuelle ; textes v3 dans `TEXTES_V3`.
- Installé, acheté, publié : rien.

## Agents lancés
| Agent | Tâche | Modèle | Fichier | Statut | Brief | Coût |
|---|---|---|---|---|---|---|
| maquette | maquette cliquable v3 | sonnet | `maquette/v3/index.html` | terminé (2 passes, ≈ 180 k tokens au total) (2026-11-30 : pas de son, Compétences et reduced-motion non vérifiés, aucune image projet dans simple/assets) | `docs/briefs/01-maquette.md` | non mesuré |
| conception | ARCHITECTURE.md et jalons | opus | `docs/ARCHITECTURE.md` | terminé 2026-11-30, vérifié (vendor r186 sans jsm, postprocessing 6.39.6, TONE_URL relatif, smplr en réseau) | `docs/briefs/02-conception.md` | 54 k tokens, 4 min, 5 h 17→21 % |
| j0 | J0 squelette `v3/` + `TEXTES_V3` | sonnet | `v3/`, `docs/JOURNAL.md` | terminé et vérifié 2026-11-30 | `docs/briefs/03-j0.md` | 87 k tokens, 5,5 min |
| j1 | J1 parcours complet + clavier | sonnet | `v3/`, `docs/JOURNAL.md` | terminé et vérifié 2026-11-30 | `docs/briefs/04-j1.md` | 50 k tokens, 6 min |
| j2 | J2 réalisme (option B + palier C) | sonnet | `v3/`, `docs/JOURNAL.md`, `docs/captures/j2/` | en cours (lancé 2026-12-04, 5 h 34 %, hebdo 6 %) | `docs/briefs/05-j2.md` | estimé ≈ 160 k |

## Pistes abandonnées et pièges
- 2026-11-30 : un serveur tourne déjà sur 5500 (hors de cette session) ; `preview_start` bascule sur 5501 sans démarrer. Lire http://localhost:5500/ directement, sans y toucher.
- L'onglet du navigateur intégré ouvert sur un fichier local (data:) n'a pas de réseau : passer par le serveur `portfolio` (port 5500).
- Un HTML local sans `<meta charset="utf-8">` affiche mal les accents via le serveur Python.

## Décisions
- 2026-11-30 : cadrage complet, voir la fiche (section 4).
- 2026-11-30 : architecture validée (« Continuer ») ; Fraunces italique, bouton son visible + M, bruits à part sans toucher `audio.js` (fiche §4).
- 2026-11-30 : changement de partie par une étagère des parties (remplace l'orbite) ; étagère projets en 3D ; maquette validée ; réalisme en code soigné.

## Reprise immédiate
1. Agent j2 en cours (Nathan : « Continuer avec J2 », 2026-12-04) : vérifier captures `docs/captures/j2/`, ?debug=1, console ; puis point d'étape (captures jugées par Nathan).
2. Petits défauts notés dans `docs/JOURNAL.md` (J1) à reprendre en J2 et J4.

## En attente de Nathan
- Rien (point d'étape architecture répondu le 2026-11-30).

## Coûts mesurés
- Quota au lancement de la maquette : 5 h 6 %, hebdo 7 %. Après la maquette (2 passes) : 5 h 16 %, hebdo 8 %.
