/* CastelMei site. All content comes from data/catalog.json, edited through /admin. */
(() => {
"use strict";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const motion = () => root.dataset.motion;            // full | lite | still
const mouse = () => root.dataset.input === "mouse";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
const FB = "https://www.facebook.com/PixelateOfficial", MSG = "https://m.me/PixelateOfficial", MAIL = "castelmei@gmail.com";
const chatUrl = () => DATA.settings.messenger || DATA.settings.facebook || MSG;
let DATA = { settings: { policies: {} }, designs: [], pricing: [], pricingNotes: [], timeframes: null };
const pol = k => (DATA.settings.policies || {})[k] || { downpayment: "35%", revisions: "2", quoteReply: "1 to 2 days", affiliate: "25%" }[k];
const isMat = d => /mat/i.test(d.format || "Playmat");

/* ---------------- toast, clipboard, ordering ---------------- */
let toastT;
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 3800); }
function copy(text) {
  const fallback = () => { try { const a = document.createElement("textarea"); a.value = text; a.setAttribute("readonly", ""); a.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(a); a.select(); const ok = document.execCommand("copy"); a.remove(); return ok; } catch (e) { return false; } };
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(() => true, fallback);
  return Promise.resolve(fallback());
}
function orderMessage(el) {
  const k = el.dataset.msg, name = el.dataset.name, price = el.dataset.price;
  if (k === "studio") return "Hi CastelMei! I made a design preview on your site and I'd like a quote.\n\nProduct (mat / sleeves):\nQuantity:\nShip to (city, country):\n\n(I'll attach my preview image here.)";
  if (k === "combo") return `Hi CastelMei! I'd like this set:\n\nMat: ${el.dataset.mat || "-"}\nSleeves: ${el.dataset.sleeve || "-"}\nQuantity:\nShip to (city, country):`;
  if (k === "quote") return "Hi CastelMei! I'd like a custom order.\n\nProduct (mat / half mat / 2-player mat / sleeves):\nMy idea or artwork:\nQuantity:\nShip to (city, country):";
  if (k === "design" && name) return `Hi CastelMei! I'd like to order the "${name}" design.\n\nProduct (mat / half mat / 2-player mat / sleeves):\nQuantity:\nShip to (city, country):`;
  if (name) return `Hi CastelMei! I'd like to order:\n\n${name}${price ? " (" + price + ")" : ""}\nDesign (gallery name or my own idea):\nQuantity: 1\nShip to (city, country):`;
  return "Hi CastelMei! I'd like to create an order.\n\nMy design idea:\nProduct:\nShip to (city, country):";
}
document.addEventListener("click", e => {
  const a = e.target.closest("[data-order]"); if (!a) return;
  a.href = chatUrl();
  copy(orderMessage(a)).then(ok => toast(ok ? "Message copied. Paste it in the chat to start your order." : "Opening our chat."));
});

/* ---------------- data ---------------- */
async function load() {
  try {
    const r = await fetch("data/catalog.json?v=" + Date.now(), { cache: "no-store" });
    if (!r.ok) throw new Error(r.status);
    DATA = Object.assign(DATA, await r.json());
  } catch (e) {
    $("#gallery").innerHTML = `<p class="empty">Designs couldn't load. Refresh the page, or see them on <a class="text-link" href="${FB}" target="_blank" rel="noopener">our Facebook page</a>.</p>`;
  }
  DATA.settings = DATA.settings || {}; DATA.settings.policies = DATA.settings.policies || {};
  DATA.designs = (DATA.designs || []).filter(d => !d.hidden && d.image);
  DATA.pricing = (DATA.pricing || []).filter(p => !p.hidden && (p.options || []).length);
  applySettings(); Rift.setSlides(DATA.designs.filter(d => d.featured).length >= 3 ? DATA.designs.filter(d => d.featured) : DATA.designs); Carousel.init(); Gallery.init(); Showroom.init(); Studio.init(); Partners.init(); Prices.init(); Times.init(); How.init();
}
function applySettings() {
  const s = DATA.settings;
  $$("[data-p]").forEach(el => el.textContent = pol(el.dataset.p));
  if (s.announcement) { const a = $("#announce"); a.textContent = s.announcement; a.hidden = false; }
  if (s.deviantart) $("#daLink2").href = s.deviantart;
  if (s.partner) $("#partnerLink").href = $("#partnerLink2").href = s.partner;
  if (s.facebook) $("#fbLink").href = s.facebook;
  const mail = s.email || MAIL; $$("a.mail").forEach(a => { a.href = "mailto:" + mail; if (/@/.test(a.textContent)) a.textContent = a.textContent.replace(/[\w.+-]+@[\w.-]+/, mail); });
}


/* =========================================================
   RIFT — the crack in the void with designs living beyond it.
   Opens once (clip-path transition), breathes (CSS scaleX), and
   widens as you scroll using compositor transforms only:
   the crack layer scales out while the art inside is counter-scaled,
   then the full art fades in and you "pass through".
   ========================================================= */
const Rift = (() => {
  const hero = $(".hero"), pin = $(".hero-pin"), art = $("#riftArt"), inner = $("#riftIn"), full = $("#beyondFull"), rift = $("#rift"), svg = $("#riftEdge"), copyEl = $("#heroCopy");
  let W = 0, H = 0, cx = 0, wOpen = 56, slides = [], si = -1, timer = 0, raf = 0, inView = true, opened = false;
  function rng(seed) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function geometry() {
    W = pin.clientWidth; H = pin.clientHeight; const mobile = W < 820;
    cx = W * (mobile ? .5 : .68); wOpen = mobile ? 46 : 58;
    pin.style.setProperty("--cx", (cx / W * 100).toFixed(2) + "%");
    const R = rng(20211), n = mobile ? 14 : 18, amp = W * (mobile ? .07 : .045), pts = [];
    for (let i = 0; i <= n; i++) pts.push({ x: cx + (R() - .5) * 2 * amp + Math.sin(i * .9) * W * .008, y: -30 + (H + 60) * i / n, k: .4 + .6 * R() });
    const L = pts.map(p => [p.x - wOpen * p.k, p.y]), Rr = pts.map(p => [p.x + wOpen * p.k, p.y]).reverse();
    const poly = a => "polygon(" + a.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(",") + ")";
    art.style.setProperty("--clip-open", poly([...L, ...Rr]));
    art.style.setProperty("--clip-closed", poly([...pts.map(p => [p.x, p.y]), ...pts.map(p => [p.x, p.y]).reverse()]));
    const pd = a => "M" + a.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");
    const d = pd(L) + pd(Rr); $("#edgeGlow").setAttribute("d", d); $("#edgeCore").setAttribute("d", d);
    let b = ""; [3, 6, 10, 13].forEach((i, j) => { const p = pts[Math.min(i, n)], dir = j % 2 ? 1 : -1; let x = p.x + dir * wOpen * p.k, y = p.y; b += `M${x.toFixed(1)} ${y.toFixed(1)}`; for (let k = 0; k < 3; k++) { x += dir * (14 + R() * 30); y += (R() - .4) * 26; b += `L${x.toFixed(1)} ${y.toFixed(1)}`; } });
    $("#edgeBranch").setAttribute("d", b);
    try { svg.style.setProperty("--len", Math.ceil($("#edgeCore").getTotalLength() + 10)); } catch (e) {}
  }
  function open() {
    if (motion() === "still") { art.style.transition = "none"; svg.classList.add("drawn"); art.classList.add("open"); opened = true; return; }
    requestAnimationFrame(() => { svg.classList.add("drawn"); setTimeout(() => { art.classList.add("open"); opened = true; }, 650); });
  }
  function setSlides(list) {
    slides = list.filter(d => d.image && /mat/i.test(d.format || "Playmat")); if (!slides.length) slides = list.filter(d => d.image);
    const imgs = slides.map((d, i) => `<img src="${esc(d.image)}" alt="" decoding="async" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>`).join("");
    inner.innerHTML = imgs; full.innerHTML = imgs; si = -1; show(0);
  }
  function show(i) {
    if (!slides.length) return; const a = inner.children, b = full.children;
    if (si >= 0) { a[si].classList.remove("on"); b[si].classList.remove("on"); }
    si = (i + slides.length) % slides.length; a[si].classList.add("on"); b[si].classList.add("on");
    $("#nowName").textContent = "Now showing: " + slides[si].title;
    clearTimeout(timer); if (motion() !== "still") timer = setTimeout(() => inView && !document.hidden ? show(si + 1) : (timer = setTimeout(() => show(si), 1500)), 6500);
  }
  function scrolled() {
    raf = 0; if (motion() === "still" || !inView) return;
    const range = hero.offsetHeight - pin.offsetHeight; const p = range > 0 ? clamp(scrollY / range, 0, 1) : 0;
    const sc = 1 + Math.pow(p, 1.6) * 5;
    rift.style.transform = p ? `scaleX(${sc.toFixed(3)})` : ""; inner.style.transform = p ? `scaleX(${(1 / sc).toFixed(4)})` : "";
    svg.style.opacity = (1 - p * 1.6).toFixed(3);
    full.style.opacity = clamp((p - .3) / .5, 0, 1).toFixed(3);
    copyEl.style.opacity = (1 - p * 1.8).toFixed(3); copyEl.style.transform = p ? `translateY(${(-p * 40).toFixed(1)}px)` : "";
  }
  function init() {
    geometry(); open();
    addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(scrolled); }, { passive: true });
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { art.style.transition = "none"; geometry(); requestAnimationFrame(() => art.style.transition = ""); scrolled(); }, 150); });
    if ("IntersectionObserver" in window) new IntersectionObserver(es => { inView = es[0].isIntersecting; }).observe(pin);
    $("#nowBtn").onclick = () => slides.length && Viewer.open(slides, si);
  }
  return { init, setSlides };
})();

