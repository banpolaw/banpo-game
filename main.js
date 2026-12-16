import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {DOCS,DOC_CAT_LIST,BASES,ITEMS,ITEM_LIST,THEME,RAR,CATS,registerBase} from './data.js';
import {makeDaiso} from './daiso.js';
import {makeTown} from './town.js';
import {STORY,DAILY,QUIZ} from './quest.js';
import {makeWard,lookOf} from './wardrobe.js';
const DAISO=makeDaiso(THREE,(c,o)=>M(c,o),(...a)=>labelTex(...a));DAISO.L.forEach(registerBase);ITEM_LIST.forEach(i=>i.price*=1000);
import {makeGen,NEEDS} from './gen.js';
const $=id=>document.getElementById(id);
const pick=a=>a[Math.floor(Math.random()*a.length)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const TS=0.8,WH=1.5,R90=Math.PI/2;
const DOC=Object.fromEntries(DOCS.map(d=>[d.id,d]));
const SIZES=[[6,0,1],[7,2000000,3],[8,5000000,5],[9,10000000,8],[10,20000000,11],[11,35000000,15],[12,50000000,20]];
const lvNeed=L=>Math.round(80+60*Math.pow(L-1,1.5));
const TITLES=['개업 새내기','동네 사무소','입소문 사무소','서초 단골 사무소','교대역 명소','서초 명문','강남 3대 사무소','대한민국 대표','전설의 사무소','법조계의 별','우주 최강 사무소'];
const titleOf=L=>TITLES[Math.min(TITLES.length-1,Math.floor((L-1)/4))];
const MAXDESK=6;
const PLAYER=window.PLAYER||{id:'ljh',name:'이재현'};
const won=n=>{n=Math.round(n);const a=Math.abs(n),sg=n<0?'-':'';if(a>=1e8){const e=Math.floor(a/1e8),m=Math.round(a%1e8/1e4);return sg+e+'억'+(m?' '+m.toLocaleString()+'만':'')+'원'}if(a>=1e4){const m=Math.floor(a/1e4),r=a%1e4;return sg+m.toLocaleString()+'만'+(r?' '+r.toLocaleString():'')+'원'}return sg+a.toLocaleString()+'원'};
const KIND={phone:{n:'전화상담',amt:20000,ic:'📞'},visit:{n:'방문상담',amt:100000,ic:'🤝'},contract:{n:'수임계약',amt:3300000,ic:'✍️'},etc:{n:'기타 수입',amt:0,ic:'💰'}};

/* ================= 저장 ================= */
const KEY='ilove_banpo3d_v3_'+PLAYER.id;let uid=1,S;
function fresh(){uid=1;const it=(k,i,j,r=0)=>({id:uid++,k,i,j,r});const s={lv:1,exp:0,coins:0,tickets:3,ledger:[],served:0,fee:0,N:6,
 items:[it('rugRound',2,3),it('desk',1,0),it('desk',3,0),it('cabinet',5,0),it('bookcaseOpen',0,1,1),it('bookcaseOpen',0,2,1),it('plantSmall1',4,0),it('tableRound',2,3),it('chairModernCushion',1,3),it('chairModernCushion',3,3),it('tableCoffee',4,5),it('loungeSofa',5,5),it('pottedPlant',5,2),it('lampRoundFloor',0,4),it('cat',2,5)],
 walls:[{id:uid++,k:'wwin',side:'R',p:2},{id:uid++,k:'wwin',side:'R',p:4},{id:uid++,k:'wlogo',side:'L',p:3},{id:uid++,k:'wclock',side:'R',p:0}],
 stock:{},prod:{},cnt:{},made:{},quests:[],help:0,inv:{},seen:{},dexR:0,boxes:0,free:''};
 [...s.items,...s.walls].forEach(t=>s.seen[t.k]=1);return s}
function save(){if(VISIT)return;S.uid=uid;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}dbSave()}
/* ---- 클라우드 저장 (기기 바꿔도 장부 유지) ---- */
let VISIT=false,USR=null,SHOW=null;
let DB=null,UIDc=null,dbReady=false,dbBusy=false,dbPend=false,dbT=null;
const stP=()=>`data/users/${UIDc}/state`,lgP=()=>`data/users/${UIDc}/lists/ledger`;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function storeInit(){try{if(!window.claude||!window.claude.use)return;const r=await Promise.race([Promise.all([window.claude.use('db'),window.claude.use('user')]),sleep(12000).then(()=>[null,null])]);if(!r[0]||!r[1])return;USR=r[1];UIDc=await r[1].id();if(UIDc)DB=r[0];
 const own=await USR.isOwner().catch(()=>null);if(own!=null&&own!==(PLAYER.host==='owner'))VISIT=true}catch(e){DB=null}}
async function loadShowcase(){try{const q=await Promise.race([DB.collection('showcase').get(),sleep(10000).then(()=>null)]);if(!q||!q.docs.length)return null;const d=q.docs.map(x=>x.data()).sort((a,b)=>b.t-a.t)[0];return JSON.parse(d.json)}catch(e){return null}}
function perfSummary(){const mo={};for(const e of S.ledger){const m=e.d.slice(0,7);const o=mo[m]||(mo[m]={sum:0,phone:0,visit:0,contract:0,etc:0});o.sum+=e.a;o[e.k]=(o[e.k]||0)+1}const td=today();return{fee:S.fee,n:S.ledger.length,months:mo,today:td,todaySum:S.ledger.filter(e=>e.d===td).reduce((a,e)=>a+e.a,0)}}
function perfPanel(){const p=SHOW&&SHOW.perf;panel(`${PLAYER.name} 변호사 수임 실적`,[{n:'',r:b=>{if(!p){b.insertAdjacentHTML('beforeend','<div class="note">아직 공개된 실적이 없어요.</div>');return}
 const mo=new Date().toISOString().slice(0,7);const cur=p.months[mo]||{sum:0};const sumK=k=>Object.values(p.months).reduce((a,m)=>a+(m[k]||0),0);
 b.insertAdjacentHTML('beforeend',`<div class="big">${won(p.fee)}</div><div class="note" style="text-align:center">누적 실적 · 총 ${p.n}건<br>이번 달 <b>${won(cur.sum)}</b>${p.today===today()?` · 오늘 <b>${won(p.todaySum)}</b>`:''}<br>📞 전화 ${sumK('phone')} · 🤝 방문 ${sumK('visit')} · ✍️ 수임 ${sumK('contract')}${sumK('etc')?' · 💰 기타 '+sumK('etc'):''}</div>`);
 const ms=Object.keys(p.months).sort().reverse().slice(0,12);const mx=Math.max(1,...ms.map(m=>p.months[m].sum));ms.forEach(m=>{const o=p.months[m];const r=row(b,null,`${m.replace('-','년 ')}월 · ${won(o.sum)}`,`전화 ${o.phone||0} · 방문 ${o.visit||0} · 수임 ${o.contract||0}${o.etc?' · 기타 '+o.etc:''}`);const bar=document.createElement('div');bar.className='bar';bar.innerHTML=`<i style="width:${o.sum/mx*100}%"></i>`;r.querySelector('.g').appendChild(bar)});
 b.insertAdjacentHTML('beforeend','<div class="note"><small>의뢰인 메모는 공개되지 않아요. 합계와 건수만 보여요.</small></div>')}}])}
let showT=null;function pushShowcase(){if(VISIT||!dbReady)return;clearTimeout(showT);showT=setTimeout(async()=>{try{await DB.doc('showcase/'+UIDc).set({json:JSON.stringify({items:S.items,walls:S.walls,N:S.N,lv:S.lv,tro:S.tro||0,served:S.served,dex:seenCount(),perf:perfSummary(),look:S.ward?S.ward.look:{},t:Date.now()}),t:Date.now()})}catch(e){}},4000)}
async function storeLoad(){if(!DB)return null;try{let snap=null;for(let k=0;k<3;k++){snap=await Promise.race([DB.doc(stP()).get(),sleep(10000).then(()=>null)]);if(!snap)return null;if(snap.exists||!(snap.metadata&&snap.metadata.fromCache))break;await sleep(1500)}
 const q=await Promise.race([DB.collection(lgP()).get(),sleep(10000).then(()=>null)]);if(!q)return null;const led=q.docs.map(d=>({...d.data()})).sort((a,b)=>a.t-b.t);
 dbReady=true;return{state:snap.exists?JSON.parse(snap.data().json):null,ledger:led}}catch(e){return null}}
function dbSave(){if(!dbReady)return;clearTimeout(dbT);dbT=setTimeout(dbFlush,1500)}
async function dbFlush(){if(!dbReady)return;if(dbBusy){dbPend=true;return}dbBusy=true;try{const o={...S};delete o.ledger;await DB.doc(stP()).set({json:JSON.stringify(o),t:Date.now()});pushShowcase()}catch(e){}dbBusy=false;if(dbPend){dbPend=false;dbFlush()}}
async function dbLedger(e,del){if(!dbReady)return;try{const d=DB.doc(lgP()+'/'+e.id);if(del)await d.delete();else await d.set(e)}catch(err){toast('장부 저장이 잠시 안 됐어요. 기기에는 남아 있어요')}}
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.items){uid=s.uid||500;s.items=s.items.filter(t=>ITEMS[t.k]);s.walls=s.walls.filter(t=>ITEMS[t.k]);return s}}catch(e){}return null}
S=load()||fresh();
const seenCount=()=>Object.keys(S.seen).filter(k=>ITEMS[k]).length;
function markSeen(k){if(!S.seen[k]){S.seen[k]=1;dexCheck();return true}return false}

/* ================= 소리 ================= */
let AC=null;function beep(f,d,t,v){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),gn=AC.createGain();o.type=t||'triangle';o.frequency.value=f;gn.gain.setValueAtTime(v||.05,AC.currentTime);gn.gain.exponentialRampToValueAtTime(.001,AC.currentTime+(d||.08));o.connect(gn);gn.connect(AC.destination);o.start();o.stop(AC.currentTime+(d||.08)+.02)}catch(e){}}
const seq=(fs,gap=70,d=.1,t,v)=>fs.forEach((f,i)=>setTimeout(()=>beep(f,d,t,v),i*gap));
const ding=()=>seq([1046,1318]),coinS=()=>seq([1318,1760],60,.07,'square',.025),pop=()=>beep(660,.05),lvS=()=>seq([523,659,784,1046,1318],100,.14,'square',.035);
const SND={meow:()=>{seq([880,700,600],60,.09,'sine',.06)},woof:()=>seq([300,240],90,.08,'square',.04),quack:()=>seq([520,480],80,.07,'sawtooth',.03),peep:()=>seq([1800,2100,1900],50,.04,'sine',.04),tweet:()=>seq([2200,2600,2400,2800],50,.04,'sine',.035),
 note:()=>{const sc=[523,587,659,698,784,880,988,1046];seq([pick(sc),pick(sc),pick(sc)],140,.25,'sine',.06)},boing:()=>seq([200,400,300],60,.08,'sine',.06),magic:()=>seq([784,988,1175,1568,1976],60,.1,'sine',.04),
 coin:coinS,ding,pop,jingle:()=>seq([659,659,659,0,659,659,659,0,659,784,523,587,659],120,.12,'triangle',.04),gavel:()=>seq([180,180],180,.06,'square',.06),rocket:()=>seq([200,300,450,700,1100],60,.1,'sawtooth',.025),arcade:()=>seq([523,659,784,1046,784,1046],60,.07,'square',.03)};

/* ================= 3D 장면 ================= */
const cv=$('cv');const rd=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});rd.setPixelRatio(Math.min(2,devicePixelRatio||1));rd.shadowMap.enabled=true;rd.shadowMap.type=THREE.PCFSoftShadowMap;rd.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene();
const cam=new THREE.OrthographicCamera(-1,1,1,-1,.1,200);const target=new THREE.Vector3();let zoom=1;
const CAMDIR=new THREE.Vector3(1,.9,1).normalize();
function resize(){rd.setSize(innerWidth,innerHeight,false);cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px';fitCam()}
let MODE='office';
function fitCam(){const asp=innerWidth/innerHeight;const room=MODE==='town'?30:S.N*TS;let vs=Math.max(room*.78,room*1.15/asp*.62)/zoom;cam.left=-vs*asp;cam.right=vs*asp;cam.top=vs;cam.bottom=-vs;cam.updateProjectionMatrix();cam.far=MODE==='town'?500:200;cam.updateProjectionMatrix();cam.position.copy(target).addScaledVector(CAMDIR,MODE==='town'?200:30);cam.lookAt(target)}
function centerCam(){if(MODE==='town')target.set(TOWNX+4,0,-2);else target.set(S.N*TS/2,.35,S.N*TS/2);fitCam();placeSun()}
const TOWNX=500;
scene.add(new THREE.HemisphereLight('#fff9ef','#c9a27a',1.7));
const sun=new THREE.DirectionalLight('#fff3dc',2.1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0008;sun.shadow.normalBias=.02;scene.add(sun,sun.target);
function placeSun(){if(MODE==='town'){sun.position.set(target.x+18,40,target.z+26);sun.target.position.copy(target);Object.assign(sun.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:1,far:120});sun.shadow.camera.updateProjectionMatrix();return}const c=S.N*TS/2;sun.position.set(c+4,9,c+6);sun.target.position.set(c,0,c);const e=S.N*TS*.9;Object.assign(sun.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:1,far:30});sun.shadow.camera.updateProjectionMatrix()}
const MAT={};const M=(c,o)=>{const k=c+JSON.stringify(o||{});if(!MAT[k]){MAT[k]=new THREE.MeshStandardMaterial({color:c||'#ffffff',roughness:.85,...(o||{})});MAT[k].userData.shared=1}return MAT[k]};
function labelTex(text,w,h,bg,fg,size){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle=fg;x.font=`${size}px Jua`;x.textAlign='center';x.textBaseline='middle';x.fillText(text,w/2,h/2+3);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}

/* ================= 모델 불러오기 ================= */
const GLB={},GLBP={};const loader=new GLTFLoader();
function loadGLB(n){if(GLBP[n])return GLBP[n];return GLBP[n]=import(`./m/${n}.js`).then(mod=>new Promise(res=>{const s=atob(mod.default);const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);loader.parse(u.buffer,'',g=>{g.scene.traverse(m=>{if(m.isMesh){m.geometry.userData.shared=1;(Array.isArray(m.material)?m.material:[m.material]).forEach(x=>x.userData.shared=1)}});GLB[n]=g.scene;res()},()=>res())})).catch(()=>{})}
function needsOf(k){const b=ITEMS[k].b;if(b.p)return b.p.map(p=>p[0]);return NEEDS[b.g]||[]}
const ensure=keys=>Promise.all([...new Set(keys.flatMap(needsOf))].map(loadGLB));
function inst(name,s=1){const src=GLB[name];if(!src)return new THREE.Group();const o=src.clone(true);o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});const g=new THREE.Group();g.add(o);
 let b=new THREE.Box3().setFromObject(o);if(s==='a'){const z=b.getSize(new THREE.Vector3());s=Math.min(1.3,TS*.98/Math.max(z.x,z.z))}o.scale.setScalar(s);b=new THREE.Box3().setFromObject(o);const c=b.getCenter(new THREE.Vector3());o.position.x-=c.x;o.position.z-=c.z;o.position.y-=b.min.y;return g}
const GEN=makeGen(THREE,M,inst,labelTex);Object.assign(GEN,DAISO.G);

/* ================= 색 테마 ================= */
function hash(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)}
function applyTheme(obj,tid,key){const t=THEME[tid];if(!t||!tid)return;let idx=0;const h=hash(key)%360;
 obj.traverse(m=>{if(!m.isMesh||m.userData.keep)return;const mats=Array.isArray(m.material)?m.material:[m.material];const out=mats.map(mt=>{if(!mt||!mt.color)return mt;const n=mt.clone();n.userData.shared=0;const hasMap=!!n.map;idx++;if(!n.isMeshStandardMaterial){if(t.ghost){n.transparent=true;n.opacity=Math.min(n.opacity,.5)}else if(!hasMap&&(t.tint||t.gold))n.color.lerp(new THREE.Color(t.tint||'#f2c43a'),.5);return n}
  if(t.tint&&!hasMap){n.color.lerp(new THREE.Color(t.tint),t.k);if(t.rough)n.roughness=t.rough;if(t.glow){n.emissive=new THREE.Color(t.glow);n.emissiveIntensity=.12}}
  if(t.multi&&!hasMap)n.color.lerp(new THREE.Color(t.multi[idx%t.multi.length]),.75);
  if(t.neon&&!hasMap){const c=new THREE.Color().setHSL(((h+idx*47)%360)/360,.9,.6);n.color.lerp(c,.6);n.emissive=c;n.emissiveIntensity=.55}
  if(t.gold&&!hasMap){n.color.lerp(new THREE.Color('#f2c43a'),.85);n.metalness=.8;n.roughness=.28}
  if(t.rainbow&&!hasMap){const c=new THREE.Color().setHSL((idx*.13)%1,.85,.62);n.color.lerp(c,.78);n.emissive=c;n.emissiveIntensity=.15}
  if(t.ghost){n.color.lerp(new THREE.Color('#e8f4ff'),.8);n.transparent=true;n.opacity=.55;n.emissive=new THREE.Color('#a8d8ff');n.emissiveIntensity=.45}
  return n});m.material=Array.isArray(m.material)?out:out[0]});
 if(t.rar>=3){for(let k=0;k<3;k++){const sp=new THREE.Mesh(new THREE.OctahedronGeometry(.03),M('#fff6b0',{emissive:'#fff0a0',emissiveIntensity:1.2}));sp.userData.anim='sparkle';sp.userData.ph=k*2.1;sp.userData.keep=1;obj.add(sp)}}}

