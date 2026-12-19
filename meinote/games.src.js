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
  /* ----- BOT (minimax + alpha-beta, works for every board game here) ----- */
  var PV={P:100,N:320,B:335,R:500,Q:900,K:0};
  var CENTER=[0,1,2,3,3,2,1,0];
  function evalChess(st,me){        // score from side `me` (0 white / 1 black)
    var sc=0,b=st.b;
    for(var i=0;i<64;i++){ var p=b[i]; if(!p) continue; var u=p.toUpperCase(), w=p===u, r=i>>3,c=i&7, v=PV[u];
      if(u==="N"||u==="B") v+=(CENTER[r]+CENTER[c])*5;
      if(u==="P") v+=(w?6-r:r-1)*6+((c===3||c===4)&&(r===3||r===4)?12:0);
      if(u==="K") v+=(w?(r===7?8:-10):(r===0?8:-10));
      if(u==="Q") v+=(CENTER[r]+CENTER[c]);
      sc+=w?v:-v; }
    return me===0?sc:-sc;
  }
  function evalDama(st,me){
    var sc=0;
    st.b.forEach(function(p,i){ if(!p) return; var w=p.toLowerCase()==="w", king=p===p.toUpperCase(), r=i>>3, c=i&7;
      var v=king?320:100+(w?7-r:r)*6+((c===0||c===7)?4:0); sc+=w?v:-v; });
    return me===0?sc:-sc;
  }
  function evalTtt(){ return 0; }
  var EVAL={chess:evalChess,dama:evalDama,ttt:evalTtt,c4:evalC4,rev:evalRev};
  var DEPTH={ttt:[1,2,9],chess:[1,2,5],dama:[1,3,8],c4:[1,4,10],rev:[1,3,7]};
  function search(kind,st,depth,alpha,beta,me,ply,stop){
    var G=E[kind], res=G.result(st);
    if(res) return res.winner==null?0:(res.winner===me?100000-ply:-100000+ply);
    if(depth<=0||stop.t()) return EVAL[kind](st,me);
    var ms=G.moves(st); if(!ms.length) return EVAL[kind](st,me);
    order(kind,st,ms);
    var maxing=G.turn(st)===me, best=maxing?-Infinity:Infinity;
    for(var i=0;i<ms.length;i++){
      var n=G.apply(st,ms[i]), ext=(kind==="dama"&&G.turn(n)===G.turn(st))?0:1;   // a forced extra jump doesn't use up depth
      var v=search(kind,n,depth-ext,alpha,beta,me,ply+1,stop);
      if(maxing){ if(v>best) best=v; if(v>alpha) alpha=v; } else { if(v<best) best=v; if(v<beta) beta=v; }
      if(beta<=alpha) break;
    }
    return best;
  }
  function order(kind,st,ms){
    if(kind==="chess") ms.sort(function(a,b){ return (st.b[b.t]?PV[st.b[b.t].toUpperCase()]:0)+(b.p?800:0)-((st.b[a.t]?PV[st.b[a.t].toUpperCase()]:0)+(a.p?800:0)); });
  }
  // level: "easy" | "medium" | "hard"
  E.botMove=function(kind,st,level){
    var G=E[kind], ms=G.moves(st); if(!ms.length) return null; if(ms.length===1) return ms[0];
    var me=G.turn(st);
    if(level==="easy"&&Math.random()<0.35) return ms[Math.floor(Math.random()*ms.length)];
    var maxDepth=(DEPTH[kind]||[1,2,4])[level==="easy"?0:level==="medium"?1:2];
    var budget=level==="hard"?1500:600, t0=Date.now(), stop={t:function(){ return Date.now()-t0>budget; }}, never={t:function(){return false;}};
    ms=ms.slice(); for(var q=ms.length-1;q>0;q--){ var j=Math.floor(Math.random()*(q+1)),tmp=ms[q]; ms[q]=ms[j]; ms[j]=tmp; }   // variety between equal moves
    var bestMove=ms[0], d;
    for(d=1; d<=maxDepth; d++){
      var scored=[], alpha=-Infinity, aborted=false;
      for(var i=0;i<ms.length;i++){
        var n=G.apply(st,ms[i]), ext=(kind==="dama"&&G.turn(n)===me)?0:1;
        var v=search(kind,n,d-ext,level==="easy"?-Infinity:alpha,Infinity,me,1,d<=2?never:stop);   // easy: exact scores so noise is fair
        if(d>2&&stop.t()){ aborted=true; break; }
        scored.push([level==="easy"?v+Math.random()*150:v,ms[i]]); if(v>alpha) alpha=v;
      }
      if(aborted) break;
      scored.sort(function(a,b){ return b[0]-a[0]; }); bestMove=scored[0][1];
      ms=scored.map(function(x){ return x[1]; });           // best-first for the next, deeper pass
      if(scored[0][0]>90000) break;                          // found a forced win
    }
    return bestMove;
  };

  /* ----- SUDOKU (puzzle generator with a unique solution) ----- */
  function sdkCan(g,i,v){ var r=(i/9)|0,c=i%9,br=r-r%3,bc=c-c%3;
    for(var k=0;k<9;k++){ if(g[r*9+k]===v||g[k*9+c]===v||g[(br+((k/3)|0))*9+bc+k%3]===v) return false; } return true; }
  function sdkShuffle(a){ for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)),t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function sdkFill(g){ var i=g.indexOf(0); if(i<0) return true;
    var vs=sdkShuffle([1,2,3,4,5,6,7,8,9]); for(var v of vs){ if(sdkCan(g,i,v)){ g[i]=v; if(sdkFill(g)) return true; g[i]=0; } } return false; }
  function sdkCount(g,limit){                  // number of solutions, stopping at `limit`
    var best=-1,bestN=10; for(var i=0;i<81;i++){ if(g[i]) continue; var n=0; for(var v=1;v<=9;v++) if(sdkCan(g,i,v)) n++; if(n<bestN){ bestN=n; best=i; if(n<2) break; } }
    if(best<0) return 1; if(!bestN) return 0;
    var cnt=0; for(var v2=1;v2<=9&&cnt<limit;v2++){ if(sdkCan(g,best,v2)){ g[best]=v2; cnt+=sdkCount(g,limit-cnt); g[best]=0; } } return cnt;
  }
  E.sudoku={
    clues:{easy:40,medium:32,hard:26},
    make:function(level){
      var sol=new Array(81).fill(0); sdkFill(sol);
      var g=sol.slice(), target=E.sudoku.clues[level]||32, filled=81;
      sdkShuffle(Array.from({length:81},function(_,i){return i;})).forEach(function(i){
        if(filled<=target) return; var keep=g[i]; g[i]=0; if(sdkCount(g.slice(),2)!==1) g[i]=keep; else filled--; });
      return {puzzle:g, solution:sol, level:level};
    },
    can:sdkCan, count:sdkCount
  };

  /* ----- WORD TILES (Scrabble-style, 15x15). Board: "A"-"Z" tiles, lowercase = blank tile ----- */
  var TV={A:1,B:3,C:3,D:2,E:1,F:4,G:2,H:4,I:1,J:8,K:5,L:1,M:3,N:1,O:1,P:3,Q:10,R:1,S:1,T:1,U:1,V:4,W:4,X:8,Y:4,Z:10,"?":0};
  var TD="A9B2C2D4E12F2G3H2I9J1K1L4M2N6O8P2Q1R6S4T6U4V2W2X1Y2Z1?2";
  var PREM=(function(){ var m=new Array(225).fill(""), put=function(t,l){ l.forEach(function(rc){ [[rc[0],rc[1]],[rc[1],rc[0]],[14-rc[0],rc[1]],[rc[0],14-rc[1]],[14-rc[0],14-rc[1]],[14-rc[1],rc[0]],[rc[1],14-rc[0]],[14-rc[1],14-rc[0]]].forEach(function(q){ m[q[0]*15+q[1]]=t; }); }); };
    put("DL",[[0,3],[2,6],[3,7],[6,6]]); put("TL",[[1,5],[5,5]]); put("DW",[[1,1],[2,2],[3,3],[4,4],[7,7]]); put("TW",[[0,0],[0,7]]); return m; })();
  function tv(ch){ return ch&&ch===ch.toUpperCase()?TV[ch]:0; }
  function wordAt(b,i,step){ var s=i; while(true){ var p=s-step; if(p<0||(step===1&&((p/15)|0)!==((i/15)|0))||!b[p]) break; s=p; }
    var cells=[],j=s; while(j<225&&b[j]&&(step!==1||((j/15)|0)===((i/15)|0))){ cells.push(j); j+=step; } return cells; }
  // check a placement: {ok,err,score,words:[{w,s}]} ; dict optional {has:fn}
  function scrCheck(st,tiles,dict){
    if(!tiles.length) return {ok:false,err:"Place some tiles first."};
    var b=st.b.slice(), isNew={}, rows={},cols={};
    for(var k=0;k<tiles.length;k++){ var t=tiles[k]; if(b[t.i]) return {ok:false,err:"That square is taken."}; b[t.i]=t.l; isNew[t.i]=1; rows[(t.i/15)|0]=1; cols[t.i%15]=1; }
    var nr=Object.keys(rows).length, nc=Object.keys(cols).length; if(nr>1&&nc>1) return {ok:false,err:"Tiles must be in one row or one column."};
    var first=st.b.every(function(x){ return !x; });
    var step=nr===1&&tiles.length>1?1:(nc===1&&tiles.length>1?15:0);
    if(!step){ var i0=tiles[0].i; step=wordAt(b,i0,1).length>1?1:15; }
    var main=wordAt(b,tiles[0].i,step); if(!tiles.every(function(t){ return main.indexOf(t.i)>=0; })) return {ok:false,err:"Tiles must form one connected word."};
    if(first){ if(!isNew[112]) return {ok:false,err:"The first word must cover the ★ centre square."}; if(main.length<2) return {ok:false,err:"Words need at least 2 letters."}; }
    var words=[main]; tiles.forEach(function(t){ var cw=wordAt(b,t.i,step===1?15:1); if(cw.length>1) words.push(cw); });
    if(!first&&!words.some(function(w){ return w.some(function(i){ return !isNew[i]; }); })) return {ok:false,err:"New words must connect to tiles already on the board."};
    if(main.length<2&&words.length===1) return {ok:false,err:"Words need at least 2 letters."};
    var total=0,out=[];
    for(var w=0;w<words.length;w++){ var cells=words[w]; if(cells.length<2) continue; var sum=0,mul=1,str="";
      cells.forEach(function(i){ var v=tv(b[i]); str+=b[i].toLowerCase(); if(isNew[i]){ var pm=PREM[i]; if(pm==="DL")v*=2; else if(pm==="TL")v*=3; else if(pm==="DW")mul*=2; else if(pm==="TW")mul*=3; } sum+=v; });
      if(dict&&!dict.has(str)) return {ok:false,err:"“"+str.toUpperCase()+"” isn't in the word list.",bad:str};
      out.push({w:str,s:sum*mul}); total+=sum*mul; }
    if(tiles.length===7) total+=50;
    return {ok:true,score:total,words:out,bingo:tiles.length===7};
  }
  function rackVal(r){ var v=0; for(var i=0;i<r.length;i++) v+=TV[r[i]]||0; return v; }
  E.scr={ name:"Word Tiles", icon:"🔤", TV:TV, PREM:PREM, check:scrCheck,
    init:function(){ var bag=[]; TD.replace(/(\D)(\d+)/g,function(_,l,n){ for(var i=0;i<+n;i++) bag.push(l); });
      for(var i=bag.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)),t=bag[i]; bag[i]=bag[j]; bag[j]=t; } bag=bag.join("");
      return {b:new Array(225).fill(""),racks:[bag.slice(0,7),bag.slice(7,14)],bag:bag.slice(14),sc:[0,0],t:0,zero:0,over:null}; },
    turn:function(st){ return st.t; },
    result:function(st){ if(!st.over) return null; var a=st.sc[0],b=st.sc[1]; return {winner:a>b?0:b>a?1:null,reason:a+"–"+b+(st.over==="out"?"":" (no more moves)")}; },
    moves:function(){ return []; },
    shapeOk:function(st,m){ var r=st.racks[st.t];
      if(m.k==="pass") return true;
      if(m.k==="swap"){ if(st.bag.length<7||!m.l||!m.l.length) return false; for(var i=0;i<m.l.length;i++){ var p=r.indexOf(m.l[i]); if(p<0) return false; r=r.slice(0,p)+r.slice(p+1); } return true; }
      if(m.k!=="play") return false; for(var k=0;k<m.tiles.length;k++){ var t=m.tiles[k], need=t.l===t.l.toUpperCase()?t.l:"?", q=r.indexOf(need); if(q<0) return false; r=r.slice(0,q)+r.slice(q+1); }
      return scrCheck(st,m.tiles).ok; },
    apply:function(st,m){ var n=JSON.parse(JSON.stringify(st)), me=st.t, r=n.racks[me];
      if(m.k==="play"){ var chk=scrCheck(st,m.tiles); m.tiles.forEach(function(t){ n.b[t.i]=t.l; var need=t.l===t.l.toUpperCase()?t.l:"?", q=r.indexOf(need); r=r.slice(0,q)+r.slice(q+1); });
        n.sc[me]+=chk.score; var take=Math.min(7-r.length,n.bag.length); r+=n.bag.slice(0,take); n.bag=n.bag.slice(take); n.zero=chk.score?0:n.zero+1; n.racks[me]=r;
        if(!r.length&&!n.bag.length){ var ov=rackVal(n.racks[1-me]); n.sc[me]+=ov; n.sc[1-me]-=ov; n.over="out"; } }
      else if(m.k==="swap"){ for(var i=0;i<m.l.length;i++){ var p=r.indexOf(m.l[i]); r=r.slice(0,p)+r.slice(p+1); } var drawn=n.bag.slice(0,m.l.length); n.bag=n.bag.slice(m.l.length)+m.l; n.racks[me]=r+drawn; n.zero++; }
      else n.zero++;
      if(!n.over&&n.zero>=6){ n.over="stuck"; n.sc[0]-=rackVal(n.racks[0]); n.sc[1]-=rackVal(n.racks[1]); }
      n.t=1-me; return n; },
    // every legal play for the player to move; dict = {has(w), pre(p)}
    gen:function(st,dict){ var b=st.b, rack=st.racks[st.t], first=b.every(function(x){return !x;}), seen={}, out=[];
      [1,15].forEach(function(step){ var cross=step===1?15:1;
        for(var line=0;line<15;line++){
          var cells=[]; for(var k=0;k<15;k++) cells.push(step===1?line*15+k:k*15+line);
          var allow=[],anchor=[];
          cells.forEach(function(ci,k){ if(b[ci]){ allow[k]=null; return; }
            var bef="",aft="",j=ci-cross; while(j>=0&&(cross!==1||((j/15)|0)===((ci/15)|0))&&b[j]){ bef=b[j].toLowerCase()+bef; j-=cross; }
            j=ci+cross; while(j<225&&(cross!==1||((j/15)|0)===((ci/15)|0))&&b[j]){ aft+=b[j].toLowerCase(); j+=cross; }
            if(!bef&&!aft){ allow[k]="*"; } else { var ok=""; for(var c=97;c<123;c++){ var L=String.fromCharCode(c); if(dict.has(bef+L+aft)) ok+=L; } allow[k]=ok; }
            anchor[k]=!!(bef||aft)||(k>0&&b[cells[k-1]])||(k<14&&b[cells[k+1]])||(first&&ci===112); });
          for(var start=0;start<15;start++){ if(start>0&&b[cells[start-1]]) continue;
            (function ext(k,pre,placed,rk,touch){
              if(k<15&&b[cells[k]]){ var np=pre+b[cells[k]].toLowerCase(); if(dict.pre(np)) ext(k+1,np,placed,rk,true); return; }
              if(placed.length&&pre.length>1&&touch&&dict.has(pre)){ var key=placed.map(function(t){return t.i+t.l;}).sort().join(); if(!seen[key]){ seen[key]=1; out.push(placed.slice()); } }
              if(k>=15||!rk.length) return;
              var tried={};
              for(var q=0;q<rk.length;q++){ var ch=rk[q]; if(tried[ch]) continue; tried[ch]=1; var rest=rk.slice(0,q)+rk.slice(q+1);
                var letters=ch==="?"?"abcdefghijklmnopqrstuvwxyz":ch.toLowerCase();
                for(var x=0;x<letters.length;x++){ var L=letters[x]; if(allow[k]!=="*"&&allow[k].indexOf(L)<0) continue; if(!dict.pre(pre+L)) continue;
                  placed.push({i:cells[k],l:ch==="?"?L:L.toUpperCase()}); ext(k+1,pre+L,placed,rest,touch||anchor[k]); placed.pop(); } }
            })(start,"",[],rack,false);
          }
        } });
      return out.map(function(t){ var c=scrCheck(st,t); return c.ok?{k:"play",tiles:t,score:c.score,word:c.words[0].w}:null; }).filter(Boolean);
    },
    bot:function(st,dict,level){
      var all=E.scr.gen(st,dict).sort(function(a,b){ return b.score-a.score; });
      if(!all.length){ var r=st.racks[st.t]; return st.bag.length>=7?{k:"swap",l:r.split("").filter(function(c){ return "QZXJKVW".indexOf(c)>=0||Math.random()<.5; }).join("")||r}:{k:"pass"}; }
      if(level==="hard") return all[0];
      var lo=level==="easy"?Math.floor(all.length*0.45):Math.floor(all.length*0.05), hi=level==="easy"?Math.floor(all.length*0.85):Math.floor(all.length*0.3);
      return all[Math.min(all.length-1,lo+Math.floor(Math.random()*Math.max(1,hi-lo)))];
    },
    rackVal:rackVal
  };

  /* ----- CONNECT FOUR (6 rows x 7 columns, row 0 = top) ----- */
  var C4L=(function(){ var L=[],d=[[0,1],[1,0],[1,1],[1,-1]]; for(var r=0;r<6;r++)for(var c=0;c<7;c++)d.forEach(function(v){ var er=r+v[0]*3,ec=c+v[1]*3; if(er>=0&&er<6&&ec>=0&&ec<7) L.push([0,1,2,3].map(function(k){ return (r+v[0]*k)*7+c+v[1]*k; })); }); return L; })();
  E.c4={ name:"Connect Four", icon:"🔴",
    init:function(){ return {b:new Array(42).fill(""),t:"R"}; },
    turn:function(st){ return st.t==="R"?0:1; },
    result:function(st){ for(var i=0;i<C4L.length;i++){ var l=C4L[i],v=st.b[l[0]]; if(v&&v===st.b[l[1]]&&v===st.b[l[2]]&&v===st.b[l[3]]) return {winner:v==="R"?0:1,reason:"four in a row",line:l}; }
      return st.b.every(function(x){return x;})?{winner:null,reason:"board full"}:null; },
    moves:function(st){ if(E.c4.result(st)) return []; var m=[]; [3,2,4,1,5,0,6].forEach(function(c){ if(!st.b[c]) m.push({f:-1,t:c}); }); return m; },
    apply:function(st,m){ var n={b:st.b.slice(),t:st.t==="R"?"Y":"R"}; for(var r=5;r>=0;r--){ if(!n.b[r*7+m.t]){ n.b[r*7+m.t]=st.t; n.last=r*7+m.t; break; } } return n; }
  };
  function evalC4(st,me){ var mine=me===0?"R":"Y",sc=0;
    C4L.forEach(function(l){ var a=0,o=0; l.forEach(function(i){ var v=st.b[i]; if(v===mine)a++; else if(v)o++; }); if(a&&!o) sc+=a===3?50:a===2?6:1; else if(o&&!a) sc-=o===3?60:o===2?6:1; });
    for(var r=0;r<6;r++){ var v=st.b[r*7+3]; if(v) sc+=v===mine?4:-4; } return sc; }
  /* ----- REVERSI (8x8, black moves first) ----- */
  var RD=[-9,-8,-7,-1,1,7,8,9];
  function revFlips(b,i,me){ if(b[i]) return []; var op=me==="B"?"W":"B",all=[];
    RD.forEach(function(d){ var line=[],j=i; while(true){ var pr=j; j+=d; if(j<0||j>63||Math.abs((j&7)-(pr&7))>1) { line=[]; break; } if(b[j]===op) line.push(j); else { if(b[j]!==me) line=[]; break; } } all=all.concat(line); }); return all; }
  function revMovesFor(b,me){ var m=[]; for(var i=0;i<64;i++) if(!b[i]&&revFlips(b,i,me).length) m.push(i); return m; }
  E.rev={ name:"Reversi", icon:"⚫",
    init:function(){ var b=new Array(64).fill(""); b[27]=b[36]="W"; b[28]=b[35]="B"; return {b:b,t:"B"}; },
    turn:function(st){ return st.t==="B"?0:1; },
    result:function(st){ if(revMovesFor(st.b,"B").length||revMovesFor(st.b,"W").length) return null;
      var nb=0,nw=0; st.b.forEach(function(v){ if(v==="B")nb++; else if(v==="W")nw++; }); return {winner:nb>nw?0:nw>nb?1:null,reason:nb+"–"+nw}; },
    moves:function(st){ if(E.rev.result(st)) return []; var ms=revMovesFor(st.b,st.t).map(function(i){ return {f:-1,t:i}; }); return ms.length?ms:[{f:-1,t:-1}]; },
    apply:function(st,m){ var n={b:st.b.slice(),t:st.t==="B"?"W":"B"}; if(m.t<0) return n; revFlips(st.b,m.t,st.t).concat([m.t]).forEach(function(i){ n.b[i]=st.t; }); return n; },
    count:function(st){ var nb=0,nw=0; st.b.forEach(function(v){ if(v==="B")nb++; else if(v==="W")nw++; }); return [nb,nw]; }
  };
  var RW=[100,-20,10,5,5,10,-20,100,-20,-50,-2,-2,-2,-2,-50,-20,10,-2,1,1,1,1,-2,10,5,-2,1,0,0,1,-2,5,5,-2,1,0,0,1,-2,5,10,-2,1,1,1,1,-2,10,-20,-50,-2,-2,-2,-2,-50,-20,100,-20,10,5,5,10,-20,100];
  function evalRev(st,me){ var mine=me===0?"B":"W",op=me===0?"W":"B",sc=0,n=0;
    st.b.forEach(function(v,i){ if(v){ n++; sc+=(v===mine?1:-1)*RW[i]; } });
    sc+=(revMovesFor(st.b,mine).length-revMovesFor(st.b,op).length)*8;
    if(n>52){ var c=E.rev.count(st); sc+=(me===0?c[0]-c[1]:c[1]-c[0])*10; } return sc; }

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
  ".gboard{display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(8,1fr);width:min(440px,86vw);aspect-ratio:1;border-radius:10px;overflow:hidden;box-shadow:0 10px 30px rgba(15,23,42,.25);user-select:none}"+
  ".gsq{position:relative;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:min(42px,8.4vw);line-height:1}"+
  ".gsq.l{background:#f0d9b5}.gsq.d{background:#b58863}.gsq.dm.l{background:#f3e6c8}.gsq.dm.d{background:#5f8a4a}"+
  ".gsq.sel{box-shadow:inset 0 0 0 4px #4338ca}.gsq.last{box-shadow:inset 0 0 0 999px rgba(250,204,21,.35)}.gsq.chk{box-shadow:inset 0 0 0 999px rgba(239,68,68,.55)}"+
  ".gsq .dot{position:absolute;width:28%;height:28%;border-radius:50%;background:rgba(67,56,202,.55)}.gsq .ring{position:absolute;inset:6%;border-radius:50%;box-shadow:inset 0 0 0 5px rgba(67,56,202,.55)}"+
  ".gsq .co{position:absolute;font:600 9px Inter,sans-serif;opacity:.55;left:3px;bottom:2px}"+
  ".pw{color:#fff;text-shadow:0 0 2px #000,0 0 2px #000,0 1px 3px #000}.pb{color:#111;text-shadow:0 0 1px #fff}"+
  ".disc{width:76%;height:76%;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:min(20px,4vw)}"+
  ".disc.w{background:radial-gradient(circle at 35% 30%,#fff,#e7dcc2);box-shadow:0 3px 0 #b9a77e,0 4px 8px rgba(0,0,0,.35)}"+
  ".disc.b{background:radial-gradient(circle at 35% 30%,#5b4636,#1f1611);box-shadow:0 3px 0 #000,0 4px 8px rgba(0,0,0,.45)}"+
  ".tttb{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:8px;width:min(330px,80vw);aspect-ratio:1}"+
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