/* =========================================================
   CAROUSEL — 3D swipeable mat stage (mouse, touch, keys, wheel)
   ========================================================= */
const Carousel = (() => {
  const stage = $("#stage"), track = $("#track"), prog = $("#stProgress");
  let items = [], els = [], n = 0, pos = 0, target = 0, raf = 0, last = 0, spacing = 400, cw = 640;
  let drag = null, autoT = 0, resumeT = 0, inView = true, hovering = false;
  const AUTO = 5500;
  const wrap = d => n < 3 ? d : ((d % n) + n * 1.5) % n - n / 2;
  const idx = () => ((Math.round(pos) % n) + n) % n;

  function size() {
    const vw = stage.clientWidth || innerWidth;
    cw = vw < 700 ? Math.round(vw * .8) : Math.round(Math.min(vw * .56, 680));
    spacing = vw < 700 ? cw * .74 : cw * .64;
    stage.style.setProperty("--cw", cw + "px"); $$("img", track).forEach(im => im.sizes = cw + "px");
  }
  function render() {
    const a = idx();
    els.forEach((el, i) => {
      const d = wrap(i - pos), ad = Math.abs(d);
      if (ad > 3.2) { el.style.visibility = "hidden"; return; }
      el.style.visibility = "";
      const rot = -Math.sign(d) * Math.min(ad, 1) * 38;
      el.style.transform = `translate3d(${(d * spacing).toFixed(1)}px,0,${(-ad * 220).toFixed(1)}px) rotateY(${rot.toFixed(2)}deg) scale(${(1 - Math.min(ad, 2) * .06).toFixed(3)})`;
      el.style.opacity = (ad < 2.6 ? 1 - Math.max(0, ad - 1) * .55 : 0).toFixed(3);
      el.style.zIndex = 100 - Math.round(ad * 10);
      el.classList.toggle("active", i === a && ad < .5);
    });
  }
  function caption() {
    if (!n) return; const d = items[idx()], c = $(".caption");
    if (c.dataset.k === String(idx())) return; c.dataset.k = idx();
    $("#capTitle").textContent = d.title; $("#capGame").textContent = d.game || ""; $("#capFormat").textContent = d.format || "";
    $("#capIdx").textContent = idx() + 1; $("#capTotal").textContent = n;
    c.classList.remove("swap"); void c.offsetWidth; c.classList.add("swap");
    $$("button", prog).forEach((b, i) => { b.classList.toggle("on", i === idx()); b.setAttribute("aria-selected", i === idx()); });
  }
  function tick(now) {
    raf = 0; const dt = Math.min(64, now - (last || now)); last = now;
    if (!drag) { const k = motion() === "still" ? 1 : 1 - Math.pow(1 - .14, Math.max(dt, 1) / 16.7); pos += (target - pos) * k; if (Math.abs(target - pos) < .0008) pos = target; }
    render(); caption();
    if (drag || pos !== target) raf = requestAnimationFrame(tick); else last = 0;
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  function go(t, user = true) { target = n < 3 ? clamp(t, 0, n - 1) : t; kick(); if (user) pauseAuto(); else scheduleAuto(); }
  const next = () => go(Math.round(target) + 1), prev = () => go(Math.round(target) - 1);

  /* autoplay with progress bar */
  function scheduleAuto() {
    clearTimeout(autoT);
    const ok = motion() !== "still" && inView && !hovering && !drag && !document.hidden && !$("#viewer").open && n > 1;
    prog.classList.toggle("paused", !ok);
    if (ok) { $$("button.on", prog).forEach(b => { b.classList.remove("on"); void b.offsetWidth; b.classList.add("on"); }); autoT = setTimeout(() => go(Math.round(target) + 1, false), AUTO); }
  }
  function pauseAuto() { clearTimeout(autoT); clearTimeout(resumeT); prog.classList.add("paused"); resumeT = setTimeout(scheduleAuto, 7000); }

  /* pointer drag / swipe */
  stage.addEventListener("pointerdown", e => {
    if (e.button > 0 || e.target.closest(".stage-arrow")) return;
    drag = { x: e.clientX, y: e.clientY, p: pos, t: performance.now(), v: 0, lx: e.clientX, id: e.pointerId, slide: e.target.closest(".slide") };
    clearTimeout(autoT);
  });
  stage.addEventListener("pointermove", e => {
    if (drag && e.pointerId === drag.id) {
      const dx = e.clientX - drag.x;
      if (!drag.cap && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(e.clientY - drag.y)) { drag.cap = true; try { stage.setPointerCapture(e.pointerId); } catch (x) {} stage.classList.add("dragging"); resetTilt(); }
      if (drag.cap) {
        const now = performance.now(), ddx = e.clientX - drag.lx; drag.v = ddx / Math.max(1, now - drag.t); drag.t = now; drag.lx = e.clientX;
        let p = drag.p - dx / spacing; if (n < 3) p = clamp(p, -.3, n - .7); pos = p; kick();
      }
    } else if (e.pointerType === "mouse") tilt(e);
  });
  function end(e) {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    const d = drag; drag = null; stage.classList.remove("dragging");
    if (d.cap) { const fling = clamp(-d.v * 4.5, -2.5, 2.5); go(Math.round(pos + fling)); }
    else if (e && e.type === "pointerup" && d.slide) {
      const i = els.indexOf(d.slide);
      if (i === idx()) Viewer.open(items, i); else go(Math.round(pos) + wrap(i - pos));
    } else pauseAuto();
    kick();
  }
  stage.addEventListener("pointerup", end); stage.addEventListener("pointercancel", end);
  stage.addEventListener("wheel", e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 12) { e.preventDefault(); if (!stage._wl) { e.deltaX > 0 ? next() : prev(); stage._wl = setTimeout(() => stage._wl = 0, 420); } } }, { passive: false });
  stage.addEventListener("keydown", e => { if (e.key === "ArrowRight") { e.preventDefault(); next(); } else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); } else if (e.key === "Enter") Viewer.open(items, idx()); });
  stage.addEventListener("mouseenter", () => { hovering = true; scheduleAuto(); });
  stage.addEventListener("mouseleave", () => { hovering = false; resetTilt(); scheduleAuto(); });
  $("#stNext").onclick = next; $("#stPrev").onclick = prev;
  $("#capView").onclick = () => n && Viewer.open(items, idx());
  prog.addEventListener("click", e => { const b = e.target.closest("button"); if (b) go(Math.round(target) + wrap(+b.dataset.i - Math.round(target))); });

  /* tilt + holo sheen on the active mat (mouse; gyroscope where it's available without a prompt) */
  function setTilt(rx, ry) { const el = els[idx()]; if (!el) return; const f = el.querySelector(".face"); f.style.setProperty("--rx", rx.toFixed(2) + "deg"); f.style.setProperty("--ry", ry.toFixed(2) + "deg"); el.querySelector(".sheen").style.setProperty("--sx", (50 + ry * 6) + "%"); }
  function tilt(e) { if (motion() === "still" || drag) return; const el = els[idx()]; if (!el) return; const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; setTilt(clamp(-y * 14, -10, 10), clamp(x * 18, -12, 12)); }
  function resetTilt() { els.forEach(el => { const f = el.querySelector(".face"); f.style.removeProperty("--rx"); f.style.removeProperty("--ry"); }); }
  if (!mouse() && "DeviceOrientationEvent" in window && typeof DeviceOrientationEvent.requestPermission !== "function") {
    let base = null, lastG = 0;
    addEventListener("deviceorientation", e => {
      if (motion() !== "full" || e.beta == null || !inView || drag) return; const now = performance.now(); if (now - lastG < 40) return; lastG = now;
      if (!base) base = { b: e.beta, g: e.gamma };
      setTilt(clamp((e.beta - base.b) * -.4, -8, 8), clamp((e.gamma - base.g) * .5, -10, 10));
    });
  }

  function init() {
    const feat = DATA.designs.filter(d => d.featured);
    items = feat.length >= 3 ? feat : DATA.designs.slice(0, 10); n = items.length;
    if (!n) { $("#capTitle").textContent = "New designs coming soon"; return; }
    track.innerHTML = items.map((d, i) => `<div class="slide ${isMat(d) ? "" : "sleeve"}" role="group" aria-roledescription="slide" aria-label="${esc(d.title)}, ${i + 1} of ${n}"><div class="face"><img src="${esc(d.thumb || d.image)}" srcset="${d.thumb && d.thumb !== d.image ? esc(d.thumb) + " 640w, " : ""}${esc(d.image)} 1600w" sizes="${cw}px" alt="${esc(d.title)}" loading="lazy" decoding="async" draggable="false"><span class="sheen"></span></div></div>`).join("");
    els = $$(".slide", track);
    prog.innerHTML = items.map((d, i) => `<button role="tab" data-i="${i}" aria-label="Show ${esc(d.title)}"></button>`).join("");
    prog.style.setProperty("--dur", AUTO + "ms");
    size(); render(); caption(); scheduleAuto();
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { size(); render(); }, 120); });
    if ("IntersectionObserver" in window) new IntersectionObserver(es => { inView = es[0].isIntersecting; scheduleAuto(); }).observe(stage);
    document.addEventListener("visibilitychange", scheduleAuto);
  }
  return { init, resume: scheduleAuto, pause: () => { clearTimeout(autoT); prog.classList.add("paused"); } };
})();

/* =========================================================
   VIEWER — full screen, pinch/scroll zoom, pan, swipe,
   card-zone overlay, stitched edge, on-the-table view
   ========================================================= */
