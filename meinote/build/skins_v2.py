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
      if(k.flap) i.animate([{transform:"scaleX(1)"},{transform:"scaleX(.25)"}],{duration:rnd(160,260),direction:"alternate",iterations:Infinity,easing:"ease-in-out"});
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


# ================= COZY BEARS (pale yellow, doodle-cartoon bears — original characters) =================
def bearface(fur, muzzle, ear_in, blush="#fca5a5", wink=False):
    eyes = ('<circle cx="38" cy="50" r="4" fill="#3b2a1a"/>' if not wink else '<path d="M33 50 Q38 46 43 50" stroke="#3b2a1a" stroke-width="3" fill="none" stroke-linecap="round"/>') + '<circle cx="62" cy="50" r="4" fill="#3b2a1a"/>'
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'
      '<circle cx="24" cy="26" r="14" fill="%s" stroke="#3b2a1a" stroke-width="3"/><circle cx="24" cy="26" r="7" fill="%s"/>' % (fur, ear_in) +
      '<circle cx="76" cy="26" r="14" fill="%s" stroke="#3b2a1a" stroke-width="3"/><circle cx="76" cy="26" r="7" fill="%s"/>' % (fur, ear_in) +
      '<ellipse cx="50" cy="56" rx="36" ry="33" fill="%s" stroke="#3b2a1a" stroke-width="3"/>' % fur + eyes +
      '<ellipse cx="50" cy="68" rx="15" ry="11" fill="%s" stroke="#3b2a1a" stroke-width="2.5"/>' % muzzle +
      '<ellipse cx="50" cy="63" rx="5" ry="3.6" fill="#3b2a1a"/><path d="M45 71 Q50 75 55 71" stroke="#3b2a1a" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
      '<ellipse cx="29" cy="64" rx="5" ry="3" fill="%s" opacity=".7"/><ellipse cx="71" cy="64" rx="5" ry="3" fill="%s" opacity=".7"/></svg>' % (blush, blush))
B1 = bearface("#e9c79a", "#fff3dc", "#f4b8a4")          # caramel
B2 = bearface("#fde9a9", "#fffaf0", "#f9c6b5", wink=True)  # butter
B3 = bearface("#cdb4db", "#f6efff", "#f2b6c6")          # lilac
PAWD = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><ellipse cx="30" cy="38" rx="13" ry="11" fill="#fff" stroke="#3b2a1a" stroke-width="2.5"/><circle cx="15" cy="22" r="6" fill="#fff" stroke="#3b2a1a" stroke-width="2.5"/><circle cx="25" cy="13" r="6" fill="#fff" stroke="#3b2a1a" stroke-width="2.5"/><circle cx="36" cy="13" r="6" fill="#fff" stroke="#3b2a1a" stroke-width="2.5"/><circle cx="46" cy="22" r="6" fill="#fff" stroke="#3b2a1a" stroke-width="2.5"/></svg>'
STARD = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50"><path d="M25 4 L31 18 L46 19 L34 29 L38 44 L25 36 L12 44 L16 29 L4 19 L19 18 Z" fill="#fff6c2" stroke="#3b2a1a" stroke-width="2.5" stroke-linejoin="round"/></svg>'
HEARTD = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 46"><path d="M25 42 C9 31 3 22 6 13 C9 5 19 4 25 12 C31 4 41 5 44 13 C47 22 41 31 25 42 Z" fill="#ffd5dc" stroke="#3b2a1a" stroke-width="2.5" stroke-linejoin="round"/></svg>'
CLOUDD = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 50"><path d="M20 44 C6 44 4 28 16 26 C14 12 32 8 38 18 C42 6 64 6 66 20 C80 18 86 34 74 42 Z" fill="#fff" stroke="#3b2a1a" stroke-width="2.5" stroke-linejoin="round"/></svg>'
def peek(bear):   # a bear peeking up from the bottom edge, paws on the ledge
    inner = bear[bear.index('>')+1:-6]
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><g transform="translate(10 0)">' + inner + '</g>'
            '<ellipse cx="34" cy="86" rx="13" ry="9" fill="#fff" stroke="#3b2a1a" stroke-width="3"/><ellipse cx="86" cy="86" rx="13" ry="9" fill="#fff" stroke="#3b2a1a" stroke-width="3"/></svg>')