function gClose(){ clearInterval(SO.tick); if(G.view==="sudoku"&&SDK.s&&!SDK.s.done){ gSdkCommitTime(); } clearInterval(SDK.tick); gEl("gamePanel").hidden=true; G.open=null; clearInterval(G.poll); G.poll=null; G.view=""; }
async function gEnsure(){
  if(!gMe()){ return "Sign in to MeiNote first."; }
  if(!(await loadChatToken())) return "Games use MeiNote messaging, which isn't set up yet — ask your admin.";
  return "";
}
async function gOpen(view,arg){
  gEl("gamePanel").hidden=false;
  if(view==="sudoku") return gSudoku(arg);
  if(view==="solo"&&SOLO[arg]) return gSolo(arg);
  if(view==="bot"&&arg) return gShowGame(arg);
  var err=await gEnsure(); G.noChat=err;
  if(err&&view!=="lobby"){ return gShowLobby(); }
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
  var botSec=gBotLobbyHtml(), sdkSec=gSoloLobbyHtml()+gSudokuLobbyHtml();
  if(G.noChat){ gEl("gBody").innerHTML=botSec+sdkSec+'<div class="gsec"><h3>Challenge someone</h3><p class="gmsg err">'+esc(G.noChat)+'</p></div>'; gBotLobbyBind(); gSudokuLobbyBind(); gSoloLobbyBind(); return; }
  gEl("gBody").innerHTML=
    '<div class="gsec"><h3>Challenge someone</h3>'+
      '<div class="gseg" id="gKinds">'+GVS.map(function(x){ var e=GAMES_ENGINE[x]; return '<button type="button" data-k="'+x+'" class="'+(x===k?'on':'')+'">'+e.icon+' '+e.name+'</button>'; }).join("")+'</div>'+
      '<div class="grow"><input id="gOpp" list="gPeople" placeholder="Opponent\'s EID or nickname" autocomplete="off"><datalist id="gPeople"></datalist><button type="button" class="gbtn" id="gChallenge">Send challenge</button></div>'+
      '<p class="gmsg" id="gLobbyMsg"></p>'+
      '<p style="margin:4px 0 0;font-size:12px;color:#64748b">They get a chat message with a ▶ Play button. Dama = Filipino checkers: captures are compulsory, keep jumping when you can, and kings fly along the diagonals.</p></div>'+
    '<div class="gsec"><h3>Your games</h3><div class="glist" id="gList"><p style="color:#64748b;font-size:13px">Loading…</p></div></div>'+botSec+sdkSec;
  gBotLobbyBind(); gSudokuLobbyBind(); gSoloLobbyBind();
  [].forEach.call(gEl("gKinds").querySelectorAll("button"),function(b){ b.onclick=function(){ G.kind=b.dataset.k; [].forEach.call(gEl("gKinds").querySelectorAll("button"),function(x){ x.classList.toggle("on",x===b); }); }; });
  gEl("gChallenge").onclick=gChallenge;
  gEl("gOpp").addEventListener("keydown",function(e){ if(e.key==="Enter") gChallenge(); });
  gDirectory().then(function(list){ var dl=gEl("gPeople"); if(!dl) return; dl.innerHTML=list.filter(function(e){ return e!==gMeK(); }).map(function(e){ return '<option value="'+esc(e)+'">'+esc(nickMap[e]||"")+'</option>'; }).join(""); });
  await gRenderList();
  G.poll=setInterval(function(){ if(G.view==="lobby"&&!gEl("gamePanel").hidden) gRenderList(); }, 6000);
}
async function gRenderList(){
  var box=gEl("gList"); if(!box) return;
  var idx=await chatLiveJson(await gIdxPath(gMe())); var games=(idx&&idx.games)||{};
  var ids=Object.keys(games).sort(function(a,b){ return (games[b].ts||0)-(games[a].ts||0); }).slice(0,20);
  if(!ids.length){ box.innerHTML='<p style="color:#64748b;font-size:13px">No games yet. Challenge someone above!</p>'; return; }
  var live=await Promise.all(ids.map(function(id){ return games[id].status==="done"||games[id].status==="declined"?Promise.resolve(null):chatLiveJson("g/"+id+".json"); }));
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
  gEl("gChallenge").disabled=true; msg.textContent="Checking "+opp+"…";
  if(!nickMap[opp.toLowerCase()]){ var acc=null; try{ acc=await cloudAccount(opp); }catch(e){}
    if(!acc){ var al=await loadAccess(); if(!(al&&al.users&&al.users[opp.toLowerCase()])){ msg.className="gmsg err"; msg.textContent="No MeiNote account found for “"+raw+"”. Check the EID (nicknames work once the list loads)."; gEl("gChallenge").disabled=false; return; } }
    else if(acc.eid) opp=acc.eid; }
  msg.textContent="Sending challenge…";
  var kind=G.kind||"chess", id=gRand(), me=gMe(), now=Date.now(), nick={};
  nick[gMeK()]=(curUser&&curUser.nick)||""; nick[opp.toLowerCase()]=nickMap[opp.toLowerCase()]||"";
  var game={id:id,kind:kind,p:[me,opp],nick:nick,state:GAMES_ENGINE[kind].init(),v:0,status:"invited",moves:[],ts:now,updated:now};
  var ok=await chatPutRetry("g/"+id+".json",function(o){ Object.assign(o,game); },"game "+kind);
  if(!ok){ msg.className="gmsg err"; msg.textContent="Couldn't create the game — try again."; gEl("gChallenge").disabled=false; return; }
  await Promise.all([gIndex(me,id,{kind:kind,opp:opp,ts:now,status:"invited"}), gIndex(opp,id,{kind:kind,opp:me,ts:now,status:"invited",by:me,nick:nick[gMeK()]||""})]);
  var text="🎮 I challenged you to "+GAMES_ENGINE[kind].name+"! [[game:"+id+"]]";
  try{ await chatWrite(opp,{id:"m"+now+Math.random().toString(36).slice(2,6),from:me,to:opp,text:text,ts:now}); }catch(e){}
  gEl("gChallenge").disabled=false; msg.className="gmsg ok"; msg.textContent="Challenge sent to "+gNick(opp)+"! It starts when they accept.";
  gShowGame(id);
}
function gIndex(eid,id,entry){ return gIdxPath(eid).then(function(p){ return chatPutRetry(p,function(o){ o.games=o.games||{}; o.games[id]=Object.assign(o.games[id]||{},entry); var ks=Object.keys(o.games); if(ks.length>60){ ks.sort(function(a,b){return (o.games[a].ts||0)-(o.games[b].ts||0);}).slice(0,ks.length-60).forEach(function(k){ delete o.games[k]; }); } },"games"); }); }

