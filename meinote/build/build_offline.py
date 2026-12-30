import base64, re, pathlib
R = pathlib.Path(__file__).resolve().parents[1]
import subprocess, sys
subprocess.run([sys.executable, str(pathlib.Path(__file__).resolve().parent / "sync_castools.py")], check=True)   # keep CasTools text in step with the library
subprocess.run([sys.executable, str(pathlib.Path(__file__).resolve().parent / "make_quiz.py")], check=True)       # rebuild the quiz question bank from the library
TOOLS = ["MeiScript_V.0.1.0.html","ccast-calculator.html","ccast-us-tz.html","missed-interaction-tracker.html"]
SHIFTS = [
 ("index_openers.html","legacy/index_openers.html"),
 ("index_midshift.html","legacy/index_midshift.html"),
 ("index_closers.html","legacy/index_closers.html"),
 ("index_openers_ilovechrissandra.html","legacy/index_midshift.html"),
 ("index_openers_redrose.html","legacy/index_midshift.html"),
 ("index_openers_purplerose.html","legacy/index_midshift.html"),
 ("index_openers_orangerose.html","legacy/index_midshift.html"),
 ("index_openers_sunflower.html","legacy/index_midshift.html"),
 ("index_openers_bluebell.html","legacy/index_midshift.html"),
 ("index_openers_butterdino.html","legacy/index_midshift.html"),
 ("index_openers_strawberrydino.html","legacy/index_midshift.html"),
 ("index_openers_swampsplash.html","legacy/index_midshift.html"),
 ("index_openers_crimsoneclipse.html","legacy/index_midshift.html"),
 ("index_openers_sakurabreeze.html","legacy/index_midshift.html"),
 ("index_openers_lanternribbon.html","legacy/index_midshift.html"),
 ("index_openers_ribbonpop.html","legacy/index_midshift.html"),
 ("index_openers_honeybear.html","legacy/index_midshift.html"),
 ("index_openers_purplecarnation.html","legacy/index_midshift.html"),
 ("index_openers_constellation.html","legacy/index_midshift.html"),
 ("index_openers_starlitcarnation.html","legacy/index_midshift.html"),
]
b64 = lambda data: base64.b64encode(data).decode()
tool_b64 = {t: b64((R/t).read_bytes()) for t in TOOLS}

def find_style(html, needle):
    for m in re.finditer(r"<style>.*?</style>", html, re.S):
        if needle.lower() in m.group(0).lower(): return m.group(0)
    raise SystemExit("style not found: "+needle)

def self_contained_legacy(legacy_html, tw, fa):
    s = legacy_html
    s = re.sub(r'<link\b[^>]*href="\.\./assets/css/tailwind\.css"[^>]*>', lambda m: tw, s)
    s = re.sub(r'<link\b[^>]*href="\.\./assets/fa/css/all\.min\.css"[^>]*>', lambda m: fa, s)
    s = s.replace("../index_openers.html", "#")   # neutralize "back to new UI" (opens inside viewer anyway)
    assert "../assets" not in s, "legacy still references ../assets"
    return s

RUNTIME = '''<script>
(function(){
function bytes(b){var s=atob(b),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;}
var T=window.__MEI_B64__,U={};
["MeiScript_V.0.1.0.html","ccast-calculator.html","ccast-us-tz.html","missed-interaction-tracker.html"].forEach(function(n){
  U[n]=URL.createObjectURL(new Blob([bytes(T[n])],{type:"text/html"}));});
var legacy=new TextDecoder("utf-8").decode(bytes(T.legacy));
Object.keys(U).forEach(function(n){legacy=legacy.split(n).join(U[n]);});   // point legacy's sub-tools at the inlined blobs
U.legacy=URL.createObjectURL(new Blob([legacy],{type:"text/html"}));
window.MEI_TOOLURL=function(k){return U[k]||"about:blank";};
})();
</script>'''

for shift_name, legacy_name in SHIFTS:
    html = (R/shift_name).read_text(encoding="utf-8")
    tw = find_style(html, "tailwindcss")
    fa = find_style(html, "Font Awesome 6")
    legacy = self_contained_legacy((R/legacy_name).read_text(encoding="utf-8"), tw, fa)
    data = dict(tool_b64); data["legacy"] = b64(legacy.encode("utf-8"))
    import json
    blob = "<script>window.__MEI_B64__=" + json.dumps(data) + ";</script>\n" + RUNTIME + "\n</head>"
    html = html.replace("</head>", blob, 1)
    # repoint the five castelmei.com loaders at the inlined blobs
    reps = [
      ('window.openLegacy = function(){ var url = MEINOTE.toolsBase + "legacy/" + MEINOTE.legacyPage; var w = window.open(url, "_blank"); if(!w) location.href = url; };',
       'window.openLegacy = function(){ toggleHtmlViewer(MEI_TOOLURL("legacy")); };'),
      ('csat.src = MEINOTE.toolsBase + "ccast-calculator.html";', 'csat.src = MEI_TOOLURL("ccast-calculator.html");'),
      ('f.src=url||MEINOTE.toolsBase+"MeiScript_V.0.1.0.html";', 'f.src=url||MEI_TOOLURL("MeiScript_V.0.1.0.html");'),
      ('toggleHtmlViewer(MEINOTE.toolsBase+"missed-interaction-tracker.html")', 'toggleHtmlViewer(MEI_TOOLURL("missed-interaction-tracker.html"))'),
      ('toggleHtmlViewer(MEINOTE.toolsBase+"ccast-us-tz.html")', 'toggleHtmlViewer(MEI_TOOLURL("ccast-us-tz.html"))'),
    ]
    for a,b in reps:
        assert html.count(a)==1, (shift_name,"MISSING:",a[:50]); html = html.replace(a,b)
    html = html.replace('"https://castelmei.com/" = online', 'inlined offline (tools are built into this file)')
    out = R/("offline/"+shift_name.replace(".html","_offline.html"))
    out.parent.mkdir(exist_ok=True)
    out.write_text(html, encoding="utf-8")
    print(f"{out.name}: {len(html)//1024}K")
