/* CastelMei design studio: your picture as a mat and sleeves in 3D, posed from several angles.
   Loaded on demand by site.js. Renders only while something moves. */
import * as THREE from "./vendor/three.module.min.js";
import { OrbitControls } from "./vendor/OrbitControls.js";

export const POSES = {
  hero:   { label: "Hero angle",    cam: [30, 28, 38],  tgt: [0, 0, 1],    deck: true },
  top:    { label: "Top down",      cam: [0, 66, .01],  tgt: [0, 0, 0],    deck: false },
  low:    { label: "Low angle",     cam: [44, 6.5, 24], tgt: [2, 1, 0],    deck: true },
  close:  { label: "Close-up",      cam: [-12, 13, 15], tgt: [-6, 0, -2],  deck: false },
  fan:    { label: "Hand fan",      cam: [0, 13, 31],   tgt: [0, 7.5, 6],  fan: true },
  deck:   { label: "Deck stack",    cam: [34, 12, 31],  tgt: [24.6, 1.6, 12.3], deck: true },
  single: { label: "Single sleeve", cam: [5, 9, 18],    tgt: [0, 6.2, 4],  single: true }
};

export function create({ canvas, stage, motion }) {
  const lite = motion !== "full", still = motion === "still";
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: lite ? "low-power" : "high-performance" });
  const DPR = Math.min(devicePixelRatio || 1, lite ? 1.5 : 2);
  renderer.setPixelRatio(DPR);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !lite; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const aniso = renderer.capabilities.getMaxAnisotropy();

  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0a0912); scene.fog = new THREE.Fog(0x0a0912, 110, 240);
  const camera = new THREE.PerspectiveCamera(36, 1, .5, 600);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = !still; controls.dampingFactor = .08; controls.enablePan = false;
  controls.minDistance = 8; controls.maxDistance = 110; controls.maxPolarAngle = Math.PI * .49;

  scene.add(new THREE.HemisphereLight(0xcfe6ff, 0x1a1430, .9));
  const key = new THREE.DirectionalLight(0xffffff, 1.7); key.position.set(22, 46, 30); scene.add(key);
  if (!lite) { key.castShadow = true; key.shadow.mapSize.set(1024, 1024); const s = key.shadow.camera; s.left = -42; s.right = 42; s.top = 32; s.bottom = -32; s.near = 10; s.far = 120; key.shadow.bias = -.0008; key.shadow.radius = 4; }
  const rim = new THREE.DirectionalLight(0x7fe3ff, .55); rim.position.set(-30, 18, -30); scene.add(rim);

  const grad = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const tableTex = grad(512, 512, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2); r.addColorStop(0, "#241d3a"); r.addColorStop(.55, "#120f1e"); r.addColorStop(1, "#0a0912"); g.fillStyle = r; g.fillRect(0, 0, w, h); });
  const table = new THREE.Mesh(new THREE.PlaneGeometry(320, 320), new THREE.MeshStandardMaterial({ map: tableTex, roughness: .95 }));
  table.rotation.x = -Math.PI / 2; table.receiveShadow = !lite; scene.add(table);
  const shTex = grad(256, 256, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w / 2); r.addColorStop(0, "rgba(0,0,0,.65)"); r.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = r; g.fillRect(0, 0, w, h); });
  const contact = new THREE.Mesh(new THREE.PlaneGeometry(84, 56), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false }));
  contact.rotation.x = -Math.PI / 2; contact.position.y = .02; scene.add(contact);

  // mat 60 x 35 cm
  const MAT_H = .3, TOP = MAT_H + .01;
  const rubber = new THREE.MeshStandardMaterial({ color: 0x0d0c12, roughness: .9 });
  const matTop = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .85 });
  const mat = new THREE.Mesh(new THREE.BoxGeometry(60, MAT_H, 35), [rubber, rubber, matTop, rubber, rubber, rubber]);
  mat.position.y = MAT_H / 2; mat.receiveShadow = !lite; scene.add(mat);

  // cards: sleeve art on +y (the back), generic front on -y
  const CW = 6.2, CL = 8.96, CT = .045;
  const sleeveMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .36, metalness: .05 });
  const edgeMat = new THREE.MeshStandardMaterial({ color: 0x2b2738, roughness: .5 });
  const frontMat = new THREE.MeshStandardMaterial({ color: 0x1b1828, roughness: .6 });
  const geo = new THREE.BoxGeometry(CW, CT, CL), mats = [edgeMat, edgeMat, sleeveMat, frontMat, edgeMat, edgeMat];
  const card = () => { const m = new THREE.Mesh(geo, mats); m.castShadow = !lite; return m; };

  const DECK = new THREE.Vector3((47 + 6 * 74 + 31) / 10 - 30, TOP, (31 + 2 * 100 + 44) / 10 - 17.5);
  const deck = new THREE.Group(); scene.add(deck);
  for (let i = 0; i < (lite ? 26 : 34); i++) { const c = card(); c.position.set((Math.random() - .5) * .06, CT / 2 + i * CT, (Math.random() - .5) * .06); c.rotation.y = (Math.random() - .5) * .025; deck.add(c); }
  deck.position.copy(DECK);

  // hand fan: cards stand with their sleeve backs toward the viewer
  const fan = new THREE.Group(); fan.position.set(0, .4, 7); fan.rotation.x = -.32; scene.add(fan);
  [-2, -1, 0, 1, 2].forEach((o, i) => {
    const pivot = new THREE.Group(); pivot.rotation.z = -o * .2; pivot.position.z = i * .06;
    const c = card(); c.rotation.x = Math.PI / 2; c.position.y = CL / 2 + 1.6; pivot.add(c); fan.add(pivot);
  });
  const single = new THREE.Group(); single.position.set(0, .4, 4); single.rotation.set(-.3, .35, 0); scene.add(single);
  { const c = card(); c.rotation.x = Math.PI / 2; c.position.y = CL / 2 + .05; single.add(c); }

  // ---------- textures from the editor canvases ----------
  const texs = {};
  function setTexture(slot, src) {
    let t = texs[slot];
    if (!t) { t = texs[slot] = new THREE.CanvasTexture(src); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; (slot === "mat" ? matTop : sleeveMat).map = t; (slot === "mat" ? matTop : sleeveMat).needsUpdate = true; }
    else { t.image = src; t.needsUpdate = true; }
    kick();
  }

  // ---------- poses ----------
  let current = "hero";
  function arrange(name) {
    const p = POSES[name] || POSES.hero;
    deck.visible = !!p.deck || name === "hero"; fan.visible = !!p.fan; single.visible = !!p.single;
  }
  function framing(name, aspect) {
    const p = POSES[name], cam = new THREE.Vector3(...p.cam), tgt = new THREE.Vector3(...p.tgt);
    const f = Math.min(1.9, Math.max(1, 1.45 / aspect)); cam.sub(tgt).multiplyScalar(f).add(tgt); return [cam, tgt];
  }
  let camTween = null, raf = 0, visible = true;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function setPose(name, instant) {
    current = name; arrange(name);
    const [cam, tgt] = framing(name, stage.clientWidth / Math.max(1, stage.clientHeight));
    if (instant || still) { camera.position.copy(cam); controls.target.copy(tgt); kick(); return; }
    camTween = { p0: camera.position.clone(), p1: cam, t0: controls.target.clone(), t1: tgt, start: performance.now(), dur: 850 }; kick();
  }
  function frame(now) {
    raf = 0;
    if (camTween) { const k = Math.min(1, (now - camTween.start) / camTween.dur), e = ease(k); camera.position.lerpVectors(camTween.p0, camTween.p1, e); controls.target.lerpVectors(camTween.t0, camTween.t1, e); if (k >= 1) camTween = null; }
    const moving = controls.update(); renderer.render(scene, camera);
    if (visible && (camTween || moving)) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }
  controls.addEventListener("change", kick);

  // ---------- render several poses for the saved image ----------
  function renderPoses(names, w, h) {
    const keep = { pos: camera.position.clone(), tgt: controls.target.clone(), aspect: camera.aspect };
    const out = [];
    renderer.setPixelRatio(1); renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    for (const n of names) {
      arrange(n); const [cam, tgt] = framing(n, w / h); camera.position.copy(cam); camera.lookAt(tgt);
      renderer.render(scene, camera);
      const c = document.createElement("canvas"); c.width = w; c.height = h; c.getContext("2d").drawImage(renderer.domElement, 0, 0, w, h); out.push(c);
    }
    renderer.setPixelRatio(DPR); arrange(current); camera.position.copy(keep.pos); controls.target.copy(keep.tgt); camera.lookAt(keep.tgt); resize();
    return out;
  }

  function resize() { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); kick(); }
  new ResizeObserver(resize).observe(stage);
  if ("IntersectionObserver" in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }).observe(stage);
  resize(); setPose("hero", true);
  return { setTexture, setPose, renderPoses, kick };
}