/* ----- a game ----- */
async function gShowGame(id){
  clearInterval(G.poll); G.view="game"; G.sel=-1; G.promo=null; G.lastV=-1;
  gEl("gamePanel").hidden=false;
  if(String(id).indexOf("bot-")===0){ var bg=gBots()[id]; if(!bg){ return gShowLobby(); } G.open=bg; gRenderGame(); gBotMaybe(); return; }
  gEl("gBody").innerHTML='<p style="color:#64748b">Loading game…</p>';
  var g=await chatLiveJson("g/"+id+".json"); if(!g&&(await loadChatToken())){ var r=await chatApiGet("g/"+id+".json"); g=r&&r.json; }
  if(!g){ gEl("gBody").innerHTML='<p class="gmsg err">That game couldn\'t be found.</p>'; return; }
  G.open=g; gRenderGame();
  G.poll=setInterval(gPoll, 2500);
}
async function gPoll(){
  if(!G.open||G.open.bot||gEl("gamePanel").hidden||G.busy) return;
  var g=await chatLiveJson("g/"+G.open.id+".json");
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
  else status=mine?"Your turn":(mi<0?"Spectating":(g.bot?"🤖 MeiBot is thinking…":"Waiting for "+gNick(g.p[turn],g)+"…"));
  if(g.status==="active"&&g.kind==="chess"&&E.inCheck(g.state)) status+=" · Check!";
  if(g.status==="active"&&g.kind==="dama"&&g.state.chain>=0&&mine) status="Keep jumping!";
  var labels=g.kind==="chess"?["White","Black"]:g.kind==="dama"?["Light","Dark"]:g.kind==="c4"?["🔴 Red","🟡 Yellow"]:g.kind==="rev"?["⚫ Black","⚪ White"]:g.kind==="scr"?["Player 1","Player 2"]:["X","O"];
  if(g.kind==="rev"){ var rc=E.count(g.state); labels=["⚫ Black ("+rc[0]+")","⚪ White ("+rc[1]+")"]; if(mine&&E.moves(g.state)[0].t<0) status="No moves — you must pass."; }
  if(g.kind==="scr"&&g.status==="active") status+=" · Bag: "+g.state.bag.length;
  var side='<div class="gside"><div class="gstatus" id="gStatus">'+esc(status)+'</div>'+
    '<div class="gplayers">'+g.p.map(function(x,i){ return '<div class="'+(i===mi?'me':'')+'">'+(g.status==="active"&&i===turn?"▶ ":"")+labels[i]+': '+esc(gNick(x,g))+(i===mi?" (you)":"")+(g.kind==="scr"?' · <b>'+g.state.sc[i]+' pts</b>':'')+'</div>'; }).join("")+'</div>'+
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">'+
      (g.status==="invited"&&mi===1?'<button type="button" class="gbtn" id="gAccept">Accept</button><button type="button" class="gbtn sec" id="gDecline">Decline</button>':'')+
      (g.status==="active"&&mi>=0?'<button type="button" class="gbtn red" id="gResign">Resign</button>':'')+
      (g.status==="done"&&mi>=0?'<button type="button" class="gbtn" id="gRematch">Rematch</button>':'')+
      '<button type="button" class="gbtn sec" id="gBack">← Games</button></div>'+
    '<p class="gmsg" id="gGameMsg"></p>'+
    (g.moves&&g.moves.length?'<div class="gmoves">'+g.moves.map(function(m,i){ return (i+1)+". "+esc(m); }).join("<br>")+'</div>':'')+'</div>';
  if(g.kind==="scr"){ var sv=g.id+":"+(g.v||0); if(G.scrV!==sv){ G.scrV=sv; G.scr={placed:[],sel:-1,swap:false,sw:{}}; } }
  gEl("gBody").innerHTML='<div class="gplay"><div style="position:relative" id="gBoardWrap">'+gBoardHtml(g,mi,mine)+'</div>'+side+'</div>';
  var mv=gEl("gBody").querySelector(".gmoves"); if(mv) mv.scrollTop=mv.scrollHeight;
  gBind(g,mi,mine);
}
function gBoardHtml(g,mi,mine){
  var E=GAMES_ENGINE[g.kind], st=g.state, legal=mine?E.moves(st):[], last=g.last||{};
  if(g.kind==="c4") return gC4Html(g,st,mine);
  if(g.kind==="rev") return gRevHtml(g,st,legal);
  if(g.kind==="scr") return gScrHtml(g,mi,mine);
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
  var rm=gEl("gRematch"); if(rm&&g.bot) rm.onclick=function(){ gBotStart(g.kind,g.bot.level,mi===0?"second":"first"); };
  if(rm&&!g.bot) rm.onclick=function(){ G.kind=g.kind; gShowLobby(g.kind); setTimeout(function(){ var o=gEl("gOpp"); if(o){ o.value=g.p[mi===0?1:0]; gChallenge(); } },50); };
  [].forEach.call(gEl("gBody").querySelectorAll("[data-sq]"),function(el){ el.onclick=function(){ if(mine) gClickSq(+el.dataset.sq); }; });
  var ps=gEl("gRevPass"); if(ps) ps.onclick=function(){ gMove({f:-1,t:-1}); };
  if(g.kind==="scr") gScrBind(g,mi,mine);
}
function gClickSq(i){
  var g=G.open, E=GAMES_ENGINE[g.kind], legal=E.moves(g.state);
  if(g.kind==="ttt"||g.kind==="rev"){ var m=legal.find(function(x){return x.t===i;}); if(m) gMove(m); return; }
  if(g.kind==="c4"){ var mc=legal.find(function(x){return x.t===i%7;}); if(mc) gMove(mc); return; }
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
  if(g.kind==="c4") return (g.state.t==="R"?"🔴":"🟡")+" column "+(m.t+1);
  if(g.kind==="rev") return (g.state.t==="B"?"⚫ ":"⚪ ")+(m.t<0?"pass":f(m.t));
  if(g.kind==="scr"){ var who=gNick(g.p[g.state.t],g); if(m.k==="pass") return who+" passed"; if(m.k==="swap") return who+" swapped "+m.l.length+" tile"+(m.l.length>1?"s":"");
    var c=GAMES_ENGINE.scr.check(g.state,m.tiles); return who+": "+(c.ok?c.words.map(function(w){ return w.w.toUpperCase(); }).join(", ")+" +"+c.score+(c.bingo?" 🎉 BINGO":""):"?"); }
  if(g.kind==="ttt") return (g.state.t)+" → "+["top-left","top","top-right","left","centre","right","bottom-left","bottom","bottom-right"][m.t];
  return f(m.f)+(m.x!=null&&m.x>=0?"×":"-")+f(m.t)+(m.p?"="+m.p:"");
}
async function gMove(m){
  if(G.open&&G.open.bot) return gBotPlay(m);
  if(G.busy) return; G.busy=true;
  var g=G.open, id=g.id, E=GAMES_ENGINE[g.kind], mi=gMyIdx(g), msg=gEl("gGameMsg");
  // optimistic local update so the move appears instantly
  var local=JSON.parse(JSON.stringify(g)); local.state=E.apply(g.state,m); local.v=(g.v||0)+1; local.last=g.kind==="scr"?{tiles:(m.tiles||[]).map(function(t){return t.i;})}:{f:m.f,t:m.t}; local.moves=(g.moves||[]).concat([gMoveText(g,m)]);
  var res=E.result(local.state); if(res){ local.status="done"; local.result=res; }
  G.open=local; G.sel=-1; gRenderGame();
  var conflict=false;
  var ok=await chatPutRetry("g/"+id+".json",function(o){
    if(!o||o.status!=="active"||(o.v||0)!==(g.v||0)||E.turn(o.state)!==mi||!(g.kind==="scr"?E.shapeOk(o.state,m):E.moves(o.state).some(function(x){return GAMES_ENGINE.same(x,m);}))){ conflict=true; return false; }
    o.state=local.state; o.v=local.v; o.last=local.last; o.moves=local.moves; o.updated=Date.now();
    if(res){ o.status="done"; o.result=res; }
    local=o;
  },"move");
  if(ok&&!conflict) chatLiveSet("g/"+id+".json",local);
  G.busy=false;
  if(conflict||!ok){ var fresh=await chatLiveJson("g/"+id+".json"); if(fresh) G.open=fresh; gRenderGame(); var gm=gEl("gGameMsg"); if(gm){ gm.className="gmsg err"; gm.textContent=conflict?"The board changed — refreshed.":"Couldn't send your move — tap again."; } return; }
  if(res) gFinish(local);
  else { var nxt=g.p[E.turn(local.state)], t=Date.now();                       // tell the other player it's their move
    if(String(nxt).toLowerCase()!==gMeK()){ gIndex(nxt,id,{status:"active",turn:String(nxt).toLowerCase(),tts:t,ev:"move",nick:(curUser&&curUser.nick)||""}); gIndex(gMe(),id,{status:"active",turn:"",tts:t}); } }
}
async function gSetStatus(s){
  var g=G.open, mi=gMyIdx(g); if(mi!==1||G.busy) return;
  G.busy=true; var msg=gEl("gGameMsg"), btns=gEl("gBody").querySelectorAll("#gAccept,#gDecline");
  [].forEach.call(btns,function(b){ b.disabled=true; }); if(msg){ msg.className="gmsg"; msg.textContent=s==="active"?"Starting the game…":"Declining…"; }
  var saved=null, already=null;
  var ok=await chatPutRetry("g/"+g.id+".json",function(o){ if(!o||!o.id){ return false; } if(o.status!=="invited"){ already=o; return false; } o.status=s; o.updated=Date.now(); saved=o; },"game "+s);
  G.busy=false;
  if(!ok&&!already){ [].forEach.call(btns,function(b){ b.disabled=false; }); if(msg){ msg.className="gmsg err"; msg.textContent="Couldn't reach the server — tap again."; } return; }
  if(already){ G.open=already; gRenderGame(); return; }
  chatLiveSet("g/"+g.id+".json",saved); G.open=saved; gRenderGame();
  if(s==="declined"){ await Promise.all(g.p.map(function(x,i){ return gIndex(x,g.id,{status:"declined",result:"Declined"}); })); }
  if(s==="active"){ var t=Date.now(); gIndex(g.p[1],g.id,{status:"active",turn:"",tts:t}); gIndex(g.p[0],g.id,{status:"active",turn:String(g.p[0]).toLowerCase(),tts:t,ev:"accepted",nick:(curUser&&curUser.nick)||""}); }
}
async function gResign(){
  var g=G.open, mi=gMyIdx(g); if(mi<0||g.status!=="active") return;
  if(g.bot){ g.status="done"; g.result={winner:mi===0?1:0,reason:"resigned"}; gBotSave(g); gRenderGame(); return; }
  var res={winner:mi===0?1:0, reason:"resigned"};
  await chatPutRetry("g/"+g.id+".json",function(o){ if(o.status==="active"){ o.status="done"; o.result=res; o.updated=Date.now(); } },"resign");
  g.status="done"; g.result=res; G.open=g; gRenderGame(); gFinish(g);
}
async function gFinish(g){
  var r=g.result||{};
  await Promise.all(g.p.map(function(x,i){ return gIndex(x,g.id,{status:"done",turn:"",tts:Date.now(),ev:(String(x).toLowerCase()===gMeK()?"":"over"),result:(r.winner==null?"Draw":(r.winner===i?"Won":"Lost")),nick:(curUser&&curUser.nick)||""}); }));
  await chatPutRetry("lb.json",function(o){
    o.players=o.players||{}; o.counted=o.counted||{}; if(o.counted[g.id]) return; o.counted[g.id]=Date.now();
    g.p.forEach(function(x,i){ var k=String(x).toLowerCase(), pl=o.players[k]=o.players[k]||{eid:x,stats:{}};
      pl.nick=(g.nick&&g.nick[k])||pl.nick||""; var s=pl.stats[g.kind]=pl.stats[g.kind]||{w:0,l:0,d:0};
      if(r.winner==null) s.d++; else if(r.winner===i) s.w++; else s.l++; pl.last=Date.now(); });
  },"leaderboard");
  gSound();
}
function gSound(){ try{ beepTwice(); }catch(e){} }

