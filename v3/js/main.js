import * as THREE from "three";
import { renderer, camera, onFrame, onResize, start, lights, scene, reduce } from "./stage.js";
import { buildDevice, SLOT, KEY_Z } from "./device.js";
import { makeShelf } from "./cassette.js";
import { pose, S, state, anim, short, moveCam, eject, visit, bring, enter, frontPose, shelfPose, divePose } from "./director.js";
import { placeScreen, placeKeys, showPanel, hidePanel, focusPanel } from "./screen.js";
import { VIEWS, projectView, welcomeView, placeholderView } from "./views.js";
import { createAudio } from "./sound.js";

const $ = id => document.getElementById(id);
const SECTIONS = ["presentation", "projets", "experiences", "competences", "classique"];

if (!renderer) { // pas de WebGL : lien vers la version classique
  const f = $("fallback"); f.innerHTML = `<p></p><a href="../simple/"></a>`;
  f.firstChild.textContent = TEXTES_V3.sansWebgl; f.lastChild.textContent = TEXTES_V3.sansWebglLien; f.hidden = false;
} else {
  await document.fonts.load("700 40px 'Bricolage Grotesque Variable'");
  document.title = TEXTES_V3.onglet;
  const audio = createAudio(); // stub J0
  const dev = buildDevice(scene, SECTIONS, id => TEXTES_V3.touches[id]);
  const projShelf = makeShelf(9, 1, PROJECTS.map(p => p.title), i => PROJECTS[i].kind && PROJECTS[i].kind !== TEXTES_V3.aCompleter ? PROJECTS[i].kind : TEXTES_V3.face);
  const secShelf = makeShelf(-9, -1, ["presentation", "experiences", "competences"].map(id => TEXTES_V3.touches[id]), () => TEXTES_V3.face);
  const tapes = projShelf.userData.tapes.map((t, i) => (t.userData.proj = i, t));
  console.info("shelf tapes", tapes.length, "PROJECTS", PROJECTS.length);
  window.__v3 = { tapes, state, pose };
  const secTapes = { presentation: secShelf.userData.tapes[0], experiences: secShelf.userData.tapes[1], competences: secShelf.userData.tapes[2] };

  // ---- Touches : boutons réels posés sur les touches 3D ----
  const keyBox = $("keys"), scr = $("screen"), backBtn = $("back"), shelfList = $("shelfList");
  const keyBtns = SECTIONS.map(id => { const b = document.createElement("button"); b.type = "button"; b.textContent = TEXTES_V3.touches[id];
    b.addEventListener("click", () => press(id)); keyBox.append(b); return b; });
  let kbd = false; // dernière entrée au clavier : le focus suit alors le panneau
  addEventListener("keydown", () => kbd = true, true); addEventListener("pointerdown", () => kbd = false, true);
  const keyDown = { latched: null };
  const arrows = (e, list) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key], i = list.indexOf(document.activeElement);
    if (d && i >= 0) { e.preventDefault(); list[(i + d + list.length) % list.length].focus(); } };
  keyBox.addEventListener("keydown", e => arrows(e, keyBtns));
  const setKey = (id, latched) => { const k = dev.keyMeshes.find(m => m.userData.id === id); return anim(.15, p => k.position.z = latched ? KEY_Z.rest - (KEY_Z.rest - KEY_Z.down) * p : KEY_Z.rest + (KEY_Z.down - KEY_Z.rest) * (1 - p)); };
  function latch(id) { if (keyDown.latched && keyDown.latched !== id) setKey(keyDown.latched, false); if (keyDown.latched !== id) setKey(id, true); keyDown.latched = id;
    keyBtns.forEach((b, i) => b.toggleAttribute("aria-current", SECTIONS[i] === id)); }

  async function press(id) {
    if (state.busy) return; // touches ignorées pendant un changement
    if (id === "classique") { await anim(.15, k => dev.keyMeshes[4].position.z = KEY_Z.rest - .12 * Math.sin(k * Math.PI)); location.href = "../simple/"; return; }
    if ((id === state.cur && state.mode === "section") || (id === "projets" && state.mode === "shelf")) return;
    audio.start(); state.busy = true; latch(id); hidePanel(); backBtn.hidden = true; shelfList.hidden = true; keyBox.hidden = false;
    // 1. éjection (la caméra recule de face si on vient de la fiche)  2. travelling vers l'étagère  3. choix, vol, retour de face
    const ej = state.current ? (await Promise.all([eject(.4 * short()), state.mode !== "section" ? moveCam(frontPose(), .5 * short()) : null]))[0] : null;
    if (id === "projets") { await visit(projShelf, ej); state.mode = "shelf"; showShelfUI(); }
    else { await visit(secShelf, ej); await bring(secTapes[id]); state.mode = "section"; state.prevSection = id; showPanel((VIEWS[id] || placeholderView)()); }
    state.cur = id; state.busy = false; if (kbd && state.mode === "section") (scr.querySelector("h1") || scr).focus({ preventScroll: true });
  }
  function showShelfUI() {
    backBtn.textContent = TEXTES_V3.retour; backBtn.hidden = false; keyBox.hidden = true;
    shelfList.innerHTML = ""; PROJECTS.forEach((p, i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = p.title; b.onclick = () => chooseProject(i); shelfList.append(b); });
    shelfList.onkeydown = e => arrows(e, [...shelfList.children]);
    shelfList.hidden = false; shelfList.firstChild.focus({ preventScroll: true });
  }
  async function chooseProject(i) {
    if (state.busy || state.mode !== "shelf") return;
    state.busy = true; shelfList.hidden = true; backBtn.hidden = true;
    await bring(tapes[i]); state.mode = "project";
    await moveCam(divePose(), 1 * short());
    showPanel(projectView(PROJECTS[i])); backBtn.hidden = false; state.busy = false; focusPanel();
  }
  async function back() { // de la fiche vers l'étagère, ou de l'étagère vers la partie précédente
    if (state.busy) return; hidePanel(); backBtn.hidden = true;
    if (state.mode === "project") {
      state.busy = true; const [ej] = await Promise.all([eject(.4 * short()), moveCam(frontPose(), .6 * short())]);
      await visit(projShelf, ej); state.mode = "shelf"; state.busy = false; showShelfUI();
    } else { shelfList.hidden = true; keyBox.hidden = false; state.cur = "projets"; await press(state.prevSection); }
  }
  backBtn.onclick = back;
  addEventListener("keydown", e => { if (e.key !== "Escape") return;
    if (!backBtn.hidden) back(); else if (scr.contains(document.activeElement) && !keyBox.hidden) keyBtns[SECTIONS.indexOf(state.cur)].focus(); });

  // ---- Souris : touches et cassettes de l'étagère ----
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), cv = renderer.domElement;
  const pick = (e, objs) => { ptr.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(ptr, camera); return ray.intersectObjects(objs, true)[0]; };
  const owner = o => { while (o && o.userData.proj === undefined) o = o.parent; return o; };
  cv.addEventListener("click", e => {
    if (state.busy) return;
    if (state.mode === "shelf") { const h = pick(e, tapes); if (h) chooseProject(owner(h.object).userData.proj); return; }
    const h = pick(e, dev.keyMeshes); if (h) press(h.object.userData.id);
  });
  cv.addEventListener("pointermove", e => { if (e.pointerType === "touch") return;
    const h = state.mode === "shelf" ? pick(e, tapes) : pick(e, dev.keyMeshes); cv.style.cursor = h && !state.busy ? "pointer" : "default";
    tapes.forEach(t => t.userData.hover = false); if (h && state.mode === "shelf") owner(h.object).userData.hover = true; });

  // ---- Boucle ----
  onResize(() => { if (!state.busy) { const p = state.mode === "shelf" ? shelfPose(projShelf) : state.mode === "project" ? divePose() : frontPose(); pose.pos.copy(p.pos); pose.look.copy(p.look); } });
  const Y = new THREE.Vector3(0, 1, 0);
  onFrame((dt, t) => {
    scene.environmentIntensity = S.light; lights.hemi.intensity = .6 * S.light; lights.key.intensity = 1.1 * S.light; lights.rim.intensity = .9 * (.4 + .6 * S.light);
    dev.windowPlate.material.emissiveIntensity = .35 * S.on; lights.glow.intensity = 6 * S.on;
    dev.leds.forEach((l, i) => l.material.emissiveIntensity = S.on * (reduce ? .9 : .3 + .7 * (Math.sin(t * 6 + i * 1.7) > (i - 2) * .3 ? 1 : 0)));
    if (!reduce && S.on && state.current) state.current.userData.reels.forEach((r, i) => r.rotation.z -= dt * (i ? 1.6 : 1.1));
    if (!state.busy && state.mode === "shelf") tapes.forEach(c => c.position.y += (c.userData.home.y + (c.userData.hover ? .45 : 0) - c.position.y) * .2);
    camera.position.copy(pose.pos).applyAxisAngle(Y, S.orbit); camera.lookAt(pose.look); audio.frame(dt);
  });
  onFrame(() => { placeScreen(); placeKeys(dev.keyMeshes, keyBtns); }, true);
  addEventListener("pagehide", () => audio.dispose());

  // ---- Entrée automatique ----
  start(); keyBox.hidden = true;
  { const f = frontPose(); pose.pos.copy(f.pos); pose.look.copy(f.look); }
  state.current = secTapes.presentation; scene.attach(state.current); state.current.position.copy(SLOT); state.current.rotation.set(0, 0, 0); state.current.scale.setScalar(1);
  await enter();
  showPanel(welcomeView());
  await new Promise(r => setTimeout(r, reduce ? 1500 : 2200));
  hidePanel(); await new Promise(r => setTimeout(r, 350));
  keyBox.hidden = false; latch("presentation"); showPanel(VIEWS.presentation()); state.busy = false;
}
