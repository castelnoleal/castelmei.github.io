# Bolder skins: Sakura Breeze, Golden Tower (lantern key) and Ribbon Pop (bow key).
# exec()'d by make_themes.py; overrides/extends EXTRA_CSS. All artwork here is original.
from urllib.parse import quote
def U(svg): return 'url("data:image/svg+xml,' + quote(svg, safe="") + '")'
def J(svg): return "data:image/svg+xml," + quote(svg, safe="")

# ---------- shared particle engine (bigger, more visible motion) ----------
FX_JS = r'''<script>(function(C){
  if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  function go(){
    var box=document.createElement("div"); box.id="mfxBox"; box.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:38;overflow:hidden";
    document.body.appendChild(box);
    (C.decor||[]).forEach(function(d){ var e=document.createElement("div"); e.className="mfx-decor "+(d.cls||""); e.style.cssText="position:fixed;pointer-events:none;z-index:"+(d.z||37)+";background:url('"+d.img+"') no-repeat center/contain;"+d.css; document.body.appendChild(e); });
    function rnd(a,b){ return a+Math.random()*(b-a); }
    function make(kind){
      var k=C.kinds[kind], img=k.imgs[Math.floor(Math.random()*k.imgs.length)], size=rnd(k.min,k.max), W=innerWidth, H=innerHeight;
      var o=document.createElement("div"), i=document.createElement("div");
      o.style.cssText="position:absolute;left:0;top:0;width:"+size+"px;height:"+size+"px";
      i.style.cssText="width:100%;height:100%;background:url('"+img+"') no-repeat center/contain;"+(k.glow?"filter:drop-shadow(0 0 "+(size/3)+"px "+k.glow+")":"");
      o.appendChild(i); box.appendChild(o);
      var dur=rnd(k.dmin,k.dmax)*1000, x0,y0,x1,y1, sway=rnd(40,140)*(Math.random()<.5?-1:1);
      if(k.mode==="fall"){ x0=rnd(-40,W); y0=-size-20; x1=x0+rnd(-200,260); y1=H+size+20; }
      else if(k.mode==="rise"){ x0=rnd(0,W-size); y0=H+size; x1=x0+rnd(-160,160); y1=-size*2; }
      else { x0=-size-30; y0=rnd(H*.15,H*.9); x1=W+size+30; y1=y0+rnd(-220,120); }
      var steps=[]; for(var s=0;s<=8;s++){ var t=s/8, x=x0+(x1-x0)*t+Math.sin(t*Math.PI*(k.mode==="slide"?3:2))*sway*(k.mode==="rise"?.5:1), y=y0+(y1-y0)*t+(k.mode==="slide"?Math.sin(t*Math.PI*2)*40:0);
        steps.push({transform:"translate("+x+"px,"+y+"px)",opacity:(s===0||s===8)?0:(k.op||1)}); }
      o.animate(steps,{duration:dur,easing:"linear",fill:"forwards"});
      if(k.spin) i.animate([{transform:"rotate(0) scale(1)"},{transform:"rotate("+(k.spin*(Math.random()<.5?-1:1))+"deg) scale("+(k.mode==="fall"?.8:1)+")"}],{duration:dur,easing:"linear",fill:"forwards"});
      if(k.wobble) i.animate([{transform:"rotate(-12deg)"},{transform:"rotate(12deg)"}],{duration:rnd(900,1600),direction:"alternate",iterations:Infinity,easing:"ease-in-out"});
      if(k.flicker) i.animate([{opacity:.75},{opacity:1}],{duration:rnd(500,1100),direction:"alternate",iterations:Infinity});
      setTimeout(function(){ o.remove(); },dur+200);
    }
    Object.keys(C.kinds).forEach(function(kind){ var k=C.kinds[kind];
      for(var n=0;n<(k.start||0);n++) setTimeout(function(){ make(kind); },n*500);
      setInterval(function(){ if(document.hidden) return; if(box.childNodes.length<(C.max||30)) make(kind); },k.every);
      if(k.burst) setInterval(function(){ if(document.hidden) return; for(var b=0;b<k.burst;b++) setTimeout(function(){ make(kind); },b*180); },k.burstEvery||20000);
    });
  }
  if(document.body) go(); else document.addEventListener("DOMContentLoaded",go);
})(CFG_JSON);</script>'''
import json as _json
def fx(cfg): return FX_JS.replace("CFG_JSON", _json.dumps(cfg))

