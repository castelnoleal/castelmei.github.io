/* CastelMei site script. Content comes from data/catalog.json (edited through /admin). */
(() => {
"use strict";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
let tier = root.dataset.motion;                       // full | lite | still
let DATA = { settings: {}, categories: [], products: [], designs: [] };
const FB_DEFAULT = "https://www.facebook.com/PixelateOfficial";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const peso = n => "₱" + Number(n).toLocaleString("en-PH");
const priceText = p => !Number(p.price) ? "Quote on request" : (p.status === "Custom" ? "From " : "") + peso(p.price);

/* ---------- motion tier: re-evaluate on resize / setting changes ---------- */
function computeTier() {
  const m = q => matchMedia(q).matches, n = navigator, c = n.connection || {};
  const weak = (n.hardwareConcurrency || 8) <= 4 || (n.deviceMemory || 8) <= 4 || c.saveData;
  return m("(prefers-reduced-motion: reduce)") ? "still" : (m("(pointer: coarse)") || innerWidth < 820 || weak) ? "lite" : "full";
}

/* ---------- toast + clipboard + Facebook ordering ---------- */
let toastT;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 3800); }
function copy(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(() => true, () => fallback());
  return Promise.resolve(fallback());
  function fallback() { try { const a = document.createElement("textarea"); a.value = text; a.setAttribute("readonly", ""); a.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(a); a.select(); const ok = document.execCommand("copy"); a.remove(); return ok; } catch (e) { return false; } }
}
function orderMessage(el) {
  const kind = el.dataset.msg, name = el.dataset.name, price = el.dataset.price;
  if (kind === "quote") return "Hi Pixelate Official! I'd like a quote for a custom CastelMei order.\n\nProduct:\nSize:\nQuantity:\nArtwork: (attaching / please design it)\nOptions (zones, edge, thickness):\nNeeded by:\nDelivery: (J&T / LBC / meet-up), my city:";
  if (kind === "design") return `Hi Pixelate Official! I'd like the "${name}" design from CastelMei on:\n(playmat / sleeves / deck box)\n\nQuantity:\nDelivery: (J&T / LBC / meet-up), my city:`;
  if (name) return `Hi Pixelate Official! I'd like to order from CastelMei:\n\n${name}${price ? " (" + price + ")" : ""}\nQuantity: 1\nDelivery: (J&T / LBC / meet-up), my city:`;
  return "Hi Pixelate Official! I'd like to order from CastelMei.";
}
document.addEventListener("click", e => {
  const a = e.target.closest("[data-order]"); if (!a) return;
  a.href = DATA.settings.facebook || FB_DEFAULT;
  copy(orderMessage(a)).then(ok => toast(ok ? "Order message copied. Paste it in Messenger on Pixelate Official." : "Opening Pixelate Official on Facebook."));
});

