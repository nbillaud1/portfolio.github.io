// Contenu du portfolio : c'est le seul fichier à modifier pour mettre à jour les textes,
// du site simple (simple/) comme de la version musicale (racine).
// Une section de projet absente de `sections` affiche un Lorem Ipsum.

const LOREM = [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
];

const PROFILE = {
    name: "Nathan Billaud",
    status: "BUT Informatique · 3ᵉ année",
    school: "IUT de Limoges",
    intro: "Actuellement à la recherche d'une alternance et d'une école d'ingénieur à partir de Septembre 2027, je peux m'intégrer à votre entreprise afin de développer des services facilitant votre quotidien (sites web, applications, etc.). En dehors du code, je suis passionné par la musique.",
    github: "https://github.com/nbillaud1",
    email: "natbildev@gmail.com", // affiche un bouton « M'écrire » si rempli
    linkedin: "https://www.linkedin.com/in/nathan-billaud1/",
    // Phrases tapées automatiquement sous le nom : « Je suis … »
    roles: [
        "développeur web.",
        "développeur mobile.",
        "étudiant en BUT Informatique.",
        "musicien à mes heures.",
        "sportif le reste du temps."
    ]
};

const PASSIONS = {
    music: "J'ai fait cinq ans de conservatoire, au piano. Aujourd'hui, la musique, sous tous les styles, me suit dans mon quotidien et dans mon travail.",
    sport: "Je pratique le tennis de table et la musculation. J'y trouve deux choses qui me servent aussi dans mes projets : la régularité, pour progresser séance après séance, et le goût du défi.",
    sportImage: null // { src: "assets/passions/sport.jpg", alt: "…" }
};

// Textes fixes du site simple (simple/index.html) : titres, boutons, menus. Chaque texte est affiché tel quel.
const TEXTES = {
    ongletAccueil: "Nathan Billaud, développeur",            // titre de l'onglet du navigateur
    ongletCompetences: "Compétences, Nathan Billaud",
    allerAuContenu: "Aller au contenu",                      // lien d'évitement, visible au clavier
    menu: { projets: "Projets", competences: "Compétences", passions: "Passions" },
    piedDePage: { github: "GitHub", hautDePage: "Haut de page" }, // le nom et l'année s'ajoutent seuls
    hero: {
        jeSuis: "Je suis",                                   // suivi des phrases de PROFILE.roles
        voirProjets: "Voir mes projets",
        ecrire: "M'écrire",
        github: "GitHub"
    },
    projets: {
        titre: "Projets",
        intro: "Des projets d'école et des projets perso, du jeu de plateau à l'appli mobile.",
        voirProjet: "Voir le projet",
        videoAVenir: "Vidéo à venir"
    },
    experience: { titre: "Expérience" },
    passions: {
        titre: "Hors du code",
        intro: "La musique et le sport, deux histoires de rythme.",
        musique: "Musique",
        sport: "Sport",
        lancer: "Lancer le rythme",
        arreter: "Arrêter le rythme",
        tempo: "Tempo",
        astuce: "Clique sur les cases pour composer ton propre rythme.",
        photoAVenir: "Photo à venir",
        instruments: { kick: "Grosse caisse", snare: "Caisse claire", hat: "Charleston" }
    },
    pageProjet: {
        retour: "Retour aux projets",
        type: "Type",
        annee: "Année",
        equipe: "Équipe",
        technologies: "Technologies",
        liens: "Liens",                 // bandeau de la fiche (version musicale) : GitHub, site en ligne
        aucunLien: "Pas de lien public", // à la place des liens quand un projet n'en a pas
        precedent: "Projet précédent",
        suivant: "Projet suivant",
        captureAVenir: "Capture à venir",
        // Inscriptions de la pochette et du vinyle (version musicale)
        face: "Face A",
        tours: "33 tours",
        // Titres des sections d'un projet (le texte de chaque section se met dans `sections` du projet)
        sections: {
            contexte: "Contexte",
            objectif: "Objectif",
            role: "Mon rôle",
            choix: "Choix techniques",
            difficultes: "Difficultés rencontrées",
            resultats: "Résultats et retours",
            preuves: "Preuves",
            competences: "Compétences démontrées"
        }
    },
    pageCompetences: {
        titre: "Compétences",
        intro: "Le référentiel du BUT Informatique, avec pour chaque apprentissage critique les projets qui le démontrent.",
        niveau: "Niveau",                                    // affiché « Niveau 1 : titre du niveau »
        acDemontrees: "AC démontrées sur",                   // affiché « 3 AC démontrées sur 11 »
        masquer: "Masquer les AC sans projet",
        aucunProjet: "Pas encore de projet"
    },
    introuvable: {
        titre: "Page introuvable",
        texte: "Cette adresse ne correspond à aucune page.",
        retour: "Revenir à l'accueil"
    }
};

