import * as THREE from "three";
import { mat, box, textTex, FONT } from "./materials.js";
import { isMobile, scene } from "./stage.js";

// Cassette : boîtier, étiquette au nom de la partie, deux bobines
export function makeCassette(title, sub) {
  const g = new THREE.Group();
  box(4.3, 2.7, .3, mat(0x3a3d44, { transparent: true, opacity: .92, roughness: .3 }), 0, 0, 0, g);
  const tex = textTex(512, 128, c => { c.fillStyle = "#e9e6dc"; c.fillRect(0, 0, 512, 128); c.fillStyle = "#2337d8"; c.fillRect(0, 92, 512, 36);
    c.fillStyle = "#0f1330"; c.textBaseline = "alphabetic"; let s = 56; c.font = `700 ${s}px ${FONT}`;
    const T = title.toUpperCase(); while (c.measureText(T).width > 470 && s > 20) c.font = `700 ${--s}px ${FONT}`;
    c.fillText(T, 20, 66); c.fillStyle = "#fff"; c.font = `600 22px ${FONT}`; c.fillText(sub, 20, 119); });
  const lab = new THREE.Mesh(new THREE.PlaneGeometry(3.9, .975), new THREE.MeshBasicMaterial({ map: tex })); lab.position.set(0, .8, .16); g.add(lab);
  box(1.4, .42, .02, mat(0x202228), 0, -.2, .16, g);
  g.userData.reels = [-1.15, 1.15].map(x => {
    const r = new THREE.Group(); r.position.set(x, -.2, .17); g.add(r);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .04, 32), mat(0x15161a)); hub.rotation.x = Math.PI / 2; r.add(hub);
    const core = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, .06, 6), mat(0xe9e6dc)); core.rotation.x = Math.PI / 2; r.add(core);
    for (let k = 0; k < 3; k++) box(.05, .3, .07, mat(0xe9e6dc), 0, 0, 0, r).rotation.z = k * Math.PI / 3;
    return r; });
  return g;
}

// Étagère de cassettes debout, tournée de ±0,5 rad (side = 1 à droite, -1 à gauche)
export function makeShelf(x, side, items, subOf) {
  const g = new THREE.Group(), sp = isMobile() ? .85 : 1.15, L = items.length * sp;
  g.position.set(x, 0, 0); g.rotation.y = -.5 * side; scene.add(g);
  box(L + .8, .14, 2.4, mat(0x2a2c33, { roughness: .6, metalness: .3 }), 0, -.75, 0, g);
  box(L + .8, 1.9, .14, mat(0x23252b, { roughness: .7 }), 0, .2, -1.2, g);
  box(.14, 1.9, 2.4, mat(0x2a2c33, { roughness: .6 }), -(L + .8) / 2, .2, 0, g); box(.14, 1.9, 2.4, mat(0x2a2c33, { roughness: .6 }), (L + .8) / 2, .2, 0, g);
  g.userData.length = L; g.userData.tapes = items.map((title, i) => {
    const c = makeCassette(title, subOf(i)); c.scale.setScalar(.5); c.rotation.y = side;
    c.userData = { ...c.userData, shelf: g, home: new THREE.Vector3(-(L - sp) / 2 + i * sp, 0, 0), homeRot: side };
    c.position.copy(c.userData.home); g.add(c); return c; });
  return g;
}
