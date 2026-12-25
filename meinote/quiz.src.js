/* ===== QUIZ START ===== */
/* MeiNote Quiz — questions generated from every MeiNote article/template (offline/quiz-bank.json, built by
   build/make_quiz.py). Shuffled every attempt; lives; a 2nd try per question (half points); speed bonus;
   Easy/Medium/Hard + Survival; optional sharing to the leaderboard (quiz.json); quiz challenges where both
   players get the exact same questions (qc/<id>.json, per-agent list qi/<hash>.json). */
var QZ={bank:null,byId:null,run:null,tick:null,lbTab:"medium"};
var QZLV={
  easy:    {name:"Easy",    icon:"🙂",n:10,sec:55,opts:3,base:10,speed:20,lives:3,pick:function(q){ return q.d<=2; }},
  medium:  {name:"Medium",  icon:"😐",n:15,sec:48,opts:4,base:15,speed:30,lives:3,pick:function(q){ return true; }},
  hard:    {name:"Hard",    icon:"😈",n:20,sec:12,opts:5,base:20,speed:40,lives:3,pick:function(q){ return q.d>=2; }},
  survival:{name:"Survival",icon:"💀",n:0, sec:30,opts:4,base:15,speed:30,lives:5,pick:function(q){ return true; }}
};
function qzEl(id){ return document.getElementById(id); }
function qzLs(k,v){ try{ if(v===undefined) return JSON.parse(localStorage.getItem("meinote.quiz."+k)||"null"); localStorage.setItem("meinote.quiz."+k,JSON.stringify(v)); }catch(e){ return null; } }
function qzShuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)),t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function qzMe(){ return String((curUser&&curUser.eid)||CHAT.eid||""); }
function qzNick(){ return (curUser&&curUser.nick)||""; }
function qzName(eid,nick){ return nick||(nickMap&&nickMap[String(eid).toLowerCase()])||String(eid); }
function qzOnline(){ return typeof STANDALONE==="undefined"&&!!qzMe()&&!!CFG.chatRaw; }
function qzShare(v){ var k="share:"+qzMe().toLowerCase(); if(v===undefined){ var s=qzLs(k); return s===null?true:!!s; } qzLs(k,!!v); }
function qzClock(ms){ var s=Math.floor(ms/1000); return Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); }
function qzWhy(q){
  var h=q.x?'<div class="qzwhy">💡 '+esc(q.x)+'</div>':'';
  var b=(q.k?'<button type="button" class="qzkb" data-kb="1">📖 Open in Knowledge Base</button>':'')+(q.u?'<a class="qzkb" href="'+esc(q.u)+'" target="_blank" rel="noopener">🔗 KB link</a>':'');
  return h+(b?'<div class="qzkbrow">'+b+'</div>':'')+'<div style="color:#94a3b8;font-size:12px;margin-top:4px">From: '+esc(q.s)+'</div>';
}
function qzMeiWin(){ try{ if(typeof STANDALONE!=="undefined") return window; var f=document.getElementById("meiFrame"); return f&&f.contentWindow; }catch(e){ return null; } }
function qzOpenKB(q){
  var w=qzMeiWin(); if(!w||!q||!q.k) return;
  qzEl("qzPanel").hidden=true; QZ.kbOpen=true;                                          // tuck the quiz away; your round stays where it was
  var r=qzEl("qzResume"); if(!r){ r=document.createElement("button"); r.type="button"; r.id="qzResume"; r.textContent="🧠 Back to quiz";
    r.style.cssText="position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:2147483001;border:0;border-radius:999px;padding:12px 22px;font:800 15px Inter,sans-serif;color:#fff;background:linear-gradient(135deg,#6d28d9,#a855f7);box-shadow:0 10px 30px rgba(76,29,149,.45);cursor:pointer";
    r.onclick=function(){ r.hidden=true; QZ.kbOpen=false; qzEl("qzPanel").hidden=false; try{ var x=qzMeiWin(); x&&x.closeArticle&&x.closeArticle(); }catch(e){} }; document.body.appendChild(r); }
  r.hidden=false;
  try{
    if(q.k.a&&w.document.getElementById(q.k.a)&&w.openStandaloneArticle) w.openStandaloneArticle(q.k.a);
    else if(q.k.t){ var sel=w.document.getElementById("template"); if(sel){ sel.value=q.k.t; sel.dispatchEvent(new w.Event("change",{bubbles:true})); } }
    else if(w.document.getElementById("kbSearch")){ var si=w.document.getElementById("kbSearch"); si.value=q.s; si.dispatchEvent(new w.Event("input",{bubbles:true})); si.focus(); }
  }catch(e){}
}
function qzBindKB(root,q){ [].forEach.call(root.querySelectorAll("[data-kb]"),function(b){ b.onclick=function(){ var R=QZ.run; if(R&&R.autoT){ clearTimeout(R.autoT); R.autoT=null; } qzOpenKB(q); }; }); }
function qzHearts(n,max){ var h=""; for(var i=0;i<max;i++) h+=i<n?"❤️":"🖤"; return h; }
(function(){ var st=document.createElement("style"); st.textContent=
  "#qzPanel{position:fixed;inset:0;z-index:2147483000;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:16px}"+
  "#qzPanel[hidden]{display:none}#qzWin{background:#f8fafc;width:min(860px,100%);max-height:calc(100vh - 32px);border-radius:18px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 30px 80px rgba(2,6,23,.45);font-family:Inter,system-ui,sans-serif;color:#0f172a}"+
  "#qzHead{display:flex;align-items:center;gap:10px;padding:14px 18px;background:linear-gradient(135deg,#312e81,#6d28d9);color:#fff}#qzHead b{font-size:17px;flex:1}#qzHead button{border:0;background:rgba(255,255,255,.18);color:#fff;border-radius:10px;padding:7px 12px;font-weight:700;cursor:pointer}"+
  "#qzBody{padding:18px;overflow:auto}.qzrow{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}@media(max-width:640px){.qzrow{grid-template-columns:1fr}}"+
  ".qzlv{border:2px solid #e2e8f0;background:#fff;border-radius:14px;padding:14px;cursor:pointer;text-align:left;font:inherit}.qzlv.on{border-color:#6d28d9;box-shadow:0 0 0 3px #ddd6fe}.qzlv h4{margin:0 0 6px;font-size:16px}.qzlv p{margin:2px 0;font-size:13px;color:#475569}.qzlv .best{margin-top:8px;font-weight:800;color:#6d28d9}"+
  ".qzchips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 14px}.qzchips button{border:1px solid #cbd5e1;background:#fff;border-radius:999px;padding:6px 11px;font:600 12px Inter,sans-serif;cursor:pointer;color:#334155}.qzchips button.on{background:#ede9fe;border-color:#7c3aed;color:#5b21b6}"+
  ".qzbtn{border:0;border-radius:12px;padding:11px 18px;font:800 15px Inter,sans-serif;cursor:pointer;background:linear-gradient(135deg,#6d28d9,#a855f7);color:#fff}.qzbtn.sec{background:#e2e8f0;color:#1e293b}.qzbtn:disabled{opacity:.5;cursor:default}"+
  ".qztop{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:14px;color:#475569;margin-bottom:8px;gap:10px;flex-wrap:wrap}.qztop .sc{color:#6d28d9;font-size:16px}"+
  ".qzbar{height:8px;background:#e2e8f0;border-radius:99px;overflow:hidden;margin-bottom:6px}.qzbar i{display:block;height:100%;background:#6d28d9;transition:width .3s}.qztime i{transition:width .25s linear;background:#16a34a}.qztime.warn i{background:#f59e0b}.qztime.crit i{background:#dc2626}"+
  ".qzq{font-size:19px;font-weight:800;line-height:1.35;margin:16px 0 14px}.qzcat{display:inline-block;font-size:11px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#7c3aed;background:#ede9fe;border-radius:6px;padding:3px 7px}"+
  ".qzopts{display:grid;gap:8px}.qzopts button{display:flex;gap:10px;align-items:flex-start;text-align:left;border:2px solid #e2e8f0;background:#fff;border-radius:12px;padding:11px 13px;font:600 14px/1.4 Inter,sans-serif;cursor:pointer;color:#0f172a}"+
  ".qzopts button:hover:not(:disabled){border-color:#a78bfa}.qzopts button .k{flex:none;width:24px;height:24px;border-radius:7px;background:#f1f5f9;display:flex;align-items:center;justify-content:center;font-size:12px;color:#475569}"+
  ".qzopts button.ok{border-color:#16a34a;background:#dcfce7}.qzopts button.bad{border-color:#dc2626;background:#fee2e2}.qzfb{margin-top:12px;font-size:13px;color:#475569;min-height:20px}"+
  ".qzbig{font-size:44px;font-weight:900;color:#6d28d9;margin:6px 0}.qzstat{display:flex;gap:18px;flex-wrap:wrap;color:#334155;font-weight:600;margin-bottom:14px}"+
  ".qzrev{display:grid;gap:8px;margin-top:10px}.qzrev div{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;font-size:13px}.qzrev b{display:block;margin-bottom:4px}"+
  ".qztbl{width:100%;border-collapse:collapse;font-size:14px;background:#fff;border-radius:12px;overflow:hidden}.qztbl th,.qztbl td{padding:9px 10px;border-bottom:1px solid #e2e8f0;text-align:left}.qztbl th{background:#f1f5f9;font-size:12px;text-transform:uppercase;color:#475569}.qztbl tr.me td{background:#f5f3ff;font-weight:700}"+
  ".qztabs{display:flex;gap:6px;margin-bottom:12px;flex-wrap:wrap}.qztabs button{border:0;border-radius:10px;padding:8px 14px;font:700 13px Inter,sans-serif;cursor:pointer;background:#e2e8f0}.qztabs button.on{background:#6d28d9;color:#fff}"+
  ".qzhud{display:flex;gap:14px;align-items:center;flex-wrap:wrap;font-weight:700;font-size:14px;color:#475569;margin-bottom:8px}.qzhud .sc{color:#6d28d9;font-size:16px;margin-left:auto}.qzhud .lives{letter-spacing:2px}"+
  ".qzspeed{font-weight:800;color:#16a34a}.qzchoice{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}"+
  ".qzcard{background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:14px;margin-top:14px}.qzcard h4{margin:0 0 8px}.qzin{border:1px solid #cbd5e1;border-radius:10px;padding:9px 11px;font:600 14px Inter,sans-serif;min-width:200px}"+
  ".qzsw{display:flex;align-items:center;gap:8px;font-weight:600;font-size:14px;cursor:pointer;margin:12px 0 4px}.qzsw input{width:18px;height:18px;accent-color:#6d28d9}"+
  ".qzch{display:flex;gap:10px;align-items:center;padding:9px 0;border-top:1px solid #f1f5f9;font-size:14px;flex-wrap:wrap}.qzch:first-child{border-top:0}.qzch .t{flex:1;min-width:200px}.qzch .tag{font-size:11px;font-weight:800;border-radius:6px;padding:3px 7px;background:#f1f5f9;color:#475569}.qzch .tag.win{background:#dcfce7;color:#166534}.qzch .tag.lose{background:#fee2e2;color:#991b1b}.qzch .tag.new{background:#fef3c7;color:#92400e}"+
  ".qzlv.surv{border-style:dashed}"+
  ".qzwhy{margin-top:8px;background:#f5f3ff;border-left:4px solid #8b5cf6;border-radius:8px;padding:8px 10px;color:#334155;font-size:13.5px;line-height:1.45}"+
  ".qzkbrow{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.qzkb{border:1px solid #c4b5fd;background:#fff;color:#5b21b6;border-radius:999px;padding:6px 12px;font:700 12.5px Inter,sans-serif;cursor:pointer;text-decoration:none}.qzkb:hover{background:#ede9fe}"+
  "@keyframes qzpop{0%{transform:scale(.9);opacity:0}100%{transform:scale(1);opacity:1}}.qzpop{animation:qzpop .25s ease-out}";
  document.head.appendChild(st);
  var p=document.createElement("div"); p.id="qzPanel"; p.hidden=true;
  p.innerHTML='<div id="qzWin"><div id="qzHead"><b id="qzTitle">🧠 MeiNote Quiz</b><button type="button" id="qzLbBtn">🏆 Leaderboard</button><button type="button" id="qzX" title="Close">✕</button></div><div id="qzBody"></div></div>';
  document.body.appendChild(p);
  qzEl("qzX").onclick=qzClose; qzEl("qzLbBtn").onclick=function(){ qzLeaderboard(); };
  p.addEventListener("click",function(e){ if(e.target===p) qzClose(); });
})();

