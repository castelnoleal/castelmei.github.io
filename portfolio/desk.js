import * as T from '../assets/vendor/three.module.min.js';
const $=s=>document.querySelector(s),PI=Math.PI,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const canvas=$('#c'),AMB='#ffc45c';
let ren;
try{ren=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})}catch(e){location.replace('plain/')}
const phone=matchMedia('(pointer:coarse)').matches;
ren.setPixelRatio(Math.min(devicePixelRatio,phone?1.8:2));
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.45;
const scene=new T.Scene();scene.background=new T.Color('#0f0a1a');
const cam=new T.PerspectiveCamera(30,1,1,140);

/* soft studio reflections for metal, glass and plastic */
{const s=new T.Scene(),p=new T.PMREMGenerator(ren),bx=(c,i,x,y,z,w,h,d)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i)}));m.position.set(x,y,z);s.add(m)};
s.background=new T.Color('#1a1426');bx('#fff',6,-5,9,-3,7,.2,3);bx('#b07cff',5,9,5,2,.2,5,7);bx('#ffb45c',4,-9,3,5,.2,4,5);bx('#fff',2,2,9,7,3,.2,2);
scene.environment=p.fromScene(s,.03).texture;p.dispose()}

/* ---------- animation ---------- */
let dirty=true;const tw=new Set(),ticks=new Set();
const out=t=>1-Math.pow(1-t,3),back=t=>1+2.2*Math.pow(t-1,3)+1.2*Math.pow(t-1,2),inout=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function tween(d,fn,ease=out,key){if(key)for(const o of tw)if(o.key===key)tw.delete(o);return new Promise(r=>{const o={t:0,d:still?.001:d,fn,ease,r,key};tw.add(o);dirty=true})}
const to=(o,v,d=.5,e=out)=>{const a={};for(const k in v){const [p,q]=k.split('.');a[k]=[o[p],q,o[p][q],v[k]]}return tween(d,t=>{for(const k in a){const [p,q,f,g]=a[k];p[q]=lerp(f,g,t)}},e,o)};

/* ---------- materials and shapes ---------- */
const M=(color,roughness=.6,metalness=0,x={})=>new T.MeshStandardMaterial({color,roughness,metalness,envMapIntensity:.55,...x});
const metal=M('#c9c4d6',.28,1,{envMapIntensity:1.1}),dark=M('#17121f',.5,.1),brass=M('#d99b3a',.3,1,{envMapIntensity:1.1}),white=M('#efeaf7',.45),black=M('#08060d',.25,.2),plum=M('#4b2b80',.5);
function mesh(g,m,x=0,y=0,z=0,p){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;if(p)p.add(o);return o}
const G=(x=0,y=0,z=0,p)=>{const g=new T.Group();g.position.set(x,y,z);if(p)p.add(g);return g};
function rr(w,h,r){const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,PI/2,PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,PI,PI*1.5);return s}
function slab(w,d,t,r,m,p,x=0,y=0,z=0){const b=Math.min(t*.3,.05),g=new T.ExtrudeGeometry(rr(w-b*2,d-b*2,r),{depth:t-b*2,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:8});g.rotateX(-PI/2);g.translate(0,b,0);return mesh(g,m,x,y,z,p)}
function decal(w,d,tex,r,p,x=0,y=0,z=0,o={}){const g=new T.ShapeGeometry(rr(w,d,r),8),a=g.attributes.position,u=g.attributes.uv;for(let i=0;i<a.count;i++)u.setXY(i,a.getX(i)/w+.5,a.getY(i)/d+.5);g.rotateX(-PI/2);const m=mesh(g,M('#fff',.6,0,{map:tex,...o}),x,y,z,p);m.castShadow=false;return m}
const cyl=(a,b,h,m,x,y,z,p,s=40)=>mesh(new T.CylinderGeometry(a,b,h,s),m,x,y,z,p);
function cv(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw&&draw(g,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.c=c;t.g=g;return t}
const img=s=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
function font(g,px,w=850,st='expanded',f='Anybody'){g.fontStretch=st;g.font=`${w} ${st==='expanded'?'expanded ':''}${px}px ${f==='Anybody'?'Anybody,"Arial Black",sans-serif':'"Instrument Sans",sans-serif'}`}
const say=(g,px,w=500)=>font(g,px,w,'normal','I');
function fit(g,s,x,y,max,px,w){do font(g,px--,w);while(g.measureText(s).width>max);g.fillText(s,x,y)}

const P='../img/partners/';
await Promise.all([document.fonts.load('850 40px Anybody'),document.fonts.load('500 20px "Instrument Sans"')]).catch(()=>{});
const [foil,face,iM,iI,iA,iC]=await Promise.all(['assets/foil.webp','assets/castel-s.webp',P+'meiocg.png',P+'instapped.png',P+'aster.png','../img/brand/castelmei-logo.png'].map(img));

/* ---------- desk ---------- */
const world=G();scene.add(world);
const deskTex=cv(1024,1024,(g,w)=>{g.fillStyle='#4a3d5f';g.fillRect(0,0,w,w);const d=g.getImageData(0,0,w,w),a=d.data;let s=7;for(let i=0;i<a.length;i+=4){s=(s*16807)%2147483647;const n=(s%19)-9;a[i]+=n;a[i+1]+=n;a[i+2]+=n}g.putImageData(d,0,0);
g.lineWidth=1.5;for(let i=0;i<=16;i++){g.strokeStyle=i%4?'#7d6a9a30':'#9a83bd50';const p=i*64;g.beginPath();g.moveTo(p,0);g.lineTo(p,w);g.moveTo(0,p);g.lineTo(w,p);g.stroke()}});
deskTex.wrapS=deskTex.wrapT=T.RepeatWrapping;deskTex.repeat.set(8,8);
const deskM=M('#fff',.86,0,{map:deskTex,envMapIntensity:.25}),desk=mesh(new T.PlaneGeometry(64,64),deskM,0,0,0,scene);desk.rotation.x=-PI/2;desk.castShadow=false;

/* ---------- registry ---------- */
const things={},hits=[];
function thing(id,name,x,z,ry,w,h,o={}){const g=G(x,0,z,world);g.rotation.y=ry;Object.assign(g.userData,{id,w,h,home:[x,z,ry],...o});things[id]={g,name,...o};hits.push(g);return g}
const root=o=>{while(o&&!o.userData.id)o=o.parent;return o};

/* playmat with his name on it */
const matTex=cv(1536,860,(g,w,h)=>{g.fillStyle='#1b0b3d';g.fillRect(0,0,w,h);if(foil){g.globalAlpha=.8;g.drawImage(foil,0,90,380,212,0,0,w,h);g.globalAlpha=1}
const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#12062ecc');l.addColorStop(1,'#12062e33');g.fillStyle=l;g.fillRect(0,0,w,h);
g.fillStyle='#fff';g.textBaseline='alphabetic';fit(g,'CASTEL V.',62,250,1412,300,900);fit(g,'NOLEAL',62,490,1412,300,900);
say(g,62,650);g.fillStyle=AMB;g.fillText('Learns anything. Says little.',70,582)});
const mat=G(0,0,-1.5,world);slab(8.7,4.95,.07,.22,M('#0c0716',.95),mat);const matD=decal(8.5,4.75,matTex,.16,mat,0,.075,0,{roughness:.82,emissive:'#fff',emissiveMap:matTex,emissiveIntensity:.12});

/* project cards */
const CW=1.5,CH=2.18;
function cardFace(n,c,im,wide){return cv(512,744,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);if(foil){g.globalCompositeOperation='overlay';g.filter='grayscale(1) brightness(1.9)';g.drawImage(foil,0,0,w,h);g.filter='none';g.globalCompositeOperation='source-over'}
if(im){const s=wide?430:310,k=wide?s*im.height/im.width:s;g.drawImage(im,(w-s)/2,290-k/2,s,k)}else{g.fillStyle='#fff';g.textAlign='center';font(g,230,900);g.fillText('CL',w/2,370);g.textAlign='left'}
const l=g.createLinearGradient(0,470,0,h);l.addColorStop(0,'#0a061400');l.addColorStop(1,'#0a0614ee');g.fillStyle=l;g.fillRect(0,470,w,h);g.fillStyle='#fff';fit(g,n,34,h-44,w-68,62,850);
g.strokeStyle='#ffffff66';g.lineWidth=6;g.strokeRect(12,12,w-24,h-24)})}
const backTex=cv(512,744,(g,w,h)=>{g.fillStyle='#2a0f5c';g.fillRect(0,0,w,h);if(foil){g.globalAlpha=.55;g.drawImage(foil,0,0,w,h);g.globalAlpha=1}g.strokeStyle=AMB;g.lineWidth=22;g.shadowColor='#ff8a2c';g.shadowBlur=50;g.beginPath();g.arc(w/2,h/2,150,0,7);g.stroke();g.shadowBlur=0;g.lineWidth=8;g.strokeRect(20,20,w-40,h-40)});
function card(p,f,b){const g=G(0,.02,0,p);slab(CW,CH,.035,.09,white,g);decal(CW-.03,CH-.03,f,.08,g,0,.0365,0,{roughness:.32,emissive:'#fff',emissiveMap:f,emissiveIntensity:.1});const k=decal(CW-.03,CH-.03,b,.08,g,0,-.0015);k.rotation.z=PI;return g}
[['meiocg','MEIOCG','#1d3fae',iM],['instapped','instApped','#8a5310',iI],['aster','Aster','#a8324f',iA],['castelmei','CastelMei','#5a22b8',iC,1],['cl','CL Marketing','#0f6b66',null]].forEach((c,i)=>{
const a=i-2,g=thing(c[0],c[1]=='CL Marketing'?'CL Marketing Solutions':c[1],a*1.62,1.75+a*a*.07,-a*.045,2.6,3,{loose:1,card:1});g.position.y=.09+i*.004;g.userData.y=g.position.y;g.userData.in=card(g,cardFace(c[1],c[2],c[3],c[4]),backTex)});