/* ---------- data ---------- */
async function load() {
  try {
    const r = await fetch("data/catalog.json?v=" + Date.now(), { cache: "no-store" });
    if (!r.ok) throw new Error(r.status);
    DATA = await r.json();
  } catch (e) {
    $("#grid").innerHTML = `<p class="empty">Products couldn't load. Refresh the page, or browse them on <a class="text-link" href="${FB_DEFAULT}" target="_blank" rel="noopener">our Facebook page</a>.</p>`;
  }
  DATA.products = (DATA.products || []).filter(p => !p.hidden);
  DATA.designs = (DATA.designs || []).filter(d => !d.hidden);
  applySettings(); renderChips(); renderGrid(); renderRail(); Rift.setSlides(DATA.designs);
  const m = location.hash.match(/^#p-(.+)$/); if (m) openProduct(decodeURIComponent(m[1]));
}
function applySettings() {
  const s = DATA.settings || {}, pol = s.policies || {};
  $$("[data-p]").forEach(el => { if (pol[el.dataset.p]) el.textContent = pol[el.dataset.p]; });
  if (s.announcement) { const a = $("#announce"); a.textContent = s.announcement; a.hidden = false; }
  if (s.deviantart) $("#daLink").href = $("#daLink2").href = s.deviantart;
  if (s.partner) $("#partnerLink").href = $("#partnerLink2").href = s.partner;
  if (s.facebook) $("#fbLink").href = s.facebook;
}

/* ---------- products ---------- */
let cat = "All", query = "";
function renderChips() {
  const cats = ["All", ...(DATA.categories || []).filter(c => DATA.products.some(p => p.category === c))];
  $("#chips").innerHTML = cats.map(c => `<button class="chip" role="tab" aria-selected="${c === cat}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
}
function renderGrid() {
  const q = query.trim().toLowerCase();
  const list = DATA.products.filter(p => (cat === "All" || p.category === cat) && (!q || (p.name + " " + p.summary + " " + p.category).toLowerCase().includes(q)));
  $("#grid").innerHTML = list.map((p, i) => {
    const img = (p.images && p.images[0]) || {};
    return `<article class="card" style="--i:${i}" data-cat="${esc(p.category)}" data-id="${esc(p.id)}" tabindex="0" role="button" aria-label="${esc(p.name)}, ${esc(priceText(p))}. View details">
      <div class="media">${p.status ? `<span class="pill" data-s="${esc(p.status)}">${esc(p.status)}</span>` : ""}<img src="${esc(img.thumb || img.src || "")}" alt="" loading="lazy" decoding="async"></div>
      <div class="body"><h3>${esc(p.name)}</h3><p class="sum">${esc(p.summary)}</p>
      <div class="row"><span class="price">${esc(priceText(p))}</span><span class="more" aria-hidden="true">Details</span></div></div></article>`;
  }).join("");
  $("#empty").hidden = list.length > 0 || !DATA.products.length;
}
$("#chips").addEventListener("click", e => { const b = e.target.closest("[data-cat]"); if (!b) return; cat = b.dataset.cat; renderChips(); renderGrid(); });
$("#search").addEventListener("input", e => { query = e.target.value; renderGrid(); });
$("#grid").addEventListener("click", e => { const c = e.target.closest(".card"); if (c) openProduct(c.dataset.id); });
$("#grid").addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("card")) { e.preventDefault(); openProduct(e.target.dataset.id); } });

function openProduct(id) {
  const p = DATA.products.find(x => x.id === id); if (!p) return;
  const imgs = p.images || [];
  const setImg = i => { $("#pdImg").src = imgs[i]?.src || ""; $$("#pdThumbs button").forEach((b, j) => b.setAttribute("aria-current", j === i)); };
  $("#pdCat").textContent = p.category; $("#pdName").textContent = p.name;
  $("#pdPrice").textContent = priceText(p);
  const st = $("#pdStatus"); st.textContent = p.status || ""; st.dataset.s = p.status || ""; st.hidden = !p.status;
  $("#pdSummary").textContent = [p.summary, p.description].filter(Boolean).join(" ");
  $("#pdSpecs").innerHTML = (p.specs || []).map(s => `<li>${esc(s)}</li>`).join("");
  $("#pdThumbs").innerHTML = imgs.length > 1 ? imgs.map((im, i) => `<button data-i="${i}" aria-label="Image ${i + 1}"><img src="${esc(im.thumb || im.src)}" alt=""></button>`).join("") : "";
  $("#pdThumbs").onclick = e => { const b = e.target.closest("[data-i]"); if (b) setImg(+b.dataset.i); };
  $("#pdImg").alt = p.name; setImg(0);
  const o = $("#pdOrder"); o.dataset.name = p.name; o.dataset.price = priceText(p);
  history.replaceState(null, "", "#p-" + encodeURIComponent(p.id));
  $("#productDlg").showModal();
}
$("#productDlg").addEventListener("close", () => { if (location.hash.startsWith("#p-")) history.replaceState(null, "", location.pathname + location.search); });

/* ---------- designs ---------- */
function renderRail() {
  $("#rail").innerHTML = DATA.designs.map((d, i) => `<button class="design" data-i="${i}" aria-label="View ${esc(d.title)}"><figure><div class="frame"><img src="${esc(d.thumb || d.image)}" alt="${esc(d.title)}" loading="lazy" decoding="async"></div><figcaption><b>${esc(d.title)}</b><span>${esc(d.note || "")}</span></figcaption></figure></button>`).join("");
}
$("#rail").addEventListener("click", e => {
  const b = e.target.closest(".design"); if (!b) return; const d = DATA.designs[b.dataset.i];
  $("#vName").textContent = d.title; $("#vImg").src = d.image; $("#vImg").alt = d.title;
  const o = $("#vOrder"); o.dataset.msg = "design"; o.dataset.name = d.title;
  $("#viewDlg").showModal();
});
const railStep = dir => { const r = $("#rail"), card = r.querySelector(".design"); r.scrollBy({ left: dir * ((card?.offsetWidth || 400) + 18), behavior: tier === "still" ? "auto" : "smooth" }); };
$("#railPrev").onclick = () => railStep(-1); $("#railNext").onclick = () => railStep(1);
$("#rail").addEventListener("keydown", e => { if (e.key === "ArrowRight") { e.preventDefault(); railStep(1); } if (e.key === "ArrowLeft") { e.preventDefault(); railStep(-1); } });

/* ---------- dialogs ---------- */
$$("dialog").forEach(d => {
  d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-close]")) d.close(); });
});

/* ---------- nav ---------- */
const nav = $("#nav"), menuBtn = $("#menuBtn"), links = $("#links");
menuBtn.onclick = () => { const o = links.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", o); };
links.addEventListener("click", e => { if (e.target.closest("a")) { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); } });
addEventListener("scroll", () => nav.classList.toggle("solid", scrollY > 30), { passive: true });
if ("IntersectionObserver" in window) {
  const navIO = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) $$(".links a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + x.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
  ["products", "designs", "custom", "quality", "faq"].forEach(id => navIO.observe(document.getElementById(id)));
}

/* ---------- reveal on scroll (style depends on tier, set in CSS) ---------- */
const revealIO = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); revealIO.unobserve(x.target); } }), { threshold: .12, rootMargin: "0px 0px -6% 0px" }) : null;
$$(".rv,.fissure").forEach((el, i) => { if (!el.style.getPropertyValue("--d") && el.parentElement) { const sib = [...el.parentElement.children].filter(c => c.classList.contains("rv")); const k = sib.indexOf(el); if (k > 0) el.style.setProperty("--d", Math.min(k, 5) * 0.07 + "s"); } revealIO ? revealIO.observe(el) : el.classList.add("in"); });

$("#year").textContent = new Date().getFullYear();

/* =====================================================================
   THE RIFT — a jagged tear in the hero; the art lives "beyond" it.
   full: draws in, opens, breathes, reacts to the pointer, widens as you
         scroll until you pass through, light motes drift out (canvas).
   lite: draws and opens once, then stays still (no loop, no canvas).
   still: shown open, no animation, no auto-advancing slideshow.
   ===================================================================== */
const Rift = (() => {
  const stage = $(".hero-stage"), hero = $(".hero"), beyond = $("#beyond"), copyEl = $("#heroCopy");
  const glow = $("#edgeGlow"), core = $("#edgeCore"), branch = $("#edgeBranch"), spill = $("#spill");
  const cvs = $("#motes"), ctx = cvs.getContext("2d");
  let W = 0, H = 0, cx = 0, pts = [], wOpen = 50, openT = 0, mx = -1e4, my = 0, scrollP = 0;
  let running = false, visible = true, raf = 0, start = performance.now(), slides = [], slideI = 0, slideTimer = 0;
  const motes = [];
  const inner = document.createElement("div"); inner.className = "bi"; beyond.appendChild(inner);

  function rng(seed) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function geometry() {
    const r = stage.getBoundingClientRect(); W = r.width; H = r.height;
    const mobile = W < 820; cx = W * (mobile ? .5 : .68); wOpen = mobile ? 44 : 52;
    stage.style.setProperty("--cx", (cx / W * 100) + "%");
    const R = rng(20211), n = mobile ? 14 : 18, amp = W * (mobile ? .07 : .045);
    pts = [];
    for (let i = 0; i <= n; i++) {
      const y = -30 + (H + 60) * i / n;
      const x = cx + (R() - .5) * 2 * amp + Math.sin(i * .9) * W * .008;
      pts.push({ x, y, k: .4 + .6 * R() });
    }
    // small side fissures
    let b = "";
    [3, 6, 10, 13].forEach((i, j) => {
      const p = pts[Math.min(i, pts.length - 1)], dir = j % 2 ? 1 : -1; let x = p.x, y = p.y; b += `M${x.toFixed(1)} ${y.toFixed(1)}`;
      for (let s = 0; s < 3; s++) { x += dir * (14 + R() * 30); y += (R() - .4) * 26; b += `L${x.toFixed(1)} ${y.toFixed(1)}`; }
    });
    branch.setAttribute("d", b);
    if (cvs.width !== Math.round(W * dpr())) { cvs.width = Math.round(W * dpr()); cvs.height = Math.round(H * dpr()); }
  }
  const dpr = () => Math.min(devicePixelRatio || 1, 1.5);
  function shape(w) {
    const L = [], Rr = [];
    for (const p of pts) { const d = w * p.k; L.push([p.x - d, p.y]); Rr.push([p.x + d, p.y]); }
    const f = a => a.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`);
    beyond.style.clipPath = `polygon(${f(L).join(",")},${f(Rr.reverse()).join(",")})`;
    const pd = a => "M" + a.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");
    const d = pd(L) + pd(Rr); glow.setAttribute("d", d); core.setAttribute("d", d);
    spill.style.setProperty("--spill", Math.min(1, .25 + w / 90).toFixed(2));
  }
  const ease = t => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);
  function drawIn(dur) {
    // stroke "tears" downward before opening
    [core, glow, branch].forEach(p => { const len = p.getTotalLength ? p.getTotalLength() || 3000 : 3000; p.style.transition = "none"; p.style.strokeDasharray = len; p.style.strokeDashoffset = len; p.getBoundingClientRect(); p.style.transition = `stroke-dashoffset ${dur}ms cubic-bezier(.6,.05,.3,1)`; p.style.strokeDashoffset = 0; });
    setTimeout(() => [core, glow, branch].forEach(p => { p.style.strokeDasharray = ""; p.style.strokeDashoffset = ""; p.style.transition = ""; }), dur + 60);
  }

  /* full tier loop */
  function frame(now) {
    raf = 0; if (!running || !visible || document.hidden) return;
    const t = (now - start) / 1000;
    const o = ease((t - .9) / 1.5);                        // opening after the tear draws
    const breath = Math.sin(t * 1.2) * 2.5 * o;
    const near = Math.max(0, 1 - Math.abs(mx - cx) / (W * .35)) * 16 * o;
    const sc = Math.pow(scrollP, 1.7) * W * .8;
    const w = wOpen * o + breath + near + sc;
    shape(Math.max(0, w));
    copyEl.style.opacity = (1 - scrollP * 1.8).toFixed(3);
    copyEl.style.transform = `translateY(${(-scrollP * 40).toFixed(1)}px)`;
    if (mx > -1e3) inner.style.transform = `translate(${((cx - mx) / W * 14).toFixed(1)}px,${((H / 2 - my) / H * 10).toFixed(1)}px)`;
    drawMotes(o, w);
    raf = requestAnimationFrame(frame);
  }
  function drawMotes(o, w) {
    const d = dpr(); ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, W, H);
    if (o <= 0) return;
    const target = 70;
    while (motes.length < target * o) {
      const i = Math.floor(Math.random() * (pts.length - 1)), a = pts[i], b = pts[i + 1], f = Math.random();
      const dir = Math.random() < .5 ? -1 : 1;
      motes.push({ x: a.x + (b.x - a.x) * f + dir * w * .3, y: a.y + (b.y - a.y) * f, vx: dir * (.15 + Math.random() * .9), vy: -.05 - Math.random() * .35, life: 0, max: 180 + Math.random() * 220, r: .6 + Math.random() * 1.6, c: Math.random() < .6 ? "233,251,255" : Math.random() < .5 ? "127,227,255" : "154,123,255" });
    }
    ctx.globalCompositeOperation = "lighter";
    for (let i = motes.length - 1; i >= 0; i--) {
      const m = motes[i]; m.life++; m.x += m.vx; m.y += m.vy; m.vx *= .997;
      const a = Math.sin(Math.PI * m.life / m.max) * .9;
      if (m.life >= m.max) { motes.splice(i, 1); continue; }
      ctx.fillStyle = `rgba(${m.c},${a.toFixed(3)})`; ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, 6.283); ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
  }
  function kick() { if (running && visible && !raf) raf = requestAnimationFrame(frame); }

  /* lite tier: one short opening tween, then idle */
  function openOnce() {
    const t0 = performance.now(), dur = 1300, delay = 700;
    const step = now => { const k = ease((now - t0 - delay) / dur); shape(wOpen * k); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  function onScroll() {
    if (tier !== "full") return;
    const range = hero.offsetHeight - H; scrollP = range > 0 ? Math.min(Math.max(scrollY / range, 0), 1) : 0; kick();
  }

  function setSlides(list) {
    slides = (list || []).filter(d => d.image);
    inner.innerHTML = slides.map((d, i) => `<img src="${esc(d.image)}" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">`).join("");
    slideI = -1; show(0);
  }
  function show(i) {
    if (!slides.length) return;
    const imgs = inner.children; if (slideI >= 0) imgs[slideI]?.classList.remove("on");
    slideI = (i + slides.length) % slides.length; const im = imgs[slideI]; void im.offsetWidth; im.classList.add("on");
    $("#nowName").textContent = "Now showing: " + slides[slideI].title;
    clearTimeout(slideTimer);
    if (tier !== "still") slideTimer = setTimeout(() => show(slideI + 1), tier === "full" ? 6500 : 7500);
  }

  function apply() {
    geometry(); running = tier === "full";
    cvs.style.display = running ? "" : "none";
    copyEl.style.opacity = ""; copyEl.style.transform = ""; inner.style.transform = "";
    if (tier === "full") { onScroll(); kick(); }
    else shape(wOpen);
  }
  function init() {
    geometry();
    if (tier === "full") { running = true; drawIn(1100); start = performance.now(); onScroll(); kick(); }
    else if (tier === "lite") { cvs.style.display = "none"; drawIn(900); openOnce(); }
    else { cvs.style.display = "none"; shape(wOpen); }
    if ("IntersectionObserver" in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; kick(); }).observe(hero);
    document.addEventListener("visibilitychange", kick);
    addEventListener("scroll", onScroll, { passive: true });
    stage.addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; const r = stage.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
    stage.addEventListener("pointerleave", () => { mx = -1e4; inner.style.transform = ""; });
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { const nt = computeTier(); if (nt !== tier) { tier = nt; root.dataset.motion = nt; } apply(); }, 150); });
    matchMedia("(prefers-reduced-motion: reduce)").addEventListener?.("change", () => { tier = computeTier(); root.dataset.motion = tier; apply(); show(slideI); });
  }
  return { init, setSlides };
})();

Rift.init();
load();
})();
