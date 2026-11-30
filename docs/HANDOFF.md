# Handoff : Portfolio v3 « lecteur cassette » (2026-11-30)

Dernière visite : 2026-11-30
Jalon : maquette cliquable
Fiche : validée le 2026-11-30 · Maquette : pas encore (aperçu vue projet : `maquette/v3-apercu-projet.html`)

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
| maquette | maquette cliquable v3 | sonnet | `maquette/v3/index.html` | terminé avec réserves (2026-11-30 : pas de son, Compétences et reduced-motion non vérifiés, aucune image projet dans simple/assets) | `docs/briefs/01-maquette.md` | non mesuré |

## Pistes abandonnées et pièges
- L'onglet du navigateur intégré ouvert sur un fichier local (data:) n'a pas de réseau : passer par le serveur `portfolio` (port 5500).
- Un HTML local sans `<meta charset="utf-8">` affiche mal les accents via le serveur Python.

## Décisions
- 2026-11-30 : cadrage complet, voir la fiche (section 4).

## Reprise immédiate
1. Lire le quota et appliquer les seuils.
2. Si la maquette n'est pas terminée : relancer `docs/briefs/01-maquette.md` (dia-executant, sonnet). Sinon : la vérifier, puis point d'étape « Continuer (= maquette validée) / Ajuster / Arrêter ».

## En attente de Nathan
- 2026-11-30 : validation de la maquette ajustée (étagère des parties + étagère projets 3D, correction de la taille au chargement), vérifiée par Diapason : Expériences par l étagère, Projets, choix ERP IUT au clic 3D, Retour, console propre. Non essayé : mobile 375 px après ajustement, reduced-motion.

## Coûts mesurés
- Quota au lancement de la maquette : 5 h 6 %, hebdo 7 %.
