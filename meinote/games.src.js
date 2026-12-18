/* ===== GAMES START ===== */
/* MeiNote hidden games: Chess, Dama (Filipino checkers) and Tic-tac-toe between agents, plus a leaderboard.
   Opened only from MeiNote's search box (keywords like "chess", "dama", "games", "leaderboard").
   State lives in the chat repo:  g/<id>.json (a game), gi/<hash>.json (each player's game list), lb.json (leaderboard).
   Source of truth: games.src.js  ->  injected into portal.tpl.html by build/inject_games.py. */

/* ---------- rules (pure functions; tested on their own) ---------- */
var GAMES_ENGINE=(function(){
  function clone(o){ return JSON.parse(JSON.stringify(o)); }

  /* ----- CHESS ----- board[0..63], index = row*8+col, row 0 = rank 8. White = uppercase. */
  var N8=[-17,-15,-10,-6,6,10,15,17], KD=[-9,-8,-7,-1,1,7,8,9], RD=[-8,-1,1,8], BD=[-9,-7,7,9];
  function rc(i){ return [i>>3,i&7]; }
  function onb(r,c){ return r>=0&&r<8&&c>=0&&c<8; }
  function isW(p){ return p&&p===p.toUpperCase(); }
  function side(p){ return p? (isW(p)?"w":"b") : ""; }
  function chessInit(){
    var b="rnbqkbnrpppppppp"+"".padEnd(32,".")+"PPPPPPPPRNBQKBNR";
    return {b:b.split("").map(function(x){return x==="."?"":x;}), t:"w", c:"KQkq", ep:-1, h:0, n:1};
  }
  function attacked(b,sq,by){   // is square sq attacked by side "w"/"b"?
    var r=sq>>3,c=sq&7,i,p,rr,cc,d;
    var pawn=by==="w"?"P":"p", pr=by==="w"?r+1:r-1;
    for(d of [-1,1]){ cc=c+d; if(onb(pr,cc)&&b[pr*8+cc]===pawn) return true; }
    var kn=by==="w"?"N":"n";
    for(d of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]){ rr=r+d[0];cc=c+d[1]; if(onb(rr,cc)&&b[rr*8+cc]===kn) return true; }
    var kg=by==="w"?"K":"k";
    for(d of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]){ rr=r+d[0];cc=c+d[1]; if(onb(rr,cc)&&b[rr*8+cc]===kg) return true; }
    var rq=by==="w"?["R","Q"]:["r","q"], bq=by==="w"?["B","Q"]:["b","q"];
    for(d of [[-1,0],[1,0],[0,-1],[0,1]]){ rr=r+d[0];cc=c+d[1]; while(onb(rr,cc)){ p=b[rr*8+cc]; if(p){ if(rq.indexOf(p)>=0) return true; break; } rr+=d[0];cc+=d[1]; } }
    for(d of [[-1,-1],[-1,1],[1,-1],[1,1]]){ rr=r+d[0];cc=c+d[1]; while(onb(rr,cc)){ p=b[rr*8+cc]; if(p){ if(bq.indexOf(p)>=0) return true; break; } rr+=d[0];cc+=d[1]; } }
    return false;
  }
  function kingSq(b,s){ var k=s==="w"?"K":"k"; return b.indexOf(k); }
  function pseudo(st){
    var b=st.b,s=st.t,out=[],i,p,r,c,rr,cc,d,t;
    for(i=0;i<64;i++){ p=b[i]; if(!p||side(p)!==s) continue; r=i>>3;c=i&7; var u=p.toUpperCase();
      if(u==="P"){ var dir=s==="w"?-1:1, start=s==="w"?6:1, last=s==="w"?0:7;
        rr=r+dir; if(onb(rr,c)&&!b[rr*8+c]){ add(i,rr*8+c,rr===last);
          if(r===start&&!b[(r+2*dir)*8+c]) out.push({f:i,t:(r+2*dir)*8+c}); }
        for(d of [-1,1]){ cc=c+d; if(!onb(rr,cc)) continue; t=rr*8+cc;
          if((b[t]&&side(b[t])!==s)||t===st.ep) add(i,t,rr===last); }
      } else if(u==="N"){ for(d of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]){ rr=r+d[0];cc=c+d[1]; if(onb(rr,cc)&&side(b[rr*8+cc])!==s) out.push({f:i,t:rr*8+cc}); } }
      else if(u==="K"){ for(d of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]){ rr=r+d[0];cc=c+d[1]; if(onb(rr,cc)&&side(b[rr*8+cc])!==s) out.push({f:i,t:rr*8+cc}); }
        var o=s==="w"?"b":"w", home=s==="w"?60:4;
        if(i===home&&!attacked(b,home,o)){
          if(st.c.indexOf(s==="w"?"K":"k")>=0&&!b[home+1]&&!b[home+2]&&!attacked(b,home+1,o)&&!attacked(b,home+2,o)) out.push({f:i,t:home+2});
          if(st.c.indexOf(s==="w"?"Q":"q")>=0&&!b[home-1]&&!b[home-2]&&!b[home-3]&&!attacked(b,home-1,o)&&!attacked(b,home-2,o)) out.push({f:i,t:home-2}); }
      } else { var dirs=u==="R"?[[-1,0],[1,0],[0,-1],[0,1]]:u==="B"?[[-1,-1],[-1,1],[1,-1],[1,1]]:[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]];
        for(d of dirs){ rr=r+d[0];cc=c+d[1]; while(onb(rr,cc)){ t=rr*8+cc; if(!b[t]) out.push({f:i,t:t}); else { if(side(b[t])!==s) out.push({f:i,t:t}); break; } rr+=d[0];cc+=d[1]; } } }
    }
    function add(f,t,promo){ if(promo){ ["Q","R","B","N"].forEach(function(q){ out.push({f:f,t:t,p:q}); }); } else out.push({f:f,t:t}); }
    return out;
  }
  function chessApply(st,m){
    var n=clone(st), b=n.b, p=b[m.f], s=side(p), u=p.toUpperCase(), cap=b[m.t];
    if(u==="P"&&m.t===st.ep&&!cap){ var cs=s==="w"?m.t+8:m.t-8; b[cs]=""; cap="p"; }
    b[m.t]=p; b[m.f]="";
    if(u==="P"&&((m.t>>3)===0||(m.t>>3)===7)){ var q=(m.p||"Q"); b[m.t]=s==="w"?q.toUpperCase():q.toLowerCase(); }
    if(u==="K"&&Math.abs(m.t-m.f)===2){ if(m.t>m.f){ b[m.f+1]=b[m.f+3]; b[m.f+3]=""; } else { b[m.f-1]=b[m.f-4]; b[m.f-4]=""; } }
    var c=n.c;
    if(u==="K") c=c.replace(s==="w"?/[KQ]/g:/[kq]/g,"");
    [[63,"K"],[56,"Q"],[7,"k"],[0,"q"]].forEach(function(x){ if(m.f===x[0]||m.t===x[0]) c=c.replace(x[1],""); });
    n.c=c; n.ep=(u==="P"&&Math.abs(m.t-m.f)===16)?(m.f+m.t)/2:-1;
    n.h=(u==="P"||cap)?0:n.h+1; if(s==="b") n.n++; n.t=s==="w"?"b":"w";
    return n;
  }
  function chessMoves(st){ return pseudo(st).filter(function(m){ var n=chessApply(st,m); return !attacked(n.b,kingSq(n.b,st.t),n.t); }); }
  function chessResult(st){
    if(chessMoves(st).length===0){
      var inCheck=attacked(st.b,kingSq(st.b,st.t),st.t==="w"?"b":"w");
      return inCheck?{winner:st.t==="w"?1:0, reason:"checkmate"}:{winner:null, reason:"stalemate"};
    }
    var rest=st.b.filter(function(p){ return p&&p.toUpperCase()!=="K"; });
    if(rest.length===0||(rest.length===1&&/[NBnb]/.test(rest[0]))) return {winner:null, reason:"insufficient material"};
    if(st.h>=100) return {winner:null, reason:"50-move rule"};
    return null;
  }
  function chessInCheck(st){ return attacked(st.b,kingSq(st.b,st.t),st.t==="w"?"b":"w"); }

  /* ----- DAMA (Filipino checkers) -----  8x8, dark squares; men move forward, capture both ways;
     capturing is compulsory and multi-jumps continue; kings ("dama") fly along diagonals. White moves first. */
  function damaInit(){ var b=new Array(64).fill(""); for(var i=0;i<64;i++){ var r=i>>3,c=i&7; if((r+c)%2===1){ if(r<3) b[i]="b"; else if(r>4) b[i]="w"; } } return {b:b,t:"w",chain:-1,quiet:0}; }
  function dside(p){ return p? p.toLowerCase() : ""; }
  function caps(st,i){
    var b=st.b,p=b[i],s=dside(p),king=p===p.toUpperCase(),out=[],r=i>>3,c=i&7,d,rr,cc;
    for(d of [[-1,-1],[-1,1],[1,-1],[1,1]]){
      if(!king){ rr=r+d[0];cc=c+d[1]; var r2=r+2*d[0],c2=c+2*d[1];
        if(onb(r2,c2)&&b[rr*8+cc]&&dside(b[rr*8+cc])!==s&&!b[r2*8+c2]) out.push({f:i,t:r2*8+c2,x:rr*8+cc});
      } else { rr=r+d[0];cc=c+d[1]; while(onb(rr,cc)&&!b[rr*8+cc]){ rr+=d[0];cc+=d[1]; }
        if(onb(rr,cc)&&dside(b[rr*8+cc])!==s){ var xr=rr,xc=cc; rr+=d[0];cc+=d[1];
          while(onb(rr,cc)&&!b[rr*8+cc]){ out.push({f:i,t:rr*8+cc,x:xr*8+xc}); rr+=d[0];cc+=d[1]; } } }
    }
    return out;
  }
  function damaMoves(st){
    var b=st.b,s=st.t,all=[],i;
    if(st.chain>=0) return caps(st,st.chain);
    for(i=0;i<64;i++) if(b[i]&&dside(b[i])===s) all=all.concat(caps(st,i));
    if(all.length) return all;                                   // capture is compulsory
    for(i=0;i<64;i++){ var p=b[i]; if(!p||dside(p)!==s) continue; var r=i>>3,c=i&7,king=p===p.toUpperCase(),d,rr,cc;
      var dirs=king?[[-1,-1],[-1,1],[1,-1],[1,1]]:(s==="w"?[[-1,-1],[-1,1]]:[[1,-1],[1,1]]);
      for(d of dirs){ rr=r+d[0];cc=c+d[1]; while(onb(rr,cc)&&!b[rr*8+cc]){ all.push({f:i,t:rr*8+cc}); if(!king) break; rr+=d[0];cc+=d[1]; } } }
    return all;
  }
  function damaApply(st,m){
    var n=clone(st),b=n.b,p=b[m.f],s=dside(p);
    b[m.t]=p; b[m.f]=""; var promoted=false;
    if(m.x!=null&&m.x>=0) b[m.x]="";
    if(p===s&&((s==="w"&&(m.t>>3)===0)||(s==="b"&&(m.t>>3)===7))){ b[m.t]=s.toUpperCase(); promoted=true; }
    n.quiet=(m.x!=null&&m.x>=0)?0:n.quiet+1;
    if(m.x!=null&&m.x>=0&&!promoted){ n.chain=m.t; if(caps(n,m.t).length){ return n; } }   // keep jumping with the same piece
    n.chain=-1; n.t=s==="w"?"b":"w"; return n;
  }
  function damaResult(st){
    var mine=st.b.filter(function(p){ return p&&dside(p)===st.t; }).length;
    if(!mine||!damaMoves(st).length) return {winner:st.t==="w"?1:0, reason:mine?"no moves left":"all pieces taken"};
    if(st.quiet>=80) return {winner:null, reason:"no captures in 80 moves"};
    return null;
  }

  /* ----- TIC-TAC-TOE ----- */
  var LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function tttInit(){ return {b:new Array(9).fill(""),t:"X"}; }
  function tttMoves(st){ if(tttResult(st)) return []; var o=[]; st.b.forEach(function(v,i){ if(!v) o.push({f:-1,t:i}); }); return o; }
  function tttApply(st,m){ var n=clone(st); n.b[m.t]=st.t; n.t=st.t==="X"?"O":"X"; return n; }
  function tttResult(st){ for(var L of LINES){ var v=st.b[L[0]]; if(v&&v===st.b[L[1]]&&v===st.b[L[2]]) return {winner:v==="X"?0:1, reason:"three in a row", line:L}; }
    return st.b.every(function(v){return v;})?{winner:null,reason:"board full"}:null; }

  var E={
    chess:{name:"Chess",icon:"♞",init:chessInit,moves:chessMoves,apply:chessApply,result:chessResult,turn:function(s){return s.t==="w"?0:1;},inCheck:chessInCheck},
    dama:{name:"Dama",icon:"⛀",init:damaInit,moves:damaMoves,apply:damaApply,result:damaResult,turn:function(s){return s.t==="w"?0:1;}},
    ttt:{name:"Tic-tac-toe",icon:"⭕",init:tttInit,moves:tttMoves,apply:tttApply,result:tttResult,turn:function(s){return s.t==="X"?0:1;}}
  };
  E.same=function(a,b){ return a.f===b.f&&a.t===b.t&&(a.p||"")===(b.p||"")&&((a.x==null?-1:a.x)===(b.x==null?-1:b.x)); };
  return E;
})();
if(typeof module!=="undefined"&&module.exports) module.exports=GAMES_ENGINE;
/* ===== ENGINE END ===== */