/* the card played face down */
const setC=thing('set','The face-down card',3.15,4.75,PI/2+.07,3.4,3,{loose:1,y:.01});
setC.userData.in=card(setC,cv(512,744,(g,w,h)=>{g.fillStyle='#ff9d2e';g.fillRect(0,0,w,h);if(foil){g.globalCompositeOperation='overlay';g.globalAlpha=.55;g.filter='grayscale(1) brightness(2.6)';g.drawImage(foil,0,0,w,h);g.globalAlpha=1;g.filter='none';g.globalCompositeOperation='source-over'}g.save();g.translate(w/2,h/2);g.rotate(PI/2);g.fillStyle='#140826';g.textAlign='center';fit(g,'SERIOUS',0,-10,630,190,900);fit(g,'MODE',0,160,630,190,900);g.restore();g.lineWidth=10;g.strokeStyle='#140826';g.strokeRect(18,18,w-36,h-36)}),backTex);
setC.userData.in.rotation.z=PI;setC.userData.in.position.y=.055;

/* ring lamp, stands in for the sun */
const lamp=thing('lamp','The lamp',3.05,-6.6,0,3,3,{loose:1,noSheet:1});
cyl(1.05,1.12,.16,M('#2a1c3d',.35,.6),0,.08,0,lamp);cyl(.4,.4,.2,brass,0,.12,0,lamp);cyl(.09,.09,.7,brass,0,.45,0,lamp);
const ringM=new T.MeshStandardMaterial({color:'#2a1a08',emissive:AMB,emissiveIntensity:1.9}),ring=mesh(new T.TorusGeometry(.78,.1,14,64),ringM,0,.86,0,lamp);ring.rotation.x=PI/2;ring.castShadow=false;
const disc=cyl(.76,.76,.05,new T.MeshStandardMaterial({color:'#6b3d10',emissive:'#ff9a3c',emissiveIntensity:.55}),0,.84,0,lamp,56);disc.castShadow=false;
const glowT=cv(256,256,(g,w)=>{const r=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);r.addColorStop(0,'#ffcf7acc');r.addColorStop(.35,'#ff9a3c55');r.addColorStop(1,'#ff9a3c00');g.fillStyle=r;g.fillRect(0,0,w,w)});
const glow=new T.Sprite(new T.SpriteMaterial({map:glowT,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:.3}));glow.scale.setScalar(5.6);glow.position.y=1.1;lamp.add(glow);
const spot=new T.SpotLight('#ffdcae',3.1,0,1.25,.8,0);spot.castShadow=true;spot.shadow.mapSize.setScalar(phone?1536:2048);spot.shadow.camera.near=2;spot.shadow.camera.far=60;spot.shadow.bias=-.0006;spot.shadow.normalBias=.03;spot.shadow.radius=5;scene.add(spot,spot.target);
const hemi=new T.HemisphereLight('#a99ad6','#2c1c40',1.25);scene.add(hemi);
const pA=new T.PointLight('#c13bff',0,30,1.4),pB=new T.PointLight('#8a3bff',0,30,1.4);pA.position.set(-11,5,-7);pB.position.set(11,5,7);scene.add(pA,pB);
let lampOn=1;
function light(){const p=lamp.position;spot.position.set(p.x*1.15,10.5,p.z*1.15);spot.target.position.set(p.x*-.25,0,p.z*-.25);aim()}

/* ID badge */
const badge=thing('me','My ID badge',-2.75,-6.75,.16,4.2,4.6),bIn=G(0,.12,0,badge);
slab(3.1,4.1,.09,.2,M('#d9d2ea',.12,0,{transparent:true,opacity:.45,envMapIntensity:1.6}),bIn,0,-.045,0);
const bF=cv(720,960,(g,w,h)=>{g.fillStyle='#f3eefc';g.fillRect(0,0,w,h);g.fillStyle='#4b1fa3';g.fillRect(0,0,w,96);g.fillStyle='#fff';font(g,44,850);g.fillText('CASTELMEI',36,64);
if(face)g.drawImage(face,90,120,540,520,36,126,w-72,(w-72)*520/540*.86);g.fillStyle='#140826';fit(g,'Castel V. Noleal',36,746,w-72,80,850);say(g,33,600);g.fillText('Team Lead Workforce Specialist',36,800);g.fillStyle='#5c4a80';say(g,31,500);g.fillText('ePerformax Contact Centers Cebu',36,844);
g.fillStyle='#140826';for(let i=0,x=36;x<w-40;i++){const b=3+(i*7)%9;g.fillRect(x,876,b,52);x+=b+3+(i*5)%6}});
const bB=cv(720,960,(g,w,h)=>{g.fillStyle='#4b1fa3';g.fillRect(0,0,w,h);if(foil){g.globalAlpha=.6;g.drawImage(foil,0,0,w,h);g.globalAlpha=1}g.fillStyle='#fff';['Developer','Engineer','Artist','Founder','Researcher','News anchor','Safety officer','Team lead'].forEach((s,i)=>fit(g,s,50,150+i*100,w-100,68,850))});
decal(2.75,3.66,bF,.1,bIn,0,.05,0,{roughness:.35});const bk=decal(2.75,3.66,bB,.1,bIn,0,-.05,0,{roughness:.35});bk.rotation.z=PI;
slab(.7,.16,.1,.07,dark,bIn,0,.03,-1.93);
const strap=(pts,p)=>{const c=new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),g=new T.TubeGeometry(c,70,.2,8);const m=mesh(g,M('#5d2bd1',.75),0,0,0,p);m.scale.y=.22;return m};
strap([[0,.55,-1.95],[-.25,.7,-2.7],[-1.7,.5,-3.6],[-3.6,.45,-3.2],[-5,.5,-5.2],[-4,.5,-9]],badge);strap([[0,1.1,-1.95],[.3,1.2,-2.8],[-.8,1.3,-4.1],[-2.6,1.2,-4.4],[-3.1,1,-6.2],[-2,.8,-9]],badge);
mesh(new T.TorusGeometry(.2,.045,10,24),metal,0,.2,-2.08,badge).rotation.x=PI/2;

/* TRESS-PSPS: a post, two arms that tilt together, a motor and a light sensor */
const solar=thing('solar','The solar panel',-2.35,5.55,0,5.4,3.6);
slab(4.7,3.1,.12,.15,M('#23333a',.9),solar);
const post=G(-.55,.12,0,solar);slab(.5,1.5,1.5,.06,M('#2aa5d8',.45,.2),post);
slab(.3,.5,.1,.03,plum,post,-.02,1.48,.35);
const mot=cyl(.17,.17,1.75,metal,0,1.6,0,post,20);mot.rotation.x=PI/2;
const cell=cv(512,640,(g,w,h)=>{g.fillStyle='#dfe3f2';g.fillRect(0,0,w,h);for(let i=0;i<6;i++)for(let j=0;j<8;j++){const l=g.createLinearGradient(i*85,j*80,i*85+80,j*80+80);l.addColorStop(0,'#15224f');l.addColorStop(1,'#0a1130');g.fillStyle=l;g.beginPath();g.roundRect(i*84+7,j*78.5+8,79,73,12);g.fill();g.fillStyle='#8b9bd055';g.fillRect(i*84+45,j*78.5+8,2,73)}});
const wings=[-1,1].map(s=>{const h=G(s*.14,1.72,0,post);slab(1.5,2.3,.07,.03,metal,h,s*.79,0,0);decal(1.42,2.22,cell,.02,h,s*.79,.073,0,{roughness:.18,metalness:.2,envMapIntensity:1.2});
[-.7,.7].forEach(z=>{const b=mesh(new T.BoxGeometry(1,.06,.08),metal,s*.45,-.16,z,h);b.rotation.z=s*.3});return h});
const sens=mesh(new T.SphereGeometry(.09,16,12),M('#7dff9e',.3,0,{emissive:'#3dff77',emissiveIntensity:1.2}),0,1.84,0,post);
const fx=G(1.62,.12,.35,solar);slab(.24,.7,.7,.03,dark,fx);const fxP=G(0,.82,0,fx);slab(1,1.5,.06,.02,metal,fxP);decal(.94,1.44,cell,.02,fxP,0,.062);fxP.rotation.z=.5;
let tilt=0,storm=false,fold=0;
function sunAt(ob){const a=ob.getWorldPosition(new T.Vector3());return Math.atan2(lamp.position.x-a.x,3.4)}
function pose(){wings.forEach((w,i)=>w.rotation.z=lerp(-tilt,i?-1.5:1.5,fold))}
function aim(){const a=clamp(sunAt(post),-.95,.95);if(storm)return;tween(.7,t=>{tilt=lerp(tilt,a,t);pose()},out,'aim');meter()}
function meter(){const m=$('#mt');if(!m)return;const a=storm?0:lampOn*Math.cos(sunAt(post)-clamp(sunAt(post),-.95,.95)),b=storm?0:lampOn*Math.max(0,Math.cos(sunAt(fx)+.5));[['mt',a],['mf',b]].forEach(([i,v])=>{$('#'+i).style.transform=`scaleX(${v})`;$('#'+i+'v').textContent=Math.round(v*100)+'%'})}