const Viewer = (() => {
  const dlg = $("#viewer"), stageEl = $("#vStage"), table = $("#vTable"), mat = $("#vMat"), img = $("#vImg");
  let list = [], i = 0, s = 1, tx = 0, ty = 0, ptrs = new Map(), gesture = null, lastTap = 0;
  const opts = { zones: false, stitch: false, table: false };

  // Yu-Gi-Oh! OCG field layout on a 600 x 350 mm mat (one player)
  (function zones() {
    const w = 62, h = 88, gx = 12, gy = 12, x0 = (600 - (7 * w + 6 * gx)) / 2, y0 = (350 - (3 * h + 2 * gy)) / 2;
    const cell = (c, r, label) => { const x = x0 + c * (w + gx), y = y0 + r * (h + gy); return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><text x="${x + w / 2}" y="${y + h / 2 + 3}">${label}</text>`; };
    let svg = cell(2, 0, "EMZ") + cell(4, 0, "EMZ") + cell(6, 0, "Banish") + cell(0, 1, "Field") + cell(6, 1, "GY") + cell(0, 2, "Extra") + cell(6, 2, "Deck");
    for (let c = 1; c <= 5; c++) svg += cell(c, 1, "Monster") + cell(c, 2, c === 1 || c === 5 ? "P / S/T" : "S/T");
    $("#vZones").innerHTML = svg;
  })();

  function apply(anim) { mat.classList.toggle("anim", !!anim); mat.style.transform = s === 1 && !tx && !ty ? "" : `translate(${tx}px,${ty}px) scale(${s})`; stageEl.classList.toggle("zoomed", s > 1.01); $("#vZoomReset").hidden = s <= 1.01; }
  function bound() { const w = mat.offsetWidth, h = mat.offsetHeight; tx = clamp(tx, w - w * s, 0); ty = clamp(ty, h - h * s, 0); }
  function zoomAt(ns, cx, cy, anim) {   // cx, cy in the mat's untransformed box
    ns = clamp(ns, 1, 5); const k = ns / s; tx = cx - (cx - tx) * k; ty = cy - (cy - ty) * k; s = ns; if (s === 1) tx = ty = 0; bound(); apply(anim);
  }
  const reset = anim => { s = 1; tx = ty = 0; apply(anim); };
  function toBox(e) { const r = mat.getBoundingClientRect(); return { x: e.clientX - (r.left - tx), y: e.clientY - (r.top - ty) }; }

  function show(k, dir) {
    i = (k + list.length) % list.length; const d = list[i];
    const swap = () => {
      reset(false); img.src = d.image; img.alt = d.title;
      $("#vTitle").textContent = d.title; $("#vMeta").textContent = [d.game, d.format].filter(Boolean).join(", ");
      const m = isMat(d), playmat = (d.format || "Playmat") === "Playmat";
      mat.classList.toggle("sleeve", !m);
      $('#vToggles [data-tgl=zones]').disabled = !playmat; $('#vToggles [data-tgl=stitch]').disabled = !m;
      mat.classList.toggle("zones", playmat && opts.zones); mat.classList.toggle("stitch", m && opts.stitch);
      const o = $("#vOrder"); o.dataset.name = d.title; o.dataset.msg = "design";
      $("#vPrev").hidden = $("#vNext").hidden = list.length < 2;
    };
    if (dir && motion() === "full" && table.animate) {
      table.animate([{ transform: "translateX(0)", opacity: 1 }, { transform: `translateX(${-dir * 18}%)`, opacity: 0 }], { duration: 160, easing: "ease-in" }).onfinish = () => {
        swap(); table.animate([{ transform: `translateX(${dir * 18}%)`, opacity: 0 }, { transform: "translateX(0)", opacity: 1 }], { duration: 260, easing: "cubic-bezier(.2,.7,.2,1)" });
      };
    } else swap();
  }
  function open(l, k) {
    list = l; if (!list.length) return; show(k);
    if (!dlg.open) dlg.showModal(); Carousel.pause();
    const h = $("#vHint"); h.classList.remove("gone"); clearTimeout(h._t); h._t = setTimeout(() => h.classList.add("gone"), 3200);
    h.textContent = mouse() ? "Scroll to zoom, drag to move, double-click to zoom in." : "Pinch to zoom, swipe for the next design, double-tap to zoom in.";
  }
  dlg.addEventListener("close", () => { reset(false); Carousel.resume(); });
  dlg.addEventListener("click", e => { if (e.target.closest("[data-close]")) dlg.close(); });
  $("#vNext").onclick = () => show(i + 1, 1); $("#vPrev").onclick = () => show(i - 1, -1);
  $("#vZoomReset").onclick = () => reset(true);
  $("#vTry").onclick = () => { const d = list[i]; dlg.close(); Showroom.use(d); document.getElementById("showroom").scrollIntoView({ behavior: motion() === "still" ? "auto" : "smooth" }); };
  dlg.addEventListener("keydown", e => { if (e.key === "ArrowRight") show(i + 1, 1); else if (e.key === "ArrowLeft") show(i - 1, -1); else if (e.key === "+" || e.key === "=") zoomAt(s * 1.4, mat.offsetWidth / 2, mat.offsetHeight / 2, true); else if (e.key === "-") zoomAt(s / 1.4, mat.offsetWidth / 2, mat.offsetHeight / 2, true); else if (e.key === "0") reset(true); });

  $("#vToggles").addEventListener("click", e => {
    const b = e.target.closest("[data-tgl]"); if (!b) return; const k = b.dataset.tgl; opts[k] = !opts[k]; b.setAttribute("aria-pressed", opts[k]);
    if (k === "zones") mat.classList.toggle("zones", opts.zones);
    if (k === "stitch") mat.classList.toggle("stitch", opts.stitch);
    if (k === "table") { reset(false); table.classList.toggle("table", opts.table); stageEl.classList.toggle("table", opts.table); }
  });

  /* gestures */
  stageEl.addEventListener("wheel", e => { if (opts.table || !dlg.open) return; e.preventDefault(); const p = toBox(e); zoomAt(s * Math.exp(-e.deltaY * .0022), p.x, p.y, false); }, { passive: false });
  stageEl.addEventListener("pointerdown", e => {
    if (e.target.closest("button")) return;
    try { stageEl.setPointerCapture(e.pointerId); } catch (x) {}
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 2 && !opts.table) { const [a, b] = [...ptrs.values()]; table.style.transform = ""; table.style.opacity = ""; gesture = { type: "pinch", d: Math.hypot(a.x - b.x, a.y - b.y) || 1, s, mid: toBox({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 }) }; }
    else if (ptrs.size === 1) gesture = { type: s > 1.01 ? "pan" : "swipe", x: e.clientX, y: e.clientY, tx, ty, dx: 0 };
  });
  stageEl.addEventListener("pointermove", e => {
    if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (!gesture) return;
    if (gesture.type === "pinch" && ptrs.size === 2) { const [a, b] = [...ptrs.values()]; const ns = clamp(gesture.s * Math.hypot(a.x - b.x, a.y - b.y) / gesture.d, 1, 5); const k = ns / s; tx = gesture.mid.x - (gesture.mid.x - tx) * k; ty = gesture.mid.y - (gesture.mid.y - ty) * k; s = ns; bound(); apply(false); }
    else if (gesture.type === "pan") { tx = gesture.tx + e.clientX - gesture.x; ty = gesture.ty + e.clientY - gesture.y; bound(); apply(false); }
    else if (gesture.type === "swipe" && list.length > 1 && !opts.table) { gesture.dx = e.clientX - gesture.x; table.style.transform = `translateX(${gesture.dx * .6}px)`; table.style.opacity = 1 - Math.min(.5, Math.abs(gesture.dx) / 600); }
  });
  function up(e) {
    if (!ptrs.has(e.pointerId)) return; ptrs.delete(e.pointerId);
    const g = gesture, now = performance.now();
    if (g && g.type === "swipe") {
      table.style.transform = ""; table.style.opacity = "";
      if (Math.abs(g.dx) > 60) g.dx < 0 ? show(i + 1, 1) : show(i - 1, -1);
      else if (Math.abs(g.dx) < 8 && e.type === "pointerup" && !opts.table) {          // double-tap / double-click to zoom
        if (now - lastTap < 320) { const p = toBox(e); zoomAt(2.5, p.x, p.y, true); lastTap = 0; } else lastTap = now;
      }
    } else if (g && g.type === "pan" && e.type === "pointerup" && Math.hypot(e.clientX - g.x, e.clientY - g.y) < 8) {
      if (now - lastTap < 320) { reset(true); lastTap = 0; } else lastTap = now;
    }
    const rest = [...ptrs.values()][0];
    gesture = rest ? { type: s > 1.01 ? "pan" : "swipe", x: rest.x, y: rest.y, tx, ty, dx: 0 } : null;
  }
  stageEl.addEventListener("pointerup", up); stageEl.addEventListener("pointercancel", up);
  return { open };
})();

/* =========================================================
   GALLERY — search, game and type filters, sort, FLIP motion
   ========================================================= */
const Gallery = (() => {
  const root = $("#gallery");
  let cards = [], q = "", game = "All", fmt = "All", ser = "All", sort = "featured";
  const GROUPS = [["mats", "Playmats"], ["sleeves", "Sleeves"], ["other", "Deck boxes and more"]];
  const grp = d => (d.format || "Playmat") === "Sleeves" ? "sleeves" : /mat/i.test(d.format || "Playmat") ? "mats" : "other";
  const hay = d => [d.title, d.game, d.format, d.collection, ...(d.tags || [])].join(" ").toLowerCase();
  function chips() {
    const D = DATA.designs, games = ["All", ...new Set(D.map(d => d.game).filter(Boolean))];
    const known = (DATA.formats || []).filter(f => D.some(d => d.format === f));
    const fmts = ["All", ...known, ...new Set(D.map(d => d.format).filter(f => f && !known.includes(f)))];
    const sers = [...new Set([...(DATA.collections || []), ...D.map(d => d.collection)].filter(c => c && D.some(d => d.collection === c)))];
    const cnt = (k, v) => D.filter(d => v === "All" || d[k] === v).length;
    $("#gameChips").innerHTML = games.map(g => `<button class="chip" aria-pressed="${g === game}" data-game="${esc(g)}">${esc(g)}<small>${cnt("game", g)}</small></button>`).join("");
    $("#fmtChips").innerHTML = fmts.map(f => `<button class="chip" aria-pressed="${f === fmt}" data-fmt="${esc(f)}">${esc(f === "All" ? "All types" : f)}</button>`).join("");
    $("#serRow").hidden = !sers.length;
    $("#serChips").innerHTML = ["All", ...sers].map(c => `<button class="chip" aria-pressed="${c === ser}" data-ser="${esc(c)}">${esc(c === "All" ? "All series" : c)}${c === "All" ? "" : `<small>${cnt("collection", c)}</small>`}</button>`).join("");
  }
  function build() {
    root.innerHTML = GROUPS.map(([k, t]) => `<div class="g-group" data-grp="${k}"><div class="g-group-h"><h3>${t}</h3><span></span></div><div class="gallery-grid ${k}"></div></div>`).join("");
    DATA.designs.forEach((d, k) => {
      const b = document.createElement("button"); b.className = "g-card"; b.dataset.k = k; b.dataset.format = d.format || "Playmat"; b.setAttribute("aria-label", "Open " + d.title);
      b.innerHTML = `<div class="g-frame">${d.featured ? '<span class="g-badge">Featured</span>' : ""}<img src="${esc(d.thumb || d.image)}" alt="" loading="lazy" decoding="async"></div><div class="g-info"><b>${esc(d.title)}</b><span>${esc(d.collection || [d.game, d.format].filter(Boolean).join(", "))}</span></div>`;
      $(`.g-group[data-grp="${grp(d)}"] .gallery-grid`, root).appendChild(b);
    });
    cards = $$(".g-card", root);
  }
  function visibleList() {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean), D = DATA.designs;
    const ks = D.map((d, k) => k).filter(k => { const d = D[k]; return (game === "All" || d.game === game) && (fmt === "All" || d.format === fmt) && (ser === "All" || d.collection === ser) && words.every(w => hay(d).includes(w)); });
    if (sort === "az") ks.sort((a, b) => D[a].title.localeCompare(D[b].title));
    else if (sort === "featured") ks.sort((a, b) => (!!D[b].featured - !!D[a].featured) || a - b);
    return ks;
  }
  function apply() {
    const before = new Map(); cards.forEach(c => { if (!c.hidden) before.set(c, c.getBoundingClientRect()); });
    const ks = visibleList(), set = new Set(ks);
    cards.forEach((c, k) => { c.hidden = !set.has(k); c.classList.remove("enter"); });
    ks.forEach(k => $(`.g-group[data-grp="${grp(DATA.designs[k])}"] .gallery-grid`, root).appendChild(cards[k]));
    $$(".g-group", root).forEach(g => { const n = $$(".g-card:not([hidden])", g).length; g.hidden = !n; $(".g-group-h span", g).textContent = n + (n === 1 ? " design" : " designs"); });
    let n = 0;
    if (motion() === "full") ks.forEach(k => {
      const c = cards[k], b = before.get(c);
      if (b) { const a = c.getBoundingClientRect(), dx = b.left - a.left, dy = b.top - a.top; if ((dx || dy) && c.animate) c.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }], { duration: 450, easing: "cubic-bezier(.2,.7,.2,1)" }); }
      else { c.style.setProperty("--i", n++); void c.offsetWidth; c.classList.add("enter"); }
    });
    const total = DATA.designs.length;
    $("#count").textContent = ks.length === total ? `${total} designs` : `Showing ${ks.length} of ${total}`;
    $("#empty").hidden = ks.length > 0;
  }
  function init() {
    if (!DATA.designs.length) { $("#count").textContent = "New designs coming soon."; return; }
    chips(); build(); apply();
    let t; $("#q").addEventListener("input", e => { clearTimeout(t); t = setTimeout(() => { q = e.target.value.trim(); apply(); }, 120); });
    $("#gameChips").addEventListener("click", e => { const b = e.target.closest("[data-game]"); if (!b) return; game = b.dataset.game; chips(); apply(); });
    $("#fmtChips").addEventListener("click", e => { const b = e.target.closest("[data-fmt]"); if (!b) return; fmt = b.dataset.fmt; chips(); apply(); });
    $("#serChips").addEventListener("click", e => { const b = e.target.closest("[data-ser]"); if (!b) return; ser = b.dataset.ser; chips(); apply(); });
    $("#sort").onchange = e => { sort = e.target.value; apply(); };
    $("#surprise").onclick = () => { const ks = visibleList().length ? visibleList() : DATA.designs.map((d, i) => i); const list = ks.map(i => DATA.designs[i]); Viewer.open(list, Math.floor(Math.random() * list.length)); };
    $("#clearF").onclick = () => { q = ""; $("#q").value = ""; game = fmt = ser = "All"; chips(); apply(); };
    root.addEventListener("click", e => { const c = e.target.closest(".g-card"); if (!c) return; const ks = visibleList(); Viewer.open(ks.map(k => DATA.designs[k]), ks.indexOf(+c.dataset.k)); });
    root.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse" || motion() === "still") return; const c = e.target.closest(".g-card"); if (!c) return;
      const f = c.querySelector(".g-frame"), r = f.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.classList.add("tilting"); f.style.setProperty("--rx", (-y * 10).toFixed(2) + "deg"); f.style.setProperty("--ry", (x * 12).toFixed(2) + "deg"); f.style.setProperty("--sx", (50 + x * 120) + "%"); f.style.setProperty("--mx", (-x * 7).toFixed(2) + "%"); f.style.setProperty("--my", (-y * 7).toFixed(2) + "%");
    });
    root.addEventListener("pointerout", e => { const c = e.target.closest(".g-card"); if (!c || c.contains(e.relatedTarget)) return; c.classList.remove("tilting"); const f = c.querySelector(".g-frame"); f.style.removeProperty("--rx"); f.style.removeProperty("--ry"); });
  }
  return { init };
})();

/* =========================================================
   3D TABLE — glue for assets/showroom.js (loaded on demand)
   ========================================================= */
const Showroom = (() => {
  const stage = $("#srStage"); let api = null, loading = null, mats = [], sleeves = [], mi = 0, si = 0;
  const webgl = () => { try { const c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))); } catch (e) { return false; } };
  function picks() {
    $("#srMats").innerHTML = mats.map((d, i) => `<button class="sr-pick" role="radio" aria-checked="${i === mi}" data-m="${i}" aria-label="${esc(d.title)}"><img src="${esc(d.thumb || d.image)}" alt="" loading="lazy"></button>`).join("");
    $("#srSleeves").innerHTML = sleeves.map((d, i) => `<button class="sr-pick" role="radio" aria-checked="${i === si}" data-s="${i}" aria-label="${esc(d.title)}"><img src="${esc(d.thumb || d.image)}" alt="" loading="lazy"></button>`).join("");
    names();
  }
  function names() {
    $("#srMatName").textContent = mats[mi] ? mats[mi].title : ""; $("#srSlvName").textContent = sleeves[si] ? sleeves[si].title : "";
    const o = $("#srOrder"); o.dataset.mat = mats[mi] ? mats[mi].title : ""; o.dataset.sleeve = sleeves[si] ? sleeves[si].title : "";
    $$("#srMats .sr-pick").forEach((b, i) => b.setAttribute("aria-checked", i === mi)); $$("#srSleeves .sr-pick").forEach((b, i) => b.setAttribute("aria-checked", i === si));
  }
  function load() {
    if (loading) return loading;
    if (!webgl()) { stage.insertAdjacentHTML("beforeend", `<div class="sr-fallback"><p>Your browser can't show the 3D table.<br>Open any design in the gallery to see it up close.</p></div>`); return (loading = Promise.resolve(null)); }
    loading = import("./showroom.js").then(m => {
      api = m.create({ canvas: $("#srCanvas"), stage, motion: motion(), onState: s => { $("#srCount").textContent = `Deck ${s.deck} · Hand ${s.hand}${s.field ? " · Field " + s.field : ""}`; } });
      return Promise.all([mats[mi] && api.setMat(mats[mi].image), sleeves[si] && api.setSleeve(sleeves[si].image)]).then(() => { $("#srPoster").classList.add("done"); setTimeout(() => $("#srHint").classList.add("gone"), 6000); return api; });
    }).catch(err => { console.error(err); $("#srLoadText").textContent = "The 3D table couldn't load. Refresh to try again."; $(".sr-spin").hidden = true; return null; });
    return loading;
  }
  function use(d) {
    if ((d.format || "") === "Sleeves") { const i = sleeves.indexOf(d); if (i >= 0) si = i; } else { const i = mats.indexOf(d); if (i >= 0) mi = i; }
    names(); load().then(a => a && ((d.format || "") === "Sleeves" ? a.setSleeve(sleeves[si].image) : a.setMat(mats[mi].image)));
  }
  function init() {
    mats = DATA.designs.filter(d => /mat/i.test(d.format || "Playmat")); sleeves = DATA.designs.filter(d => d.format === "Sleeves");
    if (!mats.length || !sleeves.length) { $("#showroom").hidden = true; return; }
    const fs = sleeves.findIndex(d => d.featured); si = fs >= 0 ? fs : 0;
    $("#srPosterImg").src = mats[mi].thumb || mats[mi].image; picks();
    $("#srMats").addEventListener("click", e => { const b = e.target.closest("[data-m]"); if (!b) return; mi = +b.dataset.m; names(); load().then(a => a && a.setMat(mats[mi].image)); });
    $("#srSleeves").addEventListener("click", e => { const b = e.target.closest("[data-s]"); if (!b) return; si = +b.dataset.s; names(); load().then(a => a && a.setSleeve(sleeves[si].image)); });
    $$(".sr-v").forEach(b => b.onclick = () => { $$(".sr-v").forEach(x => x.setAttribute("aria-pressed", x === b)); load().then(a => a && a.view(b.dataset.view)); });
    $$(".sr-actions [data-act]").forEach(b => b.onclick = () => load().then(a => a && a[b.dataset.act]()));
    if ("IntersectionObserver" in window) { const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); (window.requestIdleCallback || (f => setTimeout(f, 300)))(() => load(), { timeout: 1800 }); } }, { rootMargin: "700px 0px" }); io.observe(stage); } else load();
  }
  return { init, use };
})();