/* ================= 물건 만들기 ================= */
function buildItem(k){const it=ITEMS[k],b=it.b;let g;
 if(b.g)g=GEN[b.g]();else{g=new THREE.Group();for(const[n,x,y,z,r,s]of b.p)g.add(at(inst(n,s),x,y,z,(r||0)*R90))}
 const w=new THREE.Group();w.add(g);applyTheme(w,it.theme,k);w.traverse(m=>{if(m.isMesh){m.castShadow=!b.flat;m.receiveShadow=true}});return w}
function at(o,x,y,z,ry){o.position.set(x,y,z);o.rotation.y=ry;return o}
function paperStack(col,n){const g=new THREE.Group();for(let i=0;i<n;i++){const p=new THREE.Mesh(new THREE.BoxGeometry(.13,.012,.17),M(i%2?'#ffffff':col));p.position.y=i*.014;p.rotation.y=(i%3-1)*.08;g.add(p)}return g}

/* ================= 방 ================= */
let room=new THREE.Group();scene.add(room);const wallMeshes=[];
function buildRoom(){scene.remove(room);freeObj(room);room=new THREE.Group();scene.add(room);wallMeshes.length=0;const N=S.N;
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const m=new THREE.Mesh(new THREE.BoxGeometry(TS-.012,.08,TS-.012),M((i+j)%2?'#e8bc86':'#ddae78'));m.position.set(i*TS+TS/2,-.04,j*TS+TS/2);m.receiveShadow=true;room.add(m);for(let k=1;k<3;k++){const l=new THREE.Mesh(new THREE.BoxGeometry(TS-.03,.003,.008),M('#c4925a'));l.position.set(i*TS+TS/2,.001,j*TS+k*TS/3);room.add(l)}}
 const base=new THREE.Mesh(new THREE.BoxGeometry(N*TS+.12,.24,N*TS+.12),M('#b07e4e'));base.position.set(N*TS/2,-.2,N*TS/2);base.receiveShadow=true;room.add(base);
 const wall=(w,x,z,ry,col,side)=>{const g=new THREE.Group();const m=new THREE.Mesh(new THREE.BoxGeometry(w,WH,.08),M(col));m.position.y=WH/2;m.receiveShadow=true;m.userData.wall=side;g.add(m);wallMeshes.push(m);
  const b=new THREE.Mesh(new THREE.BoxGeometry(w,.22,.1),M('#c08c5c'));b.position.y=.11;g.add(b);const t=new THREE.Mesh(new THREE.BoxGeometry(w+.08,.06,.12),M('#efe0c6'));t.position.y=WH;g.add(t);
  for(let k=1;k<w/TS;k++){const s=new THREE.Mesh(new THREE.BoxGeometry(.01,WH-.25,.085),M('#e9d8bc'));s.position.set(-w/2+k*TS,(WH+.22)/2,0);g.add(s)}g.position.set(x,0,z);g.rotation.y=ry;room.add(g)};
 wall(N*TS,N*TS/2,-.04,0,'#f6ead6','R');wall(N*TS+.08,-.04,N*TS/2-.04,R90,'#f0e0c6','L');
 const door=new THREE.Group();const d1=new THREE.Mesh(new THREE.BoxGeometry(.06,1.1,.62),M('#9a6a3e'));d1.position.y=.55;door.add(d1);const d2=new THREE.Mesh(new THREE.BoxGeometry(.07,.42,.42),M('#bfe6fa',{roughness:.2,emissive:'#7fc8f0',emissiveIntensity:.2}));d2.position.y=.75;door.add(d2);const kn=new THREE.Mesh(new THREE.SphereGeometry(.03),M('#f0c040',{metalness:.6,roughness:.3}));kn.position.set(.05,.52,.2);door.add(kn);
 const mat=new THREE.Mesh(new THREE.BoxGeometry(.5,.012,.6),M('#c8586a'));mat.position.set(.3,.006,0);door.add(mat);
 const sg=new THREE.Mesh(new THREE.BoxGeometry(.02,.12,.4),[M('#fff'),new THREE.MeshStandardMaterial({map:labelTex('OPEN',256,80,'#fff','#e05a74',52)}),M('#fff'),M('#fff'),M('#fff'),M('#fff')]);sg.position.set(.05,.98,0);door.add(sg);
 door.position.set(.01,0,(N-1)*TS+TS/2);room.add(door);
 S.walls.forEach(w=>room.add(wallObj(w)));placeSun();collectAnims()}
function wallObj(w){const g=buildItem(w.k);g.traverse(m=>{if(m.isMesh)m.userData.wallItem=w});
 if(w.side==='R'){g.position.x=w.p*TS+TS/2;g.position.z=.02}else{g.rotation.y=R90;g.position.x=.02;g.position.z=w.p*TS+TS/2}return g}

/* ================= 물건 배치 ================= */
const objs=new Map();
const tileC=(i,j)=>[i*TS+TS/2,j*TS+TS/2];
const IK=it=>ITEMS[it.k];
const faceRot=f=>({e:R90,w:-R90,s:0,n:Math.PI})[f];
function rotFor(it){if(IK(it).kind==='seat'){const s=seats().find(s=>s.t===it);if(s)return faceRot(s.face)}return(it.r||0)*R90}
function rebuildItems(){for(const[,o]of objs){scene.remove(o);freeObj(o)}objs.clear();S.items.forEach(addObj);refreshSeats();collectAnims()}
const INTERN=[{suit:'#c8a86a',hair:'#3a2a22',pants:'#5a4a3a',tie:'#5a9a6a'},{suit:'#7a9ad8',hair:'#6b3f26',pants:'#3a4a6a',bob:1},{suit:'#e8a0b4',hair:'#2a2433',pants:'#4a3a4a',long:1},{suit:'#6ab08a',hair:'#8a5a3a',pants:'#2a3a2a',tie:'#ffd84a'}];
function deskLook(it){const n=S.items.filter(t=>IK(t).kind==='desk').indexOf(it);const me=charLook(PLAYER.id),you=charLook(PLAYER.id==='kyw'?'ljh':'kyw');return n===0?me:n===1?you:INTERN[(n-2)%4]}
function addObj(it){const o=buildItem(it.k);const[x,z]=tileC(it.i,it.j);o.position.set(x,0,z);o.rotation.y=rotFor(it);o.traverse(m=>{if(m.isMesh)m.userData.item=it});scene.add(o);objs.set(it.id,o);
 if(IK(it).kind==='desk'){const c=chibi(deskLook(it));c.position.set(0,.1,.3);c.rotation.y=Math.PI;o.add(c);o.userData.worker=c}
 if(IK(it).kind==='counter'){const tray=new THREE.Group();tray.name='tray';tray.position.y=.76;o.add(tray)}return o}
function refreshSeats(){for(const it of S.items){const o=objs.get(it.id);if(o)o.rotation.y=rotFor(it)}}
function updateTray(){const c=counterT();if(!c)return;const o=objs.get(c.id);const tray=o&&o.getObjectByName('tray');if(!tray)return;tray.clear();const ds=DOCS.filter(d=>S.stock[d.id]).sort((a,b)=>S.stock[b.id]-S.stock[a.id]).slice(0,4);ds.forEach((d,n)=>{const p=paperStack(d.col,Math.min(6,Math.ceil(S.stock[d.id]/1.5)));p.position.set(-.27+n*.18,0,0);tray.add(p)})}
let anims=[];function collectAnims(){anims=[];const f=o=>o.traverse(m=>{if(m.userData.anim)anims.push(m);if(m.userData.anim&&m.userData.base==null){m.userData.base=m.position.clone();m.userData.rot=m.rotation.clone();m.userData.sc=m.scale.clone()}});room&&f(room);for(const[,o]of objs)f(o);if(ghost)f(ghost)}

/* ================= 방 규칙 ================= */
const blockedTile=(i,j,ign)=>{if(i<0||j<0||i>=S.N||j>=S.N)return true;return S.items.some(t=>t!==ign&&t.i===i&&t.j===j&&!IK(t).flat)};
const DOOR=()=>[0,S.N-1];
function seats(){const out=[];for(const t of S.items){if(IK(t).kind!=='seat')continue;for(const[di,dj,f]of[[1,0,'e'],[-1,0,'w'],[0,1,'s'],[0,-1,'n']]){const n=S.items.find(o=>o.i===t.i+di&&o.j===t.j+dj&&IK(o).kind==='table');if(n){out.push({t,face:f,table:n});break}}}return out}
let pestMood=0;
const moodNow=()=>Math.max(0,S.items.reduce((a,t)=>a+IK(t).mood,0)+S.walls.reduce((a,t)=>a+IK(t).mood,0)-pestMood);
function bfs(si,sj,ti,tj,adj){const N=S.N,prev=new Map(),k=(i,j)=>i*N+j;prev.set(k(si,sj),null);const q=[[si,sj]];let end=null;
 while(q.length){const[i,j]=q.shift();if(adj?(Math.abs(i-ti)+Math.abs(j-tj)===1):(i===ti&&j===tj)){end=[i,j];break}
  for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1]]){const ni=i+di,nj=j+dj;if(prev.has(k(ni,nj)))continue;if(!(ni===ti&&nj===tj&&!adj)&&blockedTile(ni,nj))continue;prev.set(k(ni,nj),[i,j]);q.push([ni,nj])}}
 if(!end)return null;const p=[];let c=end;while(c){p.unshift(c);c=prev.get(k(c[0],c[1]))}return p}

/* ================= 인형 ================= */
const TOON={};const TM=c=>{if(!TOON[c]){TOON[c]=new THREE.MeshStandardMaterial({color:c,roughness:.75});TOON[c].userData.shared=1}return TOON[c]};
const LOOK={ljh:{suit:'#3a5694',hair:'#2a2433',tie:'#27aef0',glasses:1,pants:'#26396a'},kyw:{suit:'#3a3a46',hair:'#16161c',long:1,pants:'#26262f',tie:'#ffffff'},kyh:{suit:'#6e7886',hair:'#4a3c30',tie:'#c84040',pants:'#4e5664'},shs:{suit:'#e8c49a',hair:'#6b3f26',bob:1,pants:'#6a5a4a'}};
let WARD=null;
function chibi(o0){if(!WARD)WARD=makeWard(THREE,TM);const W=WARD,o=lookOf(o0);const g=new THREE.Group();const body=new THREE.Group();g.add(body);const add=(par,geo,mat,x,y,z,sx=1,sy=1,sz=1)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;par.add(m);return m};
 const OF=o.out&&W.BY[o.out],raw=o.outRaw||{};const skin=TM(o.skin||raw.skin||'#ffd9be'),dark=TM('#2a2a30'),white=TM('#ffffff');
 const top=OF?W.outfitMat(OF,'top'):TM(raw.suit||'#888'),sleeve=OF?W.outfitMat(OF,'sleeve'):top,pants=OF?W.outfitMat(OF,'pants'):TM(raw.pants||raw.suit||'#555');
 const legs=[];[-1,1].forEach(s=>{const lg=new THREE.Group();lg.position.set(s*.045,.13,0);add(lg,new THREE.CapsuleGeometry(.036,.07,4,8),pants,0,-.06,0);add(lg,new THREE.SphereGeometry(.046,12,8),dark,0,-.115,.018,1,.6,1.35);g.add(lg);legs.push(lg)});
 add(body,new THREE.CapsuleGeometry(.1,.1,6,14),top,0,.25,0,1,1,.82);
 if(OF){body.userData.top=top;OF.extra&&OF.extra(body)}else{add(body,new THREE.BoxGeometry(.065,.09,.01),white,0,.3,.08);if(raw.tie)add(body,new THREE.BoxGeometry(.022,.085,.012),TM(raw.tie),0,.285,.088)}
 const arms=[];[-1,1].forEach(s=>{const a=new THREE.Group();a.position.set(s*.115,.31,0);add(a,new THREE.CapsuleGeometry(.03,.09,4,8),sleeve,0,-.06,0);add(a,new THREE.SphereGeometry(.031,10,8),skin,0,-.13,0);a.rotation.z=s*.12;body.add(a);arms.push(a)});
 const head=new THREE.Group();head.position.y=.5;body.add(head);
 add(head,new THREE.SphereGeometry(.15,24,18),skin,0,0,0);
 const hcol=o.hc&&W.BY[o.hc]?W.BY[o.hc].col:(o.hcRaw||'#2a2433');const hs=(W.BY[o.hs]||W.BY.h_short).k;W.HAIR[hs](head,i=>W.hairMat(hcol,i));
 [-1,1].forEach(s=>{add(head,new THREE.SphereGeometry(.022,12,10),dark,s*.055,-.012,.135,1,1.3,.5);add(head,new THREE.SphereGeometry(.008,8,6),white,s*.055+.007,.002,.148);add(head,new THREE.SphereGeometry(.02,10,8),TM('#ff9aa8'),s*.09,-.055,.118,1,.6,.4)});
 const mouth=add(head,new THREE.TorusGeometry(.012,.003,6,12,Math.PI),dark,0,-.075,.14);mouth.rotation.z=Math.PI;
 if(o.gl&&W.BY[o.gl])W.GL[W.BY[o.gl].k](head);
 if(o.hat&&W.BY[o.hat])W.HAT[W.BY[o.hat].k](head);
 if(o.crown&&!o.hat)W.HAT.crown(head);
 if(o.cap&&!o.hat)add(head,new THREE.SphereGeometry(.158,20,10,0,Math.PI*2,0,Math.PI*.4),TM(o.cap),0,.02,0);
 const carry=new THREE.Group();carry.position.set(0,.27,.13);carry.visible=false;body.add(carry);
 g.scale.setScalar(1.22);g.userData={legs,arms,body,carry,head};return g}
/* ===== 옷장 ===== */
const CHARS={ljh:'이재현 변호사',kyw:'김윤환 변호사',kyh:'김용환 실장',shs:'신현수 주임'};
const DEFLOOK={ljh:{hs:'h_short',hc:'c_black',out:'o_suit_navy',gl:'g_round',hat:null},kyw:{hs:'h_long',hc:'c_black',out:'o_suit_black',gl:null,hat:null},kyh:{hs:'h_short',hc:'c_dark',out:'o_suit_grey',gl:null,hat:null},shs:{hs:'h_bob',hc:'c_brown',out:'o_office_beige',gl:null,hat:null}};
function ensureWard(){if(!WARD)WARD=makeWard(THREE,TM);S.ward=S.ward||{own:{},look:{}};const own=S.ward.own;WARD.ALL.forEach(x=>{if(!x.price)own[x.id]=1});Object.values(DEFLOOK).forEach(l=>Object.values(l).forEach(v=>{if(v)own[v]=1}))}
function charLook(cid){const l=(S.ward&&S.ward.look&&S.ward.look[cid])||DEFLOOK[cid]||DEFLOOK.ljh;return{ward:1,...DEFLOOK[cid],...l}}
function animChibi(c,t,mode){const u=c.userData;if(mode==='walk'){const s=Math.sin(t*12);u.legs[0].rotation.x=s*.7;u.legs[1].rotation.x=-s*.7;u.arms[0].rotation.x=-s*.6;u.arms[1].rotation.x=s*.6;u.body.position.y=Math.abs(Math.cos(t*12))*.02}
 else if(mode==='sit'){u.legs[0].rotation.x=u.legs[1].rotation.x=-1.4;u.arms[0].rotation.x=u.arms[1].rotation.x=-.5;u.body.position.y=0}
 else if(mode==='type'){u.legs[0].rotation.x=u.legs[1].rotation.x=-1.4;u.arms[0].rotation.x=-1.1+Math.sin(t*16)*.15;u.arms[1].rotation.x=-1.1-Math.sin(t*16)*.15;u.body.position.y=0;u.head.rotation.x=.1}
 else if(mode==='cheer'){u.arms[0].rotation.x=u.arms[1].rotation.x=-2.8+Math.sin(t*14)*.3;u.legs[0].rotation.x=u.legs[1].rotation.x=0;u.body.position.y=Math.abs(Math.sin(t*10))*.05}
 else{u.legs[0].rotation.x=u.legs[1].rotation.x=0;u.arms[0].rotation.x=u.arms[1].rotation.x=0;u.body.position.y=Math.sin(t*2)*.006}
 u.carry.visible=!!u.carrying}