(function(){
  var p=document.createElement("div"); p.id="qzPanel"; p.hidden=true;
  p.innerHTML='<div id="qzWin"><div id="qzHead"><b id="qzTitle">🧠 MeiNote Quiz</b><button type="button" id="qzLbBtn">🏆 Leaderboard</button><button type="button" id="qzX" title="Close">✕</button></div><div id="qzBody"></div></div>';
  document.body.appendChild(p);
  qzEl("qzX").onclick=qzClose; qzEl("qzLbBtn").onclick=function(){ qzLeaderboard(); };
  p.addEventListener("click",function(e){ if(e.target===p) qzClose(); });
})();
function qzClose(){ clearInterval(QZ.tick); QZ.run=null; qzEl("qzPanel").hidden=true; }
async function qzLoad(){
  if(QZ.bank) return QZ.bank;
  var base=(CFG.rawBase||"https://raw.githubusercontent.com/castelnoleal/meinote/main/offline/").replace(/[?#].*$/,""), j=null;
  try{ var r=await tfetch(base+"quiz-bank.json?d="+new Date().toISOString().slice(0,10),{cache:"no-store"},12000); if(r.ok) j=await r.json(); }catch(e){}
  if(j&&j.questions&&j.questions.length){ try{ localStorage.setItem("meinote.quiz.bank",JSON.stringify(j)); }catch(e){} }
  else { try{ j=JSON.parse(localStorage.getItem("meinote.quiz.bank")||"null"); }catch(e){} }
  if(!j||!j.questions) return null;
  QZ.bank=j.questions; QZ.byId={}; QZ.bank.forEach(function(q){ QZ.byId[q.id]=q; }); return QZ.bank;
}
async function qzOpen(view){
  qzEl("qzPanel").hidden=false; qzEl("qzBody").innerHTML='<p style="color:#64748b">Loading questions…</p>';
  var b=await qzLoad(); if(!b){ qzEl("qzBody").innerHTML='<p style="color:#dc2626;font-weight:700">Couldn\'t load the quiz questions — check your connection and try again.</p>'; return; }
  if(view&&view.challenge) return qzPlayChallenge(view.challenge);
  qzHome();
}

/* ---------- home ---------- */
function qzHome(){
  clearInterval(QZ.tick); QZ.run=null; qzEl("qzTitle").textContent="🧠 MeiNote Quiz";
  var lv=qzLs("level")||"medium"; if(!QZLV[lv]) lv="medium";
  var cats={}; QZ.bank.forEach(function(q){ cats[q.c]=(cats[q.c]||0)+1; });
  var picked=qzLs("cats")||{}, best=qzLs("best")||{};
  var h='<p style="margin:0 0 12px;color:#475569">'+QZ.bank.length+' questions from MeiNote templates, routing, talking points, scripts, disclosures, Required Items and terms. Every attempt is shuffled.</p>'+
    '<div class="qzrow" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr))">'+Object.keys(QZLV).map(function(k){ var L=QZLV[k];
      return '<button type="button" class="qzlv'+(k===lv?' on':'')+(k==="survival"?' surv':'')+'" data-lv="'+k+'"><h4>'+L.icon+' '+L.name+'</h4>'+
        (k==="survival"?'<p>Endless questions</p><p>'+L.sec+' s each · 5 lives</p>':'<p>'+L.n+' questions · '+L.sec+' s each</p><p>'+L.opts+' choices · 3 lives</p>')+
        '<div class="best">Best: '+(best[k]||0)+'</div></button>'; }).join("")+'</div>'+
    '<p style="font-size:12px;color:#64748b;margin:8px 0 0">❤️ A wrong answer costs a life. 🔁 Missed it? Use your 2nd try for half points. ⚡ The faster you answer, the bigger your speed bonus.</p>'+
    '<h4 style="margin:16px 0 4px">Topics <span style="font-weight:500;color:#64748b;font-size:13px">(none selected = all)</span></h4><div class="qzchips" id="qzCats">'+
    Object.keys(cats).sort().map(function(c){ return '<button type="button" data-c="'+esc(c)+'" class="'+(picked[c]?'on':'')+'">'+esc(c)+' · '+cats[c]+'</button>'; }).join("")+'</div>'+
    '<button type="button" class="qzbtn" id="qzGo">Start '+QZLV[lv].name+' ▶</button> <span style="font-size:12px;color:#64748b;margin-left:8px">Tip: press 1–5 to answer.</span>'+
    (typeof STANDALONE!=="undefined"?'<p style="font-size:12px;color:#b45309;margin:12px 0 0">Scores from this window stay on this PC. Open the quiz from the MeiNote portal (🧠 Quiz button) to post scores and challenge people.</p>':
     (qzOnline()?'<label class="qzsw"><input type="checkbox" id="qzShare"'+(qzShare()?' checked':'')+'> 🏆 Show my scores on the leaderboard</label><p style="font-size:12px;color:#64748b;margin:0">Turn this off to keep your scores private — your name is removed from the leaderboard right away.</p>'+
      '<div class="qzcard"><h4>⚔️ Challenge someone</h4><p style="font-size:13px;color:#64748b;margin:0 0 8px">You both get the exact same questions and answer choices. Highest score wins.</p>'+
      '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><input class="qzin" id="qzOpp" placeholder="EID or nickname"><select class="qzin" id="qzOppLv" style="min-width:0">'+
      ["easy","medium","hard"].map(function(k){ return '<option value="'+k+'"'+(k===(lv==="survival"?"medium":lv)?' selected':'')+'>'+QZLV[k].icon+' '+QZLV[k].name+'</option>'; }).join("")+
      '</select><button type="button" class="qzbtn" id="qzSend">Send challenge</button></div><p class="qzfb" id="qzChMsg" style="margin-top:8px"></p><div id="qzChList"></div></div>':''));
  qzEl("qzBody").innerHTML=h;
  [].forEach.call(document.querySelectorAll("#qzBody [data-lv]"),function(b){ b.onclick=function(){ qzLs("level",b.dataset.lv); qzHome(); }; });
  [].forEach.call(document.querySelectorAll("#qzCats button"),function(b){ b.onclick=function(){ var p=qzLs("cats")||{}; if(p[b.dataset.c]) delete p[b.dataset.c]; else p[b.dataset.c]=1; qzLs("cats",p); b.classList.toggle("on"); }; });
  qzEl("qzGo").onclick=function(){ qzStart(lv); };
  var sh=qzEl("qzShare"); if(sh) sh.onchange=function(){ qzShare(sh.checked); qzSetHidden(!sh.checked); };
  var sd=qzEl("qzSend"); if(sd){ sd.onclick=qzSendChallenge; qzEl("qzOpp").onkeydown=function(e){ if(e.key==="Enter") qzSendChallenge(); }; qzChallengeList(); }
}
function qzPool(lv){
  var L=QZLV[lv], picked=qzLs("cats")||{}, anyCat=!Object.keys(picked).length;
  var pool=QZ.bank.filter(function(q){ return (anyCat||picked[q.c])&&q.o.length>=2; });
  var lvPool=pool.filter(L.pick); if(lvPool.length>=Math.max(L.n,20)) pool=lvPool;
  return pool;
}
function qzMake(q,lv){ return {q:q,opts:qzShuffle([q.a].concat(qzShuffle(q.o).slice(0,QZLV[lv].opts-1)))}; }
function qzPickSet(lv,n){
  var pool=qzPool(lv), recent=qzLs("recent")||[], fresh=pool.filter(function(q){ return recent.indexOf(q.id)<0; });
  if(fresh.length<n){ recent=[]; fresh=pool; }
  var set=qzShuffle(fresh).slice(0,n);
  qzLs("recent",recent.concat(set.map(function(q){ return q.id; })).slice(-Math.min(400,Math.floor(QZ.bank.length*.7))));
  return set.map(function(q){ return qzMake(q,lv); });
}
function qzStart(lv,challenge){
  var L=QZLV[lv], qs;
  if(challenge) qs=challenge.qs.map(function(x){ var q=QZ.byId[x.id]; return q?{q:q,opts:x.opts}:null; }).filter(Boolean);
  else qs=lv==="survival"?[]:qzPickSet(lv,L.n);
  QZ.run={lv:lv,qs:qs,i:0,score:0,right:0,wrong:0,lives:L.lives,streak:0,bestStreak:0,missed:[],t0:Date.now(),
    id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),challenge:challenge||null,used:{}};
  qzEl("qzTitle").textContent=(challenge?"⚔️ Challenge · ":"🧠 Quiz · ")+L.icon+" "+L.name;
  qzShow();
}
function qzSurvivalNext(R){            // endless: easy first, harder as you go, never repeating in a run
  var stage=R.i<8?1:R.i<20?2:3, pool=qzPool("survival").filter(function(q){ return !R.used[q.id]; });
  var pref=pool.filter(function(q){ return stage===1?q.d<=1:stage===2?q.d<=2:q.d>=2; });
  var src=pref.length?pref:pool; if(!src.length){ R.used={}; src=qzPool("survival"); }
  var q=src[Math.floor(Math.random()*src.length)]; R.used[q.id]=1; return qzMake(q,"survival");
}

/* ---------- play ---------- */
function qzShow(){
  var R=QZ.run, L=QZLV[R.lv];
  if(R.lv==="survival"&&!R.qs[R.i]) R.qs.push(qzSurvivalNext(R));
  var it=R.qs[R.i]; R.phase="ask"; R.try2=false; R.qStart=Date.now(); R.firstWrong=-1;
  var total=R.lv==="survival"?"":' of '+R.qs.length;
  qzEl("qzBody").innerHTML='<div class="qzhud"><span>Q '+(R.i+1)+total+'</span><span class="lives" title="Lives">'+qzHearts(R.lives,L.lives)+'</span><span>🔥 '+R.streak+'</span><span class="sc">'+R.score+' pts</span></div>'+
    (R.lv==="survival"?'':'<div class="qzbar"><i style="width:'+(R.i/R.qs.length*100)+'%"></i></div>')+'<div class="qzbar qztime" id="qzTime"><i style="width:100%"></i></div>'+
    '<div class="qzpop"><span class="qzcat">'+esc(it.q.c)+'</span><div class="qzq">'+esc(it.q.q)+'</div><div class="qzopts">'+
    it.opts.map(function(o,k){ return '<button type="button" data-k="'+k+'"><span class="k">'+(k+1)+'</span><span>'+esc(o)+'</span></button>'; }).join("")+
    '</div><div class="qzfb" id="qzFb">⏱ <b id="qzSec">'+L.sec+'</b> s · <span class="qzspeed">⚡ speed bonus +<b id="qzSpd">'+L.speed+'</b></span></div></div>';
  [].forEach.call(document.querySelectorAll("#qzBody .qzopts button"),function(b){ b.onclick=function(){ qzAnswer(+b.dataset.k); }; });
  clearInterval(QZ.tick);
  QZ.tick=setInterval(function(){
    if(!QZ.run||QZ.run!==R||R.phase==="done") return;
    var left=qzLeft(R), bar=qzEl("qzTime"), s=qzEl("qzSec"), sp=qzEl("qzSpd");
    if(bar){ bar.firstChild.style.width=(left/L.sec*100)+"%"; bar.className="qzbar qztime"+(left<=3?" crit":left<=L.sec*.4?" warn":""); }
    if(s) s.textContent=Math.ceil(left); if(sp) sp.textContent=qzSpeed(R,left);
    if(left<=0) qzTimeout();
  },200);
}
function qzLeft(R){ return Math.max(0,QZLV[R.lv].sec-(Date.now()-R.qStart)/1000); }
function qzSpeed(R,left){ var L=QZLV[R.lv], f=left/L.sec; return Math.round(L.speed*f*f); }   // grows faster the quicker you answer
function qzAnswer(k){
  var R=QZ.run; if(!R||(R.phase!=="ask"&&R.phase!=="try2")) return;
  var L=QZLV[R.lv], it=R.qs[R.i], correct=it.opts.indexOf(it.q.a), left=qzLeft(R), btns=document.querySelectorAll("#qzBody .qzopts button"), fb=qzEl("qzFb");
  if(R.phase==="try2"&&k===R.firstWrong) return;
  if(k===correct){
    R.phase="done"; clearInterval(QZ.tick); R.right++;
    var spd=qzSpeed(R,left), pts;
    if(R.try2){ pts=Math.round((L.base+spd)/2); R.streak=0; }
    else { R.streak++; R.bestStreak=Math.max(R.bestStreak,R.streak); pts=L.base+spd+(R.streak>=3?5:0); }
    R.score+=pts;
    [].forEach.call(btns,function(b,i){ b.disabled=true; if(i===correct) b.classList.add("ok"); });
    fb.innerHTML='<b style="color:#16a34a">✔ Correct! +'+pts+'</b> <span class="qzspeed">(⚡ +'+(R.try2?Math.round(spd/2):spd)+' speed)</span>'+(R.try2?' · 2nd try = half points':'')+(!R.try2&&R.streak>=3?' · 🔥 streak +5':'')+
      qzWhy(it.q)+'<div style="margin-top:10px"><button type="button" class="qzbtn" id="qzNext">Next ▶</button> <span style="color:#94a3b8;font-size:12px;margin-left:6px">continues on its own in a few seconds</span></div>';
    qzBindKB(fb,it.q); qzEl("qzNext").onclick=function(){ clearTimeout(R.autoT); qzNext(); };
    R.autoT=setTimeout(function(){ if(QZ.run===R&&!QZ.kbOpen) qzNext(); },it.q.x?4500:1800);
    return;
  }
  if(!R.try2){     // first miss: they choose — use the 2nd try (half points) or reveal the answer (lose a life)
    R.phase="choose"; R.firstWrong=k; btns[k].classList.add("bad"); btns[k].disabled=true;
    fb.innerHTML='<b style="color:#dc2626">✘ Not that one.</b> ⏱ <b id="qzSec">'+Math.ceil(left)+'</b> s left<div class="qzchoice"><button type="button" class="qzbtn" id="qzTry2">🔁 Use 2nd try (half points)</button><button type="button" class="qzbtn sec" id="qzReveal">Show answer (−1 ❤️)</button></div>';
    qzEl("qzTry2").onclick=function(){ R.phase="try2"; R.try2=true; fb.innerHTML='🔁 <b>2nd try</b> — pick again. ⏱ <b id="qzSec">'+Math.ceil(qzLeft(R))+'</b> s · <span class="qzspeed">⚡ +<b id="qzSpd">'+Math.round(qzSpeed(R,qzLeft(R))/2)+'</b></span>'; };
    qzEl("qzReveal").onclick=function(){ qzMiss("✘ Answer revealed."); };
    return;
  }
  btns[k].classList.add("bad"); qzMiss("✘ Missed again.");
}
function qzTimeout(){ qzMiss("⏰ Time's up!"); }
function qzMiss(title){
  var R=QZ.run; if(!R||R.phase==="done") return; R.phase="done"; clearInterval(QZ.tick);
  var it=R.qs[R.i], correct=it.opts.indexOf(it.q.a);
  [].forEach.call(document.querySelectorAll("#qzBody .qzopts button"),function(b,i){ b.disabled=true; if(i===correct) b.classList.add("ok"); });
  R.streak=0; R.wrong++; R.lives--; R.missed.push(it.q);
  var hud=document.querySelector("#qzBody .qzhud .lives"); if(hud) hud.textContent=qzHearts(R.lives,QZLV[R.lv].lives);
  var out=R.lives<=0;
  qzEl("qzFb").innerHTML='<b style="color:#dc2626">'+title+'</b> −1 ❤️ · Answer: <b>'+esc(it.q.a)+'</b>'+qzWhy(it.q)+
    '<div style="margin-top:10px"><button type="button" class="qzbtn" id="qzNext">'+(out?"See results ▶":"Next ▶")+'</button>'+(out?' <b style="color:#dc2626;margin-left:8px">💔 Out of lives!</b>':' <span style="color:#64748b;margin-left:8px">'+R.lives+' '+(R.lives===1?'life':'lives')+' left</span>')+'</div>';
  qzEl("qzNext").onclick=qzNext; qzEl("qzNext").focus(); qzBindKB(qzEl("qzFb"),it.q);
}
function qzNext(){ var R=QZ.run; if(!R) return; if(R.lives<=0) return qzFinish(); R.i++; if(R.lv!=="survival"&&R.i>=R.qs.length) return qzFinish(); qzShow(); }
function qzFinish(){
  var R=QZ.run; clearInterval(QZ.tick); var L=QZLV[R.lv], best=qzLs("best")||{}, isBest=R.score>(best[R.lv]||0), answered=R.right+R.wrong;
  var acc=answered?Math.round(R.right/answered*100):0, ms=Date.now()-R.t0, out=R.lives<=0;
  if(isBest){ best[R.lv]=R.score; qzLs("best",best); }
  var hist=qzLs("history")||[]; hist.push({lv:R.lv,s:R.score,a:acc,t:Date.now()}); qzLs("history",hist.slice(-50));
  R.phase="over"; qzRecord(R,acc,ms);
  if(R.challenge) qzChallengeDone(R,acc,ms);
  qzEl("qzBody").innerHTML='<div class="qzpop" style="text-align:center"><div style="font-size:15px;font-weight:700;color:#475569">'+(R.challenge?"⚔️ Challenge · ":"")+L.icon+' '+L.name+(out?(R.lv==="survival"?' — you survived '+R.right+' questions':' — 💔 out of lives'):' quiz complete')+'</div><div class="qzbig">'+R.score+' pts</div>'+
    (isBest?'<div style="font-weight:900;color:#d97706;font-size:16px">🏆 New high score!</div>':'<div style="color:#64748b">Your best: '+(best[R.lv]||0)+'</div>')+
    '<div class="qzstat" style="justify-content:center;margin-top:10px"><span>✔ '+R.right+' / '+answered+' correct ('+acc+'%)</span><span>❤️ '+Math.max(0,R.lives)+' left</span><span>🔥 Best streak '+R.bestStreak+'</span><span>⏱ '+qzClock(ms)+'</span></div>'+
    (R.challenge?'<div id="qzVs" style="margin:6px 0 12px;font-weight:700;color:#334155">Saving your result…</div>':'')+
    (qzOnline()&&!qzShare()?'<p style="font-size:12px;color:#64748b">Your scores are private (not on the leaderboard).</p>':'')+
    '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">'+(R.challenge?'':'<button type="button" class="qzbtn" id="qzAgain">Play again ↻</button>')+'<button type="button" class="qzbtn sec" id="qzLvl">Quiz home</button><button type="button" class="qzbtn sec" id="qzLb2">🏆 Leaderboard</button></div></div>'+
    (R.missed.length?'<h4 style="margin:18px 0 0">Review what you missed</h4><div class="qzrev">'+R.missed.map(function(q,i){ return '<div data-rv="'+i+'"><b>'+esc(q.q)+'</b>✔ '+esc(q.a)+qzWhy(q)+'</div>'; }).join("")+'</div>':'<p style="text-align:center;font-weight:800;color:#16a34a">Perfect round! 🎉</p>');
  var ag=qzEl("qzAgain"); if(ag) ag.onclick=function(){ qzStart(R.lv); };
  qzEl("qzLvl").onclick=qzHome; qzEl("qzLb2").onclick=function(){ qzLeaderboard(R.lv); };
  [].forEach.call(document.querySelectorAll("#qzBody [data-rv]"),function(d){ qzBindKB(d,R.missed[+d.dataset.rv]); });
  try{ beepTwice(); }catch(e){}
}

/* ---------- leaderboard (opt-in sharing) ---------- */
async function qzRecord(R,acc,ms){
  if(!qzOnline()||!qzShare()) return;
  try{ if(!(await loadChatToken())) return;
    var me=qzMe(), k=me.toLowerCase(), nick=qzNick();
    await chatPutRetry("quiz.json",function(o){ o.seen=o.seen||{}; if(o.seen[R.id]) return false; o.seen[R.id]=1;
      var ks=Object.keys(o.seen); if(ks.length>5000) ks.slice(0,ks.length-5000).forEach(function(x){ delete o.seen[x]; });
      o.lv=o.lv||{}; var t=o.lv[R.lv]=o.lv[R.lv]||{}, p=t[k]=t[k]||{eid:me,best:0,games:0,bestAcc:0,total:0};
      p.nick=nick||p.nick||""; p.hideEid=!!(curUser&&curUser.hideEid); p.hidden=false; p.games++; p.total+=R.score; if(R.score>p.best){ p.best=R.score; p.bestAt=Date.now(); }
      if(acc>p.bestAcc) p.bestAcc=acc; if(R.right>(p.mostRight||0)) p.mostRight=R.right; p.last=Date.now(); },"quiz score");
  }catch(e){}
}
async function qzSetHidden(hide){          // sharing switched off/on: hide or show every board entry right away
  if(!qzOnline()) return;
  try{ if(!(await loadChatToken())) return; var k=qzMe().toLowerCase(), changed=false;
    await chatPutRetry("quiz.json",function(o){ changed=false; Object.keys((o&&o.lv)||{}).forEach(function(lv){ var p=o.lv[lv][k]; if(p&&!!p.hidden!==hide){ p.hidden=hide; changed=true; } }); if(!changed) return false; },hide?"quiz: hide my scores":"quiz: show my scores");
  }catch(e){}
}
async function qzSetProfile(u){            // nickname / hide-EID changed: update the leaderboard entries too
  if(!qzOnline()) return;
  try{ if(!(await loadChatToken())) return; var k=String(u.eid).toLowerCase();
    await chatPutRetry("quiz.json",function(o){ var ch=false; Object.keys((o&&o.lv)||{}).forEach(function(lv){ var p=o.lv[lv][k]; if(p&&(p.nick!==(u.nick||"")||!!p.hideEid!==!!u.hideEid)){ p.nick=u.nick||""; p.hideEid=!!u.hideEid; ch=true; } }); if(!ch) return false; },"quiz: profile");
  }catch(e){}
}
async function qzLeaderboard(lv){
  clearInterval(QZ.tick); QZ.run=null; qzEl("qzPanel").hidden=false; qzEl("qzTitle").textContent="🏆 Quiz Leaderboard";
  lv=lv||QZ.lbTab; if(!QZLV[lv]) lv="medium"; QZ.lbTab=lv;
  qzEl("qzBody").innerHTML='<div class="qztabs">'+Object.keys(QZLV).map(function(k){ return '<button type="button" data-k="'+k+'" class="'+(k===lv?'on':'')+'">'+QZLV[k].icon+' '+QZLV[k].name+'</button>'; }).join("")+'</div><div id="qzLbBox"><p style="color:#64748b">Loading…</p></div><div style="margin-top:14px"><button type="button" class="qzbtn sec" id="qzBack">← Back to quiz</button></div>';
  [].forEach.call(document.querySelectorAll("#qzBody .qztabs button"),function(b){ b.onclick=function(){ qzLeaderboard(b.dataset.k); }; });
  qzEl("qzBack").onclick=function(){ if(QZ.bank) qzHome(); else qzOpen(); };
  var data=null; try{ data=await chatLiveJson("quiz.json"); }catch(e){}
  var t=((data&&data.lv)||{})[lv]||{}, me=qzMe().toLowerCase(), medal=["🥇","🥈","🥉"], surv=lv==="survival";
  var rows=Object.keys(t).filter(function(k){ return !t[k].hidden; }).map(function(k){ var p=t[k]; return {k:k,eid:p.eid||k,nick:p.nick||(nickMap&&nickMap[k])||"",hide:!!p.hideEid||!!(dirHide&&dirHide[k]),best:p.best||0,games:p.games||0,acc:p.bestAcc||0,most:p.mostRight||0,avg:p.games?Math.round((p.total||0)/p.games):0}; })
    .sort(function(a,b){ return b.best-a.best||b.acc-a.acc||a.games-b.games; });
  var box=qzEl("qzLbBox"); if(!box) return;
  rows.slice(0,20).forEach(function(r){ try{ ensureProfile(r.eid); }catch(e){} });     // fetch pictures for the top rows
  box.innerHTML=(rows.length?'<table class="qztbl"><thead><tr><th>#</th><th>Agent</th><th>High score</th><th>'+(surv?'Most survived':'Best accuracy')+'</th><th>Average</th><th>Played</th></tr></thead><tbody>'+
    rows.slice(0,50).map(function(r,i){ return '<tr class="'+(r.k===me?'me':'')+'"><td>'+(medal[i]||(i+1))+'</td><td><span style="display:inline-flex;align-items:center;gap:8px">'+avatarHtml(r.eid,26)+'<span>'+esc(r.nick||r.eid)+(r.nick&&!r.hide?' <span style="color:#94a3b8;font-size:12px">'+esc(r.eid)+'</span>':'')+'</span></span></td><td><b>'+r.best+'</b></td><td>'+(surv?r.most+' Q':r.acc+'%')+'</td><td>'+r.avg+'</td><td>'+r.games+'</td></tr>'; }).join("")+'</tbody></table>'
    :'<p style="color:#64748b">No '+QZLV[lv].name+' scores yet — be the first!</p>')+'<span id="qzLbPics"></span>'+
    (qzOnline()&&!qzShare()?'<p style="font-size:12px;color:#64748b">You\'re not shown here because your scores are private. Turn on “Show my scores on the leaderboard” on the quiz home screen.</p>':'');
}

/* ---------- challenges: both players get the exact same questions & choices ---------- */
async function qzIdxPath(eid){ return "qi/"+(await chatHash("quizidx:"+String(eid).toLowerCase()))+".json"; }
async function qzIndex(eid,id,patch){
  try{ await chatPutRetry(await qzIdxPath(eid),function(o){ o.list=o.list||{}; o.list[id]=Object.assign(o.list[id]||{},patch,{ts:Date.now()});
    var ks=Object.keys(o.list).sort(function(a,b){ return (o.list[b].ts||0)-(o.list[a].ts||0); }); ks.slice(40).forEach(function(x){ delete o.list[x]; }); },"quiz challenge"); }catch(e){}
}
async function qzResolve(raw){
  var v=String(raw||"").trim(); if(!v) return null; var low=v.toLowerCase();
  var find=function(){ return Object.keys(nickMap||{}).filter(function(k){ return String(nickMap[k]).toLowerCase()===low; }); };
  var byNick=find();
  if(!byNick.length&&!/^\d+$/.test(v)&&!QZ.dirLoaded){ QZ.dirLoaded=true; try{ await loadDirectory(); }catch(e){} byNick=find(); }   // nickname typed: load the agent list once
  if(byNick.length===1) return byNick[0];
  if(byNick.length>1) return {many:byNick};
  var acc=null; try{ acc=await cloudAccount(v); }catch(e){}
  if(acc) return String(acc.eid||v);
  try{ var al=await loadAccess(); if(al&&al.users&&al.users[low]) return v; }catch(e){}
  return null;
}
async function qzSendChallenge(){
  var msg=qzEl("qzChMsg"), btn=qzEl("qzSend"), raw=qzEl("qzOpp").value, lv=qzEl("qzOppLv").value;
  msg.className="qzfb"; msg.textContent="Checking…"; btn.disabled=true;
  try{
    if(!(await loadChatToken())){ msg.innerHTML='<span style="color:#dc2626">Messaging isn\'t set up on this PC yet, so challenges can\'t be sent.</span>'; btn.disabled=false; return; }
    var opp=await qzResolve(raw);
    if(opp&&opp.many){ msg.innerHTML='<span style="color:#dc2626">More than one agent uses the nickname “'+esc(raw)+'” ('+opp.many.map(esc).join(", ")+'). Type their EID instead.</span>'; btn.disabled=false; return; }
    if(!opp){ msg.innerHTML='<span style="color:#dc2626">No MeiNote account found for “'+esc(raw)+'”. Check the EID or nickname.</span>'; btn.disabled=false; return; }
    if(opp.toLowerCase()===qzMe().toLowerCase()){ msg.innerHTML='<span style="color:#dc2626">You can\'t challenge yourself 🙂</span>'; btn.disabled=false; return; }
    var set=qzPickSet(lv,QZLV[lv].n), id=Date.now().toString(36)+Math.random().toString(36).slice(2,8), me=qzMe();
    var c={id:id,from:me,fromNick:qzNick(),to:opp,toNick:(nickMap&&nickMap[opp.toLowerCase()])||"",lv:lv,created:Date.now(),qs:set.map(function(x){ return {id:x.q.id,opts:x.opts}; }),res:{}};
    var ok=await chatPutRetry("qc/"+id+".json",function(o){ if(o&&o.id) return false; Object.assign(o,c); },"quiz challenge");
    if(!ok){ msg.innerHTML='<span style="color:#dc2626">Couldn\'t send the challenge — check your connection.</span>'; btn.disabled=false; return; }
    chatLiveSet&&chatLiveSet("qc/"+id+".json",c);
    await Promise.all([qzIndex(me,id,{from:me,to:opp,lv:lv,nick:c.toNick,status:"sent"}),qzIndex(opp,id,{from:me,to:opp,lv:lv,nick:c.fromNick,status:"invited",by:me})]);
    msg.innerHTML='<span style="color:#16a34a">Challenge sent to '+esc(qzName(opp,c.toNick))+'! Now it\'s your turn — same questions for both of you.</span>';
    setTimeout(function(){ qzStart(lv,c); },900);
  }catch(e){ msg.innerHTML='<span style="color:#dc2626">Couldn\'t send the challenge.</span>'; btn.disabled=false; }
}
async function qzPlayChallenge(id){
  qzEl("qzPanel").hidden=false; if(!QZ.bank){ var b=await qzLoad(); if(!b) return; }
  qzEl("qzBody").innerHTML='<p style="color:#64748b">Loading challenge…</p>';
  var c=await chatLiveJson("qc/"+id+".json"); if(!c||!c.qs){ qzEl("qzBody").innerHTML='<p style="color:#dc2626">That challenge couldn\'t be found.</p>'; return; }
  var me=qzMe().toLowerCase();
  if(c.res&&c.res[me]) return qzChallengeView(c);
  qzStart(c.lv,c);
}
async function qzChallengeDone(R,acc,ms){
  var c=R.challenge, me=qzMe(), k=me.toLowerCase(), saved=null;
  try{ await chatPutRetry("qc/"+c.id+".json",function(o){ if(!o||!o.id) return false; o.res=o.res||{}; if(o.res[k]){ saved=o; return false; }
      o.res[k]={eid:me,nick:qzNick(),score:R.score,right:R.right,answered:R.right+R.wrong,lives:Math.max(0,R.lives),ms:ms,at:Date.now()}; saved=o; },"quiz challenge result"); }catch(e){}
  if(!saved){ var v=qzEl("qzVs"); if(v) v.textContent="Couldn't save your result — check your connection."; return; }
  chatLiveSet&&chatLiveSet("qc/"+c.id+".json",saved);
  var other=String(c.from).toLowerCase()===k?c.to:c.from, done=!!(saved.res&&saved.res[String(other).toLowerCase()]);
  var st=done?"done":"played";
  await Promise.all([qzIndex(me,c.id,{status:st}),qzIndex(other,c.id,{status:done?"done":(String(c.from).toLowerCase()===k?"invited":"waiting"),ev:done?"result":"",by:me})]);
  var v2=qzEl("qzVs"); if(v2) v2.innerHTML=qzVsLine(saved);
}
function qzVsLine(c){
  var me=qzMe().toLowerCase(), oth=String(c.from).toLowerCase()===me?c.to:c.from, ok=String(oth).toLowerCase();
  var a=c.res&&c.res[me], b=c.res&&c.res[ok], on=qzName(oth,String(c.from).toLowerCase()===me?c.toNick:c.fromNick);
  if(!b) return "⏳ Waiting for "+esc(on)+" to play the same questions.";
  if(!a) return esc(on)+" scored "+b.score+". Your turn!";
  var verdict=a.score>b.score?"🏆 You won!":a.score<b.score?"😅 "+esc(on)+" won.":"🤝 It's a tie!";
  return verdict+" You "+a.score+" ("+a.right+" ✔) vs "+esc(on)+" "+b.score+" ("+b.right+" ✔)";
}
function qzChallengeView(c){
  qzEl("qzTitle").textContent="⚔️ Quiz challenge"; var L=QZLV[c.lv];
  qzEl("qzBody").innerHTML='<div style="text-align:center"><div style="font-weight:700;color:#475569">'+L.icon+' '+L.name+' · '+c.qs.length+' questions</div><div style="font-size:20px;font-weight:900;margin:12px 0">'+qzVsLine(c)+'</div><button type="button" class="qzbtn sec" id="qzLvl">Quiz home</button></div>';
  qzEl("qzLvl").onclick=qzHome;
}
async function qzChallengeList(){
  var box=qzEl("qzChList"); if(!box) return;
  var idx=null; try{ idx=await chatLiveJson(await qzIdxPath(qzMe())); }catch(e){}
  var list=(idx&&idx.list)||{}, ids=Object.keys(list).sort(function(a,b){ return (list[b].ts||0)-(list[a].ts||0); }).slice(0,8);
  if(!qzEl("qzChList")) return;
  if(!ids.length){ box.innerHTML=''; return; }
  var me=qzMe().toLowerCase();
  box.innerHTML='<h4 style="margin:12px 0 4px;font-size:14px">Your challenges</h4>'+ids.map(function(id){ var m=list[id], mine=String(m.from).toLowerCase()===me, who=qzName(mine?m.to:m.from,m.nick), L=QZLV[m.lv]||QZLV.medium;
    var tag=m.status==="invited"?'<span class="tag new">Your turn</span>':m.status==="done"?'<span class="tag">Finished</span>':'<span class="tag">Waiting for '+esc(who)+'</span>';
    var act=m.status==="invited"?'<button type="button" class="qzbtn" data-play="'+esc(id)+'" style="padding:7px 12px;font-size:13px">▶ Play</button>':'<button type="button" class="qzbtn sec" data-play="'+esc(id)+'" style="padding:7px 12px;font-size:13px">View</button>';
    return '<div class="qzch"><span class="t">'+(mine?'You → ':'From ')+'<b>'+esc(who)+'</b> · '+L.icon+' '+L.name+'</span>'+tag+act+'</div>'; }).join("");
  [].forEach.call(box.querySelectorAll("[data-play]"),function(b){ b.onclick=function(){ qzPlayChallenge(b.dataset.play); }; });
}
/* alerts for new challenges / results (also when the challenge arrived while logged out) */
function qzToast(title,text,id,sticky){
  var host=document.getElementById("toasts")||document.body, t=document.createElement("div"); t.className="toast"; t.style.cursor="pointer"; t.style.borderLeftColor="#6d28d9"; t.style.position="relative";
  var b=document.createElement("b"); b.textContent=title; b.style.color="#6d28d9"; t.appendChild(b); t.appendChild(document.createTextNode(" "+text));
  var go=document.createElement("button"); go.type="button"; go.className="qzbtn"; go.style.cssText="display:block;margin-top:8px;padding:6px 12px;font-size:13px"; go.textContent="▶ Open"; t.appendChild(go);
  var x=document.createElement("button"); x.type="button"; x.textContent="×"; x.style.cssText="position:absolute;top:6px;right:8px;border:0;background:none;font-size:20px;cursor:pointer;color:#64748b";
  x.onclick=function(ev){ ev.stopPropagation(); t.remove(); }; t.appendChild(x);
  t.onclick=function(){ t.remove(); qzPlayChallenge(id); };
  host.appendChild(t); if(!sticky) setTimeout(function(){ if(t.parentNode) t.remove(); },45000);
}
var qzWatching=false;
async function qzWatch(){
  if(qzWatching||!qzOnline()) return; qzWatching=true;
  try{ var idx=await chatLiveJson(await qzIdxPath(qzMe())), list=(idx&&idx.list)||{}, seen=qzLs("seen:"+qzMe().toLowerCase())||{}, now=Date.now(), changed=false, me=qzMe().toLowerCase();
    Object.keys(list).forEach(function(id){ var m=list[id], ts=m.ts||0, key=m.status||""; if(now-ts>3*86400000||seen[id]===key) return; seen[id]=key; changed=true;   // one alert per change of status
      if(m.by&&String(m.by).toLowerCase()===me) return;
      if(QZ.run&&QZ.run.challenge&&QZ.run.challenge.id===id) return;
      var who=qzName(String(m.from).toLowerCase()===me?m.to:m.from,m.nick), L=QZLV[m.lv]||QZLV.medium;
      if(m.status==="invited") qzToast("⚔️ Quiz challenge",who+" challenged you to "+(L.name==="Easy"?"an ":"a ")+L.name+" quiz — same questions for both of you!",id,true);
      else if(m.status==="done") qzToast("⚔️ Challenge finished",who+" played your quiz challenge. See who won!",id,false); });
    if(changed) qzLs("seen:"+me,seen);
  }catch(e){} finally{ qzWatching=false; }
}
if(typeof STANDALONE==="undefined"){ setInterval(qzWatch,60000); setTimeout(qzWatch,6000); }

document.addEventListener("keydown",function(e){
  if(qzEl("qzPanel").hidden) return;
  var t=e.target&&e.target.tagName; if(t==="INPUT"||t==="SELECT"||t==="TEXTAREA") return;
  if(e.key==="Escape"){ qzClose(); return; }
  var R=QZ.run; if(!R) return;
  if((R.phase==="ask"||R.phase==="try2")&&/^[1-5]$/.test(e.key)){ var k=+e.key-1; if(k<R.qs[R.i].opts.length){ e.preventDefault(); qzAnswer(k); } }
  else if(R.phase==="choose"&&(e.key==="2"||e.key==="t"||e.key==="T")){ var b=qzEl("qzTry2"); if(b){ e.preventDefault(); b.click(); } }
  else if(R.phase==="done"&&(e.key==="Enter"||e.key===" ")&&qzEl("qzNext")){ e.preventDefault(); clearTimeout(R.autoT); qzNext(); }
});
/* ===== QUIZ END ===== */
