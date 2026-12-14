// banpolaw.com/game — 구글 로그인 + Firebase 저장소
// 게임 본체(main.js)는 Claude 아티팩트용 저장 방식(claude.use)을 쓰므로, 같은 모양의 다리를 Firebase 위에 놓습니다.
import {initializeApp} from './lib/fb/firebase-app.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,signInWithRedirect,getRedirectResult,onAuthStateChanged,signOut} from './lib/fb/firebase-auth.js';
import {getFirestore,doc,getDoc,setDoc,deleteDoc,collection,getDocs} from './lib/fb/firebase-firestore.js';

const app=initializeApp({apiKey:"AIzaSyDh-HW-afgQcSuCZuKHoi7lSdEm3jtDqmc",authDomain:"banpo-game.firebaseapp.com",projectId:"banpo-game",storageBucket:"banpo-game.firebasestorage.app",messagingSenderId:"426804089778",appId:"1:426804089778:web:f95314a2296345731f0aab"});
const auth=getAuth(app),fs=getFirestore(app);
// 로그인 계정 → 플레이어. 보안 규칙(Firestore 규칙)에도 같은 목록이 있어야 저장됩니다.
const WHO={'jhlee.banpo@gmail.com':'ljh','lawyer.yhkim@gmail.com':'kyw'};
const PEOPLE={ljh:{id:'ljh',name:'이재현',host:'owner'},kyw:{id:'kyw',name:'김윤환',host:'owner'}};
const $=id=>document.getElementById(id);
const q=new URLSearchParams(location.search);const visit=q.get('visit');

function showLogin(msg){$('load').classList.add('hide');const L=$('login');L.classList.remove('hide');$('lmsg').textContent=msg||''}
$('lbtn').onclick=async()=>{$('lmsg').textContent='로그인 창을 여는 중…';const pv=new GoogleAuthProvider();pv.setCustomParameters({prompt:'select_account'});
 try{await signInWithPopup(auth,pv)}catch(e){const c=String(e.code||'');$('lmsg').textContent=c.includes('popup-blocked')?'로그인 창이 막혔어요. 브라우저에서 이 사이트의 팝업을 허용한 뒤 다시 눌러 주세요.':c.includes('popup-closed')||c.includes('cancelled')?'로그인 창이 닫혔어요. 다시 눌러 주세요.':'로그인이 안 됐어요: '+(e.code||e.message)}};
$('lout').onclick=()=>signOut(auth);
getRedirectResult(auth).catch(()=>{});

let started=false;
onAuthStateChanged(auth,user=>{
 if(!user){showLogin();return}
 const me=WHO[(user.email||'').toLowerCase()];
 if(!me){showLogin(`${user.email} 계정은 등록되지 않았어요. 이재현·김윤환 변호사님 계정으로 로그인해 주세요.`);$('lout').classList.remove('hide');return}
 if(started)return;started=true;$('login').classList.add('hide');$('load').classList.remove('hide');
 const target=visit&&PEOPLE[visit]&&visit!==me?visit:me;const isVisit=target!==me;const other=me==='ljh'?'kyw':'ljh';
 window.PLAYER=PEOPLE[target];
 // 사무실 구경 버튼
 const vb=$('visitBtn');vb.href='?visit='+other;vb.removeAttribute('target');vb.textContent=`👀 ${PEOPLE[other].name} 변호사 사무실`;
 const home=$('visitBar').querySelector('a');home.href='./';home.removeAttribute('target');
 // claude.use 와 같은 모양의 다리
 const map=p=>{ // 게임이 쓰는 경로 → Firestore 경로
  if(p.startsWith('data/users/')){const rest=p.split('/').slice(3).join('/');if(rest==='state')return`players/${me}/private/state`;if(rest.startsWith('lists/ledger'))return`players/${me}/private/data/ledger`+rest.slice('lists/ledger'.length);}
  if(p==='showcase')return`@show:${target}`;if(p.startsWith('showcase/'))return`players/${me}`;return null};
 const snapOf=s=>({exists:s.exists(),metadata:{fromCache:s.metadata.fromCache},data:()=>s.data()});
 const db={doc:p=>{const m=map(p);const r=doc(fs,m);return{get:async()=>snapOf(await getDoc(r)),set:v=>setDoc(r,v),delete:()=>deleteDoc(r)}},
  collection:p=>{const m=map(p);return{get:async()=>{if(m.startsWith('@show:')){const s=await getDoc(doc(fs,'players',m.slice(6)));return{docs:s.exists()?[{data:()=>s.data()}]:[]}}const r=await getDocs(collection(fs,m));return{docs:r.docs.map(d=>({data:()=>d.data()}))}}}}};
 const usr={id:async()=>user.uid,isOwner:async()=>!isVisit,me:async()=>({id:user.uid,name:user.displayName||''})};
 window.claude={use:async n=>n==='db'?db:n==='user'?usr:null};
 import('./main.js');
});