/* ---------- panel, lobby, board, leaderboard ---------- */
var G={open:null, view:"lobby", poll:null, sel:-1, busy:false, lastV:-1, dir:null, dirAt:0, idx:{}, promo:null};
function gEl(id){ return document.getElementById(id); }
function gMe(){ return (CHAT&&CHAT.eid)?String(CHAT.eid):""; }
function gMeK(){ return gMe().toLowerCase(); }
function gRand(){ return Array.from(crypto.getRandomValues(new Uint8Array(8))).map(function(x){return x.toString(16).padStart(2,"0");}).join(""); }
async function gIdxPath(eid){ return "gi/"+(await chatHash("games:"+String(eid).toLowerCase()))+".json"; }
function gNick(eid,game){ var k=String(eid||"").toLowerCase(); return (game&&game.nick&&game.nick[k])||nickMap[k]||String(eid||"?"); }

(function gStyle(){
  var s=document.createElement("style");
  s.textContent=
  "#gamePanel{position:fixed;inset:0;z-index:2147483601;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(15,23,42,.35)}"+
  "#gamePanel[hidden]{display:none}"+
  "#gamePanel .gcard{background:#fff;border-radius:18px;width:min(880px,100%);height:min(680px,94vh);display:flex;flex-direction:column;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.45)}"+
  "#gamePanel .ghead{display:flex;align-items:center;gap:10px;padding:12px 16px;background:linear-gradient(135deg,#0f172a,#4338ca);color:#fff}"+
  "#gamePanel .ghead b{font-size:16px}#gamePanel .ghead .sp{flex:1}"+
  "#gamePanel .ghead button{border:0;background:rgba(255,255,255,.14);color:#fff;border-radius:9px;padding:6px 11px;font-weight:600;cursor:pointer}"+
  "#gamePanel .gbody{flex:1;overflow:auto;padding:16px;min-height:0}"+
  ".gsec{border:1px solid #e2e8f0;border-radius:14px;padding:14px;margin-bottom:12px;background:#f8fafc}"+
  ".gsec h3{margin:0 0 10px;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#475569}"+
  ".gseg{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}.gseg button{border:1px solid #cbd5e1;background:#fff;border-radius:999px;padding:7px 14px;font-weight:600;cursor:pointer}"+
  ".gseg button.on{background:#4338ca;color:#fff;border-color:#4338ca}"+
  ".grow{display:flex;gap:8px;flex-wrap:wrap}.grow input{flex:1;min-width:160px;border:1px solid #cbd5e1;border-radius:10px;padding:9px 11px;font:inherit}"+
  ".gbtn{border:0;background:#4338ca;color:#fff;border-radius:10px;padding:9px 16px;font-weight:700;cursor:pointer}.gbtn.sec{background:#e2e8f0;color:#334155}.gbtn.red{background:#dc2626}.gbtn:disabled{opacity:.5;cursor:default}"+
  ".glist{display:flex;flex-direction:column;gap:6px}.gitem{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:9px 12px;cursor:pointer}"+
  ".gitem:hover{border-color:#818cf8}.gitem .gi{font-size:22px;width:28px;text-align:center}.gitem .gt{flex:1;min-width:0}.gitem .gs{font-size:12px;font-weight:700;padding:3px 9px;border-radius:999px;background:#e0e7ff;color:#3730a3;white-space:nowrap}"+
  ".gitem .gs.turn{background:#dcfce7;color:#15803d}.gitem .gs.inv{background:#fef3c7;color:#92400e}.gitem .gs.done{background:#f1f5f9;color:#64748b}"+
  ".gmsg{font-size:13px;min-height:18px;margin-top:6px}.gmsg.err{color:#b91c1c}.gmsg.ok{color:#15803d}"+
  ".gplay{display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start;justify-content:center}"+
  ".gside{flex:1;min-width:220px;max-width:300px}.gstatus{font-size:18px;font-weight:800;margin:4px 0 10px;color:#0f172a}"+
  ".gplayers{font-size:14px;color:#334155;line-height:1.7}.gplayers .me{font-weight:800}"+
  ".gmoves{max-height:180px;overflow:auto;font:12px ui-monospace,Menlo,monospace;color:#475569;background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:8px;margin-top:10px}"+
  ".gboard{display:grid;grid-template-columns:repeat(8,1fr);width:min(440px,86vw);aspect-ratio:1;border-radius:10px;overflow:hidden;box-shadow:0 10px 30px rgba(15,23,42,.25);user-select:none}"+
  ".gsq{position:relative;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:min(42px,8.4vw);line-height:1}"+
  ".gsq.l{background:#f0d9b5}.gsq.d{background:#b58863}.gsq.dm.l{background:#f3e6c8}.gsq.dm.d{background:#5f8a4a}"+
  ".gsq.sel{box-shadow:inset 0 0 0 4px #4338ca}.gsq.last{box-shadow:inset 0 0 0 999px rgba(250,204,21,.35)}.gsq.chk{box-shadow:inset 0 0 0 999px rgba(239,68,68,.55)}"+
  ".gsq .dot{position:absolute;width:28%;height:28%;border-radius:50%;background:rgba(67,56,202,.55)}.gsq .ring{position:absolute;inset:6%;border-radius:50%;box-shadow:inset 0 0 0 5px rgba(67,56,202,.55)}"+
  ".gsq .co{position:absolute;font:600 9px Inter,sans-serif;opacity:.55;left:3px;bottom:2px}"+
  ".pw{color:#fff;text-shadow:0 0 2px #000,0 0 2px #000,0 1px 3px #000}.pb{color:#111;text-shadow:0 0 1px #fff}"+
  ".disc{width:76%;height:76%;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:min(20px,4vw)}"+
  ".disc.w{background:radial-gradient(circle at 35% 30%,#fff,#e7dcc2);box-shadow:0 3px 0 #b9a77e,0 4px 8px rgba(0,0,0,.35)}"+
  ".disc.b{background:radial-gradient(circle at 35% 30%,#5b4636,#1f1611);box-shadow:0 3px 0 #000,0 4px 8px rgba(0,0,0,.45)}"+
  ".tttb{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:min(330px,80vw);aspect-ratio:1}"+
  ".tttc{background:#eef2ff;border-radius:14px;display:flex;align-items:center;justify-content:center;font:900 min(64px,14vw) Inter,sans-serif;cursor:pointer;color:#4338ca}"+
  ".tttc.o{color:#db2777}.tttc.win{background:#dcfce7}"+
  ".gpromo{position:absolute;inset:0;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;gap:8px;z-index:3}"+
  ".gpromo button{font-size:40px;width:64px;height:64px;border-radius:14px;border:0;background:#fff;cursor:pointer}"+
  ".glb{width:100%;border-collapse:collapse;font-size:14px}.glb th{text-align:left;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#64748b;padding:8px;border-bottom:2px solid #e2e8f0}"+
  ".glb td{padding:9px 8px;border-bottom:1px solid #eef2f7}.glb tr.me td{background:#eef2ff;font-weight:700}.glb .rk{font-weight:800;width:44px}"+
  ".bub .gjoin{display:inline-block;margin-top:6px;border:0;background:#4338ca;color:#fff;border-radius:8px;padding:5px 12px;font-weight:700;cursor:pointer}";
  document.head.appendChild(s);
  var p=document.createElement("div"); p.id="gamePanel"; p.hidden=true;
  p.innerHTML='<div class="gcard"><div class="ghead"><b id="gTitle">🎮 MeiNote Games</b><span class="sp"></span><button type="button" id="gLobbyBtn">Games</button><button type="button" id="gClose" aria-label="Close">✕</button></div><div class="gbody" id="gBody"></div></div>';
  document.body.appendChild(p);
  p.addEventListener("mousedown",function(e){ if(e.target===p) gClose(); });
  gEl("gClose").onclick=gClose; gEl("gLobbyBtn").onclick=function(){ gShowLobby(); };
})();