/* =========================================================
   DESIGN STUDIO — upload, crop, preview in 3D, save watermarked poses
   ========================================================= */
const Studio = (() => {
  const stage = $("#stStage");
  const SIZE = { mat: [2048, 1195], sleeve: [1024, 1480] };
  const DEF_POSES = { mat: ["hero", "top", "low", "close"], sleeve: ["fan", "deck", "single", "hero"] };
  const LABEL = { hero: "Hero angle", top: "Top down", low: "Low angle", close: "Close-up", fan: "Hand fan", deck: "Deck stack", single: "Single sleeve" };
  const st = { mat: { img: null, zoom: 1, ox: 0, oy: 0, rot: 0, fit: false, zones: false, stitch: false }, sleeve: { img: null, zoom: 1, ox: 0, oy: 0, rot: 0, fit: false } };
  const out = { mat: document.createElement("canvas"), sleeve: document.createElement("canvas") };
  let slot = "mat", api = null, loading = null, raf = 0, dirty = new Set(), chosen = new Set(DEF_POSES.mat), logo = new Image();
  logo.src = "img/brand/castelmei-logo.png";
  out.mat.width = SIZE.mat[0]; out.mat.height = SIZE.mat[1]; out.sleeve.width = SIZE.sleeve[0]; out.sleeve.height = SIZE.sleeve[1];

  function draw(k) {
    const c = out[k], g = c.getContext("2d"), W = c.width, H = c.height, s = st[k];
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, "#1b1638"); bg.addColorStop(1, "#0b1420"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    if (s.img) {
      const rot = s.rot % 2 === 1, iw = rot ? s.img.height : s.img.width, ih = rot ? s.img.width : s.img.height;
      const sc = (s.fit ? Math.min(W / iw, H / ih) : Math.max(W / iw, H / ih)) * s.zoom;
      g.save(); g.translate(W / 2 + s.ox * W, H / 2 + s.oy * H); g.rotate(s.rot * Math.PI / 2); g.drawImage(s.img, -s.img.width * sc / 2, -s.img.height * sc / 2, s.img.width * sc, s.img.height * sc); g.restore();
    } else if (logo.complete && logo.naturalWidth) {
      const lw = W * .5, lh = lw * logo.naturalHeight / logo.naturalWidth; g.globalAlpha = .9; g.drawImage(logo, (W - lw) / 2, (H - lh) / 2 - H * .04, lw, lh); g.globalAlpha = 1;
      g.fillStyle = "#a9a7bc"; g.font = `600 ${Math.round(W * .028)}px Geist, system-ui, sans-serif`; g.textAlign = "center"; g.fillText("Your design here", W / 2, (H + lh) / 2 + H * .06); g.textAlign = "left";
    }
    if (k === "mat" && s.zones) {   // Yu-Gi-Oh! field zones, in mm on a 600 x 350 mat
      const f = W / 600; g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 2.5 * f / 2; g.fillStyle = "rgba(0,0,0,.12)";
      const cell = (cc, r) => { const x = (47 + cc * 74) * f, y = (31 + r * 100) * f; g.beginPath(); g.roundRect ? g.roundRect(x, y, 62 * f, 88 * f, 4 * f) : g.rect(x, y, 62 * f, 88 * f); g.fill(); g.stroke(); };
      [[2, 0], [4, 0], [6, 0], [0, 1], [6, 1], [0, 2], [6, 2]].forEach(([a, b]) => cell(a, b)); for (let cc = 1; cc <= 5; cc++) { cell(cc, 1); cell(cc, 2); }
    }
    if (k === "mat" && s.stitch) { const f = W / 600; g.setLineDash([7 * f, 5 * f]); g.strokeStyle = "rgba(240,236,250,.85)"; g.lineWidth = 2 * f; g.strokeRect(5 * f, 5 * f, W - 10 * f, H - 10 * f); g.setLineDash([]); }
  }
  function drawCrop() {
    const cv = $("#stCrop"), src = out[slot], w = cv.clientWidth || 300, h = Math.round(w * src.height / src.width);
    if (cv.width !== w * 2) { cv.width = w * 2; } cv.height = h * 2; cv.style.height = h + "px";
    const g = cv.getContext("2d"); g.drawImage(src, 0, 0, cv.width, cv.height);
  }
  function update(k = slot) { dirty.add(k); if (!raf) raf = requestAnimationFrame(() => { raf = 0; dirty.forEach(x => { draw(x); api && api.setTexture(x, out[x]); }); dirty.clear(); drawCrop(); }); }

  function setSlot(k) {
    slot = k; $$(".st-tab").forEach(b => b.setAttribute("aria-selected", b.dataset.slot === k));
    $$(".st-mat-only").forEach(b => b.hidden = k !== "mat");
    const s = st[k]; $("#stZoom").value = s.zoom; $("#stFit").setAttribute("aria-pressed", s.fit);
    $$(".st-mat-only").forEach(b => b.setAttribute("aria-pressed", !!st.mat[b.dataset.opt]));
    $("#stThumb").hidden = !s.img; if (s.img) $("#stThumb").src = s.img.src;
    $("#stDropText").textContent = s.img ? "Replace image" : "Choose or drop an image";
    $("#stTip").textContent = k === "mat" ? "Best with a wide image, around 7 x 4. Large pictures print sharpest." : "Best with a tall image, around 2 x 3. Large pictures print sharpest.";
    chosen = new Set(DEF_POSES[k]); poses(); drawCrop();
    load().then(a => a && a.setPose(DEF_POSES[k][0]));
    $("#stPoseName").textContent = LABEL[DEF_POSES[k][0]];
  }
  function poses() {
    $("#stPoses").innerHTML = Object.keys(LABEL).map(p => `<button class="chip" aria-pressed="${chosen.has(p)}" data-pose="${p}">${LABEL[p]}</button>`).join("");
  }
  function take(file) {
    if (!file || !file.type.startsWith("image/")) { toast("Choose an image file."); return; }
    const img = new Image(); img.onload = () => {
      const s = st[slot]; s.img = img; s.zoom = 1; s.ox = s.oy = 0; s.rot = 0; s.fit = false;
      $("#stEmpty").hidden = true; setSlot(slot); update(slot);
      if (img.width < (slot === "mat" ? 1800 : 900)) toast("Tip: a larger picture will print sharper.");
    };
    img.onerror = () => toast("That image couldn't be opened. Try a JPG or PNG.");
    img.src = URL.createObjectURL(file);
  }

  function load() {
    if (loading) return loading;
    loading = import("./studio.js").then(m => {
      api = m.create({ canvas: $("#stCanvas"), stage, motion: motion() });
      draw("mat"); draw("sleeve"); api.setTexture("mat", out.mat); api.setTexture("sleeve", out.sleeve); return api;
    }).catch(e => { console.error(e); toast("The 3D preview couldn't load. Refresh to try again."); return null; });
    return loading;
  }

  /* compose the chosen poses into one watermarked image */
  async function save() {
    const a = await load(); if (!a) return;
    const list = [...chosen]; if (!list.length) { toast("Choose at least one pose."); return; }
    const btn = $("#stRender"); btn.disabled = true; btn.textContent = "Rendering";
    await new Promise(r => setTimeout(r, 30));
    const cw = 1200, ch = 750, shots = a.renderPoses(list, cw, ch);
    const n = shots.length, cols = n === 1 ? 1 : n === 3 ? 3 : n <= 4 ? 2 : 3, rows = Math.ceil(n / cols), pad = 48, gap = 20, head = 150, foot = 96;
    const W = cols * cw + (cols - 1) * gap + pad * 2, H = head + rows * ch + (rows - 1) * gap + foot;
    const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d");
    g.fillStyle = "#0b0a12"; g.fillRect(0, 0, W, H);
    const lw = 360, lh = logo.naturalWidth ? lw * logo.naturalHeight / logo.naturalWidth : 84; if (logo.naturalWidth) g.drawImage(logo, pad, (head - lh) / 2, lw, lh);
    g.fillStyle = "#e9fbff"; g.font = "500 44px Fraunces, Georgia, serif"; g.textAlign = "right"; g.fillText(slot === "mat" ? "Custom mat preview" : "Custom sleeve preview", W - pad, head / 2 + 4);
    g.fillStyle = "#a9a7bc"; g.font = "500 24px Geist, system-ui, sans-serif"; g.fillText(new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }), W - pad, head / 2 + 40); g.textAlign = "left";
    shots.forEach((sh, i) => {
      const x = pad + (i % cols) * (cw + gap), y = head + Math.floor(i / cols) * (ch + gap);
      g.save(); g.beginPath(); g.roundRect ? g.roundRect(x, y, cw, ch, 22) : g.rect(x, y, cw, ch); g.clip(); g.drawImage(sh, x, y); g.restore();
      g.font = "600 24px Geist, system-ui, sans-serif"; const t = LABEL[list[i]], tw = g.measureText(t).width;
      g.fillStyle = "rgba(7,7,12,.75)"; g.beginPath(); g.roundRect ? g.roundRect(x + 20, y + ch - 64, tw + 36, 44, 22) : g.rect(x + 20, y + ch - 64, tw + 36, 44); g.fill();
      g.fillStyle = "#e9fbff"; g.fillText(t, x + 38, y + ch - 34);
    });
    // watermark: tiled logo across everything
    if (logo.naturalWidth) {
      g.save(); g.globalAlpha = .13; g.translate(W / 2, H / 2); g.rotate(-.32);
      const tw = 420, th = tw * logo.naturalHeight / logo.naturalWidth, R = Math.hypot(W, H);
      for (let yy = -R / 2, row = 0; yy < R / 2; yy += th * 2.4, row++) for (let xx = -R / 2 + (row % 2) * tw * .6; xx < R / 2; xx += tw * 1.35) g.drawImage(logo, xx, yy, tw, th);
      g.restore();
    }
    g.fillStyle = "#a9a7bc"; g.font = "500 26px Geist, system-ui, sans-serif"; g.fillText("Design preview by CastelMei  ·  castelmei.com  ·  Preview only, not for print", pad, H - foot / 2 + 9);
    c.toBlob(blob => {
      btn.disabled = false; btn.textContent = "Save preview image";
      if (!blob) { toast("Couldn't create the image. Try fewer poses."); return; }
      const url = URL.createObjectURL(blob); $("#shotImg").src = url; const dl = $("#shotDl"); dl.href = url; dl.download = "castelmei-" + slot + "-preview.png";
      const file = new File([blob], "castelmei-" + slot + "-preview.png", { type: "image/png" }), sh = $("#shotShare");
      sh.hidden = !(navigator.canShare && navigator.canShare({ files: [file] }));
      sh.onclick = () => navigator.share({ files: [file], title: "My CastelMei design", text: "My custom design preview from castelmei.com" }).catch(() => {});
      $("#shotDlg").showModal();
    }, "image/png");
  }

  function init() {
    if (!$("#studio")) return;
    poses(); draw("mat"); draw("sleeve"); logo.onload = () => { update("mat"); update("sleeve"); };
    $$(".st-tab").forEach(b => b.onclick = () => setSlot(b.dataset.slot));
    $("#stFile").onchange = e => { take(e.target.files[0]); e.target.value = ""; };
    const drop = $("#stDrop");
    drop.addEventListener("dragover", e => { e.preventDefault(); drop.classList.add("over"); });
    drop.addEventListener("dragleave", () => drop.classList.remove("over"));
    drop.addEventListener("drop", e => { e.preventDefault(); drop.classList.remove("over"); take(e.dataTransfer.files[0]); });
    $("#stZoom").oninput = e => { st[slot].zoom = +e.target.value; update(); };
    $("#stFit").onclick = () => { st[slot].fit = !st[slot].fit; $("#stFit").setAttribute("aria-pressed", st[slot].fit); update(); };
    $("#stRotate").onclick = () => { st[slot].rot = (st[slot].rot + 1) % 4; update(); };
    $$(".st-mat-only").forEach(b => b.onclick = () => { const k = b.dataset.opt; st.mat[k] = !st.mat[k]; b.setAttribute("aria-pressed", st.mat[k]); update("mat"); });
    // drag the picture inside the crop frame
    const cv = $("#stCrop"); let d = null;
    cv.addEventListener("pointerdown", e => { if (!st[slot].img) return; d = { x: e.clientX, y: e.clientY, ox: st[slot].ox, oy: st[slot].oy }; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", e => { if (!d) return; const r = cv.getBoundingClientRect(); st[slot].ox = d.ox + (e.clientX - d.x) / r.width; st[slot].oy = d.oy + (e.clientY - d.y) / r.height; update(); });
    const endD = () => d = null; cv.addEventListener("pointerup", endD); cv.addEventListener("pointercancel", endD);
    $("#stPoses").addEventListener("click", e => {
      const b = e.target.closest("[data-pose]"); if (!b) return; const p = b.dataset.pose;
      if (chosen.has(p) && chosen.size > 1) chosen.delete(p); else if (!chosen.has(p)) { if (chosen.size >= 6) { toast("Up to 6 poses per image."); return; } chosen.add(p); }
      b.setAttribute("aria-pressed", chosen.has(p)); $("#stPoseName").textContent = LABEL[p]; load().then(a => a && a.setPose(p));
    });
    $("#stRender").onclick = save;
    addEventListener("resize", () => drawCrop());
    if ("IntersectionObserver" in window) { const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); (window.requestIdleCallback || (f => setTimeout(f, 300)))(() => load(), { timeout: 1800 }); } }, { rootMargin: "600px 0px" }); io.observe(stage); } else load();
    setSlot("mat");
  }
  return { init };
})();