/* dice */
const FACES=[['Code','#1d3fae'],['Machines','#0f6b66'],['Art','#a8324f'],['Science','#5a22b8'],['Stage','#a35a08'],['People','#2b2440']];
const die=thing('dice','The die',.95,4.6,.3,2.6,2.6,{loose:1,noSheet:1,y:0}),dIn=G(0,.52,0,die);
{const g=new T.BoxGeometry(1.04,1.04,1.04,6,6,6),a=g.attributes.position,v=new T.Vector3();for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i);const q=v.clone().clampScalar(-.42,.42);v.sub(q);if(v.lengthSq())v.normalize().multiplyScalar(.1);v.add(q);a.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();
dIn.add(mesh(g,FACES.map(f=>M('#fff',.3,0,{map:cv(256,256,(c,w)=>{c.fillStyle=f[1];c.fillRect(0,0,w,w);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';fit(c,f[0],w/2,w/2,196,70,850)})}))))}
const UP=[[0,0,PI/2],[0,0,-PI/2],[0,0,0],[PI,0,0],[-PI/2,0,0],[PI/2,0,0]].map(e=>new T.Quaternion().setFromEuler(new T.Euler(...e)));

/* phone */
const ph=thing('phone','My phone',2.7,8.7,-.16,3.4,5.6);slab(2.2,4.5,.2,.32,M('#2b2536',.25,.9),ph);
const phT=cv(540,1140,(g,w,h)=>{const l=g.createLinearGradient(0,0,w,h);l.addColorStop(0,'#4b1fa3');l.addColorStop(1,'#12062e');g.fillStyle=l;g.fillRect(0,0,w,h);if(foil){g.globalAlpha=.45;g.drawImage(foil,0,0,w,h);g.globalAlpha=1}g.fillStyle='#fff';g.textAlign='center';font(g,150,800,'normal');const d=new Date;g.fillText(d.getHours()%12||12,w/2-105,300);g.fillText(':',w/2,290);g.fillText(String(d.getMinutes()).padStart(2,'0'),w/2+115,300);g.textAlign='left';
[['Message me','An app, a site, a model, a mat'],['Next skill','What should I learn?']].forEach((m,i)=>{g.fillStyle='#ffffff2e';g.beginPath();g.roundRect(32,620+i*180,w-64,150,34);g.fill();g.fillStyle='#fff';say(g,38,700);g.fillText(m[0],66,680+i*180);say(g,30,500);g.fillText(m[1],66,728+i*180)})});
decal(2.04,4.34,phT,.26,ph,0,.203,0,{roughness:.15,emissive:'#fff',emissiveMap:phT,emissiveIntensity:.55});

/* quiz buzzer */
const buz=thing('quiz','The quiz buzzer',-2.5,9.6,0,3.4,3.4);cyl(1.25,1.4,.5,dark,0,.25,0,buz);cyl(1.02,1.02,.12,metal,0,.54,0,buz);
const dome=mesh(new T.SphereGeometry(.86,40,20,0,PI*2,0,PI/2),M('#ff2d4d',.22,0,{emissive:'#ff1030',emissiveIntensity:.25}),0,.56,0,buz);dome.scale.y=.62;

/* laptop */
const lap=thing('laptop','The laptop',-9.6,-5.3,.1,7,7.4);slab(6,4.1,.2,.2,metal,lap,0,0,1.1);
decal(5.5,2,cv(1100,400,(g,w,h)=>{g.fillStyle='#a49db5';g.fillRect(0,0,w,h);g.fillStyle='#1b1528';for(let r=0;r<5;r++)for(let i=0;i<14;i++){if(r==4&&i>3&&i<9){if(i==4){g.beginPath();g.roundRect(4*78+6,r*79+6,5*78-8,68,10);g.fill()}continue}g.beginPath();g.roundRect(i*78+6,r*79+6,70,68,10);g.fill()}}),.06,lap,0,.203,.35);
decal(2,1.2,cv(8,8,g=>{g.fillStyle='#b5aec6';g.fillRect(0,0,8,8)}),.1,lap,0,.203,2.25,{roughness:.3,metalness:.6});
const scr=G(0,.2,-.95,lap);scr.rotation.x=.42;slab(6,4.1,.12,.2,metal,scr,0,0,-2.05);
const code=[['const ','castel',' = {'],['  learns: ','"fast"',','],['  hungry: ','true',','],['  noise: ','0',','],['  skills: ','[ ...many ]',','],['};'],[''],['while (','castel.hungry',') {'],['  learn(','next()',');'],['}']];
const scT=cv(1200,800,(g,w,h)=>{g.fillStyle='#0d0719';g.fillRect(0,0,w,h);g.font='600 50px ui-monospace,Menlo,Consolas,monospace';code.forEach((l,i)=>{let x=60;l.forEach((s,j)=>{g.fillStyle=j==1?AMB:'#cdbdf0';g.fillText(s,x,100+i*68);x+=g.measureText(s).width})})});
decal(5.7,3.8,scT,.1,scr,0,.123,-2.05,{roughness:.2,emissive:'#fff',emissiveMap:scT,emissiveIntensity:.75});

/* drawing tablet: a real canvas */
const tab=thing('art','The drawing tablet',-9.4,1.9,-.08,7,4.8);slab(6.4,4.2,.16,.25,dark,tab);
const artT=cv(1200,760);const ink={c:AMB,w:14};
function artReset(blank){const g=artT.g,w=1200,h=760;g.globalAlpha=1;g.shadowBlur=0;g.fillStyle='#150a2b';g.fillRect(0,0,w,h);if(!blank){let s=11;const R=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<46;i++){const x=R()*w,y=R()*h,a=R()*6,z=50+R()*150;g.fillStyle=['#5a22b8','#a855ff','#2b46d6','#e25bff','#26104f'][i%5];g.globalAlpha=.3+R()*.5;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*z,y+Math.sin(a)*z);g.lineTo(x+Math.cos(a+.7)*z*.7,y+Math.sin(a+.7)*z*.7);g.fill()}g.globalAlpha=1;g.strokeStyle=AMB;g.lineWidth=20;g.shadowColor='#ff8a2c';g.shadowBlur=60;g.beginPath();g.arc(780,340,190,0,7);g.stroke();g.shadowBlur=0;g.fillStyle='#fff';font(g,74,850);g.fillText('Draw on me',60,690)}artT.needsUpdate=true;dirty=true}artReset();
const artD=decal(5.5,3.48,artT,.05,tab,.2,.163,0,{roughness:.5,emissive:'#fff',emissiveMap:artT,emissiveIntensity:.4});
const pen=G(-2.2,.24,2.65,tab);{const a=cyl(.09,.09,2.8,white,0,0,0,pen,16);a.rotation.z=PI/2;const b=mesh(new T.ConeGeometry(.09,.3,16),dark,1.55,0,0,pen);b.rotation.z=-PI/2}

/* gears on an engineering drawing */
const eng=thing('gears','The gears',-8.6,7.9,.05,6.4,5.2);
decal(6,4.6,cv(1200,920,(g,w,h)=>{g.fillStyle='#2747b8';g.fillRect(0,0,w,h);g.strokeStyle='#ffffff2e';for(let i=0;i<w;i+=40){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.moveTo(0,i);g.lineTo(w,i);g.stroke()}g.strokeStyle='#ffffffcc';g.lineWidth=4;g.strokeRect(24,24,w-48,h-48);g.strokeRect(w-560,h-190,536,166);g.fillStyle='#fff';say(g,34,650);g.fillText('BS Mechanical Engineering',w-535,h-136);say(g,30,500);g.fillText('C. V. Noleal, batch 2025',w-535,h-90);g.fillText('DOST Scholar 2018',w-535,h-48);g.setLineDash([26,10,6,10]);g.lineWidth=2.5;g.beginPath();g.moveTo(70,420);g.lineTo(w-70,420);g.stroke()}),.03,eng,0,.012,0,{roughness:.9});
const mod=.115;function gear(N,m,x,z,hole){const r=mod*N/2,s=new T.Shape(),pt=[];for(let i=0;i<N;i++){const a=i/N*2*PI,p=2*PI/N;[[-.27,r-mod*1.1],[-.15,r+mod*.85],[.15,r+mod*.85],[.27,r-mod*1.1]].forEach(([f,q])=>pt.push([Math.cos(a+f*p)*q,Math.sin(a+f*p)*q]))}pt.forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));const H=(x,y,q)=>{const h=new T.Path();h.absarc(x,y,q,0,2*PI,true);s.holes.push(h)};H(0,0,.14);for(let i=0;i<hole;i++){const a=i/hole*2*PI;H(Math.cos(a)*r*.55,Math.sin(a)*r*.55,r*.19)}
const g=new T.ExtrudeGeometry(s,{depth:.26,bevelSize:.02,bevelThickness:.02,bevelSegments:1});g.rotateX(-PI/2);const o=G(x,.08,z,eng);mesh(g,m,0,0,0,o);cyl(.13,.13,.5,metal,0,.22,0,o,20);o.N=N;return o}
const gs=[gear(26,brass,-1.35,-.35,6)];{const add=(prev,N,m,th,h)=>{const d=mod*(prev.N+N)/2;const o=gear(N,m,prev.position.x+Math.cos(th)*d,prev.position.z-Math.sin(th)*d,h);o.prev=prev;o.th=th;gs.push(o)};add(gs[0],16,metal,.45,5);add(gs[1],12,M('#8f5bff',.35,.7),-.5,4)}
let spin=0,vel=0;function mesh2(){gs.forEach((g,i)=>{if(!i){g.rotation.y=spin;return}const a=g.prev.rotation.y,u=(g.th-a)*g.prev.N/(2*PI);g.rotation.y=g.th+PI-(.5-u)*2*PI/g.N})}mesh2();
ticks.add(dt=>{if(Math.abs(vel)<.02)return false;spin+=vel*dt;vel*=Math.exp(-dt*.55);mesh2();return true});

/* circuit board to repair */
const pcb=thing('board','The circuit board',-13,6.8,-.12,3.6,4.6);
slab(2.6,3.7,.09,.08,M('#0c5a45',.5),pcb);decal(2.5,3.6,cv(500,720,(g,w,h)=>{g.fillStyle='#0d6a51';g.fillRect(0,0,w,h);g.strokeStyle='#4fc79a';g.lineWidth=5;for(let i=0;i<13;i++){g.beginPath();g.moveTo(30+i*36,0);g.lineTo(30+i*36,150+i*14);g.lineTo(90+i*22,260+i*10);g.lineTo(90+i*22,h);g.stroke()}g.fillStyle='#e6c36a';for(let i=0;i<16;i++)g.fillRect(40+i*27,h-34,16,34)}),.06,pcb,0,.092,0,{roughness:.4});
slab(.9,.9,.12,.03,black,pcb,-.5,.09,-.9);[0,1,2].forEach(i=>cyl(.15,.15,.34,i%2?plum:metal,.65,.26,-1.35+i*.42,pcb,20));
slab(1.1,.7,.05,.02,dark,pcb,.2,.09,.75);const chip=G(1.95,.03,1.15,pcb);chip.rotation.y=.7;slab(.95,.56,.13,.03,black,chip);[-1,1].forEach(s=>{for(let i=0;i<5;i++)mesh(new T.BoxGeometry(.07,.05,.12),brass,-.36+i*.18,.05,s*.32,chip)});
const leds=[0,1,2].map(i=>mesh(new T.SphereGeometry(.08,14,10),M('#40202a',.4,0,{emissive:'#ff2040',emissiveIntensity:i?0:1.5}),-.95+i*.3,.13,1.35,pcb));let fixed=false;

/* clipboard and headset */
const clip=thing('shift','The shift plan',8.7,-5.9,-.07,5.4,5.8);slab(3.9,5.2,.12,.15,M('#6b4427',.7),clip);
decal(3.5,4.6,cv(700,920,(g,w,h)=>{g.fillStyle='#f6f2ff';g.fillRect(0,0,w,h);g.fillStyle='#1c1230';font(g,58,850);g.fillText('Shift plan',44,100);for(let i=0;i<9;i++){g.fillStyle='#e2d9f3';g.fillRect(44,150+i*80,w-88,54);g.fillStyle=['#7a3df0','#ff9d2e','#1d8f86'][i%3];g.fillRect(44+((i*53)%180),150+i*80,250+((i*37)%130),54)}}),.03,clip,0,.125,.15);
slab(1.3,.4,.2,.08,metal,clip,0,.1,-2.4);
const hs=G(2.55,.3,1.15,clip);hs.rotation.y=-.5;const band=mesh(new T.TorusGeometry(1.15,.1,12,40,PI),dark,0,0,0,hs);band.rotation.x=-PI/2;[-1,1].forEach(s=>{const c=cyl(.42,.42,.32,dark,s*1.15,0,.15,hs);c.rotation.z=PI/2;const k=cyl(.36,.4,.16,plum,s*.93,0,.15,hs);k.rotation.z=PI/2});
const boom=mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(-1.2,0,.4),new T.Vector3(-1.1,0,1.4),new T.Vector3(-.1,0,1.5)),20,.045,8),dark,0,0,0,hs);mesh(new T.SphereGeometry(.13,16,12),black,-.05,0,1.5,hs);