/* ================= 사람들 ================= */
let people=[],TT=0,lastSpawn=-8,nextPest=70,boost={staff:0,vip:0};
const STAFF=[{id:'shs',name:'신현수 주임',look:LOOK.shs,sp:2.4},{id:'kyh',name:'김용환 실장',look:LOOK.kyh,sp:2.0}];
const counterT=()=>S.items.find(t=>IK(t).kind==='counter');
function mkPerson(o){const c=o.mesh||chibi(o.look);scene.add(c);return{...o,mesh:c}}
function initStaff(){people.filter(p=>p.role==='staff').forEach(p=>scene.remove(p.mesh));people=people.filter(p=>p.role!=='staff');const c=counterT();
 const cand=[[c.i,c.j+1],[c.i-1,c.j+1],[c.i-1,c.j],[c.i+1,c.j+1],[c.i,c.j+2],[2,2],[3,2],[2,1]].filter(([a,b])=>!blockedTile(a,b));
 STAFF.forEach((s,n)=>{const pos=cand[n]||DOOR();people.push(mkPerson({role:'staff',...s,look:charLook(s.id),fi:pos[0],fj:pos[1],path:[],st:'idle',home:pos}))})}
function walkTo(p,ti,tj,adj){const path=bfs(Math.round(p.fi),Math.round(p.fj),ti,tj,adj);if(!path)return false;p.path=path.slice(1);return true}
const CLOOK=()=>({suit:pick(['#e07a5a','#5a9a6a','#6aa8d8','#c8a86a','#f2a0b4','#f0d070','#9a7ad0','#7a8a9a','#ffffff','#ff9a3a','#4ac0c0']),hair:pick(['#2a2433','#5a3a22','#8a5a3a','#1e1e24','#c8884a','#6a6a6a','#d8b070','#e8e8e8']),pants:pick(['#3a4a6a','#4a3a2a','#2a2a30','#6a5a8a']),long:Math.random()<.4,bob:Math.random()<.2,glasses:Math.random()<.2,cap:Math.random()<.12?pick(['#e05050','#3a5694','#ffd84a']):null});
const unlockedDocs=()=>DOCS.filter(d=>d.lv<=S.lv);
function spawnClient(forceVip){const busy=new Set(people.filter(p=>p.seat).map(p=>p.seat.t));const free=seats().filter(s=>!busy.has(s.t));if(!free.length)return;const seat=pick(free);
 const av=unlockedDocs();const instock=av.filter(d=>(S.stock[d.id]||0)>0);const recent=av.slice(-10);const doc=(instock.length&&Math.random()<.75)?pick(instock):pick(recent);
 const vip=forceVip||Math.random()<.06;const look=vip?{suit:'#f2c43a',hair:'#2a2433',pants:'#8a6a1a',crown:1,tie:'#e04a4a'}:CLOOK();
 const[di,dj]=DOOR();const p=mkPerson({role:'client',look,doc:doc.id,fi:di,fj:dj,path:[],st:'enter',seat,pat:vip?75:55,maxPat:vip?75:55,born:TT+Math.random(),vip});
 if(!walkTo(p,seat.t.i,seat.t.j)){scene.remove(p.mesh);return}people.push(p);beep(880,.05);if(vip){toast('👑 VIP 손님 등장! 가끔 선물을 두고 가요');SND.magic()}}
const PESTS=[
 {n:'보험 영업사원',look:{suit:'#8a8a9a',hair:'#3a3a3a',tie:'#e0a040',glasses:1},say:['보험 하나 들어 두시죠?','변호사님, 잠깐 5분만…'],shoo:'정중히 돌려보냈어요'},
 {n:'정수기 영업사원',look:{suit:'#4ab0e8',hair:'#5a3a22',cap:'#ffffff'},say:['정수기 바꿀 때 되셨죠?','무료 체험 해 보세요!'],shoo:'다음에 오시라 했어요'},
 {n:'길 잃은 배달 기사님',look:{suit:'#ffd84a',hair:'#2a2433',cap:'#e05050'},say:['여기 302호 아닌가요?','짜장면 시키셨죠?'],shoo:'옆 건물을 알려 드렸어요'},
 {n:'길고양이',animal:'cat',say:['냐아…','(서류 위에 앉고 싶은 눈빛)'],shoo:'',adopt:'cat'},
 {n:'비둘기',animal:'bird',say:['구구구…','(창문으로 들어왔다)'],shoo:'창밖으로 날려 보냈어요'},
 {n:'수상한 전화 사기범',look:{suit:'#2a2a30',hair:'#1a1a1a',glasses:1},say:['검찰청인데요…','계좌 좀 불러 주세요'],shoo:'변호사님 앞에서 줄행랑쳤어요!'}];
function spawnPest(){if(people.some(p=>p.role==='pest'))return;const t=pick(PESTS);const[di,dj]=DOOR();let mesh=null;
 if(t.animal==='cat'){mesh=GEN.cat();mesh.scale.setScalar(.7);applyTheme(mesh,pick(['choco','marble','navy','']),'stray'+TT)}else if(t.animal==='bird'){mesh=GEN.walker('#9aa0b0')}
 const p=mkPerson({role:'pest',pt:t,look:t.look,mesh,fi:di,fj:dj,path:[],st:'enter',born:TT,life:45,animal:!!t.animal});
 const free=[];for(let i=1;i<S.N;i++)for(let j=1;j<S.N-1;j++)if(!blockedTile(i,j))free.push([i,j]);const dst=pick(free);if(!dst||!walkTo(p,...dst)){scene.remove(p.mesh);return}
 people.push(p);pestMood=15;toast(`${t.n} 등장! 눌러서 돌려보내요`);beep(300,.12,'square',.04)}
function shooPest(p){if(p.st==='leave')return;S.c.shoo=(S.c.shoo||0)+1;setTimeout(questTick,50);const t=p.pt;if(t.adopt&&Math.random()<.35){const k=pick(ITEM_LIST.filter(x=>x.base==='cat'));giveItem(k.key);flt(p,'고양이가 눌러앉았어요! 창고에 '+k.n,'#e05a74');SND.meow();p.gone=1;scene.remove(p.mesh)}
 else{flt(p,t.shoo||'츄르 주고 보냈어요','#2a6a8a');p.st='leave';walkTo(p,...DOOR());pop()}pestMood=0;hud()}
function update(dt){TT+=dt;boost.staff=Math.max(0,boost.staff-dt);
 const m=moodNow(),iv=Math.max(14,40/(1+m/70));if(TT-lastSpawn>iv){lastSpawn=TT;if(people.filter(p=>p.role==='client').length<seats().length-1){const v=boost.vip>0;if(v)boost.vip=0;spawnClient(v)}}
 if(TT>nextPest&&!VISIT){nextPest=TT+rnd(80,150);spawnPest()}
 for(const p of people){const spd=(p.sp||1.6)*(p.role==='staff'&&boost.staff>0?1.7:1);
  if(p.path.length){const[ti,tj]=p.path[0];const dx=ti-p.fi,dy=tj-p.fj,d=Math.hypot(dx,dy),sp=spd*dt;if(d<=sp){p.fi=ti;p.fj=tj;p.path.shift()}else{p.fi+=dx/d*sp;p.fj+=dy/d*sp}p.face=Math.atan2(dx,dy);continue}
  if(p.role==='client'){
   if(p.st==='enter'){p.face=faceRot(p.seat.face);if(p.real){p.st='consult';p.ct=p.real.k==='contract'?4:3}else p.st='wait'}
   else if(p.st==='wait'){p.pat-=dt;if(p.pat<=0){p.st='leave';flt(p,'너무 오래 기다렸어요…','#b05060');walkTo(p,...DOOR())}}
   else if(p.st==='consult'){p.ct-=dt;if(p.ct<=0)pay(p)}
   else if(p.st==='leave')leaveStep(p)}
  if(p.role==='pest'){if(p.st==='enter'){p.st='stay';p.face=Math.atan2(1,1)}else if(p.st==='stay'){p.life-=dt;if(Math.random()<dt*.15)flt(p,pick(p.pt.say),'#7a5a8a');if(p.life<=0){p.st='leave';pestMood=0;walkTo(p,...DOOR())}}else if(p.st==='leave')leaveStep(p)}
  if(p.role==='staff'){
   if(p.st==='idle'){const c=counterT();const w=people.filter(q=>q.role==='client'&&!q.real&&q.st==='wait'&&!q.claimed&&(S.stock[q.doc]||0)>0).sort((a,b)=>(b.vip-a.vip)||(a.born-b.born))[0];
    if(w){w.claimed=p;p.task=w;p.st='toCounter';if(!walkTo(p,c.i,c.j,true)){p.st='idle';w.claimed=null}}else if(Math.round(p.fi)!==p.home[0]||Math.round(p.fj)!==p.home[1]){if(!blockedTile(...p.home))walkTo(p,...p.home)}else p.face=Math.atan2(1,1)}
   else if(p.st==='toCounter'){const w=p.task;if(!w||w.gone||w.st!=='wait'||(S.stock[w.doc]||0)<=0){if(w)w.claimed=null;p.st='idle';p.task=null;continue}S.stock[w.doc]--;updateTray();p.carry=w.doc;setCarry(p);p.st='deliver';if(!walkTo(p,w.seat.t.i,w.seat.t.j,true)){S.stock[w.doc]++;p.carry=null;setCarry(p);p.st='idle';w.claimed=null}}
   else if(p.st==='deliver'){const w=p.task;p.carry=null;setCarry(p);if(w&&!w.gone&&w.st==='wait'){w.st='consult';w.ct=2.5;pop();p.face=Math.atan2(w.seat.t.i-p.fi,w.seat.t.j-p.fj)}else if(w){S.stock[w.doc]=(S.stock[w.doc]||0)+1;updateTray()}p.st='idle';p.task=null}}}
 people=people.filter(p=>!p.gone)}
function leaveStep(p){const[di,dj]=DOOR();if(Math.round(p.fi)===di&&Math.round(p.fj)===dj){p.gone=1;scene.remove(p.mesh)}else if(!p.path.length&&!walkTo(p,di,dj)){p.gone=1;scene.remove(p.mesh)}}
function setCarry(p){const u=p.mesh.userData;u.carrying=!!p.carry;u.carry.clear();if(p.carry){const s=paperStack(DOC[p.carry].col,3);s.rotation.x=-1.2;u.carry.add(s)}}
function pay(p){if(p.real){realDone(p);return}const d=DOC[p.doc];S.served++;S.cnt[p.doc]=(S.cnt[p.doc]||0)+1;
 flt(p,pick(d.ok),'#2a6a8a');pop();p.st='leave';p.cheer=1.2;walkTo(p,...DOOR());
 if(p.vip&&Math.random()<.3){const it=rollBox(1);giveItem(it.key);setTimeout(()=>flt(p,'VIP 선물: '+it.n,'#b06ae8'),800)}questTick();hud();save()}
function gainExp(n){S.exp+=n;while(S.exp>=lvNeed(S.lv)){S.exp-=lvNeed(S.lv);S.lv++;levelUp()}hud();save()}

/* ================= 생산 ================= */
const now=()=>Date.now();
const deskState=t=>{const p=S.prod[t.id];if(!p)return'idle';return now()>=p.end?'done':'work'};
function startProd(t,d){S.prod[t.id]={doc:d.id,end:now()+d.t*1000,dur:d.t*1000};pop();hud();save();return true}
function collect(t){const p=S.prod[t.id];if(!p)return;const d=DOC[p.doc];S.stock[d.id]=(S.stock[d.id]||0)+d.y;const first=!S.made[d.id];S.made[d.id]=(S.made[d.id]||0)+1;delete S.prod[t.id];ding();fltAt(t.i,t.j,`${d.n} +${d.y}장`,'#2a6a8a');if(first)setTimeout(()=>fltAt(t.i,t.j,'서면 도감에 새로 올랐어요!','#b06ae8'),400);hud();updateTray();questTick();save()}

/* ================= 상자·창고·도감 ================= */
const boxPrice=()=>50000+S.lv*10000;
const today=()=>new Date().toISOString().slice(0,10);
function rollBox(minR=0){const r=Math.random();let R=r<.05?3:r<.17?2:r<.42?1:0;R=Math.max(R,minR);
 const pool=ITEM_LIST.filter(it=>it.rar===R&&!it.b.nosell&&it.kind!=='counter'&&it.b.lv<=S.lv+6);return pick(pool.length?pool:ITEM_LIST.filter(it=>it.rar===R&&it.kind!=='counter'))}
function giveItem(k){S.inv[k]=(S.inv[k]||0)+1;markSeen(k);save()}
function dexCheck(){const n=seenCount();const step=Math.floor(n/20);while(S.dexR<step){S.dexR++;S.tickets=(S.tickets||0)+1;setTimeout(()=>{toast(`도감 ${S.dexR*20}종 달성! 깜짝 상자 1개 선물`);lvS()},600)}hud()}

/* ================= 목표 ================= */
const QH={made:()=>Object.values(S.made).reduce((a,b)=>a+b,0),madeCat:c=>DOCS.filter(d=>d.cat===c).reduce((a,d)=>a+(S.made[d.id]||0),0),logs:k=>S.ledger.filter(e=>!k||e.k===k).length,bought:()=>S.c.bought||0,boxes:()=>S.boxes||0,
 vis:id=>S.vis[id]?1:0,stamps:()=>S.stamp.n||0,c:k=>S.c[k]||0,win:k=>S.win[k]||0,seats:()=>seats().length,mood:()=>moodNow(),lv:()=>S.lv,size:()=>S.N,desks:()=>S.items.filter(t=>IK(t).kind==='desk').length,
 ownCat:c=>S.items.filter(t=>IK(t).cat===c).length+S.walls.filter(t=>IK(t).cat===c).length,dex:()=>seenCount(),docDex:()=>DOCS.filter(d=>S.made[d.id]).length,fee:()=>S.fee};
function ensureQ(){S.c=S.c||{};S.vis=S.vis||{};S.win=S.win||{};S.stamp=S.stamp||{n:0,last:'',streak:0};S.story=S.story||{ch:0};S.d=S.d||{}}
function storyNow(){const ch=STORY[S.story.ch];if(!ch)return null;const ts=ch.tasks.map(t=>({...t,v:Math.min(t.n,Math.floor(t.f(QH)))}));return{ch,ts,done:ts.every(t=>t.v>=t.n),cur:ts.find(t=>t.v<t.n)}}
function dailyNow(){const td=today();if(S.d.date!==td){const pool=[...DAILY].sort(()=>Math.random()-.5).slice(0,3);S.d={date:td,list:pool.map(q=>({id:q.id,base:q.f(QH)})),got:[],bonus:0};save()}
 return S.d.list.map((x,i)=>{const q=DAILY.find(d=>d.id===x.id);return{...q,i,v:Math.min(q.n,q.f(QH)-x.base),got:S.d.got.includes(i)}})}
let lastQ='';
function questTick(){ensureQ();const st=storyNow();const ds=dailyNow();const bar=$('qbar');
 const ready=(st&&st.done)||ds.some(d=>d.v>=d.n&&!d.got);$('qb').classList.toggle('hide',!ready);
 if(st){const t=st.done?`🎁 ${st.ch.t} 완료! 보상 받기`:`📜 ${st.cur.x} (${st.cur.v}/${st.cur.n})`;bar.textContent=t;bar.classList.toggle('done',st.done);
  const key=st.ch.t+'|'+st.ts.filter(x=>x.v>=x.n).length;if(lastQ&&key!==lastQ&&lastQ.split('|')[0]===st.ch.t){toast('✅ 퀘스트 완료!');seq([784,988,1175],80,.1)}lastQ=key}else{bar.textContent='📜 모든 스토리를 깼어요! 오늘의 퀘스트를 해 보세요';bar.classList.remove('done')}
 if(TOWN)TOWN.setMarker(st&&!st.done&&st.cur&&st.cur.go||null)}

