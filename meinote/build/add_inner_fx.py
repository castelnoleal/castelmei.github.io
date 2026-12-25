#!/usr/bin/env python3
"""Put build/inner_fx.html (shift-timer effects + hidden games search) into every MeiNote variant, before </body>.
Re-running replaces the block, so edit build/inner_fx.html and run this again."""
import pathlib
R = pathlib.Path(__file__).resolve().parent.parent
FX = (R / "build" / "inner_fx.html").read_text(encoding="utf-8").strip()
QUIZ_SHIM = """(function(){
var STANDALONE=true, curUser=null, CHAT={eid:""}, nickMap={};
try{ var me=JSON.parse(localStorage.getItem("meinote.portal.session")||"null"); if(me&&me.eid){ curUser={eid:me.eid,nick:me.nick||""}; } }catch(e){}
var CFG={rawBase:"https://raw.githubusercontent.com/castelnoleal/meinote/main/offline/", chatRaw:""};
function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function tfetch(u,o,ms){ var c=new AbortController(); setTimeout(function(){ try{c.abort();}catch(e){} }, ms||10000); return fetch(u,Object.assign({},o||{},{signal:c.signal})); }
function chatLiveJson(p){ return tfetch("https://raw.githubusercontent.com/castelnoleal/meinote-chat/main/"+p+"?_="+Date.now(),{cache:"no-store"},8000).then(function(r){ return r.ok?r.json():null; }).catch(function(){ return null; }); }
async function loadChatToken(){ return null; } async function chatPutRetry(){ return false; } function beepTwice(){}\nfunction chatLiveSet(){} async function chatHash(s){ return String(s); } async function cloudAccount(){ return null; } async function loadAccess(){ return null; } async function loadDirectory(){ return {}; } var dirHide={}; function ensureProfile(){} function avatarHtml(){ return ''; }
__QUIZ__
window.qzOpen=qzOpen; window.qzLeaderboard=qzLeaderboard;
})();"""
QUIZ = (R / "quiz.src.js").read_text(encoding="utf-8").replace("</script", "<\\/script")
FX = FX.replace("/*__QUIZ_STANDALONE__*/", QUIZ_SHIM.replace("__QUIZ__", QUIZ))
S, E = "<!-- ===== MEINOTE FX START ===== -->", "<!-- ===== MEINOTE FX END ===== -->"
for f in ["index_openers.html", "index_midshift.html", "index_closers.html", "index_openers_ilovechrissandra.html"]:
    p = R / f; h = p.read_text(encoding="utf-8")
    if S in h:
        a = h.index(S); b = h.index(E) + len(E); h = h[:a] + FX + h[b:]
    else:
        k = h.rindex("</body>"); h = h[:k] + FX + "\n\n" + h[k:]
    p.write_text(h, encoding="utf-8"); print(f, "fx ok")
