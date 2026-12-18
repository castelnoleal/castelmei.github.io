#!/usr/bin/env python3
# Generates every MeiNote design (openers midshift family) from ONE pink base,
# so the UI layout stays identical and only the colour theme + background flower differ.
# For each theme we:
#   1. swap the Tailwind "pink" colour ramp -> the theme ramp (hex + "R G B" + "R,G,B"),
#   2. drop in that theme's flower (symbol + a denser, more-visible set of drifting spans).
# Pink is the identity swap (keeps its pink UI) but gets warmer tulips + more of them.
import re, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
BASE = (R/"index_openers_ilovechrissandra.html").read_text(encoding="utf-8")

# ---- Tailwind ramps (index 50,100,200,300,400,500,600,700,800,900,950) ----
RAMPS = {
 "pink":   ["fdf2f8","fce7f3","fbcfe8","f9a8d4","f472b6","ec4899","db2777","be185d","9d174b","831843","500724"],
 "red":    ["fef2f2","fee2e2","fecaca","fca5a5","f87171","ef4444","dc2626","b91c1c","991b1b","7f1d1d","450a0a"],
 "purple": ["faf5ff","f3e8ff","e9d5ff","d8b4fe","c084fc","a855f7","9333ea","7e22ce","6b21a8","581c87","3b0764"],
 "blue":   ["eff6ff","dbeafe","bfdbfe","93c5fd","60a5fa","3b82f6","2563eb","1d4ed8","1e40af","1e3a8a","172554"],
 "amber":  ["fffbeb","fef3c7","fde68a","fcd34d","fbbf24","f59e0b","d97706","b45309","92400e","78350f","451a03"],
 "yellow": ["fefce8","fef9c3","fef08a","fde047","facc15","eab308","ca8a04","a16207","854d0e","713f12","422006"],
 "orange": ["fff7ed","ffedd5","fed7aa","fdba74","fb923c","f97316","ea580c","c2410c","9a3412","7c2d12","431407"],
}
def rgbtuple(h): return (int(h[0:2],16),int(h[2:4],16),int(h[4:6],16))

def swap_ramp(text, target):
    src=RAMPS["pink"]; tgt=RAMPS[target]
    if target=="pink": return text
    # replace longest/most-specific first is irrelevant here (distinct hex), do all 11
    for sh,th in zip(src,tgt):
        sr,tr=rgbtuple(sh),rgbtuple(th)
        # hex (lower + upper), with #
        text=text.replace("#"+sh, "#"+th).replace("#"+sh.upper(), "#"+th)
        # "R G B" space form (tailwind rgb(R G B/alpha))
        text=text.replace(f"{sr[0]} {sr[1]} {sr[2]}", f"{tr[0]} {tr[1]} {tr[2]}")
        # "R,G,B" and "R, G, B" comma forms (rgba())
        text=text.replace(f"{sr[0]},{sr[1]},{sr[2]}", f"{tr[0]},{tr[1]},{tr[2]}")
        text=text.replace(f"{sr[0]}, {sr[1]}, {sr[2]}", f"{tr[0]}, {tr[1]}, {tr[2]}")
    return text

