import * as THREE from "three";
// Scène, lumières, caméra, boucle unique. renderer vaut null si WebGL manque (main.js affiche alors le repli).
export const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const isMobile = () => innerWidth < 768;
export const TAN = Math.tan(THREE.MathUtils.degToRad(35 / 2));
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
scene.background = new THREE.Color(0x0e0f12);
export let renderer = null;
try { renderer = new THREE.WebGLRenderer({ antialias: true }); } catch (e) { renderer = null; }

export const lights = {
  hemi: new THREE.HemisphereLight(0xdfe3ff, 0x101015, 0.6), key: new THREE.DirectionalLight(0xffffff, 1.1),
  rim: new THREE.DirectionalLight(0x2337d8, 0.9), glow: new THREE.PointLight(0x6f86ff, 0, 9)
};
lights.key.position.set(4, 6, 8); lights.rim.position.set(-6, 2, -5); lights.glow.position.set(0, .6, 2.2);
scene.add(...Object.values(lights));

const frames = [], afters = [], resizers = [];
export const onFrame = (fn, afterRender = false) => (afterRender ? afters : frames).push(fn);
export const onResize = fn => resizers.push(fn);

export function start() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  document.body.prepend(renderer.domElement);
  { // environnement synthétique pour que le métal reflète quelque chose
    const env = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer);
    env.add(new THREE.Mesh(new THREE.BoxGeometry(30, 30, 30), new THREE.MeshBasicMaterial({ color: 0x2a2d36, side: THREE.BackSide })));
    [[0, 12, 4, 14, 1, 6], [-12, 2, 6, 1, 8, 8], [12, 0, -6, 1, 6, 10]].forEach(([x, y, z, w, h, d]) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: 0xffffff })); m.position.set(x, y, z); env.add(m); });
    scene.environment = pm.fromScene(env, 0.04).texture;
  }
  let lastW = 0, lastH = 0;
  const resize = () => {
    const cv = renderer.domElement, w = cv.clientWidth || innerWidth, h = cv.clientHeight || innerHeight; lastW = w; lastH = h;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); resizers.forEach(f => f());
  };
  addEventListener("resize", resize); new ResizeObserver(resize).observe(renderer.domElement); resize();
  let last = performance.now();
  renderer.setAnimationLoop(() => {
    const now = performance.now(), dt = Math.min((now - last) / 1000, .1), t = now / 1000, cv = renderer.domElement; last = now;
    if (cv.clientWidth !== lastW || cv.clientHeight !== lastH) resize(); // filet : taille réelle du canvas
    frames.forEach(f => f(dt, t));
    renderer.render(scene, camera);
    afters.forEach(f => f(dt, t)); // après render : panneau et boutons suivent la caméra de cette image
  });
}