/* ---------------- partners + affiliate applications ---------------- */
const Partners = (() => {
  function init() {
    const list = (DATA.partners || []).filter(p => !p.hidden && p.logo), el = $("#partnerLogos");
    $("#partners").hidden = !list.length;
    el.innerHTML = list.map(p => { const inner = `<img src="${esc(p.logo)}" alt="" loading="lazy"><span><b>${esc(p.name)}</b><small>${esc(p.role || "")}</small></span>`; return p.url ? `<a class="p-logo rv" href="${esc(p.url)}" target="_blank" rel="noopener">${inner}</a>` : `<div class="p-logo rv">${inner}</div>`; }).join("");
    if ("IntersectionObserver" in window) { const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .1 }); $$(".p-logo", el).forEach(n => io.observe(n)); } else $$(".p-logo", el).forEach(n => n.classList.add("in"));
    const f = $("#affForm");
    f.addEventListener("submit", e => {
      e.preventDefault(); const via = (e.submitter && e.submitter.dataset.via) || "chat"; $("#affErr").textContent = "";
      if (!f.checkValidity()) { const bad = f.querySelector(":invalid"); $("#affErr").textContent = bad && bad.type === "email" && bad.value ? "Check your email address." : "Fill in your shop name, your name and email."; bad && bad.focus(); return; }
      const v = Object.fromEntries(new FormData(f)), wants = new FormData(f).getAll("want").join(", ") || "-";
      const text = `CastelMei affiliate application\n\nShop or community: ${v.shop}\nContact: ${v.name}\nEmail: ${v.email}\nPage or website: ${v.link || "-"}\nLocation: ${v.place || "-"}\nType: ${v.type}\nInterested in: ${wants}\n\n${v.msg || ""}`.trim();
      if (via === "email") { location.href = `mailto:${DATA.settings.email || MAIL}?subject=${encodeURIComponent("Affiliate application: " + v.shop)}&body=${encodeURIComponent(text)}`; toast("Opening your email app with your application."); }
      else { copy(text).then(ok => toast(ok ? "Application copied. Paste it in the chat to send." : "Opening our chat.")); window.open(chatUrl(), "_blank", "noopener"); }
    });
  }
  return { init };
})();