/* hard hat */
const hat=thing('safety','The hard hat',14,-5.6,.3,4.2,4.4),hIn=G(0,0,0,hat);{const y=M('#ffb21f',.32),d=mesh(new T.SphereGeometry(1.42,48,24,0,PI*2,0,PI/2),y,0,.12,0,hIn);d.scale.set(1,.82,1.16);const b=cyl(1.62,1.68,.1,y,0,.12,.1,hIn,56);b.scale.z=1.2;[-.42,0,.42].forEach(x=>{const r=mesh(new T.TorusGeometry(1.44,.09,10,40,PI),y,x,.12,0,hIn);r.rotation.y=PI/2;r.scale.set(1.14*Math.cos(x*.5),.84*Math.cos(x*.62),1)});
const l=slab(.95,.55,.06,.08,white,hIn,0,.7,1.6);l.rotation.x=1.05;const q=decal(.88,.48,cv(256,140,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#140826';g.textAlign='center';font(g,86,900);g.fillText('SO2',w/2,102)}),.05,hIn,0,.7,1.6);q.rotation.x=1.05;q.translateY(.064)}

/* microphone */
const mic=thing('mic','The microphone',7.9,.9,.62,5.6,4.4);const mI=G(0,.42,0,mic);{const b=cyl(.34,.2,3,dark,.7,0,0,mI);b.rotation.z=PI/2;const h=mesh(new T.SphereGeometry(.56,32,24),M('#a7a0b8',.45,.9,{wireframe:false}),-1.2,.05,0,mI);const w=mesh(new T.SphereGeometry(.575,26,20),new T.MeshBasicMaterial({color:'#2a2438',wireframe:true}),-1.2,.05,0,mI);w.castShadow=false;const r=cyl(.57,.57,.13,metal,-1.2,.05,0,mI);r.rotation.z=PI/2;
slab(.95,.95,.86,.05,M('#c02347',.5),mI,-.2,-.42,0);decal(.86,.86,cv(256,256,(g,w)=>{g.fillStyle='#c02347';g.fillRect(0,0,w,w);g.fillStyle='#fff';g.textAlign='center';fit(g,'NEWS',w/2,150,220,90,900)}),.04,mI,-.2,.445,0)}
const air=mesh(new T.SphereGeometry(.09,16,12),M('#3a0b14',.4,0,{emissive:'#ff2040',emissiveIntensity:0}),1.5,.3,0,mI);

/* medals */
const med=thing('awards','The medals',13.2,1.3,-.1,5,4.2),gold=M('#ffbf3f',.24,1,{envMapIntensity:1.3,emissive:'#ff9a1c',emissiveIntensity:0});
[['2021','#5d2bd1'],['2017','#c02347'],['2015','#1d6fae']].forEach((m,i)=>{const g=G((i-1)*1.5,.05+i*.02,(i%2)*.4,med);g.rotation.y=(1-i)*.12;[-1,1].forEach(s=>{const r=slab(.42,1.9,.04,.02,M(m[1],.8),g,s*.2,.02+(s>0?.04:0),-1.15);r.rotation.y=s*.2});cyl(.66,.66,.11,gold,0,.08,.3,g,48);const t=mesh(new T.TorusGeometry(.6,.05,10,48),gold,0,.14,.3,g);t.rotation.x=PI/2;
const d=decal(.95,.95,cv(256,256,(c,w)=>{c.fillStyle='#ffc85a';c.fillRect(0,0,w,w);c.fillStyle='#4a2a02';c.textAlign='center';font(c,88,900,'normal');c.fillText(m[0],w/2,156)}),.46,g,0,.142,.3,{roughness:.3,metalness:.35})});

/* fan: makes the typhoon */
const fan=thing('fan','The fan',8.2,6.2,0,4,4,{noSheet:1});cyl(1.15,1.3,.25,white,0,.12,.25,fan);const fH=G(0,1.15,0,fan);fH.rotation.x=.28;[[1.55,0],[1.55,.55],[1.05,.68],[.55,.72]].forEach(([r,y])=>{const t=mesh(new T.TorusGeometry(r,.045,8,56),white,0,y,0,fH);t.rotation.x=PI/2});for(let i=0;i<18;i++){const a=i/18*2*PI,b=mesh(new T.CylinderGeometry(.022,.022,1.36,6),white,Math.cos(a)*.9,.68,Math.sin(a)*.9,fH);b.rotation.z=PI/2;b.rotation.y=-a;b.rotation.order='YXZ';b.castShadow=false}
cyl(1.5,1.2,.5,M('#ddd5ee',.6,0,{side:T.DoubleSide}),0,-.2,0,fH);const bl=G(0,.3,0,fH);for(let i=0;i<4;i++){const s=new T.Shape();s.moveTo(.15,-.1);s.quadraticCurveTo(.8,-.75,1.4,-.35);s.quadraticCurveTo(1.45,.3,.15,.2);const b=mesh(new T.ShapeGeometry(s,10),M('#8f5bff',.35,0,{side:T.DoubleSide}),0,0,0,bl);b.rotation.set(-PI/2+.22,0,i*PI/2)}cyl(.25,.25,.2,plum,0,.02,0,bl);cyl(.27,.27,.06,plum,0,.76,0,fH);
let fanV=0;ticks.add(dt=>{fanV=lerp(fanV,storm?22:0,1-Math.exp(-dt*1.6));if(!storm&&fanV<.05)return false;bl.rotation.y-=fanV*dt;return true});

/* coffee */
const mug=thing('mug','The coffee',12.8,5.7,.6,3,3,{loose:1,noSheet:1,y:0});cyl(1.25,1.15,.1,M('#7a4b28',.7),0,.05,0,mug);mesh(new T.LatheGeometry([[0,.1],[.72,.1],[.82,.25],[.86,1.3],[.8,1.32],[.74,1.26],[.7,.3],[0,.24]].map(p=>new T.Vector2(...p)),48),M('#5d2bd1',.28),0,0,0,mug);const cof=cyl(.755,.755,.02,M('#3b1c0c',.12),0,1.14,0,mug);const hd=mesh(new T.TorusGeometry(.36,.09,12,28),M('#5d2bd1',.28),1.05,.75,0,mug);let sips=0;

/* the empty spot */
const slot=thing('next','The empty spot',10.5,10.1,0,5,3.6);const slotD=decal(4.4,2.7,cv(880,540,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle=AMB;g.lineWidth=7;g.setLineDash([32,22]);g.beginPath();g.roundRect(12,12,w-24,h-24,44);g.stroke();g.fillStyle=AMB;g.textAlign='center';fit(g,'Next skill',w/2,265,700,110,850);say(g,44,600);g.fillText('goes here',w/2,340)}),.2,slot,0,.015,0,{transparent:true,emissive:AMB,emissiveIntensity:.15});slotD.receiveShadow=false;
{const h=mesh(new T.PlaneGeometry(4.4,2.7),new T.MeshBasicMaterial({visible:false}),0,.02,0,slot);h.rotation.x=-PI/2;h.castShadow=false}

/* ---------- camera ---------- */
const view={x:0,z:0,d:30,t:.2},goal={x:0,z:0,d:30,t:.2},TILT=.2,LOW={solar:1.08,gears:.5,quiz:.6,shift:.3,safety:.6,mic:.45,board:.45,awards:.35,laptop:.32},tanH=Math.tan(15*PI/180);let W=1,H=1,open=null;
const wide=()=>W>=820;
function homeD(){const a=W/H;return clamp(Math.max(10.2/a,15.5)/2/tanH,20,58)}
function size(){W=innerWidth;H=innerHeight;ren.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();if(open)focus(open);else goal.d=homeD();dirty=true}
function place(){cam.position.set(view.x,view.d*Math.cos(view.t),view.z+view.d*Math.sin(view.t));cam.lookAt(view.x,0,view.z)}
const bound=()=>{goal.x=clamp(goal.x,-14,14);goal.z=clamp(goal.z,-9,11)};
function focus(id){goal.t=LOW[id]||TILT;const g=things[id].g,u=g.userData,r=$('#sheet').getBoundingClientRect(),fw=wide()?(W-r.left)/W:0,fh=wide()?0:r.height/H;
const vh=Math.max(u.h*1.18/(1-fh-(wide()?.1:.09)),u.w*1.12/((1-fw)*W/H));goal.d=clamp(vh/2/tanH,9,60);const top=wide()?.05:.07;goal.x=g.position.x+vh*W/H*fw/2;goal.z=g.position.z+vh*(fh-top)/2/Math.cos(goal.t)-(id==='solar'?1.1:0)}
function goHome(){goal.x=0;goal.z=.5;goal.d=homeD();goal.t=TILT;dirty=true}

/* ---------- sheet content ---------- */
const win=s=>`<p class="win">${s}</p>`,ln=(...a)=>`<div class="row">${a.map(([t,u],i)=>`<a class="b${i?'':' f'}" href="${u}"${/^http/.test(u)?' target="_blank" rel="noopener"':''}>${t}</a>`).join('')}</div>`;
const rec=a=>`<ul class="rec">${a.map(r=>`<li><b>${r[0]}</b><span>${r[1]}</span></li>`).join('')}</ul>`;
const mail='mailto:castelmei@gmail.com';
const S={
me:{t:'Castel V. Noleal',h:`<p class="low">I pick things up fast, so I pick up a lot of things.</p>${win('Team Lead Workforce Specialist, ePerformax Contact Centers Cebu')}<p>I’m also a developer, an engineer, an artist and a founder. I get hungry for a skill, learn it, then use it to build something real. Most of it comes easily. I just don’t make noise about it.</p><div class="row"><button class="b f" data-a="flip">Flip the badge</button><button class="b" data-go="phone">Contact me</button></div>`},
meiocg:{t:'MEIOCG',h:`<p class="low">A card game, taken a little seriously.</p>${win('Developer and founder')}<p>Meta Insider OCG covers the Yu-Gi-Oh! OCG scene in the Philippines: news, metagame reports, price checks and a national ranking system for community tournaments. I also built KodeX, its card and rulings app.</p>${ln(['Visit meiocg.org','https://meiocg.org'],['Open KodeX','https://kodex.meiocg.org'])}`},
instapped:{t:'instApped',h:`<p class="low">I build the thing that builds apps.</p>${win('Developer, instApped and the instApped web and app tool')}<p>It turns a website into an Android app with your own name and icon. It runs in the browser, and there is no code to write.</p>${ln(['Visit instapped.com','https://instapped.com'],['Open the app tool','https://create.instapped.com'])}`},
aster:{t:'Aster',h:`<p class="low">An AI that’s meant to feel like a diary.</p>${win('Developer, Aster artificial intelligence chat system')}<p>A place for your thoughts, emotions and imagination, with a fox as the lead character. It runs on Android.</p>`},
castelmei:{t:'CastelMei',h:`<p class="low">I make the mats people duel on.</p>${win('Official prize maker for MEIOCG’s national ranking system')}<p>My studio for custom card game accessories, formerly Pixelate Services. I design and produce playmats, sleeves and more for players, shops and tournaments.</p>${ln(['See the gallery','../#designs'],['DeviantArt','https://www.deviantart.com/castelmei'])}`},
cl:{t:'CL Marketing Solutions',h:`<p class="low">Making things is half of it. People still have to hear about them.</p>${win('Co-founder')}`},
solar:{t:'TRESS-PSPS',h:`<p class="low">We made a solar panel that follows the sun and hides from typhoons.</p>${win('Winner, National Competition for Environmental Research, 2021')}<p>Typhoon Resilient Self-Storing Phototropic Solar Panel System. I was head researcher on a team of five. Drag the lamp and watch both arms follow it. The panel on the right is fixed.</p><div class="meter"><div>Our panel<span><i id="mt"></i></span><b id="mtv"></b></div><div class="fx">Fixed panel<span><i id="mf"></i></span><b id="mfv"></b></div></div><p style="font-size:14.5px">How squarely each panel faces the lamp. In our study video, tracking stored as much as 35 to 40% more energy than most fixed systems.</p><div class="row"><button class="b f" data-a="storm">Send a typhoon</button><button class="b" data-a="day">Run a day</button></div><ul class="chain" aria-label="How it works"><li style="--n:0">Power</li><li style="--n:1">Circuit module</li><li style="--n:2">High-torque motor</li><li style="--n:3">Panel arm</li><li style="--n:4">Light sensor</li></ul><p style="font-size:14.5px">The sensor on the arm reports back, and the module corrects the angle.</p><p><a href="https://youtu.be/TjfhCJEIBrM" target="_blank" rel="noopener">Watch the project video</a></p>`,i(){meter();$('[data-a=storm]').textContent=storm?'Clear the sky':'Send a typhoon'}},
laptop:{t:'Software',h:`<p class="low">I entered a web development contest once.</p>${win('Top 3, TESDA Regional Skills Competition, Albay, 2017')}<p>Web development, software design and development. Try the terminal.</p><div class="term" id="term" role="log"></div><form class="f1" id="tf"><input id="ti" aria-label="Command" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="help"><button class="b f">Run</button></form><div class="row"><button class="b" data-c="skills">skills</button><button class="b" data-c="brag">brag</button><button class="b" data-c="hire">hire</button></div>`,i:term},
art:{t:'Digital art',h:`<p class="low">I draw a little. Your turn: draw on the tablet.</p>${win('Digital artist behind CastelMei')}<div class="row">${[[AMB,'Amber'],['#ff4f8b','Pink'],['#a855ff','Violet'],['#5fd4ff','Blue'],['#ffffff','White']].map(([c,n])=>`<button class="sw" style="background-color:${c}" data-ink="${c}" aria-label="${n}" aria-pressed="${ink.c==c}"></button>`).join('')}</div><div class="row"><button class="b f" data-a="clear">Clear</button><button class="b" data-a="save">Save drawing</button></div>${''}<p><a href="https://www.deviantart.com/castelmei" target="_blank" rel="noopener">See my art on DeviantArt</a></p>`},
gears:{t:'Engineering',h:`<p class="low">I like knowing how things move. Swipe a gear.</p>${win('BS Mechanical Engineering, batch 2025. DOST Scholar 2018')}<p>I model parts in CAD and manufacture them. These three gears really mesh, so turning one turns them all.</p><div class="row"><button class="b f" data-a="spin">Spin it hard</button></div>`},
board:{t:'Hardware',h:`<p class="low">I’d rather fix it than replace it.</p>${win('Computer and mobile hardware servicing, basic level')}<p id="bd"></p><div class="row"><button class="b f" data-a="fix"></button></div>`,i(){$('#bd').textContent=fixed?'All lights are green. That was the loose chip.':'This board is down. One chip has come loose.';$('[data-a=fix]').textContent=fixed?'Break it again':'Seat the chip'}},
shift:{t:'Workforce',h:`<p class="low">I get the right people on at the right time.</p>${win('Team Lead Workforce Specialist, ePerformax Contact Centers Cebu')}<p id="wf"></p><div class="shift" id="sh"></div>`,i:shift},
safety:{t:'Safety',h:`<p class="low">Everyone goes home in one piece. That’s the plan.</p>${win('Certified Safety Officer 2')}<div class="row"><button class="b f" data-a="hat">Spin the hat</button></div>`},
mic:{t:'On air',h:`<p class="low">I read the news at school.</p>${win('Top 2 news anchor, and division representative for Filipino broadcasting')}${rec([['Top 1','Consistently, in English declamation and reading, as junior high school representative'],['Ang Sinag','Former news anchor for the official publication of Marcial O. Rañola Memorial School'],['GCT','English Language Certification']])}<p id="bul" role="status"></p><div class="row"><button class="b f" data-a="news">Hear the news</button></div>`},
awards:{t:'Awards',h:`<p class="low">I kept a few of these.</p>${rec([['2021','<strong>Winner</strong>, National Competition for Environmental Research'],['2017','<strong>Top 3</strong>, TESDA Regional Skills Competition, Albay. Web development and programming'],['2015','<strong>Researcher of the Year</strong>, third year junior high school'],['2018','DOST Scholar'],['2012–16','Science quizzer']])}<p>There are more. I didn’t want to crowd the desk.</p>`},
quiz:{t:'Science quiz',h:`<p class="low">I did science quizzes from 2012 to 2016. Five questions, ten seconds each.</p><div id="qz"><div class="row"><button class="b f" data-a="quiz">Start</button></div></div>`},
phone:{t:'Contact me',h:`<p class="low">An app, a website, a 3D model or a playmat. Tell me what you have in mind.</p>${ln(['Email me',mail],['GitHub','https://github.com/castelnoleal'],['Facebook','https://www.facebook.com/PixelateOfficial'],['DeviantArt','https://www.deviantart.com/castelmei'])}<p>castelmei@gmail.com</p>`},
next:{t:'The next one',h:`<p class="low">I always leave room for one more skill. What should I learn next?</p><form class="f1" id="nf"><input id="ni" aria-label="A skill to learn" placeholder="Welding, Japanese, piano"><button class="b f">Send</button></form><p>This opens an email to me.</p>`,i(){$('#nf').onsubmit=e=>{e.preventDefault();const v=$('#ni').value.trim();if(v)location.href=mail+'?subject='+encodeURIComponent('Learn this next: '+v)}}},
set:{t:'When I take it seriously',h:`<p class="low">I play to win. The competition usually finds out late.</p>${rec([['Winner','National Competition for Environmental Research, 2021'],['Top 3','TESDA Regional Skills Competition, 2017'],['Top 1','English declamation and reading, consistently'],['Best','Researcher of the Year, 2015']])}<p>Then I turn the card back over.</p><div class="row"><button class="b f" data-a="calm">Back to low-key</button></div>`}
};
const order=['me','set','meiocg','instapped','aster','castelmei','cl','solar','laptop','art','gears','board','shift','safety','mic','awards','quiz','phone','next'];
const seen=new Set();try{JSON.parse(localStorage.deskSeen||'[]').forEach(i=>order.includes(i)&&seen.add(i))}catch(e){}
const items=$('#items');order.forEach(id=>{const l=document.createElement('li'),b=document.createElement('button');b.textContent=things[id].name;b.dataset.id=id;b.onclick=()=>{menu(false);act(id)};l.append(b);items.append(l)});
function count(){$('#count').textContent=`${seen.size} of ${order.length} found`;items.querySelectorAll('button').forEach(b=>b.classList.toggle('seen',seen.has(b.dataset.id)))}count();
function menu(o){$('#list').hidden=!o;$('#listBtn').setAttribute('aria-expanded',o)}
let ht;function hint(s,ms=4200){const h=$('#hint');h.textContent=s;h.classList.add('on');clearTimeout(ht);ht=setTimeout(()=>h.classList.remove('on'),ms)}

let lifted=null;
function lift(id){const u=things[id].g.userData;if(!u.card)return;lifted=u.in;to(u.in,{'position.y':1.1,'rotation.x':.2},.45,back)}
function drop(){if(lifted){to(lifted,{'position.y':.02,'rotation.x':0},.4);lifted=null}}
function show(id){drop();stopQuiz();if(open==='mic'&&id!=='mic')hush();open=id;const s=S[id];$('#body').innerHTML=`<h2 id="sheetT">${s.t}</h2>${s.h}`;const e=$('#sheet');e.hidden=true;void e.offsetWidth;e.hidden=false;e.scrollTop=0;$('#hint').classList.remove('on');s.i&&s.i();focus(id);lift(id);dirty=true;
const first=!seen.has(id);seen.add(id);try{localStorage.deskSeen=JSON.stringify([...seen])}catch(e){}count();if(first&&seen.size===order.length)setTimeout(()=>hint('That’s everything on the desk. For now.',6000),900);history.replaceState(null,'','#'+id);e.focus({preventScroll:true})}
function close(){if(!open)return;drop();stopQuiz();hush();$('#sheet').hidden=true;goal.d=homeD();goal.t=TILT;open=null;bound();history.replaceState(null,'',location.pathname+location.search);dirty=true}

/* ---------- actions ---------- */
const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
let flipped=false;function flip(){flipped=!flipped;const r=bIn.rotation.z,g=flipped?PI:0;tween(.7,t=>{bIn.rotation.z=lerp(r,g,t);bIn.position.y=.12+Math.sin(t*PI)*1.9},inout,bIn)}
let serious=false;
function setMode(v){if(v===serious)return;serious=v;buzz(v?[20,40,60]:12);const u=setC.userData.in,r=u.rotation.z;tween(.8,t=>{u.rotation.z=lerp(r,v?0:PI,t);u.position.y=lerp(v?.055:.02,v?.02:.055,t)+Math.sin(t*PI)*1.7},inout,u);
const f=[hemi.intensity,spot.intensity,pA.intensity,matD.material.emissiveIntensity,gold.emissiveIntensity,ringM.emissiveIntensity],g=v?[.4,1.7,130,1.15,.5,2.6]:[1.25,3.1*lampOn,0,.12,0,3.2*lampOn],c0=deskM.color.clone(),c1=new T.Color(v?'#a878d8':'#ffffff');
tween(1.1,t=>{hemi.intensity=lerp(f[0],g[0],t);spot.intensity=lerp(f[1],g[1],t);pA.intensity=pB.intensity=lerp(f[2],g[2],t);matD.material.emissiveIntensity=lerp(f[3],g[3],t);gold.emissiveIntensity=lerp(f[4],g[4],t);ringM.emissiveIntensity=lerp(f[5],g[5],t);deskM.color.lerpColors(c0,c1,t)},v?back:out,'mode');
if(v&&!still)tween(.5,t=>{shake=(1-t)*.16;if(t>=1)shake=0},x=>x,'shake')}
let shake=0;
function setStorm(v){storm=v;const f=fold,b=$('[data-a=storm]');if(b)b.textContent=v?'Clear the sky':'Send a typhoon';meter();
tween(1.5,t=>{fold=lerp(f,v?1:0,t);pose()},inout,'fold').then(()=>{if(!storm)aim()});
const s0=spot.intensity;tween(1,t=>spot.intensity=lerp(s0,(v?1.3:serious?1.7:3.1)*lampOn,t),out,'mode2');
if(v){hint(open==='solar'?'Both panels fold against the post.':'Typhoon. The solar panel is taking cover.');Object.values(things).forEach(({g},i)=>{const u=g.userData;if(!u.card&&u.id!=='set')return;const x=g.position.x,z=g.position.z,r=g.rotation.y,a=-2.6+((i*1.7)%2.4)-1.2,d=1.2+(i*1.3)%2.2,nx=clamp(x+Math.cos(a)*d,-4.4,4.4),nz=clamp(z+Math.sin(a)*d*.8,-9.5,8),k=u.y;tween(1.4+i*.07,t=>{g.position.set(lerp(x,nx,t),k+Math.sin(t*PI)*2.4,lerp(z,nz,t));g.rotation.y=lerp(r,r+2.2+i,t);g.rotation.z=Math.sin(t*PI)*1.3},out,g).then(()=>g.position.y=k+.03)})}
else tidy()}
function tidy(){Object.values(things).forEach(({g})=>{const u=g.userData;if(!u.loose||u.id==='lamp')return;const [x,z,r]=u.home,a=g.position.clone(),b=g.rotation.y%(PI*2),k=u.y||0;if(Math.hypot(a.x-x,a.z-z)<.02)return;tween(.9,t=>{g.position.set(lerp(a.x,x,t),k+Math.sin(t*PI)*.9,lerp(a.z,z,t));g.rotation.y=lerp(b,r,t);g.rotation.z=0},inout,g)})}
function day(){if(storm)setStorm(false);const [hx,hz]=lamp.userData.home,x=lamp.position.x,z=lamp.position.z,cx=solar.position.x;const mv=(d,a,b,c,e,f)=>tween(d,t=>{lamp.position.set(lerp(a,b,t),0,lerp(c,e,t));light()},f||(x=>x),lamp);
mv(.8,x,cx-4.8,z,2.9,inout).then(()=>mv(4.5,cx-4.8,cx+5.2,2.9,2.9)).then(()=>mv(1,cx+5.2,hx,2.9,hz,inout))}
const LINES=['Web development. Software design and development.','CAD modelling, manufacturing, and a mechanical engineering degree.','Digital art, printed on mats people duel on.','Science quizzes, and an award-winning solar panel.','News anchoring and English declamation.','Team lead, founder, co-founder.'];
let rolling=false;function roll(dx=0,dz=0){if(rolling)return;rolling=true;buzz(10);const n=Math.floor(Math.random()*6),g=die,x=g.position.x,z=g.position.z,nx=clamp(x+(dx||(Math.random()-.5)*2.4),-3.6,4),nz=clamp(z+(dz||(Math.random()-.5)*1.4),3.6,7.4),q0=dIn.quaternion.clone(),yaw=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),(Math.random()-.5)*.5-g.rotation.y),q1=yaw.multiply(UP[n]),ax=new T.Vector3(Math.random()-.5,.3,Math.random()-.5).normalize(),sp=new T.Quaternion();
/* the last face is turned so its word reads left to right */
const best=[0,1,2,3].map(k=>{const q=q1.clone().premultiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),k*PI/2));const u=[[0,1,0],[0,1,0],[0,0,-1],[0,0,1],[0,1,0],[0,1,0]][n];return[new T.Vector3(...u).applyQuaternion(q).applyAxisAngle(new T.Vector3(0,1,0),g.rotation.y).z,q]}).sort((a,b)=>a[0]-b[0])[0][1];
tween(1.15,t=>{g.position.set(lerp(x,nx,t),Math.abs(Math.sin(t*PI*2.5))*2.6*(1-t),lerp(z,nz,t));sp.setFromAxisAngle(ax,(1-t)*14);dIn.quaternion.copy(q0).slerp(best,t).premultiply(sp)},x=>1-Math.pow(1-x,2),g).then(()=>{rolling=false;hint(`${FACES[n][0]}: ${LINES[n]}`,5000)})}
function setFix(v){fixed=v;const o=v?[.2,.13,.75,0]:[1.95,.03,1.15,.7],p=chip.position.clone(),r=chip.rotation.y;buzz(10);tween(.7,t=>{chip.position.set(lerp(p.x,o[0],t),lerp(p.y,o[1],t)+Math.sin(t*PI)*.9,lerp(p.z,o[2],t));chip.rotation.y=lerp(r,o[3],t)},inout,chip).then(()=>{leds.forEach((l,i)=>setTimeout(()=>{l.material.emissive.set(fixed?'#2dff7a':'#ff2040');l.material.emissiveIntensity=fixed||!i?1.8:0;dirty=true},v?i*160:0))});S.board.i&&$('#bd')&&S.board.i()}
function hush(){try{speechSynthesis.cancel()}catch(e){}air.material.emissiveIntensity=0;dirty=true}
function news(){const s='This just in. A team lead in Cebu has quietly picked up another skill. Sources say he is already good at it. He had no comment.';$('#bul').textContent=s;air.material.emissiveIntensity=3;dirty=true;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s);u.lang='en-US';u.rate=.98;u.onend=hush;speechSynthesis.speak(u)}catch(e){}}
function sip(){sips=(sips+1)%5;const y=cof.position.y;tween(.5,t=>{cof.position.y=lerp(y,sips==4?.27:1.14-sips*.22,t);mug.rotation.z=Math.sin(t*PI)*.12},out,cof);hint(['Refilled. Back to work.','Still warm.','Half of my personality.','Nearly out.','Empty. One more tap refills it.'][sips])}
const CMD={help:'skills  work  brag  hire  coffee  clear',skills:'web, software, CAD, manufacturing, art,\nhardware, safety, news, workforce\n...still installing',work:'MEIOCG, KodeX, instApped, Aster,\nCastelMei, CL Marketing Solutions',brag:'Error: not in the habit.\nTry flipping the face-down card.',hire:'castelmei@gmail.com',coffee:'Delivered to the desk.','sudo brag':'Fine. Winner 2021. Top 3 2017.\nPlease don’t tell anyone.'};
function term(){const o=$('#term'),run=c=>{c=c.trim().toLowerCase();if(!c)return;if(c==='clear'){o.textContent='';return}const l=document.createElement('div'),p=document.createElement('i');p.textContent='> '+c;l.append(p,'\n'+(CMD[c]||`I don’t know “${c}” yet. Give me a day.`));o.append(l);o.scrollTop=1e5};o.textContent='Type help, or tap a command.';$('#tf').onsubmit=e=>{e.preventDefault();run($('#ti').value);$('#ti').value=''};document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>run(b.dataset.c))}
function shift(){let need=[3,6,9,7,5],have=[4,4,4,4,4],pool=30,stage=0;const hr=['9 AM','11 AM','1 PM','3 PM','5 PM'],o=$('#sh');
const draw=()=>{const left=pool-have.reduce((a,b)=>a+b),ok=need.every((n,i)=>have[i]>=n);o.innerHTML=hr.map((h,i)=>`<div><span>${h}</span><button data-i="${i}" data-d="-1" aria-label="Fewer at ${h}">−</button><span class="barx" role="img" aria-label="${have[i]} of ${need[i]} needed"><i class="${have[i]>=need[i]?'ok':''}" style="transform:scaleX(${Math.min(1,have[i]/12)})"></i><em style="left:${need[i]/12*100}%"></em></span><button data-i="${i}" data-d="1" aria-label="More at ${h}">+</button></div>`).join('')+`<p>${left} agents left to place.</p>`;
$('#wf').textContent=ok&&stage?'Covered, even with two people out. That’s my normal Tuesday.':ok?'Covered. Now two agents called in sick and 3 PM got busy.':stage?'Two out, and 3 PM is busy. Fix it: reach every white line.':'Your turn. Place 30 agents so every bar reaches its white line.';
if(ok&&!stage){stage=1;setTimeout(()=>{if(!$('#sh'))return;need=[3,5,7,9,4];pool=28;have[2]=Math.max(0,have[2]-1);have[1]=Math.max(0,have[1]-1);draw()},2200)}};
o.onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,d=+b.dataset.d;if(d>0&&have.reduce((a,b)=>a+b)>=pool)return;have[i]=clamp(have[i]+d,0,12);draw();const n=o.querySelector(`[data-i="${i}"][data-d="${d}"]`);n&&n.focus()};draw()}
const Q=[['Which planet spins on its side?','Uranus','Mars','Venus'],['What gas do plants take in for photosynthesis?','Carbon dioxide','Oxygen','Nitrogen'],['What is the SI unit of force?','Newton','Joule','Pascal'],['Which element has the symbol Fe?','Iron','Fluorine','Lead'],['What part of the cell makes most of its energy?','Mitochondria','Nucleus','Ribosome'],['What is the hardest natural mineral?','Diamond','Quartz','Topaz'],['Growing toward light is called what?','Phototropism','Geotropism','Osmosis'],['Which blood cells carry oxygen?','Red cells','White cells','Platelets'],['What does a barometer measure?','Air pressure','Wind speed','Humidity'],['Which metal is liquid at room temperature?','Mercury','Tin','Zinc']];
let qt=null;function stopQuiz(){clearTimeout(qt);qt=null}
function quiz(){const set=[...Q].sort(()=>Math.random()-.5).slice(0,5);let n=0,sc=0;const ask=()=>{const z=$('#qz');if(!z)return;if(n===5){z.innerHTML=`<p class="win">${sc} of 5</p><p>${sc===5?'Perfect. We should be on the same team.':sc>2?'Not bad. Again?':'The buzzer is still warm. Try again.'}</p><div class="row"><button class="b f" data-a="quiz">Play again</button></div>`;return}
const q=set[n],a=q.slice(1).sort(()=>Math.random()-.5);z.innerHTML=`<p class="low" style="margin-top:16px">${n+1}. ${q[0]}</p><div class="time"></div><div class="opts">${a.map(x=>`<button>${x}</button>`).join('')}</div>`;const bar=z.querySelector('.time');bar.animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],{duration:10000,fill:'forwards'});
const done=b=>{stopQuiz();press();bar.getAnimations().forEach(x=>x.pause());z.querySelectorAll('.opts button').forEach(x=>{x.disabled=true;if(x.textContent===q[1])x.className='r'});if(b&&b.textContent===q[1])sc++;else if(b)b.className='w';n++;qt=setTimeout(ask,1300)};z.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>done(b));qt=setTimeout(()=>done(null),10000);if(open)focus(open)};ask()}
function press(){buzz(15);tween(.35,t=>{dome.scale.y=.62-Math.sin(t*PI)*.3;dome.material.emissiveIntensity=.25+Math.sin(t*PI)*2},out,dome)}
function lampSwitch(){lampOn=lampOn?0:1;const a=spot.intensity,b=ringM.emissiveIntensity,g=glow.material.opacity;tween(.3,t=>{spot.intensity=lerp(a,lampOn*(serious?1.7:3.1),t);disc.material.emissiveIntensity=lampOn*.55;ringM.emissiveIntensity=lerp(b,lampOn*1.9+.05,t);glow.material.opacity=lerp(g,lampOn*.3,t)},out,'mode');meter();hint(lampOn?'Drag the lamp. The solar panel follows it.':'Lights off. Tap again to turn it on.')}
const A={flip,storm:()=>setStorm(!storm),day,spin(){vel+=14;dirty=true},fix:()=>setFix(!fixed),hat(){const r=hIn.rotation.y;tween(1.6,t=>{hIn.rotation.y=r+t*PI*4;hIn.position.y=Math.sin(Math.min(1,t*1.2)*PI)*.7},out,hIn)},news,quiz,clear:()=>artReset(true),save(){const a=document.createElement('a');a.download='drawn-on-castels-desk.png';a.href=artT.c.toDataURL('image/png');a.click()},calm(){setMode(false);close()}};
$('#body').addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-go],[data-ink]');if(!b)return;const d=b.dataset;if(d.a)A[d.a]();if(d.go)act(d.go);if(d.ink){ink.c=d.ink;document.querySelectorAll('.sw').forEach(s=>s.setAttribute('aria-pressed',s===b))}});
function act(id){buzz(8);if(id==='lamp')return lampSwitch();if(id==='dice')return roll();if(id==='fan')return setStorm(!storm);if(id==='mug')return sip();
if(id==='set'){setMode(!serious);if(serious)setTimeout(()=>serious&&show('set'),still?0:650);else close();return}
const again=open===id;if(!again)show(id);if(id==='me'&&again)flip();if(id==='quiz')press();if(id==='safety')A.hat();if(id==='gears'){vel+=5;dirty=true}if(id==='board'&&again)A.fix();if(id==='solar'&&again)setStorm(!storm)}