// Textes de la version musicale (index.html à la racine). Chaque texte est affiché tel quel, rien n'est recomposé.
const TEXTES_V2 = {
    onglet: "Nathan Billaud, version musicale",
    entree: {
        etiquette: "Portfolio en musique : un style par section",
        bouton: "Entrer",
        note: "Le son démarre au clic. Casque conseillé.",
        sansSon: "Entrer sans le son",
        simpleMot: "Simple",                          // écrit sur le disque jaune
        simple: "Consultez une version simplifiée"    // lien vers simple/, plus légère
    },
    // Dernier secteur de la platine (le disque en bas à droite) : lien vers la version simple
    platine: {
        simple: "Version simple",
        simpleDetail: "Sans musique"
    },
    // Noms des sections : titres des pages et libellés de la platine
    sections: {
        presentation: "Présentation",
        projets: "Mes Projets",
        experiences: "Expériences",
        competences: "Compétences"
    },
    // Première section, tout sur le premier écran : nom, accroche, lieu ; puis « Présentation » et la citation à gauche,
    // les liens LinkedIn, GitHub et e-mail à droite (adresses tirées de PROFILE)
    presentation: {
        // Sous le nom, en grand : une ligne par élément de la liste
        accroche: [
            "Développeur full stack junior.",
            "Étudiant en 3ème année de BUT Informatique."
        ],
        defiler: "Défiler",                                  // petit repère en bas du premier écran
        citation: "Actuellement à la recherche d'une alternance et d'une école d'ingénieur à partir de Septembre 2027, je peux m'intégrer à votre entreprise afin de développer des services facilitant votre quotidien (sites web, applications, etc.). En dehors du code, je suis passionné par la musique.",
        lieu: "Limoges"                                     // sous l'accroche
        // L'e-mail, GitHub et LinkedIn viennent de PROFILE.
    },
    competences: {
        note: "Référentiel du BUT Informatique, parcours RADCV.",
        niveau: "Niveau",                                    // affiché « Niveau : Confirmé. »
        technos: "Technos les plus présentes (projets et travaux d'école qui les citent)",
        // Popup d'une compétence (au clic) : ses projets, puis tous ses AC avec les projets associés
        voir: "Voir les projets associés",
        projets: "Projets concernés",
        aucunProjet: "Pas encore de projet",
        fermer: "Fermer"
    },
    // Fiche d'un projet (panneau ouvert depuis la tracklist) : mêmes textes que la page projet du site simple
    projet: TEXTES.pageProjet
};

// Affichage : site classique « role, org » ; version musicale : frise à gauche (point, period, puis role), org à droite.
// text : une phrase, ou une liste ["…", "…"] affichée en liste à puces.
const EXPERIENCES = [
    {
    period: "Depuis février 2026",
    role: "Développeur indépendant",
    org: "Auto-entrepreneur",
    text: [
        "Refonte du site d'une association.",
        "Landing pages pour de petites entreprises.",
        "Outil de prospection pour cibler les besoins des clients.",
        "Jeux vidéo développés en collaboration avec le studio Kashmo.",
        "Espace de travail collaboratif et de stockage partagé pour une entreprise."
    ]
    },
    {
        period: "Avril - Juin 2026",
        role: "Stage Développeur",
        org: "Technicentre Industriel Charentes-Périgord - SNCF",
        text: [
            "Huit semaines au Pôle DIGITAL, pour moderniser ses outils internes.",
            "Refonte complète du SharePoint du pôle : tri des documents, nouvelle architecture et navigation simplifiée.",
            "OnTrack : application d'aide qui répond aux questions des agents des ateliers sur leurs logiciels (PowerApps, Dataverse).",
            "EcoFlux : application de réservation d'énergie en dehors des horaires d'ouverture, avec tableau de bord et notifications automatiques (PowerApps, Power Automate)."
        ]
    }
];

