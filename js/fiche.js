// Fiche d'un projet : panneau ouvert depuis la tracklist, par-dessus la page (la musique continue).
// Ouverture : la pochette de la piste vient au centre, le vinyle en sort, accélère et trace les ondes du fond,
// puis se pose dans l'en-tête ; le lecteur apparaît à côté, le disque y glisse lentement et l'écran s'allume sur le visuel
// du projet. Un clic ou une touche pendant l'animation saute à la fin.
// Contenu lu dans data.js (PROJECTS, COMPETENCES, LOREM, PROFILE) ; textes dans TEXTES_V2.projet.
/* global PROJECTS, COMPETENCES, LOREM, TEXTES_V2, PROFILE */

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const vide = (v) => !v || v === 'À compléter';
const num = (k) => String(k + 1).padStart(2, '0');
const CLES = ['contexte', 'objectif', 'role', 'choix', 'difficultes', 'resultats'];
// code AC -> { label, comp } : comp est le nom de la compétence travaillée
const ACS = Object.fromEntries(COMPETENCES.flatMap((c) => c.levels.flatMap((l) => l.acs.map(([code, label]) => [code, { label, comp: c.name }]))));

// Visuel du manchon : ondes superposées et un cercle
const ART = Array.from({ length: 14 }, (_, k) => {
  const y = 30 + k * 4.6, a = 6 + (k % 4) * 3;
  return `<path d="M-5 ${y} C20 ${y - a} 30 ${y + a} 50 ${y} S80 ${y - a} 105 ${y}" opacity="${(0.18 + k * 0.05).toFixed(2)}"/>`;
}).join('') + '<circle cx="50" cy="50" r="30"/>';

let uid = 0;
// Vinyle seul : tour = texte imprimé autour de l'étiquette, centre = grande inscription (aussi utilisé par la popup des compétences).
export function disque(tour, centre) {
  const T = TEXTES_V2.projet, id = 'f-cercle-' + uid++;
  return `<span class="v-disque"><span class="v-rotor"><svg class="v-etiquette" viewBox="-50 -50 100 100">
      <defs><path id="${id}" d="M0 -14.2a14.2 14.2 0 1 1 0 28.4a14.2 14.2 0 1 1 0 -28.4"/></defs>
      <circle r="18.4" class="et-fond"/><circle r="18.4" class="et-grain"/>
      <circle r="17.2" class="et-filet"/><circle r="12.2" class="et-filet"/>
      <text class="et-tour"><textPath href="#${id}" textLength="88" lengthAdjust="spacing">${esc(tour)}</textPath></text>
      <text class="et-num" y="1.2" text-anchor="middle">${esc(centre)}</text>
      <path class="et-onde" d="M-6 6.2q1.5 -2 3 0t3 0t3 0t3 0"/>
      <text class="et-face" y="10.4" text-anchor="middle">${esc(T.face.toUpperCase())}</text>
      <circle r="1.4" class="et-trou"/>
    </svg></span><span class="v-reflet"></span></span>`;
}
// Pochette du projet i (manchon + vinyle) : en petit dans la tracklist, en grand pendant l'ouverture, disque seul dans la fiche.
export function pochette(i) {
  const T = TEXTES_V2.projet;
  const p = PROJECTS[i];
  const annee = vide(p.year) ? '' : p.year;
  const tour = [p.title, T.face, T.tours, PROFILE.name, annee].filter(Boolean).join('   ').toUpperCase() + '   ';
  return `<span class="pochette" aria-hidden="true">
    ${disque(tour, num(i))}
    <span class="v-manchon">
      <svg class="v-art" viewBox="0 0 100 100" preserveAspectRatio="none">${ART}</svg>
      <span class="v-usure"></span>
      <span class="m-haut"><span>${esc(PROFILE.name)}</span><span>${esc(annee)}</span></span>
      <b class="m-num">${num(i)}</b>
      <span class="m-titre">${esc(p.title)}</span><span class="m-face">${esc(T.tours)}</span>
      <span class="v-lustre"></span>
    </span>
  </span>`;
}

