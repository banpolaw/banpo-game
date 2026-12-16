// 옷장 · 미용실 — 헤어스타일, 염색, 옷, 모자, 안경
export function makeWard(THREE,TM){
 const PI=Math.PI,R90=PI/2;
 const G={s:(r,w=20,h=14,a=0,b=PI*2,c=0,d=PI)=>new THREE.SphereGeometry(r,w,h,a,b,c,d),p:(r,l)=>new THREE.CapsuleGeometry(r,l,6,12),n:(r,h,s=12)=>new THREE.ConeGeometry(r,h,s),c:(a,b,h,s=16)=>new THREE.CylinderGeometry(a,b,h,s),t:(r,t,arc=PI*2)=>new THREE.TorusGeometry(r,t,8,20,arc),b:(w,h,d)=>new THREE.BoxGeometry(w,h,d)};
 const A=(par,geo,mat,x=0,y=0,z=0,o={})=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);if(o.s)m.scale.set(...o.s);if(o.r)m.rotation.set(...o.r);m.castShadow=true;par.add(m);return m};
 const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
 const TX={};const texMat=(k,draw)=>{if(!TX[k]){TX[k]=new THREE.MeshStandardMaterial({map:tex(64,64,draw),roughness:.8});TX[k].userData.shared=1}return TX[k]};

 /* ---------- 염색 ---------- */
 const COLORS=[
  ['c_black','흑발','#1e1e24',1,20000],['c_dark','다크브라운','#3a2a22',1,20000],['c_brown','초코브라운','#6b3f26',1,30000],['c_milk','밀크브라운','#a87850',2,40000],
  ['c_gold','골드 블론드','#e8c060',4,60000],['c_ash','애쉬그레이','#8a8a94',3,50000],['c_silver','실버','#d8dce4',6,70000],['c_pink','벚꽃 핑크','#ff9ab8',5,60000],
  ['c_lav','라벤더','#b89ae8',5,60000],['c_mint','민트','#7ad8c0',6,60000],['c_wine','와인','#8a2a4a',4,50000],['c_blue','블루','#3a6ad8',7,70000],
  ['c_orange','오렌지','#e8803a',7,70000],['c_rainbow','무지개 염색','rainbow',12,500000]].map(([id,n,col,lv,price])=>({id,n,col,lv,price,slot:'hc'}));
 let hairMat=(col,i=0)=>col==='rainbow'?TM(new THREE.Color().setHSL((i*.11)%1,.8,.6).getStyle()):TM(col);

 /* ---------- 헤어스타일 ---------- */
 // 모든 머리는 머리(반지름 .15) 기준, 얼굴은 +z
 const cap=(h,m,lo=.56)=>{A(h,G.s(.157,24,18,0,PI*2,0,PI*lo),m,0,.006,-.01,{r:[-.38,0,0]})};
 const fringe=(h,m,arc=.76,drop=.3)=>A(h,G.s(.153,24,8,PI*(1.5-arc/2),PI*arc,0,PI*drop),m,0,.012,.008);
 const HAIR={
  short:(h,c)=>{cap(h,c(0));fringe(h,c(1))},
  side:(h,c)=>{cap(h,c(0));A(h,G.s(.153,24,8,PI*1.05,PI*.6,0,PI*.32),c(1),0,.014,.008,{r:[0,0,-.18]})},
  bangs:(h,c)=>{cap(h,c(0));fringe(h,c(1),1.0,.36)},
  allback:(h,c)=>{cap(h,c(0),.5);A(h,G.s(.13,16,10),c(1),0,.08,-.04,{s:[1.05,.7,1.1]})},
  twoblock:(h,c)=>{A(h,G.s(.155,24,18,0,PI*2,0,PI*.4),c(0),0,.012,-.005,{r:[-.25,0,0]});A(h,G.s(.153,24,8,PI*1.2,PI*.6,0,PI*.26),c(1),0,.014,.01)},
  buzz:(h,c)=>{A(h,G.s(.152,24,18,0,PI*2,0,PI*.5),c(0),0,.003,-.005,{r:[-.3,0,0]})},
  spiky:(h,c)=>{cap(h,c(0));for(let i=0;i<7;i++){const an=-1.2+i*.4;A(h,G.n(.04,.11,6),c(i+1),Math.sin(an)*.1,.13+Math.cos(an)*.02,Math.cos(an)*.04-.02,{r:[-.4+Math.cos(an)*.2,0,-an*.7]})}},
  curly:(h,c)=>{cap(h,c(0));for(let i=0;i<16;i++){const an=i/16*PI*2,el=.35+(i%3)*.25;A(h,G.s(.045,10,8),c(i),Math.cos(an)*.13*Math.cos(el),.06+Math.sin(el)*.12,Math.sin(an)*.13*Math.cos(el)-.01)}},
  afro:(h,c)=>{A(h,G.s(.2,20,16,0,PI*2,0,PI*.62),c(0),0,.03,-.05,{r:[-.5,0,0]});for(let i=0;i<9;i++){const an=-1.3+i*.33;A(h,G.s(.05,10,8),c(i+1),Math.sin(an)*.15,.11+Math.cos(an)*.04,.06)}},
  mohawk:(h,c)=>{A(h,G.s(.152,24,18,0,PI*2,0,PI*.5),c(0),0,.003,-.005,{r:[-.3,0,0]});for(let i=0;i<5;i++)A(h,G.n(.03,.12,6),c(i+1),0,.15-Math.abs(i-2)*.02,.08-i*.05,{r:[-.3+i*.25,0,0]})},
  bob:(h,c)=>{cap(h,c(0));fringe(h,c(1));A(h,G.p(.14,.06),c(2),0,-.06,-.04,{s:[1.08,1,.8]})},
  long:(h,c)=>{cap(h,c(0));fringe(h,c(1));A(h,G.p(.13,.2),c(2),0,-.13,-.06,{s:[1.06,1,.6]})},
  hime:(h,c)=>{cap(h,c(0));fringe(h,c(1),1.0,.36);[-1,1].forEach(s=>A(h,G.b(.04,.16,.05),c(2),s*.125,-.04,.07));A(h,G.p(.13,.24),c(3),0,-.15,-.07,{s:[1.06,1,.55]})},
  wave:(h,c)=>{cap(h,c(0));fringe(h,c(1));A(h,G.p(.13,.18),c(2),0,-.12,-.06,{s:[1.06,1,.6]});for(let i=0;i<7;i++){const x=-.12+i*.04;A(h,G.s(.04,10,8),c(i+3),x,-.25-Math.abs(i-3)*.005,-.05+Math.abs(x)*.2)}},
  pony:(h,c)=>{cap(h,c(0));fringe(h,c(1));A(h,G.s(.025,8,6),TM('#ff7f96'),0,.06,-.15);A(h,G.p(.045,.16),c(2),0,-.04,-.19,{r:[.35,0,0]})},
  sidepony:(h,c)=>{cap(h,c(0));fringe(h,c(1));A(h,G.s(.025,8,6),TM('#ffd84a'),.13,.04,-.06);A(h,G.p(.045,.16),c(2),.17,-.06,-.06,{r:[0,0,.3]})},
  twin:(h,c)=>{cap(h,c(0));fringe(h,c(1));[-1,1].forEach(s=>{A(h,G.s(.022,8,6),TM('#ff7f96'),s*.14,.06,-.04);A(h,G.p(.042,.18),c(s+3),s*.19,-.04,-.05,{r:[0,0,s*-.25]})})},
  bun:(h,c)=>{cap(h,c(0));fringe(h,c(1));A(h,G.s(.07,14,10),c(2),0,.17,-.06)},
  spacebun:(h,c)=>{cap(h,c(0));fringe(h,c(1));[-1,1].forEach(s=>A(h,G.s(.055,14,10),c(s+3),s*.09,.15,-.03))},
  braid:(h,c)=>{cap(h,c(0));fringe(h,c(1));for(let i=0;i<6;i++)A(h,G.s(.035-i*.002,10,8),c(i+2),.12+Math.sin(i)*.01,-.04-i*.045,.02)},
  halfup:(h,c)=>{cap(h,c(0));fringe(h,c(1));A(h,G.p(.13,.14),c(2),0,-.1,-.07,{s:[1.06,1,.55]});A(h,G.t(.03,.012),TM('#ffffff'),0,.08,-.15,{r:[0,R90,0]})}};
 const HAIRS=[
  ['short','기본 숏컷',1,0],['side','가르마 펌',1,30000],['bangs','일자 앞머리',1,30000],['allback','올백',2,50000],['twoblock','투블럭',2,50000],['buzz','반삭',2,20000],
  ['spiky','바람머리',3,60000],['curly','뽀글 펌',4,80000],['afro','아프로',8,150000],['mohawk','모히칸',9,150000],['bob','단발',1,0],['long','긴 생머리',1,0],
  ['hime','히메컷',5,100000],['wave','웨이브 롱',4,90000],['pony','포니테일',2,50000],['sidepony','사이드 포니',3,60000],['twin','양갈래',3,60000],['bun','똥머리',2,50000],
  ['spacebun','쌍똥머리',5,90000],['braid','땋은 머리',4,80000],['halfup','반묶음',3,60000]].map(([id,n,lv,price])=>({id:'h_'+id,k:id,n,lv,price,slot:'hs'}));

 /* ---------- 옷 ---------- */
 const shirtCollar=(body,col='#ffffff')=>A(body,G.b(.065,.09,.01),TM(col),0,.3,.08);
 const tie=(body,col)=>A(body,G.b(.022,.085,.012),TM(col),0,.285,.088);
 const bow=(body,col)=>{[-1,1].forEach(s=>A(body,G.n(.018,.03,4),TM(col),s*.016,.32,.088,{r:[0,0,s*R90]}));A(body,G.s(.008),TM(col),0,.32,.09)};
 const pattern={
  check:(x,w,h)=>{x.fillStyle='#d84a4a';x.fillRect(0,0,w,h);x.fillStyle='rgba(30,30,40,.45)';for(let i=0;i<w;i+=16){x.fillRect(i,0,6,h);x.fillRect(0,i,w,6)}},
  xmas:(x,w,h)=>{x.fillStyle='#c83a3a';x.fillRect(0,0,w,h);x.fillStyle='#ffffff';for(let i=0;i<4;i++)x.fillRect(0,8+i*16,w,3);x.fillStyle='#2e8a4a';for(let i=0;i<8;i++){x.beginPath();x.moveTo(i*8+4,22);x.lineTo(i*8,30);x.lineTo(i*8+8,30);x.fill()}},
  hawaii:(x,w,h)=>{x.fillStyle='#2ab0c8';x.fillRect(0,0,w,h);for(let i=0;i<10;i++){x.fillStyle=['#ffd84a','#ff7f96','#ffffff'][i%3];const cx=(i*23)%w,cy=(i*37)%h;for(let k=0;k<5;k++){x.beginPath();x.arc(cx+Math.cos(k*1.26)*5,cy+Math.sin(k*1.26)*5,4,0,7);x.fill()}}},
  stripe:(x,w,h)=>{x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.fillStyle='#3a5694';for(let i=0;i<h;i+=12)x.fillRect(0,i,w,5)},
  knit:(x,w,h)=>{x.fillStyle='#e8d8b8';x.fillRect(0,0,w,h);x.strokeStyle='#c8b890';x.lineWidth=2;for(let i=0;i<w;i+=8){x.beginPath();for(let j=0;j<h;j+=8){x.lineTo(i+(j/8%2?4:0),j)}x.stroke()}}};
 const OUT=[
  // id, 이름, 상의, 바지, 레벨, 가격, 소매, 꾸밈
  ['suit_navy','네이비 정장','#3a5694','#26396a',1,0,null,b=>{shirtCollar(b);tie(b,'#27aef0')}],
  ['suit_black','블랙 정장','#3a3a46','#26262f',1,0,null,b=>{shirtCollar(b);tie(b,'#ffffff')}],
  ['suit_grey','그레이 정장','#6e7886','#4e5664',1,0,null,b=>{shirtCollar(b);tie(b,'#c84040')}],
  ['office_beige','베이지 오피스룩','#e8c49a','#6a5a4a',1,0,null,b=>shirtCollar(b)],
  ['suit_white','화이트 정장','#f4f2ee','#e8e6e0',3,250000,null,b=>{shirtCollar(b,'#9fd0ff');tie(b,'#3a5694')}],
  ['suit_burgundy','버건디 정장','#7a2a3a','#4a1a24',4,280000,null,b=>{shirtCollar(b);tie(b,'#f2c43a')}],
  ['tuxedo','턱시도','#1a1a22','#1a1a22',6,450000,null,b=>{shirtCollar(b);bow(b,'#1a1a22');[-1,1].forEach(s=>A(b,G.b(.03,.1,.01),TM('#2a2a3a'),s*.04,.29,.085,{r:[0,0,s*.3]}))}],
  ['robe','법복','#16161c','#16161c',5,500000,'#16161c',b=>{A(b,G.c(.11,.17,.24,20),TM('#16161c'),0,.17,0);A(b,G.b(.07,.06,.01),TM('#ffffff'),0,.33,.075);[-1,1].forEach(s=>A(b,G.b(.03,.05,.01),TM('#5a2a8a'),s*.02,.31,.082))}],
  ['hanbok','한복','#ff9ab8','#3a5ad8',4,350000,'#ff9ab8',b=>{A(b,G.c(.1,.18,.24,20),TM('#3a5ad8'),0,.15,0);A(b,G.b(.02,.08,.01),TM('#e04a6a'),.03,.29,.09,{r:[0,0,.4]});A(b,G.b(.12,.03,.01),TM('#ffffff'),0,.34,.08,{r:[0,0,-.4]})}],
  ['hoodie_pink','핑크 후드티','#ffb7c9','#5a6a8a',2,90000,null,b=>{A(b,G.t(.07,.025,PI),TM('#ffa0b8'),0,.36,-.04,{r:[0,0,PI]});A(b,G.b(.08,.04,.01),TM('#ffa0b8'),0,.2,.085)}],
  ['hoodie_grey','회색 후드티','#a8acb4','#3a3a46',2,90000,null,b=>{A(b,G.t(.07,.025,PI),TM('#9aa0a8'),0,.36,-.04,{r:[0,0,PI]});A(b,G.b(.08,.04,.01),TM('#9aa0a8'),0,.2,.085)}],
  ['trench','트렌치코트','#c8a070','#3a3a46',5,380000,null,b=>{A(b,G.c(.1,.15,.2,20),TM('#c8a070'),0,.15,0);A(b,G.b(.2,.02,.17),TM('#8a6a40'),0,.22,0);[-1,1].forEach(s=>A(b,G.b(.035,.09,.01),TM('#b88a5a'),s*.035,.3,.085,{r:[0,0,s*.35]}))}],
  ['vest','니트 조끼','#e8d8b8','#4a4a5a',3,120000,'#ffffff',b=>{shirtCollar(b);tie(b,'#3a5694')},'knit'],
  ['dress','플라워 원피스','#ffd0dc','#ffd0dc',3,200000,'#ffd0dc',b=>{A(b,G.c(.1,.2,.2,24),TM('#ffd0dc'),0,.13,0);for(let i=0;i<6;i++)A(b,G.s(.015,8,6),TM(['#ff7f96','#ffffff','#ffd84a'][i%3]),Math.cos(i)*.1,.08+(i%3)*.05,Math.sin(i)*.03+.09)}],
  ['check','체크 셔츠','#d84a4a','#3a4a6a',2,80000,null,b=>{},'check'],
  ['training','트레이닝복','#3a5ad8','#3a5ad8',2,100000,null,b=>{[-1,1].forEach(s=>A(b,G.b(.012,.16,.01),TM('#ffffff'),s*.07,.25,.075));A(b,G.c(.004,.004,.08,4),TM('#e8e8ee'),0,.3,.085)}],
  ['santa','산타 옷','#d83a3a','#d83a3a',6,300000,null,b=>{A(b,G.b(.21,.03,.17),TM('#2a2a30'),0,.22,0);A(b,G.b(.04,.035,.01),TM('#f2c43a'),0,.22,.09);A(b,G.t(.09,.02),TM('#ffffff'),0,.34,0,{r:[R90,0,0]});A(b,G.b(.03,.2,.012),TM('#ffffff'),0,.24,.08)}],
  ['bear','곰돌이 잠옷','#a87850','#a87850',4,250000,null,b=>{A(b,G.s(.07,12,10),TM('#e8c89a'),0,.24,.06,{s:[1,1.2,.4]})}],
  ['whitecoat','흰 가운','#f6f6f6','#3a4a6a',3,150000,null,b=>{shirtCollar(b,'#9fd0ff');tie(b,'#3a5694');A(b,G.c(.1,.14,.18,20),TM('#f6f6f6'),0,.17,0);A(b,G.b(.03,.03,.01),TM('#3a5694'),-.05,.3,.085)}],
  ['chef','셰프복','#ffffff','#2a2a30',5,200000,null,b=>{for(let i=0;i<3;i++)[-1,1].forEach(s=>A(b,G.s(.008),TM('#2a2a30'),s*.03,.33-i*.05,.083));A(b,G.t(.08,.015),TM('#e04a4a'),0,.36,0,{r:[R90,0,0]})}],
  ['padding','롱패딩','#2a2a33','#2a2a33',4,300000,'#2a2a33',b=>{for(let i=0;i<4;i++)A(b,G.t(.105+i*.012,.012),TM('#3a3a46'),0,.34-i*.07,0,{r:[R90,0,0]});A(b,G.c(.12,.15,.2,20),TM('#2a2a33'),0,.13,0)}],
  ['xsweater','크리스마스 스웨터','#c83a3a','#3a3a46',5,180000,null,b=>{},'xmas'],
  ['raincoat','노란 우비','#ffd84a','#3a5ad8',3,120000,'#ffd84a',b=>{A(b,G.c(.1,.16,.22,20),TM('#ffd84a'),0,.16,0);for(let i=0;i<3;i++)A(b,G.s(.01),TM('#ffffff'),0,.33-i*.05,.088)}],
  ['hawaii','하와이안 셔츠','#2ab0c8','#f2e6d0',4,150000,null,b=>{A(b,G.b(.06,.04,.01),TM('#ffffff'),0,.34,.07,{r:[0,0,0]})},'hawaii'],
  ['stripe','마린 줄무늬','#ffffff','#2a3a6a',2,90000,null,b=>{},'stripe'],
  ['prince','왕자님 옷','#2a3a8a','#f4f2ee',10,800000,null,b=>{[-1,1].forEach(s=>{A(b,G.b(.05,.012,.05),TM('#f2c43a'),s*.1,.36,0);for(let k=0;k<3;k++)A(b,G.c(.003,.003,.03,4),TM('#f2c43a'),s*.1+(k-1)*.015,.34,.02)});A(b,G.b(.012,.18,.012),TM('#f2c43a'),0,.24,.085);A(b,G.b(.22,.02,.17),TM('#e04a4a'),0,.2,0,{r:[0,0,.5]})}],
  ['princess','공주님 드레스','#ffb7d0','#ffb7d0',10,800000,'#ffd0e0',b=>{A(b,G.c(.1,.26,.26,28),TM('#ffb7d0'),0,.12,0);A(b,G.c(.12,.27,.08,28),TM('#ffd0e0'),0,.03,0);for(let i=0;i<10;i++){const an=i/10*PI*2;A(b,G.s(.012,8,6),TM('#ffffff'),Math.cos(an)*.2,.06,Math.sin(an)*.2)}}]];
 const OUTFITS=OUT.map(([k,n,top,pants,lv,price,sleeve,extra,pat])=>({id:'o_'+k,k,n,top,pants,lv,price,sleeve,extra,pat,slot:'out'}));

 /* ---------- 모자·머리띠 ---------- */
 const HAT={
  beanie:h=>{A(h,G.s(.162,22,14,0,PI*2,0,PI*.5),TM('#e85a5a'),0,.02,0);A(h,G.t(.152,.02),TM('#ffffff'),0,.05,0,{r:[R90,0,0]});A(h,G.s(.035,10,8),TM('#ffffff'),0,.19,0)},
  cap:h=>{A(h,G.s(.16,22,14,0,PI*2,0,PI*.45),TM('#3a5694'),0,.03,0);A(h,G.c(.11,.11,.012,20,1,false,0,PI),TM('#3a5694'),0,.06,.1,{r:[.15,PI/2,0],s:[1,1,.8]});A(h,G.b(.04,.03,.01),TM('#ffffff'),0,.12,.13)},
  beret:h=>{A(h,G.s(.15,20,10),TM('#c84a4a'),-.02,.13,0,{s:[1.15,.35,1.1],r:[0,0,.2]});A(h,G.c(.006,.006,.03,6),TM('#c84a4a'),-.02,.19,0)},
  fedora:h=>{A(h,G.c(.22,.22,.012,28),TM('#3a3a46'),0,.075,-.01,{r:[-.12,0,0]});A(h,G.c(.11,.14,.12,20),TM('#3a3a46'),0,.14,-.015,{r:[-.12,0,0]});A(h,G.c(.141,.141,.025,20),TM('#c84a4a'),0,.095,-.012,{r:[-.12,0,0]})},
  straw:h=>{A(h,G.c(.26,.26,.01,28),TM('#e8c878'),0,.07,-.01,{r:[-.15,0,0]});A(h,G.s(.15,18,10,0,PI*2,0,R90),TM('#e8c878'),0,.07,-.012,{r:[-.15,0,0]});A(h,G.c(.151,.151,.03,20),TM('#e04a6a'),0,.09,-.012,{r:[-.15,0,0]})},
  crown:h=>{const m=new THREE.MeshStandardMaterial({color:'#f2c43a',metalness:.75,roughness:.25,emissive:'#a07010',emissiveIntensity:.3});A(h,G.c(.08,.09,.06,5,1,true),m,0,.15,-.01);for(let i=0;i<5;i++){const an=i/5*PI*2;A(h,G.s(.012,8,6),TM(['#e04a4a','#3a7ae8','#4fc38a'][i%3]),Math.cos(an)*.085,.15,Math.sin(an)*.085-.01)}},
  santa:h=>{A(h,G.n(.16,.24,16),TM('#d83a3a'),0,.19,-.03,{r:[-.35,0,.25]});A(h,G.t(.155,.03),TM('#ffffff'),0,.075,-.01,{r:[R90-.15,0,0]});A(h,G.s(.035,10,8),TM('#ffffff'),.07,.3,-.1)},
  catband:h=>{A(h,G.t(.155,.008,PI),TM('#2a2a30'),0,.04,0,{r:[0,R90,0]});[-1,1].forEach(s=>{A(h,G.n(.04,.07,4),TM('#2a2a30'),s*.08,.16,0,{r:[0,0,s*-.35]});A(h,G.n(.022,.04,4),TM('#ff9ab8'),s*.08,.155,.012,{r:[0,0,s*-.35]})})},
  bunnyband:h=>{A(h,G.t(.155,.008,PI),TM('#ffffff'),0,.04,0,{r:[0,R90,0]});[-1,1].forEach(s=>{A(h,G.p(.025,.13),TM('#ffffff'),s*.05,.25,0,{r:[0,0,s*-.15]});A(h,G.p(.012,.09),TM('#ff9ab8'),s*.05,.25,.015,{r:[0,0,s*-.15]})})},
  ribbon:h=>{[-1,1].forEach(s=>A(h,G.n(.035,.06,4),TM('#ff5a8a'),.08+s*.03,.13,.05,{r:[0,0,s*R90]}));A(h,G.s(.015,8,6),TM('#ff5a8a'),.08,.13,.05)},
  flower:h=>{for(let i=0;i<9;i++){const an=i/9*PI*2;A(h,G.s(.025,8,6),TM(['#ff9ab8','#ffffff','#ffd84a'][i%3]),Math.cos(an)*.14,.1,Math.sin(an)*.14)}for(let i=0;i<9;i++){const an=(i+.5)/9*PI*2;A(h,G.s(.015,6,4),TM('#6ac07a'),Math.cos(an)*.145,.095,Math.sin(an)*.145)}},
  headphone:h=>{A(h,G.t(.16,.012,PI),TM('#3a3a46'),0,.02,0,{r:[0,R90,0]});[-1,1].forEach(s=>A(h,G.c(.045,.045,.03,16),TM('#ff7f96'),s*.155,-.01,0,{r:[0,0,R90]}))},
  wizard:h=>{A(h,G.c(.22,.22,.01,28),TM('#4a3a8a'),0,.075,-.01,{r:[-.12,0,0]});A(h,G.n(.145,.3,16),TM('#4a3a8a'),0,.22,-.02,{r:[-.12,0,.15]});for(let i=0;i<4;i++)A(h,G.s(.012,6,4),new THREE.MeshStandardMaterial({color:'#ffe27a',emissive:'#ffe27a',emissiveIntensity:.8}),Math.cos(i*1.6)*.08,.15+i*.04,Math.sin(i*1.6)*.08)},
  dino:h=>{A(h,G.s(.17,22,14,0,PI*2,0,PI*.5),TM('#7ad08a'),0,.01,-.02,{r:[-.35,0,0]});for(let i=0;i<5;i++){const an=.5-i*.4;A(h,G.n(.03,.06,4),TM('#ffa63a'),0,Math.cos(an)*.18,Math.sin(an)*.18-.02,{r:[an,0,0]})}[-1,1].forEach(s=>A(h,G.s(.03,10,8),TM('#ffffff'),s*.06,.13,.08))}};
 const HATS=[['beanie','방울 비니',1,40000],['cap','야구 모자',1,40000],['beret','베레모',3,60000],['fedora','페도라',5,90000],['straw','밀짚모자',3,50000],['crown','왕관',12,1000000],['santa','산타 모자',2,30000],
  ['catband','고양이귀 머리띠',2,30000],['bunnyband','토끼귀 머리띠',2,30000],['ribbon','리본 핀',1,20000],['flower','꽃 화관',4,80000],['headphone','헤드폰',3,70000],['wizard','마법사 모자',8,200000],['dino','공룡 모자',6,120000]].map(([k,n,lv,price])=>({id:'t_'+k,k,n,lv,price,slot:'hat'}));
 /* ---------- 안경 ---------- */
 const GL={
  round:h=>{const m=TM('#3a3a48');[-1,1].forEach(s=>A(h,G.t(.034,.006),m,s*.055,-.01,.142));A(h,G.b(.04,.007,.007),m,0,-.005,.148)},
  square:h=>{const m=TM('#2a2a30');[-1,1].forEach(s=>{A(h,G.b(.07,.008,.008),m,s*.055,.018,.145);A(h,G.b(.07,.008,.008),m,s*.055,-.035,.145);A(h,G.b(.008,.05,.008),m,s*.055+.035,-.008,.145);A(h,G.b(.008,.05,.008),m,s*.055-.035,-.008,.145)});A(h,G.b(.04,.008,.008),m,0,.0,.15)},
  sun:h=>{const m=new THREE.MeshStandardMaterial({color:'#1a1a22',roughness:.1,metalness:.5});[-1,1].forEach(s=>A(h,G.c(.036,.036,.008,18),m,s*.055,-.01,.145,{r:[R90,0,0]}));A(h,G.b(.04,.008,.008),m,0,-.002,.15)},
  heart:h=>{const m=new THREE.MeshStandardMaterial({color:'#ff3a7a',roughness:.2,transparent:true,opacity:.85});[-1,1].forEach(s=>{const sh=new THREE.Shape();sh.moveTo(0,-.03);sh.bezierCurveTo(-.05,.005,-.035,.04,0,.018);sh.bezierCurveTo(.035,.04,.05,.005,0,-.03);const me=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.006,bevelEnabled:false}),m);me.position.set(s*.055,-.008,.142);h.add(me)});A(h,G.b(.04,.006,.006),TM('#ff3a7a'),0,0,.148)},
  half:h=>{const m=TM('#c8a040');[-1,1].forEach(s=>A(h,G.t(.032,.005,PI),m,s*.055,-.015,.143,{r:[0,0,PI]}));A(h,G.b(.04,.005,.005),m,0,-.015,.148)}};
 const GLASSES=[['round','동그란 안경',1,0],['square','뿔테 안경',1,30000],['sun','선글라스',3,60000],['heart','하트 선글라스',5,80000],['half','반달 돋보기',4,50000]].map(([k,n,lv,price])=>({id:'g_'+k,k,n,lv,price,slot:'gl'}));

 /* ================= 확장(5배) ================= */
 const MS=(o)=>{const m=new THREE.MeshStandardMaterial(o);return m};
 const metal=(c)=>MS({color:c,metalness:.8,roughness:.25});
 const glow=(c,i=.9)=>MS({color:c,emissive:c,emissiveIntensity:i});
 const glass=(c,o=.45)=>MS({color:c,roughness:.05,metalness:.2,transparent:true,opacity:o});
 const label=(txt,col,bg,w=.09,hgt=.05)=>{const t=tex(128,72,(x,W,H)=>{if(bg){x.fillStyle=bg;x.fillRect(0,0,W,H)}x.fillStyle=col;x.font='bold 48px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,W/2,H/2+2)});const m=new THREE.Mesh(new THREE.PlaneGeometry(w,hgt),new THREE.MeshStandardMaterial({map:t,transparent:!bg,roughness:.8}));return m};
 const shape=(kind,sz)=>{const s=new THREE.Shape();if(kind==='heart'){s.moveTo(0,-sz);s.bezierCurveTo(-sz*1.6,sz*.2,-sz*1.1,sz*1.3,0,sz*.6);s.bezierCurveTo(sz*1.1,sz*1.3,sz*1.6,sz*.2,0,-sz)}else{for(let i=0;i<10;i++){const r=i%2?sz*.45:sz,a=PI/2+i*PI/5;i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r)}}return new THREE.ExtrudeGeometry(s,{depth:sz*.4,bevelEnabled:false})};

 /* ---- 염색 효과 ---- */
 const GM={};const hm0=hairMat;
 const hairMat2=(col,i=0)=>{if(typeof col!=='string'||col.indexOf(':')<0)return hm0(col,i);const[mode,a,b,c]=col.split(':');
  if(i===0&&mode!=='gl')return texMat('hc'+col,(x,W,H)=>{if(mode==='tt'){x.fillStyle=a;x.fillRect(0,0,W,H);x.fillStyle=b;x.fillRect(W*.15,0,W*.35,H)}
   else if(mode==='om'){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(.35,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,W,H)}
   else if(mode==='st'){x.fillStyle=a;x.fillRect(0,0,W,H);x.fillStyle=b;for(let k=0;k<4;k++)x.fillRect(k*W/4+3,0,4,H)}
   else{const L=a.split(','),g=x.createLinearGradient(0,0,W,H);L.forEach((cc,k)=>g.addColorStop(k/(L.length-1||1),cc));x.fillStyle=g;x.fillRect(0,0,W,H)}});
  if(mode==='tt')return TM(i===1?b:a);
  if(mode==='om')return TM(i>=2?b:a);
  if(mode==='st')return TM(i%3===1?b:a);
  if(mode==='pal'){const L=a.split(',');return TM(L[i%L.length])}
  if(mode==='gl'){const k='gl'+a;if(!GM[k]){GM[k]=MS({color:a,metalness:.55,roughness:.22,emissive:a,emissiveIntensity:.22});GM[k].userData.shared=1}return GM[k]}
  return TM(a)};
 [['c_ashbr','애쉬브라운','#7a6a5e',2,40000],['c_khaki','카키브라운','#7a6a44',3,40000],['c_choco','다크초코','#4a2c1e',1,30000],['c_rosegold','로즈골드','#e0a090',5,70000],
  ['c_obr','오렌지브라운','#b8683a',3,50000],['c_cherry','체리레드','#a8243a',4,60000],['c_red','레드','#d83a3a',6,70000],['c_copper','코퍼','#b8603a',4,60000],
  ['c_plat','플래티넘','#f0e4c8',8,90000],['c_white','화이트','#f4f4f6',9,100000],['c_coral','코랄','#ff8a78',5,60000],['c_peach','피치','#ffb898',4,60000],
  ['c_bubble','버블검','#ff7ac8',6,70000],['c_magenta','마젠타','#d83aa0',7,70000],['c_violet','바이올렛','#8a5ae0',6,70000],['c_purple','퍼플','#6a3aa0',6,70000],
  ['c_navy','네이비','#2a3a6a',5,60000],['c_sky','스카이블루','#7ac0f0',7,70000],['c_aqua','아쿠아','#4ad8e0',7,70000],['c_teal','틸','#2a8a8a',6,70000],
  ['c_emerald','에메랄드','#2ab07a',7,70000],['c_lime','라임','#a8e04a',8,70000],['c_olive','올리브','#6a7a3a',5,60000],['c_lemon','레몬','#ffe85a',7,70000],
  ['c_mustard','머스타드','#d8a82a',5,60000],['c_charcoal','차콜','#3a3a40',2,30000],['c_greige','그레이지','#a8a090',4,50000],['c_beige','베이지 블론드','#e0c8a0',5,60000],
  ['c_tt_gold','블랙 + 금빛 앞머리','tt:#1e1e24:#e8c060',6,120000],['c_tt_pink','블랙 + 핑크 앞머리','tt:#1e1e24:#ff9ab8',6,120000],['c_tt_wb','반반 흑백 앞머리','tt:#f4f4f6:#1e1e24',8,150000],
  ['c_tt_bp','블루 + 핑크 앞머리','tt:#3a6ad8:#ff9ab8',7,120000],['c_tt_bm','갈색 + 민트 앞머리','tt:#6b3f26:#7ad8c0',6,120000],['c_tt_sp','은발 + 보라 앞머리','tt:#d8dce4:#b89ae8',8,150000],
  ['c_om_bg','브라운→골드 옴브레','om:#6b3f26:#e8c060',5,120000],['c_om_bb','블랙→블루 옴브레','om:#1e1e24:#3a6ad8',6,120000],['c_om_pl','핑크→라벤더 옴브레','om:#ff9ab8:#b89ae8',7,130000],
  ['c_om_mb','민트→블루 옴브레','om:#7ad8c0:#3a6ad8',7,130000],['c_om_pp','퍼플→핑크 옴브레','om:#6a3aa0:#ff7ac8',8,130000],['c_om_br','블랙→레드 옴브레','om:#1e1e24:#d83a3a',8,130000],
  ['c_st_bw','블랙 + 흰 브릿지','st:#1e1e24:#f4f4f6',5,100000],['c_st_bb','갈색 + 금 하이라이트','st:#6b3f26:#e8c060',4,100000],['c_st_pk','블랙 + 핑크 브릿지','st:#1e1e24:#ff7ac8',6,100000],['c_st_bl','은발 + 파랑 브릿지','st:#d8dce4:#3a6ad8',7,100000],
  ['c_gl_gold','금가루 반짝','gl:#f2c43a',10,250000],['c_gl_silver','은빛 반짝','gl:#d8dce8',10,250000],['c_gl_pink','핑크 펄','gl:#ff8ac0',10,250000],['c_gl_blue','은하수 펄','gl:#4a6ae8',11,280000],
  ['c_unicorn','유니콘 파스텔','pal:#ffb7d0,#b8a0f0,#a0d8f8,#b0f0c8,#fff0a0',12,400000],['c_fire','불꽃','pal:#d83a3a,#ff803a,#ffd04a',11,350000],['c_ocean','바다','pal:#1a4a9a,#3a8ad8,#7ad8e8',11,350000],
  ['c_galaxy','갤럭시','pal:#2a1a4a,#6a3aa0,#3a2a8a,#d8a0ff',12,400000],['c_forest','숲속','pal:#2a6a3a,#6aa84a,#a8d86a',10,300000],['c_candy','솜사탕','pal:#ffb7d0,#a0d8f8',9,250000]
 ].forEach(([id,n,col,lv,price])=>COLORS.push({id,n,col,lv,price,slot:'hc'}));

 /* ---- 헤어 부품 ---- */
 const FR=(h,m,{c=.5,arc=.8,drop=.48,rz=0,r=.161,y=.004,z=.004}={})=>A(h,G.s(r,24,10,PI*(c-arc/2),PI*arc,0,PI*drop),m,0,y,z,{r:[0,0,rz]});
 const T={
  cap:(h,c)=>cap(h,c(0)),
  flat:(h,c)=>A(h,G.s(.157,24,18,0,PI*2,0,PI*.52),c(0),0,0,-.01,{r:[-.38,0,0],s:[1.04,.86,1.04]}),
  vol:(h,c)=>A(h,G.s(.172,24,18,0,PI*2,0,PI*.55),c(0),0,.014,-.016,{r:[-.38,0,0]}),
  buzz:(h,c)=>A(h,G.s(.152,24,18,0,PI*2,0,PI*.5),c(0),0,.003,-.005,{r:[-.3,0,0]}),
  spike:(h,c)=>{cap(h,c(0));for(let i=0;i<9;i++){const an=-1.4+i*.35;A(h,G.n(.035,.1,6),c(0),Math.sin(an)*.1,.13+Math.cos(an)*.02,Math.cos(an)*.03-.03,{r:[-.5+Math.cos(an)*.2,0,-an*.7]})}},
  curl:(h,c)=>{cap(h,c(0));for(let i=0;i<18;i++){const an=i/18*PI*2,el=.3+(i%3)*.28;A(h,G.s(.042,10,8),c(0),Math.cos(an)*.135*Math.cos(el),.05+Math.sin(el)*.12,Math.sin(an)*.135*Math.cos(el)-.012)}},
  messy:(h,c)=>{cap(h,c(0));for(let i=0;i<7;i++){const an=-1.2+i*.4;A(h,G.n(.035,.08,5),c(0),Math.sin(an)*.12,.12,Math.cos(an)*.05,{r:[.6,an,-an*.8]})}},
  quiff:(h,c)=>{cap(h,c(0),.5);A(h,G.s(.09,14,10),c(0),0,.14,.06,{s:[1.2,.7,1]})},
  slick:(h,c)=>{cap(h,c(0),.5);for(let i=0;i<4;i++)A(h,G.t(.12-i*.01,.008,PI),c(0),0,.04,-.02,{r:[0,R90,.3+i*.1]})},
  sidevol:(h,c)=>{cap(h,c(0));A(h,G.s(.09,14,10),c(0),-.07,.11,.03,{s:[1.4,.65,1.1]})},
  cowlick:(h,c)=>{cap(h,c(0));A(h,G.t(.03,.009,PI*1.4),c(0),0,.18,-.02,{r:[0,R90,0]})},
  bowl:(h,c)=>A(h,G.s(.164,24,16,0,PI*2,0,PI*.5),c(0),0,.012,0,{s:[1.03,1,1.03]})};
 const F={
  none:()=>{},
  std:(h,c)=>FR(h,c(1)),
  full:(h,c)=>FR(h,c(1),{arc:1,drop:.5}),
  short:(h,c)=>FR(h,c(1),{arc:.7,drop:.42}),
  sideL:(h,c)=>FR(h,c(1),{c:.42,arc:.7,drop:.5,rz:-.12}),
  sideR:(h,c)=>FR(h,c(1),{c:.58,arc:.7,drop:.5,rz:.12}),
  center:(h,c)=>{FR(h,c(1),{c:.36,arc:.3,drop:.52,rz:-.1});FR(h,c(1),{c:.64,arc:.3,drop:.52,rz:.1})},
  eye:(h,c)=>FR(h,c(1),{c:.42,arc:.55,drop:.6,rz:-.18}),
  spiky:(h,c)=>{FR(h,c(1),{arc:.7,drop:.4});for(let i=0;i<5;i++)A(h,G.n(.022,.06,5),c(1),-.08+i*.04,.03,.145,{r:[PI*.9,0,(i-2)*.1]})},
  curl:(h,c)=>{for(let i=0;i<7;i++){const an=-1+i*.33;A(h,G.s(.035,10,8),c(1),Math.sin(an)*.13,.075-Math.abs(an)*.02,Math.cos(an)*.12)}},
  wisp:(h,c)=>{FR(h,c(1),{arc:.7,drop:.4});for(let i=0;i<4;i++)A(h,G.n(.016,.07,5),c(1),-.06+i*.04,.02,.15,{r:[PI,0,(i-1.5)*.15]})},
  seethru:(h,c)=>{for(let i=0;i<6;i++)A(h,G.n(.014,.09,4),c(1),-.07+i*.028,.05,.15,{r:[PI+.25,0,(i-2.5)*.06]})},
  long2:(h,c)=>{FR(h,c(1),{arc:.9,drop:.5});[-1,1].forEach(s=>A(h,G.p(.022,.1),c(1),s*.12,-.05,.08,{r:[0,0,s*.1]}))}};
 const B={
  none:()=>{},
  short:(h,c)=>A(h,G.s(.15,16,10),c(2),0,-.03,-.05,{s:[1.04,.8,.9]}),
  bob:(h,c)=>A(h,G.p(.14,.06),c(2),0,-.06,-.04,{s:[1.08,1,.8]}),
  tbob:(h,c)=>A(h,G.p(.145,.04),c(2),0,-.05,-.03,{s:[1.12,1,.85]}),
  mullet:(h,c)=>A(h,G.p(.07,.14),c(2),0,-.13,-.1,{s:[1.4,1,.6]}),
  long:(h,c)=>A(h,G.p(.13,.2),c(2),0,-.13,-.06,{s:[1.06,1,.6]}),
  xlong:(h,c)=>A(h,G.p(.13,.36),c(2),0,-.21,-.07,{s:[1.06,1,.55]}),
  layer:(h,c)=>{A(h,G.p(.13,.18),c(2),0,-.12,-.06,{s:[1.06,1,.6]});for(let i=0;i<5;i++)A(h,G.n(.04,.1,5),c(i+3),-.1+i*.05,-.27,-.06,{r:[PI,0,(i-2)*.1]})},
  wave:(h,c)=>{A(h,G.p(.13,.18),c(2),0,-.12,-.06,{s:[1.06,1,.6]});for(let i=0;i<7;i++){const x=-.12+i*.04;A(h,G.s(.04,10,8),c(i+3),x,-.25-Math.abs(i-3)*.005,-.05+Math.abs(x)*.2)}},
  curlylong:(h,c)=>{for(let i=0;i<14;i++)A(h,G.s(.05,10,8),c(i+2),Math.cos(i*.9)*.12,-.02-(i%5)*.05,-.06-Math.sin(i*.9)*.03)},
  pony:(h,c)=>{A(h,G.s(.025,8,6),TM('#ff7f96'),0,.06,-.15);A(h,G.p(.045,.16),c(2),0,-.04,-.19,{r:[.35,0,0]})},
  lowpony:(h,c)=>{A(h,G.s(.022,8,6),TM('#2a2a30'),0,-.07,-.14);A(h,G.p(.04,.14),c(2),0,-.17,-.15)},
  sidepony:(h,c)=>{A(h,G.s(.025,8,6),TM('#ffd84a'),.13,.04,-.06);A(h,G.p(.045,.16),c(2),.17,-.06,-.06,{r:[0,0,.3]})},
  sidelow:(h,c)=>{A(h,G.p(.04,.16),c(2),.1,-.14,.06,{r:[.2,0,.1]})},
  twin:(h,c)=>[-1,1].forEach(s=>{A(h,G.s(.022,8,6),TM('#ff7f96'),s*.14,.06,-.04);A(h,G.p(.042,.18),c(s+3),s*.19,-.04,-.05,{r:[0,0,s*-.25]})}),
  lowtwin:(h,c)=>[-1,1].forEach(s=>{A(h,G.p(.036,.14),c(s+3),s*.12,-.15,.0)}),
  drill:(h,c)=>[-1,1].forEach(s=>{for(let i=0;i<5;i++)A(h,G.s(.045-i*.006,12,10),c(i+2),s*(.17+Math.sin(i*1.6)*.012),-.02-i*.05,-.03,{s:[1,.75,1]})}),
  dread:(h,c)=>{for(let i=0;i<16;i++){const an=PI*.15+i/15*PI*1.7;A(h,G.p(.018,.12),c(i+2),Math.cos(an)*.14,-.03,Math.sin(an)*-.14,{r:[Math.sin(an)*.25,0,Math.cos(an)*-.25]})}},
  bun:(h,c)=>A(h,G.s(.07,14,10),c(2),0,.17,-.06),
  lowbun:(h,c)=>A(h,G.s(.065,14,10),c(2),0,-.05,-.17),
  spacebun:(h,c)=>[-1,1].forEach(s=>A(h,G.s(.055,14,10),c(s+3),s*.09,.15,-.03)),
  braid:(h,c)=>{for(let i=0;i<6;i++)A(h,G.s(.035-i*.002,10,8),c(i+2),.12+Math.sin(i)*.01,-.04-i*.045,.02)},
  twinbraid:(h,c)=>[-1,1].forEach(s=>{for(let i=0;i<5;i++)A(h,G.s(.032-i*.002,10,8),c(i+2),s*.12,-.05-i*.045,.02)}),
  crownbraid:(h,c)=>{for(let i=0;i<14;i++){const an=i/14*PI*2;A(h,G.s(.03,8,6),c(i+2),Math.cos(an)*.14,.08,Math.sin(an)*.14-.01)}},
  halfup:(h,c)=>{A(h,G.p(.13,.14),c(2),0,-.1,-.07,{s:[1.06,1,.55]});A(h,G.s(.04,10,8),c(3),0,.08,-.15)},
  topknot:(h,c)=>{A(h,G.c(.03,.04,.06,10),c(2),0,.17,-.02);A(h,G.s(.04,10,8),c(3),0,.21,-.02)},
  sang:(h,c)=>{A(h,G.s(.05,12,10),c(2),0,.16,0,{s:[1,1.3,1]});A(h,G.c(.006,.006,.14,6),TM('#c8a040'),0,.17,0,{r:[0,0,R90]})},
  bigbow:(h,c)=>{A(h,G.p(.13,.18),c(2),0,-.12,-.06,{s:[1.06,1,.6]});[-1,1].forEach(s=>A(h,G.n(.05,.08,4),TM('#ff5a8a'),s*.045,.06,-.16,{r:[0,0,s*R90]}))},
  pigtail:(h,c)=>[-1,1].forEach(s=>{A(h,G.s(.045,10,8),c(s+3),s*.17,-.02,-.02)})};
 const MK=(t,f,b)=>(h,c)=>{T[t](h,c);F[f](h,c);B[b](h,c)};
 [// 짧은 머리
  ['flatstd','단정한 댄디컷','flat','std','short','s',1,30000],['sideL','왼쪽 가르마','cap','sideL','none','s',1,30000],['sideR','오른쪽 가르마','cap','sideR','none','s',1,30000],
  ['center','5:5 가르마','cap','center','short','s',2,40000],['comma','쉼표 머리','cap','eye','short','s',3,60000],['seethru','시스루 댄디','flat','seethru','short','s',3,60000],
  ['quiff','포마드 퀴프','quiff','none','short','s',4,70000],['slick','슬릭백','slick','none','short','s',4,70000],['sidevol','볼륨 사이드','sidevol','sideL','short','s',3,60000],
  ['messy','부스스 아침머리','messy','wisp','short','s',2,40000],['cowlick','바보털','cap','std','short','s',2,40000],['bowl','바가지 머리','bowl','full','none','s',2,50000],
  ['spikyF','삐죽 앞머리','spike','spiky','short','s',4,70000],['curlyS','곱슬 숏','curl','curl','short','s',4,80000],['regent','리젠트','quiff','none','mullet','s',6,100000],
  ['mullet','울프 멀릿','messy','wisp','mullet','s',6,100000],['wolfS','울프컷','vol','wisp','layer','s',6,100000],['ivy','아이비리그컷','flat','sideL','short','s',3,60000],
  ['crew','크루컷','buzz','short','none','s',2,30000],['ducktail','덕테일','slick','none','mullet','s',5,90000],['dandyvol','볼륨 댄디','vol','std','short','s',3,60000],
  ['cowcurl','바보털 곱슬','curl','curl','none','s',5,80000],['dreadS','레게 머리','buzz','none','dread','s',8,150000],['topknotS','상투 머리','buzz','none','topknot','s',7,120000],
  ['sangtu','선비 상투','cap','none','sang','s',9,180000],['pixie','픽시컷','flat','eye','short','s',3,60000],['tomboy','톰보이 숏','messy','sideR','short','s',3,60000],
  ['bowlcurl','뽀글 바가지','bowl','curl','none','s',4,70000],['airy','에어리 펌','vol','seethru','short','s',5,80000],['hush','허쉬컷','vol','wisp','tbob','s',5,90000],
  ['shaggy','샤기컷','messy','wisp','layer','s',6,100000],['afroS','미니 아프로','curl','curl','short','s',6,100000],['flatB','일자 뱅 숏','flat','full','short','s',2,40000],
  ['quiffS','투블럭 퀴프','quiff','short','none','s',4,70000],['spikeall','고슴도치 머리','spike','spiky','none','s',5,80000],['frenchcrop','프렌치 크롭','buzz','full','none','s',3,50000],
  ['commaR','반대 쉼표 머리','cap','sideR','short','s',3,60000],['curtain','가일컷','cap','center','none','s',4,70000],['ponySmall','작은 똥머리 숏','cap','std','topknot','s',4,70000],
  // 길고 묶은 머리
  ['bobF','앞머리 단발','cap','full','bob','l',2,50000],['tbob','턱선 단발','flat','sideL','tbob','l',3,60000],['bobcurl','C컬 단발','cap','curl','bob','l',4,70000],
  ['longF','앞머리 긴 머리','cap','full','long','l',2,50000],['longC','5:5 긴 머리','cap','center','long','l',3,60000],['xlong','허리까지 긴 머리','cap','std','xlong','l',6,120000],
  ['xlongF','공주 긴 머리','cap','full','xlong','l',7,130000],['layer','레이어드컷','vol','sideL','layer','l',4,80000],['wolfL','롱 울프컷','messy','wisp','layer','l',5,90000],
  ['waveF','앞머리 웨이브','cap','full','wave','l',4,80000],['waveC','5:5 웨이브','vol','center','wave','l',5,90000],['curlyL','곱슬 긴 머리','curl','curl','curlylong','l',6,110000],
  ['ponyF','앞머리 포니테일','cap','full','pony','l',3,60000],['lowpony','로우 포니테일','cap','sideL','lowpony','l',3,60000],['lowponyC','5:5 로우 포니','cap','center','lowpony','l',3,60000],
  ['sidelow','옆으로 넘긴 머리','cap','eye','sidelow','l',4,70000],['twinF','앞머리 양갈래','cap','full','twin','l',4,70000],['lowtwin','낮은 양갈래','cap','std','lowtwin','l',3,60000],
  ['drill','공주님 드릴 머리','vol','full','drill','l',9,200000],['bunF','앞머리 똥머리','cap','full','bun','l',3,60000],['lowbun','쪽진 머리','slick','none','lowbun','l',5,90000],
  ['bunC','5:5 똥머리','cap','center','bun','l',3,60000],['spacebunF','앞머리 쌍똥','cap','full','spacebun','l',5,90000],['twinbraid','양갈래 땋은 머리','cap','std','twinbraid','l',5,90000],
  ['crownbraid','왕관 땋은 머리','cap','sideL','crownbraid','l',7,130000],['halfupC','5:5 반묶음','cap','center','halfup','l',4,70000],['bigbow','리본 묶음 머리','cap','full','bigbow','l',6,110000],
  ['pigtail','양쪽 꽁지','cap','std','pigtail','l',3,60000],['messybun','헝클어진 똥머리','messy','wisp','bun','l',4,70000],['seethruL','시스루 긴 머리','cap','seethru','long','l',3,60000],
  ['seethruW','시스루 웨이브','cap','seethru','wave','l',5,90000],['hush','허쉬 롱','vol','wisp','layer','l',5,90000],['longFace','얼굴선 긴 머리','cap','long2','long','l',4,80000],
  ['longFaceX','얼굴선 허리 머리','cap','long2','xlong','l',7,130000],['halfbun','반묶음 똥머리','cap','std','topknot','l',4,70000],['ponySide','옆가르마 포니','cap','sideR','pony','l',3,60000],
  ['sideponyF','앞머리 사이드포니','cap','full','sidepony','l',3,60000],['braidF','앞머리 한 갈래 땋기','cap','full','braid','l',4,70000],['curlTwin','곱슬 양갈래','curl','curl','twin','l',6,110000],
  ['curlBun','곱슬 똥머리','curl','curl','bun','l',5,90000],['volBob','볼륨 단발','vol','std','bob','l',3,60000],['eyeLong','한쪽 눈 가린 긴 머리','cap','eye','long','l',5,90000],
  ['eyeBob','한쪽 눈 가린 단발','cap','eye','bob','l',4,80000],['princessW','공주 웨이브','vol','full','wave','l',8,160000],['dangki','댕기 머리','slick','none','braid','l',6,110000],
  ['lowtwinF','앞머리 낮은 양갈래','cap','full','lowtwin','l',4,70000],['drillC','5:5 드릴 머리','vol','center','drill','l',10,220000]
 ].forEach(([k,n,t,f,b,g,lv,price])=>{const key='x_'+k+(HAIR['x_'+k]?'2':'');HAIR[key]=MK(t,f,b);HAIRS.push({id:'h_'+key,k:key,n,lv,price,slot:'hs',g})});
 const LONGH=['bob','long','hime','wave','pony','sidepony','twin','bun','spacebun','braid','halfup'];HAIRS.forEach(x=>{if(!x.g)x.g=LONGH.includes(x.k)?'l':'s'});

 /* ---- 옷 ---- */
 const PAT=(spec)=>{const[k,a,b]=spec.split('|');return(x,W,H)=>{x.fillStyle=a;x.fillRect(0,0,W,H);x.fillStyle=b;x.strokeStyle=b;
  if(k==='dots')for(let i=0;i<W;i+=16)for(let j=0;j<H;j+=16){x.beginPath();x.arc(i+((j/16)%2?8:0)+4,j+4,3.5,0,7);x.fill()}
  else if(k==='pin')for(let i=0;i<W;i+=10)x.fillRect(i,0,1.5,H);
  else if(k==='stripe')for(let i=0;i<H;i+=12)x.fillRect(0,i,W,5);
  else if(k==='vstripe')for(let i=0;i<W;i+=12)x.fillRect(i,0,5,H);
  else if(k==='check'){x.globalAlpha=.5;for(let i=0;i<W;i+=16){x.fillRect(i,0,6,H);x.fillRect(0,i,W,6)}x.globalAlpha=1}
  else if(k==='gingham'){x.globalAlpha=.45;for(let i=0;i<W;i+=12){x.fillRect(i,0,6,H);x.fillRect(0,i,W,6)}x.globalAlpha=1}
  else if(k==='glen'){x.globalAlpha=.35;for(let i=0;i<W;i+=4){x.fillRect(i,0,1,H)}for(let i=0;i<H;i+=16)x.fillRect(0,i,W,4);x.globalAlpha=1}
  else if(k==='argyle'){for(let i=-1;i<4;i++)for(let j=-1;j<4;j++){x.beginPath();x.moveTo(i*16+8,j*32);x.lineTo(i*16+16,j*32+16);x.lineTo(i*16+8,j*32+32);x.lineTo(i*16,j*32+16);if((i+j)%2)x.fill()}}
  else if(k==='star'||k==='heart')for(let i=0;i<9;i++){const cx=(i*23)%W+6,cy=(i*29)%H+6;x.font='14px sans-serif';x.fillText(k==='star'?'★':'♥',cx,cy+8)}
  else if(k==='flower')for(let i=0;i<9;i++){const cx=(i*23)%W,cy=(i*37)%H;for(let q=0;q<5;q++){x.beginPath();x.arc(cx+Math.cos(q*1.26)*4,cy+Math.sin(q*1.26)*4,3,0,7);x.fill()}}
  else if(k==='camo'){const L=[b,'#5a6a3a','#3a3a2a'];for(let i=0;i<14;i++){x.fillStyle=L[i%3];x.beginPath();x.ellipse((i*19)%W,(i*31)%H,10,6,i,0,7);x.fill()}}
  else if(k==='leopard')for(let i=0;i<14;i++){const cx=(i*19)%W,cy=(i*27)%H;x.beginPath();x.arc(cx,cy,4,0,7);x.fill()}
  else if(k==='zebra')for(let i=0;i<W;i+=14){x.beginPath();x.moveTo(i,0);x.quadraticCurveTo(i+10,H/2,i,H);x.lineWidth=5;x.stroke()}
  else if(k==='denim'){x.globalAlpha=.25;for(let i=-H;i<W;i+=3){x.beginPath();x.moveTo(i,0);x.lineTo(i+H,H);x.lineWidth=1;x.stroke()}x.globalAlpha=1}
  else if(k==='tweed'){for(let i=0;i<300;i++){x.fillStyle=[a,b,'#ffffff'][i%3];x.fillRect((i*37)%W,(i*53)%H,3,2)}}
  else if(k==='cable'){x.lineWidth=3;for(let i=4;i<W;i+=16){x.beginPath();for(let j=0;j<H;j+=8)x.lineTo(i+(j/8%2?6:0),j);x.stroke()}}
  else if(k==='banana')for(let i=0;i<10;i++){x.beginPath();x.arc((i*23)%W,(i*37)%H,6,.3,2.6);x.lineWidth=3;x.stroke()}
  else if(k==='rainbow'){const L=['#ff6a6a','#ffb04a','#ffe85a','#6ad87a','#5ab0f0','#a07ae8'];for(let i=0;i<6;i++){x.fillStyle=L[i];x.fillRect(0,i*H/6,W,H/6)}}
  else if(k==='sequin'){for(let i=0;i<W;i+=6)for(let j=0;j<H;j+=6){x.globalAlpha=.3+((i*7+j*3)%10)/14;x.beginPath();x.arc(i+3,j+3,2.5,0,7);x.fill()}x.globalAlpha=1}
  else if(k==='gold')for(let i=0;i<8;i++){x.beginPath();x.arc((i*23)%W+8,(i*29)%H+8,6,0,7);x.lineWidth=2;x.stroke()}}};
 const BTN=(b,n,col,x=0,dx=0)=>{for(let i=0;i<n;i++)A(b,G.s(.008,8,6),TM(col),x+(i%2&&dx?dx:0)*0,.33-i*(.18/n),.085)};
 const GARM={
  jacket:(b,o)=>{A(b,G.b(.065,.09,.01),TM(o.shirt||'#ffffff'),0,.3,.08);[-1,1].forEach(s=>A(b,G.b(.03,.11,.01),o.lapel?TM(o.lapel):b.userData.top,s*.035,.29,.087,{r:[0,0,s*.35]}));A(b,G.s(.009,8,6),TM(o.btn||'#2a2a30'),0,.2,.087)},
  double:(b,o)=>{GARM.jacket(b,o);[-1,1].forEach(s=>[0,1,2].forEach(i=>A(b,G.s(.008,8,6),TM(o.btn||'#c8a040'),s*.03,.25-i*.04,.086)))},
  shirt:(b,o)=>{[-1,1].forEach(s=>A(b,G.n(.025,.04,3),TM(o.collar||'#ffffff'),s*.025,.34,.075,{r:[R90+.3,0,s*.4]}));for(let i=0;i<4;i++)A(b,G.s(.006,6,4),TM('#e8e8ee'),0,.32-i*.05,.086)},
  turtle:(b,o)=>A(b,G.c(.06,.07,.06,16),b.userData.top,0,.37,0),
  sweater:(b,o)=>{A(b,G.t(.06,.015),b.userData.top,0,.36,0,{r:[R90,0,0]});A(b,G.t(.09,.012),b.userData.top,0,.13,0,{r:[R90,0,0]})},
  cardi:(b,o)=>{A(b,G.b(.04,.12,.01),TM(o.shirt||'#ffffff'),0,.3,.08);for(let i=0;i<4;i++)A(b,G.s(.008,8,6),TM(o.btn||'#c8a080'),.025,.31-i*.045,.087)},
  hood:(b,o)=>{A(b,G.t(.07,.025,PI),b.userData.top,0,.36,-.04,{r:[0,0,PI]});A(b,G.b(.08,.04,.01),b.userData.top,0,.2,.085);[-1,1].forEach(s=>A(b,G.c(.003,.003,.06,4),TM('#ffffff'),s*.02,.31,.088))},
  tee:(b,o)=>{if(o.print){const p=label(o.print,o.pc||'#ffffff',null,.1,.055);p.position.set(0,.27,.085);b.add(p)}if(o.emb){const m=A(b,shape(o.emb,.03),TM(o.pc||'#ff5a8a'),0,.27,.08)}},
  zip:(b,o)=>{A(b,G.b(.006,.2,.006),metal('#c8c8d0'),0,.25,.087);[-1,1].forEach(s=>A(b,G.b(.035,.05,.01),b.userData.top,s*.04,.34,.085,{r:[0,0,s*.6]}))},
  varsity:(b,o)=>{GARM.zip(b,o);const p=label(o.print||'B',o.pc||'#ffffff',null,.05,.05);p.position.set(-.04,.29,.087);b.add(p);A(b,G.t(.09,.012),TM('#ffffff'),0,.13,0,{r:[R90,0,0]})},
  coat:(b,o)=>{A(b,G.c(.1,.15,.2,20),b.userData.top,0,.15,0);GARM.jacket(b,o)},
  dress:(b,o)=>A(b,G.c(.1,o.w||.2,o.h||.2,24),b.userData.top,0,.13,0),
  gown:(b,o)=>{A(b,G.c(.1,o.w||.27,.3,28),b.userData.top,0,.08,0);if(o.trim)A(b,G.t(o.w||.27,.015,6,28),TM(o.trim),0,-.07,0,{r:[R90,0,0]})},
  mermaid:(b,o)=>{A(b,G.c(.1,.08,.18,20),b.userData.top,0,.13,0);A(b,G.c(.08,.2,.08,24),b.userData.top,0,.0,0)},
  tutu:(b,o)=>{A(b,G.c(.24,.24,.03,24),TM(o.tutu||'#ffd0e0'),0,.14,0);A(b,G.c(.2,.2,.03,24),TM(o.tutu||'#ffd0e0'),0,.17,0)},
  overall:(b,o)=>{A(b,G.b(.12,.1,.01),TM(o.bib),0,.22,.083);[-1,1].forEach(s=>{A(b,G.b(.02,.16,.01),TM(o.bib),s*.05,.31,.08);A(b,G.s(.009,8,6),metal('#d8c070'),s*.05,.26,.09)})},
  apron:(b,o)=>{A(b,G.b(.15,.2,.01),TM(o.apron),0,.19,.088);A(b,G.b(.24,.015,.19),TM(o.apron),0,.2,0);if(o.print){const p=label(o.print,o.pc||'#ffffff',null,.08,.04);p.position.set(0,.22,.094);b.add(p)}},
  robe:(b,o)=>{A(b,G.c(.11,.18,.26,20),b.userData.top,0,.14,0);[-1,1].forEach(s=>A(b,G.b(.035,.13,.01),TM(o.trim||'#ffffff'),s*.025,.3,.085,{r:[0,0,s*.45]}));if(o.sash)A(b,G.b(.23,.025,.19),TM(o.sash),0,.2,0)},
  hanbokM:(b,o)=>{A(b,G.c(.11,.2,.26,20),b.userData.top,0,.14,0);A(b,G.b(.025,.1,.01),TM('#ffffff'),.02,.31,.087,{r:[0,0,.6]});A(b,G.b(.06,.015,.01),TM(o.tie||'#3a5ad8'),.04,.26,.09)},
  armor:(b,o)=>{A(b,G.s(.11,16,12),metal(o.metal||'#b8bcc8'),0,.26,0,{s:[1.05,1,.9]});A(b,G.b(.24,.03,.19),metal('#8a8e98'),0,.15,0);[-1,1].forEach(s=>A(b,G.s(.05,12,8),metal(o.metal||'#b8bcc8'),s*.12,.35,0))},
  belly:(b,o)=>A(b,G.s(.075,14,10),TM(o.belly||'#ffffff'),0,.23,.045,{s:[1,1.25,.55]}),
  plain:()=>{}};
 const ACC={
  tie:(b,c)=>A(b,G.b(.022,.09,.012),TM(c),0,.285,.088),
  bow:(b,c)=>{[-1,1].forEach(s=>A(b,G.n(.02,.035,4),TM(c),s*.018,.335,.088,{r:[0,0,s*R90]}));A(b,G.s(.009),TM(c),0,.335,.09)},
  bigbow:(b,c)=>{[-1,1].forEach(s=>A(b,G.n(.035,.06,4),TM(c),s*.032,.33,.09,{r:[0,0,s*R90]}));[-1,1].forEach(s=>A(b,G.b(.015,.06,.006),TM(c),s*.02,.29,.092,{r:[0,0,s*.3]}))},
  scarf:(b,c)=>{A(b,G.t(.085,.025),TM(c),0,.37,0,{r:[R90,0,0]});A(b,G.b(.035,.12,.015),TM(c),.04,.3,.085,{r:[0,0,-.15]})},
  muffler:(b,c)=>{A(b,G.t(.08,.035),TM(c),0,.37,0,{r:[R90,0,0]});A(b,G.b(.04,.1,.02),TM(c),-.05,.29,.08)},
  pearl:(b)=>{for(let i=0;i<13;i++){const an=PI*.15+i/12*PI*.7;A(b,G.s(.009,8,6),MS({color:'#fff8f0',roughness:.2,metalness:.3}),Math.cos(an)*.075,.355-Math.sin(an)*.045,.07)}},
  goldchain:(b)=>{A(b,G.t(.07,.005,PI),metal('#f2c43a'),0,.33,.07,{r:[.4,0,PI]});A(b,shape('star',.012),metal('#f2c43a'),0,.27,.088)},
  badge:(b)=>{A(b,G.c(.016,.016,.006,16),metal('#f2c43a'),-.055,.32,.09,{r:[R90,0,0]});A(b,G.c(.009,.009,.007,16),TM('#9a2a3a'),-.055,.32,.092,{r:[R90,0,0]})},
  hanky:(b,c)=>{A(b,G.n(.014,.025,4),TM(c),-.055,.32,.088);A(b,G.b(.035,.004,.01),TM('#2a2a30'),-.055,.305,.088)},
  rose:(b,c)=>{A(b,G.s(.016,10,8),TM(c||'#d83a3a'),-.055,.33,.09);A(b,G.n(.008,.03,4),TM('#3a8a4a'),-.055,.305,.09,{r:[PI,0,0]})},
  vest:(b,c)=>{[-1,1].forEach(s=>A(b,G.b(.05,.13,.01),TM(c),s*.032,.25,.084,{r:[0,0,s*.12]}))},
  watch:(b)=>A(b,G.t(.025,.003,PI),metal('#f2c43a'),.04,.22,.09,{r:[0,0,PI]}),
  susp:(b,c)=>[-1,1].forEach(s=>A(b,G.b(.012,.26,.008),TM(c),s*.045,.25,.087)),
  belt:(b,c)=>{A(b,G.t(.1,.012),TM(c||'#3a2a22'),0,.17,0,{r:[R90,0,0],s:[1,.82,1]});A(b,G.b(.03,.022,.01),metal('#d8c070'),0,.17,.088)},
  cape:(b,c)=>{A(b,G.c(.1,.15,.3,20,1,true,PI*.62,PI*.76),MS({color:c,side:THREE.DoubleSide,roughness:.7}),0,.2,-.03)},
  vamp:(b,c)=>{GARM.plain();ACC.cape(b,c);A(b,G.c(.11,.08,.1,16,1,true,PI*.6,PI*.8),MS({color:'#9a1a2a',side:THREE.DoubleSide}),0,.4,-.02)},
  wingA:(b)=>[-1,1].forEach(s=>A(b,G.s(.09,12,8),TM('#ffffff'),s*.09,.32,-.1,{s:[.5,1,.2],r:[0,s*.4,s*-.5]})),
  wingD:(b)=>[-1,1].forEach(s=>A(b,G.n(.07,.16,3),TM('#3a1a2a'),s*.11,.33,-.1,{r:[0,0,s*-1.1]})),
  wingB:(b,c)=>[-1,1].forEach(s=>{A(b,G.s(.08,12,8),glass(c||'#a0d8f8',.7),s*.1,.33,-.09,{s:[1,.8,.15],r:[0,0,s*-.4]});A(b,G.s(.06,12,8),glass(c||'#a0d8f8',.7),s*.08,.2,-.09,{s:[1,.7,.15],r:[0,0,s*.4]})}),
  wingBee:(b)=>[-1,1].forEach(s=>A(b,G.s(.06,10,8),glass('#e8f4ff',.6),s*.08,.34,-.09,{s:[1,.6,.15],r:[0,0,s*-.6]})),
  tailCat:(b,c)=>A(b,G.t(.08,.014,PI*1.1),TM(c),0,.18,-.1,{r:[0,R90,0]}),
  tailBall:(b,c)=>A(b,G.s(.035,10,8),TM(c),0,.14,-.09),
  tailDevil:(b)=>{A(b,G.t(.08,.008,PI),TM('#2a1a1a'),0,.12,-.12,{r:[0,R90,0]});A(b,G.n(.025,.04,3),TM('#2a1a1a'),0,.2,-.2)},
  tailDino:(b,c)=>{A(b,G.n(.05,.18,10),TM(c),0,.1,-.15,{r:[-1.2,0,0]});for(let i=0;i<5;i++)A(b,G.n(.02,.04,4),TM('#ffa63a'),0,.38-i*.06,-.085,{r:[-.2,0,0]})},
  tailFish:(b,c)=>{A(b,G.n(.06,.12,4),TM(c),0,.3,-.1,{r:[-.4,0,0]})},
  tailUni:(b)=>{['#ff9ab8','#ffd84a','#7ad8c0','#b89ae8'].forEach((cc,i)=>A(b,G.p(.012,.1),TM(cc),(i-1.5)*.012,.12,-.13,{r:[-.7,0,(i-1.5)*.1]}))},
  pack:(b,c)=>{A(b,G.b(.15,.16,.07),TM(c),0,.25,-.12);A(b,G.b(.1,.05,.02),TM('#ffffff'),0,.2,-.16)},
  oxygen:(b)=>{[-1,1].forEach(s=>A(b,G.c(.03,.03,.16,12),metal('#e8e8f0'),s*.04,.26,-.12))},
  lei:(b)=>{for(let i=0;i<14;i++){const an=i/14*PI*2;A(b,G.s(.016,8,6),TM(['#ff7f96','#ffd84a','#ffffff','#ff9a4a'][i%4]),Math.cos(an)*.085,.34+(Math.sin(an)>0?-.02:0),Math.sin(an)*.075)}},
  medal:(b)=>{A(b,G.b(.015,.08,.005),TM('#3a5ad8'),0,.31,.088);A(b,G.c(.022,.022,.006,16),metal('#f2c43a'),0,.26,.09,{r:[R90,0,0]})},
  refl:(b)=>{[.2,.3].forEach(y=>A(b,G.t(.1,.008),glow('#d8f04a',.5),0,y,0,{r:[R90,0,0],s:[1,.82,1]}))},
  sailor:(b,c)=>{A(b,G.b(.18,.07,.012),TM(c||'#2a3a6a'),0,.36,-.06,{r:[.5,0,0]});[-1,1].forEach(s=>A(b,G.b(.04,.09,.01),TM(c||'#2a3a6a'),s*.04,.31,.084,{r:[0,0,s*.6]}));ACC.bow(b,'#d83a3a')},
  ruffle:(b,c)=>{for(let i=0;i<10;i++){const an=i/10*PI*2;A(b,G.s(.025,8,6),TM(c||'#ffffff'),Math.cos(an)*.1,.38,Math.sin(an)*.085,{s:[1,.5,1]})}},
  fur:(b,c)=>A(b,G.t(.09,.03),TM(c||'#f4f0e8'),0,.37,0,{r:[R90,0,0]}),
  stars:(b)=>{for(let i=0;i<6;i++)A(b,shape('star',.014),glow('#ffe27a'),Math.cos(i*1.1)*.07,.18+(i%3)*.06,.088)},
  ornaments:(b)=>{for(let i=0;i<7;i++)A(b,G.s(.014,8,6),TM(['#e04a4a','#f2c43a','#3a7ae8'][i%3]),Math.cos(i*1.5)*.11,.1+i*.035,Math.sin(i*1.5)*.06+.05)},
  pumpkin:(b)=>{for(let i=0;i<6;i++)A(b,G.s(.11,12,10),TM('#f08a2a'),Math.cos(i)*.02,.22,Math.sin(i)*.02,{s:[.5,1,1],r:[0,i*PI/6,0]})},
  snow:(b)=>{A(b,G.s(.14,14,12),TM('#ffffff'),0,.17,0);for(let i=0;i<3;i++)A(b,G.s(.012,8,6),TM('#2a2a30'),0,.28-i*.06,.12);ACC.muffler(b,'#e04a4a')},
  tree:(b)=>{A(b,G.n(.2,.34,12),TM('#2e8a4a'),0,.2,0);ACC.ornaments(b)},
  patch:(b,c)=>A(b,G.b(.035,.035,.01),TM(c),.05,.2,.088),
  emblemS:(b,c)=>A(b,shape('star',.035),TM(c||'#f2c43a'),0,.27,.08),
  emblemH:(b,c)=>A(b,shape('heart',.03),TM(c||'#ff5a8a'),0,.27,.08),
  kingE:(b)=>{A(b,G.c(.04,.04,.005,20),metal('#f2c43a'),0,.28,.087,{r:[R90,0,0]});A(b,G.c(.025,.025,.006,20),TM('#c82a2a'),0,.28,.09,{r:[R90,0,0]})},
  gold:(b)=>{A(b,G.t(.1,.008),metal('#f2c43a'),0,.36,0,{r:[R90,0,0]});A(b,G.t(.1,.008),metal('#f2c43a'),0,.14,0,{r:[R90,0,0]})},
  veil:(b)=>A(b,G.c(.12,.24,.4,20,1,true,PI*.55,PI*.9),glass('#ffffff',.5),0,.25,-.03),
  saek:(b)=>{},
  ninjaB:(b)=>{A(b,G.b(.23,.025,.19),TM('#c83a3a'),0,.19,0);A(b,G.b(.03,.06,.01),TM('#c83a3a'),.06,.15,.09,{r:[0,0,.3]})},
  pirate:(b)=>{ACC.vest(b,'#3a2a22');ACC.belt(b,'#2a2a30')},
  clown:(b)=>{ACC.ruffle(b,'#ffd84a');for(let i=0;i<3;i++)A(b,G.s(.016,8,6),TM(['#e04a4a','#3a7ae8','#4fc38a'][i]),0,.31-i*.06,.088)},
  bee:(b)=>{ACC.wingBee(b);A(b,G.n(.015,.04,6),TM('#2a2a30'),0,.12,-.1,{r:[-R90-.4,0,0]})},
  lady:(b)=>{for(let i=0;i<6;i++)A(b,G.s(.016,8,6),TM('#1a1a20'),(i%2?1:-1)*.05,.18+(i>>1)*.06,.075);A(b,G.b(.004,.22,.004),TM('#1a1a20'),0,.24,.088)},
  shark:(b)=>{A(b,G.n(.04,.1,3),TM('#6a8aa8'),0,.36,-.08,{r:[-.3,0,0]});ACC.belly(b)},
  belly:(b,c)=>GARM.belly(b,{belly:c}),
  tiger:(b)=>{for(let i=0;i<4;i++)A(b,G.b(.12,.012,.01),TM('#2a2a30'),0,.32-i*.05,.086)},
  panda:(b)=>{GARM.belly(b,{});[-1,1].forEach(s=>A(b,G.s(.04,10,8),TM('#2a2a30'),s*.1,.33,0))},
  astro:(b)=>{ACC.oxygen(b);A(b,G.b(.08,.05,.015),TM('#e8e8f0'),0,.26,.087);[0,1,2].forEach(i=>A(b,G.s(.007,6,4),glow(['#e04a4a','#4fc38a','#ffd84a'][i]),-.025+i*.025,.26,.096))},
  mascot:(b)=>{const p=label('반포','#ffffff',null,.09,.05);p.position.set(0,.27,.086);b.add(p);ACC.bow(b,'#f2c43a')}};
 const NEWOUT=[
  // 정장·오피스 (s)
  ['glen','글렌체크 정장','s','jacket','#8a8070','#5a5448','glen|#8a8070|#3a3428',['tie:#3a3a46'],2,180000],
  ['pinstripe','스트라이프 정장','s','jacket','#2a3460','#2a3460','pin|#2a3460|#c8d0e8',['tie:#c84040'],3,200000],
  ['threepc','쓰리피스 정장','s','jacket','#5a5e68','#5a5e68',null,['vest:#4a4e58','tie:#7a2a3a','watch'],4,280000],
  ['double','더블 브레스트','s','double','#2a2a34','#2a2a34',null,['tie:#c8a040'],5,320000],
  ['badgesuit','변호사 배지 정장','s','jacket','#2a3a6a','#2a3a6a',null,['badge','tie:#27aef0'],2,150000],
  ['mintsuit','민트 정장 + 행커치프','s','jacket','#8ad0c0','#8ad0c0',null,['hanky:#ffffff','bow:#2a2a30'],4,220000],
  ['velvet','벨벳 스모킹 재킷','s','jacket','#5a1a2a','#1a1a22',null,['bow:#1a1a22','hanky:#f2c43a'],6,380000],
  ['skirtsuit','스커트 정장','s','jacket','#2a2a34','#2a2a34',null,['pearl'],3,220000,{dress:{w:.16,h:.13}}],
  ['tweed','트위드 재킷','s','jacket','#e8dcc8','#2a2a34','tweed|#e8dcc8|#d88aa8',['pearl'],5,330000],
  ['blazer','금단추 네이비 블레이저','s','double','#1a2a5a','#d8d0c0',null,['patch:#f2c43a'],4,260000],
  ['linen','린넨 셔츠 + 슬랙스','s','shirt','#f4f0e6','#8a7a68',null,[],1,60000],
  ['suspend','셔츠 + 서스펜더','s','shirt','#ffffff','#3a3a46',null,['susp:#c84040','bow:#c84040'],2,100000],
  ['turtle','블랙 터틀넥','s','turtle','#1e1e24','#3a3a46',null,[],2,90000],
  ['officecardi','오피스 카디건','s','cardi','#e8d8c0','#5a5448',null,[],2,90000],
  ['blouse','리본 블라우스','s','shirt','#fff8f4','#2a2a34',null,['bigbow:#2a2a34'],3,120000],
  ['waist','셔츠 + 조끼 + 회중시계','s','shirt','#ffffff','#3a3428',null,['vest:#5a4a38','watch'],4,200000],
  ['courtcoat','법정 롱코트','s','coat','#1e1e26','#1e1e26',null,['muffler:#8a8a94'],5,350000],
  ['chairman','회장님 정장','s','double','#3a2a22','#3a2a22',null,['tie:#f2c43a','goldchain','badge'],10,700000],
  ['whitetux','화이트 턱시도','s','jacket','#f8f6f2','#1a1a22',null,['bow:#1a1a22','rose:#d83a3a'],7,450000],
  ['maccoat','맥코트 + 머플러','s','coat','#a88a68','#2a2a34',null,['muffler:#c84040'],4,260000],
  ['officedress','오피스 원피스','s','dress','#3a4a6a','#3a4a6a',null,['belt:#1a1a22'],3,180000,{w:.17,h:.17}],
  ['checkblazer','체크 블레이저','s','jacket','#c8b898','#3a3428','check|#c8b898|#7a4a3a',['tie:#3a5a3a'],4,240000],
  ['seersucker','시어서커 정장','s','jacket','#dce8f4','#dce8f4','vstripe|#f4f8fc|#a8c0dc',['bow:#3a5ad8'],5,260000],
  ['knitsuit','니트 + 재킷','s','jacket','#5a5e68','#3a3a46',null,[],3,190000,{shirt:'#2a2a30'}],
  // 일상 (d)
  ['hoodbear','곰돌이 후드티','d','hood','#c8a078','#5a6a8a',null,['emblemH:#8a5a3a'],2,90000],
  ['sweatlogo','반포 맨투맨','d','tee','#e8e8ee','#5a6a8a',null,[],1,70000,{print:'BANPO',pc:'#2a3a6a'}],
  ['teeheart','하트 티셔츠','d','tee','#ffffff','#3a5a8a',null,[],1,40000,{emb:'heart',pc:'#ff5a8a'}],
  ['teestar','별 티셔츠','d','tee','#2a2a34','#5a6a8a',null,[],1,40000,{emb:'star',pc:'#ffd84a'}],
  ['teelaw','LAW 티셔츠','d','tee','#f2c43a','#2a2a34',null,[],2,50000,{print:'LAW',pc:'#2a2a34'}],
  ['teeone','1억 티셔츠','d','tee','#ffffff','#2a2a34',null,[],5,100000,{print:'1억',pc:'#e04a4a'}],
  ['polka','물방울 블라우스','d','shirt','#2a3a6a','#f4f0e6','dots|#2a3a6a|#ffffff',[],2,80000],
  ['gingham','깅엄 셔츠','d','shirt','#ffffff','#3a4a6a','gingham|#ffffff|#3a7ae8',[],2,80000],
  ['denim','청재킷','d','zip','#4a6a9a','#2a2a34','denim|#4a6a9a|#2a3a5a',[],3,120000],
  ['leather','가죽 라이더 재킷','d','zip','#1a1a20','#2a2a34',null,['belt:#1a1a20'],5,250000],
  ['varsity','야구 점퍼','d','varsity','#7a1a2a','#2a2a34',null,[],3,140000,{print:'B',sleeve:'#f4f0e6'}],
  ['parka','털 후드 파카','d','zip','#5a6a3a','#2a2a34',null,['fur:#e8dcc8'],4,220000],
  ['fleece','뽀글이 플리스','d','zip','#f4eee0','#5a5448',null,[],3,120000],
  ['argyle','아가일 스웨터','d','sweater','#2a3a6a','#8a7a68','argyle|#2a3a6a|#c8a060',[],3,110000],
  ['cable','꽈배기 니트','d','sweater','#f0e4cc','#3a3a46','cable|#f0e4cc|#d8c8a8',[],3,110000],
  ['rugby','럭비 셔츠','d','shirt','#2a4a3a','#e8e0d0','stripe|#2a4a3a|#f2c43a',[],3,100000],
  ['baseball','야구 유니폼','d','tee','#ffffff','#ffffff','vstripe|#ffffff|#2a3a6a',[],3,120000,{print:'1',pc:'#c83a3a'}],
  ['basket','농구 유니폼','d','tee','#d83a3a','#d83a3a',null,[],3,120000,{print:'23',pc:'#ffffff'}],
  ['soccer','축구 유니폼','d','tee','#e04a4a','#ffffff',null,[],3,120000,{print:'10',pc:'#ffffff'}],
  ['tennis','테니스룩','d','shirt','#ffffff','#ffffff',null,[],3,110000,{dress:{w:.16,h:.1}}],
  ['golf','골프룩','d','shirt','#f4f0e6','#3a4a3a','argyle|#f4f0e6|#7ac07a',[],5,180000],
  ['running','러닝 세트','d','zip','#3a3a46','#1a1a22',null,['refl'],2,90000],
  ['overall','청 멜빵바지','d','overall','#ffffff','#4a6a9a',null,[],2,90000,{bib:'#4a6a9a'}],
  ['coduroy','핑크 코듀로이 멜빵','d','overall','#fff4d8','#e89ab0',null,[],3,110000,{bib:'#e89ab0'}],
  ['camo','밀리터리 재킷','d','zip','#7a7a4a','#3a3a2a','camo|#8a8a5a|#a89a6a',[],4,150000],
  ['flannel','플란넬 셔츠','d','shirt','#2a6a3a','#2a3a5a','check|#2a6a3a|#1a1a20',[],2,80000],
  ['winter','겨울 니트 + 목도리','d','sweater','#c84040','#3a3a46',null,['muffler:#f4f0e6'],3,120000],
  ['poncho','무지개 판초','d','dress','#ffffff','#5a5448','rainbow|#fff|#fff',[],5,160000,{w:.22,h:.18}],
  ['banana','바나나 셔츠','d','shirt','#fff4b0','#e8dcc0','banana|#fff4b0|#e8b82a',[],4,130000],
  ['sailor','세일러 카라 티','d','shirt','#ffffff','#2a3a6a',null,['sailor:#2a3a6a'],3,110000],
  ['pajamaS','줄무늬 잠옷','d','shirt','#dce8f8','#dce8f8','vstripe|#dce8f8|#7a9ad8',[],2,70000],
  ['pajamaStar','별무늬 잠옷','d','shirt','#2a3a6a','#2a3a6a','star|#2a3a6a|#ffe27a',[],3,90000],
  ['bathrobe','호텔 샤워가운','d','robe','#ffffff','#ffffff',null,[],3,110000,{sash:'#ffffff',trim:'#f4f0e8'}],
  ['barista','바리스타 앞치마','d','shirt','#ffffff','#2a2a34',null,[],2,80000,{apron:'#2e6a4a',print:'반포',post:'apron'}],
  ['painter','화가 스목','d','shirt','#e8ecf4','#5a5448','dots|#e8ecf4|#e88a6a',['bigbow:#2a2a34'],3,100000],
  ['garden','정원사 앞치마','d','shirt','#e8e0c8','#5a5448',null,[],2,80000,{apron:'#7a8a4a',post:'apron'}],
  ['modernhb','생활한복','d','hanbokM','#e8e0d0','#5a5a68',null,[],4,180000,{tie:'#5a3a8a'}],
  ['leopard','호피 재킷','d','zip','#d8a860','#1a1a20','leopard|#d8a860|#3a2a1a',[],6,220000],
  ['zebra','얼룩말 티','d','tee','#ffffff','#1a1a20','zebra|#ffffff|#1a1a20',[],4,100000],
  // 드레스·한복 (r)
  ['dotdress','물방울 원피스','r','dress','#e04a5a','#e04a5a','dots|#e04a5a|#ffffff',['belt:#ffffff'],3,180000,{w:.2,h:.2}],
  ['gingdress','깅엄 원피스','r','dress','#ffffff','#ffffff','gingham|#ffffff|#e88aa0',['bigbow:#e88aa0'],3,180000,{w:.2,h:.2}],
  ['sundress','해바라기 선드레스','r','dress','#ffe070','#ffe070','flower|#ffe070|#ffffff',[],4,200000,{w:.22,h:.2}],
  ['lace','화이트 레이스 원피스','r','dress','#fffaf4','#fffaf4','dots|#fffaf4|#f0e4d8',['ruffle:#ffffff'],5,260000,{w:.2,h:.22}],
  ['wedding','웨딩드레스','r','gown','#ffffff','#ffffff','sequin|#ffffff|#e8e8f0',['veil','pearl'],12,1000000,{w:.32,trim:'#f4f0e8'}],
  ['sequin','스팽글 파티 드레스','r','dress','#c8a040','#c8a040','sequin|#c8a040|#fff4c0',[],8,450000,{w:.18,h:.2}],
  ['lbd','리틀 블랙 드레스','r','dress','#1a1a20','#1a1a20',null,['pearl'],5,280000,{w:.17,h:.17}],
  ['redgown','레드 이브닝 드레스','r','gown','#c8202a','#c8202a',null,['rose:#c8202a'],9,600000,{w:.24}],
  ['bluegown','블루 볼가운','r','gown','#6a9ae0','#6a9ae0',null,['pearl'],10,700000,{w:.3,trim:'#ffffff'}],
  ['mermaid','머메이드 드레스','r','mermaid','#2a8a9a','#2a8a9a','sequin|#2a8a9a|#7ad8e8',[],9,550000],
  ['ballet','발레 튜튜','r','tutu','#ffd0e0','#ffd0e0',null,[],5,250000,{tutu:'#ffe4ec'}],
  ['fairy','요정 드레스','r','dress','#c8f0d8','#c8f0d8',null,['wingB:#c8f0f8'],8,450000,{w:.22,h:.2}],
  ['lolita','프릴 원피스','r','dress','#f8d0e0','#f8d0e0','gingham|#f8d0e0|#ffffff',['ruffle:#ffffff','bigbow:#e05a8a'],6,300000,{w:.23,h:.2}],
  ['starnight','별밤 드레스','r','gown','#1a2a5a','#1a2a5a','star|#1a2a5a|#ffe27a',['stars'],10,700000,{w:.26}],
  ['dopo','선비 도포','r','robe','#f4f2ec','#f4f2ec',null,[],6,300000,{sash:'#3a5ad8',trim:'#1a1a20'}],
  ['dangui','당의 한복','r','hanbokM','#4a8a4a','#c83a5a','gold|#4a8a4a|#f2c43a',[],7,400000,{tie:'#c83a5a',dress:{w:.22,h:.22,col:'#c83a5a'}}],
  ['saekdong','색동 한복','r','hanbokM','#ffe070','#e04a6a',null,[],5,300000,{tie:'#e04a6a',sleevePat:'rainbow|#fff|#fff',dress:{w:.22,h:.22,col:'#e04a6a'}}],
  ['gonryong','곤룡포','r','robe','#c82a2a','#c82a2a',null,['kingE'],12,1000000,{sash:'#f2c43a',trim:'#c82a2a'}],
  ['hwalot','활옷 (전통 혼례복)','r','robe','#d83a3a','#3a5ad8','flower|#d83a3a|#f2c43a',[],11,800000,{sash:'#3a5ad8'}],
  ['jangot','장옷','r','robe','#4a6a4a','#e8dcc8',null,[],6,300000,{trim:'#ffffff'}],
  ['gradgown','졸업 가운','r','robe','#1a1a22','#1a1a22',null,[],4,200000,{trim:'#c8a040'}],
  ['hanbokblue','쪽빛 한복','r','hanbokM','#f4f0e8','#2a4a8a',null,[],4,250000,{tie:'#c83a5a',dress:{w:.23,h:.22,col:'#2a4a8a'}}],
  ['cheerful','체크 점퍼스커트','r','dress','#ffffff','#c83a3a','check|#c83a3a|#1a1a20',[],3,160000,{w:.19,h:.18}],
  ['rainbowd','무지개 원피스','r','dress','#ff6a6a','#ff6a6a','rainbow|#fff|#fff',[],7,350000,{w:.22,h:.2}],
  // 코스튬 (c)
  ['penguin','펭귄 옷','c','belly','#1e1e2a','#1e1e2a',null,['tailBall:#1e1e2a'],4,200000],
  ['frog','개구리 옷','c','belly','#5ac05a','#5ac05a',null,[],4,200000,{belly:'#d8f0a0'}],
  ['tigerc','호랑이 옷','c','belly','#f0902a','#f0902a',null,['tiger','tailCat:#f0902a'],5,250000],
  ['rabbit','토끼 옷','c','belly','#ffffff','#ffffff',null,['tailBall:#ffffff'],4,200000,{belly:'#ffd0e0'}],
  ['cat','고양이 옷','c','belly','#a8a8b0','#a8a8b0',null,['tailCat:#a8a8b0'],4,200000],
  ['dinosuit','공룡 옷','c','belly','#6ac07a','#6ac07a',null,['tailDino:#6ac07a'],6,280000,{belly:'#e8f0b0'}],
  ['chick','병아리 옷','c','belly','#ffe060','#ffe060',null,['tailBall:#ffe060'],3,180000,{belly:'#fff4b0'}],
  ['pandac','판다 옷','c','plain','#ffffff','#2a2a30',null,['panda'],5,250000],
  ['sharkc','상어 옷','c','plain','#6a8aa8','#6a8aa8',null,['shark','tailFish:#6a8aa8'],6,280000],
  ['unicorn','유니콘 옷','c','belly','#ffffff','#ffffff',null,['tailUni'],8,400000,{belly:'#ffe4f0'}],
  ['beec','꿀벌 옷','c','plain','#ffd040','#2a2a30','stripe|#ffd040|#2a2a30',['bee'],5,250000],
  ['ladybug','무당벌레 옷','c','plain','#e03a3a','#2a2a30',null,['lady'],5,250000],
  ['devil','꼬마 악마 옷','c','plain','#c82a3a','#2a1a1a',null,['wingD','tailDevil'],7,350000],
  ['angel','천사 옷','c','dress','#ffffff','#ffffff',null,['wingA'],8,400000,{w:.2,h:.22}],
  ['witch','마녀 옷','c','dress','#2a1a3a','#2a1a3a',null,['cape:#2a1a3a','bow:#7a3aa0'],6,300000,{w:.22,h:.24}],
  ['vampire','뱀파이어 망토','c','jacket','#1a1a22','#1a1a22',null,['vamp:#1a1a22','bow:#9a1a2a'],7,350000],
  ['wizardr','별빛 마법사 로브','c','robe','#3a2a7a','#3a2a7a','star|#3a2a7a|#ffe27a',['stars'],9,450000,{sash:'#f2c43a',trim:'#f2c43a'}],
  ['knight','기사 갑옷','c','armor','#b8bcc8','#8a8e98',null,['cape:#c83a3a'],10,700000],
  ['goldarmor','황금 갑옷','c','armor','#f2c43a','#c8a030',null,['cape:#2a3a8a'],13,1000000,{metal:'#f2c43a'}],
  ['astro','우주복','c','plain','#f4f4f8','#f4f4f8',null,['astro'],9,500000],
  ['piratec','해적 옷','c','shirt','#ffffff','#3a2a22','stripe|#ffffff|#c83a3a',['pirate'],5,250000],
  ['ninja','닌자 옷','c','plain','#1a1a24','#1a1a24',null,['ninjaB'],5,250000],
  ['hero','슈퍼 변호사 망토','c','tee','#2a4ad8','#2a4ad8',null,['cape:#d83a3a','belt:#f2c43a'],8,450000,{emb:'star',pc:'#f2c43a'}],
  ['clown','광대 옷','c','plain','#ffffff','#3a7ae8','dots|#ffffff|#e04a4a',['clown'],4,200000],
  ['snowman','눈사람 옷','c','plain','#ffffff','#ffffff',null,['snow'],6,280000],
  ['xtree','크리스마스 트리','c','plain','#2e8a4a','#5a3a22',null,['tree'],7,350000],
  ['pumpkinc','호박 옷','c','plain','#f08a2a','#2e6a3a',null,['pumpkin'],5,250000],
  ['fire','소방관 옷','c','zip','#c8a068','#c8a068',null,['refl'],5,250000],
  ['mascot','반포 마스코트 옷','c','belly','#2a5ad8','#2a5ad8',null,['mascot','tailBall:#ffffff'],10,600000,{belly:'#ffffff'}],
  ['ladyc','꽃게 옷','c','belly','#e8602a','#e8602a',null,[],4,200000,{belly:'#ffc0a0',claws:1}],
  ['sheep','양 옷','c','plain','#f4f0e8','#3a3a40',null,['ruffle:#f4f0e8','tailBall:#f4f0e8'],4,200000]];
 NEWOUT.forEach(([k,n,g,garm,top,pants,pat,accs,lv,price,o={}])=>{
  OUTFITS.push({id:'o_'+k,k,n,g,top,pants,lv,price,slot:'out',sleeve:o.sleeve||(o.sleevePat?null:null),pat:pat||null,sleevePat:o.sleevePat,extra:b=>{
   if(o.dress){const dm=GARM.dress(b,{w:o.dress.w,h:o.dress.h});if(o.dress.col)dm.material=TM(o.dress.col)}
   (GARM[garm]||GARM.plain)(b,o);if(o.post==='apron')GARM.apron(b,o);
   if(o.claws)[-1,1].forEach(s=>A(b,G.t(.03,.012,PI*1.5),TM(top),s*.17,.2,.04,{r:[0,0,s]}));
   accs.forEach(a=>{const[f,c]=a.split(':');ACC[f]&&ACC[f](b,c)})}})});
 OUTFITS.forEach(x=>{if(!x.g)x.g={hanbok:'r',dress:'r',princess:'r',santa:'c',bear:'c',chef:'c',prince:'c',hoodie_pink:'d',hoodie_grey:'d',check:'d',training:'d',padding:'d',xsweater:'d',raincoat:'d',hawaii:'d',stripe:'d'}[x.k]||'s'});

 /* ---- 모자 ---- */
 const brim=(h,{r=.22,cr=.11,ch=.11,col,band,tilt=-.12,y=.075,top='flat'})=>{const g=new THREE.Group();g.position.set(0,y,-.01);g.rotation.x=tilt;h.add(g);A(g,G.c(r,r,.012,28),TM(col));if(top==='dome')A(g,G.s(cr+.035,18,10,0,PI*2,0,R90),TM(col),0,0,0);else A(g,G.c(cr,cr+.03,ch,20),TM(col),0,ch/2,0);if(band)A(g,G.c(cr+.031,cr+.031,.025,20),TM(band),0,.015,0);return g};
 const band=(h,col)=>A(h,G.t(.157,.009,PI),TM(col),0,.03,-.01,{r:[0,R90,0]});
 const ears=(h,col,inner,fn)=>[-1,1].forEach(s=>fn(h,s,col,inner));
 const pin=(h,fn,x=.1,y=.11,z=.06)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.set(0,.5,-.5);h.add(g);fn(g)};
 const NEWHAT=[
  ['bucket','버킷햇','t',2,50000,h=>{const g=brim(h,{r:.2,cr:.13,ch:.08,col:'#e8dcc0',tilt:-.15});g.children[0].geometry=G.c(.13,.2,.05,24);g.children[0].position.y=-.02}],
  ['cowboy','카우보이 모자','t',5,120000,h=>{const g=brim(h,{r:.24,cr:.1,ch:.1,col:'#a8784a',band:'#5a3a22'});g.children[0].scale.set(1,1,.7)}],
  ['tophat','실크햇','t',7,180000,h=>brim(h,{r:.17,cr:.1,ch:.2,col:'#1a1a20',band:'#c83a3a'})],
  ['bowler','중절모','t',5,120000,h=>brim(h,{r:.18,cr:.12,col:'#2a2a30',band:'#1a1a20',top:'dome'})],
  ['visor','선캡','t',2,40000,h=>{A(h,G.t(.155,.012,PI*1.2),TM('#ffffff'),0,.07,0,{r:[R90,0,PI*.9]});A(h,G.c(.12,.12,.01,20,1,false,0,PI),TM('#ff8ab0'),0,.08,.1,{r:[.2,PI/2,0],s:[1,1,.9]})}],
  ['ladyhat','챙 넓은 꽃 모자','t',6,150000,h=>{const g=brim(h,{r:.28,cr:.12,ch:.07,col:'#f4e8d0',band:'#ff8ab0',tilt:-.25});for(let i=0;i<3;i++)A(g,G.s(.025,10,8),TM(['#ff8ab0','#ffffff','#ffd84a'][i]),.1+i*.02,.03,.08-i*.03)}],
  ['panama','파나마 모자','t',4,100000,h=>brim(h,{r:.2,cr:.11,ch:.09,col:'#f0e4c0',band:'#2a2a30'})],
  ['earflap','귀달이 털모자','t',3,70000,h=>{A(h,G.s(.163,22,14,0,PI*2,0,PI*.5),TM('#c84a3a'),0,.02,0);[-1,1].forEach(s=>A(h,G.s(.05,10,8),TM('#f4f0e8'),s*.15,-.04,0,{s:[.5,1.2,1]}));A(h,G.t(.152,.02),TM('#f4f0e8'),0,.05,0,{r:[R90,0,0]})}],
  ['knitcap','니트 캡','t',1,30000,h=>{A(h,G.s(.163,22,14,0,PI*2,0,PI*.5),TM('#3a3a46'),0,.025,-.01,{r:[-.2,0,0]});A(h,G.t(.152,.025),TM('#3a3a46'),0,.05,0,{r:[R90-.2,0,0]})}],
  ['snapback','거꾸로 쓴 스냅백','t',3,60000,h=>{A(h,G.s(.16,22,14,0,PI*2,0,PI*.45),TM('#1a1a20'),0,.03,0);A(h,G.c(.1,.1,.012,20,1,false,0,PI),TM('#e04a4a'),0,.07,-.1,{r:[-.15,-PI/2,0]})}],
  ['sailorhat','선원 모자','t',3,60000,h=>{A(h,G.c(.13,.15,.06,20),TM('#ffffff'),0,.14,-.01,{r:[-.2,0,0]});A(h,G.c(.151,.151,.02,20),TM('#2a3a6a'),0,.11,0,{r:[-.2,0,0]})}],
  ['chefhat','셰프 모자','t',4,80000,h=>{A(h,G.c(.13,.13,.08,20),TM('#ffffff'),0,.14,-.01);for(let i=0;i<5;i++)A(h,G.s(.07,12,10),TM('#ffffff'),Math.cos(i*1.26)*.06,.22,Math.sin(i*1.26)*.06-.01)}],
  ['gradcap','학사모','t',4,80000,h=>{A(h,G.c(.13,.14,.06,20),TM('#1a1a22'),0,.12,-.01);A(h,G.b(.3,.012,.3),TM('#1a1a22'),0,.16,-.01,{r:[0,PI/4,0]});A(h,G.c(.004,.004,.1,4),TM('#f2c43a'),.1,.12,.05)}],
  ['hardhat','안전모','t',2,50000,h=>{A(h,G.s(.17,20,12,0,PI*2,0,R90),TM('#ffd040'),0,.04,0);A(h,G.c(.2,.2,.012,24,1,false,0,PI),TM('#ffd040'),0,.05,.04,{r:[0,PI/2,0]})}],
  ['bikehelm','자전거 헬멧','t',3,70000,h=>{A(h,G.s(.172,20,12,0,PI*2,0,R90),TM('#3ad0c0'),0,.04,-.01);for(let i=0;i<3;i++)A(h,G.b(.02,.02,.2),TM('#1a1a20'),(i-1)*.06,.2,-.01)}],
  ['spacehelm','우주 헬멧','t',10,300000,h=>{A(h,G.s(.24,24,18),glass('#c8e8ff',.25),0,-.01,0);A(h,G.t(.2,.02),TM('#e8e8f0'),0,-.16,0,{r:[R90,0,0]})}],
  ['pilot','파일럿 모자 + 고글','t',6,150000,h=>{A(h,G.s(.165,20,14,0,PI*2,0,PI*.55),TM('#7a4a2a'),0,.01,0);[-1,1].forEach(s=>{A(h,G.t(.03,.01),metal('#c8a040'),s*.045,.12,.11,{r:[-.6,0,0]});A(h,G.c(.028,.028,.01,16),glass('#a8d8f0',.6),s*.045,.12,.11,{r:[R90-.6,0,0]})})}],
  ['detective','탐정 모자','t',5,120000,h=>{A(h,G.s(.165,20,14,0,PI*2,0,PI*.5),TM('#8a7a5a'),0,.02,0);[-1,1].forEach(s=>A(h,G.c(.08,.08,.012,16,1,false,0,PI),TM('#8a7a5a'),0,.05,s*.13,{r:[s*.3,s>0?PI/2:-PI/2,0]}))}],
  ['piratehat','해적 모자','t',6,150000,h=>{A(h,G.c(.11,.14,.09,20),TM('#1a1a20'),0,.13,-.01);A(h,G.b(.36,.08,.06),TM('#1a1a20'),0,.15,-.01);A(h,G.s(.025,10,8),TM('#ffffff'),0,.15,.03)}],
  ['viking','바이킹 투구','t',7,180000,h=>{A(h,G.s(.168,20,12,0,PI*2,0,R90),metal('#a8acb8'),0,.03,0);[-1,1].forEach(s=>A(h,G.n(.03,.12,10),TM('#f4eee0'),s*.16,.15,0,{r:[0,0,s*-.7]}))}],
  ['propeller','프로펠러 모자','t',3,60000,h=>{A(h,G.s(.163,20,12,0,PI*2,0,R90*.9),TM('#e04a4a'),0,.03,0);A(h,G.c(.005,.005,.05,6),TM('#2a2a30'),0,.2,0);[0,1].forEach(i=>A(h,G.b(.18,.006,.03),TM(['#ffd84a','#3a7ae8'][i]),0,.225,0,{r:[0,i*PI/2,.1]}))}],
  ['party','파티 고깔','t',1,30000,h=>{A(h,G.n(.08,.2,16),texMat('ps',(x,W,H)=>{x.fillStyle='#7ad8c0';x.fillRect(0,0,W,H);x.fillStyle='#ff7ac8';for(let i=0;i<W;i+=16)x.fillRect(i,0,8,H)}),.04,.24,0,{r:[0,0,-.2]});A(h,G.s(.025,10,8),TM('#ffd84a'),.065,.34,0)}],
  ['witchhat','마녀 모자','t',6,150000,h=>{brim(h,{r:.24,cr:.1,ch:.01,col:'#2a1a3a'});A(h,G.n(.12,.3,16),TM('#2a1a3a'),0,.24,-.04,{r:[-.35,0,-.2]});A(h,G.b(.06,.04,.01),metal('#f2c43a'),0,.12,.1)}],
  ['leafhat','요정 잎사귀 모자','t',4,80000,h=>{for(let i=0;i<6;i++)A(h,G.s(.08,10,8),TM(['#6ac07a','#4aa85a'][i%2]),Math.cos(i*1.05)*.08,.14,Math.sin(i*1.05)*.08,{s:[1,.3,.5],r:[0,i*1.05,.4]});A(h,G.c(.005,.005,.06,4),TM('#5a3a22'),0,.2,0)}],
  ['gat','갓','t',8,250000,h=>{const g=brim(h,{r:.25,cr:.08,ch:.12,col:'#1a1a20'});g.children.forEach(m=>{m.material=glass('#1a1a20',.75)});A(h,G.c(.002,.002,.3,4),TM('#1a1a20'),.1,-.05,.05,{r:[0,0,.1]})}],
  ['jokduri','족두리','t',7,200000,h=>{A(h,G.c(.06,.08,.06,8),TM('#1a1a20'),0,.15,-.01);for(let i=0;i<6;i++)A(h,G.s(.012,8,6),TM(['#e04a4a','#3a7ae8','#f2c43a'][i%3]),Math.cos(i)*.07,.16,Math.sin(i)*.07-.01)}],
  ['jobawi','조바위','t',6,180000,h=>{A(h,G.s(.165,20,14,0,PI*2,0,PI*.5),TM('#5a2a5a'),0,.01,-.01,{r:[-.3,0,0]});A(h,G.s(.015,8,6),TM('#e04a6a'),0,.15,.08);[-1,1].forEach(s=>A(h,G.s(.012,8,6),metal('#f2c43a'),s*.12,.04,.08))}],
  ['ikseon','익선관','t',13,1000000,h=>{A(h,G.c(.13,.14,.14,20),TM('#1a1a20'),0,.12,-.03);[-1,1].forEach(s=>A(h,G.b(.08,.06,.006),TM('#1a1a20'),s*.08,.2,-.12,{r:[0,0,s*.4]}))}],
  ['bearear','곰귀 머리띠','b',2,30000,h=>{band(h,'#8a5a3a');[-1,1].forEach(s=>{A(h,G.s(.045,12,10),TM('#8a5a3a'),s*.11,.13,0);A(h,G.s(.025,10,8),TM('#e8c89a'),s*.11,.13,.02)})}],
  ['foxear','여우귀 머리띠','b',3,40000,h=>{band(h,'#e8803a');[-1,1].forEach(s=>{A(h,G.n(.045,.1,4),TM('#e8803a'),s*.09,.17,0,{r:[0,0,s*-.4]});A(h,G.n(.015,.03,4),TM('#ffffff'),s*.12,.21,.005,{r:[0,0,s*-.4]})})}],
  ['pandaear','판다귀 머리띠','b',3,40000,h=>{band(h,'#ffffff');[-1,1].forEach(s=>A(h,G.s(.04,12,10),TM('#1a1a20'),s*.11,.13,0))}],
  ['mouseear','생쥐 귀 머리띠','b',3,40000,h=>{band(h,'#2a2a30');[-1,1].forEach(s=>A(h,G.c(.06,.06,.012,20),TM('#2a2a30'),s*.12,.16,0,{r:[R90,0,0]}))}],
  ['dogear','강아지 귀','b',3,40000,h=>[-1,1].forEach(s=>A(h,G.s(.05,12,10),TM('#a87850'),s*.16,.0,0,{s:[.45,1.4,.8],r:[0,0,s*.25]}))],
  ['horns','악마 뿔','b',5,60000,h=>{band(h,'#2a1a1a');[-1,1].forEach(s=>A(h,G.n(.025,.08,10),TM('#c82a3a'),s*.08,.16,0,{r:[0,0,s*-.3]}))}],
  ['unihorn','유니콘 뿔','b',7,100000,h=>{band(h,'#ffffff');A(h,G.n(.025,.13,10),metal('#f2c43a'),0,.2,.06,{r:[.3,0,0]});[-1,1].forEach(s=>A(h,G.s(.02,8,6),TM(s>0?'#ff9ab8':'#b89ae8'),s*.05,.15,.06))}],
  ['antenna','더듬이','b',3,40000,h=>{band(h,'#2a2a30');[-1,1].forEach(s=>{A(h,G.c(.004,.004,.12,4),TM('#2a2a30'),s*.04,.2,0,{r:[0,0,s*-.3]});A(h,G.s(.02,10,8),TM('#ff5a8a'),s*.06,.26,0)})}],
  ['antler','루돌프 뿔','b',4,50000,h=>{band(h,'#8a5a3a');[-1,1].forEach(s=>{A(h,G.c(.008,.01,.1,6),TM('#8a5a3a'),s*.08,.19,0,{r:[0,0,s*-.3]});A(h,G.c(.006,.008,.05,6),TM('#8a5a3a'),s*.1,.21,0,{r:[0,0,s*-1.1]})})}],
  ['halo','천사 링','b',8,200000,h=>A(h,G.t(.09,.014),glow('#ffe27a',1.1),0,.26,-.03,{r:[R90-.55,0,0]})],
  ['tiara','티아라','b',8,250000,h=>{A(h,G.t(.152,.007,PI*.7),metal('#d8dce8'),0,.07,.02,{r:[R90-.3,0,PI*.15]});for(let i=0;i<5;i++)A(h,G.n(.012,.04-Math.abs(i-2)*.008,4),metal('#d8dce8'),(i-2)*.04,.15-Math.abs(i-2)*.008,.12-Math.abs(i-2)*.01);A(h,G.s(.012,8,6),glass('#5ac0f0',.9),0,.15,.13)}],
  ['pearlband','진주 머리띠','b',4,60000,h=>{for(let i=0;i<15;i++){const an=-R90+i/14*PI;A(h,G.s(.011,8,6),MS({color:'#fff8f0',roughness:.2,metalness:.3}),Math.sin(an)*.156,.03+Math.cos(an)*.12,.02)}}],
  ['bigribbon','왕리본 머리띠','b',3,40000,h=>{band(h,'#e04a6a');[-1,1].forEach(s=>A(h,G.n(.04,.07,4),TM('#e04a6a'),.06+s*.035,.16,.02,{r:[0,0,s*R90]}))}],
  ['sportband','스포츠 헤어밴드','b',1,20000,h=>A(h,G.t(.153,.02),TM('#3a7ae8'),0,.06,0,{r:[R90-.25,0,0]})],
  ['bandana','반다나','b',2,30000,h=>{A(h,G.s(.162,22,14,0,PI*2,0,PI*.42),texMat('bd',PAT('dots|#c83a3a|#ffffff')),0,.025,-.01,{r:[-.3,0,0]});A(h,G.n(.03,.06,4),TM('#c83a3a'),0,-.02,-.16,{r:[-R90,0,0]})}],
  ['kerchief','꽃무늬 두건','b',3,40000,h=>{A(h,G.s(.163,22,14,0,PI*2,0,PI*.48),texMat('kc',PAT('flower|#ffe8b0|#e86a8a')),0,.02,-.01,{r:[-.35,0,0]});[-1,1].forEach(s=>A(h,G.n(.025,.05,4),TM('#ffe8b0'),s*.02,-.05,-.16,{r:[-R90,0,s]}))}],
  ['starpin','별 핀','b',1,15000,h=>pin(h,g=>A(g,shape('star',.03),TM('#ffd84a')))],
  ['heartpin','하트 핀','b',1,15000,h=>pin(h,g=>A(g,shape('heart',.025),TM('#ff5a8a')))],
  ['berrypin','딸기 핀','b',2,20000,h=>pin(h,g=>{A(g,G.n(.03,.05,10),TM('#e03a4a'),0,0,0,{r:[PI,0,0]});A(g,G.n(.025,.015,5),TM('#4aa85a'),0,.03,0)})],
  ['butterfly','나비 핀','b',3,30000,h=>pin(h,g=>[-1,1].forEach(s=>A(g,G.s(.03,10,8),glass('#7ab0f8',.8),s*.025,0,0,{s:[1,1.3,.2]})))],
  ['sunflower','해바라기 꽃','b',3,30000,h=>pin(h,g=>{for(let i=0;i<10;i++)A(g,G.s(.02,8,6),TM('#ffd030'),Math.cos(i*.63)*.035,Math.sin(i*.63)*.035,0,{s:[1,.5,.4],r:[0,0,i*.63]});A(g,G.s(.02,10,8),TM('#6a3a1a'),0,0,.005,{s:[1,1,.5]})})],
  ['rosepin','장미 한 송이','b',4,40000,h=>pin(h,g=>{A(g,G.s(.03,10,8),TM('#d82a3a'));A(g,G.s(.03,10,8),TM('#3a8a4a'),0,-.03,-.01,{s:[1,.4,.4]})})],
  ['cherryblossom','벚꽃 핀','b',3,30000,h=>pin(h,g=>{for(let i=0;i<5;i++)A(g,G.s(.016,8,6),TM('#ffc0d8'),Math.cos(i*1.26)*.02,Math.sin(i*1.26)*.02,0);A(g,G.s(.008,6,4),TM('#ffd84a'),0,0,.01)})],
  ['fascinator','깃털 장식','b',7,120000,h=>pin(h,g=>{A(g,G.c(.04,.04,.01,16),TM('#1a1a20'),0,0,0,{r:[R90,0,0]});[0,1,2].forEach(i=>A(g,G.p(.008,.09),TM(['#1a1a20','#c83a3a','#1a1a20'][i]),(i-1)*.015,.05,0,{r:[0,0,(i-1)*.3]}))},.09,.12,0)],
  ['berryhat','딸기 모자','t',4,80000,h=>{A(h,G.s(.17,20,14,0,PI*2,0,PI*.55),texMat('sb',(x,W,H)=>{x.fillStyle='#e8303a';x.fillRect(0,0,W,H);x.fillStyle='#ffe08a';for(let i=0;i<W;i+=12)for(let j=0;j<H;j+=12)x.fillRect(i+(j%24?6:0),j,2,3)}),0,.02,-.01,{r:[-.25,0,0]});for(let i=0;i<5;i++)A(h,G.n(.03,.06,4),TM('#4aa85a'),Math.cos(i*1.26)*.04,.2,Math.sin(i*1.26)*.04,{r:[Math.sin(i*1.26)*.8,0,-Math.cos(i*1.26)*.8]})}],
  ['mushroom','버섯 모자','t',4,80000,h=>{A(h,G.s(.22,22,14,0,PI*2,0,R90),TM('#d83a3a'),0,.06,-.01,{s:[1,.6,1]});for(let i=0;i<6;i++)A(h,G.s(.025,8,6),TM('#ffffff'),Math.cos(i)*.13,.14,Math.sin(i)*.13,{s:[1,.4,1]})}],
  ['froghat','개구리 모자','t',3,60000,h=>{A(h,G.s(.168,20,14,0,PI*2,0,PI*.5),TM('#5ac05a'),0,.02,-.01);[-1,1].forEach(s=>{A(h,G.s(.045,12,10),TM('#5ac05a'),s*.07,.15,.06);A(h,G.s(.028,10,8),TM('#ffffff'),s*.07,.16,.09);A(h,G.s(.014,8,6),TM('#1a1a20'),s*.07,.16,.115)})}],
  ['chickhat','병아리 모자','t',3,60000,h=>{A(h,G.s(.168,20,14,0,PI*2,0,PI*.5),TM('#ffe060'),0,.02,-.01);A(h,G.n(.03,.05,4),TM('#ff9a3a'),0,.12,.14,{r:[R90,0,0]});A(h,G.n(.02,.05,5),TM('#ffe060'),0,.2,0)}],
  ['furhat','곰 털모자','t',5,100000,h=>{A(h,G.s(.18,20,14,0,PI*2,0,PI*.5),TM('#8a5a3a'),0,.01,-.01);[-1,1].forEach(s=>A(h,G.s(.04,10,8),TM('#8a5a3a'),s*.12,.15,0))}],
  ['sharkhat','상어 모자','t',5,100000,h=>{A(h,G.s(.172,20,14,0,PI*2,0,PI*.5),TM('#6a8aa8'),0,.01,-.01);A(h,G.n(.04,.1,3),TM('#6a8aa8'),0,.2,-.03);for(let i=0;i<7;i++)A(h,G.n(.012,.025,3),TM('#ffffff'),-.09+i*.03,.06,.15,{r:[PI,0,0]})}],
  ['cloud','구름 모자','t',4,80000,h=>{for(let i=0;i<7;i++)A(h,G.s(.06,12,10),TM('#ffffff'),Math.cos(i*.9)*.09,.15+(i%2)*.03,Math.sin(i*.9)*.07)}],
  ['watermelon','수박 모자','t',4,80000,h=>{A(h,G.s(.17,20,14,0,PI*2,0,PI*.5),texMat('wm',(x,W,H)=>{x.fillStyle='#3a9a4a';x.fillRect(0,0,W,H);x.fillStyle='#1a5a2a';for(let i=0;i<W;i+=10)x.fillRect(i,0,4,H)}),0,.02,-.01)}],
  ['minicrown','미니 왕관','b',6,150000,h=>pin(h,g=>{A(g,G.c(.035,.04,.035,5,1,true),metal('#f2c43a'));A(g,G.s(.01,8,6),TM('#e04a4a'),0,.0,.04)},.06,.15,.02)],
  ['cakehat','생일 케이크 모자','t',5,100000,h=>{A(h,G.c(.1,.1,.07,20),TM('#fff0e0'),0,.17,-.01);A(h,G.c(.105,.105,.02,20),TM('#ff9ab8'),0,.2,-.01);for(let i=0;i<3;i++){A(h,G.c(.006,.006,.05,6),TM(['#7ad8c0','#ffd84a','#b89ae8'][i]),(i-1)*.04,.24,-.01);A(h,G.s(.008,6,4),glow('#ffb03a'),(i-1)*.04,.27,-.01)}}],
  ['eggshell','알껍질 모자','t',3,50000,h=>{A(h,G.s(.17,20,12,0,PI*2,0,PI*.4),TM('#fff8ec'),0,.03,0);for(let i=0;i<8;i++)A(h,G.n(.02,.04,3),TM('#fff8ec'),Math.cos(i*.79)*.135,.07,Math.sin(i*.79)*.135,{r:[PI,0,0]})}]];
 NEWHAT.forEach(([k,n,g,lv,price,fn])=>{HAT[k]=fn;HATS.push({id:'t_'+k,k,n,lv,price,slot:'hat',g})});
 HATS.forEach(x=>{if(!x.g)x.g=['catband','bunnyband','ribbon','flower','headphone'].includes(x.k)?'b':'t'});

 /* ---- 안경·얼굴 ---- */
 const frame=(h,fn,col)=>[-1,1].forEach(s=>fn(s,col));
 const NEWGL=[
  ['cateye','캣아이 안경',3,50000,h=>{const m=TM('#c83a5a');[-1,1].forEach(s=>{A(h,G.t(.032,.006),m,s*.055,-.01,.142,{s:[1.2,.85,1]});A(h,G.n(.012,.03,3),m,s*.09,.012,.14,{r:[0,0,s*-1.2]})});A(h,G.b(.04,.006,.006),m,0,-.005,.148)}],
  ['aviator','보잉 선글라스',4,70000,h=>{const f=metal('#c8a040');[-1,1].forEach(s=>{A(h,G.s(.034,14,10),glass('#5a6a4a',.8),s*.055,-.015,.14,{s:[1,1.1,.25]});A(h,G.t(.034,.004),f,s*.055,-.012,.146,{s:[1,1.05,1]})});A(h,G.b(.04,.004,.004),f,0,.012,.15)}],
  ['stargl','별 선글라스',5,80000,h=>{[-1,1].forEach(s=>A(h,shape('star',.04),glass('#ffd030',.85),s*.055,-.012,.14));A(h,G.b(.03,.006,.006),TM('#ffd030'),0,0,.15)}],
  ['goldoval','금테 타원 안경',4,70000,h=>{const f=metal('#f2c43a');[-1,1].forEach(s=>A(h,G.t(.03,.003),f,s*.055,-.01,.143,{s:[1.15,.8,1]}));A(h,G.b(.04,.004,.004),f,0,-.005,.148)}],
  ['rimless','무테 안경',3,50000,h=>{[-1,1].forEach(s=>A(h,G.c(.03,.03,.004,18),glass('#e8f4ff',.3),s*.055,-.01,.143,{r:[R90,0,0],s:[1.15,1,.85]}));A(h,G.b(.04,.004,.004),metal('#d8dce8'),0,-.005,.148)}],
  ['monocle','외알 안경',6,120000,h=>{A(h,G.t(.034,.005),metal('#f2c43a'),.055,-.01,.144);A(h,G.c(.034,.034,.003,18),glass('#e8f4ff',.35),.055,-.01,.143,{r:[R90,0,0]});A(h,G.c(.002,.002,.12,4),metal('#f2c43a'),.08,-.08,.13,{r:[0,0,.3]})}],
  ['threeD','3D 안경',3,40000,h=>{A(h,G.b(.18,.05,.008),TM('#ffffff'),0,-.01,.145);A(h,G.b(.055,.032,.01),glass('#e03a3a',.8),-.045,-.01,.147);A(h,G.b(.055,.032,.01),glass('#3a7ae8',.8),.045,-.01,.147)}],
  ['ski','스키 고글',6,120000,h=>{A(h,G.c(.165,.165,.045,24,1,true,-PI*.35,PI*.7),TM('#1a1a20'),0,-.005,0,{r:[0,PI/2,0]});A(h,G.b(.18,.05,.02),glass('#ff9a3a',.85),0,-.005,.15);A(h,G.t(.152,.008),TM('#e04a4a'),0,-.005,0,{r:[R90,0,0]})}],
  ['swim','수경',3,40000,h=>{[-1,1].forEach(s=>A(h,G.s(.028,12,10),glass('#5ad0f0',.7),s*.055,-.012,.14,{s:[1,.8,.5]}));A(h,G.t(.153,.006),TM('#3ad0f0'),0,-.012,0,{r:[R90,0,0]})}],
  ['vr','VR 고글',8,200000,h=>{A(h,G.b(.2,.08,.07),TM('#f4f4f8'),0,-.01,.15);A(h,G.b(.17,.05,.005),glow('#5ac0f0',.6),0,-.01,.186);A(h,G.t(.155,.012),TM('#2a2a30'),0,-.01,0,{r:[R90,0,0]})}],
  ['pixel','픽셀 선글라스',7,150000,h=>{const m=TM('#1a1a20');for(let i=0;i<8;i++)A(h,G.b(.022,.022,.01),m,-.088+i*.025,.0,.15);[-1,1].forEach(s=>{A(h,G.b(.066,.022,.01),m,s*.055,-.022,.15);A(h,G.b(.04,.022,.01),m,s*.055,-.044,.15)})}],
  ['flowergl','꽃 안경',5,80000,h=>[-1,1].forEach(s=>{for(let i=0;i<6;i++)A(h,G.s(.016,8,6),TM(s>0?'#ff9ab8':'#ffd84a'),s*.055+Math.cos(i*1.05)*.03,-.012+Math.sin(i*1.05)*.03,.14);A(h,G.c(.022,.022,.004,14),glass('#ffffff',.3),s*.055,-.012,.143,{r:[R90,0,0]})})],
  ['tint','핑크 틴트 안경',3,50000,h=>{const f=TM('#e8e8ee');[-1,1].forEach(s=>{A(h,G.t(.033,.005),f,s*.055,-.01,.143);A(h,G.c(.033,.033,.004,18),glass('#ff8ab8',.55),s*.055,-.01,.142,{r:[R90,0,0]})});A(h,G.b(.04,.005,.005),f,0,-.005,.148)}],
  ['mustache','콧수염',4,50000,h=>[-1,1].forEach(s=>A(h,G.p(.012,.035),TM('#2a1e18'),s*.025,-.058,.145,{r:[0,0,s*1.2]}))],
  ['beard','덥수룩 수염',6,100000,h=>{A(h,G.s(.13,16,12,0,PI*2,PI*.55,PI*.45),TM('#3a2a22'),0,-.03,.02);[-1,1].forEach(s=>A(h,G.p(.012,.035),TM('#3a2a22'),s*.025,-.058,.145,{r:[0,0,s*1.2]}))}],
  ['bandaid','콧등 반창고',1,10000,h=>A(h,G.b(.05,.016,.005),TM('#f4c8a0'),0,-.035,.148,{r:[0,0,.3]})],
  ['stickers','별 스티커',2,20000,h=>[-1,1].forEach(s=>A(h,shape('star',.014),TM('#ffd84a'),s*.095,-.045,.11,{r:[0,s*.6,0]}))],
  ['clownnose','빨간 코',3,30000,h=>A(h,G.s(.022,12,10),TM('#e0303a'),0,-.04,.152)],
  ['masquerade','가면무도회 가면',8,200000,h=>{const m=MS({color:'#4a1a6a',metalness:.5,roughness:.3});[-1,1].forEach(s=>A(h,G.t(.03,.012),m,s*.055,-.01,.144,{s:[1.3,.9,1]}));A(h,G.b(.04,.02,.01),m,0,0,.15);A(h,G.p(.006,.09),TM('#f2c43a'),.11,.06,.12,{r:[0,0,-.5]})}],
  ['eyepatch','안대',5,60000,h=>{A(h,G.c(.035,.035,.01,14),TM('#1a1a20'),-.055,-.012,.145,{r:[R90,0,0]});A(h,G.t(.152,.005),TM('#1a1a20'),0,.0,0,{r:[R90,0,.35]})}],
  ['sleepmask','이마 위 수면안대',2,20000,h=>{A(h,G.b(.17,.05,.01),TM('#ff9ab8'),0,.1,.13,{r:[-.5,0,0]});[-1,1].forEach(s=>A(h,G.t(.015,.004,PI),TM('#2a2a30'),s*.04,.1,.135,{r:[-.5,0,PI]}))}]];
 NEWGL.forEach(([k,n,lv,price,fn])=>{GL[k]=fn;GLASSES.push({id:'g_'+k,k,n,lv,price,slot:'gl'})});
 hairMat=hairMat2;

 const ALL=[...HAIRS,...COLORS,...OUTFITS,...HATS,...GLASSES];const BY=Object.fromEntries(ALL.map(x=>[x.id,x]));
 function outfitMat(o,part){if(o.pat&&part==='top')return texMat(o.pat,pattern[o.pat]||PAT(o.pat));if(o.sleevePat&&part==='sleeve')return texMat(o.sleevePat,PAT(o.sleevePat));return TM(part==='top'?o.top:part==='sleeve'?(o.sleeve||(o.pat?o.top:o.top)):o.pants)}
 return{HAIRS,COLORS,OUTFITS,HATS,GLASSES,ALL,BY,HAIR,HAT,GL,hairMat,outfitMat};}

// 예전 모양 정보(LOOK)를 옷장 형식으로
export function lookOf(o){if(o.ward)return o;
 const out=o.suit==='#3a5694'?'o_suit_navy':o.suit==='#3a3a46'?'o_suit_black':o.suit==='#6e7886'?'o_suit_grey':o.suit==='#e8c49a'?'o_office_beige':null;
 return{ward:1,hs:o.long?'h_long':o.bob?'h_bob':'h_short',hcRaw:o.hair,out,outRaw:o,gl:o.glasses?'g_round':null,hat:null,crown:o.crown,cap:o.cap}}