DOODLE_BG = '<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180"><g fill="none" stroke="#efdf9c" stroke-width="2" stroke-linecap="round"><path d="M20 30 l6 6 l-6 6 l6 6"/><circle cx="130" cy="40" r="5"/><path d="M60 120 q8 -10 16 0 t16 0"/><path d="M150 140 l4 -8 l4 8 l-8 -5 h8 z"/><path d="M95 75 c-5 -6 -12 0 -6 6 l6 6 l6 -6 c6 -6 -1 -12 -6 -6"/></g></svg>'
EXTRA_CSS["honey"] = """<style id="mei-skin-honey">
/* Cozy Bears: pale lemon-cream yellow, hand-drawn doodle outlines, round cartoon bears (original), playful bounces */
:root{--cb-ink:#3b2a1a;--cb-bg:#fffbe6;--cb-card:#fffef7;--cb-yel:#fff1a8;--cb-yel2:#ffe98a}
body{font-family:"Nunito","Quicksand","Varela Round","Comic Neue","Segoe UI Rounded","Segoe UI",system-ui,sans-serif!important;background:""" + U(DOODLE_BG) + """ 0 0/180px 180px,linear-gradient(180deg,#fffdf0,#fff9dc)!important;color:#3b2a1a}
#meiRight,.bg-slate-50{background:var(--cb-card)!important}
.rounded-2xl,.shadow-lg{border-radius:28px 24px 30px 22px!important;box-shadow:0 0 0 3px var(--cb-ink),8px 10px 0 rgba(59,42,26,.12)!important}
#meiHeader{background:linear-gradient(180deg,#fff6c4,#fff1a8)!important;color:var(--cb-ink)!important;border-bottom:3px solid var(--cb-ink);position:relative;overflow:visible!important}
#meiHeader *{color:var(--cb-ink)!important}
#meiHeader h1,#meiHeader .text-2xl,#meiHeader .text-xl{text-shadow:2px 2px 0 #fff}
#meiHeader::after{content:"";position:absolute;right:120px;bottom:-30px;width:86px;height:64px;pointer-events:none;z-index:6;background:""" + U(peek(B2)) + """ no-repeat center/contain;animation:cbPeek 6s ease-in-out infinite;transform-origin:50% 100%}
@keyframes cbPeek{0%,100%{transform:translateY(0) rotate(0)}40%{transform:translateY(-6px) rotate(-6deg)}60%{transform:translateY(-6px) rotate(6deg)}}
.inp,input:not([type=checkbox]):not([type=radio]),select,textarea{border-radius:16px 13px 17px 12px!important;border:2.5px solid var(--cb-ink)!important;background:#fffef9!important;color:#3b2a1a!important;transition:box-shadow .2s,transform .2s!important}
.inp:focus,input:focus,select:focus,textarea:focus{box-shadow:4px 4px 0 var(--cb-yel2)!important;outline:none;transform:translate(-1px,-1px)}
#meiGenerate,button.rounded-lg,button.rounded,button.rounded-xl{position:relative;overflow:visible!important;border-radius:20px 16px 22px 15px!important;font-weight:900!important;background:var(--cb-yel)!important;color:var(--cb-ink)!important;border:3px solid var(--cb-ink)!important;box-shadow:4px 5px 0 var(--cb-ink)!important;transition:transform .12s,box-shadow .12s!important}
#meiGenerate::before,button.rounded-lg::before,button.rounded-xl::before{content:"";position:absolute;left:10px;right:10px;top:-11px;height:18px;pointer-events:none;z-index:-1;
  background:radial-gradient(circle at 9px 9px,#f4b8a4 0 4px,#fff1a8 4px 6.5px,#3b2a1a 6.5px 8.5px,transparent 9px) left top/18px 18px no-repeat,radial-gradient(circle at 9px 9px,#f4b8a4 0 4px,#fff1a8 4px 6.5px,#3b2a1a 6.5px 8.5px,transparent 9px) right top/18px 18px no-repeat;transition:transform .2s}
#meiGenerate:hover,button.rounded-lg:hover,button.rounded:hover,button.rounded-xl:hover{transform:translate(-2px,-2px) rotate(-1.5deg);box-shadow:6px 7px 0 var(--cb-ink)!important}
#meiGenerate:hover::before,button.rounded-lg:hover::before,button.rounded-xl:hover::before{transform:translateY(-3px)}
#meiGenerate:active,button.rounded-lg:active,button.rounded:active,button.rounded-xl:active{transform:translate(3px,4px)!important;box-shadow:0 0 0 var(--cb-ink)!important}
#meiGenerate{font-size:17px!important;background:#ffe98a!important;animation:cbHop 3s ease-in-out infinite}
@keyframes cbHop{0%,80%,100%{transform:translateY(0)}86%{transform:translateY(-6px) rotate(-1deg)}92%{transform:translateY(0)}}
#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn{background:""" + U(B1) + """ no-repeat center/100%,#e9c79a!important;color:transparent!important;border:0!important;box-shadow:3px 4px 0 rgba(59,42,26,.25)!important;animation:cbBob 3.4s ease-in-out infinite}
#meiHistoryBtn{background:""" + U(B3) + """ no-repeat center/100%,#cdb4db!important;animation-delay:-1.1s}
#meiHelpBtn{background:""" + U(B2) + """ no-repeat center/100%,#fde9a9!important;animation-delay:-2.2s}
#meiChatBtn *,#meiHistoryBtn *,#meiHelpBtn *,#meiAdminBtn *{opacity:0}
@keyframes cbBob{0%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(-7px) rotate(-8deg)}60%{transform:translateY(0) rotate(6deg)}}
.mei-guide{background:#fffbe0!important;border:2.5px dashed var(--cb-ink)!important;border-radius:20px 16px 22px 15px!important}
.mei-section{color:#8a5a2b!important}
.mei-empty{background:#fff6c4!important}
.mfx-decor.peek{animation:cbPeekUp 7s ease-in-out infinite;transform-origin:50% 100%}
@keyframes cbPeekUp{0%,100%{transform:translateY(55%)}20%,55%{transform:translateY(0) rotate(0)}35%{transform:translateY(0) rotate(-5deg)}45%{transform:translateY(0) rotate(5deg)}}
::selection{background:#ffe98a}
@media (prefers-reduced-motion:reduce){#meiHeader::after,#meiGenerate,#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn,.mfx-decor{animation:none!important}}
</style>""" + fx({"max": 26,
  "decor": [{"img": J(peek(B1)), "cls": "peek", "css": "left:120px;bottom:-4px;width:110px;height:82px"},
            {"img": J(peek(B3)), "cls": "peek", "css": "left:46%;bottom:-4px;width:100px;height:75px;animation-delay:-2.3s"},
            {"img": J(peek(B2)), "cls": "peek", "css": "right:150px;bottom:-4px;width:104px;height:78px;animation-delay:-4.6s"}],
  "kinds": {"bear": {"mode": "fall", "imgs": [J(B1), J(B2), J(B3)], "min": 34, "max": 54, "dmin": 11, "dmax": 16, "every": 2600, "start": 3, "wobble": True},
            "paw": {"mode": "fall", "imgs": [J(PAWD)], "min": 20, "max": 32, "dmin": 9, "dmax": 13, "every": 1700, "start": 3, "spin": 180, "op": .9},
            "star": {"mode": "rise", "imgs": [J(STARD), J(HEARTD)], "min": 18, "max": 30, "dmin": 8, "dmax": 12, "every": 1800, "spin": 240},
            "cloud": {"mode": "slide", "imgs": [J(CLOUDD)], "min": 60, "max": 90, "dmin": 18, "dmax": 26, "every": 9000, "start": 1, "op": .9},
            "parade": {"mode": "slide", "imgs": [J(B1), J(B2), J(B3), J(PAWD)], "min": 36, "max": 50, "dmin": 7, "dmax": 10, "every": 99999999, "burst": 6, "burstEvery": 22000, "wobble": True}}})
HONEY_MOTIF = '<symbol id="meiTulip" viewBox="0 0 100 100">' + B2[B2.index('>')+1:-6] + '</symbol>'

# ================= SUNFLOWER FIELD (amber slot) — layered sunflowers, swaying stalks, flapping butterflies =================
import math as _m
def sunflower(r=50, petals=22, c1="#facc15", c2="#f59e0b", seed="#5b3a1a"):
    out = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><radialGradient id="sc" cx="45%" cy="40%"><stop offset="0" stop-color="#8a5a2b"/><stop offset=".7" stop-color="' + seed + '"/><stop offset="1" stop-color="#2e1a0b"/></radialGradient>'
           '<linearGradient id="pt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a3"/><stop offset=".55" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs>']
    for layer, (L, W, off) in enumerate(((46, 7.5, 0), (40, 7, 360 / petals / 2))):
        for i in range(petals):
            a = i * 360 / petals + off
            out.append('<path transform="rotate(%.1f 50 50)" d="M50 50 C%.1f %.1f %.1f %.1f 50 %.1f C%.1f %.1f %.1f %.1f 50 50 Z" fill="url(#pt)" stroke="#d97706" stroke-width=".8" opacity="%s"/>' %
                       (a, 50 - W, 50 - L * .45, 50 - W * .6, 50 - L * .9, 50 - L, 50 + W * .6, 50 - L * .9, 50 + W, 50 - L * .45, "1" if layer else ".9"))
    out.append('<circle cx="50" cy="50" r="17" fill="url(#sc)" stroke="#3b2410" stroke-width="1.2"/>')
    for i in range(110):                      # golden-angle seed spiral
        rr = 1.55 * _m.sqrt(i); th = i * 137.508 * _m.pi / 180
        if rr > 15.5: break
        out.append('<circle cx="%.2f" cy="%.2f" r="%.2f" fill="%s"/>' % (50 + rr * _m.cos(th), 50 + rr * _m.sin(th), .55 + rr * .03, "#c08a3e" if i % 3 else "#e0b35a"))
    out.append('<ellipse cx="44" cy="43" rx="6" ry="3.5" fill="#fff" opacity=".18"/></svg>')
    return "".join(out)