// Lecteur de l'en-tête : le disque y entre par la fente, puis l'écran montre la vidéo ou la première image du projet
// (sinon le titre et « Capture à venir »). Décoratif (aria-hidden) : l'image n'apporte pas d'information au texte.
// S'il y a une vidéo (boucle muette), elle passe avant l'image ; elle démarre quand l'écran s'allume (createFiche),
// et au mouvement réduit elle reste sur sa première image.
function lecteur(p) {
  const T = TEXTES_V2.projet;
  const visuel = p.video
    ? `<video src="simple/${esc(p.video)}" muted loop playsinline preload="auto"></video>`
    : p.images.length
    ? `<img src="simple/${esc(p.images[0].src)}" alt="">`
    : `<div class="f-l-vide"><b>${esc(p.title)}</b><span class="f-et">${esc(T.captureAVenir)}</span></div>`;
  return `<div class="f-lect" aria-hidden="true">
      <span class="f-l-fente"></span>
      <div class="f-l-ecran"><div class="f-l-visuel">${visuel}</div><span class="f-l-trait"></span><span class="f-l-vitre"></span></div>
      <div class="f-l-bas"><span class="f-l-voyant"></span><span class="f-l-barre"><i></i></span></div>
    </div>`;
}

function html(i) {
  const T = TEXTES_V2.projet;
  const p = PROJECTS[i];
  const parties = [...CLES, 'competences'];
  const credit = (t, v) => `<div><dt>${esc(t)}</dt><dd${vide(v) ? ' class="f-vide"' : ''}>${esc(v)}</dd></div>`;
  const voisin = (k, t) => {
    const n = (k + PROJECTS.length) % PROJECTS.length;
    return `<button type="button" data-aller="${n}"><span class="f-et">${esc(t)}</span><b>${esc(PROJECTS[n].title)}</b></button>`;
  };
  const texte = (k) => [].concat(p.sections?.[k] || LOREM).map((t) => `<p>${esc(t)}</p>`).join('');

  return `
    <div class="f-voile"></div>
    <svg class="f-ondes" aria-hidden="true"></svg>
    <header class="f-barre">
      <button type="button" class="f-retour" data-fermer><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg>${esc(T.retour)}</button>
      <p class="f-et">${num(i)} / ${num(PROJECTS.length - 1)}</p>
    </header>
    <div class="f-page">
      <section class="f-grille f-tete">
        <div class="f-tete-txt">
          <p class="f-et">${esc(p.kind)}</p>
          <h2 id="fiche-titre" class="f-titre" style="--mot: ${Math.max(...p.title.split(/\s+/).map((m) => m.length))}">${esc(p.title)}</h2>
          <p class="f-accroche">${esc(p.tagline)}</p>
        </div>
        <div class="f-platine"><div class="f-pochette">${pochette(i)}</div>${lecteur(p)}</div>
      </section>

      <dl class="f-grille f-credits">
        ${credit(T.type, p.kind)}${credit(T.annee, p.year)}${credit(T.equipe, p.team)}${credit(T.technologies, p.stack.join(', '))}
        ${p.links.length
          ? `<div><dt>${esc(T.liens)}</dt><dd><ul class="f-liens">${p.links.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join('')}</ul></dd></div>`
          : credit(T.liens, T.aucunLien)}
      </dl>

      <div class="f-grille f-corps">
        <ul class="f-sommaire">${parties.map((k) => `<li><a href="#f-${k}">${esc(T.sections[k])}</a></li>`).join('')}</ul>
        <div class="f-textes">
          ${CLES.map((k) => `<section class="f-sec" id="f-${k}"><h3>${esc(T.sections[k])}</h3>${texte(k)}</section>`).join('')}
          <section class="f-sec" id="f-competences"><h3>${esc(T.sections.competences)}</h3>
            <ul class="f-acs">${p.acs.map((a) => `<li><b>${esc(ACS[a]?.comp || '')}</b><span><strong>${esc(a)}</strong>${esc(ACS[a]?.label || '')}</span></li>`).join('')}</ul>
          </section>
        </div>
      </div>

      <nav class="f-grille f-nav" aria-label="Autres projets">${voisin(i - 1, T.precedent)}${voisin(i + 1, T.suivant)}</nav>
    </div>`;
}