# ---------- flower symbols (id kept as meiTulip so CSS + <use> stay unchanged) ----------
def rose(o,m,d,c=None):
    # Filled rose built like the tulip, shaped after the reference drawing:
    # rolled bud centre, overlapping cupped petals, curled lip + flipped tips,
    # sepals, green stem + two veined leaves. o=light, m=shade, d=line tone.
    return f'''<symbol id="meiTulip" viewBox="0 0 64 100">
    <path d="M33 46 C34 64 32 80 31 95" fill="none" stroke="#5f9e6e" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M31 72 C21 68 13 70 8 78 C16 82 26 80 31 72 Z" fill="#6fb97e"/>
    <path d="M13 74 C19 75 26 74 30 72" fill="none" stroke="#4e8c60" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M33 80 C43 76 51 78 56 86 C48 90 38 88 33 80 Z" fill="#84c98f"/>
    <path d="M51 82 C45 83 39 82 35 80" fill="none" stroke="#5aa06c" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M26 45 C27 51 37 51 38 45 C36 50 28 50 26 45 Z" fill="#5f9e6e"/>
    <path d="M24 46 L20 50 L27 48 Z M40 46 L44 50 L37 48 Z" fill="#5f9e6e"/>
    <g stroke="{d}" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round">
      <path d="M11 26 C9 15 17 9 25 10 C29 4 38 4 41 10 C49 8 56 15 53 26 C57 36 50 46 41 46 C36 51 27 51 23 46 C13 46 7 36 11 26 Z" fill="{o}"/>
      <path d="M11 26 C14 24 16 25 17 28 M53 26 C50 24 48 25 47 28 M25 10 C26 13 29 14 31 12 M41 10 C40 13 37 14 35 12" fill="none"/>
      <path d="M16 23 C15 12 49 11 48 23 C42 17 22 17 16 23 Z" fill="{m}"/>
      <path d="M21 25 C20 15 41 13 43 23 C38 19 27 19 21 25 Z" fill="{o}"/>
      <path d="M24 26 C23 19 38 17 40 24 C40 31 26 33 24 26 Z" fill="{m}"/>
      <path d="M27 23 C29 19 37 20 37 25 C36 29 29 29 29 26 C29 23 34 23 34 26" fill="none"/>
      <path d="M24 26 C26 30 33 31 38 28" fill="none"/>
      <path d="M13 28 C13 39 22 45 33 43 C27 40 21 34 22 26 C19 25 15 25 13 28 Z" fill="{o}"/>
      <path d="M51 28 C51 39 42 45 31 43 C37 39 43 34 42 26 C45 25 49 25 51 28 Z" fill="{o}"/>
      <path d="M22 34 C25 38 29 40 33 40 M42 34 C39 38 35 40 31 40" fill="none"/>
      <path d="M17 40 C22 48 42 48 47 40 C41 44 23 44 17 40 Z" fill="{m}"/>
    </g>
  </symbol>'''

TULIP = '''<symbol id="meiTulip" viewBox="0 0 64 96">
    <path d="M32 90 C32 74 32 60 32 50" fill="none" stroke="#6fb97e" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M32 74 C20 71 13 61 15 50 C26 53 33 63 32 74 Z" fill="#84c98f"/>
    <path d="M16 46 C13 35 16 25 22 23 C23 15 30 15 32 23 C34 15 41 15 42 23 C48 25 51 35 48 46 C40 53 24 53 16 46 Z" fill="#fb8ba6"/>
    <path d="M32 23 C30 15 24 16 23 24 C22 33 24 42 32 49 C40 42 42 33 41 24 C40 16 34 15 32 23 Z" fill="#f2637f"/>
  </symbol>'''

def _petals(cx,cy,tip,fill,n,off=0):
    p=f'<defs><path id="sp{off}" d="M{cx} {cy} C{cx-3} {cy-8} {cx-3} {tip+6} {cx} {tip} C{cx+3} {tip+6} {cx+3} {cy-8} {cx} {cy} Z"/></defs>'
    u="".join(f'<use href="#sp{off}" fill="{fill}" transform="rotate({int(off+360*i/n)} {cx} {cy})"/>' for i in range(n))
    return p+u
SUNFLOWER = ('<symbol id="meiTulip" viewBox="0 0 64 72">'
    '<path d="M32 58 C32 48 32 42 32 40" fill="none" stroke="#5f9e6e" stroke-width="3" stroke-linecap="round"/>'
    '<path d="M32 50 C24 48 19 42 20 35 C28 37 33 43 32 50 Z" fill="#6fb97e"/>'
    + _petals(32,30,3,"#f6b42a",12,0)
    + '<circle cx="32" cy="30" r="10.5" fill="#8a5a2b"/><circle cx="32" cy="30" r="10.5" fill="none" stroke="#6b4420" stroke-width="2"/>'
    + '</symbol>')