SUN = sunflower(); SUN_IN = SUN[SUN.index('>')+1:-6]
def stalk(h=420, flip=False):
    sx = -1 if flip else 1
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 %d">' % h +
      '<path d="M80 %d C76 %d 92 %d 82 120" stroke="#4d7c0f" stroke-width="9" fill="none" stroke-linecap="round"/>' % (h, h * .7, h * .45) +
      '<path d="M82 %d C40 %d 22 %d 18 %d C46 %d 70 %d 82 %d Z" fill="#65a30d" stroke="#3f6212" stroke-width="2"/>' % (h * .62, h * .6, h * .52, h * .44, h * .46, h * .52, h * .58) +
      '<path d="M82 %d C120 %d 142 %d 146 %d C118 %d 94 %d 82 %d Z" fill="#84cc16" stroke="#3f6212" stroke-width="2"/>' % (h * .42, h * .41, h * .33, h * .24, h * .27, h * .33, h * .38) +
      '<g transform="translate(14 8) scale(1.32)">' + SUN_IN + '</g></svg>')
def butterfly(c1, c2, body="#3b2410", spots="#fff"):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 64">'
      '<path d="M40 30 C30 6 6 0 4 14 C2 28 18 34 38 33 Z" fill="%s" stroke="%s" stroke-width="2"/>' % (c1, body) +
      '<path d="M40 30 C50 6 74 0 76 14 C78 28 62 34 42 33 Z" fill="%s" stroke="%s" stroke-width="2"/>' % (c1, body) +
      '<path d="M39 34 C24 36 10 46 16 56 C22 64 34 52 39 40 Z" fill="%s" stroke="%s" stroke-width="2"/>' % (c2, body) +
      '<path d="M41 34 C56 36 70 46 64 56 C58 64 46 52 41 40 Z" fill="%s" stroke="%s" stroke-width="2"/>' % (c2, body) +
      '<circle cx="18" cy="16" r="4" fill="%s" opacity=".8"/><circle cx="62" cy="16" r="4" fill="%s" opacity=".8"/><circle cx="24" cy="50" r="2.6" fill="%s" opacity=".8"/><circle cx="56" cy="50" r="2.6" fill="%s" opacity=".8"/>' % (spots, spots, spots, spots) +
      '<ellipse cx="40" cy="36" rx="3.2" ry="15" fill="%s"/><path d="M39 22 C36 14 32 10 28 8 M41 22 C44 14 48 10 52 8" stroke="%s" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>' % (body, body))
BF = [butterfly("#fb923c", "#f97316"), butterfly("#60a5fa", "#a78bfa"), butterfly("#f9a8d4", "#f472b6"), butterfly("#fde047", "#facc15", spots="#78350f"), butterfly("#86efac", "#34d399")]
PETAL_Y = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 60"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a3"/><stop offset=".6" stop-color="#facc15"/><stop offset="1" stop-color="#f59e0b"/></linearGradient></defs><path d="M15 58 C3 44 2 18 15 2 C28 18 27 44 15 58 Z" fill="url(#g)" stroke="#d97706" stroke-width="1.2"/><path d="M15 54 V8" stroke="#eab308" stroke-width="1"/></svg>'
EXTRA_CSS["amber"] = """<style id="mei-skin-sunflower">
/* Sunflower Field: sunny gold, sky-blue accents, layered sunflowers with seed spirals, swaying stalks, flapping butterflies */
body{font-family:"Nunito","Quicksand","Segoe UI Rounded","Segoe UI",system-ui,sans-serif!important;background:radial-gradient(circle at 85% -10%,rgba(253,224,71,.55),transparent 45%),linear-gradient(180deg,#e0f2fe 0,#fef9c3 38%,#fef3c7 70%,#fde68a)!important;background-attachment:fixed!important}
#meiRight,.bg-slate-50{background:rgba(255,252,240,.94)!important}
.rounded-2xl,.shadow-lg{box-shadow:0 18px 46px rgba(180,110,10,.2),0 0 0 3px #fcd34d!important;border-radius:24px!important}
#meiHeader{background:linear-gradient(120deg,#d97706,#f59e0b 40%,#facc15 75%,#fde68a)!important;position:relative;overflow:hidden;color:#451a03!important}
#meiHeader *{color:#451a03!important}
#meiHeader h1,#meiHeader .text-2xl,#meiHeader .text-xl{text-shadow:0 2px 0 rgba(255,243,163,.8)}
#meiHeader::before{content:"";position:absolute;right:-90px;top:-150px;width:360px;height:360px;pointer-events:none;opacity:.35;border-radius:50%;
  background:repeating-conic-gradient(from 0deg,rgba(255,255,255,.9) 0 6deg,transparent 6deg 18deg);animation:sfRays 30s linear infinite;-webkit-mask:radial-gradient(circle,#000 30%,transparent 70%);mask:radial-gradient(circle,#000 30%,transparent 70%)}
@keyframes sfRays{to{transform:rotate(360deg)}}
#meiHeader::after{content:"";position:absolute;right:-34px;top:-38px;width:130px;height:130px;pointer-events:none;opacity:.4;z-index:0;background:""" + U(SUN) + """ no-repeat center/contain;animation:sfSpin 24s linear infinite;filter:drop-shadow(0 4px 6px rgba(120,53,15,.35))}
@keyframes sfSpin{to{transform:rotate(360deg)}}
.inp,input:not([type=checkbox]):not([type=radio]),select,textarea{border-radius:14px!important;border:2px solid #fcd34d!important;background:#fffdf5!important;transition:box-shadow .25s,border-color .25s!important}
.inp:focus,input:focus,select:focus,textarea:focus{border-color:#f59e0b!important;box-shadow:0 0 0 5px rgba(250,204,21,.3),0 0 18px rgba(245,158,11,.3)!important;outline:none}
#meiGenerate,button.rounded-lg,button.rounded,button.rounded-xl{position:relative;overflow:visible!important;border-radius:999px!important;font-weight:900!important;background:linear-gradient(180deg,#fde047,#f59e0b)!important;color:#451a03!important;border:2px solid #b45309!important;box-shadow:0 5px 0 #92400e,0 10px 18px rgba(146,64,14,.25)!important;transition:transform .12s,box-shadow .12s!important}
#meiGenerate::after,button.rounded-lg::after,button.rounded-xl::after{content:"";position:absolute;left:-12px;top:50%;width:28px;height:28px;margin-top:-14px;pointer-events:none;background:""" + U(SUN) + """ no-repeat center/contain;transition:transform .5s}
#meiGenerate:hover::after,button.rounded-lg:hover::after,button.rounded-xl:hover::after{transform:rotate(180deg) scale(1.2)}
#meiGenerate:hover,button.rounded-lg:hover,button.rounded:hover,button.rounded-xl:hover{transform:translateY(-2px)}
#meiGenerate:active,button.rounded-lg:active,button.rounded:active,button.rounded-xl:active{transform:translateY(4px)!important;box-shadow:0 1px 0 #92400e!important}
#meiGenerate{font-size:17px!important;padding-left:26px!important;background:linear-gradient(110deg,#f59e0b,#facc15 40%,#fff7b0 50%,#facc15 60%,#f59e0b)!important;background-size:250% 100%!important;animation:sfShine 4.5s ease-in-out infinite}
@keyframes sfShine{0%,100%{background-position:100% 0}50%{background-position:0 0}}
#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn{background:""" + U(SUN) + """ no-repeat center/130%,#facc15!important;color:#fff!important;text-shadow:0 1px 3px #451a03;border:0!important;box-shadow:0 8px 18px rgba(146,64,14,.35)!important;animation:sfNod 4s ease-in-out infinite}
#meiHistoryBtn{animation-delay:-1.3s}#meiHelpBtn{animation-delay:-2.6s}
@keyframes sfNod{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(10deg) translateY(-4px)}}
.mei-guide{background:#fffbea!important;border:2px dashed #f59e0b!important;border-radius:18px!important}
.mei-section{color:#b45309!important}
.mfx-decor.st{animation:sfSway 6s ease-in-out infinite;transform-origin:50% 100%}
@keyframes sfSway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
::selection{background:#fde68a}
@media (prefers-reduced-motion:reduce){#meiHeader::before,#meiHeader::after,#meiGenerate,#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn,.mfx-decor{animation:none!important}}
</style>""" + fx({"max": 28,
  "decor": [{"img": J(stalk(420)), "cls": "st", "css": "left:-24px;bottom:-30px;width:150px;height:400px;filter:drop-shadow(0 6px 8px rgba(63,98,18,.25))"},
            {"img": J(stalk(320)), "cls": "st", "css": "left:70px;bottom:-40px;width:110px;height:290px;animation-delay:-2s;opacity:.9"},
            {"img": J(stalk(380, True)), "cls": "st", "css": "right:-20px;bottom:-30px;width:140px;height:360px;animation-delay:-3.5s;filter:drop-shadow(0 6px 8px rgba(63,98,18,.25))"}],
  "kinds": {"butterfly": {"mode": "slide", "imgs": [J(b) for b in BF], "min": 34, "max": 58, "dmin": 10, "dmax": 16, "every": 2600, "start": 3, "flap": True},
            "flutter": {"mode": "rise", "imgs": [J(b) for b in BF], "min": 28, "max": 44, "dmin": 12, "dmax": 18, "every": 4200, "start": 1, "flap": True},
            "petal": {"mode": "fall", "imgs": [J(PETAL_Y)], "min": 16, "max": 28, "dmin": 9, "dmax": 14, "every": 1300, "start": 4, "spin": 420, "op": .95},
            "bloom": {"mode": "fall", "imgs": [J(SUN)], "min": 34, "max": 56, "dmin": 12, "dmax": 18, "every": 5200, "start": 1, "spin": 260},
            "swarm": {"mode": "slide", "imgs": [J(b) for b in BF], "min": 30, "max": 48, "dmin": 7, "dmax": 11, "every": 99999999, "burst": 7, "burstEvery": 20000, "flap": True}}})