/* ================= 화면 위 표시 ================= */
const ovl=$('ov');const V=new THREE.Vector3();
function scr(x,y,z){V.set(x,y,z).project(cam);return[(V.x+1)/2*innerWidth,(1-V.y)/2*innerHeight]}
const docImg={};function docIcon(d){if(docImg[d.id])return docImg[d.id];const c=document.createElement('canvas');c.width=c.height=48;const x=c.getContext('2d');x.fillStyle='#6a4024';x.fillRect(10,4,28,38);x.fillStyle='#fffaf0';x.fillRect(12,6,24,34);x.fillStyle=d.col;x.fillRect(12,6,24,8);x.fillStyle='#c8b498';for(let i=0;i<4;i++)x.fillRect(16,18+i*5,16-(i%2)*5,2);return docImg[d.id]=c.toDataURL()}
const pool=new Map();let seen=new Set();
function el(key,cls,html){let e=pool.get(key);if(!e){e=document.createElement('div');ovl.appendChild(e);pool.set(key,e);e._h=null}if(e._h!==html){e.innerHTML=html;e._h=html}if(e.className!==cls)e.className=cls;seen.add(key);return e}
function pos(e,x,y){e.style.left=x+'px';e.style.top=y+'px'}
const floats=[];let fid=0;function flt(p,s,col,coin){floats.push({p,s,col,coin,t:0,id:fid++})}
function fltAt(i,j,s,col,y=1.1){const[x,z]=tileC(i,j);floats.push({x,z,y,s,col,t:0,id:fid++})}
function drawOverlay(dt){seen=new Set();if(MODE==='town'){townOverlay(dt);return}
 for(const it of S.items){if(VISIT||IK(it).kind!=='desk')continue;const[x,z]=tileC(it.i,it.j);const st=deskState(it);const[sx,sy]=scr(x,1.15,z);
  if(st==='idle'){const e=el('d'+it.id,'plus','＋');pos(e,sx,sy);e.onclick=()=>workPanel(it)}
  else if(st==='work'){const p=S.prod[it.id];const k=1-(p.end-now())/p.dur;const e=el('d'+it.id,'pbar',`<i style="width:${(k*100).toFixed(1)}%"></i>`);pos(e,sx,sy)}
  else{const d=DOC[S.prod[it.id].doc];const e=el('d'+it.id,'bub tap',`<img src="${docIcon(d)}" alt="">완성!`);pos(e,sx,sy-4);e.onclick=()=>collect(it)}}
 for(const p of people){const[sx,sy]=scr(p.fi*TS+TS/2,p.animal?.6:1.12,p.fj*TS+TS/2);
  if(p.role==='client'){if(p.st==='wait'){const d=DOC[p.doc];const k=clamp(p.pat/p.maxPat,0,1);const has=(S.stock[d.id]||0)>0;const e=el('c'+p.born,'bub'+(p.vip?' vip':''),`<span class="pat"><i style="width:${(k*100).toFixed(0)}%;background:${k>.5?'#4fc3a1':k>.25?'#ffa63a':'#e0505a'}"></i></span><img src="${docIcon(d)}" alt=""><span class="dn">${d.n}</span>${has?'':'<span class="no">없어요!</span>'}`);pos(e,sx,sy)}
   else if(p.st==='consult'){const e=el('c'+p.born,'bub'+(p.vip?' vip':''),p.real?(p.real.k==='contract'?'✍️ 계약서 작성 중…':'🤝 방문상담 중…'):'상담 중…');pos(e,sx,sy)}}
  if(p.role==='pest'&&p.st!=='leave'){const e=el('p'+p.born,'bub tap pest','！ '+p.pt.n);pos(e,sx,sy);e.onclick=()=>shooPest(p)}}
 for(const f of floats){f.t+=dt;const x=f.p?f.p.fi*TS+TS/2:f.x,z=f.p?f.p.fj*TS+TS/2:f.z;const[sx,sy]=scr(x,f.y||1.1,z);const e=el('f'+f.id,'flt',(f.coin?'<span class="coin" style="width:15px;height:15px;vertical-align:-2px"></span> ':'')+f.s);e.style.color=f.col;e.style.opacity=Math.min(1,(2.2-f.t)*2);pos(e,sx,sy-f.t*24)}
 for(let i=floats.length-1;i>=0;i--)if(floats[i].t>2.2)floats.splice(i,1);
 for(const[k,e]of pool)if(!seen.has(k)){e.remove();pool.delete(k)}}

/* ================= HUD·패널 ================= */
function hud(){$('lv').textContent=S.lv;$('xp').style.width=Math.min(100,S.exp/lvNeed(S.lv)*100)+'%';$('coin').textContent=won(S.coins);$('mood').textContent=moodNow();$('lvname').textContent=PLAYER.name+' · '+titleOf(S.lv);
 $('bb').classList.toggle('hide',S.free===today()&&!(S.tickets>0));$('bb').textContent=S.free!==today()?'무료':S.tickets;}
let tT;function toast(s){const e=$('toast');e.textContent=s;e.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>e.classList.remove('on'),2200)}
let PT=null,PC=0,PTITLE='';
function panel(title,tabs,c0){PTITLE=title;$('pt').textContent=title;PT=tabs;PC=c0||0;$('pn').classList.remove('hide');drawPanel(true)}
function drawPanel(reset){if(!PT)return;const t=$('ptabs');t.innerHTML='';if(PT.length>1)PT.forEach((x,i)=>{const b=document.createElement('button');b.textContent=x.n;if(i===PC)b.className='on';b.onclick=()=>{PC=i;drawPanel(true)};t.appendChild(b)});
 const b=$('pbody');const st=reset?0:b.scrollTop;b.innerHTML='';PT[PC].r(b);b.scrollTop=st;const on=t.querySelector('.on');if(on&&reset)t.scrollLeft=Math.max(0,on.offsetLeft-t.clientWidth/2+on.offsetWidth/2)}
function closePanel(){$('pn').classList.add('hide');PT=null}
$('px').onclick=closePanel;$('pn').addEventListener('click',e=>{if(e.target.id==='pn')closePanel()});
function row(b,img,t,s,btn,fn,dis,lock){const d=document.createElement('div');d.className='it'+(lock?' lock':'');if(img){const im=document.createElement('img');im.src=img;im.alt='';d.appendChild(im)}const g=document.createElement('div');g.className='g';const bb=document.createElement('b');bb.textContent=t;const sm=document.createElement('small');sm.textContent=s||'';g.append(bb,sm);d.appendChild(g);if(btn){const x=document.createElement('button');x.className='btn';x.textContent=btn;x.disabled=!!dis;x.onclick=fn;d.appendChild(x)}b.appendChild(d);return d}
const fmt=s=>s>=3600?`${Math.floor(s/3600)}시간 ${Math.floor(s%3600/60)}분`:s>=60?`${Math.floor(s/60)}분${s%60?` ${s%60}초`:''}`:`${s}초`;

/* 미리보기 그림 */
const RT=new THREE.WebGLRenderTarget(128,128,{samples:4});RT.texture.colorSpace=THREE.SRGBColorSpace;const RTbuf=new Uint8Array(128*128*4);const tcv=document.createElement('canvas');tcv.width=tcv.height=128;const tcx=tcv.getContext('2d');
function freeObj(o){o.traverse(m=>{if(!m.isMesh)return;if(!m.geometry.userData.shared)m.geometry.dispose();(Array.isArray(m.material)?m.material:[m.material]).forEach(x=>{if(x&&!x.userData.shared){if(x.map)x.map.dispose();x.dispose()}})})}
const thumbS=new THREE.Scene();thumbS.add(new THREE.HemisphereLight('#fff','#c9a27a',2));const tl=new THREE.DirectionalLight('#fff',1.6);tl.position.set(3,5,4);thumbS.add(tl);
const thumbC=new THREE.OrthographicCamera(-.6,.6,.6,-.6,.1,50);const THUMB={},TQ=[];let tBusy=false;
function thumbNow(k){if(THUMB[k])return THUMB[k];const o=buildItem(k);if(k.startsWith('desk')&&ITEMS[k].kind==='desk'){const c=chibi(charLook(PLAYER.id));c.position.set(0,.1,.3);c.rotation.y=Math.PI;o.add(c)}
 thumbS.add(o);const b=new THREE.Box3().setFromObject(o),c=b.getCenter(new THREE.Vector3()),sz=b.getSize(new THREE.Vector3());const s=Math.max(sz.x,sz.y,sz.z,.2)*.62;thumbC.left=-s;thumbC.right=s;thumbC.top=s;thumbC.bottom=-s;thumbC.updateProjectionMatrix();thumbC.position.copy(c).add(ITEMS[k].wall?new THREE.Vector3(2,1.5,6):new THREE.Vector3(5,4,5));thumbC.lookAt(c);const prev=rd.getRenderTarget();rd.setRenderTarget(RT);rd.setClearColor(0x000000,0);rd.clear();rd.render(thumbS,thumbC);rd.readRenderTargetPixels(RT,0,0,128,128,RTbuf);rd.setRenderTarget(prev);thumbS.remove(o);freeObj(o);
 const id=tcx.createImageData(128,128);for(let y=0;y<128;y++)id.data.set(RTbuf.subarray((127-y)*512,(128-y)*512),y*512);tcx.putImageData(id,0,0);return THUMB[k]=tcv.toDataURL()}
function thumbAsync(k,img){if(THUMB[k]){img.src=THUMB[k];return}TQ.push([k,img]);pumpThumbs()}
async function pumpThumbs(){if(tBusy)return;tBusy=true;while(TQ.length){const[k,img]=TQ.shift();if(!img.isConnected)continue;await ensure([k]);img.src=thumbNow(k);await new Promise(r=>setTimeout(r,0))}tBusy=false}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);thumbAsync(e.target.dataset.k,e.target)}}),{root:null,rootMargin:'200px'});

/* 서면 작업 */
function workPanel(focus){const tabs=[{n:'추천',id:'rec'},...DOC_CAT_LIST.map(c=>({n:c.n,id:c.id})),{n:'서면 도감',id:'dex'}];
 panel('서면 작업',tabs.map(tb=>({n:tb.n,r:b=>{
  const desks=S.items.filter(t=>IK(t).kind==='desk');
  if(tb.id==='dex'){const made=DOCS.filter(d=>S.made[d.id]).length;b.insertAdjacentHTML('beforeend',`<div class="big">${made} / ${DOCS.length}</div><div class="note" style="text-align:center">한 번이라도 만든 서면이 도감에 올라요</div>`);
   const g=document.createElement('div');g.className='grid';DOCS.forEach(d=>{const c=document.createElement('div');c.className='cd'+(S.made[d.id]?'':' unk');c.innerHTML=`<img src="${docIcon(d)}" alt=""><b>${S.made[d.id]?d.n:'???'}</b><small>${d.catN} · Lv${d.lv}${S.made[d.id]?' · '+S.made[d.id]+'회':''}</small>`;g.appendChild(c)});b.appendChild(g);return}
  desks.forEach((t,n)=>{const st=deskState(t),p=S.prod[t.id];const other=PLAYER.id==='kyw'?'이재현':'김윤환';const who=n===0?PLAYER.name+' 변호사':n===1?other+' 변호사':'반포 인턴 '+(n-1);
   if(st==='idle')row(b,thumbNow2(t.k),`${n+1}번 · ${who}`,t===focus?'여기서 만들어요 ↓':'비어 있어요');
   else{const d=DOC[p.doc],left=Math.max(0,Math.ceil((p.end-now())/1000));const r=row(b,docIcon(d),`${n+1}번 · ${d.n}`,st==='done'?'완성! 서류함에 넣어 주세요':`남은 시간 ${fmt(left)}`,st==='done'?'넣기':null,()=>{collect(t);drawPanel()});if(st==='work'){const bar=document.createElement('div');bar.className='bar';bar.innerHTML=`<i style="width:${100-left*1000/p.dur*100}%"></i>`;r.querySelector('.g').appendChild(bar)}}});
  const idle=desks.find(t=>deskState(t)==='idle');
  let list;if(tb.id==='rec'){const want=[...new Set(people.filter(p=>p.role==='client'&&p.st==='wait'&&!(S.stock[p.doc]>0)).map(p=>p.doc))].map(id=>DOC[id]);const un=unlockedDocs();list=[...want,...un.slice(-10).reverse().filter(d=>!want.includes(d))];
   if(want.length)b.insertAdjacentHTML('beforeend',`<div class="sub">지금 의뢰인이 기다리는 서면이 맨 위에 있어요</div>`)}else list=DOCS.filter(d=>d.cat===tb.id);
  b.insertAdjacentHTML('beforeend',`<div class="sub">만들 서면${idle?'':' (빈 작업대가 없어요)'}</div>`);
  list.forEach(d=>{const lock=d.lv>S.lv;const waiting=people.some(p=>p.role==='client'&&p.st==='wait'&&p.doc===d.id);row(b,docIcon(d),(waiting?'🙋 ':'')+d.n,lock?`레벨 ${d.lv}에 열려요 · ${d.cl}`:`${fmt(d.t)} · ${d.y}장 · 서류함 ${S.stock[d.id]||0}장`,lock?null:'만들기',()=>{const t=(focus&&deskState(focus)==='idle')?focus:S.items.filter(x=>IK(x).kind==='desk').find(x=>deskState(x)==='idle');if(t&&startProd(t,d)){focus=null;drawPanel()}},!idle,lock)})}})))}
function thumbNow2(k){return THUMB[k]||''}
setInterval(()=>{if(PT&&PTITLE==='서면 작업'&&PC<17)drawPanel()},1000);

/* ================= 꾸미기 ================= */
let place=null,editSel=null,deco=false,ghost=null,ghostTile=null;
function itemCard(it,onBuy){const c=document.createElement('div');const lock=it.lv>S.lv&&!it.box;const have=S.seen[it.key];const isT=it.cat==='트로피';const hidden=(it.box||isT)&&!have;
 c.className='cd r'+it.rar+(lock?' lock':'')+(hidden?' unk':'');const img=document.createElement('img');img.alt='';img.dataset.k=it.key;if(!hidden)io.observe(img);c.appendChild(img);
 const cnt=S.inv[it.key]||0;const kd=it.kind;const full=kd==='desk'&&S.items.filter(t=>IK(t).kind==='desk').length>=MAXDESK;
 c.insertAdjacentHTML('beforeend',`<b>${hidden&&!isT?'???':it.n}</b><small>${isT?(have?`♥${it.mood} · 받은 트로피`:'누적 실적 달성 시'):hidden?'깜짝 상자에서만':lock?`Lv.${it.lv}에 열려요`:`♥${it.mood} · ${it.box?'상자 전용':won(it.price)}`}${cnt?` · 창고 ${cnt}`:''}</small>${it.rar?`<i class="rt">${RAR[it.rar].n}</i>`:''}${have?'':'<i class="nw">NEW</i>'}`);
 if(!lock&&!hidden){c.onclick=()=>onBuy(it,full)}return c}
function decoPanel(start){const tabs=[...CATS.map(c=>({n:c,id:c})),{n:'깜짝 상자',id:'box'},{n:'창고',id:'inv'},{n:'도감',id:'dex'},{n:'🏢 확장',id:'grow'}];
 panel('꾸미기 상점',tabs.map(tb=>({n:tb.n,r:b=>{
  if(tb.id==='grow')return growTab(b);if(tb.id==='box')return boxTab(b);if(tb.id==='inv')return invTab(b);if(tb.id==='dex')return dexTab(b);
  if(tb.id==='상담')b.insertAdjacentHTML('beforeend',`<div class="note">의자·소파를 테이블 바로 옆 칸에 두면 상담석이 돼요. 상담석이 많을수록, 분위기(♥)가 높을수록 의뢰인이 자주 오고 수임료도 올라요.</div>`);
  if(tb.id==='귀여움'||tb.id==='신기함')b.insertAdjacentHTML('beforeend',`<div class="note">놓은 뒤에 눌러 보세요. 동물은 울고, 신기한 물건은 저마다 쓸모가 있어요. (커피머신은 직원 속도↑, 음악은 의뢰인 인내심↑, 타임머신은 서면 시간 단축…)</div>`);
  const g=document.createElement('div');g.className='grid';ITEM_LIST.filter(it=>it.cat===tb.id&&(!it.b.nosell||it.cat==='트로피')).sort((a,c)=>(a.lv>S.lv)-(c.lv>S.lv)||a.b.lv-c.b.lv||a.rar-c.rar).forEach(it=>g.appendChild(itemCard(it,(it,full)=>{if(it.cat==='트로피'){if(S.inv[it.key]){closePanel();startPlace(it.key,null,true)}else toast(S.seen[it.key]?'이미 사무소에 놓여 있어요':`${it.n.replace(' 트로피','')} 누적 실적을 달성하면 받아요`);return}if(it.box){if(S.inv[it.key]){closePanel();startPlace(it.key,null,true)}else toast('깜짝 상자에서 나와요');return}if(full){toast(`작업대는 ${MAXDESK}개까지예요`);return}if(S.inv[it.key]){closePanel();startPlace(it.key,null,true);return}if(S.coins<it.price){toast(`${won(it.price-S.coins)} 더 벌어야 해요. 실적을 기록해 보세요`);return}closePanel();startPlace(it.key)})));b.appendChild(g)}})),start||0)}
function boxTab(b){const fr=S.free!==today();b.insertAdjacentHTML('beforeend',`<div class="boxwrap"><div class="gift" id="gift"><div class="lid"></div><div class="bx"></div><div class="rib"></div></div></div><div class="note" style="text-align:center">무엇이 나올지 몰라요! 할로윈 호박등·루돌프·황금 돼지 같은 <b>한정판</b>은 상자에서만 나와요.<br><span style="color:#b8a890">일반 58%</span> · <span style="color:#4fa8e8">희귀 25%</span> · <span style="color:#b06ae8">영웅 12%</span> · <span style="color:#f0a020">전설 5%</span></div>`);
 const tk=S.tickets||0;const bt=document.createElement('button');bt.className='btn';bt.style.width='100%';bt.textContent=fr?'오늘의 무료 상자 열기!':tk?`선물 상자 열기 (${tk}개 남음)`:`상자 사기 · ${won(boxPrice())}`;bt.onclick=()=>{if(fr)S.free=today();else if(tk)S.tickets--;else{if(S.coins<boxPrice()){toast('수임료가 부족해요');return}S.coins-=boxPrice()}openBox(b)};b.appendChild(bt)}