/* ----- game notifications (works even if the challenge arrived while you were offline) ----- */
function gNotified(){ try{ return JSON.parse(localStorage.getItem("meinote.games.notified")||"{}"); }catch(e){ return {}; } }
function gSetNotified(o){ try{ localStorage.setItem("meinote.games.notified",JSON.stringify(o)); }catch(e){} }
function gToast(title,text,id,sticky){
  var t=document.createElement("div"); t.className="toast"; t.style.borderLeftColor="#4338ca"; t.style.cursor="pointer";
  var b=document.createElement("b"); b.textContent=title; b.style.color="#4338ca"; t.appendChild(b);
  t.appendChild(document.createTextNode(text));
  var go=document.createElement("button"); go.type="button"; go.className="gjoin"; go.style.marginTop="8px"; go.style.display="block"; go.textContent="▶ Play";
  t.appendChild(go);
  var x=document.createElement("button"); x.type="button"; x.textContent="×"; x.title="Dismiss";
  x.style.cssText="position:absolute;top:6px;right:8px;border:0;background:none;font-size:20px;line-height:1;cursor:pointer;color:#64748b";
  x.onclick=function(ev){ ev.stopPropagation(); t.remove(); }; t.appendChild(x);
  t.onclick=function(){ t.remove(); gOpen("game",id); };
  var host=document.getElementById("toasts")||document.body; host.appendChild(t);
  if(!sticky) setTimeout(function(){ if(t.parentNode) t.remove(); }, 45000);     // challenges stay until answered or dismissed
}
var gWatching=false;
async function gWatch(){
  if(gWatching||!gMe()||!CFG.chatRaw) return; gWatching=true;
  try{
    var idx=await chatLiveJson(await gIdxPath(gMe())), games=(idx&&idx.games)||{}, seen=gNotified(), me=gMeK(), now=Date.now(), changed=false, fresh=[];
    Object.keys(games).forEach(function(id){
      var m=games[id], ts=Math.max(m.ts||0,m.tts||0), name=GAMES_ENGINE[m.kind]?GAMES_ENGINE[m.kind].name:"a game", who=m.nick||gNick(m.opp);
      if(now-ts>86400000||(seen[id]||0)>=ts) return;                                     // old, or already told
      if(G.open&&G.open.id===id&&!gEl("gamePanel").hidden){ seen[id]=ts; changed=true; return; }   // they're looking at it
      var msg=null;
      if(m.status==="invited"&&m.by&&String(m.by).toLowerCase()!==me) msg=["🎮 Game challenge", who+" challenged you to "+name+"!"];
      else if(m.status==="active"&&m.turn===me) msg=[m.ev==="accepted"?"🎮 Challenge accepted":"🎮 Your move", m.ev==="accepted"?(who+" accepted — you move first in "+name+"."):("It's your turn in "+name+" vs "+who+".")];
      else if(m.status==="done"&&m.ev==="over") msg=["🏁 Game over", name+" vs "+who+": you "+String(m.result||"").toLowerCase()+"."];
      if(msg){ fresh.push([msg,id]); }
      seen[id]=ts; changed=true;
    });
    if(changed) gSetNotified(seen);
    fresh.slice(0,3).forEach(function(f){ gToast(f[0][0]," "+f[0][1],f[1],f[0][0].indexOf("challenge")>=0); });
    if(fresh.length){ try{ beepTwice(); }catch(e){} }
  }catch(e){}finally{ gWatching=false; }
}
setInterval(gWatch, 15000); setTimeout(gWatch, 4000);


var GVS=["chess","dama","ttt","c4","rev","scr"];
/* ----- vs MeiBot (local only, never touches the leaderboard) ----- */
var BOTLV={easy:"Easy",medium:"Medium",hard:"Hard"};
function gBots(){ try{ return JSON.parse(localStorage.getItem("meinote.games.bots")||"{}"); }catch(e){ return {}; } }
function gBotSave(g){ var all=gBots(); all[g.id]=g; var ks=Object.keys(all).sort(function(a,b){ return (all[b].updated||0)-(all[a].updated||0); }); ks.slice(12).forEach(function(k){ delete all[k]; }); try{ localStorage.setItem("meinote.games.bots",JSON.stringify(all)); }catch(e){} }
function gBotLobbyHtml(){
  var k=G.botKind||"chess", lv=G.botLv||"medium", sd=G.botSide||"first";
  var mine=gBots(), live=Object.keys(mine).map(function(id){ return mine[id]; }).filter(function(g){ return g.status==="active"; }).sort(function(a,b){ return (b.updated||0)-(a.updated||0); }).slice(0,5);
  return '<div class="gsec"><h3>🤖 Play MeiBot</h3>'+
    '<div class="gseg" id="gBotKinds">'+GVS.map(function(x){ var e=GAMES_ENGINE[x]; return '<button type="button" data-k="'+x+'" class="'+(x===k?'on':'')+'">'+e.icon+' '+e.name+'</button>'; }).join("")+'</div>'+
    '<div class="gseg" id="gBotLv">'+Object.keys(BOTLV).map(function(x){ return '<button type="button" data-k="'+x+'" class="'+(x===lv?'on':'')+'">'+({easy:"🙂",medium:"😐",hard:"😈"})[x]+' '+BOTLV[x]+'</button>'; }).join("")+'</div>'+
    '<div class="gseg" id="gBotSide">'+[["first","I move first"],["second","Bot moves first"],["random","Random"]].map(function(x){ return '<button type="button" data-k="'+x[0]+'" class="'+(x[0]===sd?'on':'')+'">'+x[1]+'</button>'; }).join("")+'</div>'+
    '<button type="button" class="gbtn" id="gBotGo">Start game</button>'+
    (live.length?'<div class="glist" style="margin-top:10px">'+live.map(function(g){ var e=GAMES_ENGINE[g.kind]; return '<div class="gitem" data-bot="'+esc(g.id)+'"><span class="gi">'+e.icon+'</span><span class="gt"><b>'+esc(e.name)+'</b> vs MeiBot ('+BOTLV[g.bot.level]+')<br><span style="font-size:12px;color:#64748b">'+new Date(g.updated||0).toLocaleString()+'</span></span><span class="gs turn">Continue</span></div>'; }).join("")+'</div>':'')+
    '<p style="margin:8px 0 0;font-size:12px;color:#64748b">Practice games stay on this PC and don\'t count on the leaderboard.</p></div>';
}
function gSeg(id,key){ var box=gEl(id); if(!box) return; [].forEach.call(box.querySelectorAll("button"),function(b){ b.onclick=function(){ G[key]=b.dataset.k; [].forEach.call(box.querySelectorAll("button"),function(x){ x.classList.toggle("on",x===b); }); }; }); }
function gBotLobbyBind(){
  gSeg("gBotKinds","botKind"); gSeg("gBotLv","botLv"); gSeg("gBotSide","botSide");
  var go=gEl("gBotGo"); if(go) go.onclick=function(){ gBotStart(G.botKind||"chess",G.botLv||"medium",G.botSide||"first"); };
  [].forEach.call(document.querySelectorAll("#gBody [data-bot]"),function(el){ el.onclick=function(){ gShowGame(el.dataset.bot); }; });
}
function gBotStart(kind,level,side){
  if(side==="random") side=Math.random()<0.5?"first":"second";
  var me=gMe()||"you", now=Date.now(), nick={}; nick[me.toLowerCase()]=(curUser&&curUser.nick)||"You"; nick.meibot="MeiBot ("+BOTLV[level]+")";
  var g={id:"bot-"+now.toString(36)+gRand().slice(0,4),kind:kind,p:side==="first"?[me,"meibot"]:["meibot",me],nick:nick,state:GAMES_ENGINE[kind].init(),v:0,status:"active",moves:[],ts:now,updated:now,bot:{level:level}};
  gBotSave(g); gShowGame(g.id);
}
function gBotApply(g,m){
  var E=GAMES_ENGINE[g.kind]; g.moves=(g.moves||[]).concat([gMoveText(g,m)]); g.state=E.apply(g.state,m); g.v=(g.v||0)+1; g.last=g.kind==="scr"?{tiles:(m.tiles||[]).map(function(t){return t.i;})}:{f:m.f,t:m.t}; g.updated=Date.now();
  var res=E.result(g.state); if(res){ g.status="done"; g.result=res; }
}
function gBotPlay(m){
  var g=G.open; if(!g||g.status!=="active") return;
  gBotApply(g,m); G.sel=-1; gBotSave(g); gRenderGame();
  if(g.status==="done") return gSound();
  gBotMaybe();
}
function gBotMaybe(){
  var g=G.open; if(!g||!g.bot||g.status!=="active") return;
  var E=GAMES_ENGINE[g.kind], botIdx=g.p.indexOf("meibot"); if(E.turn(g.state)!==botIdx) return;
  var id=g.id, v=g.v;
  setTimeout(function(){
    if(!G.open||G.open.id!==id||G.open.v!==v||G.open.status!=="active") return;
    var go=function(m){ if(!m||!G.open||G.open.id!==id||G.open.v!==v) return;
    gBotApply(g,m); gBotSave(g);
    if(G.open&&G.open.id===id){ gRenderGame(); if(g.status==="done") gSound(); else gBotMaybe(); } };   // dama: keep jumping
    if(g.kind==="scr") gDict().then(function(d){ go(GAMES_ENGINE.scr.bot(g.state,d,g.bot.level)); }).catch(function(){ go({k:"pass"}); });
    else go(GAMES_ENGINE.botMove(g.kind,g.state,g.bot.level));
  }, g.kind==="ttt"?450:350);
}