/* ---------- pointer ---------- */
const ray=new T.Raycaster(),nd=new T.Vector2(),ground=new T.Plane(new T.Vector3(0,1,0),0),pt=new T.Vector3(),ptr=new Map();
function cast(x,y){nd.set(x/W*2-1,1-y/H*2);ray.setFromCamera(nd,cam)}
function pick(x,y){cast(x,y);const r=ray.intersectObjects(hits,true).find(h=>!h.object.isSprite);return r&&{o:root(r.object),r}}
const onDesk=(x,y)=>{cast(x,y);return ray.ray.intersectPlane(ground,pt)?pt.clone():null};
let dr=null,vx=0,vz=0,pin=0;
function strokeAt(x,y,start){cast(x,y);const h=ray.intersectObject(artD)[0];if(!h)return dr.uv=null;const X=h.uv.x*1200,Y=(1-h.uv.y)*760,g=artT.g,p=dr.uv||[X,Y];g.strokeStyle=ink.c;g.lineWidth=ink.w;g.lineCap='round';g.shadowColor=ink.c;g.shadowBlur=16;g.beginPath();g.moveTo(...p);g.lineTo(X+.1,Y);g.stroke();g.shadowBlur=0;dr.uv=[X,Y];artT.needsUpdate=true;const l=tab.worldToLocal(h.point.clone());pen.position.set(l.x-1.55*.8,.75,l.z+1);dirty=true}
canvas.addEventListener('pointerdown',e=>{menu(false);ptr.set(e.pointerId,[e.clientX,e.clientY]);try{canvas.setPointerCapture(e.pointerId)}catch(_){}
if(ptr.size===2){const [a,b]=[...ptr.values()];pin=Math.hypot(a[0]-b[0],a[1]-b[1]);if(dr)dr.moved=true;dr=null;return}if(ptr.size>2)return;
const k=pick(e.clientX,e.clientY),g=k&&k.o;vx=vz=0;dr={x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,g,t:performance.now(),moved:false,mode:'pan',from:onDesk(e.clientX,e.clientY)};
if(g){const id=g.userData.id;if(id==='art'&&open==='art'&&k.r.object===artD){dr.mode='draw';dr.moved=true;strokeAt(e.clientX,e.clientY)}else if(id==='gears'&&open==='gears')dr.mode='gear';else if(g.userData.loose&&!rolling){dr.mode='item';dr.off=g.position.clone().sub(dr.from)}}canvas.classList.add('grab')});
canvas.addEventListener('pointermove',e=>{const old=ptr.get(e.pointerId);if(!old){if(e.pointerType==='mouse')canvas.classList.toggle('over',!!pick(e.clientX,e.clientY));return}ptr.set(e.pointerId,[e.clientX,e.clientY]);
if(ptr.size===2){const [a,b]=[...ptr.values()],n=Math.hypot(a[0]-b[0],a[1]-b[1]);if(n>10)goal.d=view.d=clamp(view.d*pin/n,9,60);pin=n;dirty=true;return}
if(!dr)return;const dx=e.clientX-dr.lx,dy=e.clientY-dr.ly;if(!dr.moved&&Math.hypot(e.clientX-dr.x,e.clientY-dr.y)<8)return;if(!dr.moved&&dr.mode==='item'){drop();buzz(6)}dr.moved=true;dr.lx=e.clientX;dr.ly=e.clientY;const u=2*view.d*tanH/H;
if(dr.mode==='draw')strokeAt(e.clientX,e.clientY);
else if(dr.mode==='gear'){const p=onDesk(e.clientX,e.clientY),c=gs[0].getWorldPosition(new T.Vector3()),a=Math.atan2(-(p.z-c.z),p.x-c.x);if(dr.a!==undefined){let d=a-dr.a;if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;spin+=d;mesh2();const now=performance.now();vel=lerp(vel,clamp(d/Math.max(.008,(now-dr.at)/1000),-22,22),.4)}dr.a=a;dr.at=performance.now()}
else if(dr.mode==='item'){const p=onDesk(e.clientX,e.clientY);if(!p)return;const g=dr.g,q=g.userData;for(const o of tw)if(o.key===g)tw.delete(o);dr.vx=p.x+dr.off.x-g.position.x;dr.vz=p.z+dr.off.z-g.position.z;g.position.x=clamp(p.x+dr.off.x,-16,16);g.position.z=clamp(p.z+dr.off.z,-12,13);if(q.id!=='lamp')g.position.y=(q.y||0)+.45;else light()}
else{goal.x-=dx*u;goal.z-=dy*u;vx=-dx*u;vz=-dy*u;bound();view.x=goal.x;view.z=goal.z}dirty=true});
function up(e){if(!ptr.delete(e.pointerId))return;canvas.classList.remove('grab');const d=dr;dr=null;if(!d)return;if(!d.moved&&e.type==='pointerup'){if(d.g)act(d.g.userData.id);else if(open)close();return}
if(d.mode==='item'){const g=d.g,q=g.userData;if(q.id==='dice'){g.position.y=0;roll((d.vx||0)*3,(d.vz||0)*3)}else if(q.id!=='lamp'){const y=g.position.y;tween(.25,t=>g.position.y=lerp(y,(q.y||0)+(q.card?.02:0),t),out,g)}}else if(d.mode==='pan'&&!still&&performance.now()-d.t>30){goal.x+=vx*9;goal.z+=vz*9;bound()}dirty=true}
canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
canvas.addEventListener('wheel',e=>{e.preventDefault();if(e.ctrlKey||!e.shiftKey&&Math.abs(e.deltaX)<Math.abs(e.deltaY))goal.d=clamp(goal.d*Math.exp(e.deltaY*.0012),9,60);else{goal.x+=(e.deltaX||e.deltaY)*.012;bound()}dirty=true},{passive:false});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#list').hidden)menu(false);else close()}if(/INPUT|TEXTAREA/.test(document.activeElement.tagName)||!$('#list').hidden)return;const k={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]}[e.key];if(k&&!open){goal.x+=k[0];goal.z+=k[1];bound();dirty=true}});
$('#x').onclick=close;$('#homeBtn').onclick=()=>{close();goHome();if(storm)setStorm(false);else tidy();const [x,z]=lamp.userData.home,p=lamp.position.clone();if(Math.hypot(p.x-x,p.z-z)>.05)tween(.9,t=>{lamp.position.set(lerp(p.x,x,t),0,lerp(p.z,z,t));light()},inout,lamp)};$('#listBtn').onclick=()=>menu($('#list').hidden);
addEventListener('resize',size);