// video : "assets/projets/latice/demo.mp4" (courte boucle muette, ~10 s, idéalement < 3 Mo)
// images : [{ src: "assets/projets/latice/1.png", alt: "Plateau de jeu en cours de partie" }]
// acs : codes du référentiel ci-dessous. Ceux marqués « à valider » sont provisoires.
// stack : affiché en étiquettes sur l'accueil, et séparé par des virgules sur la page du projet.
// sections : { contexte: "…", objectif: "…", role: "…", choix: "…", difficultes: "…", resultats: "…" }
//   (une section absente affiche le Lorem Ipsum ; un tableau ["…", "…"] donne plusieurs paragraphes)
const PROJECTS = [
    {
        slug: "brick-breaker",
        title: "Brick Breaker",
        tagline: "Casse-briques en Java : cinq niveaux et un mur qui descend.",
        kind: "Projet personnel",
        year: "2025 - 2026",
        team: "Solo",
        stack: ["Java", "JavaFX", "Scene Builder", "Maven", "JUnit"],
        acs: ["AC11.01", "AC11.04", "AC12.01"],
        links: [{ label: "Code sur GitHub", url: "https://github.com/nbillaud1/breakout" }],
        video: "assets/projets/brick-breaker/demo.mp4",
        images: [],
        sections: {
            contexte: "J'ai commencé ce casse-briques en juin 2025, sur mon temps libre, pour pratiquer Java et découvrir JavaFX.",
            objectif: "Recréer un classique du jeu vidéo et le rendre agréable à jouer : des niveaux de plus en plus difficiles, un score, et une pression qui monte avec un mur de briques qui descend vers la raquette.",
            role: "J'ai mené ce projet seul, des règles du jeu à l'interface. J'ai conçu la physique de la balle, les niveaux, les vies, le score avec combo, le record enregistré, le son et les décors animés.",
            choix: [
                "Les règles du jeu sont séparées de l'affichage : la partie se calcule sans JavaFX, et l'écran ne fait que la dessiner. On peut donc tester les règles sans ouvrir de fenêtre.",
                "Le jeu est dessiné sur un Canvas qui s'adapte à la taille de la fenêtre. Les quatre décors (Classique, Montagne, Plage et Forêt) sont dessinés et animés en code, sans aucune image.",
                "Chaque niveau est décrit par quelques lignes de texte, où un chiffre donne la résistance de la brique. Ajouter un niveau ne demande pas de toucher au reste du jeu."
            ],
            difficultes: [
                "Les rebonds de la balle ont demandé le plus de travail. Au début, ils étaient peu naturels. Maintenant, l'angle dépend de l'endroit où la balle touche la raquette.",
                "Une brique pouvait aussi perdre plusieurs points en une seule touche, car la balle restait enfoncée dedans d'une image à l'autre. Elle est maintenant replacée au bord de la brique, et un test vérifie ce cas.",
                "Il a aussi fallu découvrir JavaFX en avançant : l'animation, le son et la création d'écrans avec Scene Builder."
            ],
            resultats: "Le jeu est complet : cinq niveaux, trois vies, quatre décors et un record gardé d'une partie à l'autre. Sept tests automatiques couvrent les règles, dont un joueur simulé qui termine tous les niveaux."
        }
    },
    {
        slug: "latice",
        title: "Latice",
        tagline: "Jeu de plateau entre Scrabble et Dominos.",
        kind: "Projet scolaire",
        year: "2025",
        team: "Équipe de 5",
        stack: ["Java", "JavaFX", "Scene Builder", "Maven", "JUnit"],
        acs: ["AC25.04", "AC21.04", "AC11.04", "AC26.03"],
        links: [{ label: "Code sur GitHub", url: "https://github.com/nbillaud1/latice" }],
        video: "assets/projets/latice/demo.mp4",
        images: [],
        sections: {
            contexte: "Latice est un projet scolaire de première année de BUT Informatique, réalisé à cinq d'avril à juin 2025. Il s'agit d'adapter sur ordinateur un jeu de plateau pour deux joueurs, à mi-chemin entre le Scrabble et les dominos.",
            objectif: "Obtenir une partie jouable du début à la fin, avec toutes les règles. Chaque tuile posée doit partager la forme ou la couleur de toutes ses voisines, et les meilleures poses rapportent des pierres qui permettent de rejouer. Le gagnant est celui qui se débarrasse de ses tuiles, ou qui en a le moins à la fin des tours.",
            role: "J'étais chef de projet et je me suis occupé principalement de l'interface : le plateau conçu avec Scene Builder, le glisser-déposer des tuiles, les menus, l'écran des règles et les animations. J'ai aussi écrit des tests automatiques pour les règles.",
            choix: [
                "Le code suit une séparation modèle, vue, contrôleur : le plateau, les joueurs et les tuiles d'un côté, l'affichage de l'autre. Une classe « arbitre » regroupe les règles de pose.",
                "L'interface est faite en JavaFX : l'écran de jeu est dessiné dans Scene Builder et son apparence est réglée en CSS.",
                "L'équipe a partagé son code avec Git et GitHub."
            ],
            difficultes: [
                "Le glisser-déposer des tuiles a été le plus difficile. Il fallait retrouver la case visée à partir de la position de la souris, puis vérifier la pose avant de l'accepter.",
                "Une grille invisible, placée par-dessus le plateau, reçoit les tuiles et calcule la case. Si la pose est interdite, la tuile revient dans la main du joueur et un message explique pourquoi."
            ],
            resultats: "Le jeu est complet : deux joueurs, un nombre de tours au choix, les règles illustrées, la musique et un écran de victoire. Les enseignants nous ont fait de très bons retours, en particulier sur l'interface, qu'ils ont trouvée très jolie."
        }
    },
    {
        slug: "woos",
        title: "wOOs",
        tagline: "Jeu de soirée : citer une chanson dont les paroles contiennent le mot tiré.",
        kind: "Projet personnel",
        year: "2026",
        team: "Solo",
        stack: ["JavaScript", "Vite", "Three.js", "Web Audio", "Cloudflare Workers"],
        acs: ["AC21.01", "AC23.01", "AC21.04", "AC31.03"],
        links: [
            { label: "Jouer en ligne", url: "https://nbillaud1.github.io/woos/" },
            { label: "Code sur GitHub", url: "https://github.com/nbillaud1/woos" }
        ],
        video: "assets/projets/woos/demo.mp4",
        images: [],
        sections: {
            contexte: "wOOs est un projet personnel né de mon goût pour la musique. Je voulais un jeu de soirée simple à lancer entre amis, sur un seul écran ou chacun sur son appareil.",
            objectif: "Un mot est tiré au sort. Chaque joueur, à son tour, a quelques secondes pour citer une chanson dont les paroles contiennent ce mot, et c'est le jeu qui vérifie la réponse. Il se joue de 1 à 8 joueurs, avec des mots en français, en anglais ou en espagnol.",
            role: [
                "J'ai imaginé le jeu et mené sa conception : les règles, le déroulé d'une partie, les fonctions à garder ou à abandonner, et l'ambiance visuelle. Avant de construire, j'ai fait préparer plusieurs maquettes pour comparer les styles, les transitions et l'écran des salons, puis j'ai tranché.",
                "J'ai ensuite essayé chaque version et noté ce qui n'allait pas : une chanson mal reconnue, un bouton mal placé, une couleur peu lisible, une animation trop rapide.",
                "Pour le code, j'ai travaillé avec l'IA dans une boucle agentique : elle réalise une étape, la teste, puis me demande mes retours avant de passer à la suivante."
            ],
            choix: [
                "Le jeu est fait en JavaScript avec Vite, sans framework, pour rester léger. Three.js anime le mot en 3D et le décor, et Web Audio génère tous les sons, sans aucun fichier audio.",
                "Les paroles sont vérifiées avec LRCLIB, une base gratuite. Si une chanson est introuvable, ce sont les joueurs qui décident.",
                "Pour jouer à distance, un serveur Cloudflare relie les joueurs d'un salon grâce à un code de quatre lettres. Un joueur déconnecté garde sa place pendant une minute."
            ],
            difficultes: [
                "Le style a demandé beaucoup d'essais. J'ai comparé deux ambiances, « Néon de nuit » et « Pop arcade colorée », puis réglé une à une les couleurs, le décor 3D et l'animation qui annonce le joueur suivant.",
                "Proposer une bonne chanson en fin de tour était aussi délicat : il en fallait une connue, qui contienne vraiment le mot. Le jeu classe les titres selon leur popularité sur Deezer, puis vérifie leurs paroles. Il a fallu limiter le nombre de vérifications, car LRCLIB bloquait les demandes trop nombreuses."
            ],
            resultats: "Le jeu est en ligne et gratuit, sur ordinateur comme sur téléphone. Les personnes qui y ont joué ont aimé le principe et la clarté de l'interface. Plus de 250 tests automatiques vérifient son fonctionnement."
        }
    },
    {
        slug: "tasklist-app",
        title: "ALT-F4",
        tagline: "Application Android pour gérer ses tâches et garder le rythme.",
        kind: "Projet scolaire",
        year: "2026",
        team: "Équipe de 2",
        stack: ["Kotlin", "Jetpack Compose", "Room", "Android Studio"],
        acs: ["AC21.03", "AC11.04", "AC14.01"],
        links: [{ label: "Code sur GitHub", url: "https://github.com/nbillaud1/task_list_app" }],
        video: "assets/projets/tasklist-app/demo.mp4",
        images: [],
        sections: {
            contexte: "ALT-F4 est un projet scolaire de développement mobile, réalisé à deux en deuxième année de BUT Informatique, de février à mars 2026. Son nom veut dire « Application de Listage de Tâches », avec un clin d'œil au raccourci clavier qui ferme une fenêtre.",
            objectif: "Créer une application Android complète pour noter ses tâches, les retrouver par jour, et donner envie de les terminer à temps.",
            role: "Nous nous sommes partagé le travail. J'ai notamment développé le calendrier, les filtres, les tâches récurrentes, l'ajout de photos, le mode sombre et la série de tâches accomplies, une flamme qui grandit tant qu'aucune tâche n'est en retard.",
            choix: [
                "L'application est écrite en Kotlin, avec Jetpack Compose pour les écrans. Les données, la logique et l'affichage sont séparés : quand une tâche change, les écrans se mettent à jour tout seuls.",
                "Les tâches sont enregistrées sur le téléphone avec Room. L'application marche donc sans connexion et sans compte.",
                "Une tâche récurrente n'est enregistrée qu'une seule fois. Le calendrier calcule les jours où elle revient, et la date avance quand on la termine."
            ],
            difficultes: "Le plus difficile a été de découvrir Kotlin et Jetpack Compose en même temps. Un écran n'y est pas modifié étape par étape : on décrit ce qu'il doit afficher selon les données. Il a fallu s'habituer à cette façon de penser avant d'avancer vite.",
            resultats: "L'application permet de créer, modifier, rechercher et filtrer ses tâches, avec une photo, une date limite et une récurrence. Tant qu'elle est ouverte, elle envoie des rappels pour les tâches en retard, et une pluie de confettis récompense chaque tâche terminée."
        }
    },
    {
        slug: "ssbutips",
        title: "SSBUTips",
        tagline: "Site d'astuces et quiz sur Super Smash Bros. Ultimate.",
        kind: "Projet personnel",
        year: "2025-2026",
        team: "Solo",
        stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "GitHub Actions"],
        acs: ["AC31.03", "AC14.01"],
        links: [
            { label: "Voir le site", url: "https://nbillaud1.github.io/cite_les_tous/" },
            { label: "Code sur GitHub", url: "https://github.com/nbillaud1/cite_les_tous" }
        ],
        video: "assets/projets/ssbutips/demo.mp4",
        images: [],
        sections: {
            contexte: "Je joue à Super Smash Bros. Ultimate, un jeu de combat de Nintendo qui réunit 86 personnages. J'ai créé ce site personnel pour partager ce que je sais du jeu.",
            objectif: "Réunir au même endroit des astuces claires pour progresser et un quiz pour s'amuser : retrouver les 86 combattants de mémoire, en 15 minutes.",
            role: [
                "J'ai conçu le site : les rubriques, les textes des astuces, le style inspiré du menu du jeu et les règles du quiz.",
                "Pour le quiz, je me suis aussi appuyé sur l'IA, en l'encadrant du début à la fin : je décidais de ce qu'elle devait faire, puis je vérifiais le résultat."
            ],
            choix: [
                "Les pages d'astuces sont en HTML et CSS, sans framework. Elles partagent leur thème avec le quiz, et chaque rubrique a sa couleur.",
                "Le quiz est en PHP avec une base MySQL, qui contient les combattants, leur image et leurs autres noms. Le chronomètre et la vérification des réponses sont en JavaScript.",
                "La saisie est tolérante : le quiz accepte les accents oubliés, les noms anglais et les petites fautes de frappe. Si la réponse peut désigner deux combattants, il la refuse."
            ],
            difficultes: "Le plus difficile a été de mettre le quiz en ligne. GitHub Pages est gratuit, mais n'exécute pas le PHP et n'a pas de base de données. La solution : à chaque mise à jour, GitHub Actions lance le PHP une seule fois avec une base temporaire, enregistre les pages obtenues et les publie. Le quiz fonctionne ensuite entièrement dans le navigateur.",
            resultats: "Le site est en ligne et gratuit, avec cinq rubriques d'astuces et le quiz complet. Il s'adapte aux ordinateurs comme aux téléphones, et se met à jour tout seul à chaque changement du code."
        }
    },
    {
        slug: "landing-pages",
        title: "Landing pages",
        tagline: "Huit modèles de pages de présentation pour artisans et coachs.",
        kind: "Démarche freelance",
        year: "2026",
        team: "Solo",
        stack: ["HTML", "CSS", "JavaScript"],
        acs: ["AC21.02", "AC11.04", "AC15.01"],
        links: [],
        video: "assets/projets/landing-pages/demo.mp4",
        images: [],
        sections: {
            contexte: "Beaucoup d'artisans et d'indépendants n'ont pas de site, ou un site qui ne les met pas en valeur. J'ai lancé une démarche freelance pour leur proposer une landing page : une page unique qui présente leur activité et donne envie de les contacter.",
            objectif: "Préparer des modèles par métier, à montrer comme démonstration puis à personnaliser pour chaque client. Un visiteur doit comprendre en quelques secondes ce que fait le professionnel et comment le joindre.",
            role: "J'ai mené la démarche du début à la fin : le choix des métiers, le contenu et le style de chaque page, puis la relation avec le client. Les huit modèles sont destinés à un plombier, un peintre, un serrurier, un ostéopathe, un thérapeute et trois coachs (sport, nutrition et vie).",
            choix: [
                "Chaque modèle tient dans un seul fichier HTML, avec son CSS et très peu de JavaScript. La page est légère, simple à héberger et rapide à personnaliser.",
                "Toutes les pages guident le visiteur vers une seule action : demander un devis, appeler ou prendre rendez-vous.",
                "Elles s'adaptent au téléphone, et les animations se coupent pour les personnes qui préfèrent les éviter."
            ],
            difficultes: [
                "Il fallait donner un style propre à chaque métier, sans refaire huit fois la même page. Le plombier a des couleurs vives et un appel d'urgence bien visible, alors que l'ostéopathe a des tons doux et une mise en page calme.",
                "Il fallait aussi me mettre à la place du client : on ne rassure pas de la même façon quelqu'un qui a une fuite d'eau et quelqu'un qui cherche un thérapeute."
            ],
            resultats: "Les huit modèles sont prêts à être personnalisés. Mon premier client est satisfait : en un mois, sa page lui a apporté trois clients réguliers de plus."
        }
    },
    {
        slug: "road-404",
        title: "Road 404",
        tagline: "Application de planification de road trip, utilisable hors ligne.",
        kind: "Projet scolaire",
        year: "2026",
        team: "Équipe de 5",
        stack: ["Vue.js", "Spring Boot", "MySQL", "PWA", "Docker"],
        acs: ["AC21.02", "AC24.03", "AC25.02", "AC36.04"],
        links: [
            { label: "Documentation", url: "https://les-baroudeurs-du-bit.github.io/mkdocs/" },
            { label: "Manuel d'utilisation", url: "https://les-baroudeurs-du-bit.github.io/mkdocs_manuel_utilisation/" }
        ],
        video: "assets/projets/road-404/demo.mp4",
        images: [],
        sections: {
            contexte: "Road 404 est un projet scolaire de troisième année de BUT Informatique, commencé à l'automne 2026 et réalisé à cinq pour une cliente. L'application sert à préparer un road trip, puis à le suivre une fois sur la route.",
            objectif: "Réunir tout le voyage au même endroit : les journées, les étapes, les hébergements, les activités et le budget. On le prépare plutôt sur ordinateur, puis on le consulte sur téléphone, même sans connexion.",
            role: [
                "Je suis chef de projet : je répartis les tâches et je contrôle que tout avance.",
                "Je me suis aussi occupé de la plus grande part du front, c'est-à-dire des écrans de l'application : les journées et leurs étapes, les hébergements, le budget et le tableau de bord.",
                "L'équipe s'appuie sur l'IA, avec des choix et des relectures qui restent les nôtres. Pour savoir ce qu'elle consomme vraiment, j'ai créé un compteur qui affiche en direct les tokens utilisés par chacun."
            ],
            choix: [
                "Les écrans sont faits avec Vue.js et le serveur avec Spring Boot et MySQL. L'application est une PWA : elle s'ouvre dans le navigateur et s'installe comme une application classique.",
                "Le guidage est confié à Google Maps : un bouton ouvre directement l'étape choisie. Nous n'avons donc pas eu à refaire un GPS.",
                "Chaque modification est relue par un autre membre de l'équipe et passe des tests automatiques. Si tout est bon, elle est mise en ligne sur notre serveur."
            ],
            difficultes: "Le plus difficile est de s'adapter aux demandes de la cliente, qui évoluent pendant le projet. En décembre, elle a par exemple demandé en priorité un assistant sur le tableau de bord, capable de répondre à l'écrit comme à la voix : ce qu'il reste à payer aujourd'hui, la prochaine étape, la route restante. Il a fallu revoir nos priorités et répartir de nouveau le travail.",
            resultats: "Le projet est encore en cours. L'application permet déjà de créer un road trip, d'organiser ses journées, de suivre son budget, de consulter ses étapes hors ligne et d'interroger l'assistant, JeremIA."
        }
    }
];