/* ----- Sudoku ----- */
function gSdkLoad(){ try{ return JSON.parse(localStorage.getItem("meinote.games.sudoku")||"null"); }catch(e){ return null; } }
function gSdkSave(s){ try{ localStorage.setItem("meinote.games.sudoku",JSON.stringify(s)); }catch(e){} }
function gSudokuLobbyHtml(){
  var s=gSdkLoad(), cont=s&&!s.done;
  return '<div class="gsec"><h3>🔢 Sudoku</h3><div class="gseg" id="gSdkLv">'+
    [["easy","🙂 Easy"],["medium","😐 Medium"],["hard","😈 Hard"]].map(function(x){ return '<button type="button" data-lv="'+x[0]+'">'+x[1]+'</button>'; }).join("")+
    (cont?'<button type="button" data-lv="continue" class="on">▶ Continue ('+esc(s.level)+', '+gSdkClock(s.ms||0)+')</button>':'')+
    '</div><p style="margin:0;font-size:12px;color:#64748b">Fill every row, column and 3×3 box with 1–9. Your best times go on the Sudoku leaderboard.</p></div>';
}
function gSudokuLobbyBind(){ [].forEach.call(document.querySelectorAll("#gSdkLv button"),function(b){ b.onclick=function(){ gSudoku(b.dataset.lv); }; }); }
function gSdkClock(ms){ var s=Math.floor(ms/1000); return Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); }
var SDK={s:null,sel:-1,notes:false,tick:null,started:0};
function gSudoku(level){
  clearInterval(G.poll); clearInterval(SDK.tick); G.open=null; G.view="sudoku";
  var s=gSdkLoad();
  if(level&&level!=="continue"&&BOTLV[level]){ var p=GAMES_ENGINE.sudoku.make(level); s={level:level,puzzle:p.puzzle,solution:p.solution,cells:p.puzzle.slice(),notes:{},mistakes:0,hints:0,ms:0,done:false,id:Date.now().toString(36)}; gSdkSave(s); }
  if(!s){ return gShowLobby(); }
  SDK.s=s; SDK.sel=-1; SDK.started=Date.now();
  gEl("gTitle").textContent="🔢 Sudoku · "+BOTLV[s.level];
  gSdkRender();
  SDK.tick=setInterval(function(){ if(G.view!=="sudoku"||gEl("gamePanel").hidden||SDK.s.done){ return; } var t=gEl("sdkTime"); if(t) t.textContent=gSdkClock(gSdkMs()); }, 1000);
}
function gSdkMs(){ return (SDK.s.ms||0)+(SDK.s.done?0:Date.now()-SDK.started); }
function gSdkCommitTime(){ SDK.s.ms=gSdkMs(); SDK.started=Date.now(); gSdkSave(SDK.s); }
(function(){ var st=document.createElement("style"); st.textContent=
  ".sdk{display:grid;grid-template-columns:repeat(9,1fr);grid-template-rows:repeat(9,1fr);width:min(432px,88vw);aspect-ratio:1;border:3px solid #1e1b4b;border-radius:10px;overflow:hidden;background:#fff;user-select:none}"+
  ".sdkc{display:flex;align-items:center;justify-content:center;border-right:1px solid #cbd5e1;border-bottom:1px solid #cbd5e1;font:700 min(24px,5vw) Inter,sans-serif;color:#4338ca;cursor:pointer;position:relative}"+
  ".sdkc.g{color:#0f172a}.sdkc.c3{border-right:2px solid #1e1b4b}.sdkc.r3{border-bottom:2px solid #1e1b4b}"+
  ".sdkc.peer{background:#eef2ff}.sdkc.same{background:#c7d2fe}.sdkc.sel{background:#a5b4fc}.sdkc.bad{color:#dc2626;background:#fee2e2}"+
  ".sdkc .nt{position:absolute;inset:2px;display:grid;grid-template-columns:repeat(3,1fr);font:600 min(9px,2vw) Inter,sans-serif;color:#64748b}.sdkc .nt span{display:flex;align-items:center;justify-content:center}"+
  ".sdkpad{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:10px}.sdkpad button{border:0;background:#eef2ff;color:#3730a3;border-radius:10px;padding:10px 0;font:800 18px Inter,sans-serif;cursor:pointer}"+
  ".sdkpad button.on{background:#4338ca;color:#fff}.sdkpad button.dim{opacity:.35}.sdkpad .w{font-size:12px}";
  document.head.appendChild(st); })();
function gSdkRender(){
  var s=SDK.s, sel=SDK.sel, selV=sel>=0?s.cells[sel]:0, counts={};
  s.cells.forEach(function(v){ if(v) counts[v]=(counts[v]||0)+1; });
  var h='<div class="sdk" id="sdkGrid">';
  for(var i=0;i<81;i++){
    var r=(i/9)|0,c=i%9,v=s.cells[i],giv=!!s.puzzle[i], cls="sdkc"+(giv?" g":"")+(c%3===2&&c<8?" c3":"")+(r%3===2&&r<8?" r3":"");
    if(sel>=0){ var sr=(sel/9)|0,sc=sel%9; if(i===sel) cls+=" sel"; else if(selV&&v===selV) cls+=" same"; else if(r===sr||c===sc||(((r/3)|0)===((sr/3)|0)&&((c/3)|0)===((sc/3)|0))) cls+=" peer"; }
    if(v&&!giv&&v!==s.solution[i]) cls+=" bad";
    var inner=v?String(v):"";
    if(!v&&s.notes[i]&&s.notes[i].length){ inner='<span class="nt">'+[1,2,3,4,5,6,7,8,9].map(function(n){ return '<span>'+(s.notes[i].indexOf(n)>=0?n:"")+'</span>'; }).join("")+'</span>'; }
    h+='<div class="'+cls+'" data-c="'+i+'">'+inner+'</div>';
  }
  h+='</div><div class="sdkpad">'+[1,2,3,4,5,6,7,8,9].map(function(n){ return '<button type="button" data-n="'+n+'" class="'+((counts[n]||0)>=9?'dim':'')+'">'+n+'</button>'; }).join("")+
    '<button type="button" data-n="0" class="w">⌫ Erase</button></div>'+
    '<div class="sdkpad" style="grid-template-columns:repeat(2,1fr)"><button type="button" id="sdkNotes" class="w'+(SDK.notes?' on':'')+'">✏️ Notes '+(SDK.notes?'ON':'OFF')+'</button><button type="button" id="sdkHint" class="w">💡 Hint</button></div>';
  var status=s.done?"🎉 Solved in "+gSdkClock(s.ms)+"!":"⏱ <span id=\"sdkTime\">"+gSdkClock(gSdkMs())+"</span>";
  var side='<div class="gside"><div class="gstatus" id="gStatus">'+status+'</div><div class="gplayers">Level: <b>'+BOTLV[s.level]+'</b><br>Mistakes: <b>'+s.mistakes+'</b> · Hints: <b>'+s.hints+'</b></div>'+
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button type="button" class="gbtn" id="sdkNew">New puzzle</button><button type="button" class="gbtn sec" id="gBack">← Games</button></div>'+
    '<p class="gmsg" id="gGameMsg">'+(s.done?(s.hints?"Hints were used, so this time isn't ranked.":"Your time was sent to the Sudoku leaderboard."):"Tip: type numbers on your keyboard, use arrow keys to move.")+'</p></div>';
  gEl("gBody").innerHTML='<div class="gplay"><div>'+h+'</div>'+side+'</div>';
  [].forEach.call(gEl("gBody").querySelectorAll("[data-c]"),function(el){ el.onclick=function(){ SDK.sel=+el.dataset.c; gSdkRender(); }; });
  [].forEach.call(gEl("gBody").querySelectorAll("[data-n]"),function(el){ el.onclick=function(){ gSdkInput(+el.dataset.n); }; });
  gEl("sdkNotes").onclick=function(){ SDK.notes=!SDK.notes; gSdkRender(); };
  gEl("sdkHint").onclick=gSdkHint;
  gEl("sdkNew").onclick=function(){ gSudoku(s.level); };
  gEl("gBack").onclick=function(){ gSdkCommitTime(); clearInterval(SDK.tick); gShowLobby(); };
}
function gSdkInput(n){
  var s=SDK.s, i=SDK.sel; if(s.done||i<0||s.puzzle[i]) return;
  if(SDK.notes&&n){ var a=s.notes[i]||[]; var k=a.indexOf(n); if(k>=0) a.splice(k,1); else a.push(n); s.notes[i]=a; gSdkSave(s); return gSdkRender(); }
  if(n&&s.cells[i]!==n&&n!==s.solution[i]) s.mistakes++;
  s.cells[i]=n; delete s.notes[i];
  if(n&&n===s.solution[i]){ var r=(i/9)|0,c=i%9; Object.keys(s.notes).forEach(function(j){ j=+j; var jr=(j/9)|0,jc=j%9; if(jr===r||jc===c||(((jr/3)|0)===((r/3)|0)&&((jc/3)|0)===((c/3)|0))){ s.notes[j]=(s.notes[j]||[]).filter(function(x){ return x!==n; }); } }); }
  gSdkCheckDone(); gSdkSave(s); gSdkRender();
}
function gSdkHint(){
  var s=SDK.s; if(s.done) return;
  var i=SDK.sel; if(i<0||s.puzzle[i]||s.cells[i]===s.solution[i]){ i=-1; for(var k=0;k<81;k++){ if(s.cells[k]!==s.solution[k]){ i=k; break; } } }
  if(i<0) return; s.cells[i]=s.solution[i]; delete s.notes[i]; s.hints++; SDK.sel=i; gSdkCheckDone(); gSdkSave(s); gSdkRender();
}
function gSdkCheckDone(){
  var s=SDK.s; if(s.done) return;
  for(var i=0;i<81;i++) if(s.cells[i]!==s.solution[i]) return;
  s.ms=gSdkMs(); s.done=true; gSdkSave(s); gSound();
  try{ if(typeof meiCelebrate==="function") meiCelebrate(); }catch(e){}
  if(!s.hints&&gMe()&&CFG.chatRaw) gSdkRecord(s);
}
async function gSdkRecord(s){
  var k=gMeK(), nick=(curUser&&curUser.nick)||"";
  try{ if(!(await loadChatToken())) return;
    await chatPutRetry("lb.json",function(o){ o.sudoku=o.sudoku||{}; o.sudokuSeen=o.sudokuSeen||{}; var key=k+":"+s.id; if(o.sudokuSeen[key]) return false; o.sudokuSeen[key]=1;
      var keys=Object.keys(o.sudokuSeen); if(keys.length>3000) keys.slice(0,keys.length-3000).forEach(function(x){ delete o.sudokuSeen[x]; });
      var p=o.sudoku[k]=o.sudoku[k]||{eid:gMe(),best:{},solved:{}}; p.nick=nick||p.nick||""; p.solved[s.level]=(p.solved[s.level]||0)+1;
      if(!p.best[s.level]||s.ms<p.best[s.level]) p.best[s.level]=s.ms; p.last=Date.now(); },"sudoku");
  }catch(e){}
}
function gSudokuBoard(lb){
  var box=gEl("gLbBox"), note=gEl("gLbNote"); if(note) note.textContent="Fastest solve per level without hints. Solved = number of puzzles finished.";
  var all=(lb&&lb.sudoku)||{}, lv=G.sdkLbLv||"medium";
  var rows=Object.keys(all).map(function(k){ var p=all[k]; return {k:k,eid:p.eid||k,nick:p.nick||nickMap[k]||"",t:(p.best||{})[lv],n:(p.solved||{})[lv]||0}; }).filter(function(r){ return r.t; }).sort(function(a,b){ return a.t-b.t; });
  var seg='<div class="gseg" id="gSdkLbLv">'+Object.keys(BOTLV).map(function(x){ return '<button type="button" data-k="'+x+'" class="'+(x===lv?'on':'')+'">'+BOTLV[x]+'</button>'; }).join("")+'</div>';
  var medal=["🥇","🥈","🥉"];
  box.innerHTML=seg+(rows.length?'<table class="glb"><thead><tr><th>#</th><th>Player</th><th>Best time</th><th>Solved</th></tr></thead><tbody>'+rows.map(function(r,i){ return '<tr class="'+(r.k===gMeK()?'me':'')+'"><td class="rk">'+(medal[i]||(i+1))+'</td><td>'+esc(r.nick||r.eid)+(r.nick?' <span style="color:#94a3b8;font-size:12px">'+esc(r.eid)+'</span>':'')+'</td><td><b>'+gSdkClock(r.t)+'</b></td><td>'+r.n+'</td></tr>'; }).join("")+'</tbody></table>':'<p style="color:#64748b">No '+BOTLV[lv]+' puzzles solved yet.</p>');
  [].forEach.call(box.querySelectorAll("#gSdkLbLv button"),function(b){ b.onclick=function(){ G.sdkLbLv=b.dataset.k; gSudokuBoard(lb); }; });
}
document.addEventListener("keydown",function(e){
  if(G.view!=="sudoku"||!SDK.s||gEl("gamePanel").hidden) return;
  var t=e.target&&e.target.tagName; if(t==="INPUT"||t==="TEXTAREA") return;
  if(/^[1-9]$/.test(e.key)){ gSdkInput(+e.key); e.preventDefault(); }
  else if(e.key==="Backspace"||e.key==="Delete"||e.key==="0"){ gSdkInput(0); e.preventDefault(); }
  else if(e.key==="n"||e.key==="N"){ SDK.notes=!SDK.notes; gSdkRender(); }
  else if(/^Arrow/.test(e.key)){ var i=SDK.sel<0?40:SDK.sel; if(e.key==="ArrowUp") i=(i+72)%81; if(e.key==="ArrowDown") i=(i+9)%81; if(e.key==="ArrowLeft") i=i%9?i-1:i+8; if(e.key==="ArrowRight") i=i%9===8?i-8:i+1; SDK.sel=i; gSdkRender(); e.preventDefault(); }
});