/* =========================================================
   PRICES — tabs per group, pick an option, order it
   ========================================================= */
const Prices = (() => {
  let group = null; const picked = {};
  const label = (p, o) => `${p.title}${p.size ? " (" + p.size + ")" : ""}${p.options.length > 1 ? ", " + o.label : ""}`;
  const btnText = o => /\d/.test(o.price || "") ? "Order, from " + o.price : "Ask for a quote";
  function render() {
    const groups = [...new Set(DATA.pricing.map(p => p.group))];
    if (!group || !groups.includes(group)) group = groups[0];
    $("#priceTabs").innerHTML = groups.map(g => `<button class="tab" role="tab" aria-selected="${g === group}" data-g="${esc(g)}">${esc(g)}</button>`).join("");
    $("#priceGrid").innerHTML = DATA.pricing.filter(p => p.group === group).map((p, k) => {
      const sel = picked[p.id] ?? 0, o = p.options[sel] || {};
      return `<article class="p-card" style="--i:${k}"><div class="p-media ${esc(p.shape || "mat")}"><img src="${esc(p.image || "")}" alt="" loading="lazy"></div>
        <div class="p-body">${p.size ? `<p class="p-size">${esc(p.size)}</p>` : ""}<h3>${esc(p.title)}</h3><p class="p-sub">${esc(p.subtitle || "")}</p>
        <div class="opts" role="radiogroup" aria-label="${esc(p.title)} options">${p.options.map((op, j) => `<button class="opt" role="radio" aria-checked="${j === sel}" data-p="${esc(p.id)}" data-j="${j}"><span class="box"></span><span class="lbl">${esc(op.label)}</span><span class="amt">${esc(op.price)}</span></button>`).join("")}</div>
        <div class="p-foot"><a class="btn btn-light block" data-order data-name="${esc(label(p, o))}" data-price="${esc(o.price || "")}" href="${esc(chatUrl())}" target="_blank" rel="noopener">${esc(btnText(o))}</a></div></div></article>`;
    }).join("");
  }
  function init() {
    if (!DATA.pricing.length) { $("#prices").hidden = true; return; }
    render();
    const notes = DATA.pricingNotes || [];
    $("#priceNotes").innerHTML = notes.map(t => `<p>${esc(t)}</p>`).join(""); $("#priceNotes").hidden = !notes.length;
    $("#priceTabs").addEventListener("click", e => { const b = e.target.closest("[data-g]"); if (b && b.dataset.g !== group) { group = b.dataset.g; render(); } });
    $("#priceGrid").addEventListener("click", e => {
      const b = e.target.closest(".opt"); if (!b) return; picked[b.dataset.p] = +b.dataset.j;
      const card = b.closest(".p-card"), p = DATA.pricing.find(x => x.id === b.dataset.p), o = p.options[+b.dataset.j];
      $$(".opt", card).forEach(x => x.setAttribute("aria-checked", x === b));
      const a = card.querySelector("[data-order]"); a.dataset.name = label(p, o); a.dataset.price = o.price; a.textContent = btnText(o);
    });
  }
  return { init };
})();