/* ---------- loop: draws only when something changes ---------- */
let last=0;function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;let live=dirty;dirty=false;
for(const o of [...tw]){if(!tw.has(o))continue;o.t=Math.min(1,o.t+dt/o.d);o.fn(o.ease(o.t));live=true;if(o.t>=1){tw.delete(o);o.r()}}
for(const f of ticks)if(f(dt))live=true;
const k=still?1:1-Math.exp(-dt*6.5);for(const a of['x','z','d','t']){const d=goal[a]-view[a];if(Math.abs(d)>.002){view[a]+=d*k;live=true}else view[a]=goal[a]}
if(!live||document.hidden)return;place();if(shake){cam.position.x+=(Math.random()-.5)*shake*2;cam.position.z+=(Math.random()-.5)*shake*2}ren.render(scene,cam)}
size();goHome();light();view.x=0;view.z=-1.5;view.d=still?goal.d:goal.d*.5;place();ren.render(scene,cam);requestAnimationFrame(frame);
$('#load').classList.add('gone');setTimeout(()=>$('#load').remove(),700);
const h0=location.hash.slice(1);if(S[h0]&&h0!=='set')setTimeout(()=>show(h0),still?0:500);else setTimeout(()=>hint('Drag to explore. Tap anything. Try moving the lamp.',7000),900);
