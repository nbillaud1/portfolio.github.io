import * as THREE from "three";
import { scene, reduce, isMobile, TAN } from "./stage.js";
import { SLOT } from "./device.js";

// Réalisateur : poses de caméra, éjection, visite d'étagère, vol de la cassette. Repris de la maquette.
export const pose = { pos: new THREE.Vector3(), look: new THREE.Vector3() };
export const S = { orbit: Math.PI, light: .2, on: 0 };              // orbite d'entrée, lumière, allumage
export const state = { current: null, mode: "section", cur: "presentation", prevSection: "presentation", busy: true };
const LIFT = .6;
const short = () => isMobile() ? .75 : 1; // travellings raccourcis sur mobile
export { short };

function fitDist(w, h) { const a = innerWidth / innerHeight; return Math.max(h / (2 * TAN), w / (2 * TAN * a)); }
export function frontPose() {
  if (isMobile()) { const d = fitDist(6.6, 5.4); return { pos: new THREE.Vector3(0, 2.2, d), look: new THREE.Vector3(0, 2.2, 0) }; } // appareil bas, écran haut, touches sous le pouce
  const d = fitDist(7.2, 6.6); return { pos: new THREE.Vector3(0, 0, d), look: new THREE.Vector3(0, .1, 0) };
}
export function shelfPose(sh) { // étagère entière dans le champ, vue de biais
  const L = sh.userData.length * .9 + 2.6, d = fitDist(L, isMobile() ? 5 : 4.6) * 1.1, side = sh.position.x > 0 ? 1 : -1;
  return { pos: new THREE.Vector3(sh.position.x - side * 1.5, 2.2, d), look: new THREE.Vector3(sh.position.x, -.1, 0) };
}
export function divePose() { // la fenêtre occupe ~90 % de la vue
  const a = innerWidth / innerHeight, d = Math.max(1.3 / (.9 * TAN), 2.15 / (.9 * TAN * a));
  return { pos: new THREE.Vector3(0, .55, .95 + d), look: new THREE.Vector3(0, .55, .95) };
}

// Anime fn(k) de 0 à 1 ; en reduced-motion, saute directement à 1
export const anim = (sec, fn, ease = "power2.inOut") => new Promise(res => {
  if (reduce || sec <= 0) { fn(1); return res(); }
  const o = { k: 0 }; gsap.to(o, { k: 1, duration: sec, ease, onUpdate: () => fn(o.k), onComplete: () => { fn(1); res(); } }); });
export const tweenProp = (obj, prop, to, sec, ease) => { const from = obj[prop]; return anim(sec, k => obj[prop] = from + (to - from) * k, ease); };
export function moveCam(to, sec) { const p0 = pose.pos.clone(), l0 = pose.look.clone(); return anim(sec, k => { pose.pos.lerpVectors(p0, to.pos, k); pose.look.lerpVectors(l0, to.look, k); }); }

// Éjecte la cassette de l'appareil (vers le haut) et la rend
export async function eject(sec) { const c = state.current; if (!c) return null; await anim(sec, k => c.position.y = SLOT.y + 3.4 * k, "power2.in"); state.current = null; return c; }
// Repose la cassette sur son étagère (relevée si lifted)
function stow(c, lifted) { c.userData.shelf.add(c); c.position.copy(c.userData.home); if (lifted) c.position.y += LIFT; c.rotation.set(0, c.userData.homeRot, 0); c.scale.setScalar(.5); }
const dropTo = (c, sec) => { const y0 = c.position.y; return anim(sec, k => c.position.y = y0 + (c.userData.home.y - y0) * k); };
// La caméra va à l'étagère sh ; la cassette éjectée (ej) retourne sur son étagère
export async function visit(sh, ej) {
  const same = ej && ej.userData.shelf === sh; if (ej) stow(ej, same);
  await moveCam(shelfPose(sh), 1 * short()); if (same) await dropTo(ej, .25 * short());
}
// La caméra est à l'étagère de t : t sort, vole jusqu'à l'appareil, s'installe ; la caméra revient de face
export async function bring(t) {
  const y0 = t.position.y; await anim(.3 * short(), k => t.position.y = y0 + LIFT * k);
  scene.attach(t); const q0 = t.position.clone(), r0 = t.rotation.y, s0 = t.scale.x, f = frontPose(), pc0 = pose.pos.clone(), l0 = pose.look.clone();
  await anim(1 * short(), k => { t.position.lerpVectors(q0, SLOT, k); t.position.y += Math.sin(k * Math.PI) * 1.2; t.rotation.y = r0 * (1 - k); t.scale.setScalar(s0 + (1 - s0) * k);
    pose.pos.lerpVectors(pc0, f.pos, k); pose.look.lerpVectors(l0, f.look, k); });
  t.rotation.set(0, 0, 0); t.position.copy(SLOT); state.current = t;
}
// Entrée : de derrière l'appareil dans le noir, travelling vers l'avant, allumage
export async function enter() {
  if (reduce) { S.orbit = 0; S.light = 1; }
  else await Promise.all([tweenProp(S, "orbit", 0, isMobile() ? 3.2 : 4, "power2.inOut"), tweenProp(S, "light", 1, 3.6, "power1.in")]);
  S.light = 1; await tweenProp(S, "on", 1, .6);
}