/* =========================================================
   TIMEFRAMES — estimator + production chart
   ========================================================= */
const Times = (() => {
  let sel = 0;
  const C = ["#78758d", "#9a7bff", "#7fe3ff", "#e9fbff"];
  const fmt = (a, b) => a === b ? `${a}` : `${a} to ${b}`;
  function render() {
    const T = DATA.timeframes, prod = T.production[sel], unit = T.unit || "days";
    const make = [...(T.stages || []), { label: "Design and production", min: prod.min, max: prod.max }];
    const segs = [...make, T.delivery].filter(Boolean);
    // shortest: made and picked up at a meet-up (no shipping); longest: made and shipped
    const lo = make.reduce((a, s) => a + (+s.min || 0), 0) + (T.meetupNote ? 0 : (+(T.delivery || {}).min || 0));
    const hi = segs.reduce((a, s) => a + (+s.max || 0), 0);
    $("#tfTotal").textContent = fmt(lo, hi); $("#tfUnit").textContent = unit + ", from design to your hands";
    const bar = $("#tfBar"); bar.classList.remove("anim"); void bar.offsetWidth;
    bar.innerHTML = segs.map((s, k) => `<i style="--w:${((+s.min + +s.max) / 2).toFixed(1)};--c:${C[Math.min(k + (4 - segs.length), 3)]};--k:${k}"></i>`).join(""); bar.classList.add("anim");
    $("#tfLegend").innerHTML = segs.map((s, k) => `<li style="--c:${C[Math.min(k + (4 - segs.length), 3)]}"><b>${esc(s.label.split(",")[0])}</b>${fmt(+s.min, +s.max)} ${esc(unit)}</li>`).join("");
    $$("#tfChips .chip").forEach((c, k) => c.setAttribute("aria-checked", k === sel));
  }
  function init() {
    const T = DATA.timeframes; if (!T || !(T.production || []).length) { $("#timeframes").hidden = true; return; }
    $("#tfChips").innerHTML = T.production.map((p, k) => `<button class="chip" role="radio" aria-checked="${k === sel}" data-k="${k}">${esc(p.label)}</button>`).join("");
    $("#tfChips").addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (b) { sel = +b.dataset.k; render(); } });
    const max = Math.max(...T.production.map(p => +p.max)) * 1.08, unit = T.unit || "days";
    $("#tfRows").innerHTML = T.production.map(p => `<div class="tf-row"><span>${esc(p.label)}</span><div class="rng"><i style="--a:${(p.min / max * 100).toFixed(1)}%;--b:${Math.max(2, (p.max - p.min) / max * 100).toFixed(1)}%"></i></div><b>${fmt(+p.min, +p.max)} ${esc(unit)}</b></div>`).join("");
    render();
  }
  return { init };
})();

/* =========================================================
   HOW TO ORDER — section steps + animated walkthrough
   ========================================================= */
const STEPS = () => {
  const mail = DATA.settings.email || MAIL;
  return [
    { t: "Chat with us", s: "Describe your idea or send your artwork.", b: `Message our Facebook page or email ${mail}. Tell us your idea, or send the artwork you have in mind.`, ico: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>' },
    { t: "Get a quote", s: "A price and timeline for your design.", b: "We reply with a quote and timeline made for your design.", ico: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>' },
    { t: "Approve the draft", s: "We refine it until it feels right.", b: "We send a rough design for you to review, and refine it until it feels right.", ico: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>' },
    { t: "We craft it", s: "Printed, finished and checked.", b: "Confirm your order and we bring it to life: printed, finished and checked piece by piece.", ico: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>' },
    { t: "Shipped to you", s: "Worldwide through DHL.", b: "Delivered worldwide through DHL, ready for your next duel.", ico: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>' }
  ];
};
const How = (() => {
  function init() {
    const el = $("#howSteps");
    el.innerHTML = STEPS().map((x, k) => `<li style="--k:${k}"><span class="how-ico"><svg viewBox="0 0 24 24">${x.ico}</svg></span><div><h3>${esc(x.t)}</h3><p>${esc(x.s)}</p></div></li>`).join("");
    if ("IntersectionObserver" in window && motion() === "full") { const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: .3 }); io.observe(el); } else el.classList.add("in");
  }
  return { init };
})();

const Story = (() => {
  const dlg = $("#story"), card = $("#storyCard"), DUR = 5200;
  let k = 0, timer = 0, started = 0, left = DUR, steps = [];
  const img = () => { const d = DATA.designs.find(x => x.featured && /mat/i.test(x.format || "Playmat")) || DATA.designs[0] || {}; return esc(d.thumb || d.image || ""); };
  const T = (x, y, txt, o = "") => `<text x="${x}" y="${y}" font-family="Manrope,sans-serif" font-weight="700" ${o}>${txt}</text>`;
  const art = [
    () => `<svg class="sa" viewBox="0 0 320 230"><rect x="78" y="8" width="164" height="214" rx="26" fill="#12111d" stroke="#ffffff26"/>
      <g class="pop" style="animation-delay:.2s"><rect x="92" y="36" width="122" height="32" rx="14" fill="#2a2645"/>${T(102, 57, "Hi! I want a custom mat", 'font-size="9.5" fill="#e9e7f5"')}</g>
      <g class="pop" style="animation-delay:.9s"><rect x="112" y="80" width="116" height="78" rx="14" fill="#7fe3ff"/><clipPath id="sc1"><rect x="119" y="87" width="102" height="50" rx="8"/></clipPath><image href="${img()}" x="119" y="87" width="102" height="50" preserveAspectRatio="xMidYMid slice" clip-path="url(#sc1)"/>${T(122, 151, "my_design.png", 'font-size="9" fill="#0a0a14"')}</g>
      <g class="fade dots" style="animation-delay:1.7s"><rect x="92" y="172" width="56" height="28" rx="14" fill="#2a2645"/><circle cx="108" cy="186" r="3.5" fill="#cfd0e8"/><circle cx="120" cy="186" r="3.5" fill="#cfd0e8"/><circle cx="132" cy="186" r="3.5" fill="#cfd0e8"/></g>
      <g class="pop float" style="animation-delay:1.2s"><rect x="252" y="40" width="50" height="36" rx="7" fill="#1b1a28" stroke="#7fe3ff"/><path d="M254 44l23 17 23-17" stroke="#7fe3ff" stroke-width="2" fill="none"/></g>
      <g class="pop float" style="animation-delay:.5s"><circle cx="40" cy="70" r="24" fill="#1b1a28" stroke="#9a7bff"/><path d="M29 64h22v13H38l-7 5z" stroke="#9a7bff" stroke-width="2" fill="none" stroke-linejoin="round"/></g></svg>`,
    () => `<svg class="sa" viewBox="0 0 320 230"><g class="rise"><rect x="92" y="14" width="136" height="196" rx="12" fill="#f2f6ff"/>${T(110, 44, "QUOTE", 'font-size="13" fill="#0a0a14" letter-spacing="2"')}
      <rect class="grow" style="animation-delay:.5s" x="110" y="64" width="100" height="8" rx="4" fill="#c9cfe4"/><rect class="grow" style="animation-delay:.65s" x="110" y="82" width="76" height="8" rx="4" fill="#c9cfe4"/><rect class="grow" style="animation-delay:.8s" x="110" y="100" width="88" height="8" rx="4" fill="#c9cfe4"/>
      <path d="M110 128h100" stroke="#9aa3c2" stroke-dasharray="4 4"/><rect class="grow" style="animation-delay:1.1s" x="110" y="144" width="54" height="12" rx="6" fill="#0a0a14"/><rect class="grow" style="animation-delay:1.25s" x="176" y="144" width="34" height="12" rx="6" fill="#9a7bff"/>
      <rect class="grow" style="animation-delay:1.4s" x="110" y="170" width="64" height="8" rx="4" fill="#c9cfe4"/></g>
      <g class="pop" style="animation-delay:1.8s"><circle cx="230" cy="186" r="24" fill="#7fe3ff"/><path d="M219 186l8 8 14-15" stroke="#0a0a14" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
      <g class="pop float" style="animation-delay:1s"><circle cx="62" cy="64" r="20" fill="#1b1a28" stroke="#9a7bff"/><circle cx="62" cy="64" r="9" fill="none" stroke="#9a7bff" stroke-width="2"/><path d="M62 58v6l4 3" stroke="#9a7bff" stroke-width="2" fill="none"/></g></svg>`,
    () => `<svg class="sa" viewBox="0 0 320 230"><clipPath id="sc3"><rect x="40" y="44" width="240" height="140" rx="10"/></clipPath>
      <rect class="draw" pathLength="600" x="40" y="44" width="240" height="140" rx="10" fill="none" stroke="#ffffff70" stroke-width="2"/>
      <path class="draw" pathLength="600" style="animation-delay:.4s" d="M70 160c30-60 60-90 90-60s60 10 80-40" fill="none" stroke="#7fe3ff" stroke-width="2.5"/>
      <path class="draw" pathLength="600" style="animation-delay:.7s" d="M120 80c20 10 30 40 10 60M190 70c-10 30 10 60 40 70" fill="none" stroke="#9a7bff" stroke-width="2.5"/>
      <image class="fade" style="animation-delay:1.7s" href="${img()}" x="40" y="44" width="240" height="140" preserveAspectRatio="xMidYMid slice" clip-path="url(#sc3)" opacity=".92"/>
      <g class="pop" style="animation-delay:2.3s"><circle cx="276" cy="48" r="20" fill="#8ff0c0"/><path d="M267 48l6 6 12-13" stroke="#0a0a14" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
      <g class="float" style="animation-delay:.2s"><path d="M30 200l10-28 52-52 18 18-52 52z" fill="#1b1a28" stroke="#e9fbff" stroke-width="2" stroke-linejoin="round"/></g></svg>`,
    () => `<svg class="sa" viewBox="0 0 320 230"><clipPath id="sc4"><rect x="40" y="50" width="240" height="140" rx="12"/></clipPath>
      <rect x="40" y="50" width="240" height="140" rx="12" fill="#141320" stroke="#ffffff26"/>
      <image class="reveal" href="${img()}" x="40" y="50" width="240" height="140" preserveAspectRatio="xMidYMid slice" clip-path="url(#sc4)"/>
      <rect class="sweep" x="36" y="38" width="10" height="164" rx="4" fill="#e9fbff" opacity=".9"/>
      <rect class="stitch fade" style="animation-delay:2s" x="47" y="57" width="226" height="126" rx="8" fill="none" stroke="#e9fbff" stroke-width="2"/>
      <g class="pop" style="animation-delay:2.4s"><path d="M286 40l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#7fe3ff"/></g><g class="pop" style="animation-delay:2.6s"><path d="M36 192l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#9a7bff"/></g></svg>`,
    () => `<svg class="sa" viewBox="0 0 320 230"><circle cx="160" cy="118" r="86" fill="#101a26" stroke="#7fe3ff66"/>
      <g class="spin"><ellipse cx="160" cy="118" rx="40" ry="86" fill="none" stroke="#7fe3ff33"/><ellipse cx="160" cy="118" rx="70" ry="86" fill="none" stroke="#7fe3ff22"/><path d="M74 118h172M86 74h148M86 162h148" stroke="#7fe3ff22"/></g>
      <path class="draw" pathLength="600" style="animation-delay:.4s" d="M92 160Q150 10 238 86" fill="none" stroke="#e9fbff" stroke-width="2" stroke-dasharray="5 6"/>
      <circle class="pop" style="animation-delay:.3s" cx="92" cy="160" r="6" fill="#9a7bff"/>
      <g class="pop" style="animation-delay:2.6s"><path d="M238 70c-9 0-15 7-15 15 0 11 15 24 15 24s15-13 15-24c0-8-6-15-15-15z" fill="#7fe3ff"/><circle cx="238" cy="85" r="5" fill="#0a0a14"/></g>
      ${motion() === "still" ? `<path d="M232 80l12 6-12 6 3-6z" fill="#e9fbff"/>` : `<path d="M-8-6L10 0-8 6-4 0z" fill="#e9fbff"><animateMotion dur="2.4s" begin=".6s" fill="freeze" rotate="auto" path="M92 160Q150 10 238 86"/></path>`}
      <g class="pop" style="animation-delay:2.9s"><rect x="186" y="196" width="112" height="28" rx="14" fill="#e9fbff"/>${T(202, 214, "Worldwide via DHL", 'font-size="11" fill="#0a0a14"')}</g></svg>`
  ];
  function render(dir) {
    const st = steps[k];
    $("#storyArt").innerHTML = art[k]();
    $("#sNum").textContent = `Step ${k + 1} of ${steps.length}`; $("#sTitle").textContent = st.t; $("#sBody").textContent = st.b;
    const mail = DATA.settings.email || MAIL;
    $("#sCta").innerHTML = k === steps.length - 1 ? `<a class="btn btn-light" data-order href="${esc(chatUrl())}" target="_blank" rel="noopener">Chat with us</a><a class="btn btn-ghost" href="mailto:${esc(mail)}">Email us</a>` : k === 0 ? `<a class="btn btn-ghost" data-order href="${esc(chatUrl())}" target="_blank" rel="noopener">Open the chat</a>` : "";
    const tx = $("#storyText"); tx.classList.remove("swap"); void tx.offsetWidth; tx.classList.add("swap");
    $("#storyBars").innerHTML = steps.map((_, j) => `<i class="${j < k ? "done" : j === k ? "on" : ""}"></i>`).join("");
    $("#storyBars").style.setProperty("--dur", DUR + "ms");
    schedule(DUR);
  }
  function schedule(ms) { clearTimeout(timer); if (dlg.classList.contains("manual") || k === steps.length - 1) return; started = performance.now(); left = ms; timer = setTimeout(() => go(k + 1), ms); }
  function go(j) { if (j < 0 || j >= steps.length) { if (j >= steps.length) return; j = 0; } k = j; render(); }
  function open(start = 0) {
    steps = STEPS(); k = start; dlg.classList.toggle("manual", motion() === "still");
    if (!dlg.open) dlg.showModal(); render(); Carousel.pause();
  }
  dlg.addEventListener("close", () => { clearTimeout(timer); Carousel.resume(); });
  dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest("[data-close]")) dlg.close(); });
  $("#sPrev").onclick = () => go(Math.max(0, k - 1)); $("#sNext").onclick = () => k < steps.length - 1 ? go(k + 1) : null;
  dlg.addEventListener("keydown", e => { if (e.key === "ArrowRight") go(Math.min(k + 1, steps.length - 1)); if (e.key === "ArrowLeft") go(Math.max(0, k - 1)); });
  // hold to pause, swipe to move
  let px = null, py = 0, t0 = 0;
  card.addEventListener("pointerdown", e => { if (e.target.closest("a,.story-close")) return; px = e.clientX; py = e.clientY; t0 = performance.now(); clearTimeout(timer); left = Math.max(400, left - (performance.now() - started)); dlg.classList.add("paused"); });
  const release = e => {
    if (px == null) return; const dx = e.clientX - px, dy = e.clientY - py, held = performance.now() - t0; px = null; dlg.classList.remove("paused");
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { e.preventDefault(); go(dx < 0 ? Math.min(k + 1, steps.length - 1) : Math.max(0, k - 1)); }
    else if (held > 300) schedule(left);
  };
  card.addEventListener("pointerup", release); card.addEventListener("pointercancel", release);
  document.addEventListener("click", e => { const b = e.target.closest("[data-story]"); if (!b) return; e.preventDefault(); if ($("#viewer").open) $("#viewer").close(); links.classList.remove("open"); open(0); });
  return { open };
})();

