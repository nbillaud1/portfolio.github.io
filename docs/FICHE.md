# Fiche projet : Portfolio v3 « lecteur cassette »

Statut : validée le 2026-11-30 par l'utilisateur · Dernière modification : 2026-11-30
Une page, en mots simples. Rien n'est construit avant validation.

## 1. Pourquoi
- But : une troisième version du portfolio où tout le site est un vieux lecteur cassette en 3D. Les touches du bas mènent aux parties, la fenêtre de la cassette sert d'écran.
- Pour qui : public (recruteurs, jury BUT).
- Critères de réussite :
  - on atteint chaque partie depuis les touches, à la souris, au doigt et au clavier ;
  - le texte de l'écran se lit (contraste AA) sur le verre dépoli, avec les bobines qui tournent derrière ;
  - 60 i/s sur l'ordinateur de Nathan, fluide sur son téléphone (hypothèse, à confirmer : probable) ;
  - avec `prefers-reduced-motion`, pas de travelling : des fondus.

## 2. Quoi
- Forme : site web statique dans `v3/`, ni lien depuis le site ni push. La décision de remplacer la racine viendra plus tard.
- Fonctions MVP :
  1. Entrée automatique : pendant le chargement, la caméra part de derrière l'appareil (dans le noir) et passe devant. L'appareil s'allume (LED, écran) avec un message de bienvenue, sans son. La musique démarre au premier clic sur une touche.
  2. Cinq touches = cinq parties, de gauche à droite : Présentation (+ contact), Projets, Expériences, Compétences, Version classique (vers `simple/`).
  3. Changement de partie : la cassette en place s'éjecte, la caméra va à une étagère des parties, la cassette de la bonne partie en sort et vient s'installer dans l'appareil, retour devant.
  4. Écran : texte sur verre dépoli, bobines qui tournent derrière.
  5. Projets : la caméra se centre sur une étagère 3D de cassettes debout, vue de biais (comme l'aperçu du 2026-11-30, une par projet) et on choisit là-bas. La cassette choisie entre dans l'appareil, puis la caméra plonge dans l'écran, qui affiche la fiche du projet. Retour : la caméra recule.
  6. Son : musique du moteur existant (un genre par partie) + bruits mécaniques (touches, moteur, bande).
  7. Mobile : même 3D, caméra cadrée serrée, travellings raccourcis.
- Plus tard : VU-mètre des LED qui suit la musique, compteur de bande comme indicateur de page, molette = avance ou rembobinage des bobines.
- Hors périmètre : publication, nouveaux textes (tout vient de `data.js`), boîte à rythmes.

## 3. Comment
- Techs : Three.js (déjà dans `vendor/three/`), GSAP (déjà dans `vendor/gsap/`) pour les travellings, HTML/CSS/JS sans build. Pourquoi : déjà dans le dépôt, rien à installer. Prix : modèle fait en code, moins réaliste qu'un modèle sculpté. Écartés : modèle glTF téléchargé, framework.
- Données : textes lus depuis `data.js` (partagé, rien en dur). Les textes propres à la v3 (bienvenue, libellés des touches) vont dans un nouveau bloc `TEXTES_V3` (hypothèse, à confirmer : probable).
- Style : métal gris sur fond sombre. Fond #0e0f12, boîtier alu brossé #b9bcc2, touches #e9e6dc, LED #3bd16f et #e5484d, accent cobalt #2337d8. Inspiré de la capture, sans marque, logo ni étiquette recopiés. DA propre à la v3 : le glassmorphism, interdit dans « Tempo », y est voulu.
- Genres par partie : Présentation ambient, Projets house, Expériences soul/funk, Compétences boom bap (hypothèse, à confirmer : probable).
- Contraintes : budget 0, pas d'échéance, accessibilité (focus visible, clavier, reduced-motion, AA), responsive jusqu'à 360px.

## 4. Décisions
| Sujet | Choix | Décidé le |
|---|---|---|
| Thème | lecteur cassette 3D, Three.js | 2026-11-30 (Nathan) |
| Publication | pas pour l'instant ; `v3/`, place définitive décidée plus tard | 2026-11-30 (Nathan) |
| Touches | 1 touche = 1 partie | 2026-11-30 (Nathan) |
| Parties | Présentation (+ contact), Projets, Expériences, Compétences, Version classique : 5 touches | 2026-11-30 (Nathan) |
| Changement de partie | éjection, travelling vers l'étagère des parties, la bonne cassette s'installe | 2026-11-30 (Nathan, remplace « orbite autour de l'appareil ») |
| Vue projet | étagère, puis cassette dans l'appareil, puis plongée dans l'écran | 2026-11-30 (Nathan, après aperçu) |
| Entrée | plan automatique, son au premier clic | 2026-11-30 (Nathan) |
| Son | musique + bruits mécaniques | 2026-11-30 (Nathan) |
| Modèle 3D | construit en code | 2026-11-30 (Nathan) |
| Style | métal gris, fond sombre | 2026-11-30 (Nathan) |
| Mobile | 3D adaptée | 2026-11-30 (Nathan) |
| Réalisme | toujours en code, rendu soigné : bords arrondis, vis et grilles, métal brossé et plastique translucide (PBR), étiquettes manuscrites, éclairage d'ambiance, ombres douces, lueur des LED ; jalon dédié | 2026-11-30 (Nathan) |
| Échéance | aucune | 2026-11-30 (Nathan) |

Changements après validation : 2026-11-30, changement de partie par l'étagère des parties et étagère projets en 3D comme l'aperçu ; demandé par Nathan, donc revalidé le 2026-11-30.
2026-11-30 (point d'étape architecture, Nathan) : étiquettes en Fraunces italique (pas de police manuscrite téléchargée) ; bouton muet/son visible sur l'appareil + raccourci M ; bruits mécaniques sur leur propre bus, `js/audio.js` non modifié.

## 5. Suite
- Étape suivante et coût : maquette cliquable (entrée, Présentation, Projets avec étagère et plongée, Expériences, Compétences), à partir de l'aperçu. Un exécutant sonnet, environ 100 à 165 k tokens, soit 6 à 11 points de la fenêtre de 5 h (repère HelpOSum, non mesuré ici). Ensuite conception (opus, environ 40 k), puis 2 à 3 jalons l'un après l'autre. Total estimé : 2 à 3 fenêtres de 5 h.
- Maquette validée : `maquette/v3/index.html` (commit 18d5275), validée le 2026-11-30 par Nathan pour les mouvements et l'enchaînement ; le rendu des assets est à refaire (jalon réalisme).
- Outils vus au cadrage : navigateur intégré (serveur `portfolio`), questions à boutons avec aperçu, Artifact privé. Figma présent mais non authentifié.
- Questions ouvertes : mise en page de Présentation, Expériences et Compétences sur l'écran (tranchée par la maquette).
