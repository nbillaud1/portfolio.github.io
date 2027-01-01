// Interface : contenu, défilement (Lenis + ScrollTrigger), platine, lecteur, apparitions, mobile et mouvement réduit.
// Réf. : docs/design/DA.md §5.
import Lenis from 'lenis';
import { GENRES } from './genres.js';
import { createFiche, pochette, disque, ondes } from './fiche.js';

const { gsap, ScrollTrigger, SplitText, CustomEase } = window;

// Icônes des liens : GitHub (Octicons, licence MIT), LinkedIn (Simple Icons, CC0), e-mail (tracé maison).
const ICONES = {
  github: '<svg class="ico" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.37A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/></svg>',
  linkedin: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  mail: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>',
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- Contenu (content.js) ----------
export function renderContent(content) {
  const $ = (sel) => document.querySelector(sel);
  const pres = content.presentation;
  document.querySelectorAll('[data-etiquette]').forEach((el) => {
    const g = GENRES[+el.closest('[data-genre]').dataset.genre];
    el.textContent = `${g.num} · ${g.label} · ${g.bpm} BPM`;
  });
  // Textes fixes de la page (TEXTES_V2 dans data.js)
  const T = content.textes;
  document.title = T.onglet;
  $('#entree-etiquette').textContent = T.entree.etiquette;
  $('.entree-btn-txt').textContent = T.entree.bouton;
  $('#entree-note').textContent = T.entree.note;
  $('#entree-sans-son').textContent = T.entree.sansSon;
  $('#entree-simple-mot').textContent = T.entree.simpleMot;
  $('#entree-simple-phrase').textContent = T.entree.simple;
  $('.defiler .etiquette-txt').textContent = T.presentation.defiler;
  Object.entries(T.sections).forEach(([id, titre]) => { const h = $(`#t-${id}`); if (h) h.textContent = titre; });
  $('.comp-note').textContent = T.competences.note;
  $('.technos .etiquette-txt').textContent = T.competences.technos;

  $('#entree-nom').textContent = pres.nom;
  $('[data-nom]').textContent = pres.nom;
  // Une ligne par élément ; une simple phrase (texte) reste acceptée
  $('[data-accroche]').innerHTML = [].concat(pres.accroche).map(esc).join('<br>');
  $('[data-citation]').textContent = pres.citation;
  $('[data-lieu]').textContent = pres.lieu;

  $('[data-projets]').innerHTML = content.projets.map((p, i) => {
    const lien = p.liens[0];
    return `<li class="piste" data-app>
      <a href="${esc(lien.url)}" data-fiche="${i}">
        <span class="piste-num">${pochette(i)}</span>
        <span class="piste-titre">${esc(p.titre)}</span>
        <span class="piste-types">${p.kinds.map(esc).join(' / ')}</span>
        <span class="piste-fleche" aria-hidden="true">→</span>
        <span class="piste-line">${esc(p.line)}</span>
      </a>
      <svg class="piste-onde" viewBox="0 0 300 8" preserveAspectRatio="none" aria-hidden="true"><path d="M0 4 Q25 0 50 4 T100 4 T150 4 T200 4 T250 4 T300 4 T350 4 T400 4"/></svg>
    </li>`;
  }).join('');

  $('[data-experiences]').innerHTML = content.experiences.map((e) => `
    <article class="marche" data-app>
      <p class="marche-meta"><span class="marche-date">${esc(e.periode)}</span><br>${esc(e.role)}</p>
      <h3 class="marche-titre">${esc(e.titre)}</h3>
      ${Array.isArray(e.line) ? `<ul class="marche-texte marche-liste">${e.line.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : `<p class="marche-texte">${esc(e.line)}</p>`}
    </article>`).join('');

  $('[data-competences]').innerHTML = content.competences.liste.map((c, i) => `
    <li class="bac" data-app>
      <span class="bac-id">${esc(c.id)}</span>
      <div><div class="cp-nom"><h3 class="bac-court"><button type="button" data-comp="${i}" aria-haspopup="dialog">${esc(c.court)}</button></h3><span class="cp-niveau">${esc(c.niveau)}</span></div><p class="bac-intitule">${esc(c.intitule)}</p></div>
      <p class="bac-def"><span class="bac-voir">${esc(T.competences.voir)}</span></p>
    </li>`).join('');
  $('[data-technos]').innerHTML = content.competences.technos.map((t) => `<li>${esc(t.nom)}<b>${t.n}</b></li>`).join('');

  // Liens utiles, même format pour les trois : icône puis adresse courte
  const c = content.contact;
  const lien = (l, icone, nouvelOnglet = true) => l.texte
    ? `<li><a href="${esc(l.url)}"${nouvelOnglet ? ' target="_blank" rel="noopener"' : ''}>${icone}<span>${esc(l.texte)}</span></a></li>` : '';
  $('[data-liens]').innerHTML = lien(c.linkedin, ICONES.linkedin) + lien(c.github, ICONES.github) + lien(c.email, ICONES.mail, false);

  // Éléments révélés à l'apparition
  document.querySelectorAll('.section .titre, .accueil-nom, .accueil-accroche, .accueil-lieu, .pres-citation, .pres-liens, .technos, .comp-note')
    .forEach((el) => el.setAttribute('data-app', ''));
}

// Popup d'une compétence, façon pochette de disque : le vinyle qui en sort, les projets concernés (leurs pochettes),
// puis tous les AC par niveau, chacun avec ses projets.
// Lignes en paliers de l'en-tête : même dessin que la nappe boom bap.
const PALIERS = Array.from({ length: 9 }, (_, k) => {
  let d = `M0 ${12 + k * 11}`;
  for (let x = 0; x < 20; x++) d += `V${12 + k * 11 - ((x * 7 + k * 5) % 11 % 4) * 4}H${(x + 1) * 20}`;
  return `<path d="${d}" opacity="${(0.25 + k * 0.08).toFixed(2)}"/>`;
}).join('');

function popCompetence(c, T) {
  const aucun = `<p class="cp-aucun">${esc(T.aucunProjet)}</p>`;
  const liens = (liste) => liste.length
    ? `<ul class="cp-liens">${liste.map((p) => `<li><button type="button" data-projet="${p.i}">${esc(p.titre)}</button></li>`).join('')}</ul>` : aucun;
  // Autour de l'étiquette : « compétence • niveau • », répété si c'est court, pour garder des lettres assez serrées
  const phrase = `${c.court} • ${c.niveau} • `.toUpperCase();
  const tour = phrase.repeat(Math.max(1, Math.floor(40 / phrase.length)));
  return `<div class="cp-disque" aria-hidden="true">${disque(tour, c.id)}</div>
  <div class="cp-pochette">
    <header class="cp-tete">
      <svg class="cp-paliers" viewBox="0 0 400 110" preserveAspectRatio="none" aria-hidden="true">${PALIERS}</svg>
      <div class="cp-nom"><h3 id="comp-pop-titre" class="bac-court">${esc(c.court)}</h3><span class="cp-niveau">${esc(c.niveau)}</span></div>
      <p>${esc(c.intitule)}</p>
      <button type="button" class="cp-fermer" data-fermer autofocus aria-label="${esc(T.fermer)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4 20 20M20 4 4 20"/></svg></button>
    </header>
    <h4>${esc(T.projets)}</h4>
    ${c.projets.length ? `<ul class="cp-projets">${c.projets.map((p) => `<li><button type="button" data-projet="${p.i}">${pochette(p.i)}${esc(p.titre)}</button></li>`).join('')}</ul>` : aucun}
    ${c.niveaux.map((n) => `<h4>${esc(n.titre)}</h4>
    <ul class="cp-acs">${n.acs.map((a) => `<li${a.projets.length ? '' : ' class="cp-vide"'}><b>${esc(a.code)}</b><span>${esc(a.label)}</span>${liens(a.projets)}</li>`).join('')}</ul>`).join('')}
  </div>`;
}

// ---------- Interface ----------
export function createUI({ content, mobile, reduced, audio, onGenre, onRing }) {
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
  CustomEase.create('onde', 'M0,0 C0.16,0.84 0.3,1 1,1');
  const root = document.documentElement;
  const main = document.getElementById('contenu');
  const sections = [...document.querySelectorAll('.section')];
  const platine = document.getElementById('platine');
  const lecteur = document.getElementById('lecteur');
  const pop = document.getElementById('comp-pop');
  const disque = platine.querySelector('.platine-disque');
  const bras = platine.querySelector('.platine-bras');
  const secteursEl = platine.querySelector('[data-secteurs]');
  const genreTxt = lecteur.querySelector('[data-genre-txt]');
  const barresEl = lecteur.querySelector('[data-barres]');
  const volInput = lecteur.querySelector('[data-volume]');
  const btnPause = lecteur.querySelector('[data-pause]');
  const btnMuet = lecteur.querySelector('[data-muet]');
  let lenis = null;
  let current = 0;
  let jumping = false;
  let entered = false;
  const revealed = new Set();
  const splits = [];
  const triggers = [];
  const cleanups = [];
  const on = (el, ev, fn, opts) => { el.addEventListener(ev, fn, opts); cleanups.push(() => el.removeEventListener(ev, fn, opts)); };

  // Passer par ScrollTrigger : il rétablit sinon la valeur 'auto' lue à son chargement, et la page rouvre là où on l'avait quittée.
  ScrollTrigger.clearScrollMemory('manual');
  window.scrollTo(0, 0);
  document.body.classList.add('verrou');

  // ----- Défilement -----
  if (!reduced) {
    lenis = new Lenis({ autoRaf: false, lerp: 0.1, syncTouch: false });
    lenis.on('scroll', ScrollTrigger.update);
    lenis.stop();
  }
  const lenisRaf = (time) => lenis && lenis.raf(time * 1000);
  gsap.ticker.add(lenisRaf);
  gsap.ticker.lagSmoothing(0);

  // Genre courant au scroll : hystérésis de 8 % de la hauteur d'écran (DA §3.1)
  sections.forEach((sec, i) => {
    triggers.push(ScrollTrigger.create({
      trigger: sec,
      start: 'top 42%',
      end: 'bottom 58%',
      onEnter: () => { if (!jumping && entered) onGenre(i, 'scroll'); },
      onEnterBack: () => { if (!jumping && entered) onGenre(i, 'scroll'); },
    }));
  });

  function scrollToSection(i, done) {
    const target = sections[i];
    jumping = true;
    const finish = () => { jumping = false; done && done(); };
    if (lenis) lenis.scrollTo(target, { duration: 1.6, onComplete: finish, force: true });
    else { target.scrollIntoView({ behavior: 'auto' }); setTimeout(finish, 50); }
    setTimeout(() => { if (jumping) finish(); }, 2200);
  }

  // ----- Platine -----
  // Secteurs à gauche du disque (rayon 140 px), libellés calés à droite sur un cercle de 165 px, un tous les 52 px
  // en hauteur : écart régulier, ni sur les sillons, ni sur le bras (à droite), ni sous le bas de l'écran.
  const place = (i) => { const y = -150 + i * 52; return `translate:calc(-100% - ${Math.sqrt(165 ** 2 - y ** 2).toFixed(1)}px) calc(-50% + ${y}px)`; };
  secteursEl.innerHTML = GENRES.map((g, i) => {
    return `<li><button type="button" class="secteur" data-i="${i}" style="--c:${g.palette.line};${place(i)}" aria-label="${esc(g.section)}, ${esc(g.label)}" tabindex="-1">${esc(g.section)}<small>${esc(g.label)}</small></button></li>`;
  }).join('') + (() => {
    // Secteur de plus, sur la platine seulement : lien vers la version simple, en jaune comme le disque « Simple » de l'entrée.
    const t = TEXTES_V2.platine;
    return `<li><a class="secteur" href="simple/" style="--c:#F2C230;${place(GENRES.length)}" tabindex="-1">${esc(t.simple)}<small>${esc(t.simpleDetail)}</small></a></li>`;
  })();
  const secteurs = [...secteursEl.querySelectorAll('.secteur')];
  const ouvrir = document.createElement('button');
  ouvrir.type = 'button';
  ouvrir.className = 'platine-ouvrir';
  ouvrir.setAttribute('aria-label', `Ouvrir la platine (touches 1 à ${GENRES.length})`);
  ouvrir.setAttribute('aria-expanded', 'false');
  platine.querySelector('.platine-zone').prepend(ouvrir);
  let ouvert = false;
  let epingle = false; // ouverte par un clic : ne se ferme plus à la sortie de la souris
  let fermeture = 0;
  const setOuvert = (v) => {
    clearTimeout(fermeture);
    if (!v) epingle = false;
    if (ouvert === v) return;
    ouvert = v;
    platine.classList.toggle('ouvert', v);
    ouvrir.setAttribute('aria-expanded', String(v));
    secteurs.forEach((s) => (s.tabIndex = v ? 0 : -1));
    ouvrir.style.pointerEvents = v ? 'none' : '';
  };
  if (!mobile) {
    on(platine, 'mouseenter', () => setOuvert(true));
    // 400 ms de grâce : un écart de trajectoire vers un libellé ne referme plus la platine.
    on(platine, 'mouseleave', () => { if (!epingle && !platine.querySelector(':focus-visible')) fermeture = setTimeout(() => setOuvert(false), 400); });
  }
  on(ouvrir, 'click', () => { setOuvert(true); secteurs[current].focus(); });
  on(platine, 'click', (e) => { if (!e.target.closest('.secteur')) { setOuvert(true); epingle = true; } });
  on(platine, 'focusout', (e) => { if (!platine.contains(e.relatedTarget)) setOuvert(false); });
  on(document, 'pointerdown', (e) => { if (ouvert && !platine.contains(e.target)) setOuvert(false); });
  secteurs.forEach((s, i) => {
    on(s, 'keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); secteurs[(i + 1) % secteurs.length].focus(); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); secteurs[(i + secteurs.length - 1) % secteurs.length].focus(); }
      if (e.key === 'Escape') { setOuvert(false); ouvrir.focus(); }
    });
    if (i >= GENRES.length) return; // le lien « Version simple » n'a ni saut ni indice sonore
    on(s, 'click', (e) => {
      jumpTo(i);
      if (mobile) setOuvert(false);
      // detail 0 = clic au clavier : on ferme et le focus revient au disque
      else if (e.detail === 0) { if (epingle) { setOuvert(false); ouvrir.focus(); } }
      // À la souris : on lâche l'épingle, la sortie du curseur referme après le même délai de 400 ms
      else epingle = false;
    });
    on(s, 'mouseenter', () => audio.hint(i));
    on(s, 'focus', () => audio.hint(i));
  });

  function jumpTo(i) {
    if (!entered) return;
    const dist = Math.abs(i - current);
    onGenre(i, dist > 0 ? 'platine' : 'scroll');
    scrollToSection(i);
  }

  // ----- Lecteur -----
  for (let i = 0; i < 24; i++) barresEl.appendChild(document.createElement('i'));
  const barres = [...barresEl.children];
  const specRow = new Uint8Array(256);
  volInput.value = String(Math.round(audio.volume * 100));
  on(volInput, 'input', () => audio.setVolume(volInput.value / 100));
  on(btnPause, 'click', () => audio.togglePause());
  on(btnMuet, 'click', () => audio.toggleMute());
  on(window, 'keydown', (e) => {
    if (!entered) return;
    const t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    if (e.metaKey || e.ctrlKey || e.altKey || pop.open) return;
    if (e.code === 'Space' && !(t && t.tagName === 'BUTTON')) { e.preventDefault(); audio.togglePause(); }
    else if (e.key === 'm' || e.key === 'M') audio.toggleMute();
    else if (/^[1-9]$/.test(e.key) && +e.key <= GENRES.length && !fiche.ouvert) jumpTo(+e.key - 1);
  });

  function syncPlayer(st) {
    const paused = !st.enLecture;
    lecteur.classList.toggle('en-pause', paused);
    btnPause.setAttribute('aria-label', paused ? 'Lecture (Espace)' : 'Pause (Espace)');
    btnMuet.setAttribute('aria-pressed', String(!!st.muet));
    btnMuet.setAttribute('aria-label', st.muet ? 'Rétablir le son (M)' : 'Couper le son (M)');
    volInput.value = String(Math.round(st.volume * 100));
    volInput.setAttribute('aria-valuetext', `${Math.round(st.volume * 100)} %`);
  }

  // Sous 768 px, le lecteur n'a la place que pour le nom du genre.
  const narrow = window.matchMedia('(max-width: 767px)');
  function genreLabel(i) { const g = GENRES[i]; return narrow.matches ? g.label : `${g.label} · ${g.section} · ${g.bpm} BPM`; }
  genreTxt.textContent = genreLabel(0);
  const onNarrow = () => { genreTxt.textContent = genreLabel(current); };
  if (narrow.addEventListener) { narrow.addEventListener('change', onNarrow); cleanups.push(() => narrow.removeEventListener('change', onNarrow)); }

  // ----- Changement de genre côté interface -----
  function setGenre(i, dur) {
    const prev = current;
    current = i;
    const g = GENRES[i];
    secteurs.forEach((s, k) => s.setAttribute('aria-current', String(k === i)));
    bras.style.setProperty('--bras', `${18 + i * 6}deg`);
    root.style.setProperty('--g-ligne', g.palette.line);
    root.style.setProperty('--g-accent', g.palette.accent);
    if (prev !== i) exitSection(prev);
    gsap.delayedCall(dur / 2, () => {
      if (current !== i) return;
      if (reduced) { genreTxt.textContent = genreLabel(i); return; }
      const dir = i > prev ? -1 : 1;
      gsap.to(genreTxt, { yPercent: 100 * dir, duration: 0.15, ease: 'power2.in', onComplete: () => {
        genreTxt.textContent = genreLabel(i);
        gsap.fromTo(genreTxt, { yPercent: -100 * dir }, { yPercent: 0, duration: 0.15, ease: 'power2.out' });
      } });
    });
    // Compétences : tout de suite, sans attendre la fin du changement de genre
    gsap.delayedCall(reduced || i === 3 ? 0.1 : dur * 0.6, () => reveal(i));
  }

  // ----- Apparitions (DA §5.2) -----
  const split = (el, type) => {
    // « words,chars » : les mots restent insécables, seules les lettres s'animent.
    const s = SplitText.create(el, { type: type === 'chars' ? 'words,chars' : type, mask: type === 'chars' ? 'chars' : 'lines', linesClass: 'ligne-split' });
    splits.push(s);
    return s;
  };
  const show = (el) => gsap.set(el, { opacity: 1 });
  const inView = (el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < window.innerHeight; };

  // Titres des sections : ils s'animent dès qu'ils entrent en bas de l'écran, sans attendre le changement de genre,
  // puis restent affichés (ni sortie, ni nouvelle entrée). La Présentation a son entrée à part, dans reveal(0).
  const TITRES = '.titre, .accueil-nom';
  const TITLE_EASE = [null, 'power4.out', 'elastic.out(1, 0.6)', 'back.out(1.6)'];
  sections.forEach((sec, i) => {
    if (i === 0) return;
    const titre = sec.querySelector('.titre');
    triggers.push(ScrollTrigger.create({
      trigger: titre, start: 'top bottom', once: true,
      onEnter: () => {
        show(titre);
        if (!reduced) gsap.from(split(titre, 'chars').chars, { yPercent: 110, opacity: 0, stagger: 0.018, duration: 0.7, ease: TITLE_EASE[i] });
      },
    }));
  });

  // Sortie du texte de la section quittée (DA §3.3) : les blocs visibles montent et s'éteignent, 20 ms d'écart.
  function exitSection(k) {
    if (reduced || !revealed.has(k)) return;
    const els = [...sections[k].querySelectorAll('[data-app]')].filter((el) => !el.matches(TITRES) && inView(el));
    if (!els.length) return;
    gsap.to(els, { y: -18, opacity: 0, stagger: 0.02, duration: 0.3, ease: 'power2.in', overwrite: 'auto' });
  }

  // Retour dans une section déjà vue : le texte revient en place (le titre n'a pas bougé).
  function replay(i) {
    const sec = sections[i];
    const items = [...sec.querySelectorAll('[data-app]')];
    if (reduced) { gsap.to(items, { opacity: 1, y: 0, duration: 0.4, ease: 'none', overwrite: 'auto' }); return; }
    const visible = items.filter((el) => !el.matches(TITRES) && inView(el));
    const away = items.filter((el) => !el.matches(TITRES) && !inView(el));
    const hidden = visible.filter((el) => +getComputedStyle(el).opacity < 0.05);
    if (away.length) gsap.set(away, { opacity: 1, y: 0 });
    if (hidden.length) gsap.set(hidden, { y: 14 });
    if (visible.length) gsap.to(visible, { opacity: 1, y: 0, stagger: 0.04, duration: 0.5, ease: 'power3.out', delay: 0.15, overwrite: 'auto' });
  }

  function reveal(i) {
    if (revealed.has(i)) { replay(i); return; }
    revealed.add(i);
    const sec = sections[i];
    const items = [...sec.querySelectorAll('[data-app]')];
    if (reduced) {
      gsap.to(items, { opacity: 1, duration: 0.4, ease: 'none' });
      return;
    }
    const titre = sec.querySelector('.titre');
    if (i === 0) {
      const nom = sec.querySelector('.accueil-nom');
      show(nom);
      const s = split(nom, 'chars');
      gsap.from(s.chars, { yPercent: 110, stagger: 0.024, duration: 1.1, ease: 'expo.out' });
      const acc = sec.querySelector('.accueil-accroche');
      show(acc);
      const l = split(acc, 'lines');
      gsap.from(l.lines, { y: 16, opacity: 0, stagger: 0.09, duration: 0.9, ease: 'onde', delay: 0.35 });
      gsap.to(sec.querySelector('.accueil-lieu'), { opacity: 1, duration: 0.6, delay: 0.8 });
      // Puis le bloc Présentation (même écran) : titre, lignes du texte, et les liens un par un
      show(titre);
      gsap.from(split(titre, 'chars').chars, { yPercent: 110, opacity: 0, stagger: 0.018, duration: 0.7, ease: 'power3.out', delay: 0.9 });
      const cit = sec.querySelector('.pres-citation');
      show(cit);
      gsap.from(split(cit, 'lines').lines, { y: 14, opacity: 0, stagger: 0.08, duration: 0.7, ease: 'power3.out', delay: 1.1 });
      const liens = sec.querySelector('.pres-liens');
      show(liens);
      gsap.from(liens.children, { x: 12, opacity: 0, stagger: 0.12, duration: 0.6, ease: 'power3.out', delay: 1.4 });
    } else if (i === 1) {
      const rows = [...sec.querySelectorAll('.piste')];
      rows.forEach((r, k) => {
        gsap.fromTo(r, { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: 'power4.out', delay: 0.4 + k * 0.121 });
      });
    } else if (i === 2) {
      // Seul le titre de la section s'anime ; les expériences sont là d'emblée.
      gsap.set(sec.querySelectorAll('.marche'), { opacity: 1 });
    } else if (i === 3) {
      gsap.to(sec.querySelector('.comp-note'), { opacity: 1, duration: 0.3 });
      [...sec.querySelectorAll('.bac')].forEach((b, k) => {
        gsap.fromTo(b, { y: -12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: 'back.out(2)', delay: k * 0.05 });
      });
      gsap.fromTo(sec.querySelector('.technos'), { opacity: 0 }, { opacity: 1, duration: 0.4, delay: 0.3 });
    }
    // Filet de sécurité : rien ne reste invisible
    gsap.delayedCall(5, () => { if (current === i) items.forEach((el) => { if (getComputedStyle(el).opacity === '0') gsap.to(el, { opacity: 1, duration: 0.4 }); }); });
  }

  // ----- Fiche d'un projet : un clic simple ouvre le panneau ; Ctrl/Cmd-clic garde la page du site simple -----
  const fiche = createFiche({
    reduced,
    stop: () => lenis && lenis.stop(),
    start: () => lenis && lenis.start(),
    derriere: [main, platine],
  });
  document.querySelectorAll('[data-fiche]').forEach((a) => {
    on(a, 'click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
      e.preventDefault();
      fiche.ouvrir(+a.dataset.fiche, a);
    });
  });

  // ----- Popup d'une compétence (<dialog> : Échap, focus et arrière-plan inerte gérés par le navigateur) -----
  let compOuverte = null; // bouton de la compétence affichée : il reprend le focus à la fermeture d'une fiche ouverte d'ici
  document.querySelectorAll('[data-comp]').forEach((b) => {
    on(b, 'click', () => {
      compOuverte = b;
      pop.innerHTML = popCompetence(content.competences.liste[+b.dataset.comp], content.textes.competences);
      if (lenis) lenis.stop();
      pop.showModal();
    });
  });
  on(pop, 'click', (e) => {
    const p = e.target.closest('[data-projet]');
    // Pochette d'un projet concerné : elle s'envole vers la fiche, qui ferme la popup pendant l'animation
    if (p && !reduced && p.querySelector('.pochette')) { fiche.ouvrir(+p.dataset.projet, p, false, compOuverte); return; }
    // e.target === pop : clic sur le fond, autour de la popup
    if (p || e.target === pop || e.target.closest('[data-fermer]')) pop.close();
    if (p) fiche.ouvrir(+p.dataset.projet, null, false, compOuverte);
  });
  // « close » arrive après l'ouverture d'une fiche : ne pas relancer le défilement derrière elle
  on(pop, 'close', () => { if (lenis && !fiche.ouvert) lenis.start(); });
  on(window, 'popstate', () => pop.close());

  // Survol d'une piste : un anneau part dans la nappe
  document.querySelectorAll('.piste a').forEach((a) => {
    on(a, 'mouseenter', (e) => onRing && onRing(Math.min(1, Math.max(0, e.clientX / window.innerWidth))));
  });

  // ----- Entrée (DA §4.2) -----
  // Le disque cliqué roule jusqu'au bout de son ovale, vient au centre en grossissant,
  // puis accélère et trace les ondes (comme à l'ouverture d'une fiche projet).
  function envol(disque) {
    const entree = document.getElementById('entree');
    const vinyle = disque.querySelector('.disque-vinyle');
    const autres = [...entree.querySelectorAll('.entree-etiquette, .entree-nom, .disque')].filter((d) => d !== disque);
    entree.style.pointerEvents = 'none';
    disque.classList.add('roule'); // garde l'ovale et la phrase ouverts, même sans survol ni focus
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'entree-ondes');
    svg.setAttribute('aria-hidden', 'true');
    entree.prepend(svg);
    const traits = ondes(svg);
    const rD = disque.getBoundingClientRect(), rV = vinyle.getBoundingClientRect();
    const roule = Math.max(0, rD.right - rV.right);
    const tours = roule / (Math.PI * vinyle.offsetWidth) * 360; // roulement sans glisser
    const dx = innerWidth / 2 - (rV.left + rV.width / 2), dy = innerHeight / 2 - (rV.top + rV.height / 2);
    // Le reste de l'écran reste affiché pendant le roulement ; il s'efface quand le disque monte au centre.
    return gsap.timeline()
      .to(disque.querySelector('.disque-phrase'), { opacity: 0, duration: 0.4, ease: 'sine.inOut' }, 0.15)
      .to(vinyle, { x: roule, rotation: tours, duration: 0.75, ease: 'sine.inOut' }, 0.05)
      .addLabel('monte', 0.8)
      .to(autres, { opacity: 0, duration: 0.45, ease: 'sine.inOut' }, 'monte')
      .to(disque, { '--ovale': 0, duration: 0.35, ease: 'sine.inOut' }, 'monte')
      .to(vinyle, { x: dx, y: dy, scale: 2.4, duration: 0.9, ease: 'power2.inOut' }, 'monte')
      .to(vinyle, { rotation: tours + 1500, duration: 1.4, ease: 'power2.in' }, 'monte')
      .fromTo(traits, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, ease: 'sine.out',
        stagger: (k, t) => +t.dataset.loin * 0.4 }, 'monte+=0.35');
  }

  // Disque cliqué, noté avant le gestionnaire de main.js (phase de capture) : l'envol part du bon disque
  // même si le navigateur sert encore un ancien main.js en cache, qui n'indique pas le disque.
  let dernierDisque = null;
  on(document.getElementById('entree'), 'click', (e) => { dernierDisque = e.target.closest('.disque'); }, true);

  // « Simple » : même envol, puis la version simple.
  const lienSimple = document.getElementById('lien-simple');
  on(lienSimple, 'click', (e) => {
    if (reduced || entered || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    entered = true;
    envol(lienSimple).call(() => { location.href = lienSimple.href; }, null, '+=0.1');
  });
  // Retour arrière depuis la version simple : la page gardée en cache serait figée en plein envol.
  on(window, 'pageshow', (e) => { if (e.persisted && entered) location.reload(); });

  // onOuvre : lancer l'entrée de la nappe (scene.enter) au moment où le noir s'ouvre.
  function playEntry({ depuis, onOuvre, onDone }) {
    entered = true;
    const entree = document.getElementById('entree');
    const btn = depuis || dernierDisque || document.getElementById('btn-entrer');
    btn.blur();
    const finish = () => {
      entree.hidden = true;
      document.body.classList.remove('verrou');
      main.inert = false;
      main.removeAttribute('inert');
      if (lenis) lenis.start();
      ScrollTrigger.refresh();
      onDone && onDone();
    };
    if (reduced) {
      if (onOuvre) onOuvre();
      gsap.to(entree, { opacity: 0, duration: 0.8, onComplete: finish });
      platine.hidden = false; lecteur.hidden = false;
      gsap.fromTo([platine, lecteur], { opacity: 0 }, { opacity: 1, duration: 0.4, delay: 0.4 });
      gsap.delayedCall(0.8, () => reveal(0));
      return;
    }
    // Après l'envol (≈ 3 s) : le disque s'efface au centre, le noir s'ouvre sur la nappe, les ondes dessinées s'y fondent.
    // Puis les ondes dessinées deviennent la nappe de la Présentation : la nappe démarre son entrée
    // (vue de dessus qui bascule en perspective) pendant que les ondes plates s'aplatissent vers son horizon et s'y fondent.
    envol(btn)
      .addLabel('ouvre', 'monte+=1.2')
      .call(() => onOuvre && onOuvre(), null, 'ouvre')
      .to(btn.querySelector('.disque-vinyle'), { scale: 3.2, opacity: 0, duration: 0.5, ease: 'sine.in' }, 'ouvre')
      .to(entree, { backgroundColor: 'rgba(0, 0, 0, 0)', duration: 0.9, ease: 'sine.inOut' }, 'ouvre')
      .to(entree.querySelector('.entree-ondes'), { scaleY: 0.3, y: innerHeight * 0.12, opacity: 0, transformOrigin: '50% 60%',
        duration: 1.3, ease: 'sine.inOut' }, 'ouvre')
      .call(() => entree.classList.add('parti'), null, 'ouvre')
      .call(finish, null, 'ouvre+=1.3')
      .call(() => {
        platine.hidden = false; lecteur.hidden = false;
        // clearProps : un transform laissé sur .platine piégerait la grille fixe des secteurs sur mobile.
        gsap.fromTo([platine, lecteur], { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: 'onde', clearProps: 'transform' });
      }, null, 'ouvre+=1.1')
      .call(() => reveal(0), null, 'ouvre+=1.4');
  }

  // ----- Image -----
  let angle = 0;
  let spin = 0;
  let frameN = 0;
  function update(dt, st) {
    const playing = st ? st.enLecture : false;
    // Plateau : 33 tours 1/3 (200°/s), arrêt en 600 ms à la pause
    const target = playing && !reduced ? 200 : 0;
    spin += (target - spin) * (1 - Math.exp(-dt / (target ? 0.25 : 0.2)));
    angle = (angle + spin * dt) % 360;
    disque.style.transform = `rotate(${angle.toFixed(2)}deg)`;
    // Barres du volume : spectre en direct
    frameN++;
    if (st && st.fillSpectrum && frameN % 2 === 0) {
      if (playing) st.fillSpectrum(specRow); else specRow.fill(0);
      const vol = st.muet ? 0 : st.volume;
      for (let k = 0; k < 24; k++) {
        const v = specRow[Math.min(255, 8 + Math.floor(k * 10))] / 255;
        barres[k].style.transform = `scaleY(${(0.12 + 0.88 * v).toFixed(3)})`;
        const onv = k < Math.round(vol * 24);
        if (barres[k].classList.contains('on') !== onv) barres[k].classList.toggle('on', onv);
      }
    }
  }

  function scrollVelocity() { return lenis ? lenis.velocity : 0; }

  function dispose() {
    gsap.ticker.remove(lenisRaf);
    triggers.forEach((t) => t.kill());
    splits.forEach((s) => s.revert());
    cleanups.forEach((fn) => fn());
    if (lenis) lenis.destroy();
  }

  return { playEntry, setGenre, syncPlayer, update, scrollVelocity, dispose, get current() { return current; } };
}
