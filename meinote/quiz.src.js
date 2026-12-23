/* ===== QUIZ START ===== */
/* MeiNote Quiz — questions generated from every MeiNote article/template (offline/quiz-bank.json, built by
   build/make_quiz.py). Shuffled every attempt, timer per question, 3 difficulty levels, local high scores
   and a shared leaderboard (quiz.json in the chat repo). */
var QZ={bank:null,run:null,tick:null,lbTab:"medium",cats:{}};
var QZLV={
  easy:  {name:"Easy",  icon:"🙂",n:10,sec:25,opts:3,base:10,bonus:0.4,pick:function(q){ return q.d<=2; }},
  medium:{name:"Medium",icon:"😐",n:15,sec:18,opts:4,base:15,bonus:0.6,pick:function(q){ return true; }},
  hard:  {name:"Hard",  icon:"😈",n:20,sec:12,opts:5,base:20,bonus:1.0,pick:function(q){ return q.d>=2; }}
};
function qzEl(id){ return document.getElementById(id); }
function qzLs(k,v){ try{ if(v===undefined) return JSON.parse(localStorage.getItem("meinote.quiz."+k)||"null"); localStorage.setItem("meinote.quiz."+k,JSON.stringify(v)); }catch(e){ return null; } }
function qzShuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)),t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function qzMe(){ return (curUser&&curUser.eid)||CHAT.eid||""; }
function qzNick(){ return (curUser&&curUser.nick)||""; }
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
  "@keyframes qzpop{0%{transform:scale(.9);opacity:0}100%{transform:scale(1);opacity:1}}.qzpop{animation:qzpop .25s ease-out}";
  document.head.appendChild(st);
  var p=document.createElement("div"); p.id="qzPanel"; p.hidden=true;
  p.innerHTML='<div id="qzWin"><div id="qzHead"><b id="qzTitle">🧠 MeiNote Quiz</b><button type="button" id="qzLbBtn">🏆 Leaderboard</button><button type="button" id="qzX" title="Close">✕</button></div><div id="qzBody"></div></div>';
  document.body.appendChild(p);
  qzEl("qzX").onclick=qzClose; qzEl("qzLbBtn").onclick=function(){ qzLeaderboard(); };
  p.addEventListener("click",function(e){ if(e.target===p) qzClose(); });
})();
function qzClose(){ clearInterval(QZ.tick); QZ.run=null; qzEl("qzPanel").hidden=true; }
async function qzLoad(){
  if(QZ.bank) return QZ.bank;
  var base=(CFG.rawBase||"https://raw.githubusercontent.com/castelnoleal/meinote/main/offline/").replace(/[?#].*$/,"");
  try{ var r=await tfetch(base+"quiz-bank.json?d="+new Date().toISOString().slice(0,10),{cache:"no-store"},12000);
    if(r.ok){ var j=await r.json(); if(j&&j.questions&&j.questions.length){ QZ.bank=j.questions; try{ localStorage.setItem("meinote.quiz.bank",JSON.stringify(j)); }catch(e){} return QZ.bank; } } }catch(e){}
  try{ var c=JSON.parse(localStorage.getItem("meinote.quiz.bank")||"null"); if(c&&c.questions){ QZ.bank=c.questions; return QZ.bank; } }catch(e){}
  return null;
}
async function qzOpen(){
  qzEl("qzPanel").hidden=false; qzEl("qzBody").innerHTML='<p style="color:#64748b">Loading questions…</p>';
  var b=await qzLoad(); if(!b){ qzEl("qzBody").innerHTML='<p style="color:#dc2626;font-weight:700">Couldn\'t load the quiz questions — check your connection and try again.</p>'; return; }
  qzHome();
}
function qzHome(){
  clearInterval(QZ.tick); QZ.run=null; qzEl("qzTitle").textContent="🧠 MeiNote Quiz";
  var lv=qzLs("level")||"medium", cats={}; QZ.bank.forEach(function(q){ cats[q.c]=(cats[q.c]||0)+1; });
  var picked=qzLs("cats")||{}, best=qzLs("best")||{};
  var h='<p style="margin:0 0 12px;color:#475569">'+QZ.bank.length+' questions from MeiNote templates, routing, talking points, scripts, disclosures, Required Items and terms. Every attempt is shuffled.</p>'+
    '<div class="qzrow">'+Object.keys(QZLV).map(function(k){ var L=QZLV[k]; return '<button type="button" class="qzlv'+(k===lv?' on':'')+'" data-lv="'+k+'"><h4>'+L.icon+' '+L.name+'</h4><p>'+L.n+' questions · '+L.sec+' s each</p><p>'+L.opts+' choices · '+L.base+' pts + speed bonus</p><div class="best">Best: '+(best[k]||0)+'</div></button>'; }).join("")+'</div>'+
    '<h4 style="margin:16px 0 4px">Topics <span style="font-weight:500;color:#64748b;font-size:13px">(none selected = all)</span></h4><div class="qzchips" id="qzCats">'+
    Object.keys(cats).sort().map(function(c){ return '<button type="button" data-c="'+esc(c)+'" class="'+(picked[c]?'on':'')+'">'+esc(c)+' · '+cats[c]+'</button>'; }).join("")+'</div>'+
    (typeof STANDALONE!=="undefined"?'<p style="font-size:12px;color:#b45309;margin:0 0 10px">Scores from this window stay on this PC. Open the quiz from the MeiNote portal (🧠 Quiz button) to post them to the leaderboard.</p>':'')+
    '<button type="button" class="qzbtn" id="qzGo">Start quiz ▶</button> <span style="font-size:12px;color:#64748b;margin-left:8px">Tip: press 1–5 to answer.</span>';
  qzEl("qzBody").innerHTML=h;
  [].forEach.call(document.querySelectorAll("#qzBody [data-lv]"),function(b){ b.onclick=function(){ qzLs("level",b.dataset.lv); qzHome(); }; });
  [].forEach.call(document.querySelectorAll("#qzCats button"),function(b){ b.onclick=function(){ var p=qzLs("cats")||{}; if(p[b.dataset.c]) delete p[b.dataset.c]; else p[b.dataset.c]=1; qzLs("cats",p); b.classList.toggle("on"); }; });
  qzEl("qzGo").onclick=function(){ qzStart(qzLs("level")||"medium"); };
}
function qzStart(lv){
  var L=QZLV[lv], picked=qzLs("cats")||{}, anyCat=!Object.keys(picked).length;
  var pool=QZ.bank.filter(function(q){ return (anyCat||picked[q.c])&&q.o.length>=2; });
  var lvPool=pool.filter(L.pick); if(lvPool.length>=L.n) pool=lvPool;
  if(!pool.length){ return qzHome(); }
  var recent=qzLs("recent")||[], fresh=pool.filter(function(q){ return recent.indexOf(q.id)<0; });
  if(fresh.length<L.n){ recent=[]; fresh=pool; }
  var qs=qzShuffle(fresh).slice(0,L.n).map(function(q){ return {q:q,opts:qzShuffle([q.a].concat(qzShuffle(q.o).slice(0,L.opts-1)))}; });
  qzLs("recent",recent.concat(qs.map(function(x){ return x.q.id; })).slice(-Math.min(400,Math.floor(QZ.bank.length*.7))));
  QZ.run={lv:lv,qs:qs,i:0,score:0,right:0,streak:0,bestStreak:0,missed:[],t0:Date.now(),id:Date.now().toString(36)+Math.random().toString(36).slice(2,6)};
  qzEl("qzTitle").textContent="🧠 Quiz · "+L.icon+" "+L.name;
  qzShow();
}
function qzShow(){
  var R=QZ.run, L=QZLV[R.lv], it=R.qs[R.i]; R.answered=false; R.qStart=Date.now();
  qzEl("qzBody").innerHTML='<div class="qztop"><span>Question '+(R.i+1)+' of '+R.qs.length+'</span><span>🔥 Streak '+R.streak+'</span><span class="sc">'+R.score+' pts</span></div>'+
    '<div class="qzbar"><i style="width:'+(R.i/R.qs.length*100)+'%"></i></div><div class="qzbar qztime" id="qzTime"><i style="width:100%"></i></div>'+
    '<div class="qzpop"><span class="qzcat">'+esc(it.q.c)+'</span><div class="qzq">'+esc(it.q.q)+'</div><div class="qzopts">'+
    it.opts.map(function(o,k){ return '<button type="button" data-k="'+k+'"><span class="k">'+(k+1)+'</span><span>'+esc(o)+'</span></button>'; }).join("")+
    '</div><div class="qzfb" id="qzFb">⏱ <b id="qzSec">'+L.sec+'</b> s</div></div>';
  [].forEach.call(document.querySelectorAll("#qzBody .qzopts button"),function(b){ b.onclick=function(){ qzAnswer(+b.dataset.k); }; });
  clearInterval(QZ.tick);
  QZ.tick=setInterval(function(){
    if(!QZ.run||R.answered) return;
    var left=Math.max(0,L.sec-(Date.now()-R.qStart)/1000), bar=qzEl("qzTime"), s=qzEl("qzSec");
    if(bar){ bar.firstChild.style.width=(left/L.sec*100)+"%"; bar.className="qzbar qztime"+(left<=3?" crit":left<=L.sec*.4?" warn":""); }
    if(s) s.textContent=Math.ceil(left);
    if(left<=0) qzAnswer(-1);
  },200);
}
function qzAnswer(k){
  var R=QZ.run; if(!R||R.answered) return; R.answered=true; clearInterval(QZ.tick);
  var L=QZLV[R.lv], it=R.qs[R.i], correct=it.opts.indexOf(it.q.a), ok=k===correct, left=Math.max(0,L.sec-(Date.now()-R.qStart)/1000);
  var btns=document.querySelectorAll("#qzBody .qzopts button");
  [].forEach.call(btns,function(b,i){ b.disabled=true; if(i===correct) b.classList.add("ok"); else if(i===k) b.classList.add("bad"); });
  var fb=qzEl("qzFb");
  if(ok){ R.right++; R.streak++; R.bestStreak=Math.max(R.bestStreak,R.streak);
    var pts=L.base+Math.round(left*L.bonus)+(R.streak>=3?5:0); R.score+=pts;
    fb.innerHTML='<b style="color:#16a34a">✔ Correct! +'+pts+'</b>'+(R.streak>=3?' · 🔥 streak bonus':'')+' <span style="color:#94a3b8">· From: '+esc(it.q.s)+'</span>';
    setTimeout(qzNext,1100);
  } else { R.streak=0; R.missed.push(it.q);
    fb.innerHTML='<b style="color:#dc2626">'+(k<0?"⏰ Time's up!":"✘ Not quite.")+'</b> Answer: <b>'+esc(it.q.a)+'</b><br><span style="color:#94a3b8">From: '+esc(it.q.s)+'</span><div style="margin-top:10px"><button type="button" class="qzbtn" id="qzNext">Next ▶</button></div>';
    qzEl("qzNext").onclick=qzNext; qzEl("qzNext").focus();
  }
}
function qzNext(){ var R=QZ.run; if(!R) return; R.i++; if(R.i>=R.qs.length) return qzFinish(); qzShow(); }
function qzFinish(){
  var R=QZ.run, L=QZLV[R.lv], best=qzLs("best")||{}, isBest=R.score>(best[R.lv]||0), acc=Math.round(R.right/R.qs.length*100), ms=Date.now()-R.t0;
  if(isBest){ best[R.lv]=R.score; qzLs("best",best); }
  var hist=qzLs("history")||[]; hist.push({lv:R.lv,s:R.score,a:acc,t:Date.now()}); qzLs("history",hist.slice(-50));
  qzRecord(R,acc,ms);
  qzEl("qzBody").innerHTML='<div class="qzpop" style="text-align:center"><div style="font-size:15px;font-weight:700;color:#475569">'+L.icon+' '+L.name+' quiz complete</div><div class="qzbig">'+R.score+' pts</div>'+
    (isBest?'<div style="font-weight:900;color:#d97706;font-size:16px">🏆 New high score!</div>':'<div style="color:#64748b">Your best: '+(best[R.lv]||0)+'</div>')+
    '<div class="qzstat" style="justify-content:center;margin-top:10px"><span>✔ '+R.right+' / '+R.qs.length+' correct ('+acc+'%)</span><span>🔥 Best streak '+R.bestStreak+'</span><span>⏱ '+Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,"0")+'</span></div>'+
    '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button type="button" class="qzbtn" id="qzAgain">Play again ↻</button><button type="button" class="qzbtn sec" id="qzLvl">Change level</button><button type="button" class="qzbtn sec" id="qzLb2">🏆 Leaderboard</button></div></div>'+
    (R.missed.length?'<h4 style="margin:18px 0 0">Review what you missed</h4><div class="qzrev">'+R.missed.map(function(q){ return '<div><b>'+esc(q.q)+'</b>✔ '+esc(q.a)+'<br><span style="color:#94a3b8">From: '+esc(q.s)+'</span></div>'; }).join("")+'</div>':'<p style="text-align:center;font-weight:800;color:#16a34a">Perfect round! 🎉</p>');
  qzEl("qzAgain").onclick=function(){ qzStart(R.lv); }; qzEl("qzLvl").onclick=qzHome; qzEl("qzLb2").onclick=function(){ qzLeaderboard(R.lv); };
  try{ beepTwice(); }catch(e){}
}
async function qzRecord(R,acc,ms){
  var me=qzMe(); if(!me||!CFG.chatRaw) return;
  try{ if(!(await loadChatToken())) return;
    var k=me.toLowerCase(), nick=qzNick();
    await chatPutRetry("quiz.json",function(o){ o.seen=o.seen||{}; if(o.seen[R.id]) return false; o.seen[R.id]=1;
      var ks=Object.keys(o.seen); if(ks.length>5000) ks.slice(0,ks.length-5000).forEach(function(x){ delete o.seen[x]; });
      o.lv=o.lv||{}; var t=o.lv[R.lv]=o.lv[R.lv]||{}, p=t[k]=t[k]||{eid:me,best:0,games:0,bestAcc:0,total:0};
      p.nick=nick||p.nick||""; p.games++; p.total+=R.score; if(R.score>p.best){ p.best=R.score; p.bestAt=Date.now(); } if(acc>p.bestAcc) p.bestAcc=acc; p.last=Date.now(); },"quiz score");
  }catch(e){}
}
async function qzLeaderboard(lv){
  clearInterval(QZ.tick); QZ.run=null; qzEl("qzPanel").hidden=false; qzEl("qzTitle").textContent="🏆 Quiz Leaderboard";
  lv=lv||QZ.lbTab; QZ.lbTab=lv;
  qzEl("qzBody").innerHTML='<div class="qztabs">'+Object.keys(QZLV).map(function(k){ return '<button type="button" data-k="'+k+'" class="'+(k===lv?'on':'')+'">'+QZLV[k].icon+' '+QZLV[k].name+'</button>'; }).join("")+'</div><div id="qzLbBox"><p style="color:#64748b">Loading…</p></div><div style="margin-top:14px"><button type="button" class="qzbtn sec" id="qzBack">← Back to quiz</button></div>';
  [].forEach.call(document.querySelectorAll("#qzBody .qztabs button"),function(b){ b.onclick=function(){ qzLeaderboard(b.dataset.k); }; });
  qzEl("qzBack").onclick=function(){ if(QZ.bank) qzHome(); else qzOpen(); };
  var data=null; try{ data=await chatLiveJson("quiz.json"); }catch(e){}
  var t=((data&&data.lv)||{})[lv]||{}, me=qzMe().toLowerCase(), medal=["🥇","🥈","🥉"];
  var rows=Object.keys(t).map(function(k){ var p=t[k]; return {k:k,eid:p.eid||k,nick:p.nick||nickMap[k]||"",best:p.best||0,games:p.games||0,acc:p.bestAcc||0,avg:p.games?Math.round((p.total||0)/p.games):0}; })
    .sort(function(a,b){ return b.best-a.best||b.acc-a.acc||a.games-b.games; });
  var box=qzEl("qzLbBox"); if(!box) return;
  box.innerHTML=rows.length?'<table class="qztbl"><thead><tr><th>#</th><th>Agent</th><th>High score</th><th>Best accuracy</th><th>Average</th><th>Played</th></tr></thead><tbody>'+
    rows.slice(0,50).map(function(r,i){ return '<tr class="'+(r.k===me?'me':'')+'"><td>'+(medal[i]||(i+1))+'</td><td>'+esc(r.nick||r.eid)+(r.nick?' <span style="color:#94a3b8;font-size:12px">'+esc(r.eid)+'</span>':'')+'</td><td><b>'+r.best+'</b></td><td>'+r.acc+'%</td><td>'+r.avg+'</td><td>'+r.games+'</td></tr>'; }).join("")+'</tbody></table>'
    :'<p style="color:#64748b">No '+QZLV[lv].name+' scores yet — be the first!</p>';
}
document.addEventListener("keydown",function(e){
  if(qzEl("qzPanel").hidden) return;
  if(e.key==="Escape"){ qzClose(); return; }
  var R=QZ.run; if(!R) return;
  if(!R.answered&&/^[1-5]$/.test(e.key)){ var k=+e.key-1; if(k<R.qs[R.i].opts.length){ e.preventDefault(); qzAnswer(k); } }
  else if(R.answered&&(e.key==="Enter"||e.key===" ")&&qzEl("qzNext")){ e.preventDefault(); qzNext(); }
});
/* ===== QUIZ END ===== */
