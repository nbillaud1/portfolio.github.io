import * as THREE from "three";
import { mat, box, textTex, metal, FONT } from "./materials.js";
import { roundedBox } from "./geometry.js";

export const SLOT = new THREE.Vector3(0, .55, .78);                                              // où la cassette s'installe
export const CORNERS = [new THREE.Vector3(-2.15, 1.85, .95), new THREE.Vector3(2.15, -.75, .95)]; // coins de l'écran de verre
export const KEY_Z = { rest: .62, down: .5 };

export function buildDevice(scene, ids, labelOf) {
  const put = (g, mt, x, y, z) => { const o = new THREE.Mesh(g, mt); o.position.set(x, y, z); scene.add(o); return o; };
  put(roundedBox(6, 5.4, 1.2, .12), metal(), 0, 0, 0);
  const windowPlate = box(5, 3.2, .1, mat(0x111216, { emissive: 0x2337d8, emissiveIntensity: 0 }), 0, .55, .56, scene);
  const leds = [0x3bd16f, 0x3bd16f, 0x3bd16f, 0x3bd16f, 0xe5484d].map((c, i) => box(.16, .1, .05, mat(c, { emissive: c, emissiveIntensity: 0 }), 1.9 + i * .22, 2.4, .62, scene));
  box(1.4, .32, .04, mat(0x1d1f25), 2.34, 2.4, .6, scene);
  { // dos : plaque, vis, prises, aération (visibles à l'entrée)
    const back = mat(0x23252b, { metalness: .5, roughness: .55 });
    box(5.2, 4.4, .06, back, 0, 0, -.62, scene);
    [[-2.4, 1.9], [2.4, 1.9], [-2.4, -1.9], [2.4, -1.9]].forEach(([x, y]) => { const s = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .06, 16), mat(0x8c9098, { metalness: .9, roughness: .3 })); s.rotation.x = Math.PI / 2; s.position.set(x, y, -.67); scene.add(s); });
    for (let i = 0; i < 8; i++) box(2.4, .07, .04, mat(0x0b0c0f), -.8, 1.3 - i * .2, -.66, scene);
    [1.7, 2.2].forEach(x => { const j = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .12, 24), mat(0x0b0c0f)); j.rotation.x = Math.PI / 2; j.position.set(x, -1.3, -.68); scene.add(j); });
    box(1.6, .5, .03, mat(0xe9e6dc, { roughness: .6 }), 1.9, 1.5, -.66, scene);
  }
  const keyMeshes = ids.map((id, i) => { // touches + libellés gravés au-dessus
    const x = -2.24 + i * 1.12, k = put(roundedBox(1.04, .62, .5, .05), mat(0xe9e6dc, { roughness: .5 }), x, -1.95, KEY_Z.rest);
    const t = textTex(256, 64, c => { c.fillStyle = "#2b2e36"; c.font = `700 30px ${FONT}`; c.textAlign = "center"; c.fillText(labelOf(id).toUpperCase(), 128, 42); });
    put(new THREE.PlaneGeometry(1, .25), new THREE.MeshBasicMaterial({ map: t, transparent: true }), x, -1.48, .61);
    k.userData = { id, x }; return k; });
  return { windowPlate, leds, keyMeshes };
}
