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
 const hairMat=(col,i=0)=>col==='rainbow'?TM(new THREE.Color().setHSL((i*.11)%1,.8,.6).getStyle()):TM(col);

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

 const ALL=[...HAIRS,...COLORS,...OUTFITS,...HATS,...GLASSES];const BY=Object.fromEntries(ALL.map(x=>[x.id,x]));
 function outfitMat(o,part){if(o.pat&&part==='top')return texMat(o.pat,pattern[o.pat]);return TM(part==='top'?o.top:part==='sleeve'?(o.sleeve||(o.pat?o.top:o.top)):o.pants)}
 return{HAIRS,COLORS,OUTFITS,HATS,GLASSES,ALL,BY,HAIR,HAT,GL,hairMat,outfitMat};}

// 예전 모양 정보(LOOK)를 옷장 형식으로
export function lookOf(o){if(o.ward)return o;
 const out=o.suit==='#3a5694'?'o_suit_navy':o.suit==='#3a3a46'?'o_suit_black':o.suit==='#6e7886'?'o_suit_grey':o.suit==='#e8c49a'?'o_office_beige':null;
 return{ward:1,hs:o.long?'h_long':o.bob?'h_bob':'h_short',hcRaw:o.hair,out,outRaw:o,gl:o.glasses?'g_round':null,hat:null,crown:o.crown,cap:o.cap}}