# ================= SAKURA BREEZE =================
def blossom(fill="#fbcfe8", edge="#f472b6", core="#fde68a"):
    import math
    p = "".join('<path transform="rotate(%d 50 50)" d="M50 50 C38 38 36 20 44 10 L50 17 L56 10 C64 20 62 38 50 50 Z" fill="%s" stroke="%s" stroke-width="2"/>' % (a, fill, edge) for a in (0, 72, 144, 216, 288))
    s = "".join('<line x1="50" y1="50" x2="%.1f" y2="%.1f" stroke="#db2777" stroke-width="1.6"/><circle cx="%.1f" cy="%.1f" r="2.2" fill="#be185d"/>' % (50+15*math.cos(math.radians(a)), 50+15*math.sin(math.radians(a)), 50+15*math.cos(math.radians(a)), 50+15*math.sin(math.radians(a))) for a in (18, 90, 162, 234, 306))
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' + p + '<circle cx="50" cy="50" r="8" fill="%s"/>' % core + s + '</svg>'
PETAL = lambda c1, c2: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 50"><defs><radialGradient id="g" cx="35%" cy="35%"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></radialGradient></defs><path d="M30 46 C10 40 2 22 10 8 C18 0 26 6 30 12 C34 6 42 0 50 8 C58 22 50 40 30 46 Z" fill="url(#g)"/><path d="M30 44 C30 34 30 24 30 14" stroke="' + c2 + '" stroke-width="1.2" opacity=".5"/></svg>'
def branch(flip=False):
    b = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300">'
         '<path d="M0 30 C90 40 150 70 210 120 C260 160 300 200 360 230" stroke="#6b3a2a" stroke-width="12" fill="none" stroke-linecap="round"/>'
         '<path d="M120 55 C150 20 190 10 230 14 M210 120 C230 80 270 66 310 70 M290 190 C300 240 330 270 370 280" stroke="#6b3a2a" stroke-width="6" fill="none" stroke-linecap="round"/>')
    import random
    r = random.Random(4)
    for (x, y, s) in [(60,38,30),(110,50,24),(150,30,28),(200,18,26),(232,16,20),(190,105,30),(250,78,26),(300,72,24),(240,150,30),(300,195,28),(330,250,24),(370,276,26),(355,228,22),(95,70,18),(275,120,20)]:
        b += '<g transform="translate(%d %d) scale(%.2f)">' % (x - s/2, y - s/2, s/100) + blossom()[blossom().index('>')+1:-6] + '</g>'
    for (x, y) in [(170,40),(260,100),(320,215),(80,60)]:
        b += '<ellipse cx="%d" cy="%d" rx="9" ry="5" fill="#86b06a" transform="rotate(%d %d %d)"/>' % (x, y, r.randint(0, 180), x, y)
    b += '</svg>'
    return b
