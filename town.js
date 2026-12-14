// 교대역 사거리 마을 — 서초대로(동서)와 서초중앙로(남북)가 만나는 곳
// 북서: 서울중앙지방법원·검찰청 / 북동: 반포 법률사무소(서초대로 302, 5번 출구 앞)
// 남서: 서울교육대학교(13·14번 출구 남쪽) / 남동: 식당·카페 골목 / 서쪽 끝: 서초역 대법원
export function makeTown(THREE,M,labelTex,chibi,animChibi){
 const T=new THREE.Group();const R90=Math.PI/2,PI=Math.PI;
 const places=[];const movers=[];const lights=[];
 const box=(w,h,d,col,x,y,z,o={})=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),o.mat||M(col,o.m));m.position.set(x,y,z);if(o.r)m.rotation.set(...o.r);m.castShadow=o.cs!==false;m.receiveShadow=true;(o.g||T).add(m);return m};
 const cyl=(rt,rb,h,col,x,y,z,o={})=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,o.n||16),o.mat||M(col,o.m));m.position.set(x,y,z);if(o.r)m.rotation.set(...o.r);m.castShadow=true;m.receiveShadow=true;(o.g||T).add(m);return m};
 const sph=(r,col,x,y,z,o={})=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),o.mat||M(col,o.m));m.position.set(x,y,z);if(o.s)m.scale.set(...o.s);m.castShadow=true;(o.g||T).add(m);return m};
 function canvasMat(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...rep)}return new THREE.MeshStandardMaterial({map:t,roughness:.8})}
 // 바닥
 const ground=box(260,.2,260,'#cfc8bc',0,-.1,0,{cs:false});
 const asph=M('#5a5c66');
 box(120,.02,7,'',0,.01,0,{mat:asph,cs:false});            // 서초대로 (동서)
 box(5,.02,120,'',0,.012,0,{mat:asph,cs:false});            // 서초중앙로 (남북)
 const lineM=M('#ffffff');const yel=M('#f2c43a');
 for(let x=-60;x<60;x+=2.4){if(Math.abs(x)<4.5)continue;box(1.2,.03,.12,'',x,.025,-1.6,{mat:lineM,cs:false});box(1.2,.03,.12,'',x,.025,1.6,{mat:lineM,cs:false})}
 box(120,.03,.14,'',0,.026,-.12,{mat:yel,cs:false});box(120,.03,.14,'',0,.026,.12,{mat:yel,cs:false});
 for(let z=-60;z<60;z+=2.4){if(Math.abs(z)<5.5)continue;box(.12,.03,1.2,'',-1.2,.025,z,{mat:lineM,cs:false});box(.12,.03,1.2,'',1.2,.025,z,{mat:lineM,cs:false})}
 box(.14,.03,120,'',-.1,.027,0,{mat:yel,cs:false});box(.14,.03,120,'',.1,.027,0,{mat:yel,cs:false});
 // 횡단보도 4방향
 const cw=(cx,cz,alongX,len)=>{for(let k=-len/2;k<len/2;k+=.7){if(alongX)box(.4,.035,1.4,'',cx+k,.03,cz,{mat:lineM,cs:false});else box(1.4,.035,.4,'',cx,.03,cz+k,{mat:lineM,cs:false})}};
 cw(-3.6,0,false,7);cw(3.6,0,false,7);cw(0,-4.6,true,5);cw(0,4.6,true,5);
 cw(0,13,true,5); // 13·14번 출구 앞 새 횡단보도
 // 인도 연석
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sz])=>{box(60,.08,.25,'#e8e2d6',sx*32.5,.04,sz*3.6,{cs:false});box(.25,.08,60,'#e8e2d6',sx*2.6,.04,sz*32.5,{cs:false})});
 // 신호등
 function signal(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;T.add(g);cyl(.06,.08,2.6,'#3a3a40',0,1.3,0,{g});box(.3,.8,.25,'#2a2a30',0,2.4,0,{g});const ls=['#ff3a3a','#ffd040','#3aff7a'].map((c,i)=>{const m=new THREE.MeshStandardMaterial({color:'#222',emissive:c,emissiveIntensity:0});return box(.18,.18,.05,'',0,2.65-i*.24,.13,{g,mat:m})});lights.push(ls);return g}
 signal(-3,-4.2,0);signal(3,-4.2,0);signal(-3,4.2,PI);signal(3,4.2,PI);
 // 가로수
 function tree(x,z,s=1,leaf){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);T.add(g);cyl(.12,.16,1.2,'#7a5434',0,.6,0,{g});sph(.7,leaf||'#e8b830',0,1.6,0,{g,s:[1,1.2,1]});sph(.5,leaf||'#f0c840',.3,2.0,.1,{g});return g}
 for(let x=-56;x<60;x+=5){if(Math.abs(x)<6)continue;tree(x,-4.3,.8);tree(x+2.5,4.3,.8)}
 for(let z=-56;z<60;z+=5){if(Math.abs(z)<7)continue;tree(-3.3,z,.8,'#4fa860');tree(3.3,z+2.5,.8,'#4fa860')}
 // 건물 도우미
 const winTex=(base,win,rows,cols)=>canvasMat(128,128,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);x.fillStyle=win;const cw=w/cols,rh=h/rows;for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)x.fillRect(c*cw+cw*.15,r*rh+rh*.2,cw*.7,rh*.55)});
 function bld(x,z,w,d,h,base,win,o={}){const g=new THREE.Group();g.position.set(x,0,z);T.add(g);const fl=Math.max(1,Math.round(h/1.4));
  const side=winTex(base,win||'#bfe2f8',4,4);side.map.repeat.set(Math.max(1,Math.round(w/2)),fl/4);side.map.wrapS=side.map.wrapT=THREE.RepeatWrapping;const side2=side.clone();side2.map=side.map.clone();side2.map.repeat.set(Math.max(1,Math.round(d/2)),fl/4);side2.map.needsUpdate=true;
  const top=M(o.roof||'#a8a49c');const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),[side2,side2,top,top,side,side]);m.position.y=h/2;m.castShadow=true;m.receiveShadow=true;g.add(m);
  box(w+.2,.25,d+.2,o.roof||'#a8a49c',0,h+.12,0,{g});if(o.ac)for(let i=0;i<3;i++)box(.6,.4,.6,'#d8d8dc',-w/4+i*w/4,h+.45,0,{g});
  if(o.sign){const s=new THREE.Mesh(new THREE.BoxGeometry(o.sw||w*.8,o.sh||.7,.1),[M(o.sbg||'#1f2d4a'),M(o.sbg||'#1f2d4a'),M(o.sbg||'#1f2d4a'),M(o.sbg||'#1f2d4a'),new THREE.MeshStandardMaterial({map:labelTex(o.sign,512,96,o.sbg||'#1f2d4a',o.sfg||'#ffffff',o.sfs||54),emissive:'#ffffff',emissiveIntensity:o.glow?.35:0,emissiveMap:o.glow?labelTex(o.sign,512,96,o.sbg||'#1f2d4a',o.sfg||'#ffffff',o.sfs||54):null}),M(o.sbg||'#1f2d4a')]);
   const face=o.face||'s';const sy=o.sy??Math.min(h-.5,2.2);if(face==='s'){s.position.set(0,sy,d/2+.06)}else if(face==='e'){s.rotation.y=R90;s.position.set(w/2+.06,sy,0)}else if(face==='w'){s.rotation.y=-R90;s.position.set(-w/2-.06,sy,0)}else{s.rotation.y=PI;s.position.set(0,sy,-d/2-.06)}g.add(s)}
  if(o.awn){const a=box(w*.9,.08,.9,o.awn,0,1.3,d/2+.45,{g});a.rotation.x=.25}
  return g}
 function place(id,g,name,y){g.traverse(m=>{if(m.isMesh)m.userData.place=id});places.push({id,g,name,y:y||4});return g}

 /* ===== 북동: 반포 법률사무소 (서초대로 302, 5번 출구 앞) ===== */
 const office=bld(9,-9.5,7,6,7.2,'#e8e8ee','#9fcff0',{sign:'반포 법률사무소',sy:6.4,sw:5.6,sh:.75,glow:1,ac:1});
 const lineS=box(5.6,.08,.12,'',0,6,3.08,{g:office,mat:M('#27aef0',{emissive:'#27aef0',emissiveIntensity:.6})});
 box(2,1.6,.1,'',0,.8,3.05,{g:office,mat:new THREE.MeshStandardMaterial({color:'#bfe6fa',transparent:true,opacity:.7})});
 const lbl5=new THREE.Mesh(new THREE.BoxGeometry(1.6,.5,.05),new THREE.MeshStandardMaterial({map:labelTex('5층',128,40,'#27aef0','#ffffff',30)}));lbl5.position.set(-3.2,6.4,3.06);office.add(lbl5);
 place('office',office,'반포 법률사무소 (5층)',8.4);
 bld(17,-9.5,6,6,10,'#d8dce8','#a8c8e8',{sign:'법조빌딩',sbg:'#5a6070',sy:2});
 bld(24.5,-10,6,7,8.5,'#f0e0d0','#c0d8f0',{sign:'○○ 치과·정형외과',sbg:'#ffffff',sfg:'#2a6aa8',sfs:44,sy:2});
 bld(10,-19,8,6,12,'#c8d0e0','#8ab8e0');bld(22,-20,10,8,14,'#b8c4d8','#90b8e0',{ac:1});
 /* ===== 북서: 서울중앙지방법원·서울중앙지검 ===== */
 const court=new THREE.Group();court.position.set(-17,0,-16);T.add(court);
 box(18,.6,13,'#e8e4dc',0,.3,0,{g:court});box(16,5.5,10,'#f2efe8',0,3.3,-1,{g:court});
 for(let i=0;i<8;i++)cyl(.3,.3,5,'#ffffff',-6.3+i*1.8,3.1,4.4,{g:court});box(16.6,.6,10.6,'#d8d2c8',0,6.3,-1,{g:court});box(14,1.2,.3,'#d8d2c8',0,6.9,4.2,{g:court});
 for(let i=0;i<4;i++)box(10-i*.5,.2,.6,'#e0dcd4',0,.1+i*.2,6.6-i*.5,{g:court});
 const cs=new THREE.Mesh(new THREE.BoxGeometry(8,.9,.1),new THREE.MeshStandardMaterial({map:labelTex('서울중앙지방법원',512,64,'#f2efe8','#2a2a33',44)}));cs.position.set(0,6.9,4.4);court.add(cs);
 [-1,1].forEach(s=>{cyl(.05,.05,4,'#c0c0c8',s*7.5,2,6,{g:court});box(1,.6,.03,'',s*7.5+.5,3.6,6,{g:court,mat:canvasMat(64,40,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#e04a4a';x.beginPath();x.arc(w/2,h/2,9,PI,0);x.fill();x.fillStyle='#3a5ad8';x.beginPath();x.arc(w/2,h/2,9,0,PI);x.fill()})})});
 place('court',court,'서울중앙지방법원',9);
 const pros=bld(-15,-33,14,8,9,'#e0dcd4','#a8b8c8',{sign:'서울중앙지방검찰청',sbg:'#e0dcd4',sfg:'#2a2a33',sy:7.6,sw:9,sh:.9,sfs:44,roof:'#c8c0b4'});
 place('pros',pros,'서울중앙지방검찰청',11);
 bld(-30,-12,6,8,9,'#d8d0c4','#b0c4d8',{sign:'변호사회관',sbg:'#8a5a36',sy:2.2});
 /* ===== 남서: 서울교육대학교 ===== */
 box(24,.06,22,'#8ac06a',-17,.03,19,{cs:false});
 const univ=new THREE.Group();univ.position.set(-17,0,22);T.add(univ);
 box(12,4.2,5,'#c86a4a',0,2.1,-1,{g:univ});box(12.4,.3,5.4,'#8a4a3a',0,4.35,-1,{g:univ});for(let i=0;i<6;i++)for(let r=0;r<2;r++)box(1.1,.8,.05,'',-5+i*2,1.4+r*1.6,1.53,{g:univ,mat:M('#bfe2f8',{emissive:'#bfe2f8',emissiveIntensity:.15})});
 const us=new THREE.Mesh(new THREE.BoxGeometry(7,.7,.1),new THREE.MeshStandardMaterial({map:labelTex('서울교육대학교',512,64,'#ffffff','#1f5a3a',44)}));us.position.set(0,4.9,1.3);univ.add(us);
 const track=new THREE.Mesh(new THREE.TorusGeometry(3.4,.5,4,40),M('#d86a4a'));track.rotation.x=-R90;track.scale.set(1.5,1,1);track.position.set(-17,.05,13);T.add(track);
 // 정문
 const gate=new THREE.Group();gate.position.set(-5,0,14);T.add(gate);[-1,1].forEach(s=>box(.6,2.4,.6,'#8a4a3a',0,1.2,s*2,{g:gate}));box(.5,.5,4.6,'#8a4a3a',0,2.5,0,{g:gate});
 for(let i=0;i<14;i++)tree(-27+(i%7)*3.5,8+Math.floor(i/7)*20+(i%2),.9,i%3?'#4fa860':'#e8b830');
 for(let i=0;i<3;i++){box(1.4,.08,.4,'#8a5a36',-11+i*3,.45,8.5);[-1,1].forEach(s=>box(.08,.45,.4,'#3a3a40',-11+i*3+s*.6,.22,8.5))}
 place('univ',univ,'서울교육대학교 캠퍼스',6);
 /* ===== 남동: 식당·카페 골목 (서초대로56길 쪽) ===== */
 const cafe=bld(8,8.5,5,5,3,'#f6efe4','#e8c898',{sign:'카페',sbg:'#6a4024',sfg:'#fff6e0',sy:2.4,awn:'#2e7a5a'});place('cafe',cafe,'카페',4);
 const cvs=bld(14,8.5,5,5,3,'#ffffff','#bfe6fa',{sign:'편의점 24',sbg:'#2a6ad8',sfg:'#ffffff',sy:2.4,awn:'#2aa84a'});place('cvs',cvs,'편의점',4.6);
 const noodle=bld(20,8.5,5,5,3.2,'#ece2d0','#d8c8a8',{sign:'평양냉면',sbg:'#ffffff',sfg:'#2a2a33',sy:2.4,awn:'#3a5694'});place('noodle',noodle,'냉면집',4);
 const daiso=bld(26.5,8.5,6,5,3.4,'#ffffff','#ffd0d8',{sign:'생활용품점',sbg:'#e0304a',sfg:'#ffffff',sy:2.6,awn:'#e0304a'});place('shop',daiso,'생활용품점',4.6);
 bld(9,18,8,7,3.2,'#e8dcd0','#b8d0e8',{sign:'○○ 내과',sbg:'#ffffff',sfg:'#2a8a6a',sfs:44,sy:2.2});bld(20,19,9,8,4,'#d0d4dc','#98bce0',{ac:1});
 const lawyers=bld(-10,-7,5,4,4.5,'#d8dce4','#98b8d8',{sign:'법무법인 빌딩',sbg:'#3a3a48',sy:2.2,sfs:46});
 /* ===== 교대역 출구 ===== */
 function exitK(x,z,num,ry,line){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;T.add(g);box(1.6,.12,2.4,'#7a7a82',0,.06,0,{g});box(1.8,1.8,.08,'',0,1.1,1.2,{g,mat:new THREE.MeshStandardMaterial({color:'#dff2ff',transparent:true,opacity:.5})});box(1.9,.12,2.6,line==='3'?'#ff8a20':'#2aa84a',0,2.05,0,{g});[-1,1].forEach(s=>box(.08,2,2.4,'',s*.9,1,0,{g,mat:new THREE.MeshStandardMaterial({color:'#dff2ff',transparent:true,opacity:.45})}));
  const sg=new THREE.Mesh(new THREE.BoxGeometry(1.2,.6,.06),new THREE.MeshStandardMaterial({map:labelTex(num+'',96,48,line==='3'?'#ff8a20':'#2aa84a','#ffffff',40)}));sg.position.set(0,2.5,-1);g.add(sg);cyl(.04,.04,.6,'#7a7a82',0,2.25,-1,{g});return g}
 const ex5=exitK(6.3,-5.6,5,PI,'2');place('exit5',ex5,'교대역 5번 출구',3.6);
 exitK(-6.3,-5.6,'1',PI,'2');exitK(-6.3,5.6,'9',0,'2');exitK(6.3,5.6,'8',0,'3');exitK(-4.4,11,'13',R90,'3');exitK(4.4,11,'14',-R90,'3');
 // 역 이름 기둥
 const pole=new THREE.Group();pole.position.set(4.2,0,-4.6);T.add(pole);cyl(.08,.08,3,'#3a3a40',0,1.5,0,{g:pole});const ps=new THREE.Mesh(new THREE.BoxGeometry(2.4,.6,.08),new THREE.MeshStandardMaterial({map:labelTex('교대 (법원·검찰청)',256,64,'#ffffff','#2a2a33',26)}));ps.position.y=3;pole.add(ps);
 /* ===== 서쪽 끝: 서초역 대법원 / 동쪽: 강남역 방향 ===== */
 const sup=new THREE.Group();sup.position.set(-48,0,-12);T.add(sup);box(14,6,9,'#ecebe6',0,3,0,{g:sup});box(4,9,4,'#ecebe6',0,4.5,1.5,{g:sup});const roofP=new THREE.Mesh(new THREE.ConeGeometry(2.9,2,4),M('#8a8a92'));roofP.position.set(0,10,1.5);roofP.rotation.y=PI/4;roofP.castShadow=true;sup.add(roofP);
 const ss=new THREE.Mesh(new THREE.BoxGeometry(6,.8,.1),new THREE.MeshStandardMaterial({map:labelTex('대법원',256,64,'#ecebe6','#2a2a33',44)}));ss.position.set(0,5.4,4.56);sup.add(ss);place('supreme',sup,'대법원 (서초역 방향)',12);
 function arrow(x,z,txt,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;T.add(g);cyl(.06,.06,3,'#3a3a40',0,1.5,0,{g});const s=new THREE.Mesh(new THREE.BoxGeometry(3,.7,.08),new THREE.MeshStandardMaterial({map:labelTex(txt,320,72,'#1f6a3a','#ffffff',38)}));s.position.y=2.8;g.add(s)}
 arrow(34,-4.4,'강남역 →',0);arrow(-34,-4.4,'← 서초역',0);arrow(3.2,-34,'↑ 고속터미널',R90);arrow(-3.2,34,'남부터미널 ↓',-R90);
 /* ===== 자동차 ===== */
 const CARC=['#ffffff','#2a2a33','#e04a4a','#3a5ad8','#ffd040','#c0c0c8','#4fa860','#ff9a3a'];
 function car(lane,dir,ax,ofs,col,bus){const g=new THREE.Group();T.add(g);const L=bus?4.2:1.8,H=bus?1.5:.7;box(L,H*.6,.9,col,0,.35+H*.3,0,{g});box(bus?L:.95,H*.4,.85,'',bus?0:-.1,.35+H*.6+H*.2,0,{g,mat:bus?M(col):M('#9fc8e8',{roughness:.2})});if(bus)box(L*.9,.35,.92,'#bfe2f8',0,1.2,0,{g});[-1,1].forEach(s=>[-1,1].forEach(t=>cyl(.2,.2,.12,'#1a1a1a',s*L*.32,.2,t*.45,{g,r:[R90,0,0],n:12})));
  movers.push({g,ax,lane,dir,pos:ofs,sp:(bus?3.5:5)+Math.random()*2,bus});return g}
 for(let i=0;i<8;i++){car(i%2?-2.4:-.9,1,'x',-55+i*14,CARC[i%8],i===3);car(i%2?2.4:.9,-1,'x',-50+i*14,CARC[(i+3)%8],i===6)}
 for(let i=0;i<5;i++){car(-1.25,1,'z',-55+i*22,CARC[(i+5)%8]);car(1.25,-1,'z',-45+i*22,CARC[(i+1)%8],i===2)}
 /* ===== 행인 ===== */
 const walkers=[];const LOOKS=[{suit:'#2a2a33',hair:'#1a1a1a',tie:'#3a5694'},{suit:'#e8e0d0',hair:'#5a3a22',long:1},{suit:'#3a5694',hair:'#2a2433',glasses:1},{suit:'#c8a070',hair:'#8a5a3a',bob:1},{suit:'#4a4a52',hair:'#1a1a1a',tie:'#e04a4a'},{suit:'#ff9aac',hair:'#2a2433',long:1},{suit:'#6aa8d8',hair:'#6a6a6a'},{suit:'#5a8a5a',hair:'#3a2a22',cap:'#ffffff'}];
 const paths=[[[-40,-5.2],[40,-5.2]],[[40,5.2],[-40,5.2]],[[-4.2,-40],[-4.2,40]],[[4.2,40],[4.2,-40]],[[-30,-5.2],[-4.2,-5.2],[-4.2,30]],[[6,-5.2],[30,-5.2]]];
 for(let i=0;i<16;i++){const c=chibi({...LOOKS[i%8],pants:'#2a2a33'});c.scale.setScalar(1.6);T.add(c);const p=paths[i%paths.length];walkers.push({c,p,t:Math.random(),sp:.012+Math.random()*.01,ph:Math.random()*5})}
 // 바깥 동네 채우기
 {let sd=7;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;const BC=['#e8e4dc','#d8dce4','#f0e6d8','#dfe6ec','#e6dcd0'];for(let gx=-110;gx<=110;gx+=11)for(let gz=-110;gz<=110;gz+=11){if(Math.abs(gx)<62&&Math.abs(gz)<52)continue;if(Math.abs(gz)<6||Math.abs(gx)<5)continue;const h=3+rnd()*12;bld(gx+rnd()*2,gz+rnd()*2,6+rnd()*3,6+rnd()*3,h,BC[Math.floor(rnd()*5)],'#a8c8e8')}}
 // 경부고속도로 쪽 방음벽 (북쪽 끝)
 box(120,1.4,.4,'#9aa8b0',0,.7,-50);
 /* ===== 퀘스트 표시 ===== */
 const marker=new THREE.Group();const mk=new THREE.Mesh(new THREE.ConeGeometry(.5,1,4),new THREE.MeshStandardMaterial({color:'#ffd040',emissive:'#ffb000',emissiveIntensity:.6}));mk.rotation.x=PI;marker.add(mk);const mk2=new THREE.Mesh(new THREE.SphereGeometry(.35,12,8),mk.material);mk2.position.y=.95;marker.add(mk2);marker.visible=false;T.add(marker);
 function setMarker(id){const p=places.find(q=>q.id===id);if(!p){marker.visible=false;return}marker.visible=true;marker.userData.base=new THREE.Vector3().copy(p.g.position).setY(p.y)}
 let sigT=0;
 function update(dt,t){sigT+=dt;const ph=Math.floor(sigT/6)%2;lights.forEach((ls,i)=>{const mine=(i<2)?ph:1-ph;ls[0].material.emissiveIntensity=mine?0:1.2;ls[2].material.emissiveIntensity=mine?1.2:0})
  for(const m of movers){m.pos+=m.dir*m.sp*dt;if(m.pos>60)m.pos=-60;if(m.pos<-60)m.pos=60;if(m.ax==='x'){m.g.position.set(m.pos,0,m.lane);m.g.rotation.y=m.dir>0?0:PI}else{m.g.position.set(m.lane,0,m.pos);m.g.rotation.y=m.dir>0?-R90:R90}}
  for(const w of walkers){w.t+=w.sp*dt*6;if(w.t>=1)w.t=0;const p=w.p;const segs=p.length-1;const ft=w.t*segs;const k=Math.min(segs-1,Math.floor(ft)),u=ft-k;const[a,b]=[p[k],p[k+1]];const x=a[0]+(b[0]-a[0])*u,z=a[1]+(b[1]-a[1])*u;w.c.position.set(x,0,z);w.c.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);animChibi(w.c,t+w.ph,'walk')}
  if(marker.visible){marker.position.copy(marker.userData.base);marker.position.y+=Math.sin(t*3)*.3;marker.rotation.y=t*2}}
 return{group:T,places,update,setMarker};}