SUNFLOWER_MOTIF = '<symbol id="meiTulip" viewBox="0 0 100 100">' + SUN_IN + '</symbol>'

# ================= PURPLE CARNATION (elegant, simple) + CONSTELLATION =================
def glitter(c1, c2):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path d="M20 1 C21.5 14 26 18.5 39 20 C26 21.5 21.5 26 20 39 C18.5 26 14 21.5 1 20 C14 18.5 18.5 14 20 1 Z" fill="%s"/>'
            '<circle cx="20" cy="20" r="3.2" fill="%s"/></svg>' % (c1, c2))
def carnation(c_dark="#6b21a8", c_mid="#a855f7", c_light="#e9d5ff"):
    import math
    p = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 130">',
         '<path d="M50 128 C49 110 52 92 50 70" stroke="#5f7d55" stroke-width="3.4" fill="none" stroke-linecap="round"/>',
         '<path d="M50 104 C38 98 30 100 22 94 C34 92 42 96 50 100 Z" fill="#7d9a6f"/><path d="M50 88 C62 82 70 84 78 78 C66 76 58 80 50 84 Z" fill="#7d9a6f"/>',
         '<path d="M42 70 C42 62 58 62 58 70 L55 76 H45 Z" fill="#7d9a6f"/>']
    for ring, (rad, n, col, sc) in enumerate(((24, 11, c_dark, 1.0), (19, 10, c_mid, .92), (13, 8, c_light, .85))):
        for i in range(n):
            a = i * 360 / n + ring * 13
            x = 50 + rad * .35 * math.cos(math.radians(a)); y = 44 + rad * .3 * math.sin(math.radians(a)) - ring * 3
            p.append('<path transform="translate(%.1f %.1f) rotate(%.0f) scale(%.2f)" d="M0 0 C-7 -6 -9 -16 -5 -22 L-2 -18 L0 -23 L2 -18 L5 -22 C9 -16 7 -6 0 0 Z" fill="%s" stroke="#4c1d95" stroke-width=".6" opacity=".95"/>' % (x, y, a + 90, sc * rad / 20, col))
    p.append('</svg>')
    return "".join(p)