function gClose(){ gEl("gamePanel").hidden=true; G.open=null; clearInterval(G.poll); G.poll=null; }
async function gEnsure(){
  if(!gMe()){ return "Sign in to MeiNote first."; }
  if(!(await loadChatToken())) return "Games use MeiNote messaging, which isn't set up yet — ask your admin.";
  return "";
}
async function gOpen(view,arg){
  gEl("gamePanel").hidden=false;
  var err=await gEnsure(); if(err){ gEl("gBody").innerHTML='<p class="gmsg err">'+esc(err)+'</p>'; return; }
  if(view==="leaderboard") return gShowLeaderboard(arg);
  if(view==="game"&&arg) return gShowGame(arg);
  return gShowLobby(arg);
}
async function gDirectory(){
  if(G.dir&&Date.now()-G.dirAt<600000) return G.dir;
  try{ await loadDirectory(); }catch(e){}
  G.dir=Object.keys(nickMap||{}); G.dirAt=Date.now(); return G.dir;
}

/* ----- lobby ----- */
async function gShowLobby(kind){
  clearInterval(G.poll); G.open=null; G.view="lobby"; gEl("gTitle").textContent="🎮 MeiNote Games";
  var k=kind&&GAMES_ENGINE[kind]?kind:(G.kind||"chess"); G.kind=k;
  gEl("gBody").innerHTML=
    '<div class="gsec"><h3>Challenge someone</h3>'+
      '<div class="gseg" id="gKinds">'+["chess","dama","ttt"].map(function(x){ var e=GAMES_ENGINE[x]; return '<button type="button" data-k="'+x+'" class="'+(x===k?'on':'')+'">'+e.icon+' '+e.name+'</button>'; }).join("")+'</div>'+
      '<div class="grow"><input id="gOpp" list="gPeople" placeholder="Opponent\'s EID or nickname" autocomplete="off"><datalist id="gPeople"></datalist><button type="button" class="gbtn" id="gChallenge">Send challenge</button></div>'+
      '<p class="gmsg" id="gLobbyMsg"></p>'+
      '<p style="margin:4px 0 0;font-size:12px;color:#64748b">They get a chat message with a ▶ Play button. Dama = Filipino checkers: captures are compulsory, keep jumping when you can, and kings fly along the diagonals.</p></div>'+
    '<div class="gsec"><h3>Your games</h3><div class="glist" id="gList"><p style="color:#64748b;font-size:13px">Loading…</p></div></div>';
  [].forEach.call(gEl("gKinds").querySelectorAll("button"),function(b){ b.onclick=function(){ G.kind=b.dataset.k; [].forEach.call(gEl("gKinds").querySelectorAll("button"),function(x){ x.classList.toggle("on",x===b); }); }; });
  gEl("gChallenge").onclick=gChallenge;
  gEl("gOpp").addEventListener("keydown",function(e){ if(e.key==="Enter") gChallenge(); });
  gDirectory().then(function(list){ var dl=gEl("gPeople"); if(!dl) return; dl.innerHTML=list.filter(function(e){ return e!==gMeK(); }).map(function(e){ return '<option value="'+esc(e)+'">'+esc(nickMap[e]||"")+'</option>'; }).join(""); });
  await gRenderList();
  G.poll=setInterval(function(){ if(G.view==="lobby"&&!gEl("gamePanel").hidden) gRenderList(); }, 6000);
}
async function gRenderList(){
  var box=gEl("gList"); if(!box) return;
  var idx=await chatRawJson(await gIdxPath(gMe())); var games=(idx&&idx.games)||{};
  var ids=Object.keys(games).sort(function(a,b){ return (games[b].ts||0)-(games[a].ts||0); }).slice(0,20);
  if(!ids.length){ box.innerHTML='<p style="color:#64748b;font-size:13px">No games yet. Challenge someone above!</p>'; return; }
  var live=await Promise.all(ids.map(function(id){ return games[id].status==="done"||games[id].status==="declined"?Promise.resolve(null):chatRawJson("g/"+id+".json"); }));
  box.innerHTML=ids.map(function(id,i){
    var m=games[id], g=live[i], e=GAMES_ENGINE[m.kind]||{icon:"🎮",name:m.kind}, opp=m.opp, st, cls="";
    if(g){ var mi=g.p.map(function(x){return String(x).toLowerCase();}).indexOf(gMeK());
      if(g.status==="invited"){ st=mi===1?"Invitation — tap to accept":"Waiting for them to accept"; cls="inv"; }
      else if(g.status==="active"){ var t=GAMES_ENGINE[g.kind].turn(g.state); st=t===mi?"Your turn":"Their turn"; cls=t===mi?"turn":""; }
      else st=gResultText(g,mi), cls="done";
    } else { st=m.result||(m.status==="declined"?"Declined":"Finished"); cls="done"; }
    return '<div class="gitem" data-g="'+esc(id)+'"><span class="gi">'+e.icon+'</span><span class="gt"><b>'+esc(e.name)+'</b> vs '+esc(gNick(opp,g))+'<br><span style="font-size:12px;color:#64748b">'+new Date(m.ts||0).toLocaleString()+'</span></span><span class="gs '+cls+'">'+esc(st)+'</span></div>';
  }).join("");
  [].forEach.call(box.querySelectorAll("[data-g]"),function(el){ el.onclick=function(){ gShowGame(el.dataset.g); }; });
}
function gResultText(g,mi){
  if(g.status==="declined") return "Declined";
  var r=g.result||{}; if(r.winner==null) return "Draw";
  return r.winner===mi?"You won":"You lost";
}
async function gChallenge(){
  var msg=gEl("gLobbyMsg"), raw=(gEl("gOpp").value||"").trim(); msg.className="gmsg";
  if(!raw){ msg.className="gmsg err"; msg.textContent="Type your opponent's EID."; return; }
  var opp=raw; var lower=raw.toLowerCase();
  if(!nickMap[lower]){ var hit=Object.keys(nickMap).filter(function(e){ return (nickMap[e]||"").toLowerCase()===lower; }); if(hit.length===1) opp=hit[0]; }
  if(opp.toLowerCase()===gMeK()){ msg.className="gmsg err"; msg.textContent="Pick someone else — you can't play yourself."; return; }
  if(!/^[A-Za-z0-9._-]{3,}$/.test(opp)){ msg.className="gmsg err"; msg.textContent="That doesn't look like an EID."; return; }
  gEl("gChallenge").disabled=true; msg.textContent="Sending challenge…";
  var kind=G.kind||"chess", id=gRand(), me=gMe(), now=Date.now(), nick={};
  nick[gMeK()]=(curUser&&curUser.nick)||""; nick[opp.toLowerCase()]=nickMap[opp.toLowerCase()]||"";
  var game={id:id,kind:kind,p:[me,opp],nick:nick,state:GAMES_ENGINE[kind].init(),v:0,status:"invited",moves:[],ts:now,updated:now};
  var ok=await chatPutRetry("g/"+id+".json",function(o){ Object.assign(o,game); },"game "+kind);
  if(!ok){ msg.className="gmsg err"; msg.textContent="Couldn't create the game — try again."; gEl("gChallenge").disabled=false; return; }
  await Promise.all([gIndex(me,id,{kind:kind,opp:opp,ts:now,status:"invited"}), gIndex(opp,id,{kind:kind,opp:me,ts:now,status:"invited"})]);
  var text="🎮 I challenged you to "+GAMES_ENGINE[kind].name+"! [[game:"+id+"]]";
  try{ await chatWrite(opp,{id:"m"+now+Math.random().toString(36).slice(2,6),from:me,to:opp,text:text,ts:now}); }catch(e){}
  gEl("gChallenge").disabled=false; msg.className="gmsg ok"; msg.textContent="Challenge sent to "+gNick(opp)+"! It starts when they accept.";
  gShowGame(id);
}
function gIndex(eid,id,entry){ return gIdxPath(eid).then(function(p){ return chatPutRetry(p,function(o){ o.games=o.games||{}; o.games[id]=Object.assign(o.games[id]||{},entry); var ks=Object.keys(o.games); if(ks.length>60){ ks.sort(function(a,b){return (o.games[a].ts||0)-(o.games[b].ts||0);}).slice(0,ks.length-60).forEach(function(k){ delete o.games[k]; }); } },"games"); }); }