// Ondes du fond : chaque ligne part du centre (sous le disque) vers les deux bords ; data-loin sert à tracer le centre d'abord.
// Aussi utilisé par l'écran d'entrée (js/ui.js).
export function ondes(svg) {
  const w = innerWidth, h = innerHeight, cx = w / 2, n = Math.max(12, Math.round(h / 30));
  let d = '';
  for (let i = 0; i < n; i++) {
    const y = (i + 0.5) * h / n, a = 5 + (i * 7 % 5) * 3, l = 260 + (i * 53 % 4) * 50, ph = i * 0.9;
    const loin = Math.abs(y - h / 2) / (h / 2);
    for (const sens of [1, -1]) {
      let pts = `M${cx} ${y}`;
      for (let x = cx + 12 * sens; sens > 0 ? x <= w + 24 : x >= -24; x += 12 * sens) {
        const env = Math.min(1, Math.abs(x - cx) / 180);
        pts += `L${x.toFixed(1)} ${(y + a * env * Math.sin((x / l) * 2 * Math.PI + ph)).toFixed(1)}`;
      }
      d += `<path pathLength="1" data-loin="${loin.toFixed(3)}" opacity="${(0.25 + 0.6 * (1 - loin)).toFixed(2)}" d="${pts}"/>`;
    }
  }
  svg.innerHTML = d;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  return [...svg.children];
}