function openBox(b){const it=rollBox();const isNew=!S.seen[it.key];giveItem(it.key);S.boxes=(S.boxes||0)+1;hud();save();questTick();const gf=$('gift');gf.classList.add('shake');SND.magic();
 setTimeout(async()=>{await ensure([it.key]);b.innerHTML='';const d=document.createElement('div');d.className='reveal r'+it.rar;d.innerHTML=`<div class="rays"></div><img src="${thumbNow(it.key)}" alt=""><div class="rn" style="color:${RAR[it.rar].c}">${RAR[it.rar].n}${isNew?' · NEW!':''}</div><b>${it.n}</b><small>♥ +${it.mood} · 창고에 넣었어요</small>`;b.appendChild(d);
  if(it.rar>=2)lvS();else ding();const r=document.createElement('div');r.style.cssText='display:flex;gap:8px;margin-top:10px';const p1=document.createElement('button');p1.className='btn mint';p1.style.flex=1;p1.textContent='바로 놓기';p1.onclick=()=>{closePanel();startPlace(it.key,null,true)};const p2=document.createElement('button');p2.className='btn';p2.style.flex=1;p2.textContent='하나 더!';p2.onclick=()=>drawPanel(true);r.append(p1,p2);b.appendChild(r)},900)}
function invTab(b){const ks=Object.keys(S.inv).filter(k=>S.inv[k]>0&&ITEMS[k]);if(!ks.length){b.insertAdjacentHTML('beforeend','<div class="note">창고가 비었어요. 꾸미기에서 물건을 눌러 "보관"하거나 깜짝 상자를 열면 여기에 들어와요.</div>');return}
 const g=document.createElement('div');g.className='grid';ks.forEach(k=>g.appendChild(itemCard(ITEMS[k],it=>{closePanel();startPlace(it.key,null,true)})));b.appendChild(g)}
function dexTab(b){const n=seenCount();b.insertAdjacentHTML('beforeend',`<div class="big">${n} / ${ITEM_LIST.length}</div><div class="note" style="text-align:center">새 물품을 얻을 때마다 도감이 채워져요. 20종마다 보상! (다음 보상까지 ${20-n%20}종)</div>`);
 CATS.forEach(c=>{const all=ITEM_LIST.filter(i=>i.cat===c),h=all.filter(i=>S.seen[i.key]).length;const r=row(b,null,c,`${h} / ${all.length}`);const bar=document.createElement('div');bar.className='bar';bar.innerHTML=`<i style="width:${h/all.length*100}%"></i>`;r.querySelector('.g').appendChild(bar)});
 b.insertAdjacentHTML('beforeend','<div class="sub">테마별</div>');Object.values(THEME).filter(t=>t.id).forEach(t=>{const all=ITEM_LIST.filter(i=>i.theme===t.id),h=all.filter(i=>S.seen[i.key]).length;row(b,null,`${t.n} 테마 · ${RAR[t.rar].n}`,`${h} / ${all.length}`)})}
function startPlace(k,moving,fromInv){place={k,moving,fromInv,i:Math.floor(S.N/2),j:Math.floor(S.N/2),side:'R',p:1,r:moving?moving.r||0:0};if(!deco){deco=true;$('bDeco').classList.add('on')}ensure([k]).then(()=>{makeGhost();editBar()})}
function ghostify(o){o.traverse(m=>{if(m.isMesh){m.material=(Array.isArray(m.material)?m.material:[m.material]).map(x=>{const n=x.clone();n.userData.shared=0;n.transparent=true;n.opacity=.7;return n});if(m.material.length===1)m.material=m.material[0];m.castShadow=false}})}
function makeGhost(){if(ghost){scene.remove(ghost);freeObj(ghost)}if(ghostTile)scene.remove(ghostTile);ghost=null;if(!place)return;const it=ITEMS[place.k];ghost=it.wall?wallObj({k:place.k,side:place.side,p:place.p}):buildItem(place.k);ghostify(ghost);scene.add(ghost);
 ghostTile=new THREE.Mesh(new THREE.BoxGeometry(TS*.96,.02,TS*.96),new THREE.MeshBasicMaterial({color:'#4fc3a1',transparent:true,opacity:.5}));scene.add(ghostTile);moveGhost()}
function moveGhost(){if(!place||!ghost)return;const it=ITEMS[place.k];const ok=placeValid();ghostTile.material.color.set(ok?'#4fc3a1':'#ff6a7a');
 if(it.wall){if(place.side==='R'){ghost.rotation.y=0;ghost.position.x=place.p*TS+TS/2;ghost.position.z=.02;ghostTile.position.set(place.p*TS+TS/2,WH+.04,0)}else{ghost.rotation.y=R90;ghost.position.x=.02;ghost.position.z=place.p*TS+TS/2;ghostTile.position.set(0,WH+.04,place.p*TS+TS/2)}}
 else{const[x,z]=tileC(place.i,place.j);ghost.position.set(x,0,z);ghost.rotation.y=place.r*R90;ghostTile.position.set(x,.012,z)}}
function editBar(){const e=$('edit');e.classList.remove('hide');e.innerHTML='';const B=(t,c,f)=>{const b=document.createElement('button');b.className='btn '+(c||'');b.textContent=t;b.onclick=f;e.appendChild(b)};
 if(place){const it=ITEMS[place.k];e.insertAdjacentHTML('beforeend',`<span>${it.n} · 놓을 곳을 누르세요</span>`);if(!it.wall&&it.kind!=='seat')B('돌리기','',()=>{place.r=(place.r+1)%4;moveGhost()});B('여기에','mint',confirmPlace);B('취소','gray',()=>{if(place.moving)addBack(place.moving);place=null;makeGhost();editBar()});return}
 if(editSel){const it=IK(editSel);e.insertAdjacentHTML('beforeend',`<span>${it.n}</span>`);B('옮기기','',()=>{const t=editSel;removeItem(t);editSel=null;startPlace(t.k,t)});if(!it.wall&&it.kind!=='seat')B('돌리기','',()=>{editSel.r=((editSel.r||0)+1)%4;objs.get(editSel.id).rotation.y=rotFor(editSel);save()});
  if(!it.b.nosell||it.cat==='트로피'){B('보관','',()=>{if(!canRemove(editSel))return;removeItem(editSel);S.inv[editSel.k]=(S.inv[editSel.k]||0)+1;editSel=null;hud();save();editBar();toast('창고에 넣었어요')});if(it.cat!=='트로피')B(`팔기 +${won(sellPrice(it))}`,'gray',()=>{if(!canRemove(editSel))return;removeItem(editSel);S.coins+=sellPrice(it);editSel=null;hud();save();editBar()})}B('닫기','gray',()=>{editSel=null;editBar()});return}
 e.insertAdjacentHTML('beforeend',`<span>꾸미기 · 물건을 누르면 옮기거나 돌려요</span>`);B('상점','',()=>decoPanel());B('완료','mint',()=>{deco=false;e.classList.add('hide');$('bDeco').classList.remove('on')});$('bDeco').classList.add('on')}
const sellPrice=it=>Math.floor((it.box?(200*(it.rar+1)+it.b.lv*20)*1000:it.price)/2);
function canRemove(t){const it=IK(t);if(it.kind==='desk'&&S.items.filter(x=>IK(x).kind==='desk').length<=1){toast('작업대는 하나는 있어야 해요');return false}if(S.prod[t.id]){toast('작업 중인 작업대예요. 완성한 뒤에 옮겨요');return false}return true}
function addBack(t){if(IK(t).wall){if(!S.walls.includes(t))S.walls.push(t);buildRoom()}else{if(!S.items.includes(t))S.items.push(t);addObj(t);refreshSeats();collectAnims()}}
function removeItem(t){if(IK(t).wall){S.walls=S.walls.filter(x=>x!==t);buildRoom()}else{S.items=S.items.filter(x=>x!==t);const o=objs.get(t.id);if(o){scene.remove(o);freeObj(o);objs.delete(t.id)}refreshSeats();collectAnims()}
 people.forEach(p=>{if(p.seat&&p.seat.t===t&&p.role==='client'&&p.st!=='leave'){p.st='leave';walkTo(p,...DOOR())}})}
function placeValid(){const it=ITEMS[place.k];if(it.wall)return place.p>=0&&place.p<S.N&&!S.walls.some(w=>w.side===place.side&&w.p===place.p)&&!(place.side==='L'&&place.p===S.N-1);
 const{i,j}=place;if(i<0||j<0||i>=S.N||j>=S.N)return false;const[di,dj]=DOOR();if(i===di&&j===dj)return false;if(it.flat)return!S.items.some(t=>t.i===i&&t.j===j&&IK(t).flat);if(blockedTile(i,j))return false;if(people.some(p=>Math.round(p.fi)===i&&Math.round(p.fj)===j))return false;
 const tmp={k:place.k,i,j};S.items.push(tmp);let ok=true;const c=counterT();const tg=[...seats().map(s=>[s.t.i,s.t.j,false]),c?[c.i,c.j,true]:null].filter(Boolean);for(const[a,b,adj]of tg)if(!bfs(...DOOR(),a,b,adj)){ok=false;break}S.items.pop();return ok}
function confirmPlace(){const it=ITEMS[place.k];if(!placeValid()){toast(it.wall?'그 벽에는 놓을 수 없어요':'거기엔 놓을 수 없어요 (길이 막혀요)');return}
 if(!place.moving){if(place.fromInv){if(!(S.inv[place.k]>0)){toast('창고에 없어요');return}S.inv[place.k]--}else{if(S.coins<it.price){toast(`${won(it.price-S.coins)} 더 벌어야 해요`);return}S.coins-=it.price}}
 const t=place.moving||{id:uid++,k:place.k};const isNew=markSeen(place.k);if(!place.moving&&!place.fromInv)S.c.bought=(S.c.bought||0)+1;
 if(it.wall){t.side=place.side;t.p=place.p;S.walls.push(t);buildRoom()}else{t.i=place.i;t.j=place.j;t.r=place.r;S.items.push(t);addObj(t);refreshSeats();collectAnims()}
 coinS();const was=place;place=null;makeGhost();hud();save();questTick();editBar();if(isNew)toast('도감에 새로 올랐어요! '+it.n);if(it.kind==='counter'){initStaff();updateTray()}if(it.kind==='desk')rebuildItems();
 if(!it.wall&&!was.moving&&!was.fromInv&&S.coins>=it.price&&!it.box){/* 같은 것 연속 배치 */}}

/* ================= 물건 눌러 보기 ================= */
const CD=new Map();
const FX={
 meow:{s:'meow',l:['냥~','(서류 위에 철퍼덕)','골골골…','냥냥 펀치!','(키보드를 밟고 지나감)']},woof:{s:'woof',l:['멍멍!','꼬리 프로펠러 가동!','산책 가요?','(의뢰인 신발 냄새를 맡는다)']},hop:{s:'boing',l:['깡총!','당근 주세요','(귀를 쫑긋)']},squeak:{s:'peep',l:['찍찍!','쳇바퀴 100바퀴 달성!','(볼에 해바라기씨 가득)']},waddle:{s:'peep',l:['뒤뚱뒤뚱','펭!','시원한 곳이 좋아요']},
 quack:{s:'quack',l:['꽥!','꽥꽥 (변론 연습 중)']},peep:{s:'peep',l:['삐약!','삐약삐약삐약']},hug:{s:'boing',l:['포근~','꼬옥 안아 줬어요','(말랑말랑)']},bubble:{s:'pop',l:['뽀글뽀글','물고기가 인사해요','(먹이를 줬어요)']},tweet:{s:'tweet',l:['짹짹!','♪ 오늘도 승소~']},
 snow:{s:'jingle',l:['겨울 냄새~','눈사람이 웃었어요']},splash:{s:'pop',l:['푸슉! 물을 뿜었어요','(뿌-우)']},boing:{s:'boing',l:['말랑!','(뾰잉뾰잉)','슬라임이 분열… 하지는 않았어요']},
 justice:{s:'magic',l:['정의의 저울이 반짝!','균형 완벽!']},gavel:{s:'gavel',l:['탕! 탕! 탕!','정숙하십시오!','(판사님 흉내)']},win:{s:'magic',l:['승소 트로피가 빛나요!','오늘도 이기는 날!']},spin:{s:'pop',l:['지구본을 휙 돌렸어요','멈춘 곳: 서초동!','멈춘 곳: 하와이… 휴가 가고 싶다']},
 star:{s:'magic',l:['별똥별 발견!','저 별은 승소별이에요']},fortune:{s:'magic',cd:240,fn:()=>{boost.vip=1;return'수정 구슬: 곧 VIP 의뢰인이 찾아올 운세!'}},ufo:{s:'magic',l:['외계인이 손을 흔들어요','삐리리… 지구 법률 상담 원함']},
 rocket:{s:'rocket',l:['3, 2, 1… 발사!','목표: 승소 행성']},robot:{s:'arcade',l:['삐빅. 판례 1,024건 검색 완료','삐빅. 커피를 드릴까요?','삐빅. 오늘 기일 3건 알림']},light:{s:'pop',l:['반짝','분위기 조명 켜짐']},
 gumball:{s:'coin',l:['데구루루… 딸기맛 껌!','데구루루… 포도맛 껌!','꽝! 껌이 안 나왔어요','데구루루… 황금 껌?! (먹을 순 없어요)']},vending:{s:'coin',cd:90,fn:()=>{boost.staff=40;return'시원한 음료를 직원들에게! 40초간 빨라져요'}},
 arcade:{s:'arcade',l:['하이스코어 갱신!','승소 1UP!','GAME OVER… 한 판 더?']},piano:{s:'note',cd:60,fn:()=>{people.forEach(p=>{if(p.role==='client'&&p.st==='wait')p.pat=Math.min(p.maxPat,p.pat+15)});return'♪ 피아노 연주에 의뢰인들이 편안해졌어요'}},
 coinwish:{s:'coin',l:['동전을 던졌어요… 오늘 수임 계약 성공 기원!','소원: 기각 말고 인용!','퐁당! 소원이 이뤄질 거예요']},jingle:{s:'jingle',l:['메리 크리스마스!','징글벨~ 징글벨~']},treasure:{s:'magic',l:['보물 상자 안에… 오래된 판례집!','반짝반짝 승소 배지 발견','텅… 보물은 의뢰인의 신뢰래요']},
 pop:{s:'pop',l:['둥실둥실','풍선 하나가 천장에 붙었어요']},cake:{s:'jingle',l:['후~ 촛불을 껐어요','개업 축하해요!']},rainbow:{s:'magic',l:['무지개 너머엔 승소가…','행운이 가득!']},
 time:{s:'magic',cd:300,fn:()=>{let n=0;for(const k in S.prod){S.prod[k].end-=60000;n++}save();return n?`시간을 1분 돌렸어요! 서면 ${n}개가 빨라졌어요`:'돌릴 시간이 없어요 (작업 중인 서면 없음)'}},
 tv:{s:'pop',l:['채널: 법정 드라마','채널: 동물농장','채널: 뉴스… 우리 사무소가 나왔다?!']},music:{s:'note',cd:60,fn:()=>{people.forEach(p=>{if(p.role==='client'&&p.st==='wait')p.pat=Math.min(p.maxPat,p.pat+12)});return'♪ 잔잔한 음악에 의뢰인 인내심 +12초'}},
 coffee:{s:'ding',cd:60,fn:()=>{boost.staff=60;return'커피 수혈! 직원들이 1분간 빨라져요'}},blend:{s:'ding',cd:60,fn:()=>{boost.staff=45;return'딸기 스무디! 직원들이 신났어요'}},toast:{s:'ding',l:['띵! 노릇노릇 토스트','(빵이 튀어 올랐다)']},ding:{s:'ding',l:['띵! 도시락 데우기 완료']},cold:{s:'pop',l:['시원~','(야식이 가득)','아이스크림 발견!']},
 cook:{s:'pop',l:['라면 끓이는 중…','야근 메뉴: 김치볶음밥']},wash:{s:'pop',l:['위이잉~','정장 세탁 중']},type:{s:'pop',l:['타닥타닥','판례 검색 중…']},sleep:{s:'pop',l:['쿨쿨… 5분만','야근 후 꿀잠']},bath:{s:'pop',l:['족욕 중… 피로가 풀려요']},
 box:{s:'pop',l:['(텅…)','고양이가 들어가고 싶어해요']},trash:{s:'pop',l:['파지 정리 완료','(초안 17번째)']}};
