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
 "swamp":  ["eaf6fb","d4edf7","b0ddf0","88c9e6","62b3d8","4199c4","317ca7","2a6189","254b6e","1f3b59","13243b"],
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


LILY = ('<symbol id="meiTulip" viewBox="0 0 64 72">'
    '<ellipse cx="32" cy="62" rx="24" ry="5" fill="#88c9e6" opacity=".45"/>'
    '<path d="M32 30 C46 30 56 38 56 48 C56 58 45 64 32 64 C19 64 8 58 8 48 C8 39 17 31 29 30 L32 47 Z" fill="#7cc4a4" stroke="#3f8f73" stroke-width="2"/>'
    '<path d="M32 47 L20 41 M32 47 L22 56 M32 47 L44 57 M32 47 L48 44" stroke="#3f8f73" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>'
    '<circle cx="22" cy="20" r="7" fill="#eaf6fb" fill-opacity=".55" stroke="#62b3d8" stroke-width="1.8"/><circle cx="19.5" cy="17.5" r="1.8" fill="#fff"/>'
    '<circle cx="40" cy="12" r="4.5" fill="#eaf6fb" fill-opacity=".55" stroke="#62b3d8" stroke-width="1.6"/><circle cx="38.6" cy="10.6" r="1.1" fill="#fff"/>'
    '<circle cx="47" cy="24" r="3" fill="#eaf6fb" fill-opacity=".55" stroke="#9b8ec7" stroke-width="1.4"/>'
    '</symbol>')


DROP = ('<symbol id="meiTulip" viewBox="0 0 64 72">'
    '<ellipse cx="32" cy="66" rx="14" ry="3" fill="#7f1d1d" opacity=".5"/>'
    '<path d="M32 6 C36 20 50 32 50 46 C50 57 42 64 32 64 C22 64 14 57 14 46 C14 32 28 20 32 6 Z" fill="#9f1222" stroke="#4c0510" stroke-width="2"/>'
    '<path d="M24 44 C24 37 28 31 31 27" fill="none" stroke="#f87171" stroke-width="3" stroke-linecap="round" opacity=".55"/>'
    '<circle cx="47" cy="16" r="3.4" fill="#b91c1c" opacity=".8"/><circle cx="17" cy="22" r="2.2" fill="#b91c1c" opacity=".7"/>'
    '</symbol>')


SAKURA = ('<symbol id="meiTulip" viewBox="0 0 64 72">'
    + "".join('<path transform="rotate(%d 32 34)" d="M32 34 C25 26 24 15 29 9 L32 13 L35 9 C40 15 39 26 32 34 Z" fill="#fbcfe8" stroke="#f472b6" stroke-width="1.4"/>' % a for a in (0,72,144,216,288))
    + '<circle cx="32" cy="34" r="4.5" fill="#fde68a" stroke="#f59e0b" stroke-width="1"/>'
    + "".join('<line x1="32" y1="34" x2="%.1f" y2="%.1f" stroke="#db2777" stroke-width="1"/>' % (32+9*__import__("math").cos(__import__("math").radians(a)),34+9*__import__("math").sin(__import__("math").radians(a))) for a in (18,90,162,234,306))
    + '</symbol>')