FORGETMENOT = ('<symbol id="meiTulip" viewBox="0 0 64 72">'
    '<defs><path id="fp" d="M0 0 C4 -5 11 -5 11 0 C11 5 4 5 0 0 Z"/></defs>'
    '<g transform="translate(24 20)">'
    + "".join(f'<use href="#fp" fill="#5b8fe0" transform="rotate({a})"/>' for a in (0,72,144,216,288))
    + '<circle r="2.4" fill="#f4d03f"/></g>'
    '<g transform="translate(42 30) scale(.85)">'
    + "".join(f'<use href="#fp" fill="#6f9fe8" transform="rotate({a})"/>' for a in (20,92,164,236,308))
    + '<circle r="2.4" fill="#f4d03f"/></g>'
    '<g transform="translate(30 40) scale(.9)">'
    + "".join(f'<use href="#fp" fill="#4f82d6" transform="rotate({a})"/>' for a in (40,112,184,256,328))
    + '<circle r="2.4" fill="#f4d03f"/></g>'
    '</symbol>')

EGG = ('<symbol id="meiTulip" viewBox="0 0 64 72">'
    '<ellipse cx="30" cy="66" rx="17" ry="3.2" fill="#f3d27a" opacity=".55"/>'
    '<path d="M30 8 C42 8 50 28 50 44 C50 58 41 66 30 66 C19 66 10 58 10 44 C10 28 18 8 30 8 Z" fill="#fff4c9" stroke="#e5a91a" stroke-width="2.4"/>'
    '<path d="M16 40 L22 35 L27 41 L33 34 L38 40 L44 35 L48 39" fill="none" stroke="#e5a91a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>'
    '<circle cx="22" cy="24" r="3" fill="#f6b73c"/><circle cx="37" cy="20" r="2.2" fill="#f6b73c"/><circle cx="40" cy="52" r="3.2" fill="#f6b73c"/><circle cx="21" cy="54" r="2.3" fill="#f6b73c"/><circle cx="31" cy="28" r="1.6" fill="#f6b73c"/>'
    '<g transform="translate(50 56) rotate(18)" fill="#d98a0b"><ellipse cx="0" cy="3" rx="4.6" ry="5.2"/><ellipse cx="-5" cy="-4.5" rx="1.9" ry="3.4" transform="rotate(-24 -5 -4.5)"/><ellipse cx="0" cy="-6.6" rx="1.9" ry="3.6"/><ellipse cx="5" cy="-4.5" rx="1.9" ry="3.4" transform="rotate(24 5 -4.5)"/></g>'
    '</symbol>')

# Skin-specific style layers (added just before </head>)
EGG_PINK = (EGG.replace("#f3d27a","#f9b8d3").replace("#fff4c9","#ffe8f2").replace("#e5a91a","#ec4f96")
            .replace("#f6b73c","#f9a8d4").replace("#d98a0b","#db2777"))