/* ===== word list (fetched once, only when a word game needs it) ===== */
var GDICT=null;
function gDict(){
  if(GDICT) return GDICT;
  var base=(CFG.rawBase||"https://raw.githubusercontent.com/castelnoleal/meinote/main/offline/").replace(/[?#].*$/,"");
  GDICT=fetch(base+"games/words.txt",{cache:"force-cache"}).then(function(r){ if(!r.ok) throw new Error("http "+r.status); return r.text(); }).then(function(t){
    var W=t.split("\n").map(function(x){ return x.trim(); }).filter(Boolean), S=new Set(W);
    function lb(p){ var lo=0,hi=W.length; while(lo<hi){ var m=(lo+hi)>>1; if(W[m]<p) lo=m+1; else hi=m; } return lo; }
    return {has:function(w){ return S.has(w); }, pre:function(p){ var i=lb(p); return i<W.length&&W[i].lastIndexOf(p,0)===0; }, list:W};
  }).catch(function(e){ GDICT=null; throw e; });
  return GDICT;
}
(function(){ var st=document.createElement("style"); st.textContent=
  ".c4b{display:grid;grid-template-columns:repeat(7,1fr);grid-template-rows:repeat(6,1fr);gap:6px;padding:10px;width:min(440px,86vw);aspect-ratio:7/6;background:#1d4ed8;border-radius:14px;box-shadow:0 10px 30px rgba(15,23,42,.25)}"+
  ".c4c{border-radius:50%;background:#eff6ff;box-shadow:inset 0 3px 6px rgba(0,0,0,.25);cursor:pointer}.c4c.R{background:radial-gradient(circle at 35% 30%,#fca5a5,#dc2626)}.c4c.Y{background:radial-gradient(circle at 35% 30%,#fef08a,#eab308)}.c4c.win{outline:3px solid #fff;outline-offset:-3px}.c4c.lastp{box-shadow:0 0 0 3px #0f172a inset}"+
  ".revb{display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(8,1fr);width:min(440px,86vw);aspect-ratio:1;background:#15803d;border:4px solid #14532d;border-radius:10px;gap:2px;padding:2px}"+
  ".revc{background:#16a34a;display:flex;align-items:center;justify-content:center;cursor:pointer}.revc i{width:80%;height:80%;border-radius:50%;display:block}.revc i.B{background:radial-gradient(circle at 35% 30%,#475569,#020617)}.revc i.W{background:radial-gradient(circle at 35% 30%,#fff,#cbd5e1)}.revc .dot{width:22%;height:22%;border-radius:50%;background:rgba(0,0,0,.25)}"+
  ".scrw{display:flex;flex-direction:column;gap:10px;align-items:center}.scrb{display:grid;grid-template-columns:repeat(15,1fr);grid-template-rows:repeat(15,1fr);width:min(480px,88vw);aspect-ratio:1;background:#0f766e;border:3px solid #134e4a;border-radius:10px;gap:1px;padding:1px;user-select:none}"+
  ".scrc{background:#f5f0e1;display:flex;align-items:center;justify-content:center;font:700 min(9px,2vw) Inter,sans-serif;color:#64748b;cursor:pointer;position:relative;overflow:hidden}"+
  ".scrc.TW{background:#f87171;color:#fff}.scrc.DW{background:#fbcfe8;color:#9d174d}.scrc.TL{background:#3b82f6;color:#fff}.scrc.DL{background:#bfdbfe;color:#1e40af}"+
  ".tile{position:absolute;inset:1px;border-radius:3px;background:linear-gradient(#fde68a,#f59e0b);color:#422006;font:800 min(17px,3.4vw) Inter,sans-serif;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 0 #92400e}"+
  ".tile sub{position:absolute;right:2px;bottom:0;font-size:min(8px,1.7vw);font-weight:700}.tile.blank{color:#7c2d12;font-style:italic}.tile.new{background:linear-gradient(#bbf7d0,#22c55e);color:#052e16}.tile.lastt{box-shadow:0 0 0 2px #0f172a}"+
  ".scrrack{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}.scrrack button{position:relative;width:42px;height:42px;border:0;border-radius:6px;background:linear-gradient(#fde68a,#f59e0b);color:#422006;font:800 20px Inter,sans-serif;cursor:pointer;box-shadow:0 3px 0 #92400e}"+
  ".scrrack button sub{position:absolute;right:4px;bottom:1px;font-size:10px}.scrrack button.sel{transform:translateY(-6px);box-shadow:0 0 0 3px #4338ca}.scrrack button.used{opacity:.25}.scrrack button.sw{background:linear-gradient(#c7d2fe,#6366f1);color:#fff}"+
  ".scrbar{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}.scrbar .gbtn{padding:8px 12px;font-size:13px}.scrprev{font-size:13px;min-height:18px;color:#334155;text-align:center}"+
  ".blankpick{position:absolute;inset:0;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;z-index:5;border-radius:10px}.blankpick div{background:#fff;padding:14px;border-radius:12px;display:grid;grid-template-columns:repeat(7,34px);gap:5px}.blankpick button{height:34px;border:0;border-radius:6px;background:#fde68a;font:800 15px Inter,sans-serif;cursor:pointer}"+
  ".sgrid{display:grid;gap:4px;user-select:none}.t48{width:min(360px,80vw);aspect-ratio:1;background:#bbada0;border-radius:10px;padding:8px;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);gap:8px}"+
  ".t48 div{border-radius:6px;background:#cdc1b4;display:flex;align-items:center;justify-content:center;font:800 min(30px,6vw) Inter,sans-serif;color:#776e65}"+
  ".mine{grid-auto-rows:1fr;background:#94a3b8;padding:3px;border-radius:8px;gap:2px}.mine div{width:min(26px,4.6vw);aspect-ratio:1;background:#e2e8f0;border-radius:3px;display:flex;align-items:center;justify-content:center;font:800 min(14px,3vw) Inter,sans-serif;cursor:pointer;box-shadow:inset 0 -2px 0 #94a3b8}"+
  ".mine div.o{background:#f8fafc;box-shadow:none;cursor:default}.mine div.boom{background:#fca5a5}"+
  ".wg{display:grid;grid-template-columns:repeat(5,52px);gap:6px}.wg div{height:52px;border:2px solid #cbd5e1;border-radius:8px;display:flex;align-items:center;justify-content:center;font:800 24px Inter,sans-serif;text-transform:uppercase;background:#fff}"+
  ".wg div.g{background:#16a34a;border-color:#16a34a;color:#fff}.wg div.y{background:#eab308;border-color:#eab308;color:#fff}.wg div.x{background:#64748b;border-color:#64748b;color:#fff}"+
  ".wk{display:flex;flex-direction:column;gap:5px;margin-top:12px}.wk div{display:flex;gap:4px;justify-content:center}.wk button{min-width:32px;height:42px;border:0;border-radius:6px;background:#e2e8f0;font:700 14px Inter,sans-serif;cursor:pointer;text-transform:uppercase}"+
  ".wk button.g{background:#16a34a;color:#fff}.wk button.y{background:#eab308;color:#fff}.wk button.x{background:#94a3b8;color:#fff}.wk button.w{padding:0 10px}"+
  ".mem{grid-template-columns:repeat(4,1fr);width:min(380px,82vw)}.mem button{aspect-ratio:1;border:0;border-radius:12px;font-size:min(38px,8vw);cursor:pointer;background:linear-gradient(135deg,#6366f1,#a855f7);color:transparent;transition:transform .2s}"+
  ".mem button.up,.mem button.done{background:#fff;color:inherit;box-shadow:inset 0 0 0 2px #c7d2fe}.mem button.done{opacity:.55}"+
  ".sololist{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.sololist button{border:0;border-radius:12px;padding:12px;background:#eef2ff;color:#312e81;font:700 14px Inter,sans-serif;cursor:pointer;text-align:left}.sololist button small{display:block;font-weight:500;color:#64748b;margin-top:2px}";
  document.head.appendChild(st); })();

/* ===== Connect Four / Reversi boards ===== */
function gC4Html(g,st,mine){
  var E=GAMES_ENGINE.c4, res=E.result(st), win=(res&&res.line)||[], last=-1;
  if(g.last&&g.last.t!=null){ for(var r=0;r<6;r++){ if(st.b[r*7+g.last.t]){ last=r*7+g.last.t; break; } } }
  return '<div class="c4b">'+st.b.map(function(v,i){ return '<div class="c4c '+v+(win.indexOf(i)>=0?' win':'')+(i===last?' lastp':'')+'" data-sq="'+i+'" title="Drop in column '+(i%7+1)+'"></div>'; }).join("")+'</div>';
}
function gRevHtml(g,st,legal){
  var ok={}; legal.forEach(function(m){ if(m.t>=0) ok[m.t]=1; });
  var pass=legal.length===1&&legal[0].t<0;
  return '<div class="revb">'+st.b.map(function(v,i){ return '<div class="revc" data-sq="'+i+'">'+(v?'<i class="'+v+'"></i>':(ok[i]?'<span class="dot"></span>':''))+'</div>'; }).join("")+'</div>'+
    (pass?'<div style="text-align:center;margin-top:10px"><button type="button" class="gbtn" id="gRevPass">Pass</button></div>':'');
}

/* ===== Word Tiles board ===== */
function gScrTile(ch,cls){ var blank=ch!==ch.toUpperCase(); return '<span class="tile'+(blank?' blank':'')+(cls?' '+cls:'')+'">'+ch.toUpperCase()+(blank?'':'<sub>'+GAMES_ENGINE.scr.TV[ch]+'</sub>')+'</span>'; }
function gScrHtml(g,mi,mine){
  var E=GAMES_ENGINE.scr, st=g.state, S=G.scr||{placed:[]}, at={}, lastT={};
  S.placed.forEach(function(p){ at[p.i]=p; }); ((g.last&&g.last.tiles)||[]).forEach(function(i){ lastT[i]=1; });
  var h='<div class="scrw"><div class="scrb" id="scrBoard">';
  for(var i=0;i<225;i++){ var pm=E.PREM[i], v=st.b[i], lab=i===112?"★":({TW:"3W",DW:"2W",TL:"3L",DL:"2L"})[pm]||"";
    h+='<div class="scrc '+pm+'" data-cell="'+i+'">'+(v?gScrTile(v,lastT[i]?'lastt':''):at[i]?gScrTile(at[i].l,'new'):lab)+'</div>'; }
  h+='</div>';
  if(mi>=0){ var rack=st.racks[mi]||"", used={}; S.placed.forEach(function(p){ used[p.ri]=1; });
    h+='<div class="scrprev" id="scrPrev"></div><div class="scrrack" id="scrRack">'+rack.split("").map(function(ch,ri){ return '<button type="button" data-ri="'+ri+'" class="'+(used[ri]?'used':'')+(S.sel===ri?' sel':'')+(S.swap&&S.sw[ri]?' sw':'')+'">'+(ch==="?"?"&nbsp;":ch)+(ch==="?"?'':'<sub>'+E.TV[ch]+'</sub>')+'</button>'; }).join("")+'</div>';
    if(mine) h+='<div class="scrbar">'+(S.swap?
      '<button type="button" class="gbtn" id="scrSwapGo">Swap selected</button><button type="button" class="gbtn sec" id="scrSwapCancel">Cancel</button>':
      '<button type="button" class="gbtn" id="scrPlay">Play word</button><button type="button" class="gbtn sec" id="scrRecall">Recall</button><button type="button" class="gbtn sec" id="scrShuffle">Shuffle</button>'+
      (st.bag.length>=7?'<button type="button" class="gbtn sec" id="scrSwap">Swap tiles</button>':'')+'<button type="button" class="gbtn sec" id="scrPass">Pass</button>')+'</div>';
    h+='<p style="margin:0;font-size:12px;color:#64748b">Tap a rack tile, then a square. Tap a green tile to take it back. '+gNick(g.p[1-mi],g)+' has '+((st.racks[1-mi]||"").length)+' tiles.</p>';
  }
  return h+'</div>';
}
function gScrPreview(g){
  var el=gEl("scrPrev"); if(!el) return; var S=G.scr; if(!S.placed.length){ el.textContent=""; return; }
  var tiles=S.placed.map(function(p){ return {i:p.i,l:p.l}; }), basic=GAMES_ENGINE.scr.check(g.state,tiles);
  if(!basic.ok){ el.innerHTML='<span style="color:#b45309">'+esc(basic.err)+'</span>'; return; }
  el.innerHTML='Checking…';
  gDict().then(function(d){ var c=GAMES_ENGINE.scr.check(g.state,tiles,d); if(G.scr!==S) return;
    el.innerHTML=c.ok?'✅ '+c.words.map(function(w){ return '<b>'+esc(w.w.toUpperCase())+'</b> '+w.s; }).join(" + ")+(c.bingo?' + 50 bingo':'')+' = <b>'+c.score+'</b>':'<span style="color:#dc2626">❌ '+esc(c.err)+'</span>'; })
  .catch(function(){ el.innerHTML='Score if valid: <b>'+basic.score+'</b> (word list unavailable)'; });
}
function gScrBind(g,mi,mine){
  var S=G.scr, st=g.state, rack=(st.racks[mi]||"");
  gScrPreview(g);
  [].forEach.call(gEl("gBody").querySelectorAll("#scrRack button"),function(b){ b.onclick=function(){ var ri=+b.dataset.ri;
    if(S.swap){ S.sw[ri]=!S.sw[ri]; return gRenderGame(); }
    if(S.placed.some(function(p){ return p.ri===ri; })) return; S.sel=S.sel===ri?-1:ri; gRenderGame(); }; });
  [].forEach.call(gEl("gBody").querySelectorAll("#scrBoard [data-cell]"),function(c){ c.onclick=function(){ if(!mine||S.swap) return; var i=+c.dataset.cell;
    var k=S.placed.findIndex(function(p){ return p.i===i; }); if(k>=0){ S.placed.splice(k,1); return gRenderGame(); }
    if(st.b[i]||S.sel<0) return; var ch=rack[S.sel], ri=S.sel; S.sel=-1;
    if(ch==="?"){ return gScrBlank(function(L){ S.placed.push({i:i,l:L.toLowerCase(),ri:ri}); gRenderGame(); }); }
    S.placed.push({i:i,l:ch,ri:ri}); var nx=rack.split("").findIndex(function(_,r){ return !S.placed.some(function(p){ return p.ri===r; }); }); gRenderGame(); }; });
  var on=function(id,fn){ var e=gEl(id); if(e) e.onclick=fn; };
  on("scrRecall",function(){ S.placed=[]; S.sel=-1; gRenderGame(); });
  on("scrShuffle",function(){ if(S.placed.length) return; var a=rack.split(""); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)),t=a[i]; a[i]=a[j]; a[j]=t; } st.racks[mi]=a.join(""); gRenderGame(); });
  on("scrSwap",function(){ S.placed=[]; S.swap=true; S.sw={}; gRenderGame(); });
  on("scrSwapCancel",function(){ S.swap=false; gRenderGame(); });
  on("scrSwapGo",function(){ var l=rack.split("").filter(function(_,ri){ return S.sw[ri]; }).join(""); if(!l) return; gMove({k:"swap",l:l}); });
  on("scrPass",function(){ var b=gEl("scrPass"); if(!b.dataset.sure){ b.dataset.sure=1; b.textContent="Tap again to pass"; return; } gMove({k:"pass"}); });
  on("scrPlay",function(){ var tiles=S.placed.map(function(p){ return {i:p.i,l:p.l}; }), el=gEl("scrPrev");
    gDict().then(function(d){ var c=GAMES_ENGINE.scr.check(g.state,tiles,d); if(!c.ok){ el.innerHTML='<span style="color:#dc2626">❌ '+esc(c.err)+'</span>'; return; } gMove({k:"play",tiles:tiles}); })
    .catch(function(){ el.innerHTML='<span style="color:#dc2626">Couldn\'t load the word list — check your connection and try again.</span>'; }); });
}
function gScrBlank(cb){
  var w=gEl("gBoardWrap"), o=document.createElement("div"); o.className="blankpick";
  o.innerHTML='<div>'+"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(function(L){ return '<button type="button">'+L+'</button>'; }).join("")+'</div>';
  w.appendChild(o); [].forEach.call(o.querySelectorAll("button"),function(b){ b.onclick=function(){ o.remove(); cb(b.textContent); }; });
}

