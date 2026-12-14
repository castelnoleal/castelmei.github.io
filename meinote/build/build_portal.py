import base64, json, pathlib
R=pathlib.Path("/home/claude/meinote")
tpl=(R/"portal.tpl.html").read_text(encoding="utf-8")
offline={
 "openers":"offline/index_openers_offline.html",
 "midshift":"offline/index_midshift_offline.html",
 "closers":"offline/index_closers_offline.html",
 "pink":"offline/index_openers_ilovechrissandra_offline.html",
}
mei={k: base64.b64encode((R/v).read_bytes()).decode() for k,v in offline.items()}
cfg={
 "allowRegister":True,
 "adminKeyHash":"76fa9fbec9f15cb26c44e068e76309694dc0a931fa140051f18911a954adcf80",
 "announceRaw":"https://raw.githubusercontent.com/castelnoleal/meinote/main/announce.json",
 "announceApi":"https://api.github.com/repos/castelnoleal/meinote/contents/announce.json",
 "announceBranch":"main",
 "accessRaw":"https://raw.githubusercontent.com/castelnoleal/meinote/main/access.json",
 "accessApi":"https://api.github.com/repos/castelnoleal/meinote/contents/access.json",
 "rawBase":"https://raw.githubusercontent.com/castelnoleal/meinote/main/offline/",
 "versionsRaw":"https://raw.githubusercontent.com/castelnoleal/meinote/main/versions.json",
 "versionsApi":"https://api.github.com/repos/castelnoleal/meinote/contents/versions.json",
 "files":{"openers":"index_openers_offline.html","midshift":"index_midshift_offline.html","closers":"index_closers_offline.html"},
 # the portal pulls its own program from here each time it opens -> code updates reach agents with no re-download
 "appRaw":"https://raw.githubusercontent.com/castelnoleal/meinote/main/portal-app.js",
 "superAdmins":["439055"],   # full admin from inside MeiNote, no separate admin login

 # agent-to-agent messaging lives in a SEPARATE chat-only repo (create it public).
 "chatRaw":"https://raw.githubusercontent.com/castelnoleal/meinote-chat/main/",
 "chatApi":"https://api.github.com/repos/castelnoleal/meinote-chat/contents/",
 "chatBranch":"main",
 "chatXor":"JcATttrVubyBEw7y14EiB0ZFRucUjgCg",   # obscures the chat passcode stored in key.json (keep stable)
 "chatSalt":"749f1971d996b529249980f601453520"   # obscures thread/inbox file names (keep stable)
}

# ---- split the authored template into: css, the screen markup, and the app logic ----
CFG_TAG='<script id="portal-cfg" type="application/json">__PORTAL_CFG__</script>'
MEI_TAG='<script id="portal-mei" type="application/json">__PORTAL_MEI__</script>'
css = tpl.split('<style>',1)[1].split('</style>',1)[0]
after_cfg = tpl.split(CFG_TAG,1)[1]
screen_html = after_cfg.split(MEI_TAG,1)[0].strip()
after_mei = after_cfg.split(MEI_TAG,1)[1]
app_src = after_mei.split('<script>',1)[1].rsplit('</script>',1)[0]

# ---- the app bundle: injects the CSS + screen markup, then runs the logic ----
bundle = ("/* MEINOTE_PORTAL_APP */\n(function(){\n"
  "try{var _s=document.createElement('style');_s.textContent=" + json.dumps(css) + ";document.head.appendChild(_s);}catch(e){}\n"
  "var _a=document.getElementById('app'); if(_a){ _a.innerHTML=" + json.dumps(screen_html) + "; }\n"
  + app_src + "\n})();\n")
(R/"portal-app.js").write_text(bundle, encoding="utf-8")

# ---- the thin shell: pulls portal-app.js each open, falls back to a built-in copy offline ----
baseline_b64 = base64.b64encode(bundle.encode("utf-8")).decode()
shell = """<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>MeiNote Portal</title>
<style>html,body{margin:0;background:#f1f5f9}#app:empty::before{content:"Loading MeiNote\\2026";display:block;padding:48px;text-align:center;color:#64748b;font:15px system-ui,-apple-system,sans-serif}</style>
</head><body>
<div id="app"></div>
<script id="portal-cfg" type="application/json">__CFG__</script>
<script id="portal-mei" type="application/json">__MEI__</script>
<script id="portal-baseline" type="text/plain">__BASE__</script>
<script>
(function(){
  var CFG={}; try{CFG=JSON.parse(document.getElementById("portal-cfg").textContent);}catch(e){}
  var URLR=CFG.appRaw, CK="meinote.portal.appcode", done=false;
  function b64(b){ try{ var bin=atob((b||"").trim()); return decodeURIComponent(bin.split("").map(function(c){return "%"+("00"+c.charCodeAt(0).toString(16)).slice(-2);}).join("")); }catch(e){ try{return atob((b||"").trim());}catch(_){return "";} } }
  function base(){ return b64(document.getElementById("portal-baseline").textContent); }
  function run(src){ try{ (new Function(src))(); return true; }catch(e){ try{console.error("MeiNote app error",e);}catch(_){} return false; } }
  function boot(src,label){ if(done)return; done=true; if(!run(src)&&label!=="baseline"){ try{var a=document.getElementById("app");if(a)a.innerHTML="";}catch(e){} run(base()); } }
  function cached(){ try{return localStorage.getItem(CK);}catch(e){return null;} }
  function valid(s){ return !!s && s.indexOf("MEINOTE_PORTAL_APP")>=0; }
  if(!URLR){ var c0=cached(); boot(valid(c0)?c0:base(), valid(c0)?"cache":"baseline"); return; }
  var ac=(typeof AbortController!=="undefined")?new AbortController():null, to=ac?setTimeout(function(){try{ac.abort();}catch(e){}},5000):null;
  fetch(URLR+(URLR.indexOf("?")<0?"?_=":"&_=")+Date.now(),{cache:"no-store",signal:ac?ac.signal:undefined})
    .then(function(r){ if(to)clearTimeout(to); if(!r.ok)throw 0; return r.text(); })
    .then(function(src){ if(!valid(src))throw 0; try{localStorage.setItem(CK,src);}catch(e){} boot(src,"remote"); })
    .catch(function(){ if(to)clearTimeout(to); var c=cached(); boot(valid(c)?c:base(), valid(c)?"cache":"baseline"); });
})();
</script>
</body></html>
"""
shell = shell.replace("__CFG__", json.dumps(cfg)).replace("__MEI__", json.dumps(mei)).replace("__BASE__", baseline_b64)
(R/"MeiNote_Portal.html").write_text(shell, encoding="utf-8")
print("portal-app.js", round(len(bundle)/1024,1), "KB   MeiNote_Portal.html", round(len(shell)/1024/1024,2), "MB")