SAK_BL = J(blossom()); SAK_BL2 = J(blossom("#fde2ec", "#f9a8d4", "#fff1a8"))
SAK_P1 = J(PETAL("#fbcfe8", "#f472b6")); SAK_P2 = J(PETAL("#fde2ec", "#f9a8d4")); SAK_P3 = J(PETAL("#fecdd3", "#fb7185"))
SAK_BRANCH = J(branch())
EXTRA_CSS["sakura"] = """<style id="mei-skin-sakura">
/* Sakura Breeze: blossom palette, petal-shaped controls, big drifting petals & blossoms, corner branches, gusts */
body{font-family:"Quicksand","Nunito","Segoe UI Rounded","Segoe UI",system-ui,sans-serif!important;background:
  radial-gradient(circle at 12% 18%,rgba(251,207,232,.55) 0 120px,transparent 260px),radial-gradient(circle at 88% 85%,rgba(253,226,236,.7) 0 140px,transparent 300px),
  linear-gradient(170deg,#fff1f6,#fde4ee 50%,#fbdbe8)!important}
#meiRight,.bg-slate-50{background:rgba(255,245,248,.92)!important}
.rounded-2xl,.shadow-lg{box-shadow:0 18px 50px rgba(219,39,119,.18),0 0 0 3px rgba(249,168,212,.55)!important}
#meiHeader{background:linear-gradient(120deg,#831843,#be185d 35%,#ec4899 70%,#f9a8d4)!important;position:relative;overflow:hidden;box-shadow:inset 0 -6px 0 rgba(131,24,67,.25)}
#meiHeader::before{content:"";position:absolute;right:-30px;top:-40px;width:420px;height:200px;pointer-events:none;background:""" + U(branch()) + """ no-repeat right top/contain;transform-origin:100% 0;animation:skSway 6s ease-in-out infinite;filter:drop-shadow(0 4px 6px rgba(80,10,40,.25))}
#meiHeader::after{content:"";position:absolute;left:0;right:0;bottom:0;height:16px;background:""" + U('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 16"><g transform="translate(14 8) scale(.16)">' + blossom()[blossom().index('>')+1:-6] + '</g><g transform="translate(40 8) scale(.12)">' + blossom("#fde2ec","#f9a8d4")[blossom().index('>')+1:-6] + '</g></svg>') + """ repeat-x;background-size:60px 16px;animation:skSlideRow 14s linear infinite;opacity:.95}
@keyframes skSlideRow{to{background-position:60px 0}}
@keyframes skSway{0%,100%{transform:rotate(0)}50%{transform:rotate(-4deg)}}
#meiHeader h1,#meiHeader .text-2xl,#meiHeader .text-xl{text-shadow:0 2px 0 rgba(131,24,67,.35),0 0 18px rgba(253,226,236,.7)}
.inp,input:not([type=checkbox]):not([type=radio]),select,textarea{border-radius:18px 5px 18px 5px!important;border:2px solid #f9c6dc!important;background:#fffafc!important;transition:box-shadow .3s,border-color .3s,border-radius .4s!important}
.inp:focus,input:focus,select:focus,textarea:focus{border-color:#ec4899!important;border-radius:5px 18px 5px 18px!important;box-shadow:0 0 0 5px rgba(244,114,182,.25),0 0 22px rgba(244,114,182,.35)!important;outline:none}
#meiGenerate,button.rounded-lg,button.rounded,button.rounded-xl{position:relative;overflow:visible!important;border-radius:22px 6px 22px 6px!important;font-weight:800!important;box-shadow:0 5px 0 #be185d,0 10px 20px rgba(219,39,119,.28)!important;transition:transform .12s,box-shadow .12s,border-radius .4s!important}
#meiGenerate:hover,button.rounded-lg:hover,button.rounded:hover,button.rounded-xl:hover{border-radius:6px 22px 6px 22px!important;transform:translateY(-2px) rotate(-1deg)}
#meiGenerate:active,button.rounded-lg:active,button.rounded:active,button.rounded-xl:active{transform:translateY(4px)!important;box-shadow:0 1px 0 #be185d!important}
#meiGenerate::after,button.rounded-lg::after,button.rounded::after,button.rounded-xl::after{content:"";position:absolute;left:-12px;top:-12px;width:26px;height:26px;pointer-events:none;background:""" + U(blossom()) + """ no-repeat center/contain;animation:skSpin 9s linear infinite;filter:drop-shadow(0 2px 2px rgba(190,24,93,.3))}
@keyframes skSpin{to{transform:rotate(360deg)}}
#meiGenerate{background:linear-gradient(110deg,#be185d,#ec4899 40%,#fde2ec 50%,#ec4899 60%,#be185d)!important;background-size:260% 100%!important;color:#fff!important;font-size:17px!important;letter-spacing:.04em;animation:skShine 4s ease-in-out infinite}
@keyframes skShine{0%,100%{background-position:100% 0}50%{background-position:0 0}}
#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn{background:""" + U(blossom("#f9a8d4", "#db2777", "#fde68a")) + """ no-repeat center/120%,radial-gradient(circle,#fbcfe8,#ec4899)!important;color:#fff!important;text-shadow:0 1px 2px #831843;box-shadow:0 6px 16px rgba(219,39,119,.35)!important;animation:skFloat 4s ease-in-out infinite}
#meiHistoryBtn{animation-delay:-1.3s}#meiHelpBtn{animation-delay:-2.6s}
@keyframes skFloat{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-8px) rotate(14deg)}}
.mei-guide{background:#fff0f6!important;border:2px dashed #f472b6;border-radius:20px 5px 20px 5px!important}
.mei-section{color:#be185d!important}
.mfx-decor.br{animation:skSway2 7s ease-in-out infinite}
@keyframes skSway2{0%,100%{transform:rotate(0) scale(1)}50%{transform:rotate(3deg) scale(1.02)}}
::selection{background:#fbcfe8}
@media (prefers-reduced-motion:reduce){#meiHeader::before,#meiHeader::after,#meiGenerate,#meiGenerate::after,#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn,.mfx-decor{animation:none!important}}
</style>""" + fx({"max": 34,
  "decor": [{"img": SAK_BRANCH, "cls": "br", "css": "left:-40px;bottom:-30px;width:340px;height:240px;transform-origin:0 100%;opacity:.95;transform:scaleY(-1)"},
            {"img": SAK_BRANCH, "cls": "br", "css": "right:-50px;top:110px;width:300px;height:210px;transform-origin:100% 0;opacity:.85"}],
  "kinds": {"petal": {"mode": "fall", "imgs": [SAK_P1, SAK_P2, SAK_P3], "min": 20, "max": 38, "dmin": 9, "dmax": 15, "every": 700, "start": 10, "spin": 540, "op": .95},
            "bloom": {"mode": "fall", "imgs": [SAK_BL, SAK_BL2], "min": 30, "max": 52, "dmin": 11, "dmax": 17, "every": 3200, "start": 2, "spin": 300},
            "gust": {"mode": "slide", "imgs": [SAK_P1, SAK_P2, SAK_P3, SAK_BL], "min": 22, "max": 40, "dmin": 5, "dmax": 8, "every": 99999999, "burst": 14, "burstEvery": 15000, "spin": 720}}})

