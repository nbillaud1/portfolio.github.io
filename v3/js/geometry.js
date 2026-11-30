import * as THREE from "three";
// Boîte à bords arrondis (rayon r) : rectangle extrudé avec biseau. Dimensions finales w x h x d, centrée.
export function roundedBox(w, h, d, r = .06) {
  const x = (w - 2 * r) / 2, y = (h - 2 * r) / 2, s = new THREE.Shape();
  s.moveTo(-x, -y); s.lineTo(x, -y); s.lineTo(x, y); s.lineTo(-x, y); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(d - 2 * r, .001), bevelEnabled: true, bevelSize: r, bevelThickness: r, bevelSegments: 3, curveSegments: 4 });
  g.center(); return g;
}