/* ===== Solo games ===== */
var SOLO={
  "2048":{name:"2048",icon:"🔢",tip:"Slide & merge tiles"},
  mines:{name:"Minesweeper",icon:"💣",tip:"Clear the field"},
  words:{name:"Word Guess",icon:"🟩",tip:"Guess the 5-letter word"},
  memory:{name:"Memory Match",icon:"🃏",tip:"Find all the pairs"}
};
var SOLO_LB={"2048":{label:"2048 · best score",high:true,fmt:function(v){ return String(v); }},
  "mines-easy":{label:"Minesweeper · Easy",fmt:gSdkClock},"mines-medium":{label:"Minesweeper · Medium",fmt:gSdkClock},"mines-hard":{label:"Minesweeper · Hard",fmt:gSdkClock},
  words:{label:"Word Guess · wins",high:true,fmt:function(v){ return String(v); }},memory:{label:"Memory Match · fewest moves",fmt:function(v){ return v+" moves"; }}};
function gSoloLobbyHtml(){ return '<div class="gsec"><h3>🧩 Solo games</h3><div class="sololist">'+Object.keys(SOLO).map(function(k){ var x=SOLO[k]; return '<button type="button" data-solo="'+k+'">'+x.icon+' '+x.name+'<small>'+x.tip+'</small></button>'; }).join("")+'</div></div>'; }
function gSoloLobbyBind(){ [].forEach.call(document.querySelectorAll("#gBody [data-solo]"),function(b){ b.onclick=function(){ gSolo(b.dataset.solo); }; }); }
function gLs(k,v){ try{ if(v===undefined) return JSON.parse(localStorage.getItem("meinote.games."+k)||"null"); localStorage.setItem("meinote.games."+k,JSON.stringify(v)); }catch(e){ return null; } }
var SO={};
function gSolo(kind,opt){
  clearInterval(G.poll); clearInterval(SDK.tick); clearInterval(SO.tick); G.open=null; G.view="solo:"+kind; gEl("gamePanel").hidden=false;
  var x=SOLO[kind]; if(!x) return gShowLobby(); gEl("gTitle").textContent=x.icon+" "+x.name;
  ({"2048":g48Start,mines:gMineStart,words:gWordStart,memory:gMemStart})[kind](opt);
}
function gSoloFrame(boardHtml,sideHtml){ gEl("gBody").innerHTML='<div class="gplay"><div style="position:relative">'+boardHtml+'</div><div class="gside">'+sideHtml+'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button type="button" class="gbtn" id="soNew">New game</button><button type="button" class="gbtn sec" id="gBack">← Games</button></div><p class="gmsg" id="gGameMsg"></p></div></div>';
  gEl("gBack").onclick=function(){ clearInterval(SO.tick); gShowLobby(); }; }
async function gSoloRecord(key,value,runId){
  var meta=SOLO_LB[key]; if(!meta||!gMe()||!CFG.chatRaw) return;
  var k=gMeK(), nick=(curUser&&curUser.nick)||"";
  try{ if(!(await loadChatToken())) return;
    await chatPutRetry("lb.json",function(o){ o.solo=o.solo||{}; o.soloSeen=o.soloSeen||{}; var tag=key+":"+k+":"+runId; if(o.soloSeen[tag]) return false; o.soloSeen[tag]=1;
      var ks=Object.keys(o.soloSeen); if(ks.length>4000) ks.slice(0,ks.length-4000).forEach(function(x){ delete o.soloSeen[x]; });
      var t=o.solo[key]=o.solo[key]||{}, p=t[k]=t[k]||{eid:gMe(),best:null,n:0}; p.nick=nick||p.nick||""; p.n++;
      if(key==="words") p.best=p.n; else if(p.best==null||(meta.high?value>p.best:value<p.best)) p.best=value; p.last=Date.now(); },"solo score");
  }catch(e){}
}
function gSoloBoard(lb){
  var box=gEl("gLbBox"), note=gEl("gLbNote"); if(note) note.textContent="Best result per game. Played = number of finished games.";
  var key=G.soloLb||"2048", meta=SOLO_LB[key], tbl=((lb&&lb.solo)||{})[key]||{};
  var rows=Object.keys(tbl).map(function(k){ var p=tbl[k]; return {k:k,eid:p.eid||k,nick:p.nick||nickMap[k]||"",b:p.best,n:p.n||0}; }).filter(function(r){ return r.b!=null; }).sort(function(a,b){ return meta.high?b.b-a.b:a.b-b.b; });
  var medal=["🥇","🥈","🥉"];
  box.innerHTML='<div class="gseg" id="gSoloLb">'+Object.keys(SOLO_LB).map(function(x){ return '<button type="button" data-k="'+x+'" class="'+(x===key?'on':'')+'">'+SOLO_LB[x].label+'</button>'; }).join("")+'</div>'+
    (rows.length?'<table class="glb"><thead><tr><th>#</th><th>Player</th><th>Best</th><th>Played</th></tr></thead><tbody>'+rows.map(function(r,i){ return '<tr class="'+(r.k===gMeK()?'me':'')+'"><td class="rk">'+(medal[i]||(i+1))+'</td><td>'+esc(r.nick||r.eid)+(r.nick?' <span style="color:#94a3b8;font-size:12px">'+esc(r.eid)+'</span>':'')+'</td><td><b>'+esc(meta.fmt(r.b))+'</b></td><td>'+r.n+'</td></tr>'; }).join("")+'</tbody></table>':'<p style="color:#64748b">No results yet.</p>');
  [].forEach.call(box.querySelectorAll("#gSoloLb button"),function(b){ b.onclick=function(){ G.soloLb=b.dataset.k; gSoloBoard(lb); }; });
}

/* --- 2048 --- */
var T48C={2:"#eee4da",4:"#ede0c8",8:"#f2b179",16:"#f59563",32:"#f67c5f",64:"#f65e3b",128:"#edcf72",256:"#edcc61",512:"#edc850",1024:"#edc53f",2048:"#edc22e"};
function g48Start(opt){ var s=opt==="new"?null:gLs("2048"); if(!s||s.over){ s={b:new Array(16).fill(0),score:0,over:false,won:false,id:Date.now().toString(36)}; g48Add(s); g48Add(s); gLs("2048",s); } SO.s48=s; g48Render(); }
function g48Add(s){ var e=[]; s.b.forEach(function(v,i){ if(!v) e.push(i); }); if(e.length) s.b[e[Math.floor(Math.random()*e.length)]]=Math.random()<.9?2:4; }
function g48Slide(s,dir){ var moved=false, gain=0;
  for(var a=0;a<4;a++){ var idx=[]; for(var k=0;k<4;k++){ idx.push(dir==="L"?a*4+k:dir==="R"?a*4+3-k:dir==="U"?k*4+a:(3-k)*4+a); }
    var vals=idx.map(function(i){ return s.b[i]; }).filter(Boolean), out=[];
    for(var j=0;j<vals.length;j++){ if(vals[j]===vals[j+1]){ out.push(vals[j]*2); gain+=vals[j]*2; j++; } else out.push(vals[j]); }
    while(out.length<4) out.push(0); idx.forEach(function(i,k){ if(s.b[i]!==out[k]) moved=true; s.b[i]=out[k]; }); }
  return moved?gain:-1; }
function g48CanMove(s){ for(var i=0;i<16;i++){ if(!s.b[i]) return true; if(i%4<3&&s.b[i]===s.b[i+1]) return true; if(i<12&&s.b[i]===s.b[i+4]) return true; } return false; }
function g48Move(dir){ var s=SO.s48; if(!s||s.over) return; var g=g48Slide(s,dir); if(g<0) return; s.score+=g; g48Add(s);
  if(!s.won&&s.b.indexOf(2048)>=0){ s.won=true; gSound(); }
  if(!g48CanMove(s)){ s.over=true; gSound(); gSoloRecord("2048",s.score,s.id); var b=gLs("2048best")||0; if(s.score>b) gLs("2048best",s.score); }
  gLs("2048",s); g48Render(); }
function g48Render(){ var s=SO.s48, best=Math.max(gLs("2048best")||0,s.score);
  gSoloFrame('<div class="sgrid t48" id="t48">'+s.b.map(function(v){ return '<div style="'+(v?'background:'+(T48C[v]||"#3c3a32")+';color:'+(v>4?'#fff':'#776e65')+(v>=1024?';font-size:min(22px,4.5vw)':''):'')+'">'+(v||"")+'</div>'; }).join("")+'</div>',
    '<div class="gstatus">'+(s.over?"Game over":s.won?"🎉 2048!":"Score")+'</div><div class="gplayers">Score: <b>'+s.score+'</b><br>Best: <b>'+best+'</b></div>'+
    '<div class="sdkpad" style="grid-template-columns:repeat(3,48px);margin-top:10px"><span></span><button type="button" data-d="U">↑</button><span></span><button type="button" data-d="L">←</button><button type="button" data-d="D">↓</button><button type="button" data-d="R">→</button></div>'+
    '<p style="font-size:12px;color:#64748b">Use the arrow keys (or swipe).</p>');
  gEl("soNew").onclick=function(){ if(s.score&&!s.over){ gSoloRecord("2048",s.score,s.id); } g48Start("new"); };
  [].forEach.call(gEl("gBody").querySelectorAll("[data-d]"),function(b){ b.onclick=function(){ g48Move(b.dataset.d); }; });
  var bd=gEl("t48"), sx=0, sy=0; bd.addEventListener("touchstart",function(e){ sx=e.touches[0].clientX; sy=e.touches[0].clientY; },{passive:true});
  bd.addEventListener("touchend",function(e){ var dx=e.changedTouches[0].clientX-sx, dy=e.changedTouches[0].clientY-sy; if(Math.max(Math.abs(dx),Math.abs(dy))<25) return; g48Move(Math.abs(dx)>Math.abs(dy)?(dx>0?"R":"L"):(dy>0?"D":"U")); });
}

/* --- Minesweeper --- */
var MLV={easy:[9,9,10],medium:[14,14,32],hard:[16,20,60]};
function gMineStart(opt){ var lv=MLV[opt]?opt:(SO.mlv||"easy"); SO.mlv=lv; var d=MLV[lv];
  SO.m={lv:lv,r:d[0],c:d[1],n:d[2],mines:null,open:{},flag:{},over:false,won:false,t0:0,ms:0,flagMode:false,id:Date.now().toString(36)}; gMineRender(); }
function gMineNb(m,i){ var r=(i/m.c)|0,c=i%m.c,o=[]; for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++){ if(!dr&&!dc) continue; var rr=r+dr,cc=c+dc; if(rr>=0&&rr<m.r&&cc>=0&&cc<m.c) o.push(rr*m.c+cc); } return o; }
function gMineOpen(i){ var m=SO.m; if(m.over||m.flag[i]||m.open[i]) return;
  if(!m.mines){ var safe=[i].concat(gMineNb(m,i)), cells=[]; for(var k=0;k<m.r*m.c;k++) if(safe.indexOf(k)<0) cells.push(k);
    for(var a=cells.length-1;a>0;a--){ var b=Math.floor(Math.random()*(a+1)),t=cells[a]; cells[a]=cells[b]; cells[b]=t; } m.mines={}; cells.slice(0,m.n).forEach(function(k){ m.mines[k]=1; });
    m.t0=Date.now(); clearInterval(SO.tick); SO.tick=setInterval(function(){ var e=gEl("mTime"); if(e&&!m.over) e.textContent=gSdkClock(Date.now()-m.t0); },1000); }
  if(m.mines[i]){ m.over=true; m.boom=i; m.ms=Date.now()-m.t0; clearInterval(SO.tick); return gMineRender(); }
  var stack=[i]; while(stack.length){ var j=stack.pop(); if(m.open[j]||m.flag[j]) continue; m.open[j]=1; var nb=gMineNb(m,j); if(!nb.some(function(x){ return m.mines[x]; })) stack=stack.concat(nb); }
  if(Object.keys(m.open).length===m.r*m.c-m.n){ m.over=m.won=true; m.ms=Date.now()-m.t0; clearInterval(SO.tick); gSound(); gSoloRecord("mines-"+m.lv,m.ms,m.id); }
  gMineRender(); }
