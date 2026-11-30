// HTML du panneau, construit depuis data.js (globales de ../data.js). Textes affichés tels quels, échappés.
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const TX = TEXTES.pageProjet, PR = TEXTES_V2.presentation;
const list = t => Array.isArray(t) ? `<ul>${t.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p>${esc(t)}</p>`;

export const VIEWS = {
  presentation: () => `<h1 tabindex="-1">${esc(PROFILE.name)}</h1>
    ${PR.accroche.map(l => `<p class="big">${esc(l)}</p>`).join("")}
    <ul class="chips" aria-label="${esc(TEXTES_V2.sections.presentation)}">${PROFILE.roles.map(r => `<li>${esc(r)}</li>`).join("")}</ul>
    <p>${esc(PR.lieu)}</p><p>${esc(PROFILE.intro)}</p>
    <div class="links">${[[PROFILE.email && "mailto:" + PROFILE.email, PROFILE.email], [PROFILE.github, TEXTES.hero.github], [PROFILE.linkedin, "LinkedIn"]]
      .filter(l => l[0]).map(([h, t]) => `<a href="${esc(h)}" ${h.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${esc(t)}</a>`).join("")}</div>`,
  experiences: () => `<h1 tabindex="-1">${esc(TEXTES_V2.sections.experiences)}</h1>` + EXPERIENCES.map(e =>
    `<section class="item"><h2>${esc(e.org)}</h2><p class="meta">${esc(e.period)}, ${esc(e.role)}</p>${list(e.text)}</section>`).join(""),
  competences: () => `<h1 tabindex="-1">${esc(TEXTES_V2.sections.competences)}</h1><p>${esc(TEXTES_V2.competences.note)}</p>` + COMPETENCES.map(c =>
    `<section class="item"><h2>${esc(c.name)}</h2><p class="meta">${esc(TEXTES_V2.competences.niveau)} : ${esc(c.level)}</p><p>${esc(c.desc)}</p>
     <ul>${c.levels.map(l => `<li>${esc(l.title)}</li>`).join("")}</ul></section>`).join("")
};

export function welcomeView() {
  return `<div class="welcome"><h1>${esc(TEXTES_V3.bienvenue)}</h1><p class="big">${esc(PROFILE.name)}</p><p>${esc(TEXTES_V3.bienvenueSous)}</p></div>`;
}
export const placeholderView = () => `<p>${esc(TEXTES_V3.aVenir)}</p>`;

export function projectView(p) {
  const secs = Object.keys(TX.sections).filter(k => p.sections && p.sections[k]);
  return `<h1 tabindex="-1">${esc(p.title)}</h1><p class="big">${esc(p.tagline)}</p>
    <p class="meta">${[p.kind, p.year, p.team].filter(x => x && x !== TEXTES_V3.aCompleter).map(esc).join(", ")}</p>
    ${p.stack && p.stack[0] !== TEXTES_V3.aCompleter ? `<ul class="chips" aria-label="${esc(TX.technologies)}">${p.stack.map(s => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
    ${secs.map(k => `<h3>${esc(TX.sections[k])}</h3>${[].concat(p.sections[k]).map(t => `<p>${esc(t)}</p>`).join("")}`).join("")}
    ${p.images.length ? p.images.map(im => `<img src="../simple/${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy">`).join("") : `<p>${esc(TX.captureAVenir)}</p>`}
    ${p.links.length ? `<div class="links">${p.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</div>` : ""}`;
}