EXTRA_CSS = {
 "yellow": """<style id="mei-skin-butter">
/* Butter Dino skin: chunky, bouncy, butter-yellow UI */
:root{--bd-ink:#4a3200;--bd-edge:#b7791f;--bd-cream:#fffbea;--bd-soft:#fff3c4}
body{font-family:"Nunito","Quicksand","Varela Round","Segoe UI Rounded","Arial Rounded MT Bold","Segoe UI",system-ui,sans-serif!important;background:#fff3c4!important}
#meiRight,.bg-slate-50{background:var(--bd-cream)!important}
.inp,input:not([type=checkbox]):not([type=radio]),select,textarea{border-radius:16px!important;border:2px solid #f9dc7a!important;background:#fffdf3!important}
.inp:focus,input:focus,select:focus,textarea:focus{border-color:#eab308!important;box-shadow:0 0 0 4px rgba(250,204,21,.35)!important;outline:none}
#meiGenerate,button.rounded-lg,button.rounded,button.rounded-xl{border-radius:999px!important;font-weight:800!important;letter-spacing:.01em;box-shadow:0 5px 0 var(--bd-edge),0 10px 18px rgba(183,121,31,.25)!important;transition:transform .08s,box-shadow .08s!important}
#meiGenerate:active,button.rounded-lg:active,button.rounded:active,button.rounded-xl:active{transform:translateY(4px)!important;box-shadow:0 1px 0 var(--bd-edge)!important}
#meiGenerate{background:linear-gradient(180deg,#fde047,#facc15)!important;color:var(--bd-ink)!important;font-size:16px!important}
#meiGenerate:hover{filter:brightness(1.04)}
#meiHeader{background:linear-gradient(135deg,#a16207,#d97706 45%,#eab308)!important;box-shadow:inset 0 -6px 0 rgba(120,53,15,.18)}
#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn{background:linear-gradient(180deg,#fde047,#f59e0b)!important;color:var(--bd-ink)!important;box-shadow:0 5px 0 var(--bd-edge),0 12px 22px rgba(183,121,31,.35)!important;transition:transform .15s cubic-bezier(.3,1.6,.5,1)!important}
#meiChatBtn:hover,#meiHistoryBtn:hover,#meiHelpBtn:hover,#meiAdminBtn:hover{transform:translateY(-3px) scale(1.06)}
.mei-guide{background:var(--bd-soft)!important;border:2px dashed #f6c94c;border-radius:18px!important}
.mei-section{color:#a16207!important}
#outputArea{border-radius:20px!important}
.rounded-2xl,.rounded-xl,.shadow-lg{border-radius:22px!important}
::selection{background:#fde047}
.dark body,.dark #meiRight{background:#1f1606!important}
</style>""",
}
EXTRA_CSS["strawberry"] = (EXTRA_CSS["yellow"]
    .replace('id="mei-skin-butter"','id="mei-skin-strawberry"').replace("Butter Dino skin: chunky, bouncy, butter-yellow UI","Strawberry Dino skin: chunky, bouncy, pink UI")
    .replace("--bd-ink:#4a3200;--bd-edge:#b7791f;--bd-cream:#fffbea;--bd-soft:#fff3c4","--bd-ink:#5b0f33;--bd-edge:#c0266d;--bd-cream:#fff5f9;--bd-soft:#ffe4ef")
    .replace("background:#fff3c4!important","background:#ffe4ef!important")
    .replace("border:2px solid #f9dc7a!important;background:#fffdf3!important","border:2px solid #f9b8d3!important;background:#fffafc!important")
    .replace("border-color:#eab308!important;box-shadow:0 0 0 4px rgba(250,204,21,.35)!important","border-color:#ec4899!important;box-shadow:0 0 0 4px rgba(244,114,182,.35)!important")
    .replace("rgba(183,121,31,.25)","rgba(192,38,109,.25)").replace("rgba(183,121,31,.35)","rgba(192,38,109,.35)")
    .replace("#meiGenerate{background:linear-gradient(180deg,#fde047,#facc15)!important;color:var(--bd-ink)!important","#meiGenerate{background:linear-gradient(180deg,#f9a8d4,#f472b6)!important;color:#fff!important;text-shadow:0 1px 0 rgba(157,23,77,.35)")
    .replace("#meiHeader{background:linear-gradient(135deg,#a16207,#d97706 45%,#eab308)!important;box-shadow:inset 0 -6px 0 rgba(120,53,15,.18)}","#meiHeader{background:linear-gradient(135deg,#9d174d,#db2777 45%,#f472b6)!important;box-shadow:inset 0 -6px 0 rgba(131,24,67,.2)}")
    .replace("background:linear-gradient(180deg,#fde047,#f59e0b)!important;color:var(--bd-ink)!important","background:linear-gradient(180deg,#f9a8d4,#ec4899)!important;color:#fff!important")
    .replace("border:2px dashed #f6c94c","border:2px dashed #f472b6").replace(".mei-section{color:#a16207!important}",".mei-section{color:#be185d!important}")
    .replace("::selection{background:#fde047}","::selection{background:#fbcfe8}").replace("background:#1f1606!important","background:#1f0a14!important"))