CARN = carnation(); CARN2 = carnation("#7e22ce", "#c084fc", "#f3e8ff")
GL_P = glitter("#d8b4fe", "#fff"); GL_G = glitter("#f5d0fe", "#fff"); GL_W = glitter("#ffffff", "#f5f3ff")
EXTRA_CSS["carnation"] = """<style id="mei-skin-carnation">
/* Purple Carnation: ivory & lavender, deep plum accents, fine lines, quiet motion, a little glitter */
:root{--pc-ink:#3b0764;--pc-plum:#6b21a8;--pc-lav:#f3e8ff;--pc-line:#e4d4f7}
body{font-family:"Inter","Segoe UI",system-ui,sans-serif!important;background:linear-gradient(180deg,#fdfbff,#f8f3fd)!important;color:#2e1065}
#meiRight,.bg-slate-50{background:#fefcff!important}
.rounded-2xl,.shadow-lg{box-shadow:0 14px 40px rgba(76,29,149,.08),0 0 0 1px var(--pc-line)!important;border-radius:18px!important}
#meiHeader{background:linear-gradient(120deg,#3b0764,#581c87 60%,#7e22ce)!important;position:relative;overflow:hidden;border-bottom:1px solid #c4b5fd}
#meiHeader h1,#meiHeader .text-2xl,#meiHeader .text-xl{font-family:"Cormorant Garamond","Playfair Display",Georgia,serif!important;letter-spacing:.06em}
#meiHeader::after{content:"";position:absolute;right:-12px;bottom:-34px;width:64px;height:84px;pointer-events:none;opacity:.55;background:""" + U(carnation("#e9d5ff","#f3e8ff","#ffffff")) + """ no-repeat center/contain;transform-origin:50% 100%;animation:pcSway 7s ease-in-out infinite}
@keyframes pcSway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
.inp,input:not([type=checkbox]):not([type=radio]),select,textarea{border-radius:10px!important;border:1px solid var(--pc-line)!important;background:#fff!important;transition:border-color .25s,box-shadow .25s!important}
.inp:focus,input:focus,select:focus,textarea:focus{border-color:#a855f7!important;box-shadow:0 0 0 3px rgba(168,85,247,.15)!important;outline:none}
#meiGenerate,button.rounded-lg,button.rounded,button.rounded-xl{border-radius:10px!important;font-weight:600!important;letter-spacing:.02em;box-shadow:0 1px 2px rgba(59,7,100,.12)!important;transition:transform .15s,box-shadow .25s,background-color .25s!important}
#meiGenerate:hover,button.rounded-lg:hover,button.rounded:hover,button.rounded-xl:hover{transform:translateY(-1px);box-shadow:0 6px 16px rgba(107,33,168,.18)!important}
#meiGenerate:active,button.rounded-lg:active,button.rounded:active,button.rounded-xl:active{transform:translateY(0)}
#meiGenerate{background:linear-gradient(120deg,#6b21a8,#9333ea)!important;color:#fff!important;position:relative;overflow:hidden}
#meiGenerate::after{content:"";position:absolute;top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);animation:pcGleam 6s ease-in-out infinite}
@keyframes pcGleam{0%,70%{left:-60%}100%{left:130%}}
#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn{background:linear-gradient(140deg,#6b21a8,#a855f7)!important;color:#fff!important;box-shadow:0 8px 20px rgba(107,33,168,.25)!important}
.mei-guide{background:#faf5ff!important;border:1px solid var(--pc-line)!important;border-radius:12px!important}
.mei-section{color:#7e22ce!important;letter-spacing:.08em}
.mfx-decor.pc{animation:pcSway 8s ease-in-out infinite;transform-origin:50% 100%}
.mei-tulips>span:nth-child(3n+1),.mei-tulips>span:nth-child(3n+2){display:none}.mei-tulips>span>svg{opacity:.12!important}
.mei-empty,.mei-line.mei-empty{background:#f5eefe!important;border-left-color:#a855f7!important}.has-empty{color:#7e22ce!important}
::selection{background:#e9d5ff}
@media (prefers-reduced-motion:reduce){#meiHeader::after,#meiGenerate::after,.mfx-decor{animation:none!important}}
</style>""" + fx({"max": 14,
  "decor": [{"img": J(CARN), "cls": "pc", "css": "left:8px;bottom:-6px;width:90px;height:118px;opacity:.9"},
            {"img": J(CARN2), "cls": "pc", "css": "left:62px;bottom:-14px;width:70px;height:92px;opacity:.75;animation-delay:-3s"}],
  "kinds": {"glitter": {"mode": "rise", "imgs": [J(GL_P), J(GL_G), J(GL_W)], "min": 10, "max": 18, "dmin": 9, "dmax": 14, "every": 1400, "start": 4, "flicker": True, "spin": 180, "glow": "rgba(216,180,254,.9)", "op": .95},
            "petal": {"mode": "fall", "imgs": [J('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 34"><path d="M15 33 C5 26 2 14 6 4 L10 9 L15 2 L20 9 L24 4 C28 14 25 26 15 33 Z" fill="#c084fc" stroke="#7e22ce" stroke-width="1"/></svg>')], "min": 14, "max": 22, "dmin": 13, "dmax": 18, "every": 5200, "start": 1, "spin": 300, "op": .8}}})
CARN_MOTIF = '<symbol id="meiTulip" viewBox="0 0 100 130">' + CARN[CARN.index('>')+1:-6] + '</symbol>'

def constellation_svg(points, lines, w, h):
    o = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d">' % (w, h)]
    for a, b in lines:
        o.append('<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="#bfdbfe" stroke-width="1.2" stroke-opacity=".55"/>' % (points[a] + points[b]))
    for i, (x, y) in enumerate(points):
        r = 2.6 if i % 3 == 0 else 1.8
        o.append('<circle cx="%d" cy="%d" r="%.1f" fill="#fff"/><circle cx="%d" cy="%d" r="%.1f" fill="#93c5fd" opacity=".35"/>' % (x, y, r, x, y, r * 3))
    o.append('</svg>'); return "".join(o)