/* ---------------- nav, tab bar, reveal ---------------- */
const nav = $("#nav"), menuBtn = $("#menuBtn"), links = $("#links");
menuBtn.onclick = () => { const o = links.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", o); };
links.addEventListener("click", e => { if (e.target.closest("a")) { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); } });
let sbRaf = 0; const sb = $("#scrollbar");
addEventListener("scroll", () => { nav.classList.toggle("solid", scrollY > 20); if (!sbRaf) sbRaf = requestAnimationFrame(() => { sbRaf = 0; const h = document.documentElement.scrollHeight - innerHeight; sb.style.transform = `scaleX(${h > 0 ? (scrollY / h).toFixed(4) : 0})`; }); }, { passive: true });
if ("IntersectionObserver" in window) {
  const secIO = new IntersectionObserver(es => es.forEach(x => {
    if (!x.isIntersecting) return; const id = x.target.id;
    $$(".links a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
    $$(".tabbar a[data-sec]").forEach(a => a.classList.toggle("active", a.dataset.sec === id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["top", "featured", "showroom", "studio", "designs", "prices", "affiliate", "timeframes", "how", "about", "faq"].forEach(id => { const el = document.getElementById(id); el && secIO.observe(el); });
  const rIO = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); rIO.unobserve(x.target); } }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
  $$(".rv").forEach(el => { const sib = [...el.parentElement.children].filter(c => c.classList.contains("rv")); const j = sib.indexOf(el); if (j > 0) el.style.setProperty("--d", Math.min(j, 5) * .07 + "s"); rIO.observe(el); });
} else $$(".rv").forEach(el => el.classList.add("in"));
$("#year").textContent = new Date().getFullYear();

/* ---------------- light motes drifting out of the rift (phones get fewer) ---------------- */
(function motes() {
  const cvs = $("#motes"), ctx = cvs.getContext("2d"); if (!ctx) return;
  let W = 0, H = 0, ps = [], on = true, raf = 0;
  const target = () => motion() !== "full" ? 0 : innerWidth < 700 ? 14 : 30;
  function size() { const d = 1; W = cvs.clientWidth; H = cvs.clientHeight; cvs.width = W * d; cvs.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); }
  function frame() {
    raf = 0; if (!on || document.hidden) return;
    const t = target(); if (!t) { ctx.clearRect(0, 0, W, H); return; }
    while (ps.length < t) { const dir = Math.random() < .5 ? -1 : 1; ps.push({ x: W / 2 + (Math.random() - .5) * 16, y: Math.random() * H, vx: dir * (.12 + Math.random() * .7), vy: -.05 - Math.random() * .3, l: 0, m: 200 + Math.random() * 260, r: .6 + Math.random() * 1.5, c: Math.random() < .6 ? "233,251,255" : Math.random() < .5 ? "127,227,255" : "154,123,255" }); }
    ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = "lighter";
    for (let j = ps.length - 1; j >= 0; j--) { const p = ps[j]; p.l++; p.x += p.vx; p.y += p.vy; if (p.l > p.m) { ps.splice(j, 1); continue; } const a = Math.sin(Math.PI * p.l / p.m) * .85; ctx.fillStyle = `rgba(${p.c},${a.toFixed(3)})`; ctx.fillRect(p.x, p.y, p.r * 1.6, p.r * 1.6); }
    ctx.globalCompositeOperation = "source-over"; raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  size(); addEventListener("resize", size);
  if ("IntersectionObserver" in window) new IntersectionObserver(es => { on = es[0].isIntersecting; kick(); }).observe($(".hero-pin"));
  document.addEventListener("visibilitychange", kick); kick();
})();

Rift.init();
matchMedia("(prefers-reduced-motion: reduce)").addEventListener?.("change", e => { root.dataset.motion = e.matches ? "still" : "full"; });
load();
})();