# ================= GOLDEN TOWER (Tangled-inspired, original) =================
def lantern_svg(glow="#fbbf24"):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 80"><defs><radialGradient id="g" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#fffbe0"/><stop offset=".5" stop-color="#fcd34d"/><stop offset="1" stop-color="#ea7a12"/></radialGradient></defs>'
            '<rect x="20" y="6" width="20" height="6" rx="2" fill="#6d28d9"/><rect x="20" y="70" width="20" height="5" rx="2" fill="#6d28d9"/>'
            '<path d="M18 12 H42 C52 24 52 58 42 70 H18 C8 58 8 24 18 12 Z" fill="url(#g)" stroke="#b45309" stroke-width="1.2"/>'
            '<path d="M30 12 V70 M23 13 C18 30 18 52 23 69 M37 13 C42 30 42 52 37 69" stroke="#b45309" stroke-width="1" opacity=".45" fill="none"/>'
            '<path d="M24 40 C26 34 34 34 36 40 C34 46 26 46 24 40 Z" fill="#fff" opacity=".55"/></svg>')
def flower_svg(c="#c084fc", core="#fde68a"):
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">' + "".join('<ellipse cx="20" cy="10" rx="6" ry="9" fill="%s" transform="rotate(%d 20 20)"/>' % (c, a) for a in (0, 60, 120, 180, 240, 300)) + '<circle cx="20" cy="20" r="5" fill="%s"/></svg>' % core
def braid_svg():
    s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 1000" preserveAspectRatio="none"><defs><linearGradient id="h" x1="0" x2="1"><stop offset="0" stop-color="#b7791f"/><stop offset=".5" stop-color="#fde68a"/><stop offset="1" stop-color="#d69e2e"/></linearGradient></defs>'
    for y in range(0, 1000, 36):
        s += '<path d="M30 %d C48 %d 48 %d 30 %d C12 %d 12 %d 30 %d Z" fill="url(#h)" stroke="#a16207" stroke-width="1.4"/>' % (y, y+6, y+30, y+36, y+30, y+6, y)
    for y in range(40, 1000, 110):
        for dx, c in ((-10, "#c084fc"), (11, "#f9a8d4"), (0, "#fde68a")):
            s += '<g transform="translate(%d %d) scale(.45)">' % (30+dx-9, y+ (dx*2)) + flower_svg(c)[flower_svg(c).index('>')+1:-6] + '</g>'
    return s + '</svg>'