function tapItem(t,obj){const it=IK(t);if(['귀여움','인형'].includes(it.cat)){S.c.taps=(S.c.taps||0)+1;questTick()}obj.userData.hop=TT;const fx=FX[it.b.fx];const[ti,tj]=t.side?[t.side==='R'?t.p:0,t.side==='R'?0:t.p]:[t.i,t.j];
 if(!fx||it.b.say&&!fx.fn){if(it.b.say){(SND[fx?.s]||pop)();fltAt(ti,tj,pick(it.b.say),'#6a4024');return}fltAt(ti,tj,`${it.n} · ♥${it.mood}`,'#6a4024');pop();return}
 (SND[fx.s]||pop)();const key=t.id+'';const last=CD.get(key)||-1e9;const cd=fx.cd||45;
 if(fx.fn){if(TT-last<cd){fltAt(ti,tj,`조금 뒤에 다시 (${Math.ceil(cd-(TT-last))}초)`,'#a07a58');return}CD.set(key,TT);fltAt(ti,tj,fx.fn(it),'#b06ae8');hud();save();return}
 fltAt(ti,tj,pick(fx.l),'#6a4024')}

/* ================= 메뉴 ================= */
$('bWork').onclick=()=>workPanel();
$('bDeco').onclick=()=>{if(deco){deco=false;place=null;editSel=null;makeGhost();$('edit').classList.add('hide');$('bDeco').classList.remove('on')}else{deco=true;editBar();decoPanel()}};
$('bBox').onclick=()=>{decoPanel(CATS.length)};
$('bQuest').onclick=()=>questPanel();$('qbar').onclick=()=>questPanel();
function questPanel(){questTick();panel('퀘스트',[{n:'스토리',r:b=>{const st=storyNow();if(!st){b.insertAdjacentHTML('beforeend','<div class="big">전설 달성!</div><div class="note" style="text-align:center">8장까지 모두 깼어요. 오늘의 퀘스트로 상자를 모아 보세요.</div>');return}
  b.insertAdjacentHTML('beforeend',`<div class="note"><b style="font-size:18px">${st.ch.t}</b><br>${st.ch.d}<br><small>보상: 깜짝 상자 ${st.ch.rw.tk}개 + ${ITEMS[st.ch.rw.item].n}</small></div>`);
  st.ts.forEach(t=>{const ok=t.v>=t.n;const r=row(b,null,(ok?'✅ ':'⬜ ')+t.x,`${t.v.toLocaleString()} / ${t.n.toLocaleString()}${t.go&&!ok?' · 교대역 지도에 ★ 표시':''}`,!ok&&t.go?'가기':null,()=>{closePanel();setMode('town')});const bar=document.createElement('div');bar.className='bar';bar.innerHTML=`<i style="width:${t.v/t.n*100}%"></i>`;r.querySelector('.g').appendChild(bar)});
  const go=document.createElement('button');go.className='btn';go.style.cssText='width:100%;margin-top:6px;min-height:50px;font-size:18px';go.disabled=!st.done;go.textContent=st.done?'🎁 장 보상 받고 다음 장으로':'모든 임무를 깨면 다음 장이 열려요';go.onclick=()=>{const rw=st.ch.rw;S.tickets=(S.tickets||0)+rw.tk;giveItem(rw.item);S.story.ch++;lvS();confetti(`${st.ch.t.split('·')[0].trim()} 클리어!`);toast(rw.msg);save();questTick();hud();drawPanel(true)};b.appendChild(go);
  b.insertAdjacentHTML('beforeend',`<div class="sub">지난 장</div>`);STORY.slice(0,S.story.ch).forEach(c=>row(b,null,'🏅 '+c.t,'클리어'))}},
 {n:'오늘의 퀘스트',r:b=>{const ds=dailyNow();b.insertAdjacentHTML('beforeend',`<div class="note" style="text-align:center">매일 0시에 바뀌어요. 하나 깰 때마다 깜짝 상자 1개, 셋 다 깨면 1개 더!</div>`);
  ds.forEach(d=>{const ok=d.v>=d.n;const r=row(b,null,(d.got?'🏅 ':ok?'✅ ':'⬜ ')+d.x,`${d.v} / ${d.n}`,d.got?null:ok?'받기':null,()=>{S.d.got.push(d.i);S.tickets=(S.tickets||0)+1;coinS();if(S.d.got.length===3&&!S.d.bonus){S.d.bonus=1;S.tickets++;toast('오늘의 퀘스트 모두 클리어! 보너스 상자')}else toast('깜짝 상자 1개를 받았어요');save();questTick();hud();drawPanel()})});
  b.insertAdjacentHTML('beforeend',`<div class="note">출근 도장 연속 ${S.stamp.streak||0}일 · 7일 연속이면 한정판 확률 상자!</div>`)}}],0)}

function growTab(b){b.insertAdjacentHTML('beforeend',`<div class="note">지금 크기 ${S.N}×${S.N}. 넓히면 상담석과 가구를 더 놓을 수 있어요.</div>`);SIZES.forEach(([n,cost,lv])=>{if(n<=S.N)return;const can=S.N===n-1;row(b,null,`${n}×${n} 사무소`,`레벨 ${lv} · ${cost.toLocaleString()} 수임료`,can?'넓히기':null,()=>{if(S.lv<lv){toast(`레벨 ${lv}부터 넓힐 수 있어요`);return}if(S.coins<cost){toast('수임료가 부족해요');return}S.coins-=cost;S.N=n;lvS();buildRoom();rebuildItems();initStaff();centerCam();hud();save();closePanel();toast(`사무소가 ${n}×${n}로 넓어졌어요!`)},false,!can)})}
$('bGrow').onclick=()=>wardPanel(PLAYER.id);
$('bInfo').onclick=()=>ledgerPanel(1);$('fab').onclick=()=>ledgerPanel(0);
const ymd=t=>{const d=new Date(t);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
let recKind='visit';
function ledgerPanel(tab){const L=S.ledger;panel('수임 장부',[
 {n:'기록하기',r:b=>{const td=ymd(Date.now()),mo=td.slice(0,7);const sum=f=>L.filter(f).reduce((a,e)=>a+e.a,0);
  b.insertAdjacentHTML('beforeend',`<div class="note" style="text-align:center">오늘 <b>${won(sum(e=>e.d===td))}</b> · 이번 달 <b>${won(sum(e=>e.d.startsWith(mo)))}</b><br><small>실제로 한 상담·수임만 기록하세요. 게임 수임료는 여기서만 생겨요.</small></div>`);
  const kw=document.createElement('div');kw.className='kinds';for(const[k,v]of Object.entries(KIND)){const bt=document.createElement('button');bt.className='kind'+(k===recKind?' on':'');bt.innerHTML=`<b>${v.ic}</b>${v.n}<small>${v.amt?won(v.amt):'직접 입력'}</small>`;bt.onclick=()=>{recKind=k;drawPanel()};kw.appendChild(bt)}b.appendChild(kw);
  const f=document.createElement('div');f.className='form';f.innerHTML=`<label>금액(원)<input id="rAmt" type="text" inputmode="numeric" autocomplete="off"></label><div class="quick" id="rQ"></div><label>날짜<input id="rDate" type="date"></label><label>메모 (의뢰인·사건, 선택)<input id="rMemo" type="text" maxlength="40" placeholder="예: 토렌트 고소 사건"></label>`;b.appendChild(f);
  const am=f.querySelector('#rAmt');am.value=KIND[recKind].amt?KIND[recKind].amt.toLocaleString():'';am.oninput=()=>{const n=am.value.replace(/[^0-9]/g,'');am.value=n?Number(n).toLocaleString():''};
  [10000,100000,1000000,-10000].forEach(v=>{const q=document.createElement('button');q.className='btn gray';q.textContent=(v>0?'+':'')+won(v).replace('원','');q.onclick=()=>{const n=Math.max(0,Number(am.value.replace(/[^0-9]/g,''))+v);am.value=n?n.toLocaleString():''};f.querySelector('#rQ').appendChild(q)});
  f.querySelector('#rDate').value=td;const go=document.createElement('button');go.className='btn';go.style.cssText='width:100%;margin-top:10px;min-height:52px;font-size:18px';go.textContent=`${KIND[recKind].ic} ${KIND[recKind].n} 기록하기`;
  go.onclick=()=>{const a=Number(am.value.replace(/[^0-9]/g,''));if(!a){toast('금액을 넣어 주세요');return}if(a>100000000&&!go.dataset.k){go.dataset.k=1;go.textContent=`${won(a)} 맞나요? 한 번 더 누르세요`;return}record(recKind,a,f.querySelector('#rMemo').value.trim(),f.querySelector('#rDate').value||td)};b.appendChild(go)}},
 {n:'내역',r:b=>{if(!L.length){b.insertAdjacentHTML('beforeend','<div class="note">아직 기록이 없어요.</div>');return}
  b.insertAdjacentHTML('beforeend',`<div class="note" style="text-align:center">총 ${L.length}건 · 누적 ${won(L.reduce((a,e)=>a+e.a,0))}<br><small>잘못 넣은 기록은 지우면 수임료·경험치에서 빠져요</small></div>`);
  [...L].sort((a,c)=>c.d.localeCompare(a.d)||c.t-a.t).slice(0,200).forEach(e=>{const r=row(b,null,`${KIND[e.k]?.ic||'💰'} ${KIND[e.k]?.n||'수입'} · ${won(e.a)}`,`${e.d}${e.m?' · '+e.m:''}`,'지우기',()=>{const x=r.querySelector('.btn');if(!x.dataset.k){x.dataset.k=1;x.textContent='정말?';return}unrecord(e)})})}},
 {n:'통계',r:b=>{const mons=[...new Set(L.map(e=>e.d.slice(0,7)))].sort().reverse().slice(0,12);b.insertAdjacentHTML('beforeend',`<div class="big">${won(S.fee)}</div><div class="note" style="text-align:center">누적 수입 · Lv.${S.lv} ${titleOf(S.lv)} (1만 원 = 경험치 1)</div>`);
  if(mons.length){const mx=Math.max(...mons.map(m=>L.filter(e=>e.d.startsWith(m)).reduce((a,e)=>a+e.a,0)));mons.forEach(m=>{const es=L.filter(e=>e.d.startsWith(m));const t=es.reduce((a,e)=>a+e.a,0);const c=k=>es.filter(e=>e.k===k).length;const r=row(b,null,`${m.replace('-','년 ')}월 · ${won(t)}`,`전화 ${c('phone')} · 방문 ${c('visit')} · 수임 ${c('contract')}${c('etc')?' · 기타 '+c('etc'):''}`);const bar=document.createElement('div');bar.className='bar';bar.innerHTML=`<i style="width:${t/mx*100}%"></i>`;r.querySelector('.g').appendChild(bar)})}
  b.insertAdjacentHTML('beforeend',`<div class="note">${dbReady?'☁️ 장부는 계정에 저장돼서 다른 기기에서 열어도 그대로예요.':'이 기기 안에만 저장되고 있어요.'}<br>물품 도감 ${seenCount()}/${ITEM_LIST.length} · 서면 도감 ${DOCS.filter(d=>S.made[d.id]).length}/${DOCS.length} · 사무소 의뢰인 ${S.served}명</div>`);
  const rs=document.createElement('button');rs.className='btn gray';rs.textContent='꾸미기만 처음부터 (장부는 남겨요)';rs.onclick=()=>{if(rs.dataset.k){const keep={ledger:S.ledger,coins:S.coins,fee:S.fee,lv:S.lv,exp:S.exp,logs:S.logs};S=Object.assign(fresh(),keep,{help:1});people.forEach(p=>scene.remove(p.mesh));people=[];boot(true)}else{rs.dataset.k=1;rs.textContent='정말요? 한 번 더'}};b.appendChild(rs)}}],tab||0)}
function checkTrophy(){const n=Math.min(30,Math.floor(S.fee/1e8));S.tro=S.tro||0;if(n>S.tro){for(let i=S.tro+1;i<=n;i++)giveItem('d_tr'+i);const last=n;S.tro=n;setTimeout(()=>{confetti(`누적 ${last}억 달성!`);lvS();panel(`${last}억 트로피!`,[{n:'',r:b=>{b.insertAdjacentHTML('beforeend',`<div class="reveal r3"><div class="rays"></div><img src="${thumbNow('d_tr'+last)}" alt=""><div class="rn" style="color:#f0a020">누적 실적 ${last}억 원</div><b>${ITEMS['d_tr'+last].n}</b><small>창고에 넣었어요</small></div>`);const x=document.createElement('button');x.className='btn mint';x.style.cssText='width:100%;margin-top:10px;min-height:50px';x.textContent='사무소에 바로 놓기';x.onclick=()=>{closePanel();if(MODE==='town')setMode('office');startPlace('d_tr'+last,null,true)};b.appendChild(x)}}])},1200);save()}}
function record(k,a,m,d){const e={id:'e'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),t:Date.now(),d,k,a,m};S.ledger.push(e);S.coins+=a;S.fee+=a;S.logs=(S.logs||0)+1;closePanel();
 dbLedger(e);realEvent(e);gainExp(a/10000);ensure(['d_tr1']).then(checkTrophy);questTick();hud();save()}
function unrecord(e){S.ledger=S.ledger.filter(x=>x!==e);S.coins-=e.a;S.fee-=e.a;S.exp=Math.max(0,S.exp-e.a/10000);dbLedger(e,1);hud();save();drawPanel();toast('기록을 지웠어요')}
function realEvent(e){const v=KIND[e.k];const me=S.items.find(t=>IK(t).kind==='desk');const[i,j]=me?[me.i,me.j]:[2,2];
 if(e.k==='phone'||e.k==='etc'){seq([1320,1320,0,1320,1320],90,.08,'square',.03);fltAt(i,j,`${v.ic} ${v.n} 완료!`,'#2a6a8a',1.4);setTimeout(()=>fltAt(i,j,'+'+won(e.a),'#d89010',1.5),500);cheerAll(1.5);return}
 spawnReal(e)}
function spawnReal(e){const busy=new Set(people.filter(p=>p.seat).map(p=>p.seat.t));const free=seats().filter(s=>!busy.has(s.t));const ct=e.k==='contract';
 const look=ct?{suit:'#f2c43a',hair:'#2a2433',pants:'#8a6a1a',crown:1,tie:'#e04a4a'}:CLOOK();const[di,dj]=DOOR();
 const p=mkPerson({role:'client',look,doc:DOCS[0].id,fi:di,fj:dj,path:[],st:'enter',seat:free[0]||null,pat:999,maxPat:999,born:TT+Math.random(),real:e,vip:ct});
 if(!p.seat||!walkTo(p,p.seat.t.i,p.seat.t.j)){p.seat={t:{i:di,j:dj,k:'chair'},face:'e'};p.st='consult';p.ct=2}people.push(p);
 toast(ct?'✍️ 수임 계약 의뢰인이 들어와요!':'🤝 방문상담 의뢰인이 들어와요');beep(880,.05)}
function realDone(p){const e=p.real;const ct=e.k==='contract';flt(p,'+'+won(e.a),'#d89010',1);setTimeout(()=>flt(p,ct?'계약서에 사인했어요! 잘 부탁드려요':'상담 덕분에 마음이 놓여요','#2a6a8a'),400);
 if(ct){lvS();confetti();cheerAll(3)}else{coinS();cheerAll(1.2)}p.st='leave';p.cheer=1.5;walkTo(p,...DOOR());save()}
function cheerAll(d){people.forEach(q=>{if(q.role==='staff')q.cheer=d})}
function confetti(msg){const box=document.createElement('div');box.className='confetti';const cs=['#ff7f96','#ffd84a','#5ad8ff','#7ae08a','#c88ae8','#ff9a3a'];for(let k=0;k<70;k++){const c=document.createElement('i');c.style.left=Math.random()*100+'%';c.style.background=cs[k%6];c.style.animationDelay=Math.random()*.6+'s';c.style.animationDuration=1.8+Math.random()*1.4+'s';c.style.transform=`rotate(${Math.random()*360}deg)`;box.appendChild(c)}
 const t=document.createElement('div');t.className='bigmsg';t.textContent=msg||'수임 계약 체결!';box.appendChild(t);document.body.appendChild(box);setTimeout(()=>box.remove(),3600)}
function levelUp(){lvS();const nd=DOCS.filter(d=>d.lv===S.lv),ni=ITEM_LIST.filter(i=>i.lv===S.lv&&!i.box),ns=SIZES.find(s=>s[2]===S.lv);
 setTimeout(()=>panel(`레벨 ${S.lv}!`,[{n:'',r:b=>{b.insertAdjacentHTML('beforeend',`<div class="big">LEVEL UP! Lv.${S.lv}</div><div class="note" style="text-align:center">${titleOf(S.lv)} · 수임 ${S.served}건 · 누적 수임료 ${S.fee.toLocaleString()}<br>선물로 물품 하나를 창고에 넣었어요!</div>`);
  const bx=rollBox(S.lv%5===0?2:0);giveItem(bx.key);row(b,'',`선물: ${bx.n}`,RAR[bx.rar].n).querySelector('img')?.remove();
  nd.forEach(d=>row(b,docIcon(d),`새 서면: ${d.n}`,`${d.cl}이 찾아오기 시작해요`));if(ni.length){b.insertAdjacentHTML('beforeend',`<div class="sub">새 물품 ${ni.length}종</div>`);const g=document.createElement('div');g.className='grid';ni.slice(0,12).forEach(it=>g.appendChild(itemCard(it,()=>{closePanel();startPlace(it.key)})));b.appendChild(g)}
  if(ns)row(b,null,`사무소 확장 가능: ${ns[0]}×${ns[0]}`,'확장 메뉴에서 넓힐 수 있어요')}}]),400)}