// stop / start : bloquer et relancer le défilement de la page (Lenis) ; derriere : éléments rendus inertes.
export function createFiche({ reduced, stop, start, derriere }) {
  const { gsap } = window;
  const el = document.getElementById('fiche');
  let ouvert = false;
  let retour = null;
  let cachee = null; // pochette de la tracklist masquée pendant que la fiche est ouverte
  let obs = null;
  let tl = null;

  // Rotation pilotée par une vitesse (degrés par seconde) : elle monte et descend sans à-coup,
  // et le disque de la fiche reprend l'angle du disque volant.
  const LENT = 360 / 7;
  const rot = { v: 0, angle: 0, rotor: null };
  const tourner = () => {
    rot.angle = (rot.angle + rot.v * gsap.ticker.deltaRatio(60) / 60) % 360;
    gsap.set(rot.rotor, { rotation: rot.angle });
  };
  function tournerSur(rotor, v) {
    rot.rotor = rotor;
    if (reduced) return;
    if (v !== undefined) rot.v = v;
    gsap.ticker.remove(tourner);
    gsap.ticker.add(tourner);
  }

  function remplir(i) {
    el.innerHTML = html(i);
    el.scrollTop = 0;
    // Sommaire : la partie lue s'allume
    const liens = [...el.querySelectorAll('.f-sommaire a')];
    liens[0].setAttribute('aria-current', 'true');
    if (obs) obs.disconnect();
    obs = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) liens.forEach((a) => a.toggleAttribute('aria-current', a.hash === '#' + e.target.id));
    }), { root: el, rootMargin: '-30% 0px -60% 0px' });
    el.querySelectorAll('.f-sec').forEach((s) => obs.observe(s));
    // Barre du lecteur : elle suit la vidéo du projet (s'il n'y en a pas, elle reste fixe, posée à l'ouverture)
    const video = el.querySelector('.f-l-visuel video'), barre = el.querySelector('.f-l-barre i');
    if (video) {
      const suivre = () => {
        if (!video.isConnected) return; // fiche remplie par un autre projet : la boucle s'arrête
        if (!el.hidden && video.duration) barre.style.width = (100 * video.currentTime / video.duration) + '%';
        requestAnimationFrame(suivre);
      };
      requestAnimationFrame(suivre);
    }
    return ondes(el.querySelector('.f-ondes'));
  }

  // Fiche déjà en place (sans animation, au mouvement réduit ou de projet en projet) : disque rangé, écran allumé
  function poser(traits) {
    gsap.set(traits, { strokeDashoffset: 0 });
    gsap.set(el.querySelector('.f-ondes'), { opacity: 0.3 });
    gsap.set(el.querySelector('.f-pochette'), { xPercent: RANGE });
    gsap.set(el.querySelector('.f-l-visuel'), { scaleY: 1 });
    if (!el.querySelector('.f-l-visuel video')) gsap.set(el.querySelector('.f-l-barre i'), { width: '18%' });
    el.querySelector('.f-lect').classList.add('allume');
    lancerVideo();
  }
  // La vidéo de l'écran part du début (rien au mouvement réduit : elle reste sur sa première image)
  function lancerVideo() {
    const v = el.querySelector('.f-l-visuel video');
    if (!v || reduced) return;
    v.currentTime = 0;
    v.play().catch(() => {});
  }
  const TEINTES = ['--ligne', '--accent', '--fond', '--manchon', '--manchon-clair'];
  const RANGE = 118; // décalage du disque (en % de sa largeur) qui le cache entièrement derrière le lecteur

  // petite : la pochette cliquée, dans la tracklist ou dans la popup d'une compétence
  function animer(i, petite, traits) {
    const popup = petite.closest('dialog');
    const contenu = el.querySelectorAll('.f-barre, .f-tete-txt, .f-credits, .f-corps, .f-nav');
    const voile = el.querySelector('.f-voile'), svg = el.querySelector('.f-ondes');
    const fDisque = el.querySelector('.f-pochette .v-disque');
    const lect = el.querySelector('.f-lect'), fente = el.querySelector('.f-l-fente'), trait = el.querySelector('.f-l-trait');

    // Tout est mesuré au départ : un saut à la fin donne le même résultat que l'animation entière.
    const r = petite.getBoundingClientRect();
    const vol = document.createElement('div');
    vol.className = 'vol';
    vol.innerHTML = pochette(i);
    document.body.appendChild(vol);
    if (popup && vol.showPopover) { vol.popover = 'manual'; vol.showPopover(); } // passe au-dessus de la popup (couche supérieure du navigateur)
    const poch = vol.firstElementChild, disque = vol.querySelector('.v-disque'), rotor = vol.querySelector('.v-rotor');
    const manchon = vol.querySelector('.v-manchon'), etiquette = vol.querySelector('.v-etiquette');
    const S = vol.offsetWidth, D = disque.offsetWidth, sortie = 0.58 * D;
    const cible = fDisque.getBoundingClientRect();
    const dx = cible.left + cible.width / 2 - innerWidth / 2, dy = cible.top + cible.height / 2 - innerHeight / 2;

    petite.style.visibility = 'hidden';
    fDisque.style.visibility = 'hidden';
    gsap.set(contenu, { opacity: 0, y: 12 });
    gsap.set(voile, { opacity: 0 });
    gsap.set(svg, { opacity: 1 });
    gsap.set(lect, { opacity: 0, x: 40 });
    rot.angle = 0;
    tournerSur(rotor, 0);
    el.inert = true; // les clics et touches servent à sauter l'animation

    const sauter = (e) => { if (e.key !== 'Tab') tl.progress(1); };
    addEventListener('pointerdown', sauter, true);
    addEventListener('keydown', sauter, true);

    // Courbes en sinus et étapes qui se chevauchent : aucun départ ni arrêt sec.
    tl = gsap.timeline({ onComplete: () => {
      removeEventListener('pointerdown', sauter, true);
      removeEventListener('keydown', sauter, true);
      tl = null;
      el.inert = false;
      el.querySelector('[data-fermer]').focus({ preventScroll: true });
    } })
      // 1. La pochette quitte sa ligne, se redresse et vient au centre ; le reflet du pelliculage la traverse.
      .fromTo(vol, { xPercent: -50, yPercent: -50, x: r.left + r.width / 2 - innerWidth / 2, y: r.top + r.height / 2 - innerHeight / 2, scale: r.width / S },
        { x: 0, y: 0, scale: 1, duration: 1.2, ease: 'power2.inOut' })
      .fromTo(poch, { rotationY: -24, rotationX: 8 }, { rotationY: 0, rotationX: 0, duration: 1.4, ease: 'sine.inOut' }, 0)
      .to(vol.querySelector('.v-lustre'), { backgroundPosition: '0% 0', duration: 1.6, ease: 'sine.inOut' }, 0.2)
      .to(voile, { opacity: 0.8, duration: 1.2, ease: 'sine.inOut' }, 0)
      // 2. Le vinyle glisse hors de la pochette et se met à tourner ; l'ensemble reste centré.
      .addLabel('sortie', 1.0)
      .to(disque, { x: sortie, duration: 1.1, ease: 'sine.inOut' }, 'sortie')
      .to(rot, { v: 160, duration: 1.1, ease: 'sine.inOut' }, 'sortie')
      .to(vol, { x: -sortie / 2, duration: 1.1, ease: 'sine.inOut' }, 'sortie')
      // 3. La pochette s'efface, le vinyle revient au centre et accélère ; en tournant vite, il trace les ondes du fond.
      .addLabel('tour', 'sortie+=0.85')
      .to(manchon, { xPercent: -35, scale: 0.96, opacity: 0, duration: 0.5, ease: 'power2.in' }, 'tour')
      .to(vol, { x: -sortie, duration: 1.0, ease: 'sine.inOut' }, 'tour')
      .to(disque, { scale: 1.25, duration: 1.4, ease: 'sine.inOut' }, 'tour')
      .to(voile, { opacity: 1, duration: 0.9, ease: 'sine.inOut' }, 'tour')
      .to(rot, { v: 1400, duration: 1.6, ease: 'sine.inOut' }, 'tour')
      .to(etiquette, { filter: 'blur(1px)', duration: 1, ease: 'sine.inOut' }, 'tour+=0.6')
      .fromTo(traits, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.7, ease: 'sine.out',
        stagger: (k, t) => +t.dataset.loin * 0.6 }, 'tour+=0.6')
      // 4. Il ralentit et se pose dans l'en-tête, où il continue de tourner lentement ; la fiche apparaît autour.
      .addLabel('pose', 'tour+=1.7')
      .to(rot, { v: LENT, duration: 1.6, ease: 'sine.inOut' }, 'pose')
      .to(etiquette, { filter: 'blur(0px)', duration: 1, ease: 'sine.inOut' }, 'pose')
      .to(vol, { x: -sortie + dx, y: dy, duration: 1.4, ease: 'power2.inOut' }, 'pose')
      .to(disque, { scale: cible.width / D, duration: 1.4, ease: 'power2.inOut' }, 'pose')
      .to(svg, { opacity: 0.3, duration: 1.4, ease: 'sine.inOut' }, 'pose')
      .to(contenu, { opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: 'sine.out' }, 'pose+=0.6')
      .add(() => { tournerSur(el.querySelector('.f-pochette .v-rotor')); vol.remove(); fDisque.style.visibility = ''; }, 'pose+=1.4')
      // 5. Le disque posé, le lecteur arrive à côté ; la fente s'éclaire, le disque ralentit et glisse lentement dedans.
      .to(lect, { opacity: 1, x: 0, duration: 0.9, ease: 'power2.out' }, 'pose+=1.2')
      .addLabel('range', 'pose+=2.2')
      .to(fente, { '--lueur': 1, duration: 0.6, ease: 'sine.inOut' }, 'range')
      .to(rot, { v: 0, duration: 1.9, ease: 'sine.inOut' }, 'range+=0.2')
      .to(el.querySelector('.f-pochette'), { xPercent: RANGE, duration: 1.9, ease: 'sine.inOut' }, 'range+=0.2')
      // 6. La fente s'éteint, l'écran s'allume comme un vieux moniteur : un trait, puis l'image s'ouvre.
      .addLabel('ecran', 'range+=2.1')
      .to(fente, { '--lueur': 0, duration: 0.5, ease: 'sine.inOut' }, 'ecran')
      .to(trait, { scaleX: 1, duration: 0.3, ease: 'power2.out' }, 'ecran')
      .to(el.querySelector('.f-l-visuel'), { scaleY: 1, duration: 0.45, ease: 'power3.out' }, 'ecran+=0.3')
      .to(trait, { opacity: 0, duration: 0.3 }, 'ecran+=0.4')
      .add(() => { lect.classList.add('allume'); gsap.ticker.remove(tourner); }, 'ecran+=0.4')
      .add(lancerVideo, 'ecran'); // la vidéo démarre quand l'écran s'allume
    // Depuis la popup : elle s'efface puis se ferme, et les couleurs passent peu à peu de sa section à celles de la fiche
    if (popup) {
      const avant = getComputedStyle(petite), apres = getComputedStyle(poch), de = {}, vers = {};
      TEINTES.forEach((t) => { de[t] = avant.getPropertyValue(t).trim(); vers[t] = apres.getPropertyValue(t).trim(); });
      tl.to(popup, { opacity: 0, '--voile': 0, duration: 0.8, ease: 'sine.inOut' }, 0.1)
        .add(() => { popup.close(); popup.style.opacity = ''; popup.style.removeProperty('--voile'); }, 0.9)
        .fromTo([poch, el], de, { ...vers, duration: 2.8, ease: 'sine.inOut' }, 0.6)
        .add(() => TEINTES.forEach((t) => el.style.removeProperty(t)), 3.4);
    }
    // Sans vidéo, la barre avance un peu puis reste fixe ; avec une vidéo, elle la suit (remplir)
    if (!lect.querySelector('video')) tl.to(el.querySelector('.f-l-barre i'), { width: '18%', duration: 1, ease: 'none' }, 'ecran+=0.4');
  }

  // Historique : ouvrir une fiche ajoute une entrée (même adresse), si bien que le retour du navigateur
  // ramène aux projets ; précédent / suivant la remplacent ; avancer rouvre la fiche (sans animation).
  const ficheEnHistorique = () => history.state && history.state.fiche != null;
  // Page rechargée fiche ouverte : l'entrée garde son état, et fermer la fiche suivante reculerait vers elle sans rien fermer.
  if (ficheEnHistorique()) history.replaceState(null, '');

  // rendre : élément qui reprend le focus à la fermeture (par défaut, celui d'où l'on vient)
  function ouvrir(i, depuis, parHistorique, rendre) {
    if (tl) return;
    el.hidden = false; // avant remplir : un élément masqué ignore scrollTop, la fiche garderait l'ancienne hauteur
    const traits = remplir(i);
    if (ouvert) { history.replaceState({ fiche: i }, ''); poser(traits); el.querySelector('[data-fermer]').focus(); return; }
    if (!parHistorique) history.pushState({ fiche: i }, '');
    ouvert = true;
    retour = rendre || depuis || document.activeElement;
    stop();
    derriere.forEach((d) => { d.inert = true; });
    document.documentElement.classList.add('fiche-ouverte');
    gsap.set(el, { opacity: 1 });
    cachee = depuis && depuis.querySelector('.pochette');
    if (reduced || !cachee) {
      poser(traits);
      gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      el.querySelector('[data-fermer]').focus({ preventScroll: true });
    } else {
      animer(i, cachee, traits);
    }
  }

  // Bouton « Retour aux projets » et Échap : on recule dans l'historique, et popstate ferme la fiche.
  function fermer() {
    if (!ouvert || tl) return;
    if (ficheEnHistorique()) history.back();
    else refermer();
  }

  function refermer() {
    if (!ouvert) return;
    if (tl) tl.progress(1); // retour pendant l'animation d'ouverture : on la termine d'abord
    ouvert = false;
    derriere.forEach((d) => { d.inert = false; });
    const fin = () => {
      gsap.ticker.remove(tourner);
      rot.v = 0;
      el.hidden = true;
      document.documentElement.classList.remove('fiche-ouverte');
      if (cachee) cachee.style.visibility = '';
      start();
    };
    gsap.to(el, { opacity: 0, duration: reduced ? 0.25 : 0.6, ease: 'sine.inOut', onComplete: fin });
    if (retour) retour.focus({ preventScroll: true });
  }

  el.addEventListener('click', (e) => {
    if (e.target.closest('[data-fermer]')) fermer();
    const b = e.target.closest('[data-aller]');
    if (b) ouvrir(+b.dataset.aller);
    // Sommaire : défilement dans le panneau, sans toucher à l'adresse
    const a = e.target.closest('.f-sommaire a');
    if (a) { e.preventDefault(); el.querySelector(a.hash).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); }
  });
  el.addEventListener('keydown', (e) => { if (e.key === 'Escape') fermer(); });
  addEventListener('popstate', () => {
    if (ficheEnHistorique()) { if (!ouvert) ouvrir(history.state.fiche, null, true); }
    else refermer();
  });

  return { ouvrir, fermer, get ouvert() { return ouvert; } };
}