LANT = J(lantern_svg()); FLW1 = J(flower_svg()); FLW2 = J(flower_svg("#f9a8d4")); FLW3 = J(flower_svg("#fde68a", "#f59e0b"))
STAR = J('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path d="M20 2 L24 16 L38 20 L24 24 L20 38 L16 24 L2 20 L16 16 Z" fill="#fff8d6"/></svg>')
EXTRA_CSS["lantern"] = """<style id="mei-skin-lantern">
/* Golden Tower: twilight purple & gold, a long flower-woven golden braid, glowing lanterns floating up */
body{font-family:"Nunito","Quicksand","Segoe UI Rounded","Segoe UI",system-ui,sans-serif!important;background:
  radial-gradient(ellipse at 50% 120%,rgba(251,191,36,.28),transparent 60%),linear-gradient(180deg,#2e1065 0,#4c1d95 18%,#a78bfa 48%,#ede4ff 70%)!important;background-attachment:fixed!important}
#meiRight,.bg-slate-50{background:rgba(250,247,255,.94)!important}
.rounded-2xl,.shadow-lg{box-shadow:0 20px 60px rgba(46,16,101,.35),0 0 0 3px rgba(245,185,66,.65)!important}
#meiHeader{background:""" + U('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 60">' + "".join('<circle cx="%d" cy="%d" r="%.1f" fill="#fff8d6" opacity="%.2f"/>' % (x, y, r, o) for x, y, r, o in [(12,10,1.2,.9),(40,30,.8,.7),(70,8,1,.8),(96,40,1.3,.6),(130,14,.9,.9),(160,34,1.1,.7),(186,12,.8,.8),(24,48,.9,.5),(150,52,.7,.6)]) + '</svg>') + """ repeat,linear-gradient(135deg,#1e0b46,#4c1d95 50%,#7c3aed)!important;background-size:200px 60px,auto!important;position:relative;overflow:hidden;padding-bottom:22px!important;animation:lnStars 40s linear infinite}
@keyframes lnStars{to{background-position:200px 0,0 0}}
#meiHeader::after{content:"";position:absolute;left:0;right:0;bottom:0;height:20px;background:""" + U('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 20"><path d="M0 10 C6 0 18 0 24 10 S42 20 48 10" stroke="#f5b942" stroke-width="5" fill="none"/><path d="M0 10 C6 20 18 20 24 10 S42 0 48 10" stroke="#fde68a" stroke-width="5" fill="none"/><circle cx="24" cy="10" r="3.4" fill="#c084fc"/></svg>') + """ repeat-x;background-size:48px 20px;animation:lnBraid 8s linear infinite;filter:drop-shadow(0 2px 3px rgba(0,0,0,.3))}
@keyframes lnBraid{to{background-position:48px 0}}
#meiHeader h1,#meiHeader .text-2xl,#meiHeader .text-xl{color:#fde68a!important;text-shadow:0 0 14px rgba(251,191,36,.8),0 2px 0 #4c1d95;animation:lnTitle 3.5s ease-in-out infinite}
@keyframes lnTitle{0%,100%{text-shadow:0 0 10px rgba(251,191,36,.6),0 2px 0 #4c1d95}50%{text-shadow:0 0 24px rgba(251,191,36,1),0 2px 0 #4c1d95}}
.inp,input:not([type=checkbox]):not([type=radio]),select,textarea{border-radius:14px!important;border:2px solid #d8c8fb!important;background:#fffdff!important;transition:box-shadow .3s,border-color .3s!important}
.inp:focus,input:focus,select:focus,textarea:focus{border-color:#f5b942!important;box-shadow:0 0 0 5px rgba(245,185,66,.3),0 0 22px rgba(251,191,36,.45)!important;outline:none}
#meiGenerate,button.rounded-lg,button.rounded,button.rounded-xl{position:relative;overflow:visible!important;border-radius:999px!important;font-weight:800!important;border:2px solid #f5b942!important;box-shadow:0 5px 0 #4c1d95,0 10px 22px rgba(76,29,149,.3)!important;transition:transform .12s,box-shadow .2s!important}
#meiGenerate:hover,button.rounded-lg:hover,button.rounded:hover,button.rounded-xl:hover{box-shadow:0 5px 0 #4c1d95,0 0 24px rgba(251,191,36,.7)!important;transform:translateY(-2px)}
#meiGenerate:active,button.rounded-lg:active,button.rounded:active,button.rounded-xl:active{transform:translateY(4px)!important;box-shadow:0 1px 0 #4c1d95!important}
#meiGenerate::after,button.rounded-lg::after,button.rounded-xl::after{content:"";position:absolute;right:-8px;top:-12px;width:24px;height:24px;pointer-events:none;background:""" + U(flower_svg()) + """ no-repeat center/contain;animation:lnBloom 3s ease-in-out infinite}
@keyframes lnBloom{0%,100%{transform:rotate(0) scale(1)}50%{transform:rotate(25deg) scale(1.25)}}
#meiGenerate{background:linear-gradient(110deg,#5b21b6,#8b5cf6 38%,#fde68a 50%,#8b5cf6 62%,#5b21b6)!important;background-size:260% 100%!important;color:#fff!important;font-size:17px!important;text-shadow:0 1px 0 rgba(30,11,70,.5);animation:lnGlow 4.5s ease-in-out infinite}
@keyframes lnGlow{0%,100%{background-position:100% 0}50%{background-position:0 0}}
#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn{background:radial-gradient(circle at 50% 45%,#fffbe0,#fcd34d 45%,#ea7a12)!important;color:#4c1d95!important;border:3px solid #6d28d9!important;box-shadow:0 0 24px 6px rgba(251,191,36,.6)!important;animation:lnSway 4s ease-in-out infinite}
#meiHistoryBtn{animation-delay:-1.3s}#meiHelpBtn{animation-delay:-2.6s}
@keyframes lnSway{0%,100%{transform:translateY(0) rotate(-6deg);box-shadow:0 0 18px 4px rgba(251,191,36,.5)}50%{transform:translateY(-8px) rotate(6deg);box-shadow:0 0 34px 10px rgba(251,191,36,.8)}}
.mei-guide{background:#f6f0ff!important;border:2px dashed #c4b5fd;border-radius:16px!important}
.mei-section{color:#7c3aed!important}
.mfx-decor.braid{animation:lnBraidSway 6s ease-in-out infinite;transform-origin:50% 0}
@keyframes lnBraidSway{0%,100%{transform:rotate(1.4deg)}50%{transform:rotate(-1.4deg)}}
::selection{background:#fde68a}
@media (prefers-reduced-motion:reduce){#meiHeader,#meiHeader::after,#meiHeader h1,#meiGenerate,#meiGenerate::after,#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn,.mfx-decor{animation:none!important}}
</style>""" + fx({"max": 30,
  "decor": [{"img": J(braid_svg()), "cls": "braid", "css": "right:-6px;top:-10px;width:34px;height:104vh;opacity:.97;filter:drop-shadow(0 4px 6px rgba(76,29,149,.35))"}],
  "kinds": {"lantern": {"mode": "rise", "imgs": [LANT], "min": 34, "max": 74, "dmin": 14, "dmax": 22, "every": 1500, "start": 6, "glow": "rgba(251,191,36,.9)", "flicker": True, "op": .95, "burst": 10, "burstEvery": 24000},
            "flower": {"mode": "fall", "imgs": [FLW1, FLW2, FLW3], "min": 18, "max": 30, "dmin": 10, "dmax": 15, "every": 2600, "start": 3, "spin": 360},
            "star": {"mode": "rise", "imgs": [STAR], "min": 10, "max": 20, "dmin": 6, "dmax": 10, "every": 1100, "glow": "rgba(255,248,214,.9)", "flicker": True, "op": .9}}})

