import * as THREE from "three";
import { camera, isMobile } from "./stage.js";
import { CORNERS } from "./device.js";
import { state } from "./director.js";

// Écran de verre : le calque HTML #screen suit la projection des deux coins de la fenêtre
const scr = document.getElementById("screen");
export function placeScreen() {
  const [a, b] = CORNERS.map(v => v.clone().project(camera));
  let x1 = (a.x + 1) / 2 * innerWidth, y1 = (1 - a.y) / 2 * innerHeight, x2 = (b.x + 1) / 2 * innerWidth, y2 = (1 - b.y) / 2 * innerHeight;
  if (isMobile()) { x1 = Math.min(x1, 8); x2 = Math.max(x2, innerWidth - 8); y1 = 64; if (state.mode === "project") y2 = innerHeight - 12; } // verre étiré : lisible à 360 px
  Object.assign(scr.style, { left: x1 + "px", top: y1 + "px", width: Math.max(0, x2 - x1) + "px", height: Math.max(0, y2 - y1) + "px" });
}
export const showPanel = html => { scr.innerHTML = html; scr.scrollTop = 0; scr.classList.add("on"); };
export const hidePanel = () => scr.classList.remove("on");
export const focusPanel = () => scr.focus({ preventScroll: true });

// Boutons clavier calés sur les touches 3D
const KV = [new THREE.Vector3(), new THREE.Vector3()];
export function placeKeys(keyMeshes, keyBtns) {
  keyMeshes.forEach((k, i) => { KV[0].set(k.userData.x - .52, -1.95 + .31, .87).project(camera); KV[1].set(k.userData.x + .52, -1.95 - .31, .87).project(camera);
    const x1 = (KV[0].x + 1) / 2 * innerWidth, y1 = (1 - KV[0].y) / 2 * innerHeight, x2 = (KV[1].x + 1) / 2 * innerWidth, y2 = (1 - KV[1].y) / 2 * innerHeight;
    Object.assign(keyBtns[i].style, { left: x1 + "px", top: y1 + "px", width: Math.max(0, x2 - x1) + "px", height: Math.max(0, y2 - y1) + "px" }); });
}
