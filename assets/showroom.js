/* CastelMei 3D table: pair a mat with sleeves, turn the table, draw and play.
   Loaded on demand by site.js. Renders only while something is moving. */
import * as THREE from "./vendor/three.module.min.js";
import { OrbitControls } from "./vendor/OrbitControls.js";

export function create({ canvas, stage, motion, onState }) {
  const lite = motion !== "full", still = motion === "still";
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !lite || devicePixelRatio < 2, alpha: false, powerPreference: lite ? "low-power" : "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, lite ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !lite; renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0a0912);
  scene.fog = new THREE.Fog(0x0a0912, 120, 260);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.5, 600);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = !still; controls.dampingFactor = .08; controls.enablePan = false;
  controls.minDistance = 18; controls.maxDistance = 120; controls.maxPolarAngle = Math.PI * .47;
  controls.rotateSpeed = lite ? .7 : .8; controls.zoomSpeed = .8;

  // lights
  scene.add(new THREE.HemisphereLight(0xcfe6ff, 0x1a1430, .85));
  const key = new THREE.DirectionalLight(0xffffff, 1.7); key.position.set(22, 46, 30); scene.add(key);
  if (!lite) { key.castShadow = true; key.shadow.mapSize.set(1024, 1024); const s = key.shadow.camera; s.left = -42; s.right = 42; s.top = 30; s.bottom = -30; s.near = 10; s.far = 120; key.shadow.bias = -.0008; key.shadow.radius = 4; }
  const rim = new THREE.DirectionalLight(0x7fe3ff, .55); rim.position.set(-30, 18, -30); scene.add(rim);

  // table + contact shadow
  const grad = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const tableTex = grad(512, 512, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2); r.addColorStop(0, "#241d3a"); r.addColorStop(.55, "#120f1e"); r.addColorStop(1, "#0a0912"); g.fillStyle = r; g.fillRect(0, 0, w, h); });
  const table = new THREE.Mesh(new THREE.PlaneGeometry(320, 320), new THREE.MeshStandardMaterial({ map: tableTex, roughness: .95 }));
  table.rotation.x = -Math.PI / 2; table.receiveShadow = !lite; scene.add(table);
  const shTex = grad(256, 256, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w / 2); r.addColorStop(0, "rgba(0,0,0,.65)"); r.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = r; g.fillRect(0, 0, w, h); });
  const contact = new THREE.Mesh(new THREE.PlaneGeometry(84, 56), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false }));
  contact.rotation.x = -Math.PI / 2; contact.position.y = .02; scene.add(contact);

  // mat (60 x 35 cm)
  const MAT_W = 60, MAT_D = 35, MAT_H = .3, TOP = MAT_H + .01;
  const loader = new THREE.TextureLoader();
  const aniso = renderer.capabilities.getMaxAnisotropy();
  const rubber = new THREE.MeshStandardMaterial({ color: 0x0d0c12, roughness: .9 });
  const matTop = new THREE.MeshStandardMaterial({ color: 0x222033, roughness: .85 });
  const mat = new THREE.Mesh(new THREE.BoxGeometry(MAT_W, MAT_H, MAT_D), [rubber, rubber, matTop, rubber, rubber, rubber]);
  mat.position.y = MAT_H / 2; mat.receiveShadow = !lite; scene.add(mat);

  // card zones (Yu-Gi-Oh! field, in cm on the mat)
  const zone = (c, r) => new THREE.Vector3((47 + c * 74 + 31) / 10 - 30, TOP, (31 + r * 100 + 44) / 10 - 17.5);
  const DECK = zone(6, 2), EXTRA = zone(0, 2);
  const MON = [1, 2, 3, 4, 5].map(c => zone(c, 1)), ST = [1, 2, 3, 4, 5].map(c => zone(c, 2));

  // cards: sleeve on top (+y) when face-down, generic front underneath
  const CW = 6.2, CL = 8.96, CT = .045;
  const sleeveMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .38, metalness: .05 });
  const edgeMat = new THREE.MeshStandardMaterial({ color: 0x2b2738, roughness: .5 });
  const frontTex = grad(512, 740, (g, w, h) => {
    const b = g.createLinearGradient(0, 0, w, h); b.addColorStop(0, "#c9b27a"); b.addColorStop(1, "#7a6236"); g.fillStyle = b; g.fillRect(0, 0, w, h);
    g.fillStyle = "#15121f"; g.fillRect(22, 22, w - 44, h - 44);
    g.fillStyle = "#e9e3d0"; g.fillRect(40, 40, w - 80, 58); g.fillStyle = "#15121f"; g.font = "600 34px Georgia,serif"; g.fillText("CastelMei", 58, 82);
    const a = g.createLinearGradient(0, 120, 0, 470); a.addColorStop(0, "#1b1640"); a.addColorStop(1, "#0d1a26"); g.fillStyle = a; g.fillRect(52, 118, w - 104, 360);
    g.strokeStyle = "#e9fbff"; g.lineWidth = 5; g.shadowColor = "#7fe3ff"; g.shadowBlur = 18; g.beginPath(); [[256, 118], [276, 200], [238, 270], [282, 350], [244, 420], [262, 478]].forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.shadowBlur = 0;
    g.fillStyle = "#e9e3d0"; g.fillRect(52, 500, w - 104, 186); g.fillStyle = "#6d6555"; for (let i = 0; i < 6; i++) g.fillRect(70, 524 + i * 26, (i === 5 ? 200 : w - 140), 10);
  });
  frontTex.anisotropy = aniso;
  const frontMat = new THREE.MeshStandardMaterial({ map: frontTex, roughness: .5 });
  const cardGeo = new THREE.BoxGeometry(CW, CT, CL);
  const cardMats = [edgeMat, edgeMat, sleeveMat, frontMat, edgeMat, edgeMat];
  const makeCard = () => { const m = new THREE.Mesh(cardGeo, cardMats); m.castShadow = !lite; m.receiveShadow = false; scene.add(m); return m; };

  const DECK_N = lite ? 36 : 40, EXTRA_N = 15;
  const all = [], deck = [], hand = [], field = [];
  for (let i = 0; i < DECK_N; i++) { const c = makeCard(); c.userData = { where: "deck" }; all.push(c); deck.push(c); }
  for (let i = 0; i < EXTRA_N; i++) { const c = makeCard(); c.position.set(EXTRA.x, TOP + CT / 2 + i * CT, EXTRA.z); c.rotation.set(0, (Math.random() - .5) * .03, 0); c.userData = { where: "extra" }; }
  const stackPos = i => new THREE.Vector3(DECK.x + (Math.random() - .5) * .08, TOP + CT / 2 + i * CT, DECK.z + (Math.random() - .5) * .08);
  deck.forEach((c, i) => { c.position.copy(stackPos(i)); c.rotation.set(0, (Math.random() - .5) * .03, 0); });

  // ---------- render on demand + tweens ----------
  let raf = 0, visible = true; const tweens = new Set();
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function tween(obj, { pos, rot, dur = 520, delay = 0, lift = 0 }) {
    return new Promise(res => {
      if (still) { if (pos) obj.position.copy(pos); if (rot) obj.rotation.set(rot.x, rot.y, rot.z); kick(); return res(); }
      const p0 = obj.position.clone(), r0 = new THREE.Vector3(obj.rotation.x, obj.rotation.y, obj.rotation.z);
      const t = { obj, p0, p1: pos ? pos.clone() : p0, r0, r1: rot ? new THREE.Vector3(rot.x, rot.y, rot.z) : r0, dur, start: performance.now() + delay, lift, res };
      tweens.add(t); kick();
    });
  }
  function step(now) {
    for (const t of tweens) {
      const k = Math.min(1, Math.max(0, (now - t.start) / t.dur)), e = ease(k);
      t.obj.position.lerpVectors(t.p0, t.p1, e); t.obj.position.y += Math.sin(Math.PI * k) * t.lift;
      t.obj.rotation.set(t.r0.x + (t.r1.x - t.r0.x) * e, t.r0.y + (t.r1.y - t.r0.y) * e, t.r0.z + (t.r1.z - t.r0.z) * e);
      if (k >= 1) { tweens.delete(t); t.res(); }
    }
  }
  let camTween = null;
  function frame(now) {
    raf = 0; step(now);
    if (camTween) { const k = Math.min(1, (now - camTween.start) / camTween.dur), e = ease(k); camera.position.lerpVectors(camTween.p0, camTween.p1, e); controls.target.lerpVectors(camTween.t0, camTween.t1, e); if (k >= 1) camTween = null; }
    const moving = controls.update();
    renderer.render(scene, camera);
    if (visible && (tweens.size || camTween || moving)) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }
  controls.addEventListener("change", kick);
  controls.addEventListener("start", () => stage.classList.add("grabbing"));
  controls.addEventListener("end", () => stage.classList.remove("grabbing"));

  // ---------- views ----------
  const VIEWS = {
    player: [new THREE.Vector3(0, 40, 45), new THREE.Vector3(0, 0, 4.5)],
    top: [new THREE.Vector3(0, 72, .01), new THREE.Vector3(0, 0, 2)],
    low: [new THREE.Vector3(40, 12, 38), new THREE.Vector3(4, 1, 2)],
    close: [new THREE.Vector3(DECK.x + 10, 16, DECK.z + 20), new THREE.Vector3(DECK.x - 4, 1, DECK.z - 2)]
  };
  function view(name, instant) {
    const [p, t] = VIEWS[name]; const aspect = stage.clientWidth / Math.max(1, stage.clientHeight);
    const pp = p.clone(); if (name !== "close") { const f = Math.min(1.9, Math.max(1, 1.5 / aspect)); pp.sub(t).multiplyScalar(f).add(t); }
    if (instant || still) { camera.position.copy(pp); controls.target.copy(t); kick(); return; }
    camTween = { p0: camera.position.clone(), p1: pp, t0: controls.target.clone(), t1: t.clone(), start: performance.now(), dur: 900 }; kick();
  }

  // ---------- hand layout (fronts toward the player) ----------
  const FACE_X = -Math.PI + .93;
  function layoutHand(dur = 480) {
    const n = hand.length, spread = Math.min(5.4, 30 / Math.max(n, 1));
    return Promise.all(hand.map((c, i) => {
      const o = i - (n - 1) / 2;
      return tween(c, { pos: new THREE.Vector3(o * spread, 6.5 + i * .02, 21.5 + Math.abs(o) * .25), rot: { x: FACE_X, y: -o * .07, z: 0 }, dur, lift: 0 });
    }));
  }
  const report = () => onState && onState({ deck: deck.length, hand: hand.length, field: field.length });
  let busy = false;
  const lock = async fn => { if (busy) return; busy = true; try { await fn(); } finally { busy = false; report(); } };

  async function drawOne() {
    const c = deck.pop(); if (!c) return false;
    c.userData.where = "hand"; hand.push(c);
    await tween(c, { pos: new THREE.Vector3(DECK.x - 2, TOP + 5, DECK.z + 3), rot: { x: 0, y: 0, z: 0 }, dur: 260, lift: 1 });
    await layoutHand(420); return true;
  }
  const draw = () => lock(async () => { await drawOne(); });
  const draw5 = () => lock(async () => { for (let i = 0; i < 5; i++) if (!(await drawOne())) break; });
  const shuffle = () => lock(async () => {
    if (!deck.length) return;
    for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
    await Promise.all(deck.map((c, i) => tween(c, { pos: new THREE.Vector3(DECK.x + (i % 2 ? 4.2 : -4.2), TOP + CT / 2 + Math.floor(i / 2) * CT * 1.2 + 1, DECK.z), rot: { x: 0, y: (i % 2 ? .25 : -.25), z: 0 }, dur: 300, delay: i * 4 })));
    await Promise.all(deck.map((c, i) => tween(c, { pos: stackPos(i), rot: { x: 0, y: (Math.random() - .5) * .03, z: 0 }, dur: 380, delay: i * 8 })));
  });
  async function playCard(c) {
    const used = new Set(field.map(f => f.userData.slot));
    const slot = [...MON.map((p, i) => ["m" + i, p, true]), ...ST.map((p, i) => ["s" + i, p, false])].find(s => !used.has(s[0]));
    if (!slot) return;
    hand.splice(hand.indexOf(c), 1); field.push(c); c.userData.where = "field"; c.userData.slot = slot[0]; c.userData.up = false;
    const p = slot[1].clone(); p.y = TOP + CT / 2;
    await Promise.all([tween(c, { pos: p, rot: { x: 0, y: slot[2] ? Math.PI / 2 : 0, z: 0 }, dur: 620, lift: 6 }), layoutHand(520)]);
  }
  const flip = c => lock(async () => { c.userData.up = !c.userData.up; const p = c.position.clone(); await tween(c, { pos: p, rot: { x: 0, y: c.rotation.y, z: c.userData.up ? Math.PI : 0 }, dur: 520, lift: 3 }); });
  const reset = () => lock(async () => {
    const back = [...hand, ...field]; hand.length = 0; field.length = 0;
    back.forEach(c => { c.userData.where = "deck"; delete c.userData.slot; deck.push(c); });
    await Promise.all(deck.map((c, i) => tween(c, { pos: stackPos(i), rot: { x: 0, y: (Math.random() - .5) * .03, z: 0 }, dur: 600, delay: i * 6, lift: 3 })));
  });
  const demo = () => lock(async () => {
    if (hand.length + field.length) { busy = false; await reset(); busy = true; }
    for (let i = 0; i < 5; i++) await drawOne();
    for (let i = 0; i < 3 && hand.length; i++) await playCard(hand[i === 0 ? 1 : 0]);
    const f = field[0]; if (f) { f.userData.up = true; await tween(f, { pos: f.position.clone(), rot: { x: 0, y: f.rotation.y, z: Math.PI }, dur: 520, lift: 3 }); }
  });

  // tap a hand card to play it, tap a field card to flip it
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null;
  canvas.addEventListener("pointerdown", e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  canvas.addEventListener("pointerup", e => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8 || performance.now() - down.t > 500) { down = null; return; }
    down = null; const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ndc, camera); const hit = ray.intersectObjects([...hand, ...field, ...(deck.length ? [deck[deck.length - 1]] : [])], false)[0];
    if (!hit) return; const c = hit.object;
    if (c.userData.where === "hand") lock(() => playCard(c));
    else if (c.userData.where === "field") flip(c);
    else if (c.userData.where === "deck") draw();
  });
  canvas.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" || down) return; const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ndc, camera); const hit = ray.intersectObjects([...hand, ...field, ...(deck.length ? [deck[deck.length - 1]] : [])], false)[0];
    canvas.style.cursor = hit ? "pointer" : "";
  });

  // ---------- textures ----------
  function loadTex(url) { return new Promise((res, rej) => loader.load(url, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; res(t); }, undefined, rej)); }
  async function setMat(url) { const t = await loadTex(url); if (matTop.map) matTop.map.dispose(); matTop.map = t; matTop.color.set(0xffffff); matTop.needsUpdate = true; kick(); }
  async function setSleeve(url) { const t = await loadTex(url); if (sleeveMat.map) sleeveMat.map.dispose(); sleeveMat.map = t; sleeveMat.needsUpdate = true; kick(); }

  // ---------- size, visibility ----------
  function resize() { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); kick(); }
  new ResizeObserver(resize).observe(stage);
  if ("IntersectionObserver" in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }).observe(stage);
  resize(); view("player", true); report();

  return { setMat, setSleeve, view, draw, draw5, shuffle, reset, demo, kick };
}