/* ----- a game ----- */
async function gShowGame(id){
  clearInterval(G.poll); G.view="game"; G.sel=-1; G.promo=null; G.lastV=-1;
  gEl("gamePanel").hidden=false; gEl("gBody").innerHTML='<p style="color:#64748b">Loading game…</p>';
  var g=await chatRawJson("g/"+id+".json"); if(!g&&(await loadChatToken())){ var r=await chatApiGet("g/"+id+".json"); g=r&&r.json; }
  if(!g){ gEl("gBody").innerHTML='<p class="gmsg err">That game couldn\'t be found.</p>'; return; }
  G.open=g; gRenderGame();
  G.poll=setInterval(gPoll, 2500);
}
async function gPoll(){
  if(!G.open||gEl("gamePanel").hidden||G.busy) return;
  var g=await chatRawJson("g/"+G.open.id+".json");
  if(g&&g.id===G.open.id&&((g.v||0)>(G.open.v||0)||g.status!==G.open.status)){ G.open=g; G.sel=-1; gRenderGame(); if(g.status==="done") gSound(); }
}
function gMyIdx(g){ return g.p.map(function(x){return String(x).toLowerCase();}).indexOf(gMeK()); }
function gRenderGame(){
  var g=G.open, E=GAMES_ENGINE[g.kind], mi=gMyIdx(g), turn=E.turn(g.state), mine=(g.status==="active"&&turn===mi&&mi>=0);
  gEl("gTitle").textContent=E.icon+" "+E.name+" · vs "+gNick(g.p[mi===0?1:0],g);
  var status;
  if(g.status==="invited") status=mi===1?"You've been challenged!":"Waiting for "+gNick(g.p[1],g)+" to accept…";
  else if(g.status==="declined") status="Challenge declined.";
  else if(g.status==="done"){ var r=g.result||{}; status=(r.winner==null?"Draw":(r.winner===mi?"🏆 You won!":(mi<0?gNick(g.p[r.winner],g)+" won":"You lost")))+(r.reason?" — "+r.reason:""); }
  else status=mine?"Your turn":(mi<0?"Spectating":"Waiting for "+gNick(g.p[turn],g)+"…");
  if(g.status==="active"&&g.kind==="chess"&&E.inCheck(g.state)) status+=" · Check!";
  if(g.status==="active"&&g.kind==="dama"&&g.state.chain>=0&&mine) status="Keep jumping!";
  var labels=g.kind==="chess"?["White","Black"]:g.kind==="dama"?["Light","Dark"]:["X","O"];
  var side='<div class="gside"><div class="gstatus" id="gStatus">'+esc(status)+'</div>'+
    '<div class="gplayers">'+g.p.map(function(x,i){ return '<div class="'+(i===mi?'me':'')+'">'+(g.status==="active"&&i===turn?"▶ ":"")+labels[i]+': '+esc(gNick(x,g))+(i===mi?" (you)":"")+'</div>'; }).join("")+'</div>'+
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">'+
      (g.status==="invited"&&mi===1?'<button type="button" class="gbtn" id="gAccept">Accept</button><button type="button" class="gbtn sec" id="gDecline">Decline</button>':'')+
      (g.status==="active"&&mi>=0?'<button type="button" class="gbtn red" id="gResign">Resign</button>':'')+
      (g.status==="done"&&mi>=0?'<button type="button" class="gbtn" id="gRematch">Rematch</button>':'')+
      '<button type="button" class="gbtn sec" id="gBack">← Games</button></div>'+
    '<p class="gmsg" id="gGameMsg"></p>'+
    (g.moves&&g.moves.length?'<div class="gmoves">'+g.moves.map(function(m,i){ return (i+1)+". "+esc(m); }).join("<br>")+'</div>':'')+'</div>';
  gEl("gBody").innerHTML='<div class="gplay"><div style="position:relative" id="gBoardWrap">'+gBoardHtml(g,mi,mine)+'</div>'+side+'</div>';
  var mv=gEl("gBody").querySelector(".gmoves"); if(mv) mv.scrollTop=mv.scrollHeight;
  gBind(g,mi,mine);
}
function gBoardHtml(g,mi,mine){
  var E=GAMES_ENGINE[g.kind], st=g.state, legal=mine?E.moves(st):[], last=g.last||{};
  if(g.kind==="ttt"){
    var res=E.result(st), win=(res&&res.line)||[];
    return '<div class="tttb">'+st.b.map(function(v,i){ return '<div class="tttc'+(v==="O"?' o':'')+(win.indexOf(i)>=0?' win':'')+'" data-sq="'+i+'">'+(v||"")+'</div>'; }).join("")+'</div>';
  }
  var flip=(mi===1), targets={}, from={};
  legal.forEach(function(m){ from[m.f]=1; if(m.f===G.sel) targets[m.t]=1; });
  var chk=(g.kind==="chess"&&g.status==="active"&&E.inCheck(st))?st.b.indexOf(st.t==="w"?"K":"k"):-1;
  var h='<div class="gboard">';
  for(var vi=0;vi<64;vi++){
    var i=flip?63-vi:vi, r=i>>3,c=i&7, dark=(r+c)%2===1, p=st.b[i];
    var cls="gsq "+(dark?"d":"l")+(g.kind==="dama"?" dm":"")+(i===G.sel?" sel":"")+((i===last.f||i===last.t)?" last":"")+(i===chk?" chk":"");
    var inner="";
    if(g.kind==="chess"&&p){ var W=p===p.toUpperCase(); inner='<span class="'+(W?'pw':'pb')+'">'+({K:"♚",Q:"♛",R:"♜",B:"♝",N:"♞",P:"♟"})[p.toUpperCase()]+'</span>'; }
    if(g.kind==="dama"&&p){ var w=p.toLowerCase()==="w"; inner='<span class="disc '+(w?'w':'b')+'">'+(p===p.toUpperCase()?'👑':'')+'</span>'; }
    if(targets[i]) inner+=(p?'<span class="ring"></span>':'<span class="dot"></span>');
    if((flip?(vi%8===0):(c===0))&&g.kind==="chess") inner+='<span class="co">'+(8-r)+'</span>';
    h+='<div class="'+cls+'" data-sq="'+i+'">'+inner+'</div>';
  }
  return h+'</div>';
}
function gBind(g,mi,mine){
  var b=gEl("gBack"); if(b) b.onclick=function(){ gShowLobby(); };
  var a=gEl("gAccept"); if(a) a.onclick=function(){ gSetStatus("active"); };
  var d=gEl("gDecline"); if(d) d.onclick=function(){ gSetStatus("declined"); };
  var rs=gEl("gResign"); if(rs) rs.onclick=function(){ if(rs.dataset.sure){ gResign(); } else { rs.dataset.sure="1"; rs.textContent="Tap again to resign"; setTimeout(function(){ if(rs){ rs.textContent="Resign"; delete rs.dataset.sure; } },3000); } };
  var rm=gEl("gRematch"); if(rm) rm.onclick=function(){ G.kind=g.kind; gShowLobby(g.kind); setTimeout(function(){ var o=gEl("gOpp"); if(o){ o.value=g.p[mi===0?1:0]; gChallenge(); } },50); };
  [].forEach.call(gEl("gBody").querySelectorAll("[data-sq]"),function(el){ el.onclick=function(){ if(mine) gClickSq(+el.dataset.sq); }; });
}
function gClickSq(i){
  var g=G.open, E=GAMES_ENGINE[g.kind], legal=E.moves(g.state);
  if(g.kind==="ttt"){ var m=legal.find(function(x){return x.t===i;}); if(m) gMove(m); return; }
  var picks=legal.filter(function(m){ return m.f===G.sel&&m.t===i; });
  if(picks.length){
    if(picks.length>1&&g.kind==="chess"){ return gPromo(picks); }
    return gMove(picks[0]);
  }
  if(legal.some(function(m){ return m.f===i; })){ G.sel=i; gRenderGame(); }
  else if(G.sel>=0){ G.sel=-1; gRenderGame(); }
  else if(g.kind==="dama"&&legal.length&&legal[0].x!=null){ var gm=gEl("gGameMsg"); if(gm){ gm.className="gmsg err"; gm.textContent="A capture is available — you must take it."; } }
}
function gPromo(picks){
  var w=gEl("gBoardWrap"), white=GAMES_ENGINE.chess.turn(G.open.state)===0, sym={Q:"♛",R:"♜",B:"♝",N:"♞"};
  var o=document.createElement("div"); o.className="gpromo";
  o.innerHTML=["Q","R","B","N"].map(function(q){ return '<button type="button" data-q="'+q+'"><span class="'+(white?'pw':'pb')+'">'+sym[q]+'</span></button>'; }).join("");
  w.appendChild(o);
  [].forEach.call(o.querySelectorAll("button"),function(b){ b.onclick=function(){ var m=picks.find(function(x){return x.p===b.dataset.q;}); o.remove(); gMove(m); }; });
}
function gMoveText(g,m){
  var f=function(i){ return "abcdefgh"[i&7]+(8-(i>>3)); };
  if(g.kind==="ttt") return (g.state.t)+" → "+["top-left","top","top-right","left","centre","right","bottom-left","bottom","bottom-right"][m.t];
  return f(m.f)+(m.x!=null&&m.x>=0?"×":"-")+f(m.t)+(m.p?"="+m.p:"");
}
async function gMove(m){
  if(G.busy) return; G.busy=true;
  var g=G.open, id=g.id, E=GAMES_ENGINE[g.kind], mi=gMyIdx(g), msg=gEl("gGameMsg");
  // optimistic local update so the move appears instantly
  var local=JSON.parse(JSON.stringify(g)); local.state=E.apply(g.state,m); local.v=(g.v||0)+1; local.last={f:m.f,t:m.t}; local.moves=(g.moves||[]).concat([gMoveText(g,m)]);
  var res=E.result(local.state); if(res){ local.status="done"; local.result=res; }
  G.open=local; G.sel=-1; gRenderGame();
  var conflict=false;
  var ok=await chatPutRetry("g/"+id+".json",function(o){
    if(!o||o.status!=="active"||(o.v||0)!==(g.v||0)||E.turn(o.state)!==mi||!E.moves(o.state).some(function(x){return GAMES_ENGINE.same(x,m);})){ conflict=true; return false; }
    o.state=local.state; o.v=local.v; o.last=local.last; o.moves=local.moves; o.updated=Date.now();
    if(res){ o.status="done"; o.result=res; }
  },"move");
  G.busy=false;
  if(conflict||!ok){ var fresh=await chatRawJson("g/"+id+".json"); if(fresh) G.open=fresh; gRenderGame(); var gm=gEl("gGameMsg"); if(gm){ gm.className="gmsg err"; gm.textContent=conflict?"The board changed — refreshed.":"Couldn't send your move — tap again."; } return; }
  if(res) gFinish(local);
}
async function gSetStatus(s){
  var g=G.open, mi=gMyIdx(g); if(mi!==1) return;
  await chatPutRetry("g/"+g.id+".json",function(o){ if(o.status==="invited"){ o.status=s; o.updated=Date.now(); } },"game "+s);
  if(s==="declined"){ await Promise.all(g.p.map(function(x,i){ return gIndex(x,g.id,{status:"declined",result:"Declined"}); })); }
  var fresh=await chatRawJson("g/"+g.id+".json"); G.open=fresh||Object.assign(g,{status:s}); if(!fresh) G.open.status=s; gRenderGame();
}
async function gResign(){
  var g=G.open, mi=gMyIdx(g); if(mi<0||g.status!=="active") return;
  var res={winner:mi===0?1:0, reason:"resigned"};
  await chatPutRetry("g/"+g.id+".json",function(o){ if(o.status==="active"){ o.status="done"; o.result=res; o.updated=Date.now(); } },"resign");
  g.status="done"; g.result=res; G.open=g; gRenderGame(); gFinish(g);
}
async function gFinish(g){
  var r=g.result||{};
  await Promise.all(g.p.map(function(x,i){ return gIndex(x,g.id,{status:"done",result:(r.winner==null?"Draw":(r.winner===i?"Won":"Lost"))}); }));
  await chatPutRetry("lb.json",function(o){
    o.players=o.players||{}; o.counted=o.counted||{}; if(o.counted[g.id]) return; o.counted[g.id]=Date.now();
    g.p.forEach(function(x,i){ var k=String(x).toLowerCase(), pl=o.players[k]=o.players[k]||{eid:x,stats:{}};
      pl.nick=(g.nick&&g.nick[k])||pl.nick||""; var s=pl.stats[g.kind]=pl.stats[g.kind]||{w:0,l:0,d:0};
      if(r.winner==null) s.d++; else if(r.winner===i) s.w++; else s.l++; pl.last=Date.now(); });
  },"leaderboard");
  gSound();
}
function gSound(){ try{ beepTwice(); }catch(e){} }