# ================= RIBBON POP (Hello Kitty-inspired, original — no character) =================
def bow_svg(c="#ef4444", d="#b91c1c", dot="#fff"):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 64">'
            '<path d="M50 32 C38 10 10 2 6 18 C2 34 10 54 24 58 C36 61 46 46 50 32 Z" fill="%s" stroke="%s" stroke-width="3"/>' % (c, d) +
            '<path d="M50 32 C62 10 90 2 94 18 C98 34 90 54 76 58 C64 61 54 46 50 32 Z" fill="%s" stroke="%s" stroke-width="3"/>' % (c, d) +
            "".join('<circle cx="%d" cy="%d" r="3.2" fill="%s" opacity=".9"/>' % (x, y, dot) for x, y in [(20,22),(30,40),(16,40),(80,22),(70,40),(84,40),(26,30),(74,30)]) +
            '<ellipse cx="50" cy="32" rx="10" ry="12" fill="%s" stroke="%s" stroke-width="3"/></svg>' % (c, d))
HEART = J('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 36"><path d="M20 34 C6 24 0 16 2 9 C4 2 14 0 20 8 C26 0 36 2 38 9 C40 16 34 24 20 34 Z" fill="#fb7185" stroke="#e11d48" stroke-width="2"/><ellipse cx="11" cy="11" rx="4" ry="2.5" fill="#fff" opacity=".6"/></svg>')
HEART2 = J('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 36"><path d="M20 34 C6 24 0 16 2 9 C4 2 14 0 20 8 C26 0 36 2 38 9 C40 16 34 24 20 34 Z" fill="#fbcfe8" stroke="#f472b6" stroke-width="2"/></svg>')
BERRY = J('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 46"><path d="M20 44 C6 36 3 22 8 14 C13 8 27 8 32 14 C37 22 34 36 20 44 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>' + "".join('<ellipse cx="%d" cy="%d" rx="1.4" ry="2" fill="#fde68a"/>' % (x, y) for x, y in [(14,20),(22,18),(28,24),(16,30),(24,32),(20,38),(11,25)]) + '<path d="M12 12 L20 4 L28 12 L22 10 L20 15 L18 10 Z" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/></svg>')
SPARK = J('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path d="M20 2 C22 14 26 18 38 20 C26 22 22 26 20 38 C18 26 14 22 2 20 C14 18 18 14 20 2 Z" fill="#fde047" stroke="#f59e0b" stroke-width="1.5"/></svg>')
BOW = J(bow_svg()); BOWP = J(bow_svg("#f9a8d4", "#db2777")); BOWBIG = bow_svg()
EXTRA_CSS["bow"] = """<style id="mei-skin-bow">
/* Ribbon Pop: candy red, bubblegum pink and white; polka dots, big bows, bouncy jelly buttons, floating hearts & berries */
body{font-family:"Nunito","Quicksand","Varela Round","Segoe UI Rounded","Segoe UI",system-ui,sans-serif!important;background:
  radial-gradient(circle,#ffd1dc 22%,transparent 24%) 0 0/34px 34px,radial-gradient(circle,#ffe4ec 22%,transparent 24%) 17px 17px/34px 34px,#fff7fa!important;animation:rbDots 30s linear infinite}
@keyframes rbDots{to{background-position:34px 34px,51px 51px,0 0}}
#meiRight,.bg-slate-50{background:rgba(255,255,255,.95)!important}
.rounded-2xl,.shadow-lg{box-shadow:0 18px 44px rgba(239,68,68,.18),0 0 0 4px #fecdd3,0 0 0 8px #fff!important;border-radius:28px!important}
#meiHeader{background:radial-gradient(circle,rgba(255,255,255,.35) 18%,transparent 20%) 0 0/26px 26px,linear-gradient(135deg,#e11d48,#f43f5e 50%,#fb7185)!important;position:relative;overflow:visible!important;border-radius:24px 24px 0 0!important}
#meiHeader::before{content:"";position:absolute;left:-34px;top:-34px;width:96px;height:62px;pointer-events:none;z-index:5;background:""" + U(BOWBIG) + """ no-repeat center/contain;filter:drop-shadow(0 6px 6px rgba(127,29,29,.35));animation:rbWiggle 2.4s ease-in-out infinite;transform-origin:50% 60%}
@keyframes rbWiggle{0%,100%{transform:rotate(-10deg) scale(1)}25%{transform:rotate(8deg) scale(1.08)}50%{transform:rotate(-6deg) scale(1)}75%{transform:rotate(10deg) scale(1.06)}}
#meiHeader::after{content:"";position:absolute;left:0;right:0;bottom:-14px;height:16px;pointer-events:none;background:""" + U('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 16"><path d="M0 0 H40 V4 C30 4 30 16 20 16 C10 16 10 4 0 4 Z" fill="#fb7185"/><circle cx="20" cy="9" r="2.4" fill="#fff"/></svg>') + """ repeat-x;background-size:40px 16px}
#meiHeader h1,#meiHeader .text-2xl,#meiHeader .text-xl{text-shadow:2px 2px 0 #9f1239,0 0 12px rgba(255,255,255,.5)}
.inp,input:not([type=checkbox]):not([type=radio]),select,textarea{border-radius:22px!important;border:3px dotted #fda4af!important;background:#fffafb!important;transition:box-shadow .25s,border-color .25s,transform .25s!important}
.inp:focus,input:focus,select:focus,textarea:focus{border-style:solid!important;border-color:#f43f5e!important;box-shadow:0 0 0 5px #ffe4e6,0 0 0 8px #fda4af!important;outline:none;transform:scale(1.01)}
#meiGenerate,button.rounded-lg,button.rounded,button.rounded-xl{position:relative;overflow:visible!important;border-radius:999px!important;font-weight:900!important;background:radial-gradient(circle,rgba(255,255,255,.35) 16%,transparent 18%) 0 0/16px 16px,linear-gradient(180deg,#fb7185,#e11d48)!important;color:#fff!important;border:3px solid #fff!important;box-shadow:0 0 0 3px #e11d48,0 6px 0 #9f1239,0 12px 22px rgba(225,29,72,.3)!important;transition:transform .12s,box-shadow .12s!important}
#meiGenerate:hover,button.rounded-lg:hover,button.rounded:hover,button.rounded-xl:hover{animation:rbJelly .55s ease}
@keyframes rbJelly{0%{transform:scale(1,1)}30%{transform:scale(1.12,.86)}50%{transform:scale(.92,1.08)}70%{transform:scale(1.04,.97)}100%{transform:scale(1,1)}}
#meiGenerate:active,button.rounded-lg:active,button.rounded:active,button.rounded-xl:active{transform:translateY(5px)!important;box-shadow:0 0 0 3px #e11d48,0 1px 0 #9f1239!important}
#meiGenerate::after,button.rounded-lg::after,button.rounded-xl::after{content:"";position:absolute;left:-14px;top:-14px;width:34px;height:22px;pointer-events:none;background:""" + U(bow_svg("#f9a8d4", "#db2777")) + """ no-repeat center/contain;transform:rotate(-18deg);transition:transform .3s}
#meiGenerate:hover::after,button.rounded-lg:hover::after,button.rounded-xl:hover::after{transform:rotate(12deg) scale(1.25)}
#meiGenerate{font-size:18px!important;letter-spacing:.05em;animation:rbBounce 2.6s ease-in-out infinite}
@keyframes rbBounce{0%,80%,100%{transform:translateY(0)}86%{transform:translateY(-8px)}92%{transform:translateY(0)}96%{transform:translateY(-3px)}}
#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn{background:radial-gradient(circle,rgba(255,255,255,.4) 16%,transparent 18%) 0 0/12px 12px,radial-gradient(circle at 35% 30%,#fda4af,#e11d48)!important;color:#fff!important;border:3px solid #fff!important;box-shadow:0 0 0 3px #e11d48,0 8px 18px rgba(225,29,72,.35)!important;animation:rbHop 3s ease-in-out infinite}
#meiHistoryBtn{animation-delay:-1s}#meiHelpBtn{animation-delay:-2s}
@keyframes rbHop{0%,70%,100%{transform:translateY(0) rotate(0)}78%{transform:translateY(-12px) rotate(-8deg)}86%{transform:translateY(0) rotate(6deg)}92%{transform:translateY(-4px) rotate(0)}}
.mei-guide{background:#fff1f2!important;border:3px dotted #fb7185!important;border-radius:22px!important}
.mei-section{color:#e11d48!important}
.mfx-decor.cb{animation:rbWiggle 3s ease-in-out infinite}
::selection{background:#fecdd3}
@media (prefers-reduced-motion:reduce){body,#meiHeader::before,#meiGenerate,#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn,.mfx-decor{animation:none!important}}
</style>""" + fx({"max": 32,
  "decor": [{"img": BOWP, "cls": "cb", "css": "right:18px;bottom:96px;width:92px;height:60px"},
            {"img": BOW, "cls": "cb", "css": "left:10px;bottom:16px;width:80px;height:52px;animation-delay:-1.2s"}],
  "kinds": {"heart": {"mode": "rise", "imgs": [HEART, HEART2], "min": 24, "max": 46, "dmin": 9, "dmax": 14, "every": 1100, "start": 6, "wobble": True, "op": .95},
            "bow": {"mode": "fall", "imgs": [BOW, BOWP], "min": 32, "max": 54, "dmin": 10, "dmax": 15, "every": 2600, "start": 2, "spin": 200},
            "berry": {"mode": "fall", "imgs": [BERRY], "min": 24, "max": 38, "dmin": 9, "dmax": 13, "every": 3400, "start": 1, "spin": 160},
            "spark": {"mode": "rise", "imgs": [SPARK], "min": 14, "max": 26, "dmin": 5, "dmax": 8, "every": 1500, "spin": 360},
            "pop": {"mode": "slide", "imgs": [HEART, BOW, BERRY, HEART2], "min": 26, "max": 44, "dmin": 6, "dmax": 9, "every": 99999999, "burst": 12, "burstEvery": 18000, "spin": 540}}})

BOW_MOTIF = ('<symbol id="meiTulip" viewBox="0 0 64 72">' + bow_svg()[bow_svg().index('>')+1:-6].replace('<path d="M50', '<path transform="translate(-18 4) scale(1)" d="M50', 0) + '</symbol>')
BOW_MOTIF = '<symbol id="meiTulip" viewBox="-18 -4 100 72">' + bow_svg()[bow_svg().index('>')+1:-6] + '</symbol>'