CON1 = constellation_svg([(20,30),(60,18),(100,40),(140,30),(170,70),(130,100),(90,80)], [(0,1),(1,2),(2,3),(3,4),(4,5),(5,6),(6,2)], 190, 120)
CON2 = constellation_svg([(30,90),(60,60),(90,70),(120,40),(150,50),(110,100)], [(0,1),(1,2),(2,3),(3,4),(2,5)], 180, 120)
CON3 = constellation_svg([(20,20),(50,50),(80,30),(110,60),(70,90),(40,100)], [(0,1),(1,2),(2,3),(1,4),(4,5)], 130, 120)
STARFIELD = '<svg xmlns="http://www.w3.org/2000/svg" width="260" height="260" viewBox="0 0 260 260">' + "".join('<circle cx="%d" cy="%d" r="%.1f" fill="#fff" opacity="%.2f"/>' % (x, y, r, o) for x, y, r, o in [(12,20,1,.8),(80,44,.7,.6),(150,12,1.2,.9),(220,60,.8,.7),(40,120,.6,.5),(120,100,1,.8),(200,150,.7,.6),(30,200,1.1,.85),(100,230,.6,.5),(170,210,.9,.7),(240,240,.7,.6),(60,170,.5,.45),(250,110,.6,.5)]) + '</svg>'
SHOOT = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 20"><defs><linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><path d="M2 10 L110 8 L110 12 Z" fill="url(#t)"/><circle cx="110" cy="10" r="3.4" fill="#fff"/></svg>'
EXTRA_CSS["constellation"] = """<script>document.documentElement.classList.add('dark');</script>
<style id="mei-skin-constellation">
/* Constellation: deep navy night sky, starfield, constellations, twinkling, shooting stars, a little glitter. Always dark. */
:root{--cs-bg:#060b1f;--cs-card:#0c1430;--cs-line:#1e2a55;--cs-text:#e2e8f8;--cs-dim:#94a3c8;--cs-glow:#93c5fd}
html,body{background:""" + U(STARFIELD) + """ 0 0/260px 260px,radial-gradient(ellipse at 70% -10%,#1e1b4b 0,#060b1f 60%) fixed,#060b1f!important;color:var(--cs-text)!important}
body{animation:csDrift 120s linear infinite}
@keyframes csDrift{to{background-position:260px 130px,0 0,0 0}}
#meiRight,.bg-slate-50,.bg-white,.dark .bg-slate-900,.dark .bg-slate-800,.dark .bg-gray-900,.dark .bg-gray-800{background:rgba(12,20,48,.92)!important}
.rounded-2xl,.shadow-lg{border-color:var(--cs-line)!important;box-shadow:0 0 0 1px var(--cs-line),0 20px 50px rgba(0,0,0,.5)!important}
label,.text-slate-500,.text-slate-600,.text-gray-500,.text-gray-600{color:var(--cs-dim)!important}
#meiHeader{background:""" + U(CON1) + """ no-repeat 52% center/170px 108px,linear-gradient(135deg,#0b1336,#1e1b4b 60%,#312e81)!important;border-bottom:1px solid #312e81;position:relative;overflow:hidden}
#meiHeader h1,#meiHeader .text-2xl,#meiHeader .text-xl{text-shadow:0 0 14px rgba(147,197,253,.6)}
.inp,input:not([type=checkbox]):not([type=radio]),select,textarea{background:#091127!important;color:var(--cs-text)!important;border:1px solid var(--cs-line)!important;border-radius:10px!important}
.inp:focus,input:focus,select:focus,textarea:focus{border-color:#60a5fa!important;box-shadow:0 0 0 3px rgba(96,165,250,.25),0 0 16px rgba(147,197,253,.25)!important;outline:none}
input::placeholder,textarea::placeholder{color:#5b6a94!important}select option{background:#0c1430;color:#e2e8f8}
#meiGenerate,button.rounded-lg,button.rounded,button.rounded-xl{border-radius:10px!important;font-weight:700!important;background:#101a3d!important;color:#e2e8f8!important;border:1px solid #2c3a74!important;transition:box-shadow .25s,border-color .25s,transform .15s!important}
#meiGenerate:hover,button.rounded-lg:hover,button.rounded:hover,button.rounded-xl:hover{border-color:#93c5fd!important;box-shadow:0 0 14px rgba(147,197,253,.45)!important;transform:translateY(-1px)}
#meiGenerate{background:linear-gradient(120deg,#1d4ed8,#6d28d9)!important;border-color:#93c5fd!important;color:#fff!important;animation:csPulse 4s ease-in-out infinite}
@keyframes csPulse{0%,100%{box-shadow:0 0 0 rgba(147,197,253,0)}50%{box-shadow:0 0 18px rgba(147,197,253,.55)}}
#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn{background:radial-gradient(circle at 35% 30%,#3b4b9a,#0c1430 70%)!important;color:#dbeafe!important;border:1px solid #3b4b9a!important;box-shadow:0 0 16px rgba(147,197,253,.35)!important}
.mei-guide{background:#0a1230!important;border:1px dashed #3b4b9a!important;color:var(--cs-text)!important;border-radius:12px!important}
.mei-section{color:#93c5fd!important}
#outputArea{background:#091127!important;color:#e2e8f8!important;border-color:var(--cs-line)!important}
.mei-empty,.dark .mei-line.mei-empty{background:#14204a!important;border-left-color:#60a5fa!important}
.mfx-decor.con{animation:csTwinkle 5s ease-in-out infinite}
.mei-tulips>span:nth-child(2n){display:none}.mei-tulips>span>svg{width:calc(26px*var(--s,1))!important;opacity:.5!important}
@keyframes csTwinkle{0%,100%{opacity:.55}50%{opacity:1}}
::selection{background:#1e40af;color:#fff}
::-webkit-scrollbar{width:10px}::-webkit-scrollbar-track{background:#060b1f}::-webkit-scrollbar-thumb{background:#1e2a55;border-radius:8px}
@media (prefers-reduced-motion:reduce){body,#meiGenerate,.mfx-decor{animation:none!important}}
</style>""" + fx({"max": 18,
  "decor": [{"img": J(CON2), "cls": "con", "css": "left:16px;bottom:70px;width:180px;height:120px"},
            {"img": J(CON3), "cls": "con", "css": "right:20px;top:46%;width:130px;height:120px;animation-delay:-2.5s"}],
  "kinds": {"glitter": {"mode": "rise", "imgs": [J(GL_W), J(glitter("#bfdbfe","#fff")), J(glitter("#ddd6fe","#fff"))], "min": 10, "max": 18, "dmin": 10, "dmax": 15, "every": 1300, "start": 4, "flicker": True, "spin": 180, "glow": "rgba(191,219,254,.9)", "op": .95},
            "shoot": {"mode": "slide", "imgs": [J(SHOOT)], "min": 70, "max": 110, "dmin": 1.4, "dmax": 2.2, "every": 7000, "glow": "rgba(255,255,255,.8)"}}})
CON_MOTIF = '<symbol id="meiTulip" viewBox="0 0 40 40"><path d="M20 3 C21.5 15 25 18.5 37 20 C25 21.5 21.5 25 20 37 C18.5 25 15 21.5 3 20 C15 18.5 18.5 15 20 3 Z" fill="#dbeafe" opacity=".85"/></symbol>'

# ================= STARLIT CARNATION (carnation + constellation, elegant) =================
def carn_constellation(w=200, h=140):
    # stars traced in the outline of a carnation bloom and stem, joined by fine lines
    pts = [(100,22),(78,30),(64,48),(70,66),(88,74),(100,70),(112,74),(130,66),(136,48),(122,30),(100,46),(100,96),(100,124),(80,106),(120,100)]
    ln = [(0,1),(1,2),(2,3),(3,4),(4,5),(5,6),(6,7),(7,8),(8,9),(9,0),(0,10),(5,10),(5,11),(11,12),(11,13),(11,14)]
    o = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d">' % (w, h)]
    for a, b in ln: o.append('<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="#e9d5ff" stroke-width="1.1" stroke-opacity=".55"/>' % (pts[a] + pts[b]))
    for i, (x, y) in enumerate(pts):
        r = 2.4 if i in (0, 5, 10, 12) else 1.6
        o.append('<circle cx="%d" cy="%d" r="%.1f" fill="#fff"/><circle cx="%d" cy="%d" r="%.1f" fill="#d8b4fe" opacity=".35"/>' % (x, y, r, x, y, r * 3.2))
    o.append('</svg>'); return "".join(o)
SCC = carn_constellation()
NIGHT_CARN = carnation("#a855f7", "#c084fc", "#f3e8ff")
TWI_STARS = '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">' + "".join('<circle cx="%d" cy="%d" r="%.1f" fill="#fff" opacity="%.2f"/>' % (x, y, r, o) for x, y, r, o in [(14,22,1,.8),(70,50,.6,.55),(140,16,1.1,.85),(206,64,.7,.6),(36,118,.5,.45),(112,96,.9,.75),(190,140,.6,.55),(26,190,1,.8),(96,214,.5,.45),(160,196,.8,.65),(228,226,.6,.5),(60,160,.5,.4)]) + '</svg>'
EXTRA_CSS["starlit"] = """<script>document.documentElement.classList.add('dark');</script>
<style id="mei-skin-starlit">
/* Starlit Carnation: plum twilight sky, carnations drawn in stars, fine lines, serif title, glitter and shooting stars */
:root{--sl-bg:#140a26;--sl-card:#1c1033;--sl-line:#3b2560;--sl-text:#efe7fb;--sl-dim:#b8a6d6}
html,body{background:""" + U(TWI_STARS) + """ 0 0/240px 240px,radial-gradient(ellipse at 80% -10%,#4c1d95 0,#1e0f3a 45%,#120822 80%) fixed,#120822!important;color:var(--sl-text)!important;font-family:"Inter","Segoe UI",system-ui,sans-serif!important}
body{animation:slDrift 140s linear infinite}
@keyframes slDrift{to{background-position:240px 120px,0 0,0 0}}
#meiRight,.bg-slate-50,.bg-white,.dark .bg-slate-900,.dark .bg-slate-800,.dark .bg-gray-900,.dark .bg-gray-800{background:rgba(28,16,51,.93)!important}
.rounded-2xl,.shadow-lg{border-color:var(--sl-line)!important;box-shadow:0 0 0 1px var(--sl-line),0 20px 50px rgba(0,0,0,.45)!important;border-radius:18px!important}
label,.text-slate-500,.text-slate-600,.text-gray-500,.text-gray-600{color:var(--sl-dim)!important}
#meiHeader{background:""" + U(TWI_STARS) + """ 0 0/240px 240px,linear-gradient(120deg,#1e0f3a,#3b0764 55%,#581c87)!important;border-bottom:1px solid #6b21a8;position:relative;overflow:hidden}
#meiHeader h1,#meiHeader .text-2xl,#meiHeader .text-xl{font-family:"Cormorant Garamond","Playfair Display",Georgia,serif!important;letter-spacing:.06em;text-shadow:0 0 14px rgba(216,180,254,.55)}
#meiHeader::after{content:"";position:absolute;right:-10px;bottom:-30px;width:60px;height:80px;pointer-events:none;opacity:.6;background:""" + U(NIGHT_CARN) + """ no-repeat center/contain;transform-origin:50% 100%;animation:pcSway 7s ease-in-out infinite}
@keyframes pcSway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
.inp,input:not([type=checkbox]):not([type=radio]),select,textarea{background:#170c2c!important;color:var(--sl-text)!important;border:1px solid var(--sl-line)!important;border-radius:10px!important;transition:border-color .25s,box-shadow .25s!important}
.inp:focus,input:focus,select:focus,textarea:focus{border-color:#c084fc!important;box-shadow:0 0 0 3px rgba(192,132,252,.22),0 0 16px rgba(216,180,254,.25)!important;outline:none}
input::placeholder,textarea::placeholder{color:#7d6a9e!important}select option{background:#1c1033;color:#efe7fb}
#meiGenerate,button.rounded-lg,button.rounded,button.rounded-xl{border-radius:10px!important;font-weight:600!important;letter-spacing:.02em;background:#22133d!important;color:#efe7fb!important;border:1px solid #4c2a7a!important;transition:transform .15s,box-shadow .25s,border-color .25s!important}
#meiGenerate:hover,button.rounded-lg:hover,button.rounded:hover,button.rounded-xl:hover{transform:translateY(-1px);border-color:#d8b4fe!important;box-shadow:0 0 14px rgba(216,180,254,.4)!important}
#meiGenerate{background:linear-gradient(120deg,#6b21a8,#9333ea)!important;color:#fff!important;border-color:#c084fc!important;position:relative;overflow:hidden}
#meiGenerate::after{content:"";position:absolute;top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.3),transparent);animation:slGleam 6s ease-in-out infinite}
@keyframes slGleam{0%,70%{left:-60%}100%{left:130%}}
#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn{background:radial-gradient(circle at 35% 30%,#7e22ce,#2e1065 75%)!important;color:#f3e8ff!important;border:1px solid #7e22ce!important;box-shadow:0 0 16px rgba(216,180,254,.35)!important}
.mei-guide{background:#1a0f30!important;border:1px solid var(--sl-line)!important;color:var(--sl-text)!important;border-radius:12px!important}
.mei-section{color:#d8b4fe!important;letter-spacing:.08em}
#outputArea{background:#170c2c!important;color:#efe7fb!important;border-color:var(--sl-line)!important}
.mei-empty,.dark .mei-line.mei-empty{background:#2a1748!important;border-left-color:#c084fc!important}.has-empty{color:#d8b4fe!important}
.mei-tulips>span:nth-child(3n+1),.mei-tulips>span:nth-child(3n+2){display:none}.mei-tulips>span>svg{opacity:.16!important}
.mfx-decor.slc{animation:slTwinkle 5s ease-in-out infinite}.mfx-decor.slf{animation:pcSway 8s ease-in-out infinite;transform-origin:50% 100%}
@keyframes slTwinkle{0%,100%{opacity:.5}50%{opacity:1}}
::selection{background:#6b21a8;color:#fff}
::-webkit-scrollbar{width:10px}::-webkit-scrollbar-track{background:#120822}::-webkit-scrollbar-thumb{background:#3b2560;border-radius:8px}
@media (prefers-reduced-motion:reduce){body,#meiHeader::after,#meiGenerate::after,.mfx-decor{animation:none!important}}
</style>""" + fx({"max": 16,
  "decor": [{"img": J(NIGHT_CARN), "cls": "slf", "css": "left:10px;bottom:-8px;width:80px;height:104px;opacity:.85"},
            {"img": J(SCC), "cls": "slc", "css": "left:70px;bottom:40px;width:170px;height:120px"},
            {"img": J(SCC), "cls": "slc", "css": "right:18px;top:44%;width:130px;height:92px;animation-delay:-2.5s;opacity:.8"}],
  "kinds": {"glitter": {"mode": "rise", "imgs": [J(GL_W), J(GL_P), J(GL_G)], "min": 10, "max": 18, "dmin": 10, "dmax": 15, "every": 1400, "start": 4, "flicker": True, "spin": 180, "glow": "rgba(233,213,255,.9)", "op": .95},
            "petal": {"mode": "fall", "imgs": [J('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 34"><path d="M15 33 C5 26 2 14 6 4 L10 9 L15 2 L20 9 L24 4 C28 14 25 26 15 33 Z" fill="#c084fc" stroke="#e9d5ff" stroke-width="1"/></svg>')], "min": 14, "max": 22, "dmin": 13, "dmax": 18, "every": 6000, "start": 1, "spin": 300, "op": .8},
            "shoot": {"mode": "slide", "imgs": [J(SHOOT)], "min": 70, "max": 110, "dmin": 1.4, "dmax": 2.2, "every": 8000, "glow": "rgba(255,255,255,.8)"}}})
STARLIT_MOTIF = '<symbol id="meiTulip" viewBox="0 0 100 130">' + NIGHT_CARN[NIGHT_CARN.index('>')+1:-6] + '</symbol>'

# ---------- Starlit Carnation companion: an original chibi purple wolf that moves along the right side ----------
WOLF_SVG = ('<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" class="wf">'
  '<ellipse cx="62" cy="112" rx="34" ry="5" fill="#000" opacity=".25"/>'
  '<g class="wf-tail"><path d="M84 92 C104 90 112 70 104 54 C100 66 92 72 82 76 Z" fill="#8b5cf6" stroke="#3b0764" stroke-width="2.2" stroke-linejoin="round"/><path d="M104 54 C108 60 108 66 104 72 C102 66 101 60 104 54 Z" fill="#f3e8ff"/></g>'
  '<path d="M38 108 C30 92 34 70 52 64 H74 C90 70 92 92 86 108 Z" fill="#8b5cf6" stroke="#3b0764" stroke-width="2.2" stroke-linejoin="round"/>'
  '<path d="M52 72 C56 86 70 86 74 72 C70 96 56 96 52 72 Z" fill="#f3e8ff"/>'
  '<ellipse cx="48" cy="108" rx="9" ry="5" fill="#a78bfa" stroke="#3b0764" stroke-width="2"/><ellipse cx="76" cy="108" rx="9" ry="5" fill="#a78bfa" stroke="#3b0764" stroke-width="2"/>'
  '<g class="wf-head">'
  '<g class="wf-earL"><path d="M34 30 L28 4 L50 20 Z" fill="#8b5cf6" stroke="#3b0764" stroke-width="2.2" stroke-linejoin="round"/><path d="M35 24 L32 10 L44 19 Z" fill="#f9a8d4"/></g>'
  '<g class="wf-earR"><path d="M86 30 L92 4 L70 20 Z" fill="#8b5cf6" stroke="#3b0764" stroke-width="2.2" stroke-linejoin="round"/><path d="M85 24 L88 10 L76 19 Z" fill="#f9a8d4"/></g>'
  '<path d="M60 14 C82 14 96 28 96 44 C96 58 84 68 60 68 C36 68 24 58 24 44 C24 28 38 14 60 14 Z" fill="#8b5cf6" stroke="#3b0764" stroke-width="2.2"/>'
  '<path d="M24 44 C30 50 36 52 42 50 L36 60 Z M96 44 C90 50 84 52 78 50 L84 60 Z" fill="#7c3aed"/>'
  '<path d="M44 48 C48 40 72 40 76 48 C78 60 70 66 60 66 C50 66 42 60 44 48 Z" fill="#f3e8ff"/>'
  '<g class="wf-eyes"><ellipse cx="45" cy="38" rx="5" ry="6" fill="#1e0b3a"/><ellipse cx="75" cy="38" rx="5" ry="6" fill="#1e0b3a"/><circle cx="46.8" cy="35.6" r="1.9" fill="#fff"/><circle cx="76.8" cy="35.6" r="1.9" fill="#fff"/></g>'
  '<path d="M55 50 C55 47 65 47 65 50 C65 53 62 55 60 55 C58 55 55 53 55 50 Z" fill="#3b0764"/>'
  '<path class="wf-mouth" d="M54 58 Q57 61 60 58 Q63 61 66 58" stroke="#3b0764" stroke-width="2" fill="none" stroke-linecap="round"/>'
  '<ellipse cx="36" cy="50" rx="5" ry="3" fill="#f9a8d4" opacity=".75"/><ellipse cx="84" cy="50" rx="5" ry="3" fill="#f9a8d4" opacity=".75"/>'
  '<path d="M58 12 L60 6 L62 12 L68 13 L63 16 L64 22 L60 18 L56 22 L57 16 L52 13 Z" fill="#fde68a" opacity=".95"/>'
  '</g></svg>')
WOLF_CSS = """
#slWolf{position:fixed;right:22px;top:58%;width:104px;height:104px;z-index:2147478000;pointer-events:none;transition:top 1.4s cubic-bezier(.5,-0.4,.4,1.4),right 1.4s cubic-bezier(.5,-0.4,.4,1.4),opacity .4s;filter:drop-shadow(0 0 12px rgba(216,180,254,.45))}
#slWolf .wf{width:100%;height:100%;overflow:visible;animation:wfBob 3.2s ease-in-out infinite}
#slWolf.flip .wf{transform:scaleX(-1)}
@keyframes wfBob{0%,100%{translate:0 0}50%{translate:0 -4px}}
#slWolf .wf-tail{transform-box:fill-box;transform-origin:0% 100%;animation:wfWag .7s ease-in-out infinite alternate}
@keyframes wfWag{from{transform:rotate(-14deg)}to{transform:rotate(16deg)}}
#slWolf .wf-eyes{transform-box:fill-box;transform-origin:50% 50%;animation:wfBlink 4.6s infinite}
@keyframes wfBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
#slWolf .wf-earL{transform-box:fill-box;transform-origin:80% 100%;animation:wfEar 5s infinite}
#slWolf .wf-earR{transform-box:fill-box;transform-origin:20% 100%;animation:wfEar 5s 1.3s infinite}
@keyframes wfEar{0%,88%,100%{transform:rotate(0)}92%{transform:rotate(-14deg)}96%{transform:rotate(6deg)}}
#slWolf .wf-head{transform-box:view-box;transform-origin:60px 66px;transition:transform .5s}
#slWolf.howl .wf-head{transform:rotate(-24deg) translateY(-4px)}
#slWolf.howl .wf-mouth{d:path("M54 57 Q60 66 66 57 Z");fill:#3b0764}
#slWolf.hop .wf{animation:wfHop 1.4s ease-in-out}
@keyframes wfHop{0%,100%{translate:0 0;scale:1 1}20%{scale:1.1 .85}45%{translate:0 -38px;scale:.92 1.1}75%{translate:0 0;scale:1.08 .9}}
#slWolf .awoo{position:absolute;left:-6px;top:-14px;font:700 13px "Cormorant Garamond",Georgia,serif;color:#f3e8ff;text-shadow:0 0 8px #a855f7;opacity:0;transition:opacity .4s,transform 1.6s;white-space:nowrap}
#slWolf.howl .awoo{opacity:1;transform:translate(-10px,-12px)}
@media (prefers-reduced-motion:reduce){#slWolf,#slWolf *{animation:none!important;transition:none!important}}
"""
WOLF_JS = r"""<script>(function(){
  var SVG=%s;
  function go(){
    var w=document.createElement("div"); w.id="slWolf"; w.setAttribute("aria-hidden","true"); w.innerHTML=SVG+'<span class="awoo">awoo~ ✨</span>'; document.body.appendChild(w);
    var spots=[{t:"60%%",r:"22px"},{t:"30%%",r:"14px"},{t:"44%%",r:"36px"},{t:"74%%",r:"30px"},{t:"18%%",r:"26px"}], cur=0;
    function move(){ if(document.hidden) return; var n; do{ n=Math.floor(Math.random()*spots.length); }while(n===cur); cur=n;
      w.classList.add("hop"); if(Math.random()<.5) w.classList.toggle("flip"); w.style.top=spots[n].t; w.style.right=spots[n].r;
      setTimeout(function(){ w.classList.remove("hop"); },1450); }
    function howl(){ if(document.hidden) return; w.classList.add("howl"); setTimeout(function(){ w.classList.remove("howl"); },2200); }
    setInterval(move,26000); setTimeout(move,9000);
    setInterval(function(){ if(Math.random()<.6) howl(); },17000);
  }
  if(document.body) go(); else document.addEventListener("DOMContentLoaded",go);
})();</script>""" % __import__("json").dumps(WOLF_SVG)
EXTRA_CSS["starlit"] = EXTRA_CSS["starlit"].replace("</style>", WOLF_CSS + "</style>", 1) + WOLF_JS