/* ----- leaderboard (search-only) ----- */
async function gShowLeaderboard(kind){
  clearInterval(G.poll); G.open=null; G.view="lb"; gEl("gTitle").textContent="🏆 Games Leaderboard";
  var k=kind&&(kind==="all"||GAMES_ENGINE[kind])?kind:(G.lbKind||"all"); G.lbKind=k;
  gEl("gBody").innerHTML='<div class="gseg" id="gLbKinds">'+[["all","🏅 Overall"],["chess","♞ Chess"],["dama","⛀ Dama"],["ttt","⭕ Tic-tac-toe"]].map(function(x){ return '<button type="button" data-k="'+x[0]+'" class="'+(x[0]===k?'on':'')+'">'+x[1]+'</button>'; }).join("")+'</div><div id="gLbBox"><p style="color:#64748b">Loading…</p></div>'+
    '<p style="font-size:12px;color:#64748b;margin-top:10px">Points: win = 3, draw = 1. Tied players are ordered by wins, then fewer losses.</p>';
  [].forEach.call(gEl("gLbKinds").querySelectorAll("button"),function(b){ b.onclick=function(){ gShowLeaderboard(b.dataset.k); }; });
  var lb=await chatRawJson("lb.json"), players=(lb&&lb.players)||{};
  var rows=Object.keys(players).map(function(key){ var pl=players[key], t={w:0,l:0,d:0};
    (k==="all"?["chess","dama","ttt"]:[k]).forEach(function(x){ var s=(pl.stats||{})[x]; if(s){ t.w+=s.w||0; t.l+=s.l||0; t.d+=s.d||0; } });
    return {k:key,eid:pl.eid||key,nick:pl.nick||nickMap[key]||"",w:t.w,l:t.l,d:t.d,pts:t.w*3+t.d,n:t.w+t.l+t.d}; })
    .filter(function(r){ return r.n>0; })
    .sort(function(a,b){ return b.pts-a.pts||b.w-a.w||a.l-b.l; });
  var box=gEl("gLbBox"); if(!box) return;
  if(!rows.length){ box.innerHTML='<p style="color:#64748b">No finished games yet — be the first on the board!</p>'; return; }
  var medal=["🥇","🥈","🥉"];
  box.innerHTML='<table class="glb"><thead><tr><th>#</th><th>Player</th><th>W</th><th>L</th><th>D</th><th>Pts</th></tr></thead><tbody>'+
    rows.map(function(r,i){ return '<tr class="'+(r.k===gMeK()?'me':'')+'"><td class="rk">'+(medal[i]||(i+1))+'</td><td>'+esc(r.nick||r.eid)+(r.nick?' <span style="color:#94a3b8;font-size:12px">'+esc(r.eid)+'</span>':'')+'</td><td>'+r.w+'</td><td>'+r.l+'</td><td>'+r.d+'</td><td><b>'+r.pts+'</b></td></tr>'; }).join("")+'</tbody></table>';
}
/* ===== GAMES END ===== */