LANTERN = ('<symbol id="meiTulip" viewBox="0 0 64 72">'
    '<defs><radialGradient id="lnG" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#fff7cc"/><stop offset=".55" stop-color="#fbbf24"/><stop offset="1" stop-color="#ea7a12"/></radialGradient></defs>'
    '<ellipse cx="32" cy="38" rx="22" ry="26" fill="#fde68a" opacity=".25"/>'
    '<rect x="25" y="10" width="14" height="5" rx="2" fill="#7c3aed"/><rect x="25" y="60" width="14" height="5" rx="2" fill="#7c3aed"/>'
    '<path d="M22 15 H42 C49 24 49 51 42 60 H22 C15 51 15 24 22 15 Z" fill="url(#lnG)" stroke="#b45309" stroke-width="1.2"/>'
    '<path d="M32 15 V60 M26 16 C22 30 22 45 26 59 M38 16 C42 30 42 45 38 59" stroke="#b45309" stroke-width=".9" opacity=".5" fill="none"/>'
    '<path d="M27 6 C29 2 35 2 37 6 L32 9 Z M27 6 L24 3 M37 6 L40 3" fill="#f9a8d4" stroke="#db2777" stroke-width="1"/>'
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

EXTRA_CSS["swamp"] = """<style id="mei-skin-swamp">
/* Swamp Splash skin: soft aqua + deep navy, pale blue-grey belly tones, lilac accents, gentle water motion */
:root{--sw-ink:#13243b;--sw-navy:#254b6e;--sw-aqua:#62b3d8;--sw-aqua2:#88c9e6;--sw-belly:#e3edf3;--sw-mist:#f3f8fb;--sw-lilac:#9b8ec7;--sw-edge:#1f3b59}
body{font-family:"Nunito","Quicksand","Varela Round","Segoe UI Rounded","Segoe UI",system-ui,sans-serif!important;background:linear-gradient(180deg,#dcebf3,#e9f2f7 40%,#e3edf3)!important}
#meiRight,.bg-slate-50{background:var(--sw-mist)!important}
/* rising bubbles behind everything */
body::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:-1;opacity:.6;
  background-image:radial-gradient(circle at 30% 30%,rgba(255,255,255,.95) 0 2px,rgba(136,201,230,.55) 3px,transparent 7px),
    radial-gradient(circle at 30% 30%,rgba(255,255,255,.9) 0 1.5px,rgba(98,179,216,.45) 2.5px,transparent 5px),
    radial-gradient(circle at 30% 30%,rgba(255,255,255,.9) 0 2.5px,rgba(155,142,199,.35) 4px,transparent 10px);
  background-size:260px 340px,190px 260px,420px 520px;background-position:20px 0,120px 60px,60px 200px;animation:swBubbles 28s linear infinite}
@keyframes swBubbles{to{background-position:20px -340px,120px -460px,60px -320px}}
/* header: navy-to-aqua with a slowly rolling wave along the bottom */
#meiHeader{background:linear-gradient(135deg,#1f3b59,#2a6189 45%,#4199c4)!important;position:relative;overflow:hidden;box-shadow:inset 0 -5px 0 rgba(19,36,59,.25)}
#meiHeader::after{content:"";position:absolute;left:0;right:0;bottom:-2px;height:18px;pointer-events:none;opacity:.55;
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 18'%3E%3Cpath d='M0 9 Q15 0 30 9 T60 9 T90 9 T120 9 V18 H0Z' fill='%23b0ddf0'/%3E%3C/svg%3E") repeat-x;background-size:120px 18px;animation:swWave 9s linear infinite}
@keyframes swWave{to{background-position:120px 0}}
/* inputs: rounded, pale, aqua ripple on focus */
.inp,input:not([type=checkbox]):not([type=radio]),select,textarea{border-radius:16px!important;border:2px solid #b0ddf0!important;background:#fbfdfe!important;transition:box-shadow .25s,border-color .25s!important}
.inp:focus,input:focus,select:focus,textarea:focus{border-color:var(--sw-aqua)!important;box-shadow:0 0 0 4px rgba(98,179,216,.28),0 0 0 9px rgba(98,179,216,.10)!important;outline:none}
/* buttons: chunky pebbles that press down, with a water ripple */
#meiGenerate,button.rounded-lg,button.rounded,button.rounded-xl{position:relative;overflow:hidden;border-radius:999px!important;font-weight:800!important;box-shadow:0 5px 0 var(--sw-edge),0 10px 18px rgba(31,59,89,.22)!important;transition:transform .08s,box-shadow .08s,filter .2s!important}
#meiGenerate:active,button.rounded-lg:active,button.rounded:active,button.rounded-xl:active{transform:translateY(4px)!important;box-shadow:0 1px 0 var(--sw-edge)!important}
#meiGenerate::after,button.rounded-lg::after,button.rounded::after,button.rounded-xl::after{content:"";position:absolute;left:50%;top:50%;width:12px;height:12px;border-radius:50%;border:2px solid rgba(255,255,255,.85);transform:translate(-50%,-50%) scale(0);opacity:0;pointer-events:none}
#meiGenerate:active::after,button.rounded-lg:active::after,button.rounded:active::after,button.rounded-xl:active::after{animation:swRipple .55s ease-out}
@keyframes swRipple{0%{transform:translate(-50%,-50%) scale(0);opacity:.9}100%{transform:translate(-50%,-50%) scale(14);opacity:0}}
#meiGenerate{background:linear-gradient(110deg,#4199c4 0%,#62b3d8 40%,#9fd6ee 50%,#62b3d8 60%,#4199c4 100%)!important;background-size:250% 100%!important;color:#fff!important;font-size:16px!important;text-shadow:0 1px 0 rgba(19,36,59,.35);animation:swShimmer 6s ease-in-out infinite}
@keyframes swShimmer{0%,100%{background-position:100% 0}50%{background-position:0 0}}
#meiGenerate:hover{filter:brightness(1.05)}
/* floating buttons bob gently, like they're floating on water */
#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn{background:radial-gradient(circle at 35% 30%,#9fd6ee,#4199c4 70%)!important;color:#fff!important;box-shadow:0 5px 0 var(--sw-edge),0 12px 22px rgba(31,59,89,.3)!important;animation:swBob 4.5s ease-in-out infinite}
#meiHistoryBtn{animation-delay:-1.5s}#meiHelpBtn{animation-delay:-3s}#meiAdminBtn{animation-delay:-2.2s}
#meiChatBtn:hover,#meiHistoryBtn:hover,#meiHelpBtn:hover,#meiAdminBtn:hover{animation-play-state:paused;transform:translateY(-3px) scale(1.06)}
@keyframes swBob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-5px) rotate(-2deg)}}
.mei-guide{background:#eef5f9!important;border:2px dashed var(--sw-aqua2);border-radius:18px!important}
.mei-section{color:#6d5fa6!important}
#outputArea{border-radius:20px!important}
.rounded-2xl,.rounded-xl,.shadow-lg{border-radius:22px!important}
::selection{background:#b0ddf0}
.dark body{background:linear-gradient(180deg,#0e1a2a,#13243b)!important}.dark #meiRight{background:#0f1d2e!important}
@media (prefers-reduced-motion:reduce){body::before,#meiHeader::after,#meiGenerate,#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn{animation:none!important}}
</style>"""

EXTRA_CSS["crimson"] = """<script>document.documentElement.classList.add('dark');</script>
<style id="mei-skin-crimson">
/* Crimson Eclipse skin: near-black surfaces, blood-red accents, dripping header, eerie motion. Always dark. */
:root{--cr-bg:#0b0a0c;--cr-card:#121014;--cr-card2:#18141a;--cr-line:#3a141b;--cr-red:#b91c1c;--cr-red2:#dc2626;--cr-blood:#7f0d16;--cr-text:#e7dfe1;--cr-dim:#9c8f93}
html,body{background:radial-gradient(ellipse at 50% -10%,#2a070c 0%,#0b0a0c 55%) fixed,#0b0a0c!important;color:var(--cr-text)!important;font-family:"Inter","Segoe UI",system-ui,sans-serif!important}
body::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:-1;background:radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,.65) 100%);animation:crBreath 7s ease-in-out infinite}
@keyframes crBreath{0%,100%{opacity:.85}50%{opacity:1}}
#meiRight,.bg-slate-50,.bg-white,.dark .bg-slate-900,.dark .bg-slate-800,.dark .bg-gray-900,.dark .bg-gray-800{background:var(--cr-card)!important}
.rounded-2xl,.shadow-lg{border-color:var(--cr-line)!important}
label,.text-slate-500,.text-slate-600,.text-gray-500,.text-gray-600{color:var(--cr-dim)!important}
/* header: black to dried-blood red, slow drips along the bottom, title with a faint glitch */
#meiHeader{background:linear-gradient(135deg,#050405,#1c0508 45%,#4a0a12)!important;position:relative;overflow:visible!important;box-shadow:0 6px 30px rgba(127,13,22,.45)!important;border-bottom:1px solid #5a0d16}
#meiHeader::after{content:"";position:absolute;left:0;right:0;top:100%;height:26px;pointer-events:none;z-index:3;transform-origin:top;
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 26'%3E%3Cpath d='M0 0H240V3C232 3 231 9 228 9S225 3 214 3C206 3 205 18 201 18S197 3 186 3C176 3 175 7 172 7S168 3 152 3C146 3 145 24 140 24S135 3 126 3C114 3 113 11 110 11S106 3 92 3C84 3 83 15 79 15S75 3 62 3C52 3 51 8 48 8S44 3 33 3C26 3 25 21 20 21S15 3 8 3H0Z' fill='%234a0a12'/%3E%3C/svg%3E") repeat-x;background-size:240px 26px;animation:crDrip 6s ease-in-out infinite}
@keyframes crDrip{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.35)}}
#meiHeader h1,#meiHeader .text-2xl,#meiHeader .text-xl{text-shadow:0 0 12px rgba(220,38,38,.55);animation:crGlitch 9s infinite}
@keyframes crGlitch{0%,92%,100%{text-shadow:0 0 12px rgba(220,38,38,.55);transform:none}93%{text-shadow:-2px 0 #dc2626,2px 0 #450a0a;transform:translateX(1px)}94%{text-shadow:2px 0 #dc2626,-2px 0 #000;transform:translateX(-1px)}95%{text-shadow:0 0 12px rgba(220,38,38,.55);transform:none}}
/* inputs */
.inp,input:not([type=checkbox]):not([type=radio]),select,textarea{background:#0f0d10!important;color:var(--cr-text)!important;border:1px solid var(--cr-line)!important;border-radius:10px!important;transition:box-shadow .25s,border-color .25s!important}
.inp:focus,input:focus,select:focus,textarea:focus{border-color:var(--cr-red2)!important;box-shadow:0 0 0 3px rgba(185,28,28,.30),0 0 18px rgba(220,38,38,.25)!important;outline:none}
input::placeholder,textarea::placeholder{color:#6b5d61!important}
select option{background:#121014;color:#e7dfe1}
/* buttons: black with a crimson edge, glow on hover, press down, red ripple */
#meiGenerate,button.rounded-lg,button.rounded,button.rounded-xl{position:relative;overflow:hidden;border-radius:10px!important;font-weight:800!important;letter-spacing:.03em;background:#141015!important;color:#f3e9eb!important;border:1px solid #5a0d16!important;box-shadow:0 3px 0 #000,0 0 0 rgba(220,38,38,0)!important;transition:transform .08s,box-shadow .25s,border-color .25s!important}
#meiGenerate:hover,button.rounded-lg:hover,button.rounded:hover,button.rounded-xl:hover{border-color:#dc2626!important;box-shadow:0 3px 0 #000,0 0 16px rgba(220,38,38,.45)!important}
#meiGenerate:active,button.rounded-lg:active,button.rounded:active,button.rounded-xl:active{transform:translateY(2px)!important;box-shadow:0 1px 0 #000!important}
#meiGenerate::after,button.rounded-lg::after,button.rounded::after,button.rounded-xl::after{content:"";position:absolute;left:50%;top:50%;width:10px;height:10px;border-radius:50%;background:rgba(220,38,38,.55);transform:translate(-50%,-50%) scale(0);opacity:0;pointer-events:none}
#meiGenerate:active::after,button.rounded-lg:active::after,button.rounded:active::after,button.rounded-xl:active::after{animation:crSplash .5s ease-out}
@keyframes crSplash{0%{transform:translate(-50%,-50%) scale(0);opacity:.9}100%{transform:translate(-50%,-50%) scale(16);opacity:0}}
#meiGenerate{background:linear-gradient(180deg,#b91c1c,#7f0d16)!important;border-color:#dc2626!important;font-size:16px!important;text-transform:uppercase;animation:crPulse 2.4s ease-in-out infinite}
@keyframes crPulse{0%,100%{box-shadow:0 3px 0 #2b0306,0 0 0 rgba(220,38,38,0)}12%{box-shadow:0 3px 0 #2b0306,0 0 22px rgba(220,38,38,.6)}24%{box-shadow:0 3px 0 #2b0306,0 0 6px rgba(220,38,38,.2)}36%{box-shadow:0 3px 0 #2b0306,0 0 20px rgba(220,38,38,.55)}}
/* floating buttons: dark orbs with a beating red ring */
#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn{background:radial-gradient(circle at 35% 30%,#3a0a10,#0b0a0c 70%)!important;color:#fca5a5!important;border:1px solid #7f0d16!important;animation:crRing 3s ease-in-out infinite}
#meiHistoryBtn{animation-delay:-1s}#meiHelpBtn{animation-delay:-2s}
@keyframes crRing{0%,100%{box-shadow:0 0 0 0 rgba(220,38,38,.0),0 8px 20px rgba(0,0,0,.6)}50%{box-shadow:0 0 0 6px rgba(220,38,38,.18),0 8px 20px rgba(0,0,0,.6)}}
.mei-guide{background:#140c0f!important;border:1px dashed #7f1d1d!important;color:var(--cr-text)!important;border-radius:12px!important}
.mei-section{color:#f87171!important}
#outputArea{background:#0f0d10!important;color:#f3e9eb!important;border-color:var(--cr-line)!important}
.mei-empty,.dark .mei-line.mei-empty{background:#2a0b10!important;border-left-color:#dc2626!important}.has-empty{color:#f87171!important}
::selection{background:#7f0d16;color:#fff}
::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-track{background:#0b0a0c}::-webkit-scrollbar-thumb{background:#4a0a12;border-radius:8px}::-webkit-scrollbar-thumb:hover{background:#7f0d16}
@media (prefers-reduced-motion:reduce){body::before,#meiHeader::after,#meiHeader h1,#meiHeader .text-2xl,#meiHeader .text-xl,#meiGenerate,#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn{animation:none!important}}
</style>"""

EXTRA_CSS["sakura"] = """<style id="mei-skin-sakura">
/* Sakura Breeze skin: blush & deep-rose palette, petal-shaped controls, falling/sliding petals, swaying branch */
:root{--sk-ink:#5b1a3a;--sk-rose:#db2777;--sk-blush:#fbcfe8;--sk-mist:#fff5f8;--sk-bark:#6b3a2a}
body{font-family:"Quicksand","Nunito","Segoe UI Rounded","Segoe UI",system-ui,sans-serif!important;background:linear-gradient(170deg,#fff1f6,#fde7ef 45%,#fbe4ee)!important}
#meiRight,.bg-slate-50{background:var(--sk-mist)!important}
#meiHeader{background:linear-gradient(120deg,#9d174d,#db2777 50%,#f9a8d4)!important;position:relative;overflow:hidden}
#meiHeader::before{content:"";position:absolute;right:-10px;top:-6px;width:300px;height:110%;pointer-events:none;opacity:.9;transform-origin:100% 0;animation:skSway 7s ease-in-out infinite;
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 90'%3E%3Cpath d='M300 6 C240 10 200 22 150 30 C110 36 80 52 40 58' stroke='%236b3a2a' stroke-width='5' fill='none' stroke-linecap='round'/%3E%3Cpath d='M210 18 C200 34 190 40 176 46 M120 34 C118 48 110 56 98 62' stroke='%236b3a2a' stroke-width='3' fill='none' stroke-linecap='round'/%3E%3Cg fill='%23fde2ec' stroke='%23f9a8d4'%3E%3Ccircle cx='60' cy='54' r='7'/%3E%3Ccircle cx='96' cy='60' r='6'/%3E%3Ccircle cx='140' cy='30' r='8'/%3E%3Ccircle cx='176' cy='46' r='7'/%3E%3Ccircle cx='205' cy='20' r='6'/%3E%3Ccircle cx='245' cy='12' r='8'/%3E%3Ccircle cx='280' cy='8' r='6'/%3E%3C/g%3E%3Cg fill='%23f472b6'%3E%3Ccircle cx='60' cy='54' r='2'/%3E%3Ccircle cx='140' cy='30' r='2.4'/%3E%3Ccircle cx='245' cy='12' r='2.4'/%3E%3Ccircle cx='176' cy='46' r='2'/%3E%3C/g%3E%3C/svg%3E") no-repeat right top/contain}
@keyframes skSway{0%,100%{transform:rotate(0)}50%{transform:rotate(-2.5deg)}}
.inp,input:not([type=checkbox]):not([type=radio]),select,textarea{border-radius:14px 4px 14px 4px!important;border:2px solid #f9c6dc!important;background:#fffafc!important;transition:box-shadow .3s,border-color .3s,border-radius .3s!important}
.inp:focus,input:focus,select:focus,textarea:focus{border-color:#ec4899!important;border-radius:4px 14px 4px 14px!important;box-shadow:0 0 0 4px rgba(244,114,182,.22)!important;outline:none}
#meiGenerate,button.rounded-lg,button.rounded,button.rounded-xl{position:relative;overflow:hidden;border-radius:18px 5px 18px 5px!important;font-weight:700!important;box-shadow:0 4px 0 #be185d,0 8px 16px rgba(219,39,119,.22)!important;transition:transform .1s,box-shadow .1s,border-radius .35s!important}
#meiGenerate:hover,button.rounded-lg:hover,button.rounded:hover,button.rounded-xl:hover{border-radius:5px 18px 5px 18px!important}
#meiGenerate:active,button.rounded-lg:active,button.rounded:active,button.rounded-xl:active{transform:translateY(3px)!important;box-shadow:0 1px 0 #be185d!important}
#meiGenerate::after,button.rounded-lg::after,button.rounded::after,button.rounded-xl::after{content:"🌸";position:absolute;left:50%;top:50%;font-size:14px;transform:translate(-50%,-50%) scale(0);opacity:0;pointer-events:none}
#meiGenerate:active::after,button.rounded-lg:active::after,button.rounded:active::after,button.rounded-xl:active::after{animation:skBloom .6s ease-out}
@keyframes skBloom{0%{transform:translate(-50%,-50%) scale(.2) rotate(0);opacity:1}100%{transform:translate(-50%,-90%) scale(2.2) rotate(90deg);opacity:0}}
#meiGenerate{background:linear-gradient(110deg,#db2777,#f472b6 45%,#fbcfe8 50%,#f472b6 55%,#db2777)!important;background-size:240% 100%!important;color:#fff!important;font-size:16px!important;animation:skShine 5s ease-in-out infinite}
@keyframes skShine{0%,100%{background-position:100% 0}50%{background-position:0 0}}
#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn{background:radial-gradient(circle at 35% 30%,#fbcfe8,#ec4899 75%)!important;color:#fff!important;box-shadow:0 4px 0 #be185d,0 10px 20px rgba(219,39,119,.3)!important;animation:skFloat 5s ease-in-out infinite}
#meiHistoryBtn{animation-delay:-1.6s}#meiHelpBtn{animation-delay:-3.2s}
@keyframes skFloat{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-4px) rotate(4deg)}}
.mei-guide{background:#fff0f6!important;border:2px dashed #f9a8d4;border-radius:16px 4px 16px 4px!important}
.mei-section{color:#be185d!important}
::selection{background:#fbcfe8}
#skPetals{position:fixed;inset:0;pointer-events:none;z-index:40;overflow:hidden}
#skPetals i{position:absolute;top:-30px;width:14px;height:11px;background:radial-gradient(ellipse at 30% 30%,#fff 0,#fbcfe8 35%,#f9a8d4 75%);border-radius:14px 0 14px 0;opacity:.9;box-shadow:0 1px 2px rgba(190,24,93,.15);animation:skFall linear infinite}
@keyframes skFall{0%{transform:translate(0,0) rotate(0) rotateX(0)}25%{transform:translate(var(--dx1),25vh) rotate(90deg) rotateX(60deg)}50%{transform:translate(var(--dx2),50vh) rotate(180deg) rotateX(0)}75%{transform:translate(var(--dx3),75vh) rotate(270deg) rotateX(60deg)}100%{transform:translate(var(--dx4),106vh) rotate(360deg) rotateX(0)}}
#skPetals i.slide{animation-name:skSlide;top:auto}
@keyframes skSlide{0%{transform:translate(0,0) rotate(0);opacity:0}10%{opacity:.9}100%{transform:translate(var(--dx4),-30px) rotate(540deg);opacity:0}}
@media (prefers-reduced-motion:reduce){#skPetals,#meiHeader::before,#meiGenerate,#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn{animation:none!important}#skPetals{display:none}}
</style>
<script>(function(){
  if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  function go(){ var box=document.createElement("div"); box.id="skPetals"; document.body.appendChild(box);
    function petal(slide){ var p=document.createElement("i"), w=window.innerWidth, d=9+Math.random()*9, s=.7+Math.random()*.7;
      p.style.left=(slide?-20:Math.random()*w)+"px"; if(slide){ p.className="slide"; p.style.bottom=(Math.random()*40)+"px"; }
      p.style.width=(14*s)+"px"; p.style.height=(11*s)+"px"; p.style.animationDuration=(slide?6+Math.random()*4:d)+"s";
      var drift=slide?w*.9:(Math.random()*240-120); ["--dx1","--dx2","--dx3","--dx4"].forEach(function(k,i){ p.style.setProperty(k,(slide?drift*(i+1)/4:drift*(i%2?1:-.6)*(i+1)/4)+"px"); });
      box.appendChild(p); setTimeout(function(){ p.remove(); },(slide?10:d)*1000+500); }
    for(var i=0;i<6;i++) setTimeout(function(){ petal(false); },i*700);
    setInterval(function(){ if(document.hidden) return; if(box.childNodes.length<14) petal(false); },1600);          // a few petals drifting down
    setInterval(function(){ if(document.hidden) return; var n=4+Math.floor(Math.random()*4); for(var j=0;j<n;j++) setTimeout(function(){ petal(true); },j*260); },22000);   // the occasional breeze sliding petals across
  }
  if(document.body) go(); else document.addEventListener("DOMContentLoaded",go);
})();</script>"""

EXTRA_CSS["lantern"] = """<style id="mei-skin-lantern">
/* Lantern Ribbon skin: lavender & royal purple, gold braid trim, pastel bows, floating lanterns, twinkles */
:root{--ln-ink:#3b1d5e;--ln-purple:#7c3aed;--ln-lav:#ede4ff;--ln-gold:#f5b942;--ln-gold2:#fde68a;--ln-bow:#f9a8d4;--ln-bow2:#ec4899}
body{font-family:"Nunito","Quicksand","Segoe UI Rounded","Segoe UI",system-ui,sans-serif!important;background:radial-gradient(ellipse at 50% 0,#f5efff,#ece3ff 55%,#e6dcfb)!important}
#meiRight,.bg-slate-50{background:#faf7ff!important}
#meiHeader{background:linear-gradient(135deg,#3b1d5e,#6d28d9 55%,#a78bfa)!important;position:relative;overflow:hidden;padding-bottom:14px!important}
#meiHeader::after{content:"";position:absolute;left:0;right:0;bottom:0;height:12px;pointer-events:none;
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 12'%3E%3Cpath d='M0 6 C5 0 15 0 20 6 S35 12 40 6' stroke='%23f5b942' stroke-width='3.2' fill='none'/%3E%3Cpath d='M0 6 C5 12 15 12 20 6 S35 0 40 6' stroke='%23fde68a' stroke-width='3.2' fill='none'/%3E%3C/svg%3E") repeat-x;background-size:40px 12px;animation:lnBraid 10s linear infinite}
@keyframes lnBraid{to{background-position:40px 0}}
.inp,input:not([type=checkbox]):not([type=radio]),select,textarea{border-radius:14px!important;border:2px solid #d8c8fb!important;background:#fffdff!important;transition:box-shadow .3s,border-color .3s!important}
.inp:focus,input:focus,select:focus,textarea:focus{border-color:var(--ln-gold)!important;box-shadow:0 0 0 4px rgba(245,185,66,.25),0 0 14px rgba(167,139,250,.35)!important;outline:none}
#meiGenerate,button.rounded-lg,button.rounded,button.rounded-xl{position:relative;border-radius:999px!important;font-weight:800!important;box-shadow:0 4px 0 #5b21b6,0 8px 16px rgba(91,33,182,.22)!important;transition:transform .1s,box-shadow .1s!important}
#meiGenerate:active,button.rounded-lg:active,button.rounded:active,button.rounded-xl:active{transform:translateY(3px)!important;box-shadow:0 1px 0 #5b21b6!important}
#meiGenerate::before,button.rounded-lg::before,button.rounded-xl::before{content:"";position:absolute;top:-7px;right:10px;width:22px;height:13px;pointer-events:none;transition:transform .25s;
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 22 13'%3E%3Cpath d='M11 6.5 C7 1 1 0 1 4 S7 12 11 6.5 Z M11 6.5 C15 1 21 0 21 4 S15 12 11 6.5 Z' fill='%23f9a8d4' stroke='%23db2777' stroke-width='1'/%3E%3Ccircle cx='11' cy='6.5' r='2.4' fill='%23ec4899'/%3E%3C/svg%3E") no-repeat center/contain}
#meiGenerate:hover::before,button.rounded-lg:hover::before,button.rounded-xl:hover::before{transform:rotate(-12deg) scale(1.15)}
#meiGenerate{background:linear-gradient(110deg,#7c3aed,#a78bfa 40%,#fde68a 50%,#a78bfa 60%,#7c3aed)!important;background-size:250% 100%!important;color:#fff!important;font-size:16px!important;text-shadow:0 1px 0 rgba(59,29,94,.4);animation:lnGlow 5.5s ease-in-out infinite}
@keyframes lnGlow{0%,100%{background-position:100% 0}50%{background-position:0 0}}
#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn{background:radial-gradient(circle at 35% 30%,#c4b5fd,#7c3aed 72%)!important;color:#fff!important;box-shadow:0 4px 0 #4c1d95,0 0 0 3px rgba(245,185,66,.55),0 10px 20px rgba(76,29,149,.3)!important;animation:lnSway 4.6s ease-in-out infinite}
#meiHistoryBtn{animation-delay:-1.5s}#meiHelpBtn{animation-delay:-3s}
@keyframes lnSway{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-5px) rotate(3deg)}}
.mei-guide{background:#f6f0ff!important;border:2px dashed #c4b5fd;border-radius:16px!important}
.mei-section{color:#7c3aed!important}
::selection{background:#fde68a}
#lnSky{position:fixed;inset:0;pointer-events:none;z-index:40;overflow:hidden}
#lnSky .ln{position:absolute;bottom:-60px;width:22px;height:30px;border-radius:40% 40% 45% 45%;background:radial-gradient(ellipse at 50% 45%,#fff7cc 0,#fbbf24 45%,#ea7a12 100%);box-shadow:0 0 14px 4px rgba(251,191,36,.55);opacity:.85;animation:lnRise linear infinite}
#lnSky .ln::before{content:"";position:absolute;left:4px;right:4px;top:-3px;height:4px;border-radius:2px;background:#7c3aed}
#lnSky .ln::after{content:"";position:absolute;inset:0;border-radius:inherit;animation:lnFlicker 1.6s ease-in-out infinite alternate;background:radial-gradient(ellipse at 50% 55%,rgba(255,255,255,.65),transparent 60%)}
@keyframes lnRise{0%{transform:translate(0,0) scale(1);opacity:0}8%{opacity:.85}100%{transform:translate(var(--dx),-115vh) scale(.6);opacity:0}}
@keyframes lnFlicker{from{opacity:.4}to{opacity:1}}
#lnSky .tw{position:absolute;width:10px;height:10px;background:radial-gradient(circle,#fff 0,#fde68a 40%,transparent 70%);animation:lnTwinkle 2.4s ease-in-out forwards}
@keyframes lnTwinkle{0%,100%{transform:scale(0) rotate(0);opacity:0}50%{transform:scale(1.4) rotate(45deg);opacity:1}}
@media (prefers-reduced-motion:reduce){#lnSky{display:none}#meiHeader::after,#meiGenerate,#meiChatBtn,#meiHistoryBtn,#meiHelpBtn,#meiAdminBtn{animation:none!important}}
</style>
<script>(function(){
  if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  function go(){ var sky=document.createElement("div"); sky.id="lnSky"; document.body.appendChild(sky);
    function lantern(){ var l=document.createElement("i"), s=.6+Math.random()*.8, d=16+Math.random()*12; l.className="ln";
      l.style.left=(Math.random()*96)+"vw"; l.style.transform="scale("+s+")"; l.style.width=(22*s)+"px"; l.style.height=(30*s)+"px";
      l.style.animationDuration=d+"s"; l.style.setProperty("--dx",(Math.random()*160-80)+"px"); sky.appendChild(l); setTimeout(function(){ l.remove(); },d*1000+400); }
    function twinkle(){ var t=document.createElement("i"); t.className="tw"; t.style.left=(Math.random()*98)+"vw"; t.style.top=(Math.random()*90)+"vh"; sky.appendChild(t); setTimeout(function(){ t.remove(); },2600); }
    for(var i=0;i<3;i++) setTimeout(lantern,i*2500);
    setInterval(function(){ if(!document.hidden&&sky.querySelectorAll(".ln").length<7) lantern(); },4200);
    setInterval(function(){ if(!document.hidden) twinkle(); },1300);
  }
  if(document.body) go(); else document.addEventListener("DOMContentLoaded",go);
})();</script>"""

exec(open(__import__("os").path.join(__import__("os").path.dirname(__file__),"skins_v2.py"),encoding="utf-8").read())

FLOWERS = {
 "pink":   TULIP,
 "red":    rose("#e2566e","#c42f49","#7a0e1f"),
 "purple": rose("#bd73d8","#9d3fc4","#4c1478"),
 "orange": rose("#f0894a","#d9631f","#7a2c0c"),
 "amber":  SUNFLOWER_MOTIF,
 "yellow": EGG,
 "strawberry": EGG_PINK,
 "swamp": LILY,
 "crimson": DROP,
 "sakura": SAKURA,
 "lantern": LANTERN,
 "bow": BOW_MOTIF,
 "honey": HONEY_MOTIF,
 "carnation": CARN_MOTIF,
 "constellation": CON_MOTIF,
 "starlit": STARLIT_MOTIF,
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
 "swamp":"index_openers_swampsplash.html",
 "crimson":"index_openers_crimsoneclipse.html",
 "sakura":"index_openers_sakurabreeze.html",
 "lantern":"index_openers_lanternribbon.html",
 "bow":"index_openers_ribbonpop.html",
 "honey":"index_openers_honeybear.html",
 "carnation":"index_openers_purplecarnation.html",
 "constellation":"index_openers_constellation.html",
 "starlit":"index_openers_starlitcarnation.html",
}
for theme,fname in OUT.items():
    t = BASE[:CONTAINER_SPAN[0]] + flower_block(theme) + BASE[CONTAINER_SPAN[1]:]
    t = swap_ramp(t, {"strawberry":"pink","crimson":"red","sakura":"pink","lantern":"purple","bow":"red","honey":"amber","carnation":"purple","constellation":"blue","starlit":"purple"}.get(theme, theme))      # identity for pink (and the pink playful skin)
    t = css_bigger(t)
    if theme in EXTRA_CSS:
        k = t.index("</head>"); t = t[:k] + EXTRA_CSS[theme] + "\n" + t[k:]
    (R/fname).write_text(t, encoding="utf-8")
    print(f"{theme:7s} -> {fname}  ({len(t)//1024}K)")
print("done")