/* ================= 입력 ================= */
const ray=new THREE.Raycaster(),NDC=new THREE.Vector2(),FLOOR=new THREE.Plane(new THREE.Vector3(0,1,0),0);
function setRay(cx,cy){NDC.set(cx/innerWidth*2-1,-(cy/innerHeight)*2+1);ray.setFromCamera(NDC,cam)}
function tileFromRay(){const p=new THREE.Vector3();if(!ray.ray.intersectPlane(FLOOR,p))return null;return[Math.floor(p.x/TS),Math.floor(p.z/TS)]}
const ptrs=new Map();let drag=null,pinch0=null;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});if(ptrs.size===1)drag={x:e.clientX,y:e.clientY,t:target.clone(),moved:false};if(ptrs.size===2){const[a,b]=[...ptrs.values()];pinch0={d:Math.hypot(a.x-b.x,a.y-b.y),z:zoom};drag=null}});
cv.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(pinch0&&ptrs.size===2){const[a,b]=[...ptrs.values()];zoom=clamp(pinch0.z*Math.hypot(a.x-b.x,a.y-b.y)/pinch0.d,.6,2.6);fitCam();return}
 if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>6)drag.moved=true;
 if(place){hover(e.clientX,e.clientY);return}
 if(drag.moved){const upp=(cam.top-cam.bottom)/innerHeight;const right=new THREE.Vector3(1,0,-1).normalize(),fwd=new THREE.Vector3(-1,0,-1).normalize();const t=drag.t.clone().addScaledVector(right,-dx*upp).addScaledVector(fwd,dy*upp*1.35);if(MODE==='town'){t.x=clamp(t.x,TOWNX-50,TOWNX+40);t.z=clamp(t.z,-45,40);target.copy(t);fitCam();placeSun()}else{const c=S.N*TS/2,lim=S.N*TS*.7;t.x=clamp(t.x,c-lim,c+lim);t.z=clamp(t.z,c-lim,c+lim);target.copy(t);fitCam()}}});
cv.addEventListener('pointerup',e=>{ptrs.delete(e.pointerId);if(ptrs.size<2)pinch0=null;if(!drag)return;const mv=drag.moved;drag=null;if(!mv||place)tap(e.clientX,e.clientY)});
cv.addEventListener('wheel',e=>{e.preventDefault();zoom=clamp(zoom*(e.deltaY<0?1.1:.9),.6,2.6);fitCam()},{passive:false});
$('zin').onclick=()=>{zoom=clamp(zoom*1.2,.6,2.6);fitCam()};$('zout').onclick=()=>{zoom=clamp(zoom/1.2,.6,2.6);fitCam()};
function hover(cx,cy){setRay(cx,cy);const it=ITEMS[place.k];if(it.wall){const h=ray.intersectObjects(wallMeshes,false)[0];if(h){const side=h.object.userData.wall;place.side=side;place.p=clamp(Math.floor((side==='R'?h.point.x:h.point.z)/TS),0,S.N-1)}}else{const t=tileFromRay();if(t){place.i=t[0];place.j=t[1]}}moveGhost()}
function hitItem(){const ws=[];room.traverse(m=>{if(m.isMesh&&m.userData.wallItem)ws.push(m)});const hw=ray.intersectObjects(ws,false)[0];const meshes=[];for(const[,o]of objs)o.traverse(m=>{if(m.isMesh&&m.userData.item)meshes.push(m)});const hi=ray.intersectObjects(meshes,false)[0];
 if(hw&&(!hi||hw.distance<hi.distance))return{t:hw.object.userData.wallItem,wall:1,d:hw.distance};if(hi)return{t:hi.object.userData.item,d:hi.distance};return null}
function tap(cx,cy){if(!$('pn').classList.contains('hide'))return;if(VISIT&&MODE!=='town'){setRay(cx,cy);const h=hitItem();if(h){const o=h.wall?new THREE.Object3D():objs.get(h.t.id);tapItem(h.t,o||new THREE.Object3D())}return}if(MODE==='town'){townTap(cx,cy);return}if(place){hover(cx,cy);return}
 setRay(cx,cy);
 if(deco){const h=hitItem();if(h){editSel=h.t;editBar()}return}
 const pm=[];people.forEach(p=>p.mesh.traverse(m=>{if(m.isMesh){m.userData.person=p;pm.push(m)}}));const hp=ray.intersectObjects(pm,false)[0];const h=hitItem();
 if(hp&&(!h||hp.distance<=h.d+.05)){const p=hp.object.userData.person;if(p.role==='pest'){shooPest(p);return}if(p.role==='client'){const d=DOC[p.doc];flt(p,p.st==='wait'?`${d.n} 주세요!`:p.st==='consult'?'상담 중이에요':'안녕히 계세요!','#6a4024')}else if(p.role==='staff'&&!VISIT){wardPanel(p.id);return}else flt(p,pick(['기일은 제가 챙길게요!','서류함 확인 완료!','오늘도 힘내요!','의뢰인 응대 중이에요','커피 한 잔 하실래요?']),'#6a4024');pop();return}
 if(h){const t=h.t;if(!h.wall&&IK(t).kind==='desk'){if(deskState(t)==='done'){collect(t);return}workPanel(t);return}
  if(!h.wall&&IK(t).kind==='counter'){const l=DOCS.filter(d=>S.stock[d.id]);toast(l.length?'서류함: '+l.slice(0,5).map(d=>`${d.n} ${S.stock[d.id]}`).join(', ')+(l.length>5?` 외 ${l.length-5}종`:''):'서류함이 비었어요. 작업대에서 서면을 만들어요');return}
  if(!h.wall&&IK(t).kind==='seat'&&!seats().some(s=>s.t===t)){toast('테이블 바로 옆 칸에 두어야 상담석이 돼요');return}
  const o=h.wall?null:objs.get(t.id);let wo=null;if(h.wall)room.children.forEach(c=>{let f=false;c.traverse(m=>{if(m.userData.wallItem===t)f=true});if(f)wo=c});tapItem(t,o||wo||new THREE.Object3D())}}

/* ================= 움직임 ================= */
function runAnims(t){for(const m of anims){const u=m.userData,a=u.anim,ph=u.ph||0,b=u.base;if(!b)continue;
 switch(a){case'wag':m.rotation.y=u.rot.y+Math.sin(t*6)*.5;break;case'wheel':m.rotation.z=t*4;break;case'run':m.position.y=b.y+Math.abs(Math.sin(t*14))*.01;break;case'waddle':m.rotation.z=Math.sin(t*3)*.08;break;
  case'peck':m.rotation.x=Math.max(0,Math.sin(t*3+m.position.x*20))*.5;break;case'orbit':{const s=u.sp||1;m.position.set(Math.cos(t*s)*.06,b.y+Math.sin(t*2*s)*.01,Math.sin(t*s)*.06);m.rotation.y=-t*s;break}
  case'hopbird':m.position.y=b.y+Math.abs(Math.sin(t*3))*.04;break;case'breathe':m.scale.set(1,1+Math.sin(t*2)*.05,1);break;case'swing':m.position.x=b.x+Math.sin(t*2)*.04;break;case'bob':m.position.y=b.y+Math.sin(t*2+ph)*.03;break;
  case'spout':m.scale.setScalar(.6+Math.abs(Math.sin(t*1.5))*.6);break;case'squash':m.scale.set(1+Math.sin(t*3)*.06,.75-Math.sin(t*3)*.06,1+Math.sin(t*3)*.06);break;case'tilt':m.rotation.z=Math.sin(t*1.2)*.12;break;
  case'gavel':m.rotation.z=.3+Math.max(0,Math.sin(t*2))*.5;break;case'spin':m.rotation.y=t*2;break;case'spinY':m.rotation.y=t*.8;break;case'swim':{const s=u.sp||1;m.position.x=Math.sin(t*s)*.22;m.rotation.y=Math.cos(t*s)>0?0:Math.PI;break}
  case'sway':m.rotation.z=Math.sin(t*1.5+b.x*10)*.15;break;case'pulse':m.scale.setScalar(1+Math.sin(t*3)*.06);if(m.material.emissiveIntensity!=null)m.material.emissiveIntensity=.6+Math.sin(t*3)*.3;break;
  case'ufo':m.position.y=b.y+Math.sin(t*2)*.04;m.rotation.y=t*1.5;break;case'flame':m.scale.set(1,.8+Math.random()*.5,1);break;case'blink':m.scale.y=(Math.sin(t*1.3)>.97)?.1:1;break;case'look':m.rotation.y=Math.sin(t*.7)*.5;break;
  case'lava':m.position.y=.17+(Math.sin(t*.6+ph)+1)*.13;m.scale.setScalar(.8+Math.sin(t+ph)*.3);break;case'note':m.position.y=b.y+((t*.5)%1)*.2;m.visible=((t*.5)%1)<.8;break;
  case'drop':{const k=(t*.8+ph)%1,an=ph*Math.PI*2;m.position.set(Math.cos(an)*.18*k,.45+k*.12-k*k*.45,Math.sin(an)*.18*k);break}case'twinkle':m.material.emissiveIntensity=.3+((Math.sin(t*4+ph)+1)/2)*1.2;break;
  case'lid':m.rotation.x=-Math.max(0,Math.sin(t*.8))*.5;break;case'balloon':m.rotation.z=Math.sin(t*1.2+ph)*.08;m.rotation.x=Math.cos(t+ph)*.06;break;case'flicker':m.scale.setScalar(.8+Math.random()*.4);break;
  case'glowRain':break;case'gyro0':m.rotation.x=t*1.5;break;case'gyro1':m.rotation.y=t*2;m.rotation.x=R90;break;case'gyro2':m.rotation.z=t*2.5;m.rotation.y=R90;break;case'hand':m.rotation.z=-t*.5;break;
  case'neon':m.material.emissiveIntensity=(Math.sin(t*9)>.95)?.2:.8;break;case'flag':m.rotation.x=R90+Math.sin(t*3+ph)*.25;break;
  case'fan':m.rotation.z=t*18;break;case'pendulum':m.rotation.z=Math.sin(t*3)*.35;break;case'turn':m.rotation.y=t*.9;break;case'mist':{const k=(t*.6+ph)%1;m.position.y=b.y+k*.08;m.scale.setScalar(.6+k*.8);m.traverse(c=>{if(c.material&&c.material.transparent)c.material.opacity=.5*(1-k)});break}case'snowfall':{const k=(t*.25+ph)%1;m.position.y=b.y+.06-k*.12;break}case'sparkle':{const r=.25;m.position.set(Math.cos(t+ph)*r,.5+Math.sin(t*2+ph)*.15,Math.sin(t+ph)*r);m.rotation.y=t*3;m.scale.setScalar(.6+Math.abs(Math.sin(t*3+ph))*.6);break}}}}

/* ================= 루프 ================= */
let last=performance.now();
function loop(t){const dt=Math.min(.05,(t-last)/1000);last=t;update(dt);
 for(const p of people){p.mesh.position.set(p.fi*TS+TS/2,0,p.fj*TS+TS/2);if(p.face!=null)p.mesh.rotation.y=p.face;const sit=p.role==='client'&&!p.path.length&&(p.st==='wait'||p.st==='consult')&&p.seat&&p.seat.t.id;
  if(sit){p.mesh.position.y=IK(p.seat.t).b.sy||.15;const d={e:-1,w:1}[p.seat.face]||0,dz={s:-1,n:1}[p.seat.face]||0;p.mesh.position.x+=d*.08;p.mesh.position.z+=dz*.08}
  if(p.mesh.userData.legs){if(p.cheer>0&&!p.path.length){p.cheer-=dt;animChibi(p.mesh,TT,'cheer')}else animChibi(p.mesh,TT+(p.born||0),p.path.length?'walk':sit?'sit':'idle')}else if(p.path.length)p.mesh.position.y=Math.abs(Math.sin(TT*10))*.03}
 for(const it of S.items){const o=objs.get(it.id);if(!o)continue;if(o.userData.worker)animChibi(o.userData.worker,TT+it.id,deskState(it)==='work'?'type':'sit');if(o.userData.hop!=null){const k=TT-o.userData.hop;if(k<.4){const s=1+Math.sin(k/.4*Math.PI)*.15;o.scale.set(1/Math.sqrt(s),s,1/Math.sqrt(s))}else{o.scale.set(1,1,1);o.userData.hop=null}}}
 runAnims(TT);if(TOWN&&MODE==='town')TOWN.update(dt,TT);rd.render(scene,cam);drawOverlay(dt);requestAnimationFrame(loop)}

/* ================= 옷장 화면 ================= */
const RTB=new THREE.WebGLRenderTarget(256,256,{samples:4});RTB.texture.colorSpace=THREE.SRGBColorSpace;const RTBbuf=new Uint8Array(256*256*4);const tcvB=document.createElement('canvas');tcvB.width=tcvB.height=256;const tcxB=tcvB.getContext('2d');
const LTH={};
function lookThumb(look,mode,big){const key=JSON.stringify(look)+mode+(big?1:0);if(LTH[key])return LTH[key];const c=chibi(look);c.rotation.y=-.35;thumbS.add(c);
 const sz=big?256:128,rt=big?RTB:RT,buf=big?RTBbuf:RTbuf,cvx=big?tcxB:tcx,cvv=big?tcvB:tcv;
 let cy,s;if(mode==='face'){cy=.66;s=.3}else{cy=.42;s=.5}thumbC.left=-s;thumbC.right=s;thumbC.top=s;thumbC.bottom=-s;thumbC.updateProjectionMatrix();thumbC.position.set(0,cy+.3,4);thumbC.lookAt(0,cy,0);
 const prev=rd.getRenderTarget();rd.setRenderTarget(rt);rd.setClearColor(0x000000,0);rd.clear();rd.render(thumbS,thumbC);rd.readRenderTargetPixels(rt,0,0,sz,sz,buf);rd.setRenderTarget(prev);thumbS.remove(c);freeObj(c);
 const id=cvx.createImageData(sz,sz);for(let y=0;y<sz;y++)id.data.set(buf.subarray((sz-1-y)*sz*4,(sz-y)*sz*4),y*sz*4);cvx.putImageData(id,0,0);return LTH[key]=cvv.toDataURL()}
let WT=null;
const SLOTS=[{s:'hs',n:'짧은 머리',list:()=>WARD.HAIRS.filter(x=>x.g==='s'),mode:'face'},{s:'hs',n:'긴·묶은 머리',list:()=>WARD.HAIRS.filter(x=>x.g==='l'),mode:'body'},{s:'hc',n:'염색',list:()=>WARD.COLORS,mode:'face'},{s:'out',n:'정장·오피스',list:()=>WARD.OUTFITS.filter(x=>x.g==='s'),mode:'body'},{s:'out',n:'일상복',list:()=>WARD.OUTFITS.filter(x=>x.g==='d'),mode:'body'},{s:'out',n:'드레스·한복',list:()=>WARD.OUTFITS.filter(x=>x.g==='r'),mode:'body'},{s:'out',n:'코스튬',list:()=>WARD.OUTFITS.filter(x=>x.g==='c'),mode:'body'},{s:'hat',n:'모자',list:()=>WARD.HATS.filter(x=>x.g==='t'),mode:'face'},{s:'hat',n:'머리띠·핀',list:()=>WARD.HATS.filter(x=>x.g==='b'),mode:'face'},{s:'gl',n:'안경·얼굴',list:()=>WARD.GLASSES,mode:'face'}];
function wardPanel(cid,tab){ensureWard();WT={cid:cid||PLAYER.id,try:null};const mine=[PLAYER.id,PLAYER.id==='kyw'?'ljh':'kyw','kyh','shs'];
 panel('옷장 · 미용실',SLOTS.map(sl=>({n:sl.n,r:b=>{const cur=charLook(WT.cid);const look=WT.try&&WT.try.slot===sl.s?{...cur,[sl.s]:WT.try.id}:cur;
  const ch=document.createElement('div');ch.className='chips';mine.forEach(c=>{const x=document.createElement('button');x.className=c===WT.cid?'on':'';x.textContent=CHARS[c];x.onclick=()=>{WT.cid=c;WT.try=null;drawPanel()};ch.appendChild(x)});b.appendChild(ch);
  const pv=document.createElement('div');pv.className='wprev';pv.innerHTML=`<img src="${lookThumb(look,'body',1)}" alt=""><div></div>`;const info=pv.querySelector('div');
  if(WT.try&&WT.try.slot===sl.s){const it=WARD.BY[WT.try.id];info.innerHTML=`<b>${it.n}</b><small>미리 입어 보는 중 · ${won(it.price)}</small>`;const by=document.createElement('button');by.className='btn';const lk=it.lv>S.lv;by.textContent=lk?`Lv.${it.lv}부터 살 수 있어요`:`사서 입기 · ${won(it.price)}`;if(lk)by.disabled=true;by.onclick=()=>{if(lk)return;if(S.coins<it.price){toast(`${won(it.price-S.coins)} 더 벌어야 해요`);return}S.coins-=it.price;S.ward.own[it.id]=1;equip(WT.cid,sl.s,it.id);WT.try=null;coinS();confetti('새 스타일!');hud();save();drawPanel()};const cn=document.createElement('button');cn.className='btn gray';cn.textContent='벗기';cn.onclick=()=>{WT.try=null;drawPanel()};info.append(by,cn)}
  else info.innerHTML=`<b>${CHARS[WT.cid]}</b><small>카드를 누르면 바로 입어 볼 수 있어요. 가진 건 눌러서 바로 갈아입어요.</small>`;b.appendChild(pv);
  const g=document.createElement('div');g.className='grid';
  if(sl.s==='hat'||sl.s==='gl'){const nc=document.createElement('div');nc.className='cd'+(!cur[sl.s]?' eq':'');nc.innerHTML=`<img alt="" src="${lookThumb({...cur,[sl.s]:null},'face')}"><b>없음</b><small>${!cur[sl.s]?'착용 중':'벗기'}</small>`;nc.onclick=()=>{equip(WT.cid,sl.s,null);drawPanel()};g.appendChild(nc)}
  sl.list().forEach(it=>{const own=S.ward.own[it.id],lock=it.lv>S.lv&&!own,on=cur[sl.s]===it.id,tr=WT.try&&WT.try.id===it.id;const c=document.createElement('div');c.className='cd'+(on?' eq':'')+(tr?' tr':'')+(lock?' lock':'')+(it.price>=500000?' r3':it.price>=200000?' r2':'');
   const img=document.createElement('img');img.alt='';c.appendChild(img);c.insertAdjacentHTML('beforeend',`<b>${it.n}</b><small>${on?'착용 중':own?'보유 · 눌러서 입기':lock?`Lv.${it.lv} · 입어 보기만`:won(it.price)}</small>`);
   const tl={...cur,[sl.s]:it.id};wq.push([img,tl,sl.mode]);setTimeout(pumpW,0);
   c.onclick=()=>{if(own){equip(WT.cid,sl.s,it.id);WT.try=null}else WT.try={slot:sl.s,id:it.id};pop();drawPanel()};g.appendChild(c)});b.appendChild(g)}})),SLOTS.findIndex(x=>x.s===tab)>0?SLOTS.findIndex(x=>x.s===tab):0)}