FLOWERS = {
 "pink":   TULIP,
 "red":    rose("#e2566e","#c42f49","#7a0e1f"),
 "purple": rose("#bd73d8","#9d3fc4","#4c1478"),
 "orange": rose("#f0894a","#d9631f","#7a2c0c"),
 "amber":  SUNFLOWER,
 "yellow": EGG,
 "strawberry": EGG_PINK,
 "blue":   FORGETMENOT,
}

# ---------- denser, more-visible span layout (shared by every theme) ----------
SPANS = [
 # left,top,  s,  dx, r,  dur, del, fdur, fdel, op
 (3,62,1.3,30,-9,30,-4,19,-3,0.36),(8,20,0.9,40,7,34,-12,22,-8,0.30),
 (13,82,1.15,-24,5,26,-7,16,-11,0.33),(2,40,0.8,34,-12,32,-18,24,-5,0.28),
 (90,66,1.4,-32,10,31,-9,20,-14,0.37),(94,30,0.95,-28,-6,29,-3,18,-6,0.30),
 (85,84,1.1,26,8,27,-15,17,-9,0.33),(78,12,0.75,34,-10,33,-2,21,-7,0.27),
 (46,88,1.25,-20,4,28,-6,16,-13,0.35),(55,6,0.85,22,-8,34,-9,22,-16,0.29),
 (32,70,1.0,24,6,30,-11,19,-4,0.32),(66,74,1.2,-26,-7,31,-5,20,-12,0.34),
 (20,50,0.7,30,9,32,-14,23,-10,0.26),(72,46,0.9,-22,-5,29,-8,18,-15,0.30),
 (40,30,1.05,18,11,30,-10,17,-6,0.33),(60,58,0.8,-18,-9,33,-13,21,-8,0.28),
 (26,8,1.1,20,5,27,-7,16,-5,0.31),(50,78,0.95,-24,8,30,-16,19,-9,0.32),
]
def spans_html():
    out=[]
    for (l,t,s,dx,r,dur,dl,fd,fdl,op) in SPANS:
        out.append(f'  <span style="left:{l}%;top:{t}%;--s:{s};--dx:{dx}px;--r:{r}deg;--dur:{dur}s;--del:{dl}s;--fdur:{fd}s;--fdel:{fdl}s;--op:{op}"><svg><use href="#meiTulip"/></svg></span>')
    return "\n".join(out)

def flower_block(theme):
    return ('<div class="mei-tulips" aria-hidden="true">\n'
            '  <svg width="0" height="0" style="position:absolute" focusable="false">'+FLOWERS[theme]+'</svg>\n'
            + spans_html() + '\n</div>')

# locate the existing flower container in the base
k=BASE.find('<div class="mei-tulips"')
_last=[m.end() for m in re.finditer(r'#meiTulip"/></svg></span>', BASE) if m.end()>k and m.end()<k+6000]
close=BASE.find('</div>', max(_last))+6
CONTAINER_SPAN=(k,close)

# bump the flower size a touch more for visibility (shared CSS)
def css_bigger(text):
    return text.replace("width:calc(78px*var(--s,1))","width:calc(88px*var(--s,1))")

OUT = {  # theme -> output filename
 "pink":"index_openers_ilovechrissandra.html",
 "red":"index_openers_redrose.html",
 "purple":"index_openers_purplerose.html",
 "orange":"index_openers_orangerose.html",
 "amber":"index_openers_sunflower.html",
 "blue":"index_openers_bluebell.html",
 "yellow":"index_openers_butterdino.html",
 "strawberry":"index_openers_strawberrydino.html",
}
for theme,fname in OUT.items():
    t = BASE[:CONTAINER_SPAN[0]] + flower_block(theme) + BASE[CONTAINER_SPAN[1]:]
    t = swap_ramp(t, {"strawberry":"pink"}.get(theme, theme))      # identity for pink (and the pink playful skin)
    t = css_bigger(t)
    if theme in EXTRA_CSS:
        k = t.index("</head>"); t = t[:k] + EXTRA_CSS[theme] + "\n" + t[k:]
    (R/fname).write_text(t, encoding="utf-8")
    print(f"{theme:7s} -> {fname}  ({len(t)//1024}K)")
print("done")