const COMPETENCES = [
    {
        id: "realiser",
        name: "Réaliser",
        level: "Maîtrise avancée",
        desc: "Développer une solution informatique pour un client.",
        levels: [
            { title: "Développer des applications simples", acs: [
                ["AC11.01", "Implémenter des conceptions simples"],
                ["AC11.02", "Élaborer des conceptions simples"],
                ["AC11.03", "Faire des essais et évaluer leurs résultats en regard des spécifications"],
                ["AC11.04", "Développer des interfaces utilisateurs"]
            ]},
            { title: "Partir des exigences jusqu'à une application complète", acs: [
                ["AC21.01", "Élaborer et implémenter les spécifications fonctionnelles et non fonctionnelles"],
                ["AC21.02", "Appliquer des principes d'accessibilité et d'ergonomie"],
                ["AC21.03", "Adopter de bonnes pratiques de conception et de programmation"],
                ["AC21.04", "Vérifier et valider la qualité de l'application par les tests"]
            ]},
            { title: "Adapter des applications sur un ensemble de supports", acs: [
                ["AC31.01", "Choisir et implémenter les architectures adaptées"],
                ["AC31.02", "Faire évoluer une application existante"],
                ["AC31.03", "Intégrer des solutions dans un environnement de production"]
            ]}
        ]
    },
    {
        id: "optimiser",
        name: "Optimiser",
        level: "Confirmé",
        desc: "Proposer des applications informatiques optimisées.",
        levels: [
            { title: "Appréhender et construire des algorithmes", acs: [
                ["AC12.01", "Analyser un problème avec méthode"],
                ["AC12.02", "Comparer des algorithmes pour des problèmes classiques"],
                ["AC12.03", "Formaliser et mettre en œuvre des outils mathématiques pour l'informatique"]
            ]},
            { title: "Sélectionner les algorithmes adéquats", acs: [
                ["AC22.01", "Choisir des structures de données complexes adaptées au problème"],
                ["AC22.02", "Utiliser des techniques algorithmiques adaptées pour des problèmes complexes"],
                ["AC22.03", "Comprendre les enjeux et moyens de sécurisation des données et du code"],
                ["AC22.04", "Évaluer l'impact environnemental et sociétal des solutions proposées"]
            ]},
            { title: "Analyser et optimiser des applications", acs: [
                ["AC32.01", "Anticiper les résultats de diverses métriques (temps d'exécution, mémoire…)"],
                ["AC32.02", "Profiler, analyser et justifier le comportement d'un code existant"],
                ["AC32.03", "Choisir et utiliser des bibliothèques et méthodes dédiées au domaine d'application"]
            ]}
        ]
    },
    {
        id: "administrer",
        name: "Administrer",
        level: "Initié",
        desc: "Installer, configurer et maintenir des infrastructures.",
        levels: [
            { title: "Installer et configurer un poste de travail", acs: [
                ["AC13.01", "Identifier les différents composants (matériels et logiciels) d'un système numérique"],
                ["AC13.02", "Utiliser les fonctionnalités de base d'un système multitâches / multiutilisateurs"],
                ["AC13.03", "Installer et configurer un système d'exploitation et des outils de développement"],
                ["AC13.04", "Configurer un poste de travail dans un réseau d'entreprise"]
            ]},
            { title: "Déployer des services dans une architecture réseau", acs: [
                ["AC23.01", "Concevoir et développer des applications communicantes"],
                ["AC23.02", "Utiliser des serveurs et des services réseaux virtualisés"],
                ["AC23.03", "Sécuriser les services et données d'un système"]
            ]},
            { title: "Faire évoluer et maintenir un système informatique", acs: [
                ["AC33.01", "Créer des processus de traitement automatisé"],
                ["AC33.02", "Configurer un serveur et des services réseaux de manière avancée"],
                ["AC33.03", "Appliquer une politique de sécurité au niveau de l'infrastructure"],
                ["AC33.04", "Déployer et maintenir un réseau d'organisation en fonction de ses besoins"]
            ]}
        ]
    },
    {
        id: "gerer",
        name: "Gérer",
        level: "Confirmé",
        desc: "Concevoir, gérer, administrer et exploiter les données.",
        levels: [
            { title: "Concevoir et mettre en place une base de données", acs: [
                ["AC14.01", "Mettre à jour et interroger une base de données relationnelle"],
                ["AC14.02", "Visualiser des données"],
                ["AC14.03", "Concevoir une base de données relationnelle à partir d'un cahier des charges"]
            ]},
            { title: "Optimiser et interagir avec une application", acs: [
                ["AC24.01", "Optimiser les modèles de données de l'entreprise"],
                ["AC24.02", "Assurer la sécurité des données (intégrité et confidentialité)"],
                ["AC24.03", "Organiser la restitution de données à travers la programmation et la visualisation"],
                ["AC24.04", "Manipuler des données hétérogènes"]
            ]},
            { title: "Administrer et concevoir des systèmes décisionnels", acs: [
                ["AC34.01", "Capturer et stocker des ensembles volumineux et complexes de données hétérogènes"],
                ["AC34.02", "Préparer et extraire les données pour l'exploitation"],
                ["AC34.03", "Appliquer des méthodes d'exploration et d'exploitation des données"],
                ["AC34.04", "Mettre en production et optimiser le système de gestion de données"]
            ]}
        ]
    },
    {
        id: "conduire",
        name: "Conduire",
        level: "Intermédiaire",
        desc: "Organiser et piloter un projet informatique.",
        levels: [
            { title: "Identifier les besoins métiers", acs: [
                ["AC15.01", "Appréhender les besoins du client et de l'utilisateur"],
                ["AC15.02", "Mettre en place les outils de gestion de projet"],
                ["AC15.03", "Identifier les acteurs et les différentes phases d'un cycle de développement"]
            ]},
            { title: "Appliquer une démarche de suivi de projet", acs: [
                ["AC25.01", "Identifier les processus présents dans une organisation"],
                ["AC25.02", "Formaliser les besoins du client et de l'utilisateur"],
                ["AC25.03", "Identifier les critères de faisabilité d'un projet informatique"],
                ["AC25.04", "Définir et mettre en œuvre une démarche de suivi de projet"]
            ]},
            { title: "Participer à la conception d'un SI", acs: [
                ["AC35.01", "Mesurer les impacts économiques, sociétaux et technologiques d'un projet"],
                ["AC35.02", "Savoir intégrer un projet informatique dans le système d'information"],
                ["AC35.03", "Savoir adapter un système d'information"]
            ]}
        ]
    },
    {
        id: "collaborer",
        name: "Collaborer",
        level: "Maîtrise avancée",
        desc: "Travailler efficacement dans une équipe informatique.",
        levels: [
            { title: "Identifier ses aptitudes pour l'équipe", acs: [
                ["AC16.01", "Appréhender l'écosystème numérique"],
                ["AC16.02", "Découvrir les aptitudes requises selon les différents secteurs"],
                ["AC16.03", "Identifier les statuts, les fonctions et les rôles de chaque membre"],
                ["AC16.04", "Acquérir les compétences interpersonnelles pour travailler en équipe"]
            ]},
            { title: "Situer son rôle et ses missions", acs: [
                ["AC26.01", "Comprendre la diversité, la structure et la dimension de l'informatique"],
                ["AC26.02", "Appliquer une démarche pour intégrer une équipe informatique"],
                ["AC26.03", "Mobiliser les compétences interpersonnelles pour travailler en équipe"],
                ["AC26.04", "Rendre compte de son activité professionnelle"]
            ]},
            { title: "Manager une équipe informatique", acs: [
                ["AC36.01", "Organiser et partager une veille technologique et informationnelle"],
                ["AC36.02", "Identifier les enjeux de l'économie de l'innovation numérique"],
                ["AC36.03", "Guider la conduite du changement informatique au sein d'une organisation"],
                ["AC36.04", "Accompagner le management de projet informatique"]
            ]}
        ]
    }
];