const wq=[];let wBusy=false;async function pumpW(){if(wBusy)return;wBusy=true;while(wq.length){const[img,l,m]=wq.shift();if(!img.isConnected)continue;img.src=lookThumb(l,m);await new Promise(r=>setTimeout(r,0))}wBusy=false}
function equip(cid,slot,id){S.ward.look[cid]={...charLook(cid),[slot]:id};delete S.ward.look[cid].ward;save();rebuildItems();initStaff();if(cid===PLAYER.id)$('icGrow').src=lookThumb(charLook(PLAYER.id),'face');toast(`${CHARS[cid]} 스타일 변경!`)}
/* ================= 교대역 마을 ================= */
function setMode(m){if(m===MODE)return;MODE=m;if(m==='town'){S.vis.town=1;if(deco){deco=false;place=null;editSel=null;makeGhost();$('edit').classList.add('hide');$('bDeco').classList.remove('on')}}
 zoom=1;centerCam();$('bTown').innerHTML=m==='town'?'🏢 사무소':'🚇 교대역';document.body.classList.toggle('town',m==='town');questTick();save();beep(660,.06)}
$('bTown').onclick=()=>setMode(MODE==='town'?'office':'town');
function townOverlay(dt){for(const p of TOWN.places){const w=p.g.getWorldPosition(new THREE.Vector3());const[sx,sy]=scr(w.x,p.y,w.z);if(sx<-80||sx>innerWidth+80||sy<-40||sy>innerHeight+40)continue;const e=el('tp'+p.id,'tag'+(p.id==='office'?' home':''),p.name);pos(e,sx,sy);e.onclick=()=>openPlace(p.id)}
 for(const f of floats){f.t+=dt}for(let i=floats.length-1;i>=0;i--)if(floats[i].t>2.2)floats.splice(i,1);for(const[k,e]of pool)if(!seen.has(k)){e.remove();pool.delete(k)}}
function townTap(cx,cy){setRay(cx,cy);const ms=[];TOWN.group.traverse(m=>{if(m.isMesh&&m.userData.place)ms.push(m)});const h=ray.intersectObjects(ms,false)[0];if(h)openPlace(h.object.userData.place)}
function dayOnce(k){S.c['day_'+k]=S.c['day_'+k]||'';if(S.c['day_'+k]===today())return false;S.c['day_'+k]=today();return true}
function payWon(n){if(S.coins<n){toast(`${won(n)}이 필요해요. 실적을 기록해 보세요`);return false}S.coins-=n;hud();return true}
function openPlace(id){S.vis[id]=1;questTick();const P=(t,html,btns)=>panel(t,[{n:'',r:b=>{b.insertAdjacentHTML('beforeend',`<div class="note">${html}</div>`);btns.forEach(([l,f,c])=>{const x=document.createElement('button');x.className='btn '+(c||'');x.style.cssText='width:100%;margin-top:8px;min-height:48px;font-size:17px';x.textContent=l;x.onclick=f;b.appendChild(x)})}}]);
 if(id==='office')return P('반포 법률사무소','서초대로 302, 교대역 5번 출구 앞 건물 <b>5층</b>이에요.',[['🏢 사무소로 올라가기',()=>{closePanel();setMode('office')}]]);
 if(id==='court')return P('서울중앙지방법원',`오늘도 재판이 열리고 있어요. 문제 3개 중 2개를 맞히면 승소!<br>승소 ${S.win.court||0}회`,[['⚖️ 재판 들어가기',()=>quiz('court')]]);
 if(id==='pros')return P('서울중앙지방검찰청',`피의자 조사에 변호인으로 참여해요. 3문제 중 2개 정답이면 성공!<br>성공 ${S.win.pros||0}회`,[['🔍 조사 참여하기',()=>quiz('pros')]]);
 if(id==='supreme')return P('대법원 (서초역 방향)',S.lv<10?`레벨 10부터 상고심에 설 수 있어요. (지금 Lv.${S.lv})`:`최고 법원의 상고심. 법리 문제 3개 중 2개!<br>승소 ${S.win.supreme||0}회`,S.lv<10?[]:[['🏛️ 상고심 변론하기',()=>quiz('supreme')]]);
 if(id==='univ')return P('서울교육대학교','13·14번 출구 남쪽 캠퍼스. 운동장을 한 바퀴 걸으면 뭔가 주울지도?',[['🌳 산책하기 (하루 1번)',()=>{if(!dayOnce('walk')){toast('오늘은 이미 산책했어요');return}S.c.walk=(S.c.walk||0)+1;const pool=ITEM_LIST.filter(i=>i.b.cheap&&!i.box&&i.cat!=='트로피'&&i.rar<=1&&i.b.lv<=S.lv+3);const it=pick(pool);giveItem(it.key);closePanel();toast(`산책하다 ${it.n}을(를) 주웠어요! 창고에 넣었어요`);ding();questTick()}]]);
 if(id==='cafe')return P('카페','따뜻한 아메리카노를 사무소에 사 가면 직원들이 <b>10분 동안</b> 빨라져요.',[['☕ 커피 사기 · 5,000원',()=>{if(!payWon(5000))return;boost.staff=600;S.c.coffee=(S.c.coffee||0)+1;closePanel();toast('커피 수혈! 직원들이 10분간 빨라져요');ding();questTick();save()}]]);
 if(id==='cvs')return P('편의점 24','야근의 친구. 컵라면을 먹으면 만들고 있는 서면이 <b>모두 2분</b> 빨라져요.',[['🍜 컵라면 · 3,000원',()=>{if(!payWon(3000))return;let n=0;for(const k in S.prod){S.prod[k].end-=120000;n++}closePanel();toast(n?`후루룩! 서면 ${n}개가 2분 빨라졌어요`:'든든하다! (만들고 있는 서면은 없어요)');ding();save()}],['🎁 깜짝 상자 사러 가기',()=>{closePanel();decoPanel(CATS.indexOf('한정판')+1)}]]);
 if(id==='noodle')return P('평양냉면','점심 회식! 하루 한 번, 사무소 모두 기운이 나서 서면이 <b>모두 5분</b> 빨라지고 직원들이 30분 동안 빨라져요.',[['🍽️ 회식하기 · 50,000원',()=>{if(!dayOnce('noodle')){toast('회식은 하루 한 번이에요');return}if(!payWon(50000)){S.c.day_noodle='';return}for(const k in S.prod)S.prod[k].end-=300000;boost.staff=1800;closePanel();confetti('회식 최고!');save()}]]);
 if(id==='shop')return P('생활용품점','천 원 이천 원짜리 소품이 가득! 다이소 느낌 소품을 사러 가요.',[['🛍️ 소품 구경하기',()=>{closePanel();setMode('office');deco=true;editBar();decoPanel(CATS.indexOf('탁상소품'))}]]);
 if(id==='exit5'){const td=today();const done=S.stamp.last===td;return P('교대역 5번 출구',`출근 도장 ${S.stamp.n||0}개 · 연속 ${S.stamp.streak||0}일<br>매일 찍으면 상자 1개, 7일 연속이면 한정판이 나오는 상자!`,done?[['오늘은 이미 찍었어요',()=>{}, 'gray']]:[['🚇 출근 도장 찍기',()=>{const y=new Date(Date.now()-864e5);const yd=`${y.getFullYear()}-${String(y.getMonth()+1).padStart(2,'0')}-${String(y.getDate()).padStart(2,'0')}`;S.stamp.streak=S.stamp.last===yd?(S.stamp.streak||0)+1:1;S.stamp.last=td;S.stamp.n=(S.stamp.n||0)+1;S.tickets=(S.tickets||0)+1;
  if(S.stamp.streak%7===0){const it=rollBox(3);giveItem(it.key);toast(`7일 연속 출근! 한정판 ${it.n}을(를) 받았어요`);confetti('7일 연속 출근!')}else toast(`출근 완료! 연속 ${S.stamp.streak}일 · 상자 1개`);closePanel();ding();save();questTick();hud()}]]);}}
let QZ=null;
function quiz(kind){const B=QUIZ[kind];const qs=[...B.q].sort(()=>Math.random()-.5).slice(0,3);QZ={kind,qs,i:0,ok:0,ans:null};
 panel(B.n,[{n:'',r:b=>{const q=QZ.qs[QZ.i];
  if(QZ.i===0&&QZ.ans==null)b.insertAdjacentHTML('beforeend',`<div class="note">👨‍⚖️ ${B.judge}: “${B.intro}”</div>`);
  if(!q){const win=QZ.ok>=2;b.insertAdjacentHTML('beforeend',`<div class="big">${win?'🎉 승소!':'😢 패소…'}</div><div class="note" style="text-align:center">${QZ.ok} / 3 정답${win?'<br>깜짝 상자 1개를 받았어요!':'<br>판례를 다시 보고 도전해요'}</div>`);
   const x=document.createElement('button');x.className='btn';x.style.cssText='width:100%;min-height:48px';x.textContent=win?'확인':'다시 도전';x.onclick=()=>{if(win)closePanel();else quiz(kind)};b.appendChild(x);return}
  b.insertAdjacentHTML('beforeend',`<div class="sub">문제 ${QZ.i+1} / 3</div><div class="note" style="font-size:17px">${q[0]}</div>`);
  q[1].forEach((o,k)=>{const x=document.createElement('button');x.className='btn '+(QZ.ans==null?'gray':k===q[2]?'mint':k===QZ.ans?'':'gray');x.style.cssText='width:100%;margin-top:6px;min-height:46px;white-space:normal';x.textContent=o;x.disabled=QZ.ans!=null&&k!==q[2]&&k!==QZ.ans;x.onclick=()=>{if(QZ.ans!=null)return;QZ.ans=k;if(k===q[2]){QZ.ok++;ding()}else beep(200,.2,'square',.04);drawPanel()};b.appendChild(x)});
  if(QZ.ans!=null){b.insertAdjacentHTML('beforeend',`<div class="note" style="margin-top:8px">${QZ.ans===q[2]?'⭕ 정답!':'❌ 아쉬워요. 정답: '+q[1][q[2]]}<br><small>근거: ${q[3]}</small></div>`);const nx=document.createElement('button');nx.className='btn';nx.style.cssText='width:100%;min-height:46px';nx.textContent=QZ.i<2?'다음 문제':'판결 듣기';nx.onclick=()=>{QZ.i++;QZ.ans=null;if(QZ.i>=3&&QZ.ok>=2){S.win[kind]=(S.win[kind]||0)+1;S.tickets=(S.tickets||0)+1;lvS();save();questTick();hud()}drawPanel(true)};b.appendChild(nx)}}}])}
/* ================= 시작 ================= */
addEventListener('resize',resize);
let started=false,TOWN=null;
async function boot(again){if(!again){$('ltxt').textContent='장부 불러오는 중…';await storeInit();
  if(VISIT){$('ltxt').textContent=`${PLAYER.name} 변호사님 사무실로 가는 중…`;const sh=await loadShowcase();SHOW=sh;const f=fresh();S=Object.assign(f,sh?{items:sh.items,walls:sh.walls,N:sh.N,lv:sh.lv,tro:sh.tro,served:sh.served,ward:{own:{},look:sh.look||{}}}:{},{help:1,ledger:[]});document.body.classList.add('visit');
   $('vtxt').textContent=sh?`👀 ${PLAYER.name} 변호사님 사무실 · Lv.${sh.lv} · 누적 ${won(sh.perf?sh.perf.fee:0)}`:`${PLAYER.name} 변호사님이 아직 사무실을 공개하지 않았어요 (게임을 한 번 열면 공개돼요)`}}
 if(!again&&!VISIT){const r=await storeLoad();
  if(r){if(r.state){S=r.state;uid=S.uid||uid;S.ledger=r.ledger}else{S.ledger=S.ledger&&S.ledger.length?S.ledger:r.ledger;for(const e of S.ledger)if(!r.ledger.find(x=>x.id===e.id))dbLedger(e);dbFlush()}}
  S.ledger=S.ledger||[];S.tickets=S.tickets||0;$('ltxt').textContent='반포 법률사무소 문 여는 중…';setTimeout(pushShowcase,3000)}
 await ensure([...S.items,...S.walls].map(t=>t.k).concat(['desk','cabinet']));
 ensureQ();ensureWard();if(!TOWN){TOWN=makeTown(THREE,M,labelTex,chibi,animChibi);TOWN.group.position.x=TOWNX;scene.add(TOWN.group)}buildRoom();rebuildItems();initStaff();updateTray();questTick();hud();centerCam();resize();if(again){closePanel();save();return}
 for(const[id,k]of[['icWork','desk'],['icDeco','pottedPlant'],['icBox','chest'],['icQuest','trophy'],['icInfo','wplaque']]){await ensure([k]);$(id).src=thumbNow(k)}
 $('icGrow').src=lookThumb(charLook(PLAYER.id),'face');$('load').remove();if(!started){started=true;requestAnimationFrame(loop);setInterval(save,10000)}
 if(VISIT){const g=$('visitBar');g.classList.remove('hide');$('perfBtn').onclick=perfPanel}if(!S.help){S.help=1;save();panel('아이러브 반포',[{n:'',r:b=>{b.insertAdjacentHTML('beforeend',`<div class="big">${PLAYER.name} 변호사님, 개업 축하해요!</div><div class="note">① 게임 속 돈은 <b>실제 실적</b>으로만 벌어요. 오른쪽 아래 <b>＋ 실적</b>을 눌러 기록하세요.<br>　📞 전화상담 2만 원 · 🤝 방문상담 10만 원 · ✍️ 수임계약 330만 원 (금액은 고칠 수 있어요)<br>② 1만 원마다 경험치 1. 레벨이 오르면 새 서면·물품이 열려요.<br>③ 번 돈으로 물품 300여 종을 사서 사무소를 꾸며요. 동물과 신기한 물건은 눌러 보세요.<br>④ <b>깜짝 상자</b>: 매일 1개 무료, 목표를 이루면 더 받아요. 개업 선물로 3개를 드려요!<br>⑤ 서면 만들기와 동네 의뢰인 응대는 돈 대신 도감과 목표를 채워요.</div><div class="note">한 손가락으로 끌면 화면 이동, 두 손가락으로 벌리면 확대예요.</div>`);const s=document.createElement('button');s.className='btn';s.style.width='100%';s.textContent='시작하기';s.onclick=()=>{closePanel();ledgerPanel(0)};b.appendChild(s)}}])}}
boot();
window.__O={get S(){return S},get people(){return people},collect,startProd,scr,TS,cam,get objs(){return objs},ITEMS,ensure,thumbNow,spawnPest,spawnClient,rollBox,giveItem,startPlace,confirmPlace,get place(){return place},tapItem};