function gMineChord(i){ var m=SO.m, nb=gMineNb(m,i), cnt=nb.filter(function(x){ return m.mines[x]; }).length; if(nb.filter(function(x){ return m.flag[x]; }).length===cnt) nb.forEach(function(x){ if(!m.open[x]&&!m.flag[x]) gMineOpen(x); }); }
function gMineRender(){ var m=SO.m, h='<div class="sgrid mine" style="grid-template-columns:repeat('+m.c+',auto)">', col=["","#2563eb","#16a34a","#dc2626","#7c3aed","#b45309","#0891b2","#0f172a","#64748b"];
  for(var i=0;i<m.r*m.c;i++){ var inner="",cls="";
    if(m.open[i]){ cls="o"; var n=gMineNb(m,i).filter(function(x){ return m.mines[x]; }).length; inner=n?'<span style="color:'+col[n]+'">'+n+'</span>':""; }
    else if(m.over&&m.mines&&m.mines[i]){ cls="o"+(i===m.boom?" boom":""); inner="💣"; }
    else if(m.flag[i]) inner="🚩";
    h+='<div class="'+cls+'" data-m="'+i+'">'+inner+'</div>'; }
  var flags=Object.keys(m.flag).length;
  gSoloFrame(h+'</div>','<div class="gstatus">'+(m.won?"🎉 Cleared in "+gSdkClock(m.ms)+"!":m.over?"💥 Boom!":"⏱ <span id=\"mTime\">"+gSdkClock(m.t0?Date.now()-m.t0:0)+"</span>")+'</div>'+
    '<div class="gplayers">Mines: <b>'+m.n+'</b> · Flags: <b>'+flags+'</b></div><div class="gseg" id="mLv">'+Object.keys(MLV).map(function(x){ return '<button type="button" data-k="'+x+'" class="'+(x===m.lv?'on':'')+'">'+BOTLV[x]+'</button>'; }).join("")+'</div>'+
    '<button type="button" class="gbtn sec" id="mFlag">'+(m.flagMode?"🚩 Flag mode ON":"⛏ Dig mode")+'</button><p style="font-size:12px;color:#64748b">Right-click (or Flag mode) to flag. Click a number to open around it.</p>');
  gEl("soNew").onclick=function(){ gMineStart(m.lv); };
  gEl("mFlag").onclick=function(){ m.flagMode=!m.flagMode; gMineRender(); };
  [].forEach.call(gEl("gBody").querySelectorAll("#mLv button"),function(b){ b.onclick=function(){ gMineStart(b.dataset.k); }; });
  [].forEach.call(gEl("gBody").querySelectorAll("[data-m]"),function(el){ var i=+el.dataset.m;
    el.onclick=function(){ if(m.over) return; if(m.open[i]) return gMineChord(i); if(m.flagMode){ if(m.flag[i]) delete m.flag[i]; else m.flag[i]=1; return gMineRender(); } gMineOpen(i); };
    el.oncontextmenu=function(e){ e.preventDefault(); if(m.over||m.open[i]) return; if(m.flag[i]) delete m.flag[i]; else m.flag[i]=1; gMineRender(); }; });
}

/* --- Word Guess --- */
var WANS=null;
function gWordList(){ if(WANS) return WANS; var base=(CFG.rawBase||"https://raw.githubusercontent.com/castelnoleal/meinote/main/offline/").replace(/[?#].*$/,"");
  WANS=fetch(base+"games/answers5.txt",{cache:"force-cache"}).then(function(r){ if(!r.ok) throw 0; return r.text(); }).then(function(t){ return t.split("\n").map(function(x){ return x.trim(); }).filter(Boolean); }).catch(function(e){ WANS=null; throw e; }); return WANS; }
function gWordStart(opt){
  var s=opt==="new"?null:gLs("words"); gEl("gBody").innerHTML='<p style="color:#64748b">Loading words…</p>';
  Promise.all([gWordList(),gDict()]).then(function(r){ var ans=r[0];
    if(!s||s.done){ s={ans:ans[Math.floor(Math.random()*ans.length)],rows:[],cur:"",done:false,won:false,id:Date.now().toString(36)}; gLs("words",s); }
    SO.w=s; gWordRender(); }).catch(function(){ gEl("gBody").innerHTML='<p class="gmsg err">Couldn\'t load the word list — check your connection.</p><button type="button" class="gbtn sec" id="gBack">← Games</button>'; gEl("gBack").onclick=function(){ gShowLobby(); }; });
}
function gWordMarks(guess,ans){ var res=["x","x","x","x","x"], left={}; for(var i=0;i<5;i++){ if(guess[i]===ans[i]) res[i]="g"; else left[ans[i]]=(left[ans[i]]||0)+1; }
  for(var j=0;j<5;j++){ if(res[j]!=="g"&&left[guess[j]]){ res[j]="y"; left[guess[j]]--; } } return res; }
function gWordKey(k){ var s=SO.w; if(!s||s.done) return; var msg=gEl("gGameMsg");
  if(k==="enter"){ if(s.cur.length<5){ msg.className="gmsg err"; msg.textContent="Not enough letters."; return; }
    gDict().then(function(d){ if(!d.has(s.cur)){ msg.className="gmsg err"; msg.textContent="“"+s.cur.toUpperCase()+"” isn't in the word list."; return; }
      s.rows.push(s.cur); s.cur="";
      if(s.rows[s.rows.length-1]===s.ans){ s.done=s.won=true; gSound(); var st=gLs("wordstats")||{w:0,p:0,streak:0,best:0}; st.w++; st.p++; st.streak++; st.best=Math.max(st.best,st.streak); gLs("wordstats",st); gSoloRecord("words",s.rows.length,s.id); }
      else if(s.rows.length>=6){ s.done=true; var st2=gLs("wordstats")||{w:0,p:0,streak:0,best:0}; st2.p++; st2.streak=0; gLs("wordstats",st2); }
      gLs("words",s); gWordRender(); }); return; }
  if(k==="back"){ s.cur=s.cur.slice(0,-1); } else if(/^[a-z]$/.test(k)&&s.cur.length<5){ s.cur+=k; } else return;
  gLs("words",s); gWordRender(); }
function gWordRender(){ var s=SO.w, h='<div class="wg">', keys={};
  for(var r=0;r<6;r++){ var w=s.rows[r]||(r===s.rows.length?s.cur:""), mk=s.rows[r]?gWordMarks(s.rows[r],s.ans):null;
    for(var c=0;c<5;c++){ h+='<div class="'+(mk?mk[c]:"")+'">'+(w[c]||"")+'</div>'; if(mk){ var L=w[c], pr={g:3,y:2,x:1}; if(!keys[L]||pr[mk[c]]>pr[keys[L]]) keys[L]=mk[c]; } } }
  h+='</div><div class="wk">'+["qwertyuiop","asdfghjkl","zxcvbnm"].map(function(row,ri){ return '<div>'+(ri===2?'<button type="button" class="w" data-wk="enter">Enter</button>':'')+row.split("").map(function(L){ return '<button type="button" class="'+(keys[L]||"")+'" data-wk="'+L+'">'+L+'</button>'; }).join("")+(ri===2?'<button type="button" class="w" data-wk="back">⌫</button>':'')+'</div>'; }).join("")+'</div>';
  var st=gLs("wordstats")||{w:0,p:0,streak:0,best:0};
  gSoloFrame(h,'<div class="gstatus">'+(s.won?"🎉 Got it in "+s.rows.length+"!":s.done?"The word was "+s.ans.toUpperCase():"Guess "+(s.rows.length+1)+" of 6")+'</div>'+
    '<div class="gplayers">Won: <b>'+st.w+'</b> of '+st.p+'<br>Streak: <b>'+st.streak+'</b> · Best: <b>'+st.best+'</b></div><p style="font-size:12px;color:#64748b">🟩 right spot · 🟨 in the word · ⬛ not in it. Type on your keyboard.</p>');
  gEl("soNew").onclick=function(){ if(!s.done){ var x=gLs("wordstats")||{w:0,p:0,streak:0,best:0}; if(s.rows.length){ x.p++; x.streak=0; gLs("wordstats",x); } } gWordStart("new"); };
  [].forEach.call(gEl("gBody").querySelectorAll("[data-wk]"),function(b){ b.onclick=function(){ gWordKey(b.dataset.wk); }; });
}

/* --- Memory Match --- */
var MEMSET=["🐶","🐱","🦊","🐼","🐸","🦁","🐵","🐙","🦄","🐝","🍓","🍉","🌻","🚀","⚽","🎧"];
function gMemStart(){ var pick=MEMSET.slice().sort(function(){ return Math.random()-.5; }).slice(0,8), deck=pick.concat(pick).sort(function(){ return Math.random()-.5; });
  SO.mem={deck:deck,up:[],done:{},moves:0,t0:0,id:Date.now().toString(36),lock:false}; gMemRender(); }
function gMemFlip(i){ var m=SO.mem; if(m.lock||m.done[i]||m.up.indexOf(i)>=0) return; if(!m.t0) m.t0=Date.now(); m.up.push(i);
  if(m.up.length===2){ m.moves++; var a=m.up[0],b=m.up[1];
    if(m.deck[a]===m.deck[b]){ m.done[a]=m.done[b]=1; m.up=[]; if(Object.keys(m.done).length===16){ m.ms=Date.now()-m.t0; gSound(); gSoloRecord("memory",m.moves,m.id); } }
    else { m.lock=true; setTimeout(function(){ m.up=[]; m.lock=false; if(SO.mem===m) gMemRender(); },800); } }
  gMemRender(); }
function gMemRender(){ var m=SO.mem, fin=Object.keys(m.done).length===16;
  gSoloFrame('<div class="sgrid mem">'+m.deck.map(function(e,i){ return '<button type="button" data-mm="'+i+'" class="'+(m.done[i]?'done':m.up.indexOf(i)>=0?'up':'')+'">'+e+'</button>'; }).join("")+'</div>',
    '<div class="gstatus">'+(fin?"🎉 All pairs in "+m.moves+" moves!":"Find the pairs")+'</div><div class="gplayers">Moves: <b>'+m.moves+'</b>'+(fin?' · Time: <b>'+gSdkClock(m.ms)+'</b>':'')+'</div>');
  gEl("soNew").onclick=gMemStart;
  [].forEach.call(gEl("gBody").querySelectorAll("[data-mm]"),function(b){ b.onclick=function(){ gMemFlip(+b.dataset.mm); }; });
}
document.addEventListener("keydown",function(e){
  if(!G.view||G.view.indexOf("solo:")!==0||gEl("gamePanel").hidden) return;
  var t=e.target&&e.target.tagName; if(t==="INPUT"||t==="TEXTAREA") return;
  if(G.view==="solo:2048"){ var d={ArrowLeft:"L",ArrowRight:"R",ArrowUp:"U",ArrowDown:"D"}[e.key]; if(d){ e.preventDefault(); g48Move(d); } }
  if(G.view==="solo:words"){ if(e.key==="Enter"){ e.preventDefault(); gWordKey("enter"); } else if(e.key==="Backspace"){ e.preventDefault(); gWordKey("back"); } else if(/^[a-zA-Z]$/.test(e.key)&&!e.ctrlKey&&!e.metaKey){ gWordKey(e.key.toLowerCase()); } }
});

/* ----- leaderboard (search-only) ----- */
async function gShowLeaderboard(kind){
  clearInterval(G.poll); G.open=null; G.view="lb"; gEl("gTitle").textContent="🏆 Games Leaderboard";
  var k=kind&&(kind==="all"||kind==="sudoku"||kind==="solo"||GAMES_ENGINE[kind])?kind:(G.lbKind||"all"); G.lbKind=k;
  gEl("gBody").innerHTML='<div class="gseg" id="gLbKinds">'+[["all","🏅 Overall"]].concat(GVS.map(function(x){ return [x,GAMES_ENGINE[x].icon+" "+GAMES_ENGINE[x].name]; })).concat([["sudoku","🔢 Sudoku"],["solo","🧩 Solo"]]).map(function(x){ return '<button type="button" data-k="'+x[0]+'" class="'+(x[0]===k?'on':'')+'">'+x[1]+'</button>'; }).join("")+'</div><div id="gLbBox"><p style="color:#64748b">Loading…</p></div>'+
    '<p style="font-size:12px;color:#64748b;margin-top:10px" id="gLbNote">Points: win = 3, draw = 1. Tied players are ordered by wins, then fewer losses. Games against MeiBot don\'t count.</p>';
  [].forEach.call(gEl("gLbKinds").querySelectorAll("button"),function(b){ b.onclick=function(){ gShowLeaderboard(b.dataset.k); }; });
  var lb=await chatRawJson("lb.json"), players=(lb&&lb.players)||{};
  if(k==="sudoku") return gSudokuBoard(lb);
  if(k==="solo") return gSoloBoard(lb);
  var rows=Object.keys(players).map(function(key){ var pl=players[key], t={w:0,l:0,d:0};
    (k==="all"?GVS:[k]).forEach(function(x){ var s=(pl.stats||{})[x]; if(s){ t.w+=s.w||0; t.l+=s.l||0; t.d+=s.d||0; } });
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
