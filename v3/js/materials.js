import * as THREE from "three";
export const FONT = "'Bricolage Grotesque Variable', sans-serif";
export const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, metalness: .2, roughness: .6, ...o });
export const box = (w, h, d, m, x = 0, y = 0, z = 0, parent) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); parent.add(b); return b; };
export function textTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function brushedTexture() { // alu brossé : traits horizontaux aléatoires
  const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d");
  g.fillStyle = "#b9bcc2"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? "255,255,255" : "60,64,72"},${Math.random() * .1})`; g.fillRect(0, Math.random() * 256, 40 + Math.random() * 216, 1); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
export const metal = () => mat(0xffffff, { map: brushedTexture(), metalness: .85, roughness: .38 });
