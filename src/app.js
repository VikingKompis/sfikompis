/* ===== SFI Kompis — game engine ===== */
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[rnd(a.length)];
const uniq=a=>[...new Set(a)];
const DAY=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/86400000);
const INT=[0,1,3,7,14,30];

/* ---------- icons ---------- */
const SV=(d,extra='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;
const I={ // one outline icon family: 24px grid, 1.75 stroke, round joins
clock:SV('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
chart:SV('<path d="M5 19V11"/><path d="M10 19V6"/><path d="M15 19v-5"/><path d="M20 19V9"/>'),
play:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.8v14.4a.8.8 0 0 0 1.2.7l11.3-7.2a.8.8 0 0 0 0-1.4L8.2 4.1A.8.8 0 0 0 7 4.8Z"/></svg>',
openbook:SV('<path d="M3.5 5.5h5a3.5 3.5 0 0 1 3.5 3.5v10a2.5 2.5 0 0 0-2.5-2.5h-6z"/><path d="M20.5 5.5h-5A3.5 3.5 0 0 0 12 9v10a2.5 2.5 0 0 1 2.5-2.5h6z"/>'),
 home:SV('<path d="M3.5 10.2 12 3.5l8.5 6.7V19a1.5 1.5 0 0 1-1.5 1.5h-4.2v-6h-5.6v6H5A1.5 1.5 0 0 1 3.5 19z"/>'),
 lines:SV('<circle cx="6" cy="5.5" r="2"/><circle cx="6" cy="18.5" r="2"/><path d="M6 7.5v9"/><path d="M11 5.5h9M11 12h9M11 18.5h9"/>'),
 practice:SV('<rect x="4" y="6.5" width="12" height="14" rx="2"/><path d="M8 3.5h10a2 2 0 0 1 2 2v12"/>'),
 test:SV('<rect x="5" y="4.5" width="14" height="16" rx="2"/><path d="M9 3.5h6v2.5H9z"/><path d="m9 13 2 2 4-4"/>'),
 book:SV('<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10a2 2 0 0 1 2 2v14a1.6 1.6 0 0 0-1.6-1.6H4z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H14a2 2 0 0 0-2 2v14a1.6 1.6 0 0 1 1.6-1.6H20z"/>'),
 spk:SV('<path d="M4.5 9.5v5h3.5l4.5 4v-13L8 9.5z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M18.5 6.5a7.5 7.5 0 0 1 0 11"/>'),
 slow:SV('<path d="M4.5 9.5v5h3.5l4.5 4v-13L8 9.5z"/><path d="M16.5 10.5h4M16.5 13.5h4"/>'),
 back:SV('<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>'),
 x:SV('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',' stroke-width="2.25"'),
 ok:SV('<path d="m5.5 12.5 4 4 9-9"/>',' stroke-width="2.25"'),
 fire:SV('<path d="M12 3.5c2.6 2.6 5 5.4 5 9a5 5 0 0 1-10 0c0-1.8.8-3.2 1.9-4.4.2 1.3.9 2.1 1.7 2.4C10.4 8.3 11 5.8 12 3.5z"/>'),
 bolt:SV('<path d="M13 3.5 5.5 13.5H12l-1 7 7.5-10H12z"/>'),
 crown:SV('<path d="m4 8 4 3.5L12 5l4 6.5L20 8l-1.6 10.5H5.6z"/>'),
 gear:SV('<path d="M20 7h-8M8 7H4M20 17h-4M12 17H4"/><circle cx="10" cy="7" r="2.25"/><circle cx="14" cy="17" r="2.25"/>'),
 chev:SV('<path d="m6.5 9.5 5.5 5.5 5.5-5.5"/>',' width="20" height="20"'),
 cards:SV('<rect x="3.5" y="7" width="12" height="13.5" rx="2"/><path d="M8 3.5h10.5a2 2 0 0 1 2 2V16"/>'),
 grid:SV('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
 build:SV('<rect x="3" y="8" width="5.5" height="8" rx="1.5"/><rect x="9.25" y="8" width="5.5" height="8" rx="1.5"/><rect x="15.5" y="8" width="5.5" height="8" rx="1.5"/>'),
 ear:SV('<path d="M7 9a5 5 0 1 1 10 0c0 3-3 4-3 7a3 3 0 0 1-5.5 1.6"/><path d="M10 9.2a2 2 0 1 1 4 0"/>'),
 verb:SV('<path d="M4 7h9M4 12h6M4 17h9"/><path d="m16 9 4 3-4 3"/>'),
 pen:SV('<path d="M4.5 19.5h4l10-10a2.1 2.1 0 0 0-4-4l-10 10z"/><path d="m13.5 6.5 4 4"/>'),
 redo:SV('<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.5v4h4"/>'),
 search:SV('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.4-4.4"/>'),
 mic:SV('<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v3"/>'),
 stop:SV('<rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="currentColor" stroke="none"/>'),
 share:SV('<path d="M12 3.5v11"/><path d="m8 7.5 4-4 4 4"/><path d="M7 11H5.5v9.5h13V11H17"/>'),
 download:SV('<path d="M12 4v11"/><path d="m7.5 10.5 4.5 4.5 4.5-4.5"/><path d="M5 19.5h14"/>'),
 star:SV('<path d="m12 4 2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z"/>'),
 chat:SV('<path d="M4.5 6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4.5 3.5V16.5h0a2 2 0 0 1-2-2z"/><path d="M8.5 9.5h7M8.5 12.5h4.5"/>'),
 bulb:SV('<path d="M9 17.5h6M10 20.5h4"/><path d="M12 3.5a6 6 0 0 0-3.6 10.8c.6.5 1.1 1.3 1.1 2.2V17h5v-.5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3.5z"/>'),
 trophy:SV('<path d="M7.5 4.5h9v4a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6.5h-3a3 3 0 0 0 3 4M16.5 6.5h3a3 3 0 0 1-3 4M12 13v3.5M8.5 20h7l-1-3.5h-5z"/>'),
 read:SV('<path d="M4 6.5c3-1.4 5.6-1 8 .8 2.4-1.8 5-2.2 8-.8v12c-3-1.4-5.6-1-8 .8-2.4-1.8-5-2.2-8-.8z"/><path d="M12 7.3v12"/>'),
 radio:SV('<rect x="3.5" y="8" width="17" height="12" rx="2.5"/><path d="m7 8 9-4.5"/><circle cx="15.5" cy="14" r="2.5"/><path d="M7 12.5h3M7 15.5h3"/>'),
 play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>',
 pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/></svg>',
 ext:SV('<path d="M13.5 4.5h6v6M19.5 4.5l-8 8"/><path d="M17.5 13.5v5a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5V8A1.5 1.5 0 0 1 6 6.5h5"/>'),
 tv:SV('<rect x="3.5" y="6" width="17" height="12" rx="2.5"/><path d="m9 3 3 3 3-3M8 21h8"/>'),
 save:SV('<path d="M12 4v10"/><path d="m8 10.5 4 4 4-4"/><path d="M5 17v2.5h14V17"/>'),
 cal:SV('<rect x="4" y="5.5" width="16" height="15" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>'),
};

const LOGO=(cls='logo')=>`<span class="sfib ${cls}" aria-hidden="true">SFI</span>`;
/* ---------- data prep ---------- */
const U=[ // unit meta
 {k:'bostad',n:'Bostad',en:'Housing',p:1,code:'1'},
 {k:'halsa',n:'Sjukvård och hälsa',en:'Healthcare and health',p:1,code:'2'},
 {k:'fritid',n:'Fritid och resor',en:'Leisure and travel',p:1,code:'3'},
 {k:'gram1',n:'Grammatik och kärnord, kapitel 1–3',en:'Grammar and core words, part 1',p:1,code:'G1'},
 {k:'skola',n:'Skola och utbildning',en:'School and education',p:2,code:'4'},
 {k:'pengar',n:'Pengar och ekonomi',en:'Money and finances',p:2,code:'5'},
 {k:'miljo',n:'Miljö',en:'Environment',p:2,code:'6'},
 {k:'arbete',n:'Arbete',en:'Work',p:2,code:'7'},
 {k:'gram2',n:'Grammatik och kärnord, kapitel 4–7',en:'Grammar and core words, part 2',p:2,code:'G2'},
 {k:'sprak',n:'Språkinlärning',en:'Language learning',p:3,code:'8'},
 {k:'familj',n:'Familj och relationer',en:'Family and relationships',p:3,code:'9'},
];
U.forEach((u,i)=>{u.lc=`var(--l${i})`;u.lab=/^\d$/.test(u.code)?`Kapitel ${u.code}`:'Repetition'});
const W=D.W, S=D.S, X=D.X, R=D.R, L=D.L, G=D.G;
X.forEach((x,i)=>x.i=i); S.forEach((s,i)=>s.i=i); R.forEach((r,i)=>r.i=i); L.forEach((l,i)=>l.i=i);
const TYPE={n:'Substantiv',v:'Verb',a:'Adjektiv',d:'Adverb',x:'Uttryck'};
const disp=w=>w.t==='n'?`${w.g} ${w.w}`:w.w;
const dispH=w=>w.t==='n'?`<span class="art">${w.g}</span> ${esc(w.w)}`:esc(w.w);
const enShort=w=>w.en.split(';')[0].trim();
function formsHTML(w){
  if(w.t==='n') return `<div class="forms"><span><em>en/ett</em>${esc(disp(w))}</span><span><em>bestämd</em>${esc(w.f[0])}</span><span><em>plural</em>${esc(w.f[1])}</span><span><em>bestämd pl.</em>${esc(w.f[2])}</span></div>`;
  if(w.t==='v') return `<div class="forms"><span><em>infinitiv</em>${esc(w.w)}</span><span><em>presens</em>${esc(w.f[0])}</span><span><em>preteritum</em>${esc(w.f[1])}</span><span><em>supinum</em>${esc(w.f[2])}</span><span><em>grupp</em>${esc(w.gr)}</span></div>`;
  if(w.f&&w.f.length===3) return `<div class="forms"><span><em>en-form</em>${esc(w.f[0])}</span><span><em>ett-form</em>${esc(w.f[1])}</span><span><em>plural/bestämd</em>${esc(w.f[2])}</span></div>`;
  return '';
}
function formsLine(w){
  if(w.t==='n') return `${w.f.join(' · ')}`;
  if(w.t==='v') return `${w.f.join(' · ')} · grupp ${w.gr}`;
  if(w.f&&w.f.length) return w.f.join(' · ');
  return '';
}
// unit word lists (first chapter decides home unit)
const UW=U.map(()=>[]), US=U.map(()=>[]), UX=U.map(()=>[]), UR=U.map(()=>[]), UL=U.map(()=>[]);
W.forEach(w=>UW[w.c[0]].push(w));
const GR=D.GR||[];GR.forEach((g,i)=>g.i=i);const UG=U.map(()=>[]);GR.forEach(g=>UG[g.u].push(g));UG.forEach(l=>l.sort((x,y)=>(x.ord??x.i)-(y.ord??y.i))); S.forEach(s=>US[s.c].push(s)); X.forEach(x=>{if(x.u>=0)UX[x.u].push(x)});
R.forEach(r=>UR[r.c].push(r)); L.forEach(l=>UL[l.c].push(l));
// interleave nouns/verbs/adj for nicer lessons
UW.forEach((arr,i)=>{arr.sort((a,b)=>(b.u||0)-(a.u||0));const by={n:[],v:[],a:[],d:[],x:[]};arr.forEach(w=>by[w.t].push(w));const out=[];let k=0;
  while(out.length<arr.length){for(const t of ['n','n','v','a','x','d']){if(by[t].length)out.push(by[t].shift())}k++}
  UW[i]=out});

/* grammar table drills */
const TD={
 pronouns:{u:0,ti:'Indefinita pronomen',hide:[1,2,3],show:[0]},
 plurals:{u:0,ti:'Pluralmönster',hide:[0],show:[1,2],sayCol:1},
 adjpattern:{u:1,ti:'Adjektivets former',hide:[2,3],show:[0,1]},
 adjdef:{u:1,ti:'Bestämd och possessiv form',hide:[1,2],show:[0]},
 compare:{u:1,ti:'Komparation',hide:[1,2,3],show:[0,4]},
 transitive:{u:2,ti:'Lägga eller ligga?',hide:[0,1],show:[2]},
 vgroups1:{u:2,ti:'Verbgrupper',hide:[2,3,4,5],show:[0,1]},
 tenses1:{u:2,ti:'Tempus och tid',hide:[0],show:[1,2],sayCol:1},
 links:{u:3,ti:'Bindeord',hide:[1],show:[0,2],sayCol:2},
 time:{u:3,ti:'Tidsuttryck',hide:[0],show:[1,2]},
 reflexive:{u:8,ti:'Reflexiva pronomen',hide:[1],show:[0,3],sayCol:3},
 vgroups2:{u:8,ti:'Verbgrupper 2',hide:[2,3,4],show:[0,1]},
 av:{u:8,ti:'Prepositionen av',hide:[0],show:[1,2],sayCol:1},
 preps1:{u:8,ti:'Prepositioner',cloze:true},
 passive:{u:8,ti:'S-passiv',hide:[1,2,3,4],show:[0]},
 participles:{u:8,ti:'Perfekt particip',hide:[1,2,3],show:[0,4]},
 bli:{u:8,ti:'Bli-passiv',hide:[1],show:[0,2]},
 budget:{u:5,ti:'Familjens budget',hide:[1],show:[0]},
 prespart:{u:9,ti:'Presens particip',hide:[1],show:[0,2]},
 tempus:{u:10,ti:'Vilket tempus?',hide:[0,2],show:[3],sayCol:3},
};
const PREPS=['innanför','utanför','ovanför','nedanför','inför','kring','runt','inom','utom','bland','sedan','vid','av','på','under','över','mellan','bakom','framför','genom','mot','efter','före','till','från','hos','om','med','för','i'];

/* ---------- progress state ---------- */
const KEY='sfi-linje-d-v1';
const blank=()=>({v:1,xp:0,days:{},streak:{n:0,last:-1},srs:{},done:{},best:{},tests:{},goal:50,rate:.9,sound:true,updated:0,last:null,lang:'sv',dm:-1});
let P=blank();
try{const s=localStorage.getItem(KEY);if(s)P=Object.assign(blank(),JSON.parse(s))}catch(e){}
let saveT=null, dbRef=null, syncOn=false;
function save(){P.updated=Date.now();try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}
  clearTimeout(saveT);saveT=setTimeout(push,2500)}
function push(){if(!dbRef)return;try{dbRef.set({json:JSON.stringify(P),updated:P.updated}).catch(()=>{})}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){clearTimeout(saveT);push()}});
(async()=>{try{
  if(!window.claude||!window.claude.use)return;
  const [user,db]=await Promise.all([window.claude.use('user'),window.claude.use('db')]);
  if(!user||!db)return; const id=await user.id(); if(!id)return;
  dbRef=db.doc('data/users/'+id+'/progress');
  const snap=await dbRef.get();
  if(snap.exists){const r=snap.data();const rp=r&&r.json?JSON.parse(r.json):null;
    if(rp&&(rp.updated||0)>(P.updated||0)){P=Object.assign(blank(),rp);try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){};if(!SES)render()}
    else push()}
  else push();
  syncOn=true; $$('.sync').forEach(e=>{e.classList.add('on');e.lastChild.textContent=' Synkas mellan dina enheter'});
}catch(e){}})();

function addXP(n){const d=DAY();P.xp+=n;P.days[d]=(P.days[d]||0)+n;
  if(P.streak.last!==d){P.streak.n=(P.streak.last===d-1)?P.streak.n+1:1;P.streak.last=d}save()}
function streakNow(){const d=DAY();return (P.streak.last===d||P.streak.last===d-1)?P.streak.n:0}
function srs(k){return P.srs[k]||null}
function grade(k,ok,weight=1){const d=DAY();let s=P.srs[k]||[0,d,0,0];
  s[2]++; if(ok){s[0]=Math.min(5,s[0]+weight);s[1]=d+INT[s[0]]}else{s[0]=1;s[1]=d;s[3]++}
  P.srs[k]=s}
function seenKeys(){return Object.keys(P.srs)}
function dueKeys(){const d=DAY();return Object.entries(P.srs).filter(([k,s])=>k[0]!=='c'&&s[1]<=d&&validKey(k)).sort((a,b)=>a[1][1]-b[1][1]||a[1][0]-b[1][0]).map(e=>e[0])}
function validKey(k){const t=k[0];if(t==='p')return mkValid(k);if(t==='g'){const [gi,j]=k.slice(1).split('_').map(Number);return !!(GR[gi]&&GR[gi].pr[j])}const i=+k.slice(1);if(t==='c')return !!SF[i-1];return t==='w'?!!W[i]:t==='s'?!!S[i]:t==='x'?!!X[i]&&X[i].k!=='open':false}
function learnedCount(){return Object.entries(P.srs).filter(([k,s])=>k[0]==='w'&&s[0]>=3).length}
function mistakeKeys(){return Object.entries(P.srs).filter(([k,s])=>k[0]!=='c'&&s[3]>0&&s[0]<=2&&validKey(k)).map(e=>e[0])}

/* ---------- speech ---------- */
let VOICE=null, TTS='speechSynthesis' in window;
function loadVoices(){if(!TTS)return;const vs=speechSynthesis.getVoices();
  VOICE=vs.find(v=>/^sv/i.test(v.lang)&&/alva|klara|oskar|google/i.test(v.name))||vs.find(v=>/^sv/i.test(v.lang))||null}
if(TTS){loadVoices();speechSynthesis.onvoiceschanged=loadVoices}
const ENW=/\b(the|and|is|are|of|to|with|for|you|it|this|that|they|their|was|have|has|not|or|an|by|from|before|after|past|now|habit|event|completed|connected|prediction|intention|conditional|possibility|reference|ending|vowel|stem|irregular|definite|singular|plural|infinitive|passive|agent|source|cause|part|group|fixed|phrase|added|nouns|verbs|means|other|person|people|job|used|fully|skills|education)\b/gi;
const SVW=/\b(och|är|att|jag|det|en|ett|som|på|med|för|inte|har|vi|de|hon|han|i|av|man|kan|ska|den|till|om|sig|var|blir|eller|du|ni|nu)\b/i;
function svOnly(t){t=String(t??'').replace(/___/g,'…').replace(/\s*→\s*/g,', ').replace(/\s+or\s+/g,' eller ').replace(/\s*\/\s*/g,' eller ').replace(/\+\s*infinitive?/gi,'plus infinitiv').replace(/\+\s*supinum/g,'plus supinum').replace(/\s\+\s/g,' plus ').trim();
  if(!/\s/.test(t))return t; // a single word is always spoken
  const isEn=s=>{if(/[åäöÅÄÖ]/.test(s))return false;const en=(s.match(ENW)||[]).length+(/(^|\s)I (am|have|had|was|walk|rest|live|lived|want|think|like|go|went|do|did|can|could|will|would|need|try|work|learn|learned|understand|prefer|suggest|hope|feel|found|moved|met|got|know|see|saw)\b/.test(s)?2:0)+((s.match(/\b(therefore|because|when|walk|we|he|she|his|her|will|would|your|its|our|but|so|also|then|there|here|very|much|many|more|less|some|any|all)\b/gi)||[]).length);return en>=2||(en>=1&&!SVW.test(s))};
  const groups=t.split(/;\s*/).map(g=>g.replace(/([.!?])\s+/g,'$1\u0001').split('\u0001').filter(s=>s.trim()&&!isEn(s)).join(' ')).filter(Boolean);
  return groups.join(', ').trim()}
/* recorded voices: every word and sentence exists as audio in several voices; they take turns */
const VNAME={lisa:'Lisa',nst:'NST',el:'ElevenLabs'};
let MAN=null,VI=0,CLIP=null;
function fnv(s){let h=0x811c9dc5;for(const b of new TextEncoder().encode(s)){h^=b;h=Math.imul(h,0x01000193)>>>0}return ('0000000'+h.toString(16)).slice(-8)}
function audBase(){return /(^|\.)sfikompis\.com$|^localhost$|^127\.0\.0\.1$/.test(location.hostname)?'':'https://sfikompis.com'}
function loadMan(){fetch(audBase()+'/audio/v/manifest.json').then(r=>r.ok?r.json():null).then(j=>{if(j)MAN=j}).catch(()=>{})}
loadMan();
function spd(){return P.spd||1}
function stopSpeak(){try{speechSynthesis.cancel()}catch(e){}$$('.spk.playing').forEach(b=>b.classList.remove('playing'));if(CLIP){try{CLIP.pause()}catch(e){}CLIP=null}}
function voicesFor(txt){const m=MAN&&MAN.k[fnv(txt)];if(!m)return [];let vs=MAN.v.filter((v,i)=>m&(1<<i));if(P.voice&&P.voice!=='mix'&&vs.includes(P.voice))vs=[P.voice];return vs}
function vtag(v){let t=$('#vtag');if(!t){t=document.createElement('div');t.id='vtag';t.className='vtag';document.body.appendChild(t)}t.textContent=VNAME[v]||v;t.classList.remove('on');void t.offsetWidth;t.classList.add('on')}
function speak(t,slow){const txt=svOnly(t);if(!txt)return;stopSpeak();
  const vs=voicesFor(txt);
  if(vs.length){const v=vs[VI++%vs.length];const a=CLIP=new Audio(audBase()+'/audio/v/'+v+'/'+fnv(txt)+'.mp3');
    try{a.preservesPitch=true}catch(e){}const r=(slow?.75:1)*spd();a.defaultPlaybackRate=r;a.playbackRate=r;
    let fell=false;const fb=()=>{if(fell||CLIP!==a)return;fell=true;ttsSpeak(txt,slow)};a.onerror=fb;
    playing(t,true);a.onended=a.onpause=()=>{playing(t,false)};
    a.play().then(()=>vtag(v)).catch(e=>{if(e&&e.name!=='AbortError')fb()});return}
  ttsSpeak(txt,slow)}
function playing(t,on){$$('[data-say]').forEach(b=>{if(b.dataset.say===t)b.classList.toggle('playing',on)});if(!on)$$('.opts.wait').forEach(o=>o.classList.remove('wait'))}
function ttsSpeak(txt,slow){if(!TTS)return toast('Uppläsning stöds inte i den här webbläsaren');try{speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(txt);u.onend=()=>{$$('.spk.playing').forEach(b=>b.classList.remove('playing'));$$('.opts.wait').forEach(o=>o.classList.remove('wait'))};u.lang='sv-SE';if(VOICE)u.voice=VOICE;u.rate=(slow?.7:1)*spd()*.95;speechSynthesis.speak(u)}catch(e){}}
function spkBtn(t,cls=''){if(!svOnly(t))return '';return `<button class="spk ${cls}" data-say="${esc(t)}" aria-label="Lyssna">${I.spk}</button>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b){e.stopPropagation();speak(b.dataset.say,b.classList.contains('slow'))}},true);

/* ---------- sounds ---------- */
let AC=null;
function beep(ok){if(!P.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime;
  const notes=ok?[[660,0],[990,.09]]:[[220,0],[180,.12]];
  notes.forEach(([f,dt])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ok?'triangle':'sawtooth';o.frequency.value=f;g.gain.setValueAtTime(0.0001,t+dt);g.gain.exponentialRampToValueAtTime(ok?.18:.07,t+dt+.02);g.gain.exponentialRampToValueAtTime(0.0001,t+dt+.18);o.connect(g);g.connect(AC.destination);o.start(t+dt);o.stop(t+dt+.2)})}catch(e){}}
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2200)}

/* ---------- answer checking ---------- */
const norm=s=>String(s??'').normalize('NFC').toLocaleLowerCase('sv').replace(/[.,!?;:"“”'()\[\]–—\-\/…]/g,' ').replace(/\s+/g,' ').trim();
const deacc=s=>s.replace(/[åä]/g,'a').replace(/ö/g,'o').replace(/é/g,'e');
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;const m=a.length,n=b.length;let p=Array.from({length:n+1},(_,j)=>j);
  for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
function check(input,accepts){const u=norm(input);if(!u)return {r:'no'};
  for(const a of accepts){if(u===norm(a))return {r:'ok'}}
  for(const a of accepts){if(deacc(u)===deacc(norm(a)))return {r:'close',m:'Kolla å, ä och ö.',a}}
  for(const a of accepts){const na=norm(a);if(na.length>=5&&lev(u,na)<=1)return {r:'close',m:'Nästan, ett litet stavfel.',a}}
  return {r:'no'}}
function blanksOnly(a,q){const qt=norm(q.replace(/_+/g,' ')).split(' ');const bag={};qt.forEach(t=>bag[t]=(bag[t]||0)+1);
  const out=[];norm(a).split(' ').forEach(t=>{if(bag[t]){bag[t]--}else out.push(t)});return out.join(' ')}


/* ---------- Claude marking (sample capability) ---------- */
let AI=null, aiState='off';
(async()=>{try{if(!window.claude||!window.claude.use)return;const s=await window.claude.use('sample');if(s){AI=s;aiState='on'}}catch(e){}})();
const AI_GONE=['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'];
function aiFail(e){const c=e&&e.code;if(AI_GONE.includes(c)){AI=null;aiState='denied'}
  return c==='rate_limited'?'Claude har många frågor just nu. Försök igen om en stund.':AI_GONE.includes(c)?'Claude-rättning är avstängd för den här sidan.':c==='session_expired'?'Logga in igen för att använda Claude-rättning.':'Claude kunde inte rätta just nu.'}
const LEARNER='an adult learner on SFI Kurs D (Swedish for immigrants, about CEFR A2–B1)';
function pCheck(q,u){return `You are a kind, precise Swedish teacher marking one answer from ${LEARNER}.
Task shown to the learner: ${q.prompt||q.label}
${q.ins?'Instruction: '+q.ins+'\n':''}${q.s?'English meaning of the target sentence: '+q.s.en+'\n':''}Model answer from the course study guide: ${q.ans}
${q.fb&&!q.s?'Study guide note: '+q.fb+'\n':''}Learner's answer: ${u}

Decide whether the learner's answer is acceptable. Accept any natural, grammatical Swedish that completes the task with the same meaning: other correct word orders, synonyms and equivalent forms (for example la/lade, mer/mera). Ignore capital letters and final punctuation. If the task targets a specific form or structure (a tense, the passive, a reflexive pronoun, starting with a given word, subordinate-clause word order), the answer must use it. If the task is to fill a gap, the learner may give only the missing word(s) or the whole sentence.
verdict: "correct" = acceptable; "almost" = right structure and meaning with one small slip (one spelling mistake, one ending, å/ä/ö); "wrong" = misses the target grammar or the meaning.
Reply with only this JSON object and nothing else:
{"verdict":"correct|almost|wrong","feedback_sv":"one short sentence in simple Swedish","feedback_en":"one short sentence in English that names the key rule","corrected":"the learner's own answer with the smallest changes that make it correct"}`}
function pOpen(q,u){return `You are a kind, precise Swedish teacher giving feedback to ${LEARNER}.
Question: ${q.prompt}
Model answer from the course study guide (a possible answer, not the only one): ${q.model}
Learner's answer: ${u}

Score the answer: 2 = answers the question correctly and clearly (any wording; for opinion or example questions, any reasonable answer that fits the question), 1 = partly answers it or is hard to follow, 0 = does not answer it.
Then comment on the Swedish itself and name the single most useful correction.
Reply with only this JSON object and nothing else:
{"score":0,"content_sv":"one short sentence in simple Swedish about the content","language_sv":"one short sentence in simple Swedish about the language","feedback_en":"one or two short sentences in English","corrected":"the learner's answer rewritten in correct, natural Swedish, keeping their ideas and words where possible"}`}
function pBatch(list){return `You are a precise Swedish teacher re-marking test answers from ${LEARNER}. Each item has the task, the model answer from the study guide and the learner's answer, which an exact-match checker rejected.
Accept any natural, grammatical Swedish that completes the task with the same meaning (other correct word orders, synonyms, equivalent forms). Ignore capital letters and final punctuation. If the task targets a specific form or structure, the answer must use it.
verdict: "correct", "almost" (one small slip only) or "wrong".

${list.map(x=>`Item ${x.id}\nTask: ${x.task}\nModel answer: ${x.model}\nLearner's answer: ${x.answer}`).join('\n\n')}

Reply with only a JSON array, one object per item: [{"id":1,"verdict":"correct|almost|wrong","feedback_en":"one short sentence"}]`}
async function aiCheck(q,u){const j=await AI.json(pCheck(q,u),{modelTier:'quick'});
  if(!j||!['correct','almost','wrong'].includes(j.verdict))throw {code:'invalid_json'};return j}
async function aiOpen(q,u){const j=await AI.json(pOpen(q,u),{modelTier:'default'});
  if(!j||![0,1,2].includes(+j.score))throw {code:'invalid_json'};j.score=+j.score;return j}
async function aiBatch(list){const j=await AI.json(pBatch(list),{modelTier:'default'});if(!Array.isArray(j))throw {code:'invalid_json'};return j}
const aiWorthy=q=>!!AI&&!SES.exam&&(q.x||q.s||(q.gx&&q.ans.split(' ').length>1));
function aiBox(j,ok){return `<div class="aifb"><span class="eyebrow">Claude</span>${j.feedback_sv?`<p>${esc(j.feedback_sv)}</p>`:''}${j.content_sv?`<p>${esc(j.content_sv)}</p>`:''}${j.language_sv?`<p>${esc(j.language_sv)}</p>`:''}${j.feedback_en?`<p class="small muted">${esc(j.feedback_en)}</p>`:''}${j.corrected&&(!ok||j.content_sv)?`<p class="small">${j.content_sv?'Ditt svar på korrekt svenska':'Ditt svar rättat'}: <b>${esc(j.corrected)}</b> ${spkBtn(j.corrected,'sm')}</p>`:''}</div>`}
const WAIT=t=>`<div class="aiwait"><span class="spin" aria-hidden="true"></span>${t}</div>`;

/* ---------- question factory ---------- */
/* plausible distractors: same word class, similar spelling, same chapter */
const BYT={};W.forEach(w=>(BYT[w.t]=BYT[w.t]||[]).push(w));
function simScore(a,b){a=a.toLowerCase();b=b.toLowerCase();let p=0;while(p<a.length&&p<b.length&&a[p]===b[p])p++;
  let s=0;while(s<a.length&&s<b.length&&a[a.length-1-s]===b[b.length-1-s])s++;const d=lev(a,b);
  return Math.min(p,5)*1.5+Math.min(s,4)+(d<=2?4:d<=3?2:0)}
function similar(w,n,f,ex=[]){const cand=(BYT[w.t]||[]).filter(o=>o!==w&&norm(o.en)!==norm(w.en));
  const sc=cand.map(o=>[o,simScore(w.w,o.w)+(o.c[0]===w.c[0]?2.5:0)+(w.g&&o.g===w.g?.5:0)+Math.random()*2.5]).sort((a,b)=>b[1]-a[1]);
  const out=[],seen=new Set([norm(f(w)),...ex.map(norm)]);for(const [o] of sc){const v=f(o);if(!seen.has(norm(v))){seen.add(norm(v));out.push(v)}if(out.length>=n)break}return out}
function distract(w,n,f,ex=[]){// mostly look-alikes, plus one from the same chapter for variety
  const sim=similar(w,n,f,ex);const pool=shuffle(UW[w.c[0]]).filter(o=>o!==w&&o.t===w.t&&norm(o.en)!==norm(w.en));
  const r=pool.map(f).find(v=>!sim.map(norm).includes(norm(v))&&norm(v)!==norm(f(w))&&!ex.map(norm).includes(norm(v)));
  return (r&&n>=3?[...sim.slice(0,n-1),r]:sim).slice(0,n)}
const swapArt=w=>`${w.g==='en'?'ett':'en'} ${w.w}`;
const VOW=/[aeiouyåäö]$/;
function fakeV(w,which){if(/\s/.test(w.w))return null;const inf=w.w,st=inf.replace(/a$/,''),g=String(w.gr);let c;
  if(g.startsWith('1'))c=[st+'er',st+(/[ptksx]$/.test(st)?'te':'de'),st+'t'];
  else if(inf.endsWith('a'))c=[inf+'r',inf+'de',inf+'t'];
  else c=[inf+'r',inf+'dde',inf+'tt'];
  const f=c[which];return [w.w,...w.f].map(norm).includes(norm(f))?null:f}
function fakeN(w,which){const b=w.w;if(/\s/.test(b))return null;const st=b.replace(/[ae]$/,'');
  if(which===0){const f=w.g==='en'?(VOW.test(b)?b+'t':b+'et'):(VOW.test(b)?b+'n':b+'en');return f===w.f[0]?null:f}
  const ends=shuffle(['ar','or','er'].map(e=>st+e).concat(VOW.test(b)?[b+'n']:[])).filter(x=>x!==w.f[1]&&x!==b&&x+'na'!==w.f[2]);
  if(!ends.length)return null;return which===1?ends[0]:ends[0]+(ends[0].endsWith('n')?'a':'na')}
const FORMIDX={};W.forEach(w=>[w.w,...(w.f||[])].forEach(f=>{if(f&&!/\s/.test(f)){const k=f.toLowerCase();(FORMIDX[k]=FORMIDX[k]||[]).push(w)}}));
const capIf=(t,ref)=>ref[0]&&ref[0]!==ref[0].toLowerCase()?t[0].toUpperCase()+t.slice(1):t;
function confusableTiles(toks){const out=[],have=new Set(toks.map(norm));
  for(const t of shuffle(toks)){const ws=FORMIDX[t.toLowerCase()];if(!ws)continue;const w=ws[0];
    const sib=[w.w,...(w.f||[])].filter(f=>f&&!/\s/.test(f)&&!have.has(norm(f)));if(sib.length){const v=capIf(pick(sib),t);out.push(v);have.add(norm(v))}if(out.length>=2)break}
  const swap={en:'ett',ett:'en',inte:'ingen',sig:'sin',sin:'sig',har:'hade',är:'var',den:'det',det:'den'};
  for(const t of toks){const s=swap[t.toLowerCase()];if(s&&!have.has(s)){out.push(capIf(s,t));have.add(s);break}}
  return out}
function mcq(o){return Object.assign({type:'mc'},o)}
const Q={
 intro:w=>({type:'intro',w,key:'w'+w.i}),
 svEn:w=>mcq({key:'w'+w.i,label:'Vad betyder ordet?',big:dispH(w),say:disp(w),sayQ:disp(w),opts:shuffle([enShort(w),...distract(w,3,enShort)]),ans:enShort(w),fb:`${disp(w)} = ${w.en}`,w}),
 enSv:w=>mcq({key:'w'+w.i,label:'Välj rätt svenska ord',big:esc(w.en),opts:shuffle(w.t==='n'?[disp(w),swapArt(w),...distract(w,2,disp,[swapArt(w)])]:[disp(w),...distract(w,3,disp)]),ans:disp(w),say:disp(w),w,sayAfter:true}),
 listen:w=>mcq({key:'w'+w.i,label:'Lyssna och välj betydelsen',listen:disp(w),opts:shuffle([enShort(w),...distract(w,3,enShort)]),ans:enShort(w),fb:`${disp(w)} = ${w.en}`,w}),
 gender:w=>mcq({key:'w'+w.i,label:'En eller ett?',big:`<span class="art">___</span> ${esc(w.w)}`,two:true,opts:['en','ett'],ans:w.g,say:disp(w),sayAfter:true,fb:`${disp(w)} · ${w.f[0]}`,w,sub:esc(w.en)}),
 nform:w=>{const lab=[['bestämd form singular',w.f[0]],['obestämd plural',w.f[1]],['bestämd plural',w.f[2]]];const [l,a]=pick(lab);
   const which=lab.findIndex(x=>x[1]===a),fk=fakeN(w,which);const opts=uniq([a,...(fk?[fk]:[]),...shuffle(uniq([w.w,...w.f]).filter(x=>x!==a))]).slice(0,4);if(opts.length<3)return Q.svEn(w);
   return mcq({key:'w'+w.i,label:`Välj ${l}`,big:dispH(w),sub:esc(w.en),opts:shuffle(opts),ans:a,say:a,sayQ:disp(w),fb:`${disp(w)} · ${w.f.join(' · ')}`,w})},
 vform:w=>{const lab=[['presens',w.f[0]],['preteritum',w.f[1]],['supinum',w.f[2]]];const [l,a]=pick(lab);
   const which=lab.findIndex(x=>x[1]===a),fk=fakeV(w,which);const opts=uniq([a,...(fk?[fk]:[]),...shuffle(uniq([w.w,...w.f]).filter(x=>x!==a))]).slice(0,4);if(opts.length<3)return Q.svEn(w);
   return mcq({key:'w'+w.i,label:`Välj ${l}`,big:esc(w.w),sub:esc(w.en),opts:shuffle(opts),ans:a,say:a,sayQ:w.w,fb:`${w.w} · ${w.f.join(' · ')} (grupp ${w.gr})`,w})},
 typeVform:w=>{const lab=[['presens',w.f[0]],['preteritum',w.f[1]],['supinum',w.f[2]]];const [l,a]=pick(lab.slice(1).concat(lab));
   const ctx={presens:'Nu ___ jag.',preteritum:'I går ___ jag.',supinum:'Jag har ___.'}[l];
   return {type:'type',key:'w'+w.i,label:`Skriv ${l}`,big:esc(w.w),sub:`${esc(w.en)} · <i>${ctx}</i>`,acc:[a],ans:a,say:a,sayQ:w.w,fb:`${w.w} · ${w.f.join(' · ')} (grupp ${w.gr})`,w}},
 typeSv:w=>({type:'type',key:'w'+w.i,label:w.t==='n'?'Skriv på svenska med en/ett':'Skriv på svenska',big:esc(w.en),acc:w.t==='n'?[disp(w)]:[w.w],soft:w.t==='n'?[w.w]:[],ans:disp(w),say:disp(w),w,hint:w.t==='n'?`Börjar med ”${w.w[0]}”`:`Börjar med ”${w.w[0]}”`}),
 typeNform:w=>{const lab=[['bestämd form singular',w.f[0]],['obestämd plural',w.f[1]],['bestämd plural',w.f[2]]];const [l,a]=pick(lab);
   return {type:'type',key:'w'+w.i,label:`Skriv ${l}`,big:dispH(w),sub:esc(w.en),acc:[a],ans:a,say:a,sayQ:disp(w),fb:`${disp(w)} · ${w.f.join(' · ')}`,w}},
 dict:w=>({type:'type',key:'w'+w.i,label:'Lyssna och skriv',listen:disp(w),acc:[disp(w),w.w],ans:disp(w),fb:w.en,w}),
 cloze:w=>{if(!w.ex)return null;const ex=w.ex[0];const forms=uniq([w.w,...(w.f||[])]);
   let hit=null;for(const f of forms.sort((a,b)=>b.length-a.length)){const re=new RegExp('(^|[^a-zåäöé])('+f.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?=[^a-zåäöé]|$)','i');if(re.test(ex)){hit=[re,f];break}}
   if(!hit)return null;const shown=ex.replace(hit[0],'$1___');
   let opts=(w.f&&w.f.length===3)?uniq(w.f):[hit[1],...distract(w,3,o=>o.w)];if(!opts.includes(hit[1]))opts=[hit[1],...opts.slice(0,3)];
   return mcq({key:'w'+w.i,label:(w.f&&w.f.length===3)?'Vilken form passar?':'Fyll i luckan',cloze:shown,sub:esc(w.ex[1]),opts:shuffle(opts),ans:hit[1],say:ex,sayAfter:true,fb:ex,w})},
 build:(s,listen)=>{const toks=s.sv.replace(/[.!?]+$/,'').split(/\s+/).map(t=>t.replace(/[,;:]$/,''));if(toks.length>13||toks.length<3)return Q.sMc(s);
   const others=shuffle(S.filter(o=>o!==s)).slice(0,6).flatMap(o=>o.sv.replace(/[.!?,;:]/g,'').split(/\s+/)).filter(t=>!toks.map(norm).includes(norm(t))&&t.length>1);
   const want=Math.min(4,Math.max(2,Math.round(toks.length/3)));const conf=confusableTiles(toks);
   const extra=uniq([...conf,...uniq(others).filter(t=>!conf.map(norm).includes(norm(t)))]).slice(0,Math.max(want,conf.length));
   return {type:'build',key:'s'+s.i,label:listen?'Lyssna och bygg meningen':'Översätt till svenska',prompt:listen?null:s.en,listen:listen?s.sv:null,toks,tiles:shuffle([...toks,...extra]),ans:s.sv,say:s.sv,fb:s.en,s}},
 sMc:s=>{const others=shuffle(S.filter(o=>o!==s&&o.c===s.c)).concat(shuffle(S)).filter(o=>o.en!==s.en);
   return mcq({key:'s'+s.i,label:'Vad betyder meningen?',big:null,sentence:s.sv,say:s.sv,opts:shuffle([s.en,...uniq(others.map(o=>o.en)).slice(0,3)]),ans:s.en,s})},
 sDict:s=>({type:'type',key:'s'+s.i,label:'Lyssna och skriv meningen',listen:s.sv,acc:[s.sv],ans:s.sv,fb:s.en,s,long:true}),
 match:ws=>({type:'match',pairs:ws.map(w=>({k:'w'+w.i,a:disp(w),b:enShort(w)})).filter((p,i,arr)=>arr.findIndex(q=>norm(q.b)===norm(p.b))===i)}),
 ex:x=>{if(x.k==='open')return {type:'open',key:'x'+x.i,x,label:x.ti||'Skriv ditt svar',prompt:x.q,model:x.a};
   const acc=uniq([x.a,...(x.acc||[]),blanksOnly(x.a,x.q)].filter(Boolean));
   return {type:'type',key:'x'+x.i,x,label:x.ti,prompt:x.q,ins:x.ins,acc,ans:x.a,fb:x.e,long:x.a.length>24,say:/[åäöa-z]/i.test(x.a)?x.a:null}},
 table:(name)=>{const cfg=TD[name],t=G[name],head=t[0],rows=t.slice(1);
   if(cfg.cloze){const cand=rows.map(r=>{const toks=r[1].replace(/[.!?]$/,'').split(' ');const p=toks.find(x=>PREPS.includes(x.toLowerCase())&&['innanför','utanför','ovanför','nedanför','inför','kring','runt','inom','utom','bland','sedan','vid','av'].includes(x.toLowerCase()))||toks.find(x=>PREPS.includes(x.toLowerCase()));return p?[r,p]:null}).filter(Boolean);
     const [r,p]=pick(cand);const shown=r[1].replace(new RegExp('\\b'+p+'\\b'),'___');const allp=uniq(cand.map(c=>c[1]));
     return mcq({key:null,label:cfg.ti,cloze:shown,sub:esc(r[2]),opts:shuffle([p,...shuffle(allp.filter(x=>x!==p)).slice(0,3)]),ans:p,say:r[1],sayAfter:true,fb:`${r[1]} · ${r[0]}`})}
   const r=pick(rows),hc=pick(cfg.hide);const ans=r[hc];const colvals=uniq(rows.map(x=>x[hc]).filter(v=>v&&v!==ans&&v!=='—'));
   const mask=v=>{let s=v;ans.split(/;\s*/).forEach(p=>{if(p.length>1)s=s.replace(new RegExp('(^|[^A-Za-zÅÄÖåäö])'+p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?=[^A-Za-zÅÄÖåäö]|$)','gi'),'$1___')});return s};
   const showcells=cfg.show;
   const info=showcells.map(c=>`<div><span class="eyebrow">${esc(head[c])}</span><div style="font-size:18px;font-weight:500">${esc(mask(r[c]))}</div></div>`).join('');
   const sayTxt=(cfg.sayCol!=null&&svOnly(r[cfg.sayCol]))?r[cfg.sayCol]:(svOnly(ans)?ans:null);
   return mcq({key:null,label:cfg.ti,html:`<div class="card intro" style="gap:10px">${info}</div><div class="qtitle">Välj rätt: ${esc(head[hc])}</div>`,opts:shuffle([ans,...shuffle(colvals).slice(0,3)]),ans,fb:r.filter(Boolean).join(' · '),say:sayTxt,sayAfter:!!sayTxt})},
};
function gramQ(g,j){const p=g.pr[j],key='g'+g.i+'_'+j;
  if(p.o){const short=p.o.length===2&&p.o.every(o=>o.length<=12);return mcq({key,gx:1,label:g.ti,prompt:p.q,opts:shuffle(p.o),ans:p.a,fb:p.e||'',two:short,say:svOnly(p.a)&&/[a-zåäö]{2}/i.test(p.a)?p.a:null,sayAfter:true})}
  const acc=uniq([p.a,...(p.acc||[]),blanksOnly(p.a,p.q)].filter(Boolean));
  return {type:'type',key,gx:1,label:g.ti,prompt:p.q,acc,ans:p.a,fb:p.e||'',long:p.a.length>24,say:p.a}}
function wordQ(w,level){ // level 0 recognition .. 2 production
  const pool=[];
  if(level===0){pool.push('svEn','enSv');if(w.t==='n')pool.push('gender','gender','nform');if(w.t==='v')pool.push('vform');if(w.ex)pool.push('cloze');if(TTS)pool.push('listen')}
  else if(level===1){pool.push('enSv','typeSv');if(w.t==='n')pool.push('gender','typeNform');if(w.t==='v')pool.push('typeVform','vform');if(w.ex)pool.push('cloze','cloze');if(TTS)pool.push('listen')}
  else{pool.push('typeSv','typeSv');if(w.t==='n')pool.push('typeNform','gender');if(w.t==='v')pool.push('typeVform','typeVform');if(w.ex)pool.push('cloze');if(TTS)pool.push('dict','listen')}
  for(let t=0;t<6;t++){const q=Q[pick(pool)](w);if(q)return q}return Q.svEn(w)}
function keyQ(k,level=2){const t=k[0],i=+k.slice(1);
  if(t==='w')return wordQ(W[i],level);
  if(t==='s'){const s=S[i];return level>=2&&TTS&&Math.random()<.3?Q.build(s,true):Q.build(s,false)}
  if(t==='x')return Q.ex(X[i]);
  if(t==='c')return sfQ(SF[i-1]);
  if(t==='g'){const [gi,j]=k.slice(1).split('_').map(Number);return gramQ(GR[gi],j)}
  if(t==='p')return mkQ(k)}

/* ---------- stations (the metro lines) ---------- */
const chunk=(a,n)=>{const o=[];for(let i=0;i<a.length;i+=n)o.push(a.slice(i,i+n));return o};
const LINES=U.map((u,ui)=>{
  const st=[];
  const wl=chunk(UW[ui],8).map((ws,j)=>({id:`${ui}w${j}`,kind:'words',ws,ti:`Ord ${j+1}`,sub:ws.slice(0,3).map(disp).join(', ')+'…'}));
  const sl=chunk(US[ui],6).map((ss,j)=>({id:`${ui}s${j}`,kind:'sent',ss,ti:`Meningar ${j+1}`,sub:ss[0].sv.slice(0,42)+'…'}));
  const other=[];
  UG[ui].forEach(g=>other.push({id:`${ui}g${g.id}`,kind:'gram',g,ti:g.ti,sub:`Grammatik · regel, exempel och ${g.pr.length} övningar`}));
  Object.entries(TD).filter(([n,c])=>c.u===ui).forEach(([n,c])=>other.push({id:`${ui}t${n}`,kind:'table',tn:n,ti:`Övning: ${c.ti}`,sub:'Snabbövning med 10 frågor'}));
  UR[ui].forEach(r=>other.push({id:`${ui}r${r.i}`,kind:'read',r,ti:r.ti,sub:'Läsning · sammanfattning'}));
  const sets={};UX[ui].forEach(x=>{(sets[x.s]=sets[x.s]||[]).push(x)});
  Object.entries(sets).forEach(([s,xs])=>other.push({id:`${ui}x${s}`,kind:'ex',xs,ti:s==='skriv'?'Skriv':s==='tala'?'Tala':xs[0].k==='open'&&!/^p3[ab]/.test(s)?'Läsfrågor':(xs[0].ti||'Övning').replace(/^[A-J] /,''),sub:s==='skriv'?'Skrivuppgift med modelltext':s==='tala'?'Taluppgift · säg svaret högt':`Övningsboken · ${xs.length} uppgifter`}));
  // interleave: W W S O ...
  const qW=[...wl],qS=[...sl],qO=[...other];
  while(qW.length||qS.length||qO.length){
    if(qW.length)st.push(qW.shift()); if(qW.length)st.push(qW.shift());
    if(qO.length)st.push(qO.shift()); if(qS.length)st.push(qS.shift());
    if(qO.length&&!qW.length)st.push(qO.shift());
  }
  st.push({id:`${ui}c`,kind:'check',ti:'Kapiteltest',sub:'Blandat test för hela kapitlet'});
  st.forEach(s=>s.ui=ui);
  return st;
});
const ALLST=LINES.flat(); const STBY=Object.fromEntries(ALLST.map(s=>[s.id,s]));
function nextStation(){if(P.last&&STBY[P.last]){const line=LINES[STBY[P.last].ui];const i=line.findIndex(s=>s.id===P.last);
  const after=line.slice(i+1).find(s=>!P.done[s.id]);if(after)return after}
  const from=P.start||0;return ALLST.find(s=>s.ui>=from&&!P.done[s.id])||ALLST.find(s=>!P.done[s.id])||ALLST[0]}

function buildStation(st){
  const lv=Math.min(2,P.done[st.id]||0); const qs=[];
  if(st.kind==='words'){const ws=st.ws;
    if(lv===0){const a=ws.slice(0,4),b=ws.slice(4);
      for(const grp of [a,b]){if(!grp.length)continue;grp.forEach(w=>{qs.push(Q.intro(w));qs.push(Q.svEn(w))});if(grp.length>=3)qs.push(Q.match(grp))}
      shuffle(ws).forEach(w=>qs.push(wordQ(w,1)))}
    else{shuffle(ws).forEach(w=>qs.push(wordQ(w,lv)));qs.push(Q.match(shuffle(ws).slice(0,5)));shuffle(ws).forEach(w=>qs.push(wordQ(w,2)))}}
  else if(st.kind==='sent'){st.ss.forEach(s=>qs.push(Q.build(s,false)));shuffle(st.ss).slice(0,3).forEach(s=>qs.push(Q.sMc(s)));if(TTS)shuffle(st.ss).slice(0,3).forEach(s=>qs.push(Q.build(s,true)))}
  else if(st.kind==='gram'){qs.push({type:'gram',g:st.g});st.g.pr.forEach((p,j)=>qs.push(gramQ(st.g,j)))}
  else if(st.kind==='note'){qs.push({type:'note',l:st.l});const tn=Object.entries(TD).find(([n,c])=>c.u===st.ui);}
  else if(st.kind==='table'){for(let i=0;i<10;i++)qs.push(Q.table(st.tn))}
  else if(st.kind==='read'){qs.push({type:'read',r:st.r});const txt=norm(st.r.sv.join(' '));
    const hits=shuffle(UW[st.ui].filter(w=>txt.includes(norm(w.w))&&w.w.length>3)).slice(0,6);hits.forEach(w=>qs.push(Math.random()<.5?Q.svEn(w):Q.enSv(w)));
    const os=UX[st.ui].filter(x=>x.k==='open').slice(0,0);os.forEach(x=>qs.push(Q.ex(x)))}
  else if(st.kind==='ex'){st.xs.forEach(x=>qs.push(Q.ex(x)))}
  else if(st.kind==='check'){const ws=shuffle(UW[st.ui]).slice(0,10);ws.forEach(w=>qs.push(wordQ(w,2)));
    shuffle(US[st.ui]).slice(0,3).forEach(s=>qs.push(Q.build(s,false)));
    shuffle(UX[st.ui].filter(x=>x.k!=='open')).slice(0,4).forEach(x=>qs.push(Q.ex(x)))}
  return qs.filter(Boolean);
}

/* ---------- views ---------- */
let TAB='home', SES=null, libState={seg:'ord',q:'',t:'all',u:-1,open:-1};
try{const t=sessionStorage.getItem('sfi-tab');if(t)TAB=t}catch(e){}
const root=$('#app');
function render(){
  if(SES)return;ORIG.forEach((v,n)=>{if(!n.isConnected)ORIG.delete(n)});
  root.innerHTML=`<div class="apphead">${topbarHTML()}</div>${dtopHTML()}<main class="view" id="view"></main>${navHTML()}`;
  {const s=$('#settings');if(s)s.onclick=openSettings;const ib=$('#inst');if(ib)ib.onclick=doInstall;bindLang()};
  $('#sbNews').onclick=()=>openNews();$('#sbWrite').onclick=()=>openWriter();$('#sbSet').onclick=openSettings;{const f=$('#dfind');if(f)f.onclick=openFind;const di=$('.dtop #inst');if(di)di.onclick=doInstall}
  const v=$('#view');
  ({home:vHome,lines:vLines,practice:vPractice,test:vTest,sv:vSverige,lib:vLib,prog:vProg,np:vNP,vn:vVN}[TAB]||vHome)(v);
}
root.addEventListener('click',e=>{const t=e.target.closest('[data-tab]');if(t){TAB=t.dataset.tab;try{sessionStorage.setItem('sfi-tab',TAB)}catch(_){};render();$('#view').scrollTop=0}});
function topbar(){return ''}
/* ---------- v3 shell: grouped navy sidebar + desktop top bar ---------- */
const MOBT=['np','home','lines','practice','test','sv','lib'];
const pName=()=>(P.name||'').trim();
const initials=()=>{const n=pName();return n?n.split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase():'Du'};
function navHTML(){
  const G=[['Plugga',[['np','Provet 29/1',I.trophy],['vn','Verb och ord',I.verb],['home','Idag',I.home],['lines','Kapitel',I.lines],['lib','Ordbok',I.book]]],
           ['Öva',[['practice','Öva',I.practice],['#write','Skriva',I.pen],['test','Prov',I.test]]],
           ['Utforska',[['#news','Nyheter',I.radio],['sv','Sverige',FLAG],['prog','Framsteg',I.chart]]]];
  const btn=([k,n,ic])=>k[0]==='#'?`<button class="tab dsk" id="${k==='#news'?'sbNews':'sbWrite'}"><span class="tico">${ic}</span><span>${n}</span></button>`
    :`<button class="tab ${MOBT.includes(k)?'':'dsk'}" data-tab="${k}" ${TAB===k?'aria-current="page"':''}><span class="tico">${ic}</span><span>${n}</span></button>`;
  const mob=['home','lines','practice','test','sv','lib'];
  return `<nav class="tabs" aria-label="Huvudmeny"><div class="sbrand dsk" aria-label="SFI Kompis">${LOGO()}<span class="sbt"><b>Kompis</b><small>SFI · KURS D</small></span></div>
   ${G.map(([g,items])=>`<div class="ngrp dsk">${g}</div>${items.map(btn).join('')}`).join('')}
   <button class="sbme dsk" id="sbSet"><span class="av">${esc(initials())}</span><span class="sbn"><b>${esc(pName()||'Ditt namn')}</b><small>Inställningar</small></span>${I.gear}</button></nav>`}
const SVD=['Söndag','Måndag','Tisdag','Onsdag','Torsdag','Fredag','Lördag'],SVM=['januari','februari','mars','april','maj','juni','juli','augusti','september','oktober','november','december'];
function todayStr(){const t=new Date();return `${SVD[t.getDay()]} ${t.getDate()} ${SVM[t.getMonth()]}`}
const GMIN=()=>P.gmin||20;
const minsToday=()=>Math.floor(((P.secs||{})[DAY()]||0)/60);
function ringSVG(pct){const r=8,c=2*Math.PI*r;return `<svg class="ring" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="${r}" fill="none" stroke="var(--line)" stroke-width="3"/><circle cx="11" cy="11" r="${r}" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-Math.min(1,pct))}" transform="rotate(-90 11 11)"/></svg>`}
function minPillHTML(){const m=minsToday();return `<span class="pill" id="minpill" title="Studietid i dag">${ringSVG(m/GMIN())}<b>${m} / ${GMIN()} min</b></span>`}
const TTL={vn:['Verb och substantiv','Reglerna och orden som räcker långt'],np:['Provet 29 januari','Nationella provet, sfi kurs D'],lines:['Kapitel','Följ kursboken, lektion för lektion'],practice:['Öva','Ord, meningar, verb och hörförståelse'],test:['Prov','Förbered dig för nationella provet'],sv:['Sverige i fokus','Lite fakta varje dag, testa dig när du vill'],lib:['Ordbok','Alla ord och meningar i kursen'],prog:['Framsteg','Din vecka, dina märken och hur redo du är']};
function dtopHTML(){const sk=streakNow();const t=TTL[TAB];
  return `<header class="dtop dsk"><div class="dtt">${t?`<h1>${t[0]}</h1><span>${t[1]}</span>`:`<h1>${pName()?`${greet()}, ${esc(pName())}!`:`${greet()}!`}</h1><span>${todayStr()}</span>`}</div>
   <div class="dtr"><button class="pill" id="dfind" title="Sök i ordboken (/)">${I.search}<b>Sök</b><kbd>/</kbd></button>
   <span class="pill ${sk?'':'off'}" title="Dagar i rad">${I.fire}<b>${sk} ${sk===1?'dag':'dagar'} i rad</b></span>${minPillHTML()}${ctlHTML()}${installBtn()}</div></header>`}
/* study time: counts while you are active on the page (or audio is playing) */
let LACT=Date.now();['pointerdown','keydown','wheel','touchstart'].forEach(ev=>addEventListener(ev,()=>{LACT=Date.now()},{passive:true,capture:true}));
setInterval(()=>{if(document.hidden)return;if(Date.now()-LACT>90000&&!(typeof playing==='function'&&playing()))return;
  const d=DAY();P.secs=P.secs||{};const before=minsToday();P.secs[d]=(P.secs[d]||0)+15;try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}
  if(minsToday()!==before){const m=$('#minpill');if(m)m.outerHTML=minPillHTML();const pm=$('#planmin');if(pm)pm.textContent=minsToday()+' av '+GMIN()+' min i dag'}},15000);

const DESK=()=>{try{return matchMedia('(min-width:1024px)').matches}catch(e){return false}};
function railHTML(){const d=DAY(),today=P.days[d]||0,sk=streakNow(),pct=Math.min(1,today/P.goal);
  return `<div class="rstats"><span class="stat fire ${sk?'':'off'}" title="Dagar i rad">${I.fire}${sk}</span><span class="stat xp" title="XP totalt">${I.bolt}${P.xp}</span>${ctlHTML()}${canInstall()?`<button class="instbtn" id="rinst">${I.download}<span class="ls">Installera</span></button>`:''}</div>
  <section class="card today rgoal"><div class="trow"><div><span class="lab">Dagens mål</span><b>${today} av ${P.goal} XP</b></div>${mooseHTML(today>=P.goal?'cheer':'happy','mz xs')}</div><div class="pbar"><i style="width:${pct*100}%"></i></div>${weekHTML()}<div class="tmeta">${learnedCount()} ord sitter · ${Object.keys(P.done).length} av ${ALLST.length} lektioner klara</div></section>
  ${examHTML()||`<button class="card countdown setexam" id="rexam"><div class="cd">${I.cal}</div><div class="rt"><b>Datum för nationella provet</b><span>Lägg in datumet så räknar appen ut takten</span></div></button>`}
  ${readyHTML()}
  <p class="foot rfoot"><button class="linkbtn" id="rkeys">Kortkommandon</button><button class="linkbtn" id="rabout">Om appen</button></p>`}
function bindRail(){const r=$('#rail');if(!r)return;const g=(id,f)=>{const el=$('#'+id,r);if(el)el.onclick=f};
  g('rexam',openSettings);g('rabout',openAbout);g('rkeys',openKeys);g('rinst',doInstall)}
function openFind(){if(TAB!=='lib'){TAB='lib';try{sessionStorage.setItem('sfi-tab',TAB)}catch(_){};render()}setTimeout(()=>{const q=$('#q');if(q){q.focus();q.select&&q.select()}},30)}
function openKeys(){sheet(`<div class="row"><h2>Kortkommandon</h2><button class="iconbtn" data-close aria-label="Stäng">${I.x}</button></div>
  <ul class="keylist">${[['1 – 4 eller A – D','Välj ett svar'],['Enter','Kolla svaret, fortsätt'],['R','Försök igen efter fel svar'],['Mellanslag','Lyssna igen, vänd kortet, spela eller pausa'],['1 – 4 på kort','Igen, Svårt, Bra, Lätt'],['Esc','Stäng lektionen eller rutan'],['/','Sök i Ordboken']].map(([k,t])=>`<li><kbd>${k}</kbd><span>${t}</span></li>`).join('')}</ul>
  <button class="btn block" data-close>Okej</button>`,(p,close)=>$$('[data-close]',p).forEach(b=>b.onclick=close))}
/* keyboard control (MacBook) */
document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&(e.key==='k'||e.key==='K')&&!SES){e.preventDefault();openFind();return}
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  const tg=e.target,typing=tg&&(/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)||tg.isContentEditable);
  const sh=$('.sheet');
  if(e.key==='Escape'){if(sh){sh.remove();e.preventDefault();return}if(SES){const q=$('#quit');if(q){q.click();e.preventDefault()}}return}
  if(sh||typing)return;
  const vis=el=>el&&!el.disabled&&el.getClientRects().length>0;
  const hit=el=>{if(vis(el)){e.preventDefault();el.click();return true}return false};
  if((e.key==='r'||e.key==='R')&&hit($('#again')))return;
  if(e.key==='Enter'){for(const q of ['#cont','#chk','#next','#flip','#popgo','#passGo'])if(hit($(q)))return;return}
  if(!SES){if(e.key==='/'){e.preventDefault();openFind()}return}
  if(e.key===' '){for(const q of ['#flip','#pp','#play','.stage .spk:not(.slow)','.stage [data-say]','#foot .spk'])if(hit($(q)))return;return}
  const k=e.key.toLowerCase();let n='123456789'.indexOf(k);if(n<0)n='abcd'.indexOf(k);if(n<0)return;
  const rate=$$('#foot .rate [data-r]');if(rate.length){hit(rate[n]);return}
  const opts=$$('.stage .opt:not([disabled])');if(opts.length){hit(opts[n]);return}
  if(/\d/.test(k)){const tiles=$$('#bank .tile:not(.used)');if(tiles.length)hit(tiles[n])}
});
function topbarHTML(){const sk=streakNow();return `<header class="top"><div class="brand" aria-label="SFI Kompis">${LOGO()}<b>Kompis</b></div>
  <div class="stats"><span class="stat fire ${sk?'':'off'}" title="Dagar i rad">${I.fire}${sk}</span><span class="stat xp" title="XP totalt">${I.bolt}${P.xp>9999?Math.round(P.xp/1000)+'k':P.xp}</span></div>
  <div class="topr">${ctlHTML()}${installBtn()}<button class="iconbtn" id="settings" aria-label="Inställningar">${I.gear}</button></div></header>`}
const CHEV='<svg class="rchev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';
/* one list-row component for every menu in the app */
function rowHTML({icon,label,color,title,sub,attrs='',right=''}){
  return `<button class="lrow" ${attrs} style="--rc:${color||'var(--accent)'}"><span class="ri">${icon?icon:`<b>${esc(label)}</b>`}</span><span class="rt"><b>${esc(title)}</b>${sub?`<span>${esc(sub)}</span>`:''}</span>${right}${CHEV}</button>`}
const listHTML=rows=>`<div class="card list">${rows.join('')}</div>`;
const headHTML=(t,sub)=>`<div class="sect"><h2>${esc(t)}</h2>${sub?`<span>${esc(sub)}</span>`:''}</div>`;
function greet(){const h=new Date().getHours();return h>=5&&h<10?'God morgon':h>=10&&h<18?'Hej igen':'God kväll'}

/* ---------- install as a web app (public site only) ---------- */
let DEFER=null;
const STANDALONE=()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}};
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();DEFER=e;if(!SES)render()});
window.addEventListener('appinstalled',()=>{DEFER=null;toast('SFI Kompis finns nu på din hemskärm');if(!SES)render()});
const canInstall=()=>!!window.SFI_PUBLIC&&!STANDALONE()&&(!!DEFER||IOS);
function installBtn(){return canInstall()?`<button class="instbtn" id="inst" aria-label="Ladda ner appen">${I.download}<span class="ls">Appen</span></button>`:''}
async function doInstall(){
  if(DEFER){const e=DEFER;DEFER=null;e.prompt();try{await e.userChoice}catch(_){};render();return}
  sheet(`<div class="row"><h2>Ladda ner appen</h2><button class="iconbtn" data-close aria-label="Stäng">${I.x}</button></div>
   <ol class="steps"><li>Tryck på Dela-knappen ${I.share.replace('<svg','<svg class="inl"')} ${/CriOS/.test(navigator.userAgent)?'uppe till höger i adressfältet i Chrome':/FxiOS/.test(navigator.userAgent)?'i menyn i Firefox':/EdgiOS/.test(navigator.userAgent)?'i menyn i Edge':'längst ner i Safari'}.</li><li>Välj <b>Lägg till på hemskärmen</b>.</li><li>Tryck på <b>Lägg till</b>. SFI Kompis finns nu bland dina appar och fungerar även utan nät.</li></ol>
   <button class="btn block" data-close>Okej</button>`,(p,close)=>p.querySelectorAll('[data-close]').forEach(b=>b.onclick=close))}
/* ---------- dagens mening: one everyday sentence a day ---------- */
const DM_POOL=S.filter(s=>{const n=s.sv.split(/\s+/).length;return n>=4&&n<=10&&!/[;:()]/.test(s.sv)});
function dagensMening(){const d=DAY();return DM_POOL[(d*7919+13)%DM_POOL.length]}
function startDaily(){const s=dagensMening();
  runSession({title:'Dagens mening',lc:'var(--accent)',daily:true,qs:[{type:'say',s,label:'Lyssna och säg meningen högt',key:null},Q.build(s,false),Q.sDict(s)].filter(Boolean)})}
function weekHTML(){const d=DAY();const days=[...Array(7)].map((_,i)=>d-6+i);const max=Math.max(P.goal,...days.map(x=>P.days[x]||0));
  const wd=['sön','mån','tis','ons','tor','fre','lör'];
  return `<div class="week">${days.map(x=>{const v=P.days[x]||0;const dt=new Date((x)*86400000);return `<div><i class="${v>=P.goal?'goal':''}" style="height:${Math.max(4,v/max*100)}%"></i><span class="${x===d?'tod':''}">${wd[dt.getUTCDay()]}</span></div>`}).join('')}</div>`}
const KICON={words:'book',sent:'chat',gram:'bulb',table:'bolt',read:'read',ex:'pen',check:'trophy',note:'bulb'};
const kindIcon=k=>I[KICON[k]||'star'];
const KNAME={words:'Nya ord',sent:'Meningar',gram:'Grammatik',table:'Snabbövning',read:'Läsning',ex:'Övningsboken',check:'Kapiteltest',note:'Grammatik'};
let PASSK=null,WELC=0;
function passState(){const d=DAY();if(!P.pass||P.pass.d!==d)P.pass={d,done:{}};return P.pass}
function markPass(k){if(!k)return;const ps=passState();if(ps.done[k])return;ps.done[k]=1;
  const st=passSteps();if(st.every(x=>x.done)&&!ps.bonus){ps.bonus=1;addXP(20);setTimeout(()=>{toast('Dagens pass är klart! +20 XP');confetti()},300)}save()}
function passSteps(){const ps=passState(),due=dueKeys().length,nx=nextStation();
  const st=[
   {k:'rep',ti:'Repetera',sub:due?`${Math.min(due,15)} kort väntar`:'Lär dig nya ord',ic:I.redo,go:()=>{PASSK='rep';startReview()}},
   {k:'les',ti:'Nästa lektion',sub:nx.ti+' · '+U[nx.ui].n,ic:kindIcon(nx.kind),go:()=>{PASSK='les';startStation(nx)}},
   {k:'lys',ti:'Lyssna på nyheter',sub:'Klartext eller Radio Sweden på lätt svenska',ic:I.ear,go:()=>openNews()},
   {k:'sif',ti:'Dagens fakta',sub:'Lär dig fakta om Sverige',ic:FLAG,go:()=>{const c=$('#sfc');if(c)c.scrollIntoView({behavior:'smooth',block:'start'})}}];
  st.forEach(x=>x.done=!!ps.done[x.k]);if(SF.length&&sfDone())st[3].done=true;return st}
function passHTML(){const st=passSteps(),n=st.filter(x=>x.done).length,nxt=st.find(x=>!x.done),nx=nextStation();
  return `<section class="card pass" id="pass">${sceneHTML(nx.ui)}<div class="pin"><div class="phead"><div><h2>Dagens pass</h2><span class="pmeta">${n===st.length?'Allt klart i dag':`ca 20 minuter · ${n} av ${st.length} klara`}</span></div>${mooseHTML(n===st.length?'cheer':'happy','mz xs')}</div>
   <ol class="psteps">${st.map((x,i)=>`<li><button class="pstep ${x.done?'done':x===nxt?'next':''}" data-ps="${i}"><span class="pc">${x.done?I.ok:x===nxt?x.ic:`<b style="font-size:14px">${i+1}</b>`}</span><span class="pt"><b>${esc(x.ti)}</b><span>${esc(x.sub)}</span></span></button></li>`).join('')}</ol>
   ${nxt?`<button class="btn white block" id="passGo">${n?'Fortsätt':'Starta dagens pass'}</button>`:`<div class="pdone">${I.ok} Bra jobbat! Vill du göra mer? Välj en lektion under Kapitel.</div>`}</div></section>`}
function bindPass(v){const st=passSteps();$$('[data-ps]',v).forEach(b=>b.onclick=()=>st[+b.dataset.ps].go());const g=$('#passGo',v);if(g)g.onclick=()=>{const x=st.find(y=>!y.done);x&&x.go()}}
function examHTML(){if(!P.exam)return '';const days=Math.ceil((new Date(P.exam+'T09:00')-Date.now())/86400000);if(isNaN(days)||days<0)return '';
  const left=ALLST.filter(s=>!P.done[s.id]).length;const per=days>0?Math.ceil(left/days):left;
  return `<section class="card countdown"><div class="cd"><b>${days}</b><small>${days===1?'dag':'dagar'}</small></div><div class="rt"><b>${days===0?'Provdag i dag. Lycka till!':'Kvar till provet'}</b><span>${left?`${left} lektioner kvar · ungefär ${per} om dagen`:'Alla lektioner är klara. Repetera och gör övningsprov.'}</span></div></section>`}
const KMIN={words:8,sent:8,gram:10,table:5,read:12,ex:10,check:15,note:5};
function heroHTML(){const nx=nextStation(),u=U[nx.ui],c=P.done[nx.id]||0;
  return `<section class="hero" id="hero"><div class="htxt"><span class="eyebrow hey">Dagens lektion</span><h2 class="hti">${esc(u.n)}</h2>
   <div class="hmeta"><span>${I.openbook}<span>${esc(u.lab)}</span></span><i>•</i><span><span>${esc(nx.ti)}</span></span><i>•</i><span>${I.clock}<span>ca ${KMIN[nx.kind]||10} min</span></span></div>
   <button class="btn sun hgo" id="heroGo">${I.play}<span>${c?'Fortsätt':'Starta lektion'}</span></button></div>
   <div class="himg" aria-hidden="true"></div></section>`}
function tileHTML(id,ic,tone,ti,sub){return `<button class="qtile" id="${id}" style="--tt:${tone}"><span class="tic">${ic}</span><span class="ttx"><b>${ti}</b><span>${sub}</span></span></button>`}
function planHTML(){const st=passSteps(),n=st.filter(x=>x.done).length,nxt=st.find(x=>!x.done),nx=nextStation();
  const mins={rep:5,les:KMIN[nx.kind]||10,lys:5,sif:3};
  let days=null;if(P.exam){const d=Math.ceil((new Date(P.exam+'T09:00')-Date.now())/86400000);if(!isNaN(d)&&d>=0)days=d}
  const meta=[days!==null?(days===0?'Provdag i dag':`${days} ${days===1?'dag':'dagar'} kvar till provet`):null,U[nx.ui].lab,`${n} av ${st.length} klara`].filter(Boolean);
  return `<section class="card plan" id="pass"><div class="plh"><h2>Din plan idag</h2><button class="linkbtn" id="plGoal">Ändra mål</button></div>
   <p class="plm">${meta.map(x=>`<span>${esc(x)}</span>`).join('<i>·</i>')}</p>
   <div class="pbar"><i style="width:${n/st.length*100}%"></i></div>
   <ol class="plist">${st.map((x,i)=>`<li><button class="prow ${x.done?'done':x===nxt?'next':''}" data-ps="${i}"><span class="pic">${x.done?I.ok:x.ic}</span><span class="pt"><b>${esc(x.ti)}</b><span>${esc(x.sub)}</span></span><span class="pmin">${x.done?'Klart':`${mins[x.k]} min`}</span></button></li>`).join('')}</ol>
   ${nxt?`<button class="btn block" id="passGo">${n?'Fortsätt':'Starta dagens pass'}</button>`:`<div class="pdone">${I.ok}<span>Dagens pass är klart. Snyggt jobbat!</span></div>`}
   <p class="plt" id="planmin">${minsToday()} av ${GMIN()} min i dag</p></section>`}
function dmHTML(){const d=DAY(),s=dagensMening(),dmDone=P.dm===d;
  return `<section class="card dm"><div class="dmhead"><span class="lab">Dagens mening</span>${dmDone?`<span class="chip okc">${I.ok}Klar i dag</span>`:''}</div>
    <div class="say dmsay"><p class="dmsv">${esc(s.sv)}</p>${spkBtn(s.sv)}</div>
    <p class="dmen" id="dmen" hidden>${esc(s.en)}</p>
    <div class="dmrow"><button class="linkbtn" id="dmShow">Visa översättning</button><button class="btn ${dmDone?'ghost':''}" id="dmGo">${dmDone?'Öva igen':'Öva meningen'}</button></div></section>`}
function vHome(v){
  sfView=null;
  const due=dueKeys().length,mist=mistakeKeys().length,sk=streakNow();
  v.innerHTML=`<div class="stack home3">
  <div class="mob mgreet"><h1>${pName()?`${greet()}, ${esc(pName())}!`:`${greet()}!`}</h1><span>${todayStr()}</span></div>
  ${P.go?'':`<section class="card startcard" id="startc"><div class="sch"><div><h2>Starta din resa</h2><span>Tre snabba frågor, sedan är appen anpassad efter dig.</span></div></div>
    <label class="lab" for="gname">Vad heter du?</label><input type="text" id="gname" value="${esc(pName())}" placeholder="Ditt förnamn" autocomplete="given-name">
    <label class="lab" for="gstart">Vilket kapitel läser du nu?</label><select class="xsel" id="gstart">${U.map((u,i)=>`<option value="${i}" ${(P.start||0)===i?'selected':''}>${esc(u.lab)} · ${esc(u.n)}</option>`).join('')}</select>
    <label class="lab" for="gexam">När skriver du nationella provet? (valfritt)</label><input type="date" id="gexam" value="${esc(P.exam||'')}">
    <button class="btn block" id="ggo">Spara och börja</button></section>`}
  ${npHomeHTML()}${heroHTML()}
  <div class="tiles">
   ${tileHTML('goReview',I.redo,'var(--t1)','Repetera',due?`${Math.min(due,99)} kort väntar`:'Nya ord väntar')}
   ${tileHTML('goMist',I.x,'var(--t2)','Mina fel',mist?`${mist} att öva igen`:'Inga fel just nu')}
   ${tileHTML('goNews',I.radio,'var(--t3)','Nyheter','Lätt svenska i dag')}
   ${tileHTML('goExam',I.test,'var(--t4)','Provträning','Övningsprov')}
  </div>
  <div class="hgrid"><div class="hcol">${planHTML()}${dmHTML()}</div><div class="hcol">${SF.length?sfCardHTML():''}</div></div>
  <p class="foot homefoot"><span class="sync ${syncOn?'on':''}"><i></i>${syncOn?'Synkas mellan dina enheter':'Sparas på den här enheten'}</span><span class="mob"><button class="linkbtn" data-tab="prog">Framsteg</button></span><button class="linkbtn" id="about">Om appen</button></p>
  </div>`;
  bindPass(v);bindNP(v);
  {const g=$('#ggo',v);if(g)g.onclick=()=>{const nm=$('#gname').value.trim();if(nm)P.name=nm;P.start=+$('#gstart').value;P.last=null;const d=$('#gexam').value;if(d)P.exam=d;P.go=1;save();render();toast('Klart! Dagens lektion är från ditt kapitel.')}}
  $('#heroGo').onclick=()=>{PASSK='les';startStation(nextStation())};
  $('#goReview').onclick=()=>{PASSK='rep';startReview()};
  $('#goMist').onclick=()=>startMistakes();
  $('#goNews').onclick=()=>openNews();
  $('#goExam').onclick=()=>{TAB='test';try{sessionStorage.setItem('sfi-tab',TAB)}catch(_){};render()};
  $('#plGoal').onclick=openSettings;
  $('#dmShow').onclick=()=>{const e=$('#dmen');e.hidden=!e.hidden;$('#dmShow').textContent=e.hidden?'Visa översättning':'Dölj översättning'};
  $('#dmGo').onclick=startDaily;
  bindSfCard();
  $('#about').onclick=openAbout;
  if(!P.v2&&!WELC){WELC=1;setTimeout(()=>{if(!SES&&TAB==='home'&&!$('.sheet'))openWelcome()},400)}
}
function weekMinHTML(){const d=DAY();const days=[...Array(7)].map((_,i)=>d-6+i),sec=P.secs||{};const g=GMIN();const max=Math.max(g,...days.map(x=>(sec[x]||0)/60));
  const wd=['sön','mån','tis','ons','tor','fre','lör'];
  return `<div class="week">${days.map(x=>{const m=(sec[x]||0)/60;const dt=new Date(x*86400000);return `<div title="${Math.floor(m)} min"><i class="${m>=g?'goal':''}" style="height:${Math.max(4,m/max*100)}%"></i><span class="${x===d?'tod':''}">${wd[dt.getUTCDay()]}</span></div>`}).join('')}</div>`}
function vProg(v){const sk=streakNow(),m=minsToday(),sec=P.secs||{};const wk=[...Array(7)].reduce((a,_,i)=>a+(sec[DAY()-i]||0),0);
  v.innerHTML=`<div class="stack">
   <div class="pgrid">
    <section class="card kstat"><span class="lab">I dag</span><b>${m} min</b><span>av ${GMIN()} min</span></section>
    <section class="card kstat"><span class="lab">Den här veckan</span><b>${Math.round(wk/60)} min</b><span>senaste 7 dagarna</span></section>
    <section class="card kstat"><span class="lab">Dagar i rad</span><b>${sk}</b><span>${sk===1?'dag':'dagar'}</span></section>
    <section class="card kstat"><span class="lab">Ord som sitter</span><b>${learnedCount()}</b><span>${Object.keys(P.done).length} av ${ALLST.length} lektioner klara</span></section>
   </div>
   <section class="card today"><div class="trow"><div><span class="lab">Studietid</span><b>${m} av ${GMIN()} min i dag</b></div><button class="linkbtn" id="pgGoal">Ändra mål</button></div>${weekMinHTML()}</section>
   ${examHTML()||`<button class="card countdown setexam" id="pgExam"><div class="cd">${I.cal}</div><div class="rt"><b>Datum för nationella provet</b><span>Lägg in datumet så räknar appen ut takten</span></div></button>`}
   ${readyHTML()}
   ${badgesHTML()}
  </div>`;
  {const g=$('#pgGoal',v);if(g)g.onclick=openSettings;const e=$('#pgExam',v);if(e)e.onclick=openSettings}
  if(typeof bindReady==='function')bindReady(v);
}
function crownsHTML(n){return `<span class="crowns" aria-label="${n} av 3 kronor">${[0,1,2].map(i=>`<span class="${i<n?'':'off'}">${I.crown}</span>`).join('')}</span>`}
let openUnit=null;
const ZZ=[0,52,78,52,0,-52,-78,-52];
function vLines(v){
  const nx=nextStation(); if(openUnit===null)openUnit=nx.ui;
  let h=`<div class="stack">`;
  [1,2,3].forEach(p=>{h+=`<div class="delhead">Del ${p} · kapitel ${p===1?'1–3':p===2?'4–7':'8–9'}</div>`;
    U.forEach((u,ui)=>{if(u.p!==p)return;const line=LINES[ui];const dn=line.filter(s=>P.done[s.id]).length;
      h+=`<section class="unit ${openUnit===ui?'open':''}" style="--uc:${u.lc}"><button class="uband" data-unit="${ui}" aria-expanded="${openUnit===ui}"><span class="uic"><b>${u.code}</b></span><span class="ut"><small>${esc(u.lab)}</small><b>${esc(u.n)}</b><span>${dn} av ${line.length} lektioner · ${UW[ui].length} ord</span><span class="upbar"><i style="width:${dn/line.length*100}%"></i></span></span><span class="uchev">${I.chev}</span></button>`;
      if(openUnit===ui){h+=sceneHTML(ui,'banner ubanner')+`<ol class="path">`+line.map((s,j)=>{const c=P.done[s.id]||0;const here=s===nx;
        return `<li class="pnode ${here?'here':''}" style="--dx:${ZZ[j%ZZ.length]}px">${here?'<span class="start">Start</span>':''}<button class="node ${c?'done':here?'':'todo'} ${s.kind==='check'?'check':''}" data-st="${s.id}" aria-label="${esc(s.ti)}">${kindIcon(s.kind)}</button>${c?`<span class="ncrowns">${[0,1,2].map(i=>`<span class="${i<c?'':'off'}">${I.crown}</span>`).join('')}</span>`:''}</li>`}).join('')+`</ol>`}
      h+=`</section>`})});
  v.innerHTML=h+`</div>`;
  $$('[data-unit]',v).forEach(b=>b.onclick=()=>{const ui=+b.dataset.unit;openUnit=openUnit===ui?-1:ui;vLines(v);const el=$(`[data-unit="${ui}"]`,v);el&&el.scrollIntoView({block:'start'})});
  $$('[data-st]',v).forEach(b=>b.onclick=()=>{const st=STBY[b.dataset.st];const li=b.closest('.pnode');const open=$('.ppopli',v);const was=open&&open.previousElementSibling===li;if(open)open.remove();if(was)return;
    const c=P.done[st.id]||0;const pop=document.createElement('li');pop.className='ppopli';pop.style.listStyle='none';pop.style.width='100%';pop.style.display='flex';pop.style.justifyContent='center';
    pop.innerHTML=`<div class="ppop" style="--uc:${U[st.ui].lc}"><span class="eyebrow" style="color:#fff;opacity:.85">${esc(KNAME[st.kind]||'')}${c?` · ${c} av 3 kronor`:''}</span><b>${esc(st.ti)}</b><span>${esc(st.sub)}</span><button class="btn block" id="popgo">${c>=3?'Öva igen +XP':c?'Fortsätt +XP':'Starta +XP'}</button></div>`;
    li.after(pop);$('#popgo',pop).onclick=()=>startStation(st);pop.scrollIntoView({behavior:'smooth',block:'nearest'})});
  const here=$('.pnode.here',v);if(here)setTimeout(()=>here.scrollIntoView({block:'center'}),30);
}
function vPractice(v){
  const modes=[
   ['fc','Kortlek','Vänd kort och sortera',I.cards,'var(--l2)'],
   ['mem','Memory',P.best.mem?`Rekord ${P.best.mem} drag`:'Para ihop orden',I.grid,'var(--l4)'],
   ['build','Meningsbygget','Bygg meningar',I.build,'var(--l0)'],
   ['dict','Lyssna och skriv','Diktamen',I.ear,'var(--l1)'],
   ['verb','Verbgymmet','Verbformer',I.verb,'var(--l5)'],
   ['blitz','En eller ett?',P.best.blitz?`Rekord ${P.best.blitz}`:'60 sekunder',I.bolt,'var(--l3)'],
  ];
  const sets=Object.entries(groupBy(X.filter(x=>!x.s.startsWith('test')),x=>x.s));
  const nw=Object.values(P.news||{}).filter(x=>x.done).length,wr=Object.values(P.wr||{}).filter(x=>x.done).length;
  v.innerHTML=`<div class="stack">${headHTML('Riktig svenska','Lyssna, läs och skriv')}
   ${listHTML([rowHTML({icon:I.radio,color:'var(--l7)',title:'Nyheter på lätt svenska',sub:nw?`${nw} avsnitt lyssnade · nya varje vardag`:'Sveriges Radio, SVT och 8 Sidor',attrs:'id="goNews"'}),
     rowHTML({icon:I.pen,color:'var(--l9)',title:'Skrivverkstad',sub:wr?`${wr} texter klara · mallar, fraser och kontroll`:'Mallar, fraser och kontroll av din text',attrs:'id="goWrite"'}),
     rowHTML({icon:I.verb,color:'var(--l5)',title:'Verb och substantiv',sub:'Regler, 100 verb och 120 substantiv',attrs:'data-np="vn"'})])}
   ${headHTML('Spel')}
   <div class="grid2">${modes.map(m=>`<button class="card mode" data-mode="${m[0]}" style="--rc:${m[4]}"><span class="mi">${m[3]}</span><b>${esc(m[1])}</b><span>${esc(m[2])}</span></button>`).join('')}</div>
   ${headHTML('Övningsboken','Från studieguiden')}
   ${listHTML(sets.map(([s,xs])=>rowHTML({label:s.startsWith('p1')?'D1':'D2',color:xs[0].u>=0?U[xs[0].u].lc:'var(--l8)',title:setName(s,xs),sub:`${xs.length} uppgifter · ${xs.filter(x=>srs('x'+x.i)&&srs('x'+x.i)[0]>=2).length} klara`,attrs:`data-set="${s}"`})))}
  </div>`;
  $('#goNews').onclick=()=>openNews();$('#goWrite').onclick=()=>openWriter();$('[data-np="vn"]',v).onclick=()=>npGo('vn');
  $$('[data-mode]',v).forEach(b=>b.onclick=()=>pickSource(b.dataset.mode));
  $$('[data-set]',v).forEach(b=>b.onclick=()=>{const xs=X.filter(x=>x.s===b.dataset.set);runSession({title:setName(b.dataset.set,xs),lc:xs[0].u>=0?U[xs[0].u].lc:'var(--l8)',qs:xs.map(Q.ex)})});
}
function groupBy(a,f){const o={};a.forEach(x=>{(o[f(x)]=o[f(x)]||[]).push(x)});return o}
function setName(s,xs){const t=xs[0].ti||'';const map={p1I:'Läsfrågor, kapitel 1–3',p2R:'Läsfrågor, kapitel 4–7',p3R:'Läsfrågor, kapitel 8',p3R2:'Läsfrågor, kapitel 9',skriv:'Skrivuppgifter, alla kapitel',tala:'Taluppgifter, alla kapitel'};return map[s]||(s.startsWith('p1')?t.replace(/^[A-J] /,''):t)||s}
let MKV=0;try{MKV=+(sessionStorage.getItem('sfi-mkv')||0)}catch(e){}
function vTest(v){
  const last=k=>P.tests[k]?` · senast ${P.tests[k][0]} av ${P.tests[k][1]}`:'';
  const T_=[['test1','Slutprov del 1','Kapitel 1–3 · 20 uppgifter','20','var(--l0)'],['test2','Slutprov del 2','Kapitel 4–7 · 40 uppgifter','40','var(--l4)'],['test3','Slutprov del 3','Kapitel 8–9 · 20 uppgifter','20','var(--l9)'],['mix','Snabbprov','20 blandade uppgifter','20','var(--l2)'],['words','Ordprov','25 ord att skriva','25','var(--l1)']];
  const m=MK[MKV]||MK[0];
  const PR=[['lasa','Läsa A och B','Annonser, tabeller, e-post, artiklar, insändare · ca 90 min',I.book,'var(--l0)'],['hora','Höra','4 inspelningar, lyssna högst två gånger · ca 35 min',I.ear,'var(--l4)'],['skriva','Skriva','1 informell och 1 formell text · 90 min',I.pen,'var(--l9)'],['tala','Tala','Enskild uppgift och samtal i par · ca 15 min',I.spk,'var(--l2)']];
  v.innerHTML=`<div class="stack"><div class="mob">${readyHTML()}</div>${headHTML('Nationella provet','Samma format som kurs D')}
  ${listHTML(MK.map((x,i)=>rowHTML({label:String(i+1),color:['var(--sign)','var(--l4)','var(--l9)'][i%3],title:x.name,sub:`${x.theme} · alla fyra delar${last('mock_'+x.id+'_all')}`,attrs:`data-mock="${x.id}:all"`})).concat([rowHTML({icon:I.bolt,color:'var(--l2)',title:'Miniprov',sub:'15 minuter · läsa, lucktext och höra, blandat'+last('mini'),attrs:'data-mock="mini"'})]))}
  ${headHTML('Öva en del','Välj version')}
  <div class="seg" role="group" aria-label="Version">${MK.map((x,i)=>`<button data-mkv="${i}" aria-pressed="${i===MKV}">Version ${i+1}</button>`).join('')}</div>
  ${listHTML(PR.map(p=>rowHTML({icon:p[3],color:p[4],title:p[1],sub:p[2]+last('mock_'+m.id+'_'+p[0]),attrs:`data-mock="${m.id}:${p[0]}"`})))}
  <details class="card about"><summary><b>Så ser provet ut</b><span class="small muted">Fyra delar, betyg G eller IG</span></summary><ul class="rules">${MKI.parts.map(([n,t])=>`<li><b>${esc(n)}.</b> ${esc(t)}</li>`).join('')}<li>Alla fyra delar görs samma dag den 29 januari. Provet väger tungt, men läraren gör en helhetsbedömning av dina kunskaper.</li></ul><p class="foot">${esc(MKI.note)}</p></details>
  ${SF.length?`${headHTML('Medborgarskapsprovet','Sverige i fokus')}${listHTML([rowHTML({icon:FLAG,color:'var(--accent)',title:'Sverige i fokus',sub:'Fakta att lära sig och test, under Sverige',attrs:'data-tab="sv"'})])}`:''}
  ${headHTML('Kursprov','Från studieguiden')}
  ${listHTML(T_.map(t=>rowHTML({label:t[3],color:t[4],title:t[1],sub:t[2]+last(t[0]),attrs:`data-test="${t[0]}"`})))}
  <p class="foot">Kursproven bygger på studieguiden. Mål: minst 16 av 20 på del 1 och del 3, och 34 av 40 på del 2.</p></div>`;
  $$('[data-test]',v).forEach(b=>b.onclick=()=>startTest(b.dataset.test));
  $$('[data-mock]',v).forEach(b=>b.onclick=()=>startMock(b.dataset.mock));
  $$('[data-civ]',v).forEach(b=>b.onclick=()=>startCivics(b.dataset.civ));
  $$('[data-mkv]',v).forEach(b=>b.onclick=()=>{MKV=+b.dataset.mkv;try{sessionStorage.setItem('sfi-mkv',MKV)}catch(e){};vTest(v)});
}
function vLib(v){
  const st=libState;
  let h=`<div class="stack"><div class="seg" role="group">${[['ord','Ord'],['gram','Grammatik'],['text','Texter']].map(([k,n])=>`<button data-seg="${k}" aria-pressed="${st.seg===k}">${n}</button>`).join('')}</div>`;
  if(st.seg==='ord'){
    h+=`<div class="search">${I.search}<input id="q" type="search" placeholder="Sök på svenska eller engelska" value="${esc(st.q)}" autocomplete="off" autocapitalize="off"></div>
    <div class="fchips">${[['all','Alla'],['n','Substantiv'],['v','Verb'],['a','Adjektiv'],['x','Uttryck'],['d','Adverb']].map(([k,n])=>`<button data-t="${k}" aria-pressed="${st.t===k}">${n}</button>`).join('')}</div>
    <div class="fchips">${[[-1,'Alla kapitel'],...U.map((u,i)=>[i,u.code])].map(([k,n])=>`<button data-u="${k}" aria-pressed="${st.u===k}">${n}</button>`).join('')}</div>
    <div class="card"><ul class="wl" id="wl"></ul></div>`;
  } else if(st.seg==='gram'){
    h+=headHTML('Grammatik','Regel, exempel och övning')+listHTML([...GR].sort((x,y)=>(x.ord??x.i)-(y.ord??y.i)).map(g=>rowHTML({label:U[g.u].code,color:U[g.u].lc,title:g.ti,sub:`${g.en}`,attrs:`data-gt="${g.i}"`})))
      +headHTML('Studieguidens text','Fördjupning')+listHTML(L.map(l=>rowHTML({label:U[l.c].code,color:U[l.c].lc,title:l.ti,sub:U[l.c].n,attrs:`data-les="${l.i}"`})));
  } else {
    h+=listHTML(R.map(r=>rowHTML({label:U[r.c].code,color:U[r.c].lc,title:r.ti,sub:U[r.c].n,attrs:`data-rd="${r.i}"`})));
  }
  v.innerHTML=h+`</div>`;
  $$('[data-seg]',v).forEach(b=>b.onclick=()=>{st.seg=b.dataset.seg;vLib(v)});
  {const s=$('#settings');if(s)s.onclick=openSettings;const ib=$('#inst');if(ib)ib.onclick=doInstall;bindLang()};
  if(st.seg==='ord'){const draw=()=>{const q=norm(st.q);let list=W.filter(w=>(st.t==='all'||w.t===st.t)&&(st.u<0||w.c.includes(st.u)));
      if(q)list=list.filter(w=>norm(disp(w)+' '+w.en+' '+(w.f||[]).join(' ')).includes(q));
      const shown=list.slice(0,150);
      $('#wl').innerHTML=shown.map(w=>{const s=srs('w'+w.i);return `<li><span class="lv ${s?'l'+s[0]:''}" title="Nivå"></span><span class="wt"><b>${dispH(w)}</b><div>${esc(w.en)}</div>${formsLine(w)?`<div class="ff">${esc(formsLine(w))}</div>`:''}${w.ex?`<div class="ff"><i>${esc(w.ex[0])}</i></div>`:''}</span>${spkBtn(disp(w),'sm')}</li>`}).join('')+(list.length>150?`<li class="small muted">Visar 150 av ${list.length}. Sök för att hitta fler.</li>`:'')+(list.length?'':'<li class="muted">Inga ord matchar.</li>')};
    draw();$('#q').oninput=e=>{st.q=e.target.value;draw()};
    $$('[data-t]',v).forEach(b=>b.onclick=()=>{st.t=b.dataset.t;vLib(v)});$$('[data-u]',v).forEach(b=>b.onclick=()=>{st.u=+b.dataset.u;vLib(v)})}
  $$('[data-gt]',v).forEach(b=>b.onclick=()=>{const g=GR[+b.dataset.gt];runSession({title:g.ti,lc:U[g.u].lc,qs:buildStation({kind:'gram',g,ui:g.u,id:'lib'+g.id})})});
  $$('[data-les]',v).forEach(b=>b.onclick=()=>runSession({title:L[+b.dataset.les].ti,lc:U[L[+b.dataset.les].c].lc,qs:[{type:'note',l:L[+b.dataset.les]}],noXP:true}));
  $$('[data-rd]',v).forEach(b=>b.onclick=()=>runSession({title:R[+b.dataset.rd].ti,lc:U[R[+b.dataset.rd].c].lc,qs:[{type:'read',r:R[+b.dataset.rd]}],noXP:true}));
}

/* ---------- sheets ---------- */
function sheet(html,onMount){const s=document.createElement('div');s.className='sheet';s.innerHTML=`<div class="panel" role="dialog" aria-modal="true">${html}</div>`;
  s.addEventListener('click',e=>{if(e.target===s)s.remove()});document.body.appendChild(s);onMount&&onMount(s.firstChild,()=>s.remove());return s}
function openAbout(){sheet(`<div class="row"><h2>Om SFI Kompis</h2><button class="iconbtn" data-close aria-label="Stäng">${I.x}</button></div><div class="aboutt"><p>SFI Kompis är ett privat studieprojekt. Appen hjälper dig att öva på kursens teman, ord och grammatik, kapitel för kapitel, och på Sverige i fokus inför medborgarskapsprovet.</p><p>Appen är ett komplement till kursboken och lektionerna. Den ersätter inte kursmaterialet. Läs texterna och gör uppgifterna i boken som vanligt.</p><p>SFI Kompis är inte kopplad till din skola, till kursbokens förlag eller till Skolverket.</p><p>Övningsproven är nyskrivna och följer bara upplägget i det nationella provet. Frågorna om Sverige i fokus bygger på utbildningsmaterialet från UHR och Skolverket (2026), men de är inte provets riktiga frågor.</p><p>Appen kan innehålla fel. Hittar du något som inte stämmer, säg gärna till.</p>${syncOn?'':'<p>Dina framsteg sparas bara på din telefon. Appen har inga konton och samlar inte in några uppgifter om dig.</p>'}</div><button class="linkbtn" id="cred">Källor och tack</button><button class="btn block" data-close>Stäng</button>`,(p,close)=>{$$('[data-close]',p).forEach(b=>b.onclick=close);$('#cred',p).onclick=()=>{close();openCredits()}})}
function openSettings(){let armed=false;
  sheet(`<div class="row"><h2>Inställningar</h2><button class="iconbtn" data-close aria-label="Stäng">${I.x}</button></div>
  <div><div class="lab" style="margin-bottom:8px">Språk i appen</div>${langHTML()}<p class="small muted" style="margin:6px 0 0">Menyer och instruktioner. Det du övar på är alltid på svenska.</p></div>
  <div class="onb"><label class="lab" for="sname">Ditt namn</label><input type="text" id="sname" value="${esc(pName())}" placeholder="Ditt förnamn" autocomplete="given-name"></div>
  <div><div class="lab" style="margin-bottom:8px">Dagligt mål</div><div class="pick" id="pg">${[10,20,30,45].map(g=>`<button data-g="${g}" aria-pressed="${GMIN()===g}">${g} min</button>`).join('')}</div><p class="small muted" style="margin:6px 0 0">Tiden räknas när du övar, läser eller lyssnar i appen.</p></div>
  <div class="onb"><label class="lab" for="sexam">Datum för nationella provet</label><input type="date" id="sexam" value="${esc(P.exam||'')}"><p class="small muted" style="margin:-6px 0 0">Visar en nedräkning och hur många lektioner du behöver göra per dag.</p></div>
  <div><label class="lab" for="sstart" style="margin-bottom:8px">Jag läser just nu</label><select class="xsel" id="sstart">${U.map((u,i)=>`<option value="${i}" ${(P.start||0)===i?'selected':''}>${esc(u.lab)} · ${esc(u.n)}</option>`).join('')}</select><p class="small muted" style="margin:6px 0 0">Nästa lektion tas från det här kapitlet.</p></div>
  <div><div class="lab" style="margin-bottom:8px">Uppläsningstakt</div>${spdHTML()}<p class="small muted" style="margin:6px 0 0">Finns också uppe på varje sida.</p></div>
  <div><div class="lab" style="margin-bottom:8px">Röster</div><div class="pick" id="pv">${[['mix','Växla mellan alla'],...(MAN?MAN.v:['lisa','nst']).map(v=>[v,VNAME[v]||v])].map(([k,n])=>`<button data-vo="${k}" aria-pressed="${(P.voice||'mix')===k}">${n}</button>`).join('')}</div>
   <p class="small muted" style="margin:8px 0 0">${MAN?'Alla ord och meningar är inspelade. Rösterna turas om, så att du vänjer dig vid olika röster.':'Inspelade röster laddas…'}</p>
   <button class="btn ghost" style="margin-top:8px" data-say="Hej! Välkommen till SFI Kompis.">${I.spk} Testa rösten</button></div>
  <div class="row"><div class="lab">Ljudeffekter</div><div class="pick"><button id="snd" aria-pressed="${P.sound}">${P.sound?'På':'Av'}</button></div></div>
  <div><div class="lab" style="margin-bottom:6px">Claude-rättning</div><p class="small muted" style="margin:0">${AI?'På. Claude kan bedöma skrivna svar, texter och inspelningar.':aiState==='denied'?'Avstängd. Du har inte gett sidan lov att använda Claude.':'Inte tillgänglig på den här sidan. Svaren jämförs med facit.'}</p></div>
  <div><div class="lab" style="margin-bottom:8px">Framsteg</div><button class="btn block" id="bkp">${I.save} Säkerhetskopia</button>
   <button class="btn ghost block" id="reset" style="color:var(--bad);margin-top:6px">Nollställ allt</button></div>
  <button class="linkbtn" id="aboutS">Om SFI Kompis</button>`,(p,close)=>{
    $('#aboutS',p).onclick=()=>{close();openAbout()};
    $('[data-close]',p).onclick=close;
    bindLang();
    {const nm=$('#sname',p);nm.onchange=()=>{P.name=nm.value.trim();save();render()}}
    $$('[data-g]',p).forEach(b=>b.onclick=()=>{P.gmin=+b.dataset.g;save();$$('[data-g]',p).forEach(x=>x.setAttribute('aria-pressed',x===b));render()});
    $$('[data-vo]',p).forEach(b=>b.onclick=()=>{P.voice=b.dataset.vo;save();$$('[data-vo]',p).forEach(x=>x.setAttribute('aria-pressed',x===b));speak('Hej! Välkommen till SFI Kompis.')});
    $('#sexam',p).onchange=e=>{P.exam=e.target.value||null;save();render()};
    $('#sstart',p).onchange=e=>{P.start=+e.target.value;P.last=null;openUnit=null;save();render();toast('Nästa lektion: '+nextStation().ti)};
    $('#snd',p).onclick=e=>{P.sound=!P.sound;save();e.target.textContent=P.sound?'På':'Av';e.target.setAttribute('aria-pressed',P.sound)};
    $('#bkp',p).onclick=()=>{close();openBackup()};
    $('#reset',p).onclick=e=>{if(!armed){armed=true;e.target.textContent='Tryck igen för att radera allt';return}
      const keep={goal:P.goal,rate:P.rate,sound:P.sound,v2:1,lang:P.lang};P=Object.assign(blank(),keep);save();push();close();render();toast('Allt är nollställt')};
  })}
function pickSource(mode){
  const title={fc:'Kortlek',mem:'Memory',build:'Meningsbygget',dict:'Lyssna och skriv',verb:'Verbgymmet',blitz:'En eller ett?'}[mode];
  if((mode==='dict')&&!TTS)return toast('Uppläsning stöds inte i den här webbläsaren');
  const extra=mode==='fc'?[['due','Dagens repetition'],['mist','Mina fel']]:[];
  sheet(`<div class="row"><h2>${title}</h2><button class="iconbtn" data-close aria-label="Stäng">${I.x}</button></div>
   ${listHTML([
     ...extra.map(([k,n])=>rowHTML({label:String(k==='due'?dueKeys().filter(k=>k[0]==='w').length:mistakeKeys().filter(k=>k[0]==='w').length),color:'var(--accent)',title:n,attrs:`data-src="${k}"`})),
     rowHTML({label:'Alla',color:'var(--l8)',title:'Hela guiden',sub:`${W.length} ord`,attrs:'data-src="all"'}),
     ...U.map((u,i)=>rowHTML({label:u.code,color:u.lc,title:u.n,sub:mode==='build'?US[i].length+' meningar':UW[i].length+' ord',attrs:`data-src="${i}"`}))])}`,(p,close)=>{
    $('[data-close]',p).onclick=close;
    $$('[data-src]',p).forEach(b=>b.onclick=()=>{close();startMode(mode,b.dataset.src)})})}
function srcWords(src,filter=()=>true){let ws;
  if(src==='all')ws=W;else if(src==='due')ws=dueKeys().filter(k=>k[0]==='w').map(k=>W[+k.slice(1)]);else if(src==='mist')ws=mistakeKeys().filter(k=>k[0]==='w').map(k=>W[+k.slice(1)]);else ws=W.filter(w=>w.c.includes(+src));
  ws=ws.filter(filter);
  // prefer seen-but-weak, then unseen
  return shuffle(ws).sort((a,b)=>((srs('w'+a.i)||[9])[0])-((srs('w'+b.i)||[9])[0])+Math.random()-.5)}
function startMode(mode,src){
  const lc=/^\d$/.test(src)?U[+src].lc:'var(--accent)';
  if(mode==='fc'){const ws=srcWords(src).slice(0,20);if(!ws.length)return toast('Inga kort här än');return runFlash(ws,lc)}
  if(mode==='mem'){const ws=srcWords(src,w=>enShort(w).length<=22&&disp(w).length<=18).slice(0,6);if(ws.length<4)return toast('För få ord här');return runMemory(ws,lc)}
  if(mode==='build'){let ss=src==='all'?S:/^\d$/.test(src)?S.filter(s=>s.c===+src):S;if(src==='due'||src==='mist')ss=S;
    ss=shuffle(ss).slice(0,10);return runSession({title:'Meningsbygget',lc,qs:ss.map((s,i)=>Q.build(s,TTS&&i%3===2))})}
  if(mode==='dict'){const ws=srcWords(src).slice(0,7);const ss=shuffle(src==='all'?S:/^\d$/.test(src)?S.filter(s=>s.c===+src):S).filter(s=>s.sv.split(' ').length<=8).slice(0,3);
    return runSession({title:'Lyssna och skriv',lc,qs:shuffle([...ws.map(Q.dict),...ss.map(Q.sDict)])})}
  if(mode==='verb'){const ws=srcWords(src,w=>w.t==='v').slice(0,12);if(!ws.length)return toast('Inga verb här');return runSession({title:'Verbgymmet',lc,qs:ws.map(Q.typeVform)})}
  if(mode==='blitz'){const ws=srcWords(src,w=>w.t==='n');if(ws.length<5)return toast('För få substantiv här');return runBlitz(ws,lc)}
}
function startStation(st){P.last=st.id;save();const qs=buildStation(st);runSession({title:st.ti,lc:U[st.ui].lc,qs,station:st})}
function startReview(){const due=dueKeys();if(!due.length){const ws=srcWords('all').filter(w=>!srs('w'+w.i)).slice(0,8);toast('Inget väntar. Här är nya ord.');return runSession({title:'Nya ord',lc:'var(--accent)',qs:ws.flatMap(w=>[Q.intro(w),Q.svEn(w)])})}
  runSession({title:'Repetera',lc:'var(--l4)',qs:due.slice(0,15).map(k=>keyQ(k,2)).filter(Boolean)})}
function startMistakes(){const m=shuffle(mistakeKeys()).slice(0,12);if(!m.length)return toast('Inga fel att öva. Snyggt!');runSession({title:'Mina fel',lc:'var(--bad)',qs:m.map(k=>keyQ(k,1)).filter(Boolean)})}
function startTest(k){let qs,title;
  if(k==='test1'){qs=X.filter(x=>x.s==='test1').map(Q.ex);title='Slutprov del 1'}
  else if(k==='test2'){qs=X.filter(x=>x.s==='test2').map(Q.ex);title='Slutprov del 2'}
  else if(k==='test3'){qs=X.filter(x=>x.s==='test3').map(Q.ex);title='Slutprov del 3'}
  else if(k==='mix'){qs=shuffle(X.filter(x=>x.k!=='open'&&!x.s.startsWith('test'))).slice(0,20).map(Q.ex);title='Snabbprov'}
  else{qs=shuffle(W.filter(w=>w.t!=='x')).slice(0,25).map(w=>Q.typeSv(w));title='Ordprov'}
  runSession({title,lc:'var(--l2)',qs,exam:k})}

/* ---------- session engine ---------- */
function runSession(cfg){
  if(!cfg.qs.length)return toast('Inget att öva här');
  if(!cfg.pass&&PASSK)cfg.pass=PASSK;PASSK=null;
  SES={...cfg,i:0,total:cfg.qs.length,graded:0,right:0,xp:0,combo:0,start:Date.now(),requeued:new Set(),log:[]};
  pageOpened();
  root.innerHTML=`<div class="session" style="--lc:${cfg.lc}"><div class="shead"><button class="back" id="quit" aria-label="Stäng">${I.x}</button><div class="prog"><i id="pbar" style="width:0"></i></div><span class="kbh dsk">1–4 välj · Enter kolla · Mellanslag lyssna · Esc stäng</span><span class="combo" id="combo"></span></div><div class="stage" id="stage"></div><div class="sfoot" id="foot"></div></div>`;
  $('#quit').onclick=()=>endSession();
  showQ();
}
function setProg(){const p=SES.i/SES.qs.length;$('#pbar').style.width=(p*100)+'%';$('#combo').innerHTML=SES.combo>=3?`${I.fire.replace('<svg','<svg style="width:15px;height:15px;vertical-align:-2px"')}${SES.combo}`:''}
/* what-to-do bar: one clear instruction per exercise, with a longer tip the first time */
function taskOf(q){const L=!!q.listen;
  switch(q.type){
   case 'intro':return ['learn',I.book,'Nytt ord. Lyssna och läs. Inget att svara på.','Tryck på högtalaren för att höra ordet igen. Gå vidare med Jag har koll.'];
   case 'gram':return ['learn',I.bulb,'Läs regeln och exemplen. Sedan övar du.','Lyssna på exemplen. Frågorna kommer efter den här sidan.'];
   case 'note':return ['learn',I.bulb,'Läs förklaringen. Inget att svara på.','Byt till Svenska för att läsa samma text på svenska.'];
   case 'read':return ['learn',I.read,'Läs texten. Lyssna gärna på varje stycke.','Läs en gång, lyssna en gång och återberätta sedan med egna ord.'];
   case 'say':return ['speak',I.chat,'Lyssna och säg meningen högt.','Det här är uttalsövning. Du får inga poäng, säg bara meningen ett par gånger.'];
   case 'mc':return L?['listen',I.ear,'Lyssna. Välj sedan vad du hörde.','Ljudet spelas automatiskt. Mellanslag spelar igen. Välj med 1 till 4.']:['answer',I.ok,q.two?'Välj rätt alternativ.':'Välj rätt svar.','Välj med musen eller med 1 till 4. Enter kontrollerar.'];
   case 'type':return L?['listen',I.ear,'Lyssna och skriv det du hör.','Ljudet spelas automatiskt. Mellanslag spelar igen. Skriv och tryck Enter.']:['write',I.pen,'Skriv svaret på svenska.','Använd å, ä och ö på tangentbordet eller knapparna. Enter kontrollerar.'];
   case 'build':return L?['listen',I.ear,'Lyssna och bygg meningen.','Tryck på orden i rätt ordning. Tryck på ett ord i raden för att ta bort det.']:['write',I.build,'Bygg meningen. Tryck på orden i rätt ordning.','Tryck på ett ord i raden för att ta bort det. Enter kontrollerar.'];
   case 'match':return ['answer',I.grid,'Para ihop varje svenskt ord med betydelsen.','Tryck på ett ord till vänster och sedan på betydelsen till höger.'];
   case 'open':return ['speak',I.chat,'Svara med egna ord, högt eller skriftligt.','Tryck sedan Visa modellsvar och bedöm själv hur det gick.'];
  }return null}
function taskHTML(q){const t=taskOf(q);if(!t||SES.exam)return '';P.seenT=P.seenT||{};const first=!P.seenT[t[0]+q.type];if(first){P.seenT[t[0]+q.type]=1;save()}
  return `<div class="taskbar k-${t[0]}"><span class="ti">${t[1]}</span><div><b>${esc(t[2])}</b>${first?`<span>${esc(t[3])}</span>`:''}</div>${t[0]==='learn'?'<em>Läs</em>':''}</div>`}
function showQ(){
  setProg();
  if(SES.i>=SES.qs.length)return SES.exam?examResults():finishSession();
  const q=SES.qs[SES.i];const st=$('#stage'),ft=$('#foot');ft.className='sfoot';st.scrollTop=0;
  const R_={intro:rIntro,mc:rMC,type:rType,build:rBuild,match:rMatch,open:rOpen,read:rRead,note:rNote,gram:rGram,say:rSay}[q.type];
  R_(q,st,ft);
  st.classList.toggle('learnq',['intro','gram','note','read'].includes(q.type));
  if(!SES.exam){const tb=taskHTML(q);if(tb)st.insertAdjacentHTML('afterbegin',tb)}
  const op=$('.opts',st);if(q.listen&&op&&!SES.exam){op.classList.add('wait');const s0=SES.i;setTimeout(()=>{if(SES&&SES.i===s0)op.classList.remove('wait')},4000)}
}
function answered(q,ok,info={}){
  const ft=$('#foot');
  if(q.key&&!SES.exam&&!SES.noXP){grade(q.key,ok,ok&&q.type==='type'?1:1)}
  if(q.key&&SES.exam){grade(q.key,ok)}
  const graded=q.type!=='intro'&&q.type!=='read'&&q.type!=='note'&&q.type!=='gram'&&q.type!=='say';
  if(graded){SES.graded++;if(ok){SES.right++;SES.combo++;SES.xp+=SES.combo>=5?2:1;SES.wrongRun=0}else{SES.combo=0;SES.wrongRun=(SES.wrongRun||0)+1}}
  SES.log.push({q,ok,user:info.user});
  if(!ok&&!SES.exam&&!q.retry&&!SES.requeued.has(q)&&q.type!=='open'){SES.requeued.add(q);const copy=q.type==='mc'?Object.assign({},q,{opts:shuffle(q.opts),retry:true}):Object.assign({},q,{retry:true});SES.qs.push(copy)}
  if(SES.exam){SES.i++;return showQ()}
  beep(ok);
  const cls=ok?(info.close?'close':'good'):'bad';
  const canRetry=!ok&&q.type!=='open'&&q.type!=='say';
  const title=ok?(info.close?'Nästan rätt':info.ai?'Rätt, enligt Claude':pick(['Rätt!','Snyggt!','Bra jobbat!','Precis!','Utmärkt!'])):'Inte riktigt';
  const ansLine=(!ok||info.close)?`<p class="ans">${info.ai?'Guidens svar: ':''}${esc(q.ans||'')}</p>`:(info.ai&&norm(info.user)!==norm(q.ans)?`<p class="small">Guidens svar: <b>${esc(q.ans)}</b></p>`:'');
  ft.className='sfoot '+cls;
  ft.innerHTML=`<div class="fb"><span class="fi">${ok?I.ok:I.x}</span><div style="flex:1;min-width:0"><h3>${title}</h3>${info.close?`<p>${esc(info.close)}</p>`:''}${ansLine}${q.fb&&!info.ai&&(!ok||q.type!=='mc'||q.w||q.sf)?`<p class="small">${q.sf?FLAG+' ':''}${esc(q.fb)}</p>`:''}${q.sf?`<p class="small muted" data-notr>${esc(q.sf.fe)}</p>`:''}${info.note?`<p class="small muted">${esc(info.note)}</p>`:''}</div>${q.say?spkBtn(q.say,'sm'):''}</div>${info.ai?aiBox(info.ai,ok):''}
   ${!ok&&info.override?`<button class="linkbtn" id="ovr">Mitt svar var också rätt</button>`:''}
   ${!ok&&SES.wrongRun>=3&&SES.wrongRun%3===0?`<div class="pep">${mooseHTML('sad','mz xs')}<p><b>Ingen fara!</b> Det här är svårt. Läs svaret högt en gång, så tar vi nästa.</p></div>`:''}
   ${canRetry?`<div class="fbrow"><button class="btn ghost" id="again">${I.redo||''}Försök igen</button><button class="btn" id="cont">Fortsätt</button></div>`:`<button class="btn block" id="cont">Fortsätt</button>`}`;
  if(q.say)speak(q.say);
  const cont=$('#cont');cont.focus({preventScroll:true});
  cont.onclick=()=>{SES.i++;showQ()};
  const ag=$('#again');if(ag)ag.onclick=()=>{ // reset this question and try it again now; the miss stays in the review queue
    if(graded){SES.graded--;SES.wrongRun=Math.max(0,(SES.wrongRun||0)-1)}SES.log.pop();
    if(SES.requeued.has(q)){const ix=SES.qs.findIndex((x,j)=>j>SES.i&&x.retry&&x.key===q.key&&x.type===q.type);if(ix>SES.i)SES.qs.splice(ix,1);SES.requeued.delete(q)}
    if(q.type==='mc'&&q.opts)SES.qs[SES.i]=Object.assign({},q,{opts:shuffle(q.opts)});
    if(SES.qs[SES.i]!==q&&SES.requeued.has(q))SES.requeued.delete(q);
    stopSpeak();showQ()};
  const ovr=$('#ovr');if(ovr)ovr.onclick=()=>{if(q.key)grade(q.key,true);SES.right++;SES.combo++;SES.xp++;if(SES.requeued.has(q)){const ix=SES.qs.lastIndexOf(SES.qs.find((x,j)=>j>SES.i&&x.retry&&x.key===q.key));if(ix>SES.i)SES.qs.splice(ix,1)}SES.i++;showQ()};
  save();
}
function footCheck(ft,label,enabled,fn,skip){ft.innerHTML=`${skip?`<button class="linkbtn" id="skip" style="align-self:center">${skip}</button>`:''}<button class="btn block" id="chk" ${enabled?'':'disabled'}>${label}</button>`;$('#chk').onclick=fn;if(skip)$('#skip').onclick=()=>answered(SES.qs[SES.i],false,{});}
function qHead(q){let h=q.sf?`<div class="qlabel">${sfTag(q.sf)}${q.retry?' · igen':''}</div>`:`<div class="qlabel">${esc(q.label||'')}${q.retry?' · igen':''}</div>`;
  if(q.listen)h+=`<div class="say" style="gap:14px;justify-content:center;padding:10px 0">${spkBtn(q.listen,'big')}${spkBtn(q.listen,'slow')}</div>`;
  if(q.big)h+=`<div class="say" style="gap:12px;align-items:center"><div class="bigword">${q.big}</div>${q.sayQ&&!q.listen?spkBtn(q.sayQ):''}</div>`;
  if(q.sentence)h+=`<div class="say" style="gap:12px;align-items:flex-start"><div class="qtitle" style="flex:1">${esc(q.sentence)}</div>${spkBtn(q.sentence)}</div>`;
  if(q.cloze)h+=`<div class="cloze">${esc(q.cloze).replace('___','<u>?</u>')}</div>`;
  if(q.prompt)h+=`<div class="qtitle">${esc(q.prompt).replace(/_{3,}/g,'<u style="text-decoration:none;border-bottom:3px solid var(--accent);display:inline-block;min-width:44px">&nbsp;</u>')}</div>`;
  if(q.sf)h+=sfEnHTML(q.sf.qe);
  if(q.ins)h+=`<div class="hint">${esc(q.ins)}</div>`;
  if(q.sub)h+=`<div class="hint">${q.sub}</div>`;
  if(q.html)h+=q.html;
  return h}
function rSay(q,st,ft){const s=q.s;let rec=null;
  st.innerHTML=`<div class="qlabel">${esc(q.label)}</div><div class="say" style="gap:12px;align-items:flex-start"><div class="qtitle" style="flex:1;font-size:24px">${esc(s.sv)}</div></div>
   <div class="say" style="gap:12px">${spkBtn(s.sv,'big')}${spkBtn(s.sv,'slow')}</div><p class="muted" style="margin:0">${esc(s.en)}</p><div id="heard"></div>`;
  speak(s.sv);
  const norm2=t=>norm(t).replace(/[^a-zåäöé0-9 ]/g,'').split(' ').filter(Boolean);
  const done=()=>{try{rec&&rec.stop()}catch(e){};SES.i++;SES.xp+=2;showQ()};
  const canRec=!!SR;
  ft.innerHTML=`${canRec?`<button class="btn ghost block" id="sayrec">${I.mic} Säg den högt och kontrollera</button>`:'<div class="hint" style="text-align:center">Lyssna och säg meningen högt två gånger.</div>'}<button class="btn block" id="chk">Jag har sagt den</button>`;
  $('#chk').onclick=done;
  const rb=$('#sayrec');if(rb)rb.onclick=()=>{if(rec){try{rec.stop()}catch(e){};return}
    try{rec=new SR();rec.lang='sv-SE';rec.interimResults=true;rec.continuous=false}catch(e){toast('Mikrofonen gick inte att starta');return}
    rb.innerHTML=`${I.stop} Lyssnar… tryck för att sluta`;rb.classList.add('recording');let heard='';
    rec.onresult=e=>{heard=[...e.results].map(r=>r[0].transcript).join(' ');$('#heard').innerHTML=`<p class="hint" style="margin:0">Jag hörde: <b>${esc(heard)}</b></p>`};
    rec.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed')toast('Tillåt mikrofonen för att kontrollera uttalet')};
    rec.onend=()=>{rec=null;if(!$('#sayrec'))return;rb.innerHTML=`${I.mic} Försök igen`;rb.classList.remove('recording');
      if(!heard)return;const want=norm2(s.sv),got=new Set(norm2(heard));const hit=want.filter(w=>got.has(w)).length;const pc=Math.round(hit/want.length*100);
      const miss=want.filter(w=>!got.has(w));
      $('#heard').innerHTML=`<div class="aifb"><span class="eyebrow">${pc>=80?'Bra uttalat!':pc>=50?'Nästan':'Försök igen'} · ${pc}% av orden</span><p>Jag hörde: <b>${esc(heard)}</b></p>${miss.length?`<p class="small muted">Öva på: ${miss.map(esc).join(', ')}</p>`:''}</div>`;
      if(pc>=80)beep(true)};
    try{rec.start()}catch(e){rec=null;toast('Mikrofonen gick inte att starta')}};
}

function rIntro(q,st,ft){const w=q.w;
  st.innerHTML=`<div class="qlabel">Nytt ord · ${TYPE[w.t]}</div><div class="card intro"><span class="newtag">Nytt</span><div class="say" style="gap:12px"><div class="bigword">${dispH(w)}</div>${spkBtn(disp(w))}</div><div style="font-size:18px;font-weight:500">${esc(w.en)}</div>${formsHTML(w)}${w.ex?`<div class="ex"><p>${esc(w.ex[0])} ${spkBtn(w.ex[0],'sm')}</p><p>${esc(w.ex[1])}</p></div>`:''}</div>`;
  speak(disp(w));
  ft.innerHTML=`<button class="btn block" id="chk">Jag har koll</button>`;$('#chk').onclick=()=>{SES.i++;showQ()};
}
function rMC(q,st,ft){let sel=null;
  st.innerHTML=qHead(q)+`<div class="opts ${q.two?'two':''}">${q.opts.map((o,i)=>`<button class="opt" data-i="${i}">${q.two?'':`<span class="k">${i+1}</span>`}<span>${esc(o)}</span></button>`).join('')}</div>`;
  if(q.listen)setTimeout(()=>speak(q.listen),150);
  const go=()=>{const ok=q.opts[sel]===q.ans;$$('.opt',st).forEach((b,i)=>{b.disabled=true;if(q.opts[i]===q.ans)b.classList.add('right');else if(i===sel)b.classList.add('wrong')});answered(q,ok,{user:q.opts[sel]})};
  $$('.opt',st).forEach(b=>b.onclick=()=>{if(b.disabled)return;sel=+b.dataset.i;$$('.opt',st).forEach(x=>x.classList.toggle('sel',x===b));if(q.two||SES.exam){go();return}$('#chk').disabled=false});
  footCheck(ft,'Kontrollera',false,go);
}
function rType(q,st,ft){
  const multi=q.long;
  st.innerHTML=qHead(q)+`<div class="typebox">${multi?`<textarea id="inp" rows="3" autocapitalize="sentences" spellcheck="false" placeholder="Skriv på svenska"></textarea>`:`<input id="inp" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Skriv här" enterkeyhint="done">`}
   <div class="keys">${['å','ä','ö'].map(k=>`<button data-k="${k}" tabindex="-1">${k}</button>`).join('')}</div>${q.hint&&!SES.exam?`<button class="linkbtn" id="hint">Visa ledtråd</button>`:''}</div>`;
  if(q.listen)setTimeout(()=>speak(q.listen),150);
  const inp=$('#inp');setTimeout(()=>inp.focus({preventScroll:true}),60);
  $$('[data-k]',st).forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{const s=inp.selectionStart??inp.value.length,e=inp.selectionEnd??s;inp.value=inp.value.slice(0,s)+b.dataset.k+inp.value.slice(e);inp.setSelectionRange(s+1,s+1);inp.focus();inp.dispatchEvent(new Event('input'))}});
  const h=$('#hint');if(h)h.onclick=()=>{h.outerHTML=`<div class="hint">${esc(q.hint)}</div>`};
  let busy=false;
  const go=async()=>{if(busy)return;const v=inp.value;let res=check(v,q.acc);if(q.exact&&res.r==='close')res={r:'no'};
    if(res.r==='no'&&q.soft&&check(v,q.soft).r!=='no')res={r:'close',m:`Kom ihåg artikeln: ${q.ans}`};
    inp.readOnly=true;
    if(SES.exam){answered(q,res.r!=='no',{user:v});return}
    if(res.r==='no'&&aiWorthy(q)){busy=true;ft.className='sfoot';ft.innerHTML=WAIT('Claude läser ditt svar…');
      try{const j=await aiCheck(q,v);if(!SES||SES.qs[SES.i]!==q)return;
        answered(q,j.verdict!=='wrong',{close:j.verdict==='almost'?(j.feedback_sv||'Nästan, en liten miss.'):null,ai:j,override:j.verdict==='wrong',user:v})}
      catch(e){if(!SES||SES.qs[SES.i]!==q)return;answered(q,false,{override:true,user:v,note:aiFail(e)})}
      return}
    answered(q,res.r!=='no',{close:res.r==='close'?res.m:null,override:!!q.x||!!q.gx||q.long,user:v})};
  inp.addEventListener('input',()=>{$('#chk').disabled=!inp.value.trim()});
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&inp.value.trim()&&!inp.readOnly){e.preventDefault();go()}});
  footCheck(ft,'Kontrollera',false,go,SES.exam?null:'Jag vet inte');
}
function rBuild(q,st,ft){const chosen=[];
  st.innerHTML=qHead(q)+`<div class="tiles answerline" id="ansl"></div><div class="tiles" id="bank">${q.tiles.map((t,i)=>`<button class="tile" data-i="${i}">${esc(t)}</button>`).join('')}</div>`;
  if(q.listen)setTimeout(()=>speak(q.listen),150);
  const ansl=$('#ansl');
  const draw=()=>{ansl.innerHTML=chosen.map((i,j)=>`<button class="tile" data-j="${j}">${esc(q.tiles[i])}</button>`).join('');$$('#bank .tile').forEach(b=>b.classList.toggle('used',chosen.includes(+b.dataset.i)));$('#chk').disabled=!chosen.length;
    $$('[data-j]',ansl).forEach(b=>b.onclick=()=>{chosen.splice(+b.dataset.j,1);draw()})};
  $$('#bank .tile').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(chosen.includes(i))return;chosen.push(i);speak(q.tiles[i]);draw()});
  const go=()=>{const user=chosen.map(i=>q.tiles[i]).join(' ');const ok=norm(user)===norm(q.toks.join(' '));$$('.tile',st).forEach(b=>b.disabled=true);answered(q,ok,{user})};
  footCheck(ft,'Kontrollera',false,go);draw();
}
function rMatch(q,st,ft){const L_=shuffle(q.pairs.map((p,i)=>({i,t:p.a}))),R_=shuffle(q.pairs.map((p,i)=>({i,t:p.b})));let a=null,b=null,left=q.pairs.length,miss=0;
  st.innerHTML=`<div class="qlabel">Para ihop orden</div><div class="match"><div class="col">${L_.map(x=>`<button class="mt" data-s="a" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div><div class="col">${R_.map(x=>`<button class="mt" data-s="b" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div></div>`;
  ft.innerHTML=`<div class="hint" style="text-align:center">Tryck på ett svenskt ord och sedan på dess betydelse</div>`;
  $$('.mt',st).forEach(el=>el.onclick=()=>{const s=el.dataset.s;if(s==='a'){a=el;speak(el.textContent)}else b=el;$$(`.mt[data-s="${s}"]`,st).forEach(x=>x.classList.toggle('sel',x===el));
    if(a&&b){if(a.dataset.i===b.dataset.i){[a,b].forEach(x=>{x.classList.remove('sel');x.classList.add('ok')});const k=q.pairs[+a.dataset.i].k;grade(k,true);left--;beep(true);a=b=null;
        if(!left){SES.graded++;SES.right++;SES.combo++;SES.xp+=2;save();const s0=SES;setTimeout(()=>{if(SES!==s0||!$('#stage'))return;SES.i++;showQ()},350)}}
      else{const A=a,B=b;[A,B].forEach(x=>{x.classList.add('no')});miss++;SES.combo=0;beep(false);setTimeout(()=>[A,B].forEach(x=>x.classList.remove('no','sel')),400);a=b=null}}})}
function rOpen(q,st,ft){
  st.innerHTML=qHead(q)+`<div class="typebox"><textarea id="inp" placeholder="${q.x&&q.x.s==='tala'?'Säg ditt svar högt. Skriv gärna stödord här.':q.x&&q.x.s==='skriv'?'Skriv din text här':'Skriv ditt svar på svenska (valfritt), eller svara högt'}"></textarea><div class="keys">${['å','ä','ö'].map(k=>`<button data-k="${k}" tabindex="-1">${k}</button>`).join('')}</div></div><div id="model"></div>`;
  const inp=$('#inp');$$('[data-k]',st).forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{const s=inp.selectionStart??inp.value.length;inp.value=inp.value.slice(0,s)+b.dataset.k+inp.value.slice(s);inp.setSelectionRange(s+1,s+1);inp.focus()}});
  ft.innerHTML=`<button class="btn block" id="chk">Visa modellsvar</button>`;
  $('#chk').onclick=()=>{const m=q.model.replace(/^SV:\s*/,'');const [sv,en]=m.split(/\s+EN:\s+/);
    $('#model').innerHTML=`<div class="card intro" style="border-color:var(--good)"><span class="eyebrow" style="color:var(--good)">Modellsvar</span><div class="say" style="align-items:flex-start;gap:10px"><p style="margin:0;flex:1;font-size:18px">${esc(sv)}</p>${spkBtn(sv.replace(/([.!?])\s+(?=[A-Z][a-z]+ [a-z])/,'$1\u0001').split('\u0001')[0],'sm')}</div>${en?`<p class="small muted" style="margin:0">${esc(en)}</p>`:''}</div>`;
    $('#model').scrollIntoView({behavior:'smooth',block:'start'});inp.readOnly=true;
    const rateHTML=`<div class="hint" style="text-align:center">Jämför med ditt svar. Hur gick det?</div><div class="rate" style="grid-template-columns:repeat(3,1fr)"><button class="r1" data-g="0">Inte än</button><button class="r2" data-g="1">Delvis</button><button class="r3" data-g="2">Jag kunde</button></div>`;
    const bindRate=()=>$$('[data-g]',ft).forEach(b=>b.onclick=()=>{const g=+b.dataset.g;if(q.key)grade(q.key,g===2);SES.graded++;if(g>0){SES.right+=g/2;SES.xp+=g;SES.combo++}else SES.combo=0;SES.log.push({q,ok:g===2,half:g===1,user:inp.value});save();SES.i++;showQ()});
    const canAI=!!AI&&inp.value.trim().length>=3;
    ft.innerHTML=(canAI?`<button class="btn ghost block" id="askai">${I.pen} Låt Claude bedöma mitt svar</button>`:(!!AI?'<div class="hint" style="text-align:center">Skriv ett svar så kan Claude ge feedback.</div>':''))+rateHTML;bindRate();
    const ask=$('#askai');if(ask)ask.onclick=async()=>{ask.outerHTML=WAIT('Claude läser ditt svar… det kan ta en halv minut');
      try{const j=await aiOpen(q,inp.value);if(!SES||SES.qs[SES.i]!==q)return;$('#model').insertAdjacentHTML('beforeend',aiBox(j,j.score===2));
        $('.aiwait',ft)&&$('.aiwait',ft).remove();const sb=$(`[data-g="${j.score}"]`,ft);if(sb){sb.classList.add('sug');sb.insertAdjacentHTML('beforeend','<small>Claudes förslag</small>')}
        $('#model .aifb').scrollIntoView({behavior:'smooth',block:'start'})}
      catch(e){if(!SES||SES.qs[SES.i]!==q)return;const w=$('.aiwait',ft);if(w)w.outerHTML=`<div class="hint" style="text-align:center">${esc(aiFail(e))}</div>`}};
  }}
function rRead(q,st,ft){const r=q.r;let en=false;
  const draw=()=>{st.innerHTML=`<div class="qlabel">Läsning · ${esc(U[r.c].n)}</div><h1 style="font-size:24px">${esc(r.ti)}</h1><div class="seg" role="group"><button data-l="sv" aria-pressed="${!en}">Svenska</button><button data-l="en" aria-pressed="${en}">Svenska + English</button></div>
   <div class="reader">${r.sv.map((p,i)=>`<div class="para">${spkBtn(p,'sm')}<div><p>${esc(p)}</p>${en&&r.en[i]?`<p class="enp">${esc(r.en[i])}</p>`:''}</div></div>`).join('')}</div>
   <p class="small muted">Tips från guiden: läs en gång, lyssna en gång och återberätta sedan med egna ord utan att titta.</p>`;
   $$('[data-l]',st).forEach(b=>b.onclick=()=>{en=b.dataset.l==='en';draw()})};
  draw();ft.innerHTML=`<button class="btn block" id="chk">Jag har läst</button>`;$('#chk').onclick=()=>{SES.i++;SES.xp+=3;showQ()}}
function rGram(q,st,ft){const g=q.g;let lang='en';
  const draw=()=>{const rules=lang==='en'?g.ren:g.rsv;
   st.innerHTML=`<div class="qlabel">Grammatik · ${esc(U[g.u].n)}</div><div class="gtitle">${mooseHTML('think','mz sm')}<div><h1>${esc(g.ti)}</h1><p class="muted" style="margin:2px 0 0">${esc(g.en)}</p></div></div>
   <div class="seg"><button data-l="en" aria-pressed="${lang==='en'}">English</button><button data-l="sv" aria-pressed="${lang==='sv'}">Svenska</button></div>
   <section class="gcard"><h3>${lang==='en'?'The rule':'Regeln'}</h3><ul class="rules">${rules.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></section>
   <section class="gcard"><h3>${lang==='en'?'Pattern':'Mönster'}</h3><div class="gtable"><table><thead><tr>${g.tb.h.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${g.tb.r.map(r=>`<tr>${r.map((c,i)=>`<td${i===0?' class="k"':''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>
   <section class="gcard"><h3>${lang==='en'?'Examples':'Exempel'}</h3><ul class="exl">${g.ex.map(([sv,en])=>`<li>${spkBtn(sv,'sm')}<div><b>${esc(sv)}</b><span>${esc(en)}</span></div></li>`).join('')}</ul></section>
   <section class="gcard"><h3>${lang==='en'?'Common mistakes':'Vanliga misstag'}</h3><ul class="pit">${g.pit.map(([w,r,why])=>`<li><div><s>${esc(w)}</s><b>${esc(r)}</b><span>${esc(why)}</span></div></li>`).join('')}</ul></section>`;
   $$('[data-l]',st).forEach(b=>b.onclick=()=>{lang=b.dataset.l;draw()})};
  draw();ft.innerHTML=`<button class="btn block" id="chk">Öva nu · ${g.pr.length} frågor</button>`;$('#chk').onclick=()=>{SES.i++;SES.xp+=2;showQ()}}
function rNote(q,st,ft){const l=q.l;let lang='en';
  const draw=()=>{const ps=lang==='en'?l.en:l.sv;st.innerHTML=`<div class="qlabel">Grammatik · ${esc(U[l.c].n)}</div><h1 style="font-size:24px">${esc(l.ti)}</h1><div class="seg"><button data-l="en" aria-pressed="${lang==='en'}">English</button><button data-l="sv" aria-pressed="${lang==='sv'}">Svenska</button></div>
   <div class="reader">${(ps.length?ps:l.en).map(p=>`<p style="font-size:16px">${esc(p)}</p>`).join('')}</div>`;
   $$('[data-l]',st).forEach(b=>b.onclick=()=>{lang=b.dataset.l;draw()})};
  draw();ft.innerHTML=`<button class="btn block" id="chk">Klart</button>`;$('#chk').onclick=()=>{SES.i++;SES.xp+=3;showQ()}}

function finishSession(){
  if(SES.daily&&P.dm!==DAY()){P.dm=DAY();P.dmN=(P.dmN||0)+1}
  if(SES.pass)markPass(SES.pass);
  if(SES.vn)vnS().r[SES.vn]=[SES.right,SES.graded,DAY()];
  if(SES.np){const n=npS();n.dr[SES.np]=[SES.right,SES.graded,DAY()]}
  const s=SES,secs=Math.round((Date.now()-s.start)/1000),acc=s.graded?Math.round(s.right/s.graded*100):100;
  let xp=s.noXP?0:s.xp+(s.graded?10:0)+(acc===100&&s.graded>=5?5:0);
  const ui=s.station?s.station.ui:-1,wasDone=ui>=0&&unitDone(ui);
  if(s.station){const prev=P.done[s.station.id]||0;P.done[s.station.id]=Math.min(3,prev+1);
    if(s.station.kind==='words')s.station.ws.forEach(w=>{const k='w'+w.i;if(!P.srs[k])P.srs[k]=[1,DAY()+1,1,0]})}
  if(xp)addXP(xp);else save();
  const chapter=ui>=0&&!wasDone&&unitDone(ui);const nw=checkBadges();
  const st=$('#stage'),ft=$('#foot');$('#pbar').style.width='100%';
  const goal=(P.days[DAY()]||0)>=P.goal&&(P.days[DAY()]||0)-xp<P.goal;
  st.innerHTML=`<div class="done-hero">${chapter?sceneHTML(ui,'banner donebanner'):''}${mooseHTML(chapter?'cheer':moodFor(acc/100))}<div class="eyebrow">${esc(s.title)}</div>
   <h1>${chapter?`${esc(/^G/.test(U[ui].code)?U[ui].n:U[ui].lab)} klart!`:acc>=90?'Toppen!':acc>=70?'Bra jobbat!':acc>=50?'Bra kämpat!':'Ingen fara, vi tar det igen!'}</h1>
   <p class="muted" style="margin:0">${chapter?`Du har klarat alla lektioner i ${esc(U[ui].n)}.`:s.station?`Lektionen har nu ${P.done[s.station.id]} av 3 kronor.`:s.daily?'Dagens mening är klar. Ny mening i morgon.':'Övningen är klar.'}</p>
   ${newBadgesHTML(nw)}
   <div class="kpis"><div class="card kpi"><b>+${xp}</b><span>XP</span></div><div class="card kpi"><b>${acc}%</b><span>Rätt</span></div><div class="card kpi"><b>${Math.floor(secs/60)}:${String(secs%60).padStart(2,'0')}</b><span>Tid</span></div></div>
   ${goal?`<p class="goalhit">${I.fire} Dagens mål är nått${streakNow()>1?` · ${streakNow()} dagar i rad`:''}</p>`:''}</div>${!s.civ&&SF.length?sfFactHTML():''}`;
  const nx=s.station?nextStation():null;
  ft.innerHTML=`${nx?`<button class="btn block" id="nx">Nästa lektion: ${esc(nx.ti)}</button>`:''}<button class="btn ${nx?'ghost':''} block" id="home">Tillbaka</button>`;
  beep(true);if(acc>=80||chapter||nw.length||goal)confetti();
  $('#home').onclick=()=>endSession();if(nx)$('#nx').onclick=()=>{SES=null;startStation(nx)};
}
function endSession(){stopSpeak();
  try{if(history.state&&history.state.sfi){history.back();return}}catch(e){}
  SES=null;render()}
function pageOpened(){try{if(history.state&&history.state.sfi)history.replaceState({sfi:1},'');else history.pushState({sfi:1},'')}catch(e){}}
window.addEventListener('popstate',()=>{if(SES){clearInterval(MT);stopRec();stopMockAudio();stopNewsAudio();stopSpeak();;SES=null;render()}});
function examResults(again){
  const s=SES;const items=s.examItems||(s.examItems=s.log.filter(l=>l.q.type!=='intro'));const n=items.length;
  let pts=0;items.forEach(l=>pts+=l.ok?1:l.half?.5:0);pts=Math.round(pts*10)/10;
  const pct=n?pts/n:0;let band='';
  if(s.exam==='test3')band=pts>=16?'Starkt resultat på kapitel 8–9. Repetera de fel du har kvar i morgon.':'Sikta på minst 16 av 20. Fel på presens particip: läs lektionen om -nde/-ende. Fel på tempus: öva tidslinjen före nu, nu, efter nu och före då, då, efter då.';
  else if(s.exam==='test1')band=pts>=16?'Du nådde guidens mål på minst 16 av 20.':'Guidens mål är minst 16 av 20. Fel på substantiv eller adjektiv: repetera lektion 1–5. Fel på satt/suttit eller lade/låg: öva lektion 7. Svårt med ordföljd: lektion 15–16.';
  else if(s.exam==='test2'){const p40=pts/n*40;band=p40>=34?'34–40: god återgivning. Förklara varför svaren fungerar och träna flyt.':p40>=26?'26–33: gå tillbaka till den svaga lektionen och gör om just de frågorna i morgon.':'Under 26: öva ett grammatikområde i taget med kortare meningar och gör sedan om provet.'}
  else if(s.exam==='civ')band=pct>=.8?'Starkt! Du kan Sverige i fokus bra. Felen ligger nu i din repetition.':pct>=.6?'Bra grund. Läs kapitlen där du svarade fel och gör sedan om provet.':'Öva ett kapitel i taget under Öva ett kapitel, och gör sedan om provet.';
  else band=pct>=.8?'Starkt resultat.':pct>=.6?'Bra grund. Felen ligger nu i din repetition.':'Felen ligger nu i din repetition. Öva dem i lugn takt.';
  if(!again){addXP(Math.round(pts)+10);if(s.pass)markPass(s.pass)}
  P.tests[s.exam]=[pts,n,DAY()];save();
  const st=$('#stage'),ft=$('#foot');$('#pbar').style.width='100%';ft.className='sfoot';
  const ansOf=l=>(l.q.ans||l.q.model||'').replace(/^SV:\s*/,'');
  if(!again){const nw=checkBadges();s.nw=nw;if(pct>=.8)confetti()}
  st.innerHTML=`<div class="done-hero">${mooseHTML(moodFor(pct))}<div class="eyebrow">${esc(s.title)}</div><h1>${pts} av ${n}</h1>${newBadgesHTML(s.nw||[])}<p class="muted" style="margin:0;max-width:44ch">${esc(band)}</p>${s.remarked?'<p class="small" style="margin:0;color:var(--good);font-weight:700">Claude har rättat om dina skrivna svar.</p>':''}</div>
   <div class="review card" style="padding:4px 14px"><ul>${items.map((l,i)=>`<li><div class="row" style="align-items:flex-start"><span style="min-width:0"><span class="small muted">${i+1}.</span> ${esc(l.q.prompt||l.q.label||'')}${l.q.big&&!l.q.prompt?` <b>${l.q.big}</b>`:''}</span><span class="${l.ok?'ok':'no'}">${l.ok?'✓':l.half?'½':'✗'}</span></div>
     ${l.user!=null&&l.q.type!=='open'?`<div class="small">Ditt svar: <b>${esc(l.user||'–')}</b></div>`:''}
     ${l.ai&&l.ai.feedback_en?`<div class="small" style="color:var(--accent)">Claude: ${esc(l.ai.feedback_en)}</div>`:''}
     ${!l.ok?`<div class="small" style="color:var(--good)">${l.half?'Guidens svar':'Rätt svar'}: <b>${esc(ansOf(l))}</b></div>${l.q.fb?`<div class="small muted">${esc(l.q.fb)}</div>`:''}${l.q.type==='type'&&l.q.x?`<button class="linkbtn" data-fix="${i}">Mitt svar var rätt</button>`:''}`:''}</li>`).join('')}</ul></div>`;
  $$('[data-fix]',st).forEach(b=>b.onclick=()=>{const l=items[+b.dataset.fix];l.ok=true;l.half=false;if(l.q.key)grade(l.q.key,true);examResults(true)});
  const cand=items.map((l,i)=>[l,i]).filter(([l])=>!l.ok&&!l.ai&&l.q.type==='type'&&(l.user||'').trim());
  ft.innerHTML=`${AI&&cand.length?`<button class="btn ghost block" id="remark">${I.pen} Låt Claude rätta om ${cand.length} skrivna svar</button>`:''}<button class="btn block" id="home">Klar</button>`;$('#home').onclick=()=>endSession();
  const rm=$('#remark');if(rm)rm.onclick=async()=>{rm.outerHTML=WAIT('Claude rättar dina svar…');
    try{const res=await aiBatch(cand.map(([l],k)=>({id:k+1,task:[l.q.prompt||l.q.label||'',l.q.big&&!l.q.prompt?l.q.big.replace(/<[^>]+>/g,''):''].join(' ').trim(),model:l.q.ans,answer:l.user})));
      if(!SES||SES.examItems!==items)return;
      res.forEach(r=>{const c=cand[(+r.id)-1];if(!c)return;const l=c[0];l.ai=r;if(r.verdict==='correct'){l.ok=true;if(l.q.key)grade(l.q.key,true)}else if(r.verdict==='almost'){l.half=true}});
      SES.remarked=true;examResults(true)}
    catch(e){const w=$('.aiwait',ft);if(w)w.outerHTML=`<div class="hint" style="text-align:center">${esc(aiFail(e))}</div>`}};
}

/* ---------- Nationellt prov, kurs D: mock exams ---------- */
/* ---------- the exam section (NP): data and shared pieces ---------- */
const NP=D.NP||{T:[],SK:[],DAYS:[],DR:[],TA:[]},NPT=NP.T,NPDAY='2027-01-29';
const tx=a=>Array.isArray(a)?(P.lang==='en'?a[1]:a[0]):(a||'');
const npTask=t=>({key:t.key,n:t.n,kind:t.kind,tt:t.tt,task:t.task,bul:t.bul,p:t.p,src:t.src,model:t.p.map(x=>x[1]).join('\n\n')});
((D.MK&&D.MK.mocks)||[]).forEach(m=>m.skriva.forEach(t=>{const x=NPT.find(y=>y.key===m.id+'_'+t.n);if(x)Object.assign(t,npTask(x))}));
function npS(){const n=P.np=P.np||{};n.done=n.done||{};n.dr=n.dr||{};return n}
const npSrcHTML=t=>t&&t.src?`<blockquote class="npsrc" data-notr>${t.src.split('\n').map((l,i,a)=>i===0?`<b>${esc(l)}</b>`:i===a.length-1?`<i>${esc(l)}</i>`:`<p>${esc(l)}</p>`).join('')}</blockquote>`:'';
const npBulHTML=t=>t&&t.bul?`<ol class="npbl" data-notr>${t.bul.map(b=>`<li>${esc(b)}</li>`).join('')}</ol>`:'';
function npModelHTML(t){if(!t.p)return `<p>${esc(t.model)}</p>`;
  return `<div class="npm" data-notr>${t.p.map(([r,x,b])=>`<div class="npp r-${r}"><p>${esc(x)}</p>${b.length?`<span class="npt">${P.lang==='en'?'Bullet':'Punkt'} ${b.map(i=>i+1).join(', ')}</span>`:''}</div>`).join('')}</div>`}
function npSkelHTML(k,compact){return k?`<ol class="npsk ${compact?'cmp':''}" data-notr>${k.rows.map(([r,w,st])=>`<li class="r-${r}"><b>${esc(tx(w))}</b><p>${esc(st)}</p></li>`).join('')}</ol>`:''}
const npCritHTML=()=>`<ul class="npcr" data-notr>${NP.CRIT.map(([a,b])=>`<li><label><input type="checkbox"><span><b>${esc(tx(a))}</b>${esc(tx(b))}</span></label></li>`).join('')}</ul>`;
let WCLK=null;
function npClock(b){clearInterval(WCLK);const end=Date.now()+45*60000;const sp=$('span',b);b.classList.add('on');
  const say=()=>{if(!b.isConnected){clearInterval(WCLK);return}const left=Math.round((end-Date.now())/1000),el=2700-left;
    const ph=el<300?['Läs','Read']:el<600?['Planera','Plan']:el<2100?['Skriv','Write']:['Kontrollera','Check'];
    sp.setAttribute('data-notr','');sp.textContent=left>0?`${fmtT(left)} · ${tx(ph)}`:tx(['Tiden är slut','Time is up']);if(left<=0){clearInterval(WCLK);beep(true)}};
  say();WCLK=setInterval(say,1000)}
function npCopy(t,text){text=(text||'').trim();if(text.split(/\s+/).length<20)return toast('Skriv lite mer först');
  const msg=`Bedöm min text som en examinator på nationella provet i sfi kurs D. Explain in simple English.\n\nUppgift (${t.kind}): ${t.task}${t.src?`\n\nInsändaren: ${t.src}`:''}\n\nPunkter som måste vara med:\n${(t.bul||[]).map((b,i)=>`${i+1}. ${b}`).join('\n')}\n\nMin text:\n${text}\n\nSvara med: 1) skulle texten få poäng, ja eller nej, och varför; 2) vilka punkter som är besvarade; 3) hur strukturen fungerar; 4) mina fem viktigaste språkfel med rättning och regel; 5) min text rättad.`;
  navigator.clipboard.writeText(msg).then(()=>toast('Kopierat. Klistra in i Claude.')).catch(()=>sheet(`<div class="row"><h2>Kopiera texten</h2><button class="iconbtn" data-close aria-label="Stäng">${I.x}</button></div><textarea class="codebox" style="min-height:260px">${esc(msg)}</textarea>`,(p,close)=>{$('[data-close]',p).onclick=close;$('textarea',p).select()}))}
/* two checks for the writing workshop: base form after helper verbs, and en/ett */
const NPPRES=new Map(),NPGEN={};
W.forEach(w=>{if(w.t==='v'&&w.f&&w.f[0]&&!/\s/.test(w.w)&&!/\s/.test(w.f[0])&&w.f[0]!==w.w)NPPRES.set(w.f[0].toLowerCase(),w.w);if(w.t==='n'&&!/\s/.test(w.w))(NPGEN[w.w.toLowerCase()]=NPGEN[w.w.toLowerCase()]||new Set()).add(w.g)});
Object.entries({ett:'ord jobb förslag problem råd tips mejl brev hus möte språk land år barn liv samhälle stycke exempel',en:'bil stad dag vecka kurs text vän lägenhet skola fråga idé lösning familj tid plats sak'}).forEach(([g,l])=>l.split(' ').forEach(n=>{if(!NPGEN[n])NPGEN[n]=new Set([g])}));
[['är','vara'],['har','ha'],['blir','bli'],['använder','använda'],['gör','göra'],['går','gå'],['kommer','komma'],['ser','se'],['tar','ta'],['skriver','skriva'],['läser','läsa'],['pratar','prata'],['köper','köpa'],['lär','lära'],['bor','bo'],['arbetar','arbeta'],['hjälper','hjälpa'],['försöker','försöka'],['tränar','träna'],['äter','äta']].forEach(([a,b])=>NPPRES.set(a,b));
function npInf(t){const out=[];for(const m of t.matchAll(/(^|[^a-zåäöé])(ska|skulle|vill|ville|kan|kunde|måste|brukar|brukade|borde|försöka|försöker|börjar|började|att)[^\S\n]+(?:(inte|också|alltid|aldrig|bara|gärna)[^\S\n]+)?([a-zåäöé]+)/gi)){const w=m[4].toLowerCase();if(NPPRES.has(w))out.push(`${m[2]} ${m[3]?m[3]+' ':''}${m[4]} → ${m[2]} ${m[3]?m[3]+' ':''}${NPPRES.get(w)}`)}return out}
function npEnEtt(t){const out=[];const ok=(g,n)=>!NPGEN[n]||NPGEN[n].has(g);for(const m of t.matchAll(/(^|[^a-zåäöé])(en|ett)\s+([a-zåäöé]+)(?:\s+([a-zåäöé]+))?/gi)){const g=m[2].toLowerCase(),a=m[3].toLowerCase(),b=(m[4]||'').toLowerCase();
  if(NPGEN[a]){if(!ok(g,a))out.push(`${m[2]} ${m[3]} → ${g==='en'?'ett':'en'} ${m[3]}`)}
  else if(b&&NPGEN[b]&&!ok(g,b)&&!/s$/.test(a)&&!['del','par','massa','gång','av','till','och','som','med','i','på','för','att','är','var','har'].includes(a))out.push(`${m[2]} ${m[3]} ${m[4]} → ${g==='en'?'ett':'en'} … ${m[4]}`)}return out}

const MK=(D.MK&&D.MK.mocks)||[], MKI=(D.MK&&D.MK.info)||{parts:[],note:''};
const PART={lasaA:['Läsa A','Läsförståelse, häfte A',45],lasaB:['Läsa B','Läsförståelse, häfte B',45],hora:['Höra','Hörförståelse',35],skriva:['Skriva','Två texter',90],tala:['Tala','Enskilt och i par',15]};
const PART_HELP={lasaA:'Läs texterna och svara på frågorna. Du kan gå fram och tillbaka mellan sidorna.',lasaB:'Längre texter: rubriker till stycken, åsikter och syfte, och frågor som ska paras ihop med svar.',
  hora:'Läs frågorna först. Tryck sedan på Spela upp. Du får lyssna två gånger. Texten visas inte förrän du är klar.',
  skriva:'Du har 90 minuter för båda texterna. Skriv på svenska, tänk på vem du skriver till och svara på alla delar av uppgiften.',
  tala:'Läs kortet, förbered dig en minut och prata sedan högt. Appen kan läsa upp samtalsfrågorna som en partner.'};
const fmtT=s=>`${Math.floor(s/60)}:${String(Math.max(0,s)%60).padStart(2,'0')}`;
const paraHTML=b=>String(b).split(/\n\n+/).map(p=>{const ls=p.split('\n');
  if(ls.length>1&&ls.every(l=>l.includes('|')))return `<div class="gtable"><table><tbody>${ls.map((l,i)=>`<tr>${l.split('|').map((c,j)=>i===0&&ls[0].split('|').length>2?`<th>${esc(c.trim())}</th>`:`<td${j===0?' class="k"':''}>${esc(c.trim())}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  return `<p>${ls.map(esc).join('<br>')}</p>`}).join('');
function mockItems(pg){// list of scorable items on a page: [{a, o, q}]
  if(pg.t.qs)return pg.t.qs.map(q=>({q:q.q,a:q.a,o:shuffle(q.o),e:q.e}));
  if(pg.t.gaps)return pg.t.gaps.map((g,i)=>({q:`Lucka ${i+1}`,a:g.a,o:shuffle(g.o)}));
  if(pg.t.match)return pg.t.match.map(m=>({q:m.t,a:m.a,o:pg.mopts}));
  return []}
function buildMock(mocks,parts){const pages=[];
  for(const part of parts){pages.push({kind:'intro',part});
    for(const m of mocks){
      if(part==='lasaA'||part==='lasaB'||part==='hora')m[part].forEach(t=>pages.push({kind:part==='hora'?'clip':'text',part,t,m,mopts:t.match?shuffle([...t.match.map(x=>x.a),...t.extra]):null,plays:0}));
      if(part==='skriva')m.skriva.forEach(t=>pages.push({kind:'write',part,t,m}));
      if(part==='tala')m.tala.forEach(t=>pages.push({kind:'talk',part,t,m}));
    }}
  pages.forEach(p=>{p.items=p.kind==='text'||p.kind==='clip'?mockItems(p):[];p.sel=p.items.map(()=>null)});
  return pages}
let MT=null;// exam clock
function runMock(cfg){// cfg: {id,title,mocks:[...],parts:[...]}
  const pages=buildMock(cfg.mocks,cfg.parts);
  SES={mock:true,cfg,pages,i:0,start:Date.now(),partStart:{},write:{},talk:{}};pageOpened();
  root.innerHTML=`<div class="session" style="--lc:var(--sign)"><div class="shead"><button class="back" id="quit" aria-label="Stäng">${I.x}</button><div class="prog"><i id="pbar" style="width:0"></i></div><span class="chip" id="clock">0:00</span></div><div class="stage" id="stage"></div><div class="sfoot" id="foot"></div></div>`;
  $('#quit').onclick=()=>{clearInterval(MT);stopRec();stopMockAudio();endSession()};
  clearInterval(MT);MT=setInterval(tickMock,1000);mockPage()}
function tickMock(){if(!SES||!SES.mock){clearInterval(MT);return}const c=$('#clock');if(!c)return;
  const pg=SES.pages[SES.i];if(!pg){c.textContent='';return}const ps=SES.partStart[pg.part];
  if(!ps){c.textContent=PART[pg.part][0];return}
  const el=Math.round((Date.now()-ps)/1000),lim=PART[pg.part][2]*60;
  if(pg.part==='skriva'){const left=lim-el;c.textContent=(left<0?'+':'')+fmtT(Math.abs(left));c.classList.toggle('late',left<0);if(left===0)toast('Tiden för Skriva är slut. Avsluta din text.')}
  else{c.textContent=fmtT(el);c.classList.toggle('late',el>lim)}}
function mockPage(){stopRec();stopMockAudio();const s=SES,pg=s.pages[s.i],st=$('#stage'),ft=$('#foot');stopSpeak();
  if(!pg)return mockResults();
  $('#pbar').style.width=(s.i/s.pages.length*100)+'%';st.scrollTop=0;ft.className='sfoot';
  const nav=(next='Nästa',ok=true)=>{ft.innerHTML=`<div class="navrow">${s.i>0&&s.pages[s.i-1].part===pg.part&&s.pages[s.i-1].kind!=='intro'?'<button class="btn ghost" id="prev">Föregående</button>':''}<button class="btn" id="next" ${ok?'':'disabled'}>${next}</button></div>`;
    const pv=$('#prev');if(pv)pv.onclick=()=>{s.i--;mockPage()};$('#next').onclick=()=>{s.i++;mockPage()}};
  const lastOfPart=s.i+1>=s.pages.length||s.pages[s.i+1].part!==pg.part;
  const nextLabel=lastOfPart?(s.i+1>=s.pages.length?'Lämna in provet':`Klar med ${PART[pg.part][0]}`):'Nästa';
  const P_=PART[pg.part];const pnum=s.pages.slice(0,s.i+1).filter(p=>p.part===pg.part&&p.kind!=='intro').length,ptot=s.pages.filter(p=>p.part===pg.part&&p.kind!=='intro').length;
  const lab=`<div class="qlabel">${esc(P_[0])}${pg.kind!=='intro'?` · ${pnum} av ${ptot}`:''}</div>`;
  if(pg.kind==='intro'){
    const nItems=s.pages.filter(p=>p.part===pg.part).reduce((a,p)=>a+p.items.length,0);
    st.innerHTML=`<div class="done-hero" style="padding-top:8px"><div class="medal">${pg.part==='hora'?I.ear:pg.part==='skriva'?I.pen:pg.part==='tala'?I.spk:I.book}</div><div class="eyebrow">${esc(s.cfg.title)}</div><h1>${esc(P_[0])}</h1><p class="muted" style="margin:0;max-width:40ch">${esc(PART_HELP[pg.part])}</p>
     <div class="kpis"><div class="card kpi"><b>${ptot}</b><span>${pg.part==='skriva'||pg.part==='tala'?'Uppgifter':'Texter'}</span></div>${nItems?`<div class="card kpi"><b>${nItems}</b><span>Frågor</span></div>`:''}<div class="card kpi"><b>${P_[2]}</b><span>Minuter${pg.part==='skriva'?'':', ca'}</span></div></div></div>`;
    ft.innerHTML=`<button class="btn block" id="next">Starta ${esc(P_[0])}</button>`;$('#next').onclick=()=>{s.partStart[pg.part]=s.partStart[pg.part]||Date.now();s.i++;mockPage()};tickMock();return}
  tickMock();
  const qsHTML=()=>pg.items.map((it,k)=>{
    if(pg.t.gaps)return '';
    if(pg.t.match)return `<div class="xq"><p class="xqq"><span class="xn">${k+1}</span>${esc(it.q)}</p><select class="xsel" data-k="${k}"><option value="">Välj…</option>${it.o.map((o,j)=>`<option value="${j}" ${pg.sel[k]===j?'selected':''}>${esc(o)}</option>`).join('')}</select></div>`;
    return `<div class="xq"><p class="xqq"><span class="xn">${k+1}</span>${esc(it.q)}</p><div class="xopts">${it.o.map((o,j)=>`<button class="xo ${pg.sel[k]===j?'sel':''}" data-k="${k}" data-j="${j}"><span class="k">${'ABCD'[j]}</span>${esc(o)}</button>`).join('')}</div></div>`}).join('');
  const bindQs=()=>{$$('.xo',st).forEach(b=>b.onclick=()=>{const k=+b.dataset.k,j=+b.dataset.j;pg.sel[k]=j;$$(`.xo[data-k="${k}"]`,st).forEach(x=>x.classList.toggle('sel',x===b))});
    $$('.xsel',st).forEach(el=>el.onchange=()=>{pg.sel[+el.dataset.k]=el.value===''?null:+el.value})};
  if(pg.kind==='text'){const t=pg.t;
    let body;
    if(t.gaps){let html=esc(t.body);t.gaps.forEach((g,i)=>{html=html.replace(`{${i+1}}`,`<select class="xsel inl" data-k="${i}" aria-label="Lucka ${i+1}"><option value="">(${i+1})</option>${pg.items[i].o.map((o,j)=>`<option value="${j}" ${pg.sel[i]===j?'selected':''}>${esc(o)}</option>`).join('')}</select>`)});body=`<p>${html}</p>`}
    else body=paraHTML(t.body);
    st.innerHTML=lab+`<div class="xtext card"><span class="eyebrow">${esc(t.kind)}</span><h3>${esc(t.title)}</h3><div class="reader">${t.match&&t.kind!=='Intervju'?t.match.map((m,i)=>`<p><b class="xn">${i+1}</b>${esc(m.t)}</p>`).join(''):t.match?'':body}</div></div>
     ${t.gaps?'<p class="hint">Välj det ord som passar i varje lucka.</p>':t.match?`<p class="hint">${t.kind==='Intervju'?'Välj rätt svar till varje fråga. Ett svar blir över.':'Välj rätt rubrik till varje stycke. Två rubriker blir över.'}</p>`:''}<div class="xqs">${t.match&&t.kind!=='Intervju'?pg.items.map((it,k)=>`<div class="xq"><p class="xqq"><span class="xn">${k+1}</span>Stycke ${k+1}</p><select class="xsel" data-k="${k}"><option value="">Välj rubrik…</option>${it.o.map((o,j)=>`<option value="${j}" ${pg.sel[k]===j?'selected':''}>${esc(o)}</option>`).join('')}</select></div>`).join(''):qsHTML()}</div>`;
    bindQs();nav(nextLabel);return}
  if(pg.kind==='clip'){const t=pg.t;
    const draw=()=>{st.innerHTML=lab+`<div class="xtext card"><span class="eyebrow">${esc(t.kind)}</span><h3>${esc(t.title)}</h3>
      <div class="playrow"><button class="btn" id="play" ${pg.plays>=2?'disabled':''}>${I.spk} ${pg.plays===0?'Spela upp':pg.plays===1?'Spela igen':'Du har lyssnat två gånger'}</button><span class="hint">${pg.plays}/2</span></div>
      ${t.lines.some(l=>l.s==='B')?'<p class="hint" style="margin:0">Två personer pratar.</p>':''}</div><div class="xqs">${qsHTML()}</div>`;
     bindQs();const pb=$('#play');if(pb)pb.onclick=()=>{pg.plays++;draw();playClip(t)}};
    draw();nav(nextLabel);return}
  if(pg.kind==='write'){const t=pg.t,key=pg.m.id+'_'+t.n;
    st.innerHTML=lab+`<div class="xtext card"><span class="eyebrow">Uppgift ${t.n} · ${esc(t.kind)}</span><p style="font-size:16px;line-height:1.55;margin:6px 0 0">${esc(t.task)}</p>${npSrcHTML(t)}${npBulHTML(t)}</div>
     <div class="typebox"><textarea id="inp" class="tall" placeholder="Skriv din text här">${esc(s.write[key]=s.write[key]||((P.npw||{})[key]&&P.npw[key].d===DAY()?P.npw[key].t:''))}</textarea><div class="keys">${['å','ä','ö'].map(k=>`<button data-k="${k}" tabindex="-1">${k}</button>`).join('')}</div></div><p class="hint" id="wc"></p>`;
    const inp=$('#inp'),wc=()=>{const n=(inp.value.trim().match(/\S+/g)||[]).length;$('#wc').textContent=`${n} ord · sikta på 150–250 ord`};
    const keep=()=>{P.npw=P.npw||{};P.npw[key]={d:DAY(),t:inp.value};saveSoon()};inp.oninput=()=>{s.write[key]=inp.value;wc();keep()};wc();
    $$('[data-k]',st).forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{const p=inp.selectionStart??inp.value.length;inp.value=inp.value.slice(0,p)+b.dataset.k+inp.value.slice(p);inp.setSelectionRange(p+1,p+1);inp.focus();s.write[key]=inp.value;wc()}});
    nav(nextLabel);return}
  if(pg.kind==='talk'){const t=pg.t,key=pg.m.id+'_'+t.n;const T=s.talk[key]=s.talk[key]||{g:null};let tm=null;
    st.innerHTML=lab+`<div class="xtext card talkcard"><span class="eyebrow">Uppgift ${t.n} · ${esc(t.kind)}</span><h3>${esc(t.task)}</h3><ul class="rules">${t.help.map(h=>`<li>${esc(h)}</li>`).join('')}</ul></div>
     <div class="playrow"><button class="btn ghost" id="prep">Förbered 1 min</button><button class="btn" id="rec">${I.mic} Spela in svar</button><span class="chip" id="tt">${fmtT(t.sec||(t.n===1?180:300))}</span><button class="linkbtn" id="tstop" hidden>Stoppa klockan</button></div>
     <div id="live" class="card livebox" hidden></div><div id="recres"></div>
     ${t.partner?`<section class="gcard"><h3>Samtalspartner</h3><p class="hint" style="margin:0 0 8px">Tryck på en fråga för att höra den. Svara högt och ge skäl för din åsikt. Fråga också vad din partner tycker.</p><ul class="exl">${t.partner.map(p=>`<li>${spkBtn(p,'sm')}<div><b>${esc(p)}</b></div></li>`).join('')}</ul></section>`:''}
     <section class="gcard"><h3>Tips</h3><ul class="rules"><li>Börja med en mening som svarar på frågan direkt.</li><li>Ge exempel från ditt eget liv.</li><li>Använd bindeord: först, sedan, eftersom, men, till exempel, därför, å ena sidan … å andra sidan.</li>${t.partner?'<li>Visa att du lyssnar: Jag håller med dig. Hur menar du? Det har jag inte tänkt på.</li>':''}</ul></section>
     <div id="tmodel"></div>`;
    const tstop=()=>{clearInterval(tm);const b=$('#tstop');if(b)b.hidden=true;const tt=$('#tt');if(tt&&!REC)tt.textContent=fmtT(t.sec||(t.n===1?180:300))};
    const run=(sec,label)=>{clearInterval(tm);let left=sec;const tt=$('#tt');tt.textContent=fmtT(left);const b=$('#tstop');if(b){b.hidden=false;b.onclick=tstop}
      tm=setInterval(()=>{if(!$('#tt')){clearInterval(tm);return}left--;tt.textContent=left>0?fmtT(left):'Klart';if(left<=0){clearInterval(tm);const b2=$('#tstop');if(b2)b2.hidden=true;beep(true);toast(label)}},1000)};
    const lim=t.sec||(t.n===1?180:300);
    $('#prep').onclick=()=>run(60,'Förberedelsen är slut. Börja prata!');
    const showRes=()=>{const rr=$('#recres');if(!rr)return;rr.innerHTML=talkResHTML(T,t);
      const ta=$('#trx',rr);if(ta)ta.oninput=()=>{T.tr=ta.value;T.ai=null;const sx=$('#tstats',rr);if(sx)sx.innerHTML=talkStats(T)};
      const ab=$('#askt',rr);if(ab)ab.onclick=async()=>{if(talkFacts(T).words<10)return toast('Säg minst ett par meningar först.');ab.outerHTML=WAIT('Claude lyssnar på din text… det kan ta en halv minut');
        try{const j=await AI.json(pTalk(t,T),{modelTier:'default'});if(!j||!['G','nära','IG'].includes(j.grade))throw {code:'invalid_json'};
          if(SES!==s||!$('#recres'))return;j.pts=j.grade==='G'?2:j.grade==='nära'?1:0;T.ai=j;showRes();
          $$('[data-g]',ft).forEach(b=>{b.classList.toggle('sug',+b.dataset.g===j.pts)});$('#recres .aifb')&&$('#recres .aifb').scrollIntoView({behavior:'smooth',block:'start'})}
        catch(e){if(SES!==s)return;const w=$('#recres .aiwait');if(w)w.outerHTML=`<div class="hint">${esc(aiFail(e))}</div>`}}};
    const recBtn=$('#rec'),live=$('#live');
    recBtn.onclick=async()=>{if(REC){stopRec();return}
      if(recBtn.dataset.busy)return;recBtn.dataset.busy=1;clearInterval(tm);live.hidden=false;live.innerHTML='<span class="hint">Startar mikrofonen…</span>';
      try{await startRec(T,lim,r=>{const el=Math.round((Date.now()-r.t0)/1000);const tt=$('#tt');if(tt)tt.textContent=fmtT(Math.max(0,lim-el));const rl=$('#recleft');if(rl)rl.textContent=fmtT(Math.max(0,lim-el))+' kvar';
          if(!$('#live'))return;live.innerHTML=`<span class="eyebrow" style="color:var(--bad)"><span class="recdot"></span>Spelar in</span>${SR&&!r.srErr?`<p>${esc(r.final)}<span class="muted">${esc(r.interim)}</span>${!r.final&&!r.interim?'<span class="hint">Börja prata, texten visas här…</span>':''}</p>`:'<p class="hint">Din webbläsare kan inte skriva ut tal här, men du kan lyssna på dig själv efteråt.</p>'}`},
        ()=>{P.talkN=(P.talkN||0)+1;save();if(!$('#rec'))return;recMode(false);const tt=$('#tt');if(tt)tt.textContent=fmtT(T.dur||0);recBtn.innerHTML=`${I.mic} Spela in igen`;recBtn.classList.remove('stop');live.hidden=true;showRes();beep(true)});
        recBtn.innerHTML=`${I.stop} Stoppa`;recBtn.classList.add('stop');recMode(true);const b=$('#tstop');if(b)b.hidden=true}
      catch(e){live.innerHTML=`<p class="hint">Mikrofonen gick inte att starta${e&&e.name==='NotAllowedError'?' (åtkomst nekad)':''}. Tillåt mikrofonen i webbläsaren, eller öppna sfikompis.com direkt i Safari eller Chrome. Du kan fortfarande prata mot klockan.</p>`;run(lim,'Tiden är slut.')}
      finally{delete recBtn.dataset.busy}};
    if(T.tr!=null||T.url)showRes();
    ft.innerHTML=`<button class="btn block stopbig" id="recstop" hidden>${I.stop} Stoppa inspelningen · <span id="recleft"></span></button><div class="hint rateui" style="text-align:center">${AI?'Spela in ditt svar så kan Claude bedöma det. Välj sedan hur det gick.':'Spela in ditt svar och lyssna. Välj sedan hur det gick.'}</div><div class="rate rateui" style="grid-template-columns:repeat(3,1fr)"><button class="r1" data-g="0">Svårt</button><button class="r2" data-g="1">Ganska bra</button><button class="r3" data-g="2">Bra</button></div>${t.model?'<button class="linkbtn rateui" id="showm">Visa ett exempelsvar</button>':''}`;
    const recMode=on=>{const b=$('#recstop',ft);if(b){b.hidden=!on;b.onclick=()=>stopRec()}$$('.rateui',ft).forEach(x=>x.hidden=on)};
    $$('[data-g]',ft).forEach(b=>{if(T.ai&&+b.dataset.g===T.ai.pts)b.classList.add('sug');b.onclick=()=>{clearInterval(tm);stopRec();T.g=+b.dataset.g;s.i++;mockPage()}});
    const sm=$('#showm');if(sm)sm.onclick=()=>{$('#tmodel').innerHTML=`<div class="card intro" style="border-color:var(--good)"><span class="eyebrow" style="color:var(--good)">Exempelsvar</span><div class="say" style="align-items:flex-start;gap:10px"><p style="margin:0;flex:1;font-size:16px;line-height:1.55">${esc(t.model)}</p>${spkBtn(t.model,'sm')}</div></div>`;sm.remove();$('#tmodel').scrollIntoView({behavior:'smooth'})};
    return}
}
function playLines(lines){if(!TTS)return toast('Uppläsning stöds inte i den här webbläsaren');
  try{speechSynthesis.cancel();const vs=speechSynthesis.getVoices().filter(v=>/^sv/i.test(v.lang));
    const voiceFor=sp=>{if(vs.length<2)return VOICE;const i=sp==='B'?1:0;return vs[i]||VOICE};
    lines.forEach(l=>{const u=new SpeechSynthesisUtterance(l.t);u.lang='sv-SE';const v=voiceFor(l.s);if(v)u.voice=v;
      u.pitch=vs.length<2&&l.s==='B'?1.35:l.s==='N'?.95:1;u.rate=.92*spd();speechSynthesis.speak(u)})}catch(e){}}
function mockScore(s){const out={};
  for(const pg of s.pages){if(!out[pg.part])out[pg.part]={pts:0,n:0,pages:[]};const o=out[pg.part];if(pg.kind!=='intro')o.pages.push(pg);
    pg.items.forEach((it,k)=>{o.n++;if(pg.sel[k]!=null&&it.o[pg.sel[k]]===it.a)o.pts++})}
  for(const part of ['skriva','tala'])if(out[part]){const o=out[part];o.pts=0;o.n=0;
    o.pages.forEach(pg=>{const key=pg.m.id+'_'+pg.t.n;o.n+=2;
      if(part==='tala'){const T=s.talk[key]||{};o.pts+=T.g!=null?T.g:T.ai?T.ai.pts:0}
      else{const a=(s.ai||{})[key],sw=(s.selfW||{})[key];o.pts+=a?a.pts:sw!=null?sw:0;o.self=o.self||(!a&&sw==null)}})}
  return out}
function bandOf(o){const p=o.n?o.pts/o.n:0;return p>=.75?['good','På god väg mot G']:p>=.6?['warn','Nära, öva lite till']:['bad','Behöver mer övning']}
function pWrite(task,kind,text){return `You are an experienced examiner for the Swedish national test for SFI course D (Swedish for immigrants, about CEFR B1). Assess this ${kind==='Formell text'?'formal':'informal'} writing task.
Task: ${task}
Learner's text: ${text}

Judge like the national test: does the text answer every part of the task, is it adapted to the reader and the situation (informal vs formal tone), is it coherent with linking words, is the vocabulary varied enough, and is the language correct enough that a reader understands it without effort? Short or off-topic texts cannot pass.
grade: "G" (would likely pass kurs D), "nära" (close, needs one or two things fixed) or "IG" (not yet).
Reply with only this JSON object:
{"grade":"G|nära|IG","strengths_sv":"one or two short sentences in simple Swedish","improve_sv":"the two most important improvements, in simple Swedish","feedback_en":"two short sentences in English","corrected":"the learner's text rewritten in correct, natural Swedish, keeping their ideas"}`}
function mockResults(again){const s=SES;clearInterval(MT);stopSpeak();
  const sc=mockScore(s);const parts=s.cfg.parts;
  // Läsa A and B are reported together, like the real test
  const rows=[];const lasa=['lasaA','lasaB'].filter(p=>sc[p]);
  if(lasa.length)rows.push(['Läsa',lasa.reduce((a,p)=>({pts:a.pts+sc[p].pts,n:a.n+sc[p].n}),{pts:0,n:0})]);
  ['hora','skriva','tala'].forEach(p=>{if(sc[p])rows.push([PART[p][0],sc[p]])});
  const all=rows.every(([,o])=>bandOf(o)[0]==='good')&&!(sc.skriva&&sc.skriva.self);
  if(!again&&!s.saved){s.saved=true;s.pages.forEach(pg=>{if(pg.kind==='text'||pg.kind==='clip')pg.items.forEach((it,k)=>{const key=mkKey(pg.t,k);const u=pg.sel[k]!=null?it.o[pg.sel[k]]:null;if(key&&u!==it.a)grade(key,false)})});const tot=rows.reduce((a,[,o])=>a+o.pts,0);addXP(Math.round(tot)+15);P.tests[s.cfg.id]=[Math.round(rows.reduce((a,[,o])=>a+o.pts,0)*10)/10,rows.reduce((a,[,o])=>a+o.n,0),DAY()];save()}
  const st=$('#stage'),ft=$('#foot');$('#pbar').style.width='100%';ft.className='sfoot';$('#clock').textContent=fmtT(Math.round((Date.now()-s.start)/1000));
  const rev=part=>sc[part]?sc[part].pages.map(pg=>{
    if(pg.kind==='text'||pg.kind==='clip')return `<li><b>${esc(pg.t.title)}</b> <span class="small muted">${esc(pg.t.kind)}</span>
      ${pg.items.map((it,k)=>{const u=pg.sel[k]!=null?it.o[pg.sel[k]]:null,ok=u===it.a;return `<div class="rv"><span class="${ok?'ok':'no'}">${ok?'✓':'✗'}</span><div><span class="small">${esc(it.q)}</span>${ok?'':`<div class="small">Ditt svar: <b>${esc(u||'–')}</b></div><div class="small" style="color:var(--good)">Rätt svar: <b>${esc(it.a)}</b></div>${it.e?`<div class="small muted">${esc(it.e)}</div>`:''}`}</div></div>`}).join('')}
      ${pg.kind==='clip'?`<details class="small"><summary>Visa vad som sades</summary>${pg.t.lines.map(l=>`<p style="margin:6px 0">${l.s==='N'?'':`<b>${l.s==='A'?'Person 1':'Person 2'}:</b> `}${esc(l.t)} ${spkBtn(l.t,'sm')}</p>`).join('')}</details>`:''}</li>`;
    if(pg.kind==='write'){const key=pg.m.id+'_'+pg.t.n,txt=(s.write[key]||'').trim(),a=(s.ai||{})[key];
      return `<li><b>Skriva, uppgift ${pg.t.n}</b> <span class="small muted">${esc(pg.t.kind)}</span>
       <div class="small" style="margin:6px 0">${txt?esc(txt):'<i>Ingen text skriven.</i>'}</div>
       ${a?`<div class="aifb"><span class="eyebrow">Claude · ${esc(a.grade)}</span><p>${esc(a.strengths_sv||'')}</p><p>${esc(a.improve_sv||'')}</p>${a.feedback_en?`<p class="small muted">${esc(a.feedback_en)}</p>`:''}${a.corrected?`<p class="small">Din text på korrekt svenska: ${esc(a.corrected)}</p>`:''}</div>`:''}
       ${!a&&AI&&txt.split(/\s+/).length>=15?`<button class="btn ghost block" data-ai="${esc(key)}">${I.pen} Låt Claude bedöma texten</button>`:''}
       ${!a?`<div class="rate" style="grid-template-columns:repeat(3,1fr);margin-top:8px">${['IG','nära','G'].map((g,i)=>`<button class="r${i+1} ${(s.selfW||{})[key]===i?'sug':''}" data-sw="${esc(key)}" data-v="${i}">${g==='nära'?'Nära G':g}</button>`).join('')}</div><p class="small muted" style="margin:4px 0 0">${AI?'Eller bedöm själv efter att du har läst exempeltexten.':'Bedöm själv efter att du har läst exempeltexten.'}</p>`:''}
       ${txt?`<button class="linkbtn" data-cp="${esc(key)}">Kopiera texten för bedömning i Claude</button>`:''}<details class="small"><summary>Visa exempeltext</summary>${npModelHTML(pg.t)}</details></li>`}
    if(pg.kind==='talk'){const g=(s.talk[pg.m.id+'_'+pg.t.n]||{}).g;return `<li><b>Tala, uppgift ${pg.t.n}</b> <span class="small muted">${esc(pg.t.task)}</span><div class="small">Din bedömning: <b>${g==null?'–':['Svårt','Ganska bra','Bra'][g]}</b>${(s.talk[pg.m.id+'_'+pg.t.n]||{}).ai?` · Claude: <b>${esc(s.talk[pg.m.id+'_'+pg.t.n].ai.grade)}</b>`:''}</div>${(s.talk[pg.m.id+'_'+pg.t.n]||{}).tr?`<details class="small"><summary>Visa vad du sa</summary><p>${esc(s.talk[pg.m.id+'_'+pg.t.n].tr)}</p></details>`:''}${pg.t.model?`<details class="small"><summary>Visa exempelsvar</summary><p>${esc(pg.t.model)}</p></details>`:''}</li>`}
    return ''}).join(''):'';
  if(!again){s.nw=checkBadges();if(all)confetti()}
  st.innerHTML=`<div class="done-hero">${mooseHTML(all?'cheer':'happy')}${newBadgesHTML(s.nw||[])}<div class="eyebrow">${esc(s.cfg.title)}</div><h1>${all?'Godkänt i alla delar':'Ditt resultat'}</h1><p class="muted" style="margin:0;max-width:42ch">${all?'Om du klarar så här på provdagen ligger du bra till. Gör en annan version för att vara säker.':'Öva den del som är svagast och gör sedan om den.'}</p></div>
   <div class="card list">${rows.map(([n,o])=>{const un=n==='Skriva'&&sc.skriva&&sc.skriva.self;const [c,t]=un?['muted','Inte bedömd än · bedöm dina texter nedan']:bandOf(o);return `<div class="lrow static" style="--rc:var(--${c})"><span class="ri"><b>${Math.round(o.n?o.pts/o.n*100:0)}%</b></span><span class="rt"><b>${esc(n)} · ${Math.round(o.pts*10)/10} av ${o.n}</b><span style="color:var(--${c})">${esc(t)}</span></span></div>`}).join('')}</div>
   <p class="foot">Vägledning, inte en officiell bedömning. Gränserna för G sätts för varje riktigt prov. Här visas grönt från 75 %.</p>
   ${parts.filter(p=>sc[p]).map(p=>`<div class="review card" style="padding:4px 14px"><h3 style="margin:12px 0 4px">${esc(PART[p][0])}</h3><ul>${rev(p)}</ul></div>`).join('')}`;
  $$('[data-sw]',st).forEach(b=>b.onclick=()=>{s.selfW=s.selfW||{};s.selfW[b.dataset.sw]=+b.dataset.v;mockResults(true)});
  $$('[data-cp]',st).forEach(b=>b.onclick=()=>{const pg=s.pages.find(p=>p.kind==='write'&&p.m.id+'_'+p.t.n===b.dataset.cp);npCopy(pg.t,s.write[b.dataset.cp])});
  $$('[data-ai]',st).forEach(b=>b.onclick=async()=>{const k=b.dataset.ai;const pg=s.pages.find(p=>p.kind==='write'&&p.m.id+'_'+p.t.n===k);b.outerHTML=WAIT('Claude läser din text… det kan ta en halv minut');
    try{const j=await AI.json(pWrite(pg.t.task,pg.t.kind,s.write[k]),{modelTier:'default'});if(!j||!['G','nära','IG'].includes(j.grade))throw {code:'invalid_json'};
      if(SES!==s)return;j.pts=j.grade==='G'?2:j.grade==='nära'?1:0;s.ai=s.ai||{};s.ai[k]=j;mockResults(true)}
    catch(e){if(SES!==s)return;const w=$('.aiwait',st);if(w)w.outerHTML=`<div class="hint">${esc(aiFail(e))}</div>`}});
  ft.innerHTML=`<button class="btn block" id="home">Klar</button>`;$('#home').onclick=()=>endSession()}
function startMock(k){
  if(k==='mini'){// 15-minute mixed practice: one short text, one cloze, one listening clip, one matching task
    const m=()=>pick(MK);const a=pick(m().lasaA.filter(t=>t.qs)),c=pick(MK).lasaA.find(t=>t.gaps),h=pick(m().hora),b=pick(m().lasaB.filter(t=>t.match));
    const mk={id:'mini',lasaA:[a,c],lasaB:[b],hora:[h],skriva:[],tala:[]};
    return runMock({id:'mini',title:'Miniprov',mocks:[mk],parts:['lasaA','lasaB','hora']})}
  const [mid,part]=k.split(':');const m=MK.find(x=>x.id===mid);if(!m)return;
  const parts=part==='all'?['lasaA','lasaB','hora','skriva','tala']:part==='lasa'?['lasaA','lasaB']:[part];
  runMock({id:`mock_${mid}_${part}`,title:part==='all'?m.name:`${m.name} · ${part==='lasa'?'Läsa':PART[part][0]}`,mocks:[m],parts})}

/* ---- Tala: record, transcribe, mark ---- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let REC=null;
const BIND=['eftersom','därför','sedan','först','till exempel','dessutom','även om','trots att','å ena sidan','å andra sidan','så att','alltså','till sist','slutligen','jag tycker','enligt mig','jag håller med','medan','innan','efter att','men','när','fast','både','antingen','till skillnad från','på grund av'];
function stopRec(){const r=REC;if(!r)return;REC=null;r.stop=true;clearInterval(r.tm);
  try{r.sr&&r.sr.stop()}catch(e){}
  const fin=()=>{try{r.stream&&r.stream.getTracks().forEach(t=>t.stop())}catch(e){}
    setTimeout(()=>{const T=r.T;T.dur=Math.round((Date.now()-r.t0)/1000);if(SR&&!r.srErr)T.tr=(r.final+' '+r.interim).replace(/\s+/g,' ').trim();T.ai=null;
      if(r.chunks&&r.chunks.length){try{if(T.url)URL.revokeObjectURL(T.url);T.url=URL.createObjectURL(new Blob(r.chunks,{type:(r.mr&&r.mr.mimeType)||'audio/webm'}))}catch(e){}}
      r.onDone&&r.onDone()},SR?700:50)};
  if(r.mr&&r.mr.state!=='inactive'){r.mr.onstop=fin;try{r.mr.stop()}catch(e){fin()}}else fin()}
async function startRec(T,limit,onUpd,onDone){stopRec();
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw {name:'NoMic'};
  const stream=await navigator.mediaDevices.getUserMedia({audio:true});
  const r={T,final:'',interim:'',t0:Date.now(),stream,onDone,chunks:[]};REC=r;
  if(window.MediaRecorder){try{r.mr=new MediaRecorder(stream);r.mr.ondataavailable=e=>{if(e.data&&e.data.size)r.chunks.push(e.data)};r.mr.start(1000)}catch(e){r.mr=null}}
  if(SR){try{const sr=new SR();sr.lang='sv-SE';sr.continuous=true;sr.interimResults=true;
    sr.onresult=e=>{let it='';for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i];if(x.isFinal)r.final+=x[0].transcript.trim()+' ';else it+=x[0].transcript}r.interim=it;onUpd(r)};
    sr.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'||e.error==='language-not-supported')r.srErr=e.error};
    sr.onend=()=>{if(REC===r&&!r.stop&&!r.srErr){r.final+=r.interim?r.interim.trim()+' ':'';r.interim='';try{sr.start()}catch(e){}}};
    sr.start();r.sr=sr}catch(e){r.srErr='start'}}
  onUpd(r);r.tm=setInterval(()=>{onUpd(r);if((Date.now()-r.t0)/1000>=limit){toast('Tiden är slut.');stopRec()}},500)}
function talkFacts(T){const tr=(T.tr||'').toLowerCase(),words=(tr.match(/[a-zåäöé0-9]+/gi)||[]).length,dur=T.dur||0;
  const bind=BIND.filter(b=>new RegExp('(^|[^a-zåäö])'+b.replace(/ /g,'\\s+')+'([^a-zåäö]|$)').test(tr));
  return {words,dur,wpm:dur>=10?Math.round(words/(dur/60)):0,bind}}
function talkStats(T){const f=talkFacts(T);const ok=(c,t)=>`<span class="chip ${c?'okc':''}">${t}</span>`;
  return `${ok(f.dur>=60,`${fmtT(f.dur)} min`)}${T.tr?ok(f.words>=80,`${f.words} ord`)+ok(f.wpm>=70,`${f.wpm||'–'} ord/min`)+ok(f.bind.length>=4,`${f.bind.length} bindeord`):''}`}
function talkResHTML(T,t){const f=talkFacts(T);
  const tips=[];if(f.dur<60)tips.push('Försök prata längre, minst 1–2 minuter. Utveckla med exempel och skäl.');
  if(T.tr){if(f.wpm&&f.wpm<60)tips.push('Du pratar ganska långsamt. Det är okej, men försök hålla flytet utan långa pauser.');
    if(f.bind.length<4)tips.push('Använd fler bindeord, till exempel eftersom, därför, till exempel, dessutom, å andra sidan.');
    if(f.bind.length)tips.push('Bindeord du använde: '+f.bind.join(', ')+'.')}
  return `<section class="gcard"><h3>Din inspelning</h3>${T.url?`<audio controls src="${T.url}" style="width:100%"></audio>`:''}
   <div class="statrow" id="tstats">${talkStats(T)}</div>
   ${T.tr!=null?`<label class="small muted" for="trx">Det telefonen hörde. Rätta bara ord som tydligt blev fel. Ord som ofta hörs fel kan vara ett tips om uttal.</label><div class="typebox"><textarea id="trx">${esc(T.tr)}</textarea></div>`:''}
   ${tips.length?`<ul class="rules small">${tips.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
   ${T.ai?`<div class="aifb"><span class="eyebrow">Claude · ${esc(T.ai.grade==='nära'?'Nära G':T.ai.grade)}</span><p>${esc(T.ai.strengths_sv||'')}</p><p>${esc(T.ai.improve_sv||'')}</p>${T.ai.feedback_en?`<p class="small muted">${esc(T.ai.feedback_en)}</p>`:''}${(T.ai.pron||[]).length?`<p class="small">Öva uttalet: <b>${T.ai.pron.map(esc).join(', ')}</b></p>`:''}${T.ai.better?`<p class="small">Så kan du säga det: ${esc(T.ai.better)} ${spkBtn(T.ai.better,'sm')}</p>`:''}</div>`
     :AI&&T.tr!=null?'<button class="btn ghost block" id="askt">'+I.pen+' Låt Claude bedöma mitt svar</button>':''}</section>`}
function pTalk(t,T){const f=talkFacts(T);return `You are an experienced examiner for the speaking part of the Swedish national test for SFI course D (about CEFR B1). Below is an automatic speech-to-text transcript of the learner speaking. It has no punctuation and may contain recognition errors: a word that makes no sense in context may be a recognition error or a sign of unclear pronunciation, so do not punish it as grammar.
Task type: ${t.kind==='Samtal i par'?'paired discussion (the learner is giving their side of a conversation about the topic and statements)':'individual monologue'}
Task: ${t.task}
Support points on the card: ${t.help.join(' | ')}
Speaking time: ${f.dur} seconds, ${f.words} words.
Transcript: ${T.tr}

Judge like the national test: does the learner answer the task and develop it with examples, reasons and opinions; is the speech connected (linking words, logical order) and long enough; is vocabulary varied enough for the topic; are grammar and word order correct enough to be understood without effort. Very short answers cannot pass.
grade: "G" (would likely pass), "nära" (close) or "IG" (not yet).
Reply with only this JSON object:
{"grade":"G|nära|IG","strengths_sv":"one or two short sentences in simple Swedish","improve_sv":"the two most important improvements, in simple Swedish","feedback_en":"two short sentences in English","pron":["up to 3 words from the transcript that look misheard and are worth practising aloud, or empty"],"better":"a short improved version (3–5 sentences) of what the learner said, in natural spoken Swedish, keeping their ideas"}`}

/* ---- mock mistakes feed the review queue ---- */
const MKREF=new Map(), MKKEY=[];
MK.forEach((m,mi)=>['lasaA','lasaB','hora'].forEach(part=>m[part].forEach((t,ti)=>{const id=MKKEY.length;MKKEY.push([t,part]);MKREF.set(t,id)})));
const mkKey=(t,k)=>MKREF.has(t)?`p${MKREF.get(t)}_${k}`:null;
function mkValid(k){const [a,b]=k.slice(1).split('_').map(Number);const e=MKKEY[a];if(!e)return false;const t=e[0];return b<(t.qs||t.gaps||t.match||[]).length}
function mkQ(k){const [a,b]=k.slice(1).split('_').map(Number);const [t,part]=MKKEY[a]||[];if(!t)return null;
  const base={type:'mc',key:k,label:`Prov · ${part==='hora'?'Höra':'Läsa'} · ${t.kind}`};
  if(t.qs){const q=t.qs[b];const ctx=part==='hora'?{listen:t.lines.map(l=>l.t).join(' ')}:{html:`<details class="ctx"><summary>Visa texten: ${esc(t.title)}</summary><div class="reader">${paraHTML(t.body)}</div></details>`};
    return {...base,...ctx,prompt:q.q,opts:shuffle(q.o),ans:q.a,fb:q.e||''}}
  if(t.gaps){let txt=t.body;t.gaps.forEach((g,i)=>{txt=txt.replace(`{${i+1}}`,i===b?'___':g.a)});const sent=txt.replace(/([.!?])\s+/g,'$1\u0001').split('\u0001').find(x=>x.includes('___'))||txt;
    return {...base,prompt:sent,opts:shuffle(t.gaps[b].o),ans:t.gaps[b].a,fb:'Lucktext: '+t.title}}
  if(t.match){const m=t.match[b];const others=shuffle([...t.match.map(x=>x.a).filter(x=>x!==m.a),...t.extra]).slice(0,3);
    return t.kind==='Intervju'?{...base,prompt:m.t,sub:'Vilket svar passar frågan?',opts:shuffle([m.a,...others]),ans:m.a}
      :{...base,prompt:'Vilken rubrik passar stycket?',html:`<div class="cloze" style="font-size:16px;text-align:left">${esc(m.t)}</div>`,opts:shuffle([m.a,...others]),ans:m.a}}
  return null}

/* ---------- flashcards ---------- */
function runFlash(ws,lc){let i=0,rev=false,stats=[0,0,0,0];SES={flash:true};pageOpened();
  root.innerHTML=`<div class="session" style="--lc:${lc}"><div class="shead"><button class="back" id="quit" aria-label="Stäng">${I.x}</button><div class="prog"><i id="pbar"></i></div><button class="chip" id="dir">SV → EN</button></div><div class="stage" id="stage"></div><div class="sfoot" id="foot"></div></div>`;
  $('#quit').onclick=()=>endSession();
  $('#dir').onclick=()=>{rev=!rev;$('#dir').textContent=rev?'EN → SV':'SV → EN';draw()};
  const draw=()=>{if(i>=ws.length)return done();$('#pbar').style.width=(i/ws.length*100)+'%';const w=ws[i];
    const front=rev?`<div class="bigword" style="font-size:32px">${esc(w.en)}</div>`:`<div class="bigword">${dispH(w)}</div>${spkBtn(disp(w))}`;
    const back=`<div class="bigword" style="font-size:32px">${dispH(w)}</div>${spkBtn(disp(w))}<div style="font-size:18px;font-weight:500">${esc(w.en)}</div>${formsHTML(w)}${w.ex?`<div class="ex" style="text-align:left"><p>${esc(w.ex[0])}</p><p>${esc(w.ex[1])}</p></div>`:''}`;
    $('#stage').innerHTML=`<div class="qlabel">${i+1} av ${ws.length} · ${TYPE[w.t]}</div><div class="fc" id="fc"><div class="fcin"><div class="face card">${front}<span class="hint" style="position:absolute;bottom:14px">Tryck för att vända</span></div><div class="face card back">${back}</div></div></div>`;
    if(!rev)speak(disp(w));
    const fc=$('#fc');fc.onclick=e=>{if(e.target.closest('[data-say]'))return;fc.classList.toggle('flip');if(fc.classList.contains('flip')){rateBar();if(rev)speak(disp(w))}};
    $('#foot').innerHTML=`<button class="btn block" id="flip">Vänd kortet</button>`;$('#flip').onclick=()=>{fc.classList.add('flip');rateBar();if(rev)speak(disp(w))}};
  const rateBar=()=>{$('#foot').innerHTML=`<div class="rate"><button class="r1" data-r="0">Igen<small>i dag</small></button><button class="r2" data-r="1">Svårt<small>1 dag</small></button><button class="r3" data-r="2">Bra<small>${INT[Math.min(5,((srs('w'+ws[i].i)||[0])[0])+1)]||1} d</small></button><button class="r4" data-r="3">Lätt<small>${INT[Math.min(5,((srs('w'+ws[i].i)||[0])[0])+2)]} d</small></button></div>`;
    $$('[data-r]').forEach(b=>b.onclick=()=>{const r=+b.dataset.r,k='w'+ws[i].i,d=DAY();let s=P.srs[k]||[0,d,0,0];s[2]++;
      if(r===0){s[0]=1;s[1]=d;s[3]++;ws.push(ws[i])}else if(r===1){s[0]=Math.max(1,s[0]);s[1]=d+1}else{s[0]=Math.min(5,s[0]+(r===3?2:1));s[1]=d+INT[s[0]]}
      P.srs[k]=s;stats[r]++;i++;save();draw()})};
  const done=()=>{const xp=Math.round((stats[1]+stats[2]+stats[3])/2)+5;addXP(xp);
    $('#pbar').style.width='100%';const nw=checkBadges();confetti();$('#stage').innerHTML=`<div class="done-hero">${mooseHTML('cheer')}<h1>Kortleken är klar</h1>${newBadgesHTML(nw)}<div class="kpis"><div class="card kpi"><b>+${xp}</b><span>XP</span></div><div class="card kpi"><b>${stats[2]+stats[3]}</b><span>Kunde</span></div><div class="card kpi"><b>${stats[0]+stats[1]}</b><span>Öva mer</span></div></div></div>`;
    $('#foot').innerHTML=`<button class="btn block" id="home">Tillbaka</button>`;$('#home').onclick=()=>endSession()};
  draw()}

/* ---------- memory ---------- */
function runMemory(ws,lc){SES={mem:true};pageOpened();let moves=0,open=[],got=0,lock=false;const t0=Date.now();
  const cards=shuffle(ws.flatMap(w=>[{id:w.i,t:disp(w),sv:1},{id:w.i,t:enShort(w),sv:0}]));
  root.innerHTML=`<div class="session" style="--lc:${lc}"><div class="shead"><button class="back" id="quit" aria-label="Stäng">${I.x}</button><div style="flex:1;font-weight:600;font-size:17px">Memory</div><span class="chip" id="mv">0 drag</span></div><div class="stage" id="stage"><div class="hint">Vänd två kort. Hitta det svenska ordet och dess betydelse.</div><div class="mem">${cards.map((c,i)=>`<button class="mc" data-i="${i}" aria-label="Kort ${i+1}"><span class="in"><span class="f">${LOGO('')}</span><span class="b ${c.sv?'sv':''}" lang="${c.sv?'sv':'en'}">${esc(c.t)}</span></span></button>`).join('')}</div></div><div class="sfoot" id="foot"><div class="hint" style="text-align:center">${P.best.mem?`Ditt rekord: ${P.best.mem} drag`:'Försök klara det på så få drag som möjligt'}</div></div></div>`;
  $('#quit').onclick=()=>endSession();
  $$('.mc').forEach(el=>el.onclick=()=>{if(lock||el.classList.contains('up')||el.classList.contains('got'))return;const c=cards[+el.dataset.i];el.classList.add('up');if(c.sv)speak(c.t);open.push(el);
    if(open.length===2){moves++;$('#mv').textContent=moves+' drag';const [a,b]=open.map(e=>cards[+e.dataset.i]);
      if(a.id===b.id&&a.sv!==b.sv){open.forEach(e=>{e.classList.remove('up');e.classList.add('got')});grade('w'+a.id,true);beep(true);open=[];got++;
        if(got===ws.length)setTimeout(win,500)}
      else{lock=true;open.forEach(e=>e.classList.add('miss'));setTimeout(()=>{open.forEach(e=>e.classList.remove('up','miss'));open=[];lock=false},900)}}});
  const memS=SES;const win=()=>{if(SES!==memS||!$('#stage'))return;const secs=Math.round((Date.now()-t0)/1000);const rec=!P.best.mem||moves<P.best.mem;if(rec)P.best.mem=moves;addXP(10+Math.max(0,ws.length*2-moves+6));
    const nw=checkBadges();confetti();$('#stage').innerHTML=`<div class="done-hero">${mooseHTML('cheer')}<h1>${rec?'Nytt rekord!':'Alla par hittade!'}</h1>${newBadgesHTML(nw)}<div class="kpis"><div class="card kpi"><b>${moves}</b><span>Drag</span></div><div class="card kpi"><b>${secs}s</b><span>Tid</span></div><div class="card kpi"><b>${P.best.mem}</b><span>Rekord</span></div></div>
     <div class="card" style="width:100%;text-align:left"><ul class="wl">${ws.map(w=>`<li><span class="wt"><b>${dispH(w)}</b><div>${esc(w.en)}</div></span>${spkBtn(disp(w),'sm')}</li>`).join('')}</ul></div></div>`;
    $('#foot').innerHTML=`<button class="btn block" id="again">Spela igen</button><button class="btn ghost block" id="home">Tillbaka</button>`;
    $('#home').onclick=()=>endSession();$('#again').onclick=()=>runMemory(shuffle(W.filter(w=>w.c.some(c=>ws[0].c.includes(c))&&enShort(w).length<=22&&disp(w).length<=18)).slice(0,6),lc)};
}

/* ---------- blitz en/ett ---------- */
function runBlitz(ws,lc){SES={blitz:true};pageOpened();let score=0,miss=[],i=0,left=60,timer=null,w=null;
  root.innerHTML=`<div class="session" style="--lc:${lc}"><div class="shead"><button class="back" id="quit" aria-label="Stäng">${I.x}</button><div class="prog"><i id="pbar" style="width:100%;background:var(--l4)"></i></div><span class="timer" id="tm">60</span></div><div class="stage" id="stage"></div><div class="sfoot" id="foot"></div></div>`;
  $('#quit').onclick=()=>{clearInterval(timer);endSession()};window.addEventListener('popstate',()=>clearInterval(timer),{once:true});
  const start=()=>{timer=setInterval(()=>{if(!$('#tm')||!SES||!SES.blitz){clearInterval(timer);return}left--;$('#tm').textContent=left;$('#pbar').style.width=(left/60*100)+'%';if(left<=0){clearInterval(timer);end()}},1000);next()};
  const me=SES;const next=()=>{if(SES!==me||!$('#stage'))return;w=ws[i++%ws.length];$('#stage').innerHTML=`<div class="qlabel">Poäng: ${score}</div><div class="bigword" style="text-align:center;padding:28px 0">${esc(w.w)}</div><div class="hint" style="text-align:center">${esc(enShort(w))}</div>`;
    $('#foot').innerHTML=`<div class="opts two"><button class="opt" data-g="en">en</button><button class="opt" data-g="ett">ett</button></div>`;
    $$('[data-g]').forEach(b=>b.onclick=()=>{if(b.closest('.opts').dataset.done)return;b.closest('.opts').dataset.done=1;const ok=b.dataset.g===w.g;b.classList.add(ok?'right':'wrong');beep(ok);grade('w'+w.i,ok);if(ok)score++;else miss.push(w);setTimeout(()=>{if(left>0)next()},ok?150:650)})};
  const end=()=>{const rec=!P.best.blitz||score>P.best.blitz;if(rec)P.best.blitz=score;addXP(score+5);
    const nw=checkBadges();if(rec)confetti();$('#stage').innerHTML=`<div class="done-hero">${mooseHTML(rec?'cheer':'happy')}<h1>${score} rätt</h1>${newBadgesHTML(nw)}<p class="muted" style="margin:0">${rec?'Nytt rekord!':`Rekord: ${P.best.blitz}`}</p></div>${miss.length?`<div class="card"><ul class="wl">${uniq(miss).map(w=>`<li><span class="wt"><b>${dispH(w)}</b><div>${esc(w.en)}</div></span>${spkBtn(disp(w),'sm')}</li>`).join('')}</ul></div>`:''}`;
    $('#foot').innerHTML=`<button class="btn block" id="again">Spela igen</button><button class="btn ghost block" id="home">Tillbaka</button>`;$('#home').onclick=()=>endSession();$('#again').onclick=()=>runBlitz(shuffle(ws),lc)};
  $('#stage').innerHTML=`<div class="done-hero">${mooseHTML('happy')}<h1>En eller ett?</h1><p class="muted" style="margin:0;max-width:36ch">Du får ett substantiv. Välj artikel så snabbt du kan. Klockan går i 60 sekunder.</p></div>`;
  $('#foot').innerHTML=`<button class="btn block" id="go">Starta</button>`;$('#go').onclick=start;
}

/* ---------- art: Kompis the moose and the chapter illustrations (original, drawn in code) ---------- */
// Kompis the moose: an original flat character in the SFI Kompis palette.
// mood: 'happy' | 'cheer' | 'think' | 'sad'
function moose(mood = 'happy') {
  const FUR = '#7A4E33', FUR2 = '#93603F', MUZ = '#B98560', MUZ2 = '#A6734F', DARK = '#2E1D12', ANT = '#E9B518', ANT2 = '#C99300', NAVY = '#1D4F82', BLUSH = '#E07A6B';
  // palmate antler drawn once, mirrored for the right side
  const antler = `<path d="M92 70C76 70 56 66 42 56C28 46 20 34 18 20L30 30L32 10L42 26L50 6L56 26L66 10L68 32L80 24C82 42 88 54 100 60Z" fill="${ANT}"/>
    <path d="M92 70C72 68 52 62 36 46" stroke="${ANT2}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  const eyes = {
    happy: `<path d="M86 106q9-10 18 0" stroke="${DARK}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M136 106q9-10 18 0" stroke="${DARK}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    cheer: `<path d="M85 108q10-12 20 0" stroke="${DARK}" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M135 108q10-12 20 0" stroke="${DARK}" stroke-width="5.5" fill="none" stroke-linecap="round"/>`,
    think: `<circle cx="96" cy="104" r="7" fill="${DARK}"/><circle cx="146" cy="104" r="7" fill="${DARK}"/><circle cx="99" cy="100" r="2.5" fill="#fff"/><circle cx="149" cy="100" r="2.5" fill="#fff"/><path d="M84 90l20-5" stroke="${DARK}" stroke-width="4.5" stroke-linecap="round"/><path d="M136 86l20 3" stroke="${DARK}" stroke-width="4.5" stroke-linecap="round"/>`,
    sad: `<circle cx="96" cy="107" r="6.5" fill="${DARK}"/><circle cx="144" cy="107" r="6.5" fill="${DARK}"/><circle cx="98.5" cy="104" r="2.3" fill="#fff"/><circle cx="146.5" cy="104" r="2.3" fill="#fff"/><path d="M84 97l18-5" stroke="${DARK}" stroke-width="4.5" stroke-linecap="round"/><path d="M156 97l-18-5" stroke="${DARK}" stroke-width="4.5" stroke-linecap="round"/>`,
  }[mood];
  const mouth = {
    happy: `<path d="M106 196q14 10 28 0" stroke="${DARK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
    cheer: `<path d="M102 193q18 3 36 0q-3 18-18 18t-18-18z" fill="${DARK}"/><path d="M110 203q10 6 20 0q-3 8-10 8t-10-8z" fill="${BLUSH}"/>`,
    think: `<path d="M110 199q8-4 20 1" stroke="${DARK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
    sad: `<path d="M108 201q12-5 24 0" stroke="${DARK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
  }[mood];
  const arms = {
    happy: '', sad: '',
    cheer: `<path d="M50 252q-28-40-18-82" stroke="${FUR}" stroke-width="20" stroke-linecap="round" fill="none"/><path d="M190 252q28-40 18-82" stroke="${FUR}" stroke-width="20" stroke-linecap="round" fill="none"/><ellipse cx="32" cy="166" rx="12" ry="9" fill="${DARK}"/><ellipse cx="208" cy="166" rx="12" ry="9" fill="${DARK}"/>`,
    think: `<path d="M160 270q26-30 6-58" stroke="${FUR}" stroke-width="20" stroke-linecap="round" fill="none"/><ellipse cx="160" cy="214" rx="12" ry="9" fill="${DARK}"/>`,
  }[mood];
  const extra = mood === 'think'
    ? `<circle cx="204" cy="66" r="5" fill="${NAVY}" opacity=".25"/><circle cx="220" cy="44" r="12" fill="${NAVY}" opacity=".18"/><text x="220" y="50" font-size="16" font-weight="700" text-anchor="middle" fill="${NAVY}" font-family="Schibsted Grotesk,Arial">?</text>`
    : mood === 'cheer'
      ? `<rect x="14" y="76" width="9" height="9" rx="2" fill="${ANT}" transform="rotate(20 18 80)"/><rect x="216" y="92" width="9" height="9" rx="2" fill="${NAVY}" transform="rotate(-15 220 96)"/><circle cx="36" cy="118" r="4.5" fill="${NAVY}"/><circle cx="214" cy="128" r="4" fill="${ANT}"/><rect x="200" y="140" width="8" height="8" rx="2" fill="${BLUSH}" transform="rotate(30 204 144)"/><rect x="26" y="140" width="7" height="7" rx="2" fill="${BLUSH}" transform="rotate(-25 30 144)"/>`
      : '';
  const tilt = mood === 'think' ? 'rotate(-5 120 150)' : mood === 'sad' ? 'rotate(4 120 150)' : '';
  return `<svg viewBox="0 0 240 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kompis the moose">
  ${extra}
  <path d="M44 280q2-46 76-48q74 2 76 48z" fill="${FUR}"/>
  <path d="M78 240h84l-6 20H84z" fill="${NAVY}"/><path d="M82 250h76" stroke="${ANT}" stroke-width="5"/><path d="M142 254l10 28h-18z" fill="${NAVY}"/><path d="M143 264h8" stroke="${ANT}" stroke-width="4"/>
  ${arms}
  <g transform="${tilt}">
    ${antler}<g transform="translate(240 0) scale(-1 1)">${antler}</g>
    <path d="M70 92q-22-8-30-24q20-2 34 12z" fill="${FUR2}"/><path d="M170 92q22-8 30-24q-20-2-34 12z" fill="${FUR2}"/>
    <path d="M120 56c26 0 44 14 46 38c1 14-2 26-6 38H80c-4-12-7-24-6-38c2-24 20-38 46-38z" fill="${FUR}"/>
    <path d="M80 128c4-6 10-8 18-8h44c8 0 14 2 18 8c10 14 14 30 12 46c-2 26-24 40-52 40s-50-14-52-40c-2-16 2-32 12-46z" fill="${MUZ}"/>
    <path d="M86 150c10-6 22-8 34-8s24 2 34 8" stroke="${MUZ2}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <ellipse cx="102" cy="176" rx="8" ry="10" fill="${DARK}" transform="rotate(-12 102 176)"/><ellipse cx="138" cy="176" rx="8" ry="10" fill="${DARK}" transform="rotate(12 138 176)"/>
    <path d="M112 216q8 22 16 0" fill="${MUZ2}"/>
    ${eyes}
    ${mood === 'happy' || mood === 'cheer' ? `<ellipse cx="84" cy="124" rx="8" ry="4.5" fill="${BLUSH}" opacity=".35"/><ellipse cx="156" cy="124" rx="8" ry="4.5" fill="${BLUSH}" opacity=".35"/>` : ''}
    ${mouth}
  </g>
</svg>`;
}


// Chapter illustrations: flat, calm Scandinavian scenes in a shared palette. 640 x 300.
const SC = {
  sky: '#DCE8F3', sky2: '#EEF3F8', navy: '#1D4F82', gold: '#E9B518', ink: '#13202B',
  pine: '#2F5D50', pine2: '#3E7363', leaf: '#5E8C6A', grass: '#A9C4A0', water: '#8DB6D6', water2: '#B7D2E6',
  ochre: '#D9A441', falu: '#9E3B2E', cream: '#F4EFE6', wall: '#E7DDD0', wall2: '#C9B79F', roof: '#5A6670',
};
function windows(x0, y0, cols, rows, w, h, gx, gy, lit) {
  let s = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const on = lit && ((r * 7 + c * 3) % 5 === 0);
    s += `<rect x="${x0 + c * (w + gx)}" y="${y0 + r * (h + gy)}" width="${w}" height="${h}" rx="1.5" fill="${on ? SC.gold : '#9FB6CB'}" opacity="${on ? 0.95 : 0.85}"/>`;
  }
  return s;
}
function bostad() {
  return `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bostad: apartment blocks and a tree">
  <rect width="640" height="300" fill="${SC.sky}"/>
  <circle cx="540" cy="70" r="34" fill="${SC.gold}" opacity=".9"/>
  <path d="M0 190q120-30 240-6t260-4 140 10v110H0z" fill="${SC.sky2}"/>
  <!-- left block: ochre lamellhus -->
  <rect x="40" y="92" width="190" height="168" fill="${SC.ochre}"/><rect x="40" y="86" width="190" height="10" fill="${SC.roof}"/>
  ${windows(56, 108, 6, 5, 18, 20, 10, 12, true)}
  <rect x="122" y="228" width="26" height="32" fill="${SC.navy}"/>
  <!-- right block: cream with balconies -->
  <rect x="268" y="60" width="160" height="200" fill="${SC.cream}"/><rect x="268" y="54" width="160" height="10" fill="${SC.roof}"/>
  ${windows(284, 76, 5, 6, 18, 18, 11, 12, true)}
  ${[0,1,2,3,4].map(i=>`<rect x="268" y="${96+i*30}" width="160" height="4" fill="${SC.wall2}"/>`).join('')}
  <rect x="336" y="228" width="26" height="32" fill="${SC.navy}"/>
  <!-- small falu red house -->
  <path d="M462 200l50-38 50 38v60H462z" fill="${SC.falu}"/><path d="M454 204l58-46 58 46" stroke="${SC.cream}" stroke-width="7" fill="none" stroke-linejoin="round"/>
  <rect x="480" y="214" width="20" height="18" fill="${SC.cream}"/><rect x="522" y="222" width="20" height="38" fill="${SC.cream}"/>
  <!-- trees -->
  <circle cx="246" cy="214" r="24" fill="${SC.leaf}"/><rect x="243" y="230" width="6" height="30" fill="#6B4A33"/>
  <g transform="translate(598 260) scale(.85)"><rect x="-3" y="-14" width="6" height="14" fill="#5B3E2B"/><path d="M0 -104L13 -80H7L22 -54H13L28 -26H-28L-13 -54H-22L-7 -80H-13Z" fill="${SC.pine}"/></g>
  <!-- ground and a bike -->
  <rect y="258" width="640" height="42" fill="${SC.grass}"/><rect y="258" width="640" height="6" fill="${SC.leaf}" opacity=".5"/>
  <g stroke="${SC.navy}" stroke-width="3" fill="none"><circle cx="420" cy="280" r="11"/><circle cx="452" cy="280" r="11"/><path d="M420 280l12-18h14l6 18M432 262l-4-8h-6M446 262l2-6h6"/></g>
</svg>`;
}
function miljo() {
  const pine = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-14" width="6" height="14" fill="#5B3E2B"/><path d="M0 -104L13 -80H7L22 -54H13L28 -26H-28L-13 -54H-22L-7 -80H-13Z" fill="${c}"/></g>`;
  return `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Miljö: forest lake with pine trees">
  <rect width="640" height="300" fill="${SC.sky}"/>
  <circle cx="470" cy="96" r="40" fill="${SC.gold}" opacity=".85"/>
  <path d="M0 150q80-40 170-20t180-18 170 8 120-6v60H0z" fill="#B9CBBE"/>
  ${[30,70,110,150,190,230,270].map((x,i)=>pine(x,178,0.7+((i*37)%5)/12,SC.pine2)).join('')}
  ${[400,440,480,520,560,600,640].map((x,i)=>pine(x,176,0.65+((i*29)%5)/12,SC.pine2)).join('')}
  <rect y="176" width="640" height="124" fill="${SC.water}"/>
  <path d="M0 176h640" stroke="${SC.water2}" stroke-width="3"/>
  <g stroke="${SC.water2}" stroke-width="3" stroke-linecap="round" opacity=".9"><path d="M60 214h70M200 236h90M380 206h60M470 248h110M120 270h80"/></g>
  <path d="M440 196q30-6 60 0" stroke="${SC.gold}" stroke-width="4" opacity=".7" stroke-linecap="round"/>
  <!-- shore, cottage, jetty -->
  <path d="M0 300v-56q60-14 140-6t110 22v40z" fill="${SC.grass}"/>
  ${pine(60,262,1.05,SC.pine)}${pine(112,270,0.85,SC.pine)}
  <path d="M168 248l26-20 26 20v24h-52z" fill="${SC.falu}"/><path d="M162 250l32-25 32 25" stroke="${SC.cream}" stroke-width="5" fill="none" stroke-linejoin="round"/>
  <rect x="178" y="254" width="10" height="9" fill="${SC.cream}"/>
  <path d="M232 262h96" stroke="#6B4A33" stroke-width="6"/><path d="M246 262v14M276 262v14M306 262v14" stroke="#6B4A33" stroke-width="4"/>
  <!-- canoe -->
  <path d="M414 226h92q-8 14-46 14t-46-14z" fill="${SC.gold}"/><path d="M452 226l6-14 6 14" stroke="${SC.navy}" stroke-width="3" fill="none"/>
</svg>`;
}


const _pine = (x, y, sc, c) => `<g transform="translate(${x} ${y}) scale(${sc})"><rect x="-3" y="-14" width="6" height="14" fill="#5B3E2B"/><path d="M0 -104L13 -80H7L22 -54H13L28 -26H-28L-13 -54H-22L-7 -80H-13Z" fill="${c}"/></g>`;
const _tree = (x, y, r, c) => `<rect x="${x-3}" y="${y-r*0.4}" width="6" height="${r*1.6}" fill="#6B4A33"/><circle cx="${x}" cy="${y-r*0.6}" r="${r}" fill="${c||SC.leaf}"/>`;
const _sun = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${SC.gold}" opacity=".9"/>`;
const _svg = (label, body, sky) => `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}"><rect width="640" height="300" fill="${sky||SC.sky}"/>${body}</svg>`;
const _ground = (c) => `<rect y="258" width="640" height="42" fill="${c||SC.grass}"/><rect y="258" width="640" height="5" fill="${SC.leaf}" opacity=".45"/>`;
const _txt = (x, y, t, sz, c, w) => `<text x="${x}" y="${y}" font-family="Schibsted Grotesk,Helvetica,Arial,sans-serif" font-size="${sz}" font-weight="${w||700}" fill="${c}" text-anchor="middle">${t}</text>`;

function halsa() {
  return _svg('Sjukvård och hälsa: a health centre and a walking path', `
  ${_sun(560, 64, 30)}
  <path d="M0 196q140-26 300-4t340-6v80H0z" fill="${SC.sky2}"/>
  <rect x="150" y="128" width="300" height="132" fill="${SC.cream}"/><rect x="142" y="118" width="316" height="14" rx="3" fill="${SC.roof}"/>
  ${windows(170, 150, 6, 2, 30, 26, 14, 16, false)}
  <rect x="276" y="206" width="48" height="54" fill="${SC.navy}"/><rect x="298" y="206" width="4" height="54" fill="${SC.cream}" opacity=".6"/>
  <rect x="250" y="84" width="100" height="30" rx="6" fill="${SC.navy}"/><rect x="258" y="90" width="18" height="18" rx="4" fill="#fff"/><path d="M267 93v12M261 99h12" stroke="${SC.navy}" stroke-width="3.5" stroke-linecap="round"/>
  ${_txt(314, 104, 'Vård', 13, '#fff', 600)}
  <rect x="270" y="114" width="4" height="14" fill="${SC.roof}"/><rect x="326" y="114" width="4" height="14" fill="${SC.roof}"/>
  ${_tree(90, 230, 30)}${_tree(520, 232, 26, SC.pine2)}${_tree(580, 236, 20)}
  ${_ground()}
  <path d="M0 290q160-26 320-10t320-12" stroke="${SC.cream}" stroke-width="10" fill="none"/>
  <path d="M470 220c0-10 14-14 18-4c4-10 18-6 18 4c0 12-18 22-18 22s-18-10-18-22z" fill="#E07A6B" opacity=".9"/>`);
}
function fritid() {
  return _svg('Fritid och resor: a sailing boat, a train and the archipelago', `
  ${_sun(120, 70, 34)}
  <path d="M0 170q60-26 150-14t140 6 120-20 230 18v40H0z" fill="#B9CBBE"/>
  ${[360,392,424,456].map((x,i)=>_pine(x,182,0.55+(i%2)*0.15,SC.pine2)).join('')}
  <rect y="180" width="640" height="120" fill="${SC.water}"/><path d="M0 180h640" stroke="${SC.water2}" stroke-width="3"/>
  <g stroke="${SC.water2}" stroke-width="3" stroke-linecap="round"><path d="M40 220h80M180 250h120M420 236h90M520 270h80"/></g>
  <path d="M190 204h96l-12 16h-72z" fill="${SC.falu}"/><path d="M238 200V112" stroke="${SC.roof}" stroke-width="4"/><path d="M242 116l44 80h-44z" fill="${SC.gold}"/><path d="M234 124l-34 72h34z" fill="#fff"/>
  <path d="M0 152h640" stroke="${SC.roof}" stroke-width="4" opacity=".0"/>
  <rect x="440" y="120" width="200" height="8" fill="${SC.roof}"/>${[460,520,580].map(x=>`<rect x="${x}" y="128" width="8" height="52" fill="${SC.roof}"/>`).join('')}
  <rect x="470" y="92" width="62" height="28" rx="6" fill="${SC.navy}"/><rect x="534" y="92" width="62" height="28" rx="4" fill="${SC.navy}"/><path d="M598 92h18q16 0 18 28h-36z" fill="${SC.navy}"/>
  ${[478,494,510,542,558,574].map(x=>`<rect x="${x}" y="98" width="12" height="9" rx="2" fill="${SC.water2}"/>`).join('')}<rect x="470" y="112" width="160" height="4" fill="${SC.gold}"/>
  <path d="M60 300v-30q50-14 120 0v30z" fill="${SC.grass}"/>${_pine(80,276,0.8,SC.pine)}`);
}
function _desk(extra) {
  return `<rect y="196" width="640" height="104" fill="#C9A47E"/><rect y="196" width="640" height="8" fill="#B08A63"/>
  <rect x="40" y="40" width="150" height="110" rx="6" fill="#fff" opacity=".7"/><path d="M115 40v110M40 95h150" stroke="${SC.sky}" stroke-width="5"/>
  ${extra}`;
}
function gram1() {
  return _svg('Grammatik och kärnord, del 1: an open notebook and fika', _desk(`
  <path d="M190 236l130-30 130 30-130 26z" fill="#fff"/><path d="M320 206v56" stroke="${SC.wall2}" stroke-width="3"/>
  <g stroke="${SC.water}" stroke-width="2.5"><path d="M214 236l92-20M222 246l90-20M330 216l92 20M330 226l92 20"/></g>
  ${_txt(262, 150, 'en · ett', 34, SC.navy, 700)}${_txt(420, 120, 'Hej!', 26, SC.gold, 700)}
  <path d="M470 248l70-58" stroke="${SC.gold}" stroke-width="10" stroke-linecap="round"/><path d="M540 190l10-8" stroke="${SC.ink}" stroke-width="10" stroke-linecap="round"/>
  <rect x="96" y="214" width="46" height="40" rx="6" fill="${SC.navy}"/><path d="M142 224q16 2 14 14t-14 10" stroke="${SC.navy}" stroke-width="6" fill="none"/>
  <path d="M106 206q6-10 0-18M122 206q6-10 0-18" stroke="${SC.wall2}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <ellipse cx="590" cy="240" rx="26" ry="10" fill="#D9A441"/><path d="M572 238q18-8 36 0" stroke="#9C6B2E" stroke-width="3" fill="none"/>`), '#E8EEF4');
}
function gram2() {
  return _svg('Grammatik och kärnord, del 2: books, a lamp and verb forms', _desk(`
  <rect x="80" y="160" width="150" height="20" rx="3" fill="${SC.navy}"/><rect x="90" y="140" width="130" height="20" rx="3" fill="${SC.falu}"/><rect x="74" y="180" width="164" height="18" rx="3" fill="${SC.ochre}"/>
  <path d="M470 196v-90l60-40" stroke="${SC.roof}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M510 50l50 40-30 10z" fill="${SC.navy}"/><path d="M548 96l40 90h-120z" fill="${SC.gold}" opacity=".25"/>
  <rect x="452" y="190" width="40" height="8" rx="3" fill="${SC.roof}"/>
  <rect x="270" y="210" width="190" height="56" rx="6" fill="#fff"/>${_txt(365, 245, 'har · hade', 24, SC.navy, 700)}
  ${_txt(330, 130, 'är → var → varit', 22, SC.ink, 600)}`), '#E8EEF4');
}
function skola() {
  return _svg('Skola och utbildning: a school with a flag and bicycles', `
  ${_sun(80, 64, 28)}
  <rect x="170" y="110" width="300" height="150" fill="#B5674C"/><path d="M160 112l160-60 160 60z" fill="${SC.roof}"/>
  <circle cx="320" cy="92" r="16" fill="${SC.cream}"/><path d="M320 84v8l6 4" stroke="${SC.ink}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  ${windows(192, 130, 6, 3, 30, 26, 16, 14, false)}
  <rect x="296" y="214" width="48" height="46" fill="${SC.navy}"/>
  <path d="M540 260V90" stroke="${SC.roof}" stroke-width="4"/><path d="M542 92h56v36h-56z" fill="${SC.navy}"/><path d="M542 106h56v8h-56zM558 92h8v36h-8z" fill="${SC.gold}"/>
  ${_tree(110, 228, 28)}
  ${_ground()}
  <g stroke="${SC.navy}" stroke-width="3" fill="none"><circle cx="400" cy="280" r="10"/><circle cx="428" cy="280" r="10"/><path d="M400 280l10-16h12l6 16M410 264l-3-7"/><circle cx="456" cy="282" r="10" stroke="${SC.falu}"/><circle cx="484" cy="282" r="10" stroke="${SC.falu}"/><path d="M456 282l10-16h12l6 16" stroke="${SC.falu}"/></g>
  <rect x="210" y="268" width="40" height="10" rx="2" fill="${SC.falu}"/><rect x="214" y="260" width="34" height="8" rx="2" fill="${SC.navy}"/>`);
}
function pengar() {
  return _svg('Pengar och ekonomi: a corner shop, coins and a piggy bank', `
  ${_sun(560, 60, 26)}
  <rect x="60" y="80" width="300" height="180" fill="${SC.cream}"/><rect x="52" y="70" width="316" height="14" rx="3" fill="${SC.roof}"/>
  <path d="M60 110h300v26H60z" fill="${SC.navy}"/>${[0,1,2,3,4,5,6,7,8,9].map(i=>`<path d="M${60+i*30} 136h30l-15 18z" fill="${i%2?SC.navy:'#fff'}"/>`).join('')}
  ${_txt(210, 129, 'Livs & Kaffe', 18, '#fff', 600)}
  <rect x="84" y="166" width="120" height="70" fill="${SC.water2}"/><rect x="228" y="166" width="60" height="94" fill="${SC.navy}"/>
  <circle cx="120" cy="214" r="10" fill="${SC.ochre}"/><circle cx="150" cy="218" r="9" fill="#E07A6B"/><circle cx="178" cy="212" r="10" fill="${SC.leaf}"/>
  ${_ground('#C9CFD4')}
  <ellipse cx="470" cy="226" rx="62" ry="46" fill="#E9A3A0"/><circle cx="516" cy="214" r="18" fill="#E9A3A0"/><ellipse cx="530" cy="218" rx="7" ry="6" fill="#D37F7B"/>
  <path d="M440 186l10-18 12 14" fill="#E9A3A0"/><rect x="452" y="182" width="28" height="6" rx="3" fill="${SC.ink}" opacity=".6"/>
  <rect x="430" y="264" width="12" height="18" rx="3" fill="#D37F7B"/><rect x="494" y="264" width="12" height="18" rx="3" fill="#D37F7B"/><circle cx="508" cy="208" r="3" fill="${SC.ink}"/>
  ${[0,1,2,3].map(i=>`<ellipse cx="590" cy="${276-i*9}" rx="22" ry="6" fill="${SC.gold}" stroke="#C99300" stroke-width="2"/>`).join('')}
  <ellipse cx="560" cy="150" rx="14" ry="14" fill="${SC.gold}" stroke="#C99300" stroke-width="2"/>${_txt(560, 156, 'kr', 13, '#8A6400', 700)}`);
}
function arbete() {
  return _svg('Arbete: a city with offices, a crane and a delivery truck', `
  ${_sun(90, 70, 30)}
  <rect x="200" y="70" width="90" height="190" fill="${SC.navy}"/>${windows(212, 84, 3, 8, 18, 12, 10, 9, true)}
  <rect x="300" y="120" width="120" height="140" fill="${SC.cream}"/>${windows(314, 134, 4, 5, 18, 14, 10, 10, false)}
  <rect x="120" y="140" width="70" height="120" fill="${SC.ochre}"/>${windows(130, 152, 2, 5, 18, 12, 14, 9, false)}
  <path d="M500 260V60" stroke="${SC.gold}" stroke-width="8"/><path d="M430 64h170" stroke="${SC.gold}" stroke-width="8"/><path d="M500 60l-40 6M500 60l50 6" stroke="${SC.gold}" stroke-width="3"/>
  <path d="M580 68v60" stroke="${SC.roof}" stroke-width="2"/><rect x="568" y="128" width="24" height="16" fill="${SC.falu}"/><rect x="430" y="68" width="22" height="20" fill="${SC.roof}"/>
  ${_ground('#C9CFD4')}
  <rect x="40" y="226" width="96" height="40" rx="4" fill="#fff"/><path d="M136 236h28l14 16v14h-42z" fill="${SC.navy}"/><rect x="146" y="240" width="16" height="10" rx="2" fill="${SC.water2}"/>
  <circle cx="68" cy="270" r="10" fill="${SC.ink}"/><circle cx="154" cy="270" r="10" fill="${SC.ink}"/><rect x="52" y="238" width="60" height="8" rx="2" fill="${SC.gold}"/>`);
}
function sprak() {
  return _svg('Språkinlärning: speech bubbles, books and headphones', `
  <rect x="60" y="56" width="220" height="96" rx="20" fill="#fff"/><path d="M110 152l-10 30 36-30z" fill="#fff"/>${_txt(170, 118, 'Hej! Fika?', 34, SC.navy, 700)}
  <rect x="330" y="96" width="250" height="96" rx="20" fill="${SC.navy}"/><path d="M520 192l14 30-40-30z" fill="${SC.navy}"/>${_txt(455, 158, 'Ja, gärna!', 34, '#fff', 700)}
  <rect y="230" width="640" height="70" fill="#C9A47E"/><rect y="230" width="640" height="7" fill="#B08A63"/>
  <rect x="70" y="208" width="120" height="22" rx="3" fill="${SC.falu}"/><rect x="80" y="188" width="104" height="20" rx="3" fill="${SC.gold}"/>
  <path d="M430 230q0-48 40-48t40 48" stroke="${SC.ink}" stroke-width="8" fill="none"/><rect x="420" y="214" width="22" height="30" rx="8" fill="${SC.navy}"/><rect x="498" y="214" width="22" height="30" rx="8" fill="${SC.navy}"/>
  <circle cx="600" cy="56" r="7" fill="${SC.gold}"/><circle cx="34" cy="200" r="5" fill="${SC.navy}" opacity=".5"/>`, '#E3EDE6');
}
function familj() {
  return _svg('Familj och relationer: a house, a garden table and a swing', `
  ${_sun(560, 62, 30)}
  <path d="M60 160l110-80 110 80v100H60z" fill="${SC.falu}"/><path d="M48 166l122-90 122 90" stroke="${SC.cream}" stroke-width="9" fill="none" stroke-linejoin="round"/>
  <rect x="88" y="176" width="36" height="32" fill="${SC.cream}"/><rect x="216" y="176" width="36" height="32" fill="${SC.cream}"/><rect x="150" y="200" width="40" height="60" fill="${SC.cream}"/>
  <path d="M106 176v32M88 192h36M234 176v32M216 192h36" stroke="${SC.falu}" stroke-width="3"/>
  ${_tree(400, 210, 52, SC.leaf)}
  <path d="M430 190v60M470 190v60" stroke="#6B4A33" stroke-width="3"/><path d="M424 250h52" stroke="#6B4A33" stroke-width="6" stroke-linecap="round"/>
  ${_ground()}
  <rect x="500" y="230" width="110" height="10" rx="3" fill="#fff"/><path d="M512 240v26M598 240v26" stroke="#fff" stroke-width="5"/>
  <circle cx="530" cy="224" r="7" fill="${SC.gold}"/><rect x="548" y="214" width="14" height="16" rx="3" fill="${SC.navy}"/><circle cx="584" cy="224" r="8" fill="#E07A6B"/>
  <path d="M308 110c0-10 14-14 18-4c4-10 18-6 18 4c0 12-18 22-18 22s-18-10-18-22z" fill="#E07A6B"/>`);
}
const SCENES = [bostad, halsa, fritid, gram1, skola, pengar, miljo, arbete, gram2, sprak, familj];


const ARTC={};
function sceneHTML(ui,cls='banner'){const k='s'+ui;if(!ARTC[k])ARTC[k]=SCENES[ui]();return `<div class="${cls}" aria-hidden="true">${ARTC[k]}</div>`}
function mooseHTML(mood,cls='mz'){const k='m'+mood;if(!ARTC[k])ARTC[k]=moose(mood);return `<div class="${cls}" aria-hidden="true">${ARTC[k]}</div>`}
function moodFor(p){return p>=.8?'cheer':p>=.5?'happy':'sad'}
function confetti(){try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return}catch(e){}
  const host=$('.session')||document.body;const box=document.createElement('div');box.className='confetti';box.setAttribute('aria-hidden','true');
  const C=['#FFC21A','#1F7AE0','#E5487D','#2DAA5F','#8B5CF6','#FF8A1F'];
  for(let i=0;i<46;i++){const p=document.createElement('i');p.style.left=(Math.random()*100)+'%';p.style.background=C[i%C.length];p.style.animationDelay=(Math.random()*.5)+'s';p.style.animationDuration=(1.6+Math.random()*1.2)+'s';p.style.transform=`rotate(${Math.random()*360}deg)`;if(i%3===0)p.style.borderRadius='50%';box.appendChild(p)}
  host.appendChild(box);setTimeout(()=>box.remove(),3400)}
/* ---------- Sverige i fokus: civics facts and practice (UHR/Skolverket 2026) ---------- */
const SF=(D.SF&&D.SF.Q)||[],SFCH=(D.SF&&D.SF.CH)||[];
const FLAG=`<svg class="flag" viewBox="0 0 16 10" aria-hidden="true"><rect width="16" height="10" rx="1.6" fill="#006AA7"/><path d="M5 0h2v10H5zM0 4h16v2H0z" fill="#FECC02"/></svg>`;
I.flag=FLAG;
function sfTag(x){return `<span class="sftag">${FLAG}<span>Sverige i fokus</span>${x?`<i>${esc(SFCH[x.ch]||'')}</i>`:''}</span>`}
function sfEnHTML(t){return `<button class="linkbtn sfenb" type="button">In English</button><p class="sfen" hidden data-notr>${esc(t)}</p>`}
function sfQ(x){return x?mcq({key:'c'+x.n,sf:x,label:'',prompt:x.q,opts:shuffle(x.o.slice()),ans:x.o[x.a],fb:x.f}):null}
let sfView=null;
/* Sverige i fokus, learn first: facts in theme-interleaved order, a few new each day, no questions in the daily flow; all testing lives in the Sverige tab */
const SFORD=(()=>{const by=SFCH.map((_,c)=>SF.filter(x=>x.ch===c));const out=[];for(let r=0;out.length<SF.length;r++)by.forEach(l=>{if(l[r])out.push(l[r])});return out})();
const sfL=()=>P.sfl||(P.sfl={});
const sfLearnedList=()=>SF.filter(x=>sfL()[x.n]);
function sfPace(){return P.sfpace||3}
function sfDay(){const d=DAY();let s=P.sfdd;
  if(!s||s.d!==d){const L=sfL();const fresh=SFORD.filter(x=>!L[x.n]).slice(0,sfPace()).map(x=>x.n);
    s=P.sfdd={d,ids:fresh,rev:[],ra:[],read:[]};save()}
  if(s.rev&&s.rev.length){s.rev=[];s.ra=[];save()}
  return s}
const sfBy=n=>SF.find(x=>x.n===n);
function sfDone(){const s=sfDay();return s.ids.every(n=>s.read.includes(n))}
function sfCardHTML(){const s=sfDay(),tot=SF.length,lc=sfLearnedList().length;
  const head=(t,chip)=>`<div class="sfhead"><span class="sftag">${FLAG}<span>Dagens fakta</span><i>${esc(t)}</i></span>${chip}</div>`;
  const un=s.ids.filter(n=>!s.read.includes(n));
  if(un.length){const x=sfBy(un[0]),k=s.ids.indexOf(un[0]);
    return `<section class="card sfc sflearn" id="sfc">${head(SFCH[x.ch],`<span class="chip">Fakta ${k+1} av ${s.ids.length}</span>`)}
     <div class="say sffl"><p data-notr>${esc(x.f)}</p>${spkBtn(x.f)}</div>${sfEnHTML(x.fe)}
     <div class="dmrow"><span class="small muted">Läs, lyssna och gå vidare. Inga frågor nu.</span><button class="btn" id="sfRead">Jag har läst</button></div></section>`}
  return `<section class="card sfc" id="sfc">${head('Klart för i dag',`<span class="chip okc">${I.ok}${s.ids.length} nya</span>`)}
   <p style="margin:0;font-weight:800">Du har lärt dig ${lc} av ${tot} fakta om Sverige.</p><div class="pbar"><i style="width:${lc/tot*100}%"></i></div>
   ${s.ids.length?`<details class="sfagain"><summary>Läs dagens fakta igen</summary>${s.ids.map(n=>{const x=sfBy(n);return `<div class="say"><p data-notr style="flex:1">${esc(x.f)}</p>${spkBtn(x.f,'sm')}</div>`}).join('')}</details>`:''}
   <div class="dmrow"><button class="linkbtn" id="sfMore">Lär mig en till</button><button class="btn ghost" id="sfLib">Testa dig under Sverige</button></div></section>`}
function bindSfCard(){const c=$('#sfc');if(!c)return;const s=sfDay();
  const redraw=()=>{const n=$('#sfc');if(n){n.outerHTML=sfCardHTML();bindSfCard()}if(sfDone())markPass('sif')};
  const rd=$('#sfRead',c);if(rd)rd.onclick=()=>{const n=s.ids.find(n=>!s.read.includes(n));s.read.push(n);sfL()[n]=DAY();addXP(3);save();redraw();const nw=checkBadges();if(nw.length)toast('Nytt märke · '+nw[0].ti)};
  const mo=$('#sfMore',c);if(mo)mo.onclick=()=>{const L=sfL();const x=SFORD.find(x=>!L[x.n]&&!s.ids.includes(x.n));if(!x)return toast('Du har läst alla fakta!');s.ids.push(x.n);save();redraw()};
  const lb=$('#sfLib',c);if(lb)lb.onclick=()=>{TAB='sv';render()}}
function sfFactHTML(){const pool=sfLearnedList();if(!pool.length)return '';const x=pool[(P.sfi=(P.sfi||0)+1)*7%pool.length];
  return `<section class="card sfc sfdyk">${sfTag(x)}<h3>Bra att veta</h3><div class="say"><p data-notr style="flex:1">${esc(x.f)}</p>${spkBtn(x.f,'sm')}</div><p class="small muted" data-notr>${esc(x.fe)}</p></section>`}
/* Sverige tab: fact library + tests */
let svState={q:'',en:false,open:-1};
function vSverige(v){const tot=SF.length,L=sfL(),lc=sfLearnedList().length,st=svState;
  const q=norm(st.q);
  v.innerHTML=`<div class="stack">
   <section class="card svtop"><div class="svh">${FLAG.replace('class="flag"','class="flag big"')}<div><h2>Sverige i fokus</h2><span>Lär dig lite varje dag. Testa bara det du har läst.</span></div></div>
    <div class="rrow"><b>Lärda fakta</b><span class="pbar"><i class="${lc/tot>=.75?'g':lc/tot>=.4?'w':'b'}" style="width:${lc/tot*100}%"></i></span><em>${lc} av ${tot}</em></div>
    <div class="svbtns"><button class="btn" id="svTest" ${lc<4?'disabled':''}>Testa det jag har lärt mig</button><button class="btn ghost" id="svExam">Provträning · 25 frågor</button></div>
    ${lc<4?'<p class="small muted" style="margin:0">Läs några fakta först, så kan du testa dig.</p>':''}
    <div class="row" style="gap:10px;align-items:center"><span class="lab">Nya fakta per dag</span><div class="pick">${[2,3,5].map(n=>`<button data-pace="${n}" aria-pressed="${sfPace()===n}">${n}</button>`).join('')}</div></div></section>
   <div class="search">${I.search}<input id="svq" type="search" placeholder="Sök bland fakta" value="${esc(st.q)}" autocomplete="off"></div>
   <div class="row" style="justify-content:flex-end"><button class="linkbtn" id="sven">${st.en?'Dölj engelska':'Visa engelska'}</button></div>
   ${SFCH.map((c,ci)=>{const xs=SF.filter(x=>x.ch===ci).filter(x=>!q||norm(x.f+' '+x.fe).includes(q));if(q&&!xs.length)return '';const all=SF.filter(x=>x.ch===ci),ln=all.filter(x=>L[x.n]).length;
     return `<details class="card svch" ${q||st.open===ci?'open':''} data-ch="${ci}"><summary><span class="svn">${ci+1}</span><span class="rt"><b>${esc(c)}</b><span>${ln} av ${all.length} lärda</span></span><span class="svmini"><i style="width:${ln/all.length*100}%"></i></span></summary>
      <ul class="svlist">${xs.map(x=>`<li class="${L[x.n]?'lrn':''}"><span class="dot" title="${L[x.n]?'Lärd':'Inte läst än'}">${L[x.n]?I.ok:''}</span><div class="svt"><p data-notr>${esc(x.f)}</p>${st.en?`<p class="small muted" data-notr>${esc(x.fe)}</p>`:''}</div>${spkBtn(x.f,'sm')}${L[x.n]?'':`<button class="linkbtn svlearn" data-learn="${x.n}">Lärd</button>`}</li>`).join('')}</ul>
      <div class="dmrow"><span class="small muted">Testet tar frågor från hela temat.</span><button class="btn ghost" data-civ="ch${ci}">Testa temat</button></div></details>`}).join('')}
   <p class="foot">Bygger på Sverige i fokus, utbildningsmaterial till medborgarskapsprov (UHR och Skolverket, 2026). Faktan är sammanfattningar och frågorna är övningsfrågor, inte provets riktiga frågor.</p></div>`;
  const t=$('#svTest',v);t.onclick=()=>startCivics('learned');$('#svExam',v).onclick=()=>startCivics('exam');
  $$('[data-pace]',v).forEach(b=>b.onclick=()=>{P.sfpace=+b.dataset.pace;save();vSverige(v)});
  $$('[data-civ]',v).forEach(b=>b.onclick=()=>startCivics(b.dataset.civ));
  $$('[data-learn]',v).forEach(b=>b.onclick=e=>{e.preventDefault();sfL()[+b.dataset.learn]=DAY();addXP(3);save();const ch=+b.closest('[data-ch]').dataset.ch;svState.open=ch;vSverige(v)});
  $$('details.svch',v).forEach(d=>d.addEventListener('toggle',()=>{if(d.open)svState.open=+d.dataset.ch}));
  $('#sven',v).onclick=()=>{st.en=!st.en;vSverige(v)};
  const sq=$('#svq',v);sq.oninput=()=>{st.q=sq.value;clearTimeout(sq._t);sq._t=setTimeout(()=>{vSverige(v);const n=$('#svq');n.focus();n.setSelectionRange(n.value.length,n.value.length)},250)}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.sfenb');if(!b)return;const p=b.nextElementSibling;if(p){p.hidden=!p.hidden;b.textContent=p.hidden?'In English':'Dölj engelska'}});
function startCivics(k){let qs=[],title='Sverige i fokus',exam=null;
  const weak=x=>{const s=P.srs['c'+x.n];return s?s[0]:-1};
  if(k==='quick')qs=shuffle(SF.slice()).sort((a,b)=>weak(a)-weak(b)).slice(0,10);
  else if(k==='learned'){qs=shuffle(sfLearnedList()).sort((a,b)=>weak(a)-weak(b)).slice(0,10);title='Testa det du har lärt dig'}
  else if(k==='exam'){qs=shuffle(SF.slice()).slice(0,25);title='Medborgarskapsprov · övning';exam='civ'}
  else if(k==='all'){qs=SF.slice().sort((a,b)=>a.ch-b.ch||a.n-b.n);title='Sverige i fokus · alla frågor'}
  else if(k.startsWith('ch')){const c=+k.slice(2);qs=SF.filter(x=>x.ch===c);title=SFCH[c]}
  runSession({title,lc:'var(--accent)',qs:qs.map(sfQ).filter(Boolean),civ:true,exam})}
/* ---------- v2: news on easy Swedish (Sveriges Radio open API) ---------- */
const NEWS_PROG=[{id:493,n:'Klartext',full:'Klartext – nyheter på ett enklare sätt',sub:'5 minuter, varje vardag'},{id:4916,n:'Radio Sweden',full:'Radio Sweden på lätt svenska',sub:'ca 10 minuter, varje vardag'}];
const NEWSC={};let NPROG=493,NA=null;
const WD=['söndag','måndag','tisdag','onsdag','torsdag','fredag','lördag'],MO=['januari','februari','mars','april','maj','juni','juli','augusti','september','oktober','november','december'];
const fmtDate=t=>{if(!t)return '';const d=new Date(t);return `${WD[d.getDay()][0].toUpperCase()+WD[d.getDay()].slice(1)} ${d.getDate()} ${MO[d.getMonth()]}`};
async function fetchNews(pid){if(NEWSC[pid])return NEWSC[pid];
  const r=await fetch(`https://api.sr.se/api/v2/episodes/index?programid=${pid}&format=json&size=12&audioquality=normal`);if(!r.ok)throw new Error('http');
  const j=await r.json();const eps=(j.episodes||[]).map(e=>{const f=e.listenpodfile||e.downloadpodfile||{};return {id:e.id,ti:e.title,desc:e.description||'',url:e.url,img:e.imageurl,date:+(((e.publishdateutc||'').match(/\d+/))||[0])[0],audio:f.url,dur:f.duration||0,prog:pid}}).filter(e=>e.audio).filter((e,i,a)=>a.findIndex(o=>o.audio===e.audio||(o.desc===e.desc&&new Date(o.date).toDateString()===new Date(e.date).toDateString()))===i);
  NEWSC[pid]=eps;return eps}
function stopNewsAudio(){try{if(NA){NA.pause();NA.removeAttribute('src');NA.load()}}catch(e){}NA=null}
let NCUR=null;
function openNews(){SES={news:true};pageOpened();NCUR=null;
  root.innerHTML=`<div class="session"><div class="shead"><button class="back" id="quit" aria-label="Stäng">${I.x}</button><div style="flex:1;font-weight:900;font-size:18px">Nyheter på lätt svenska</div></div><div class="stage" id="stage"></div><div class="sfoot" id="foot" hidden></div></div>`;
  $('#quit').onclick=()=>{stopNewsAudio();endSession()};
  if(DESK())$('#stage').innerHTML=`<div class="npane"><div class="ncol" id="ncol"></div><div class="ndet" id="ndet"><div class="nempty">${mooseHTML('think','mz sm')}<p>Välj ett avsnitt till vänster.</p></div></div></div>`;
  newsList()}
const EXT=[
 {u:'https://www.svtplay.se/nyheter-pa-latt-svenska',ti:'SVT Nyheter på lätt svenska',sub:'Tv-nyheter varje vardag. Titta på ett inslag med textning.',ic:'tv',c:'var(--l1)'},
 {u:'https://8sidor.se',ti:'8 Sidor',sub:'Lättlästa nyheter. Läs en artikel och återberätta den.',ic:'read',c:'var(--l5)'},
 {u:'https://www.sverigesradio.se/klartext',ti:'Klartext på webben',sub:'Korta nyheter med text och ljud, läs och lyssna samtidigt.',ic:'radio',c:'var(--l7)'}];
function newsList(keep){const st=$('#ncol')||$('#stage');if(!st)return;if(!keep)stopNewsAudio();const ft=$('#foot');if(ft)ft.hidden=true;
  st.innerHTML=`<div class="seg" role="group">${NEWS_PROG.map(p=>`<button data-np="${p.id}" aria-pressed="${NPROG===p.id}">${p.n}</button>`).join('')}</div>
   <div id="nl" class="stack"><div class="aiwait"><span class="spin"></span>Hämtar de senaste avsnitten…</div></div>
   ${headHTML('Mer på lätt svenska')}
   <div class="card list">${EXT.map(x=>`<a class="lrow" href="${x.u}" target="_blank" rel="noopener" style="--rc:${x.c};text-decoration:none;color:inherit"><span class="ri">${I[x.ic]}</span><span class="rt"><b>${esc(x.ti)}</b><span style="white-space:normal">${esc(x.sub)}</span></span>${I.ext.replace('<svg','<svg class="rchev"')}</a>`).join('')}</div>
   <button class="btn ghost block" id="extDone">Jag har läst eller tittat i dag</button>
   <p class="src">Ljudet kommer från Sveriges Radios öppna API. Länkarna öppnar SVT, 8 Sidor och Sveriges Radio. SFI Kompis är inte kopplad till dem.</p>`;
  $$('[data-np]',st).forEach(b=>b.onclick=()=>{NPROG=+b.dataset.np;newsList()});
  $('#extDone').onclick=()=>{const d=DAY();P.ext=P.ext||{};if(P.ext[d]){toast('Redan registrerat i dag');return}P.ext[d]=1;addXP(10);markPass('lys');beep(true);toast('Bra! +10 XP')};
  const pid=NPROG,prog=NEWS_PROG.find(p=>p.id===pid);
  fetchNews(pid).then(eps=>{const nl=$('#nl');if(!nl||NPROG!==pid)return;
    nl.innerHTML=eps.length?eps.map((e,i)=>{const rec=(P.news||{})[e.id];return `<button class="card ncard ${NCUR===e.id?'on':''}" data-ep="${i}" data-id="${e.id}" style="text-align:left;width:100%"><span class="nhead"><img src="${esc(e.img)}" alt="" loading="lazy"><span class="rt"><b>${esc(fmtDate(e.date))}</b><span>${esc(prog.n)} · ${Math.max(1,Math.round(e.dur/60))} min${rec&&rec.done?' · lyssnad':''}</span></span>${rec&&rec.done?`<span class="chip okc">${I.ok}</span>`:''}</span>${e.desc&&e.desc!==e.ti?`<span class="nbody"><span class="ndesc" style="display:block">${esc(e.desc)}</span></span>`:''}</button>`}).join(''):'<p class="hint">Inga avsnitt hittades just nu.</p>';
    $$('[data-ep]',nl).forEach(b=>b.onclick=()=>newsEp(eps[+b.dataset.ep],prog));
    if($('#ndet')&&eps.length&&!eps.some(e=>e.id===NCUR))newsEp(eps[0],prog)})
  .catch(()=>{const nl=$('#nl');if(nl)nl.innerHTML=`<div class="card" style="padding:16px"><b>Det gick inte att hämta nyheterna.</b><p class="hint" style="margin:6px 0 0">Kontrollera att du har internet och försök igen. Du kan också öppna länkarna nedan.</p></div>`})}
function newsEp(e,prog){const inPane=!!$('#ndet');const st=$('#ndet')||$('#stage');let ft=inPane?null:$('#foot');P.news=P.news||{};const rec=P.news[e.id]||{};stopNewsAudio();NCUR=e.id;
  if(inPane)$$('#ncol [data-id]').forEach(b=>b.classList.toggle('on',+b.dataset.id===e.id));
  st.innerHTML=`<button class="linkbtn" id="nback">‹ Alla avsnitt</button>
   <div class="card ncard"><div class="nhead"><img src="${esc(e.img)}" alt=""><span class="rt"><b>${esc(fmtDate(e.date))}</b><span>${esc(prog.full)}</span></span></div>
    <div class="nbody">${e.desc&&e.desc!==e.ti?`<p class="ndesc">${esc(e.desc)}</p>`:''}
     <div class="player"><div class="prow"><button class="pplay" id="pp" aria-label="Spela">${I.play}</button><input type="range" id="pr" min="0" max="1000" value="0" aria-label="Position"><span class="ptime" id="pt">0:00 / ${fmtT(e.dur)}</span></div>
      <div class="pctl"><button id="b5">‹ 5 s</button><button id="b15">‹ 15 s</button><button data-rate="0.8">0,8×</button><button data-rate="1" aria-pressed="true">1×</button><button data-rate="1.2">1,2×</button></div></div>
     <a class="linkbtn" href="${esc(e.url)}" target="_blank" rel="noopener">Öppna hos Sveriges Radio ${I.ext.replace('<svg','<svg style="width:14px;height:14px;vertical-align:-2px"')}</a></div></div>
   <section class="gcard task"><h3>Din uppgift</h3><ol><li>Lyssna en gång utan att stanna. Vilka nyheter handlar det om?</li><li>Lyssna igen och stanna efter varje nyhet. Skriv en mening om den.</li><li>Säg efter: spola tillbaka 5 sekunder och säg meningen högt.</li><li>Skriv ner tre nya ord och slå upp dem i Ordboken.</li></ol>
    <div class="typebox"><textarea id="nt" placeholder="Skriv här vad du hörde, med dina egna ord">${esc(rec.t||'')}</textarea><div class="keys">${['å','ä','ö'].map(k=>`<button data-k="${k}" tabindex="-1">${k}</button>`).join('')}</div></div>
    <p class="hint" id="nwc"></p>${AI?`<button class="btn ghost block" id="nai">${I.pen} Låt Claude rätta min svenska</button>`:''}<div id="naires"></div></section>
   ${inPane?'<div class="ndf" id="ndf"></div>':''}<p class="src">Källa: Sveriges Radio, ${esc(prog.full)}.</p>`;
  if(inPane){ft=$('#ndf');st.scrollTop=0;$('#stage').scrollTop=0}
  $('#nback').onclick=()=>newsList();
  const a=NA=new Audio();a.preload='metadata';a.src=e.audio;let dragging=false;
  const pp=$('#pp'),pr=$('#pr'),pt=$('#pt');
  const upd=()=>{if(!$('#pt'))return;const d=a.duration||e.dur||1;if(!dragging)pr.value=Math.round(a.currentTime/d*1000);pt.textContent=`${fmtT(Math.floor(a.currentTime))} / ${fmtT(Math.round(d))}`};
  a.ontimeupdate=upd;a.onplay=()=>{pp.innerHTML=I.pause;pp.setAttribute('aria-label','Pausa')};a.onpause=()=>{pp.innerHTML=I.play;pp.setAttribute('aria-label','Spela')};
  a.onended=()=>{rec.heard=1;P.news[e.id]=Object.assign(P.news[e.id]||{},{heard:1});save()};
  a.onerror=()=>{if($('#pt'))toast('Ljudet gick inte att spela. Försök igen eller öppna hos Sveriges Radio.')};
  pp.onclick=()=>{stopSpeak();if(a.paused)a.play().catch(()=>toast('Tryck en gång till för att spela'));else a.pause()};
  pr.oninput=()=>{dragging=true};pr.onchange=()=>{const d=a.duration||e.dur;if(d)a.currentTime=pr.value/1000*d;dragging=false};
  $('#b5').onclick=()=>{a.currentTime=Math.max(0,a.currentTime-5)};$('#b15').onclick=()=>{a.currentTime=Math.max(0,a.currentTime-15)};
  $$('[data-rate]',st).forEach(b=>b.onclick=()=>{a.playbackRate=+b.dataset.rate;$$('[data-rate]',st).forEach(x=>x.setAttribute('aria-pressed',x===b))});
  const nt=$('#nt');const wc=()=>{const n=(nt.value.trim().match(/\S+/g)||[]).length;$('#nwc').textContent=n?`${n} ord`:'';rec.t=nt.value;P.news[e.id]=Object.assign(P.news[e.id]||{},{t:nt.value});saveSoon()};nt.oninput=wc;wc();
  $$('[data-k]',st).forEach(b=>{b.onmousedown=ev=>ev.preventDefault();b.onclick=()=>{const p=nt.selectionStart??nt.value.length;nt.value=nt.value.slice(0,p)+b.dataset.k+nt.value.slice(p);nt.setSelectionRange(p+1,p+1);nt.focus();wc()}});
  const nai=$('#nai');if(nai)nai.onclick=async()=>{if((nt.value.match(/\S+/g)||[]).length<5)return toast('Skriv minst en mening först');nai.outerHTML=WAIT('Claude läser din text…');
    try{const j=await AI.json(pFix(nt.value),{modelTier:'quick'});const box=$('#naires');if(box){box.innerHTML=aiBox(j,false);const w=$('.task .aiwait');w&&w.remove()}}catch(err){const w=$('.task .aiwait');if(w)w.outerHTML=`<p class="hint">${esc(aiFail(err))}</p>`}};
  if(!inPane){ft.hidden=false;ft.className='sfoot'}const done=!!(P.news[e.id]||{}).done;
  ft.innerHTML=`<button class="btn block ${done?'ghost':''}" id="ndone">${done?'Klar · lyssna gärna igen':'Klar med avsnittet +15 XP'}</button>`;
  $('#ndone').onclick=()=>{const r=P.news[e.id]=Object.assign(P.news[e.id]||{},{t:nt.value});if(!r.done){r.done=DAY();addXP(15);markPass('lys');beep(true);confetti();toast('+15 XP')}save();if(inPane){newsList(true);const b=$('#ndone');if(b){b.className='btn block ghost';b.textContent='Klar · lyssna gärna igen'}}else{stopNewsAudio();newsList()}}}
function pFix(text){return `You are a kind Swedish teacher for ${LEARNER}. The learner listened to a short news broadcast in easy Swedish and wrote what they heard. You do not have the broadcast, so judge only the Swedish language.
Learner's text: ${text}
Reply with only this JSON object:
{"feedback_sv":"one or two short sentences in simple Swedish about the language","feedback_en":"one short sentence in English naming the most useful rule to practise","corrected":"the learner's text in correct, natural Swedish, keeping their ideas and words where possible"}`}
let saveSoonT=null;function saveSoon(){clearTimeout(saveSoonT);saveSoonT=setTimeout(save,800)}

/* ---------- v2: writing workshop ---------- */
const WTASKS=[...NPT.map(t=>({...npTask(t),src:'Provet, set '+t.set,srcTxt:t.src,min:150,max:250})),
  ...X.filter(x=>x.s==='skriv').map(x=>{const mm=(x.q.match(/\((\d+)[–-](\d+) ord\)/)||[]);return {key:'x'+x.i,kind:/formell|myndighet|ansökan|klagomål|hyresvärd|arbetsgivare|chef/i.test(x.q)?'Formell text':'Informell text',task:x.q.replace(/\s*\(\d+[–-]\d+ ord\)\s*$/,''),model:(x.a||'').replace(/^SV:\s*/,'').split(/\s+EN:\s+/)[0],src:'Studieguiden',min:+mm[1]||80,max:+mm[2]||150}})];
const PHRASES={
 'Informell text':[['Börja',['Hej!','Hej, vad kul att höra från dig!','Tack för ditt mejl!']],['Berätta',['Först','Sedan','Efter det','Till exempel','Dessutom','Eftersom','Men']],['Tycka',['Jag tycker att','Jag tror att','Det bästa är att','Ett problem är att']],['Avsluta',['Ska vi ses på','Hör av dig!','Vi hörs!','Ha det bra!','Kram,']]],
 'Formell text':[['Börja',['Hej,','Till','Jag skriver till er eftersom','Jag heter … och bor på …']],['Förklara',['Problemet är att','Sedan i måndags','Dessutom','Därför','Trots att']],['Be om något',['Jag skulle vilja','Kan ni','Jag hoppas att ni kan','Jag undrar om']],['Avsluta',['Tack på förhand.','Jag ser fram emot ert svar.','Med vänliga hälsningar','Vänliga hälsningar']]]};
const STRUCT={'Informell text':['Hälsning: Hej …!','Inledning: varför du skriver','Stycke 1 och 2: svara på varje del av uppgiften','Avslutning: förslag, fråga eller önskan','Hälsningsfras och ditt namn'],
  'Formell text':['Hälsning: Hej, eller Till …','Inledning: vem du är och varför du skriver','Stycke 1: beskriv situationen','Stycke 2: vad du vill att mottagaren gör','Avslutning: Tack på förhand. Med vänliga hälsningar, namn']};
const INV=/(^|[.!?]\s+|\n)(I dag|Idag|I går|Igår|I morgon|Imorgon|Sedan|Sen|Därför|Ibland|Nu|Då|Efter det|Efter jobbet|På helgen|På helgerna|I helgen|Förra året|Förra veckan|Nästa år|Nästa vecka|Tyvärr|Kanske|Ofta|Alltid|Snart|Först|Senare|Varje dag|På morgonen|På kvällen|Till sist|Dessutom|På fritiden)\s+(jag|du|han|hon|vi|ni|de|man|det|den)\s+(\S+)/gi;
const BIFF=/\b(eftersom|att|om|när|som|fast|medan|innan|så att|trots att|även om)\s+(jag|du|han|hon|vi|ni|de|man|det|den)\s+(\S+)\s+(inte|aldrig|alltid|ofta|också|bara|redan|gärna)\b/gi;
const paras0=x=>x.split(/\n/).filter(p=>p.trim()).length;
function wrChecks(text,t){const out=[];const tx=text.trim(),words=(tx.match(/\S+/g)||[]).length;
  out.push({ok:words>=t.min,warn:words>0&&words<t.min,ti:`Längd: ${words} ord`,sub:`Sikta på ${t.min}–${t.max} ord.`});
  const first=(tx.split('\n')[0]||'').trim(),lastPart=tx.slice(-120);
  const ins=t.tt==='insandare';
  if(ins){out.push({ok:first.length>4&&first.length<80&&!/^hej/i.test(first)&&paras0(tx)>1,ti:'Rubrik först',sub:'En kort mening med din åsikt. Ingen hälsning i en insändare.'})}else out.push({ok:/^(hej|hejsan|hallå|kära|bästa|till|god dag)/i.test(first),ti:'Hälsning i början',sub:t.kind==='Formell text'?'Till exempel: Hej, eller Till hyresvärden,':'Till exempel: Hej Lina!'});
  if(ins){const ll=(tx.split('\n').pop()||'').trim();out.push({ok:paras0(tx)>2&&ll.split(/\s+/).length<=4&&!/[.!?]$/.test(ll),ti:'Signatur sist',sub:'Till exempel: Alex, Norrby'})}else out.push({ok:/(hälsningar|med vänlig hälsning|kram|ha det bra|vi hörs|hör av dig|mvh)/i.test(lastPart),ti:'Avslutning och hälsningsfras',sub:t.kind==='Formell text'?'Till exempel: Med vänliga hälsningar och ditt namn':'Till exempel: Ha det bra! Kram, och ditt namn'});
  const paras=tx.split(/\n\s*\n|\n/).filter(p=>p.trim().length>2).length;
  out.push({ok:paras>=3,warn:words>40&&paras<3,ti:`Stycken: ${paras}`,sub:'Dela upp texten i minst tre stycken. Tryck Enter mellan styckena.'});
  const low=tx.toLowerCase();const bind=BIND.filter(b=>new RegExp('(^|[^a-zåäö])'+b.replace(/ /g,'\\s+')+'([^a-zåäö]|$)').test(low));
  out.push({ok:bind.length>=4,warn:words>40&&bind.length<4,ti:`Bindeord: ${bind.length}`,sub:bind.length?'Du använder: '+bind.slice(0,8).join(', '):'Till exempel: eftersom, därför, men, sedan, till exempel, dessutom.'});
  const inv=[...tx.matchAll(INV)].map(m=>`${m[2]} ${m[3]} ${m[4].replace(/[.,!?;:]+$/,'')} → ${m[2]} ${m[4].replace(/[.,!?;:]+$/,'')} ${m[3]}`);
  out.push({ok:!inv.length,warn:inv.length>0,ti:inv.length?'Ordföljd: verbet på plats 2':'Ordföljd: verbet på plats 2',sub:inv.length?'Kolla: '+inv.slice(0,3).join(' · '):'När meningen börjar med till exempel I dag kommer verbet före subjektet.'});
  const bf=[...tx.matchAll(BIFF)].map(m=>`${m[1]} ${m[2]} ${m[3]} ${m[4]} → ${m[1]} ${m[2]} ${m[4]} ${m[3]}`);
  out.push({ok:!bf.length,warn:bf.length>0,ti:'Bisats: inte före verbet (BIFF)',sub:bf.length?'Kolla: '+bf.slice(0,3).join(' · '):'I bisatser står inte, aldrig och alltid före verbet: eftersom jag inte har tid.'});
  const iv=npInf(tx);out.push({ok:!iv.length,warn:iv.length>0,ti:'Grundform efter hjälpverb och att',sub:iv.length?'Kolla: '+iv.slice(0,3).join(' · '):'Till exempel: jag vill bli, jag ska använda.'});
  const eg=npEnEtt(tx);if(eg.length)out.push({ok:false,warn:true,ti:'En eller ett',sub:'Kolla: '+eg.slice(0,3).join(' · ')});
  const lowStart=(tx.match(/[.!?]\s+[a-zåäö]/g)||[]).length;
  if(lowStart)out.push({ok:false,warn:true,ti:'Stor bokstav',sub:`${lowStart} meningar börjar med liten bokstav.`});
  if(t.kind==='Formell text'&&/(kram|hej hej|tjena|puss)/i.test(low))out.push({ok:false,warn:true,ti:'Ton',sub:'Undvik kram och tjena i en formell text.'});
  return out}
function openWriter(key){SES={writer:true};pageOpened();
  root.innerHTML=`<div class="session"><div class="shead"><button class="back" id="quit" aria-label="Stäng">${I.x}</button><div style="flex:1;font-weight:900;font-size:18px">Skrivverkstad</div></div><div class="stage" id="stage"></div><div class="sfoot" id="foot" hidden></div></div>`;
  $('#quit').onclick=()=>endSession();const k0=key&&WTASKS.find(t=>t.key===key);k0?writerTask(k0):writerList()}
function writerList(){const st=$('#stage'),ft=$('#foot');ft.hidden=true;P.wr=P.wr||{};
  st.innerHTML=`<div class="greet">${mooseHTML('think','mz sm')}<div class="bubble"><h2>Skriv en text</h2><span>Välj en uppgift. Jag kollar längd, stycken, bindeord och ordföljd medan du skriver.</span></div></div>
   ${['Informell text','Formell text'].map(k=>`${headHTML(k==='Formell text'?'Formella texter':'Informella texter',k==='Formell text'?'Till myndighet, hyresvärd eller arbetsgivare':'Till en vän')}${listHTML(WTASKS.map((t,i)=>[t,i]).filter(([t])=>t.kind===k).map(([t,i])=>{const r=P.wr[t.key]||{};return rowHTML({icon:r.done?I.ok:I.pen,color:r.done?'var(--good)':k==='Formell text'?'var(--l7)':'var(--l9)',title:t.task.split(/[.!?]/)[0].slice(0,70),sub:`${t.src} · ${t.min}–${t.max} ord${r.t&&!r.done?' · utkast sparat':''}`,attrs:`data-wt="${i}"`})}))}`).join('')}`;
  $$('[data-wt]',st).forEach(b=>b.onclick=()=>writerTask(WTASKS[+b.dataset.wt]))}
function writerTask(t){const st=$('#stage'),ft=$('#foot');P.wr=P.wr||{};const rec=P.wr[t.key]=P.wr[t.key]||{};
  st.innerHTML=`<button class="linkbtn" id="wback">‹ Alla uppgifter</button><div class="wgrid"><div class="wcol wcl">
   <div class="card xtext o1"><span class="eyebrow">${esc(t.kind)} · ${t.min}–${t.max} ord</span><p style="font-size:17px;line-height:1.55;margin:6px 0 0">${esc(t.task)}</p>${npSrcHTML({src:t.srcTxt})}${t.bul?`<ul class="npb" data-notr>${t.bul.map((b,i)=>`<li><label><input type="checkbox" data-bul="${i}" ${(rec.b||{})[i]?'checked':''}><span>${esc(b)}</span></label></li>`).join('')}</ul><div class="npclk"><button class="btn ghost" id="wclk">${I.clock}<span>Starta 45 minuter</span></button></div>`:''}</div>
   <details class="card about o2" ${DESK()?'open':''}><summary><b>Mall för en ${t.kind==='Formell text'?'formell':'informell'} text</b><span class="small muted">Så bygger du texten</span></summary>${t.tt?`<div style="margin-top:12px">${npSkelHTML(NP.SK.find(k=>k.id===t.tt),true)}</div>`:`<ol class="steps" style="margin-top:12px;font-size:15px">${STRUCT[t.kind].map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`}</details>
   <section class="gcard o4"><h3>Fraser att använda</h3>${PHRASES[t.kind].map(([h,ps])=>`<div><div class="small muted" style="font-weight:800;margin-bottom:4px">${esc(h)}</div><div class="phrase">${ps.map(p=>`<button data-ph="${esc(p)}">${esc(p)}</button>`).join('')}</div></div>`).join('')}</section></div>
   <div class="wcol wcm"><div class="typebox wbox o3"><textarea id="wt" placeholder="Skriv din text här. Tryck Enter mellan styckena.">${esc(rec.t||'')}</textarea><div class="keys">${['å','ä','ö'].map(k=>`<button data-k="${k}" tabindex="-1">${k}</button>`).join('')}</div></div></div>
   <div class="wcol wcr"><section class="gcard o5"><h3>Kontroll</h3><ul class="checks" id="wc"></ul><p class="small muted" style="margin:0">Kontrollen är ett stöd och hittar inte alla fel. Läs alltid igenom texten själv.</p></section>
   <div id="wai" class="o6"></div>
   <details class="card about o7"><summary><b>Visa exempeltext</b><span class="small muted">Läs efter att du har skrivit själv</span></summary>${t.p?`<div style="margin-top:12px">${npModelHTML(t)}</div>`:`<div class="say" style="align-items:flex-start;gap:10px;margin-top:12px"><p style="margin:0;flex:1;line-height:1.6">${esc(t.model)}</p>${spkBtn(t.model,'sm')}</div>`}</details>
   ${t.bul?`<details class="card about o7"><summary><b>Bedöm din text</b><span class="small muted">Åtta krav på provet</span></summary>${npCritHTML()}<button class="btn ghost block" id="wcp" style="margin-top:12px">Kopiera för bedömning i Claude</button></details>`:''}</div></div>`;
  $('#wback').onclick=()=>{clearInterval(WCLK);writerList()};
  $$('[data-bul]',st).forEach(c=>c.onchange=()=>{rec.b=rec.b||{};rec.b[c.dataset.bul]=c.checked?1:0;save();draw()});
  {const b=$('#wclk');if(b)b.onclick=()=>npClock(b)}{const b=$('#wcp');if(b)b.onclick=()=>npCopy(t,$('#wt').value)}
  const ta=$('#wt');const draw=()=>{const cs=wrChecks(ta.value,t);if(t.bul){const n=t.bul.filter((_,i)=>(rec.b||{})[i]).length;cs.unshift({ok:n===t.bul.length,warn:n<t.bul.length,ti:`Punkter: ${n} av ${t.bul.length} avprickade`,sub:'Peka på stycket som svarar på varje punkt innan du bockar av.'})}$('#wc').innerHTML=cs.map(c=>`<li class="${c.ok?'ok':c.warn?'warn':''}"><i>${c.ok?I.ok:c.warn?'!':''}</i><span>${esc(c.ti)}<small>${esc(c.sub)}</small></span></li>`).join('');rec.t=ta.value;saveSoon();foot()};
  ta.oninput=draw;
  const ins=txt=>{const p=ta.selectionStart??ta.value.length;const pre=ta.value.slice(0,p),post=ta.value.slice(p);const sp=pre&&!/[\s\n]$/.test(pre)?' ':'';ta.value=pre+sp+txt+(/[,.!?]$/.test(txt)?'':' ')+post;const np=(pre+sp+txt).length+1;ta.setSelectionRange(np,np);ta.focus();draw()};
  $$('[data-ph]',st).forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>ins(b.dataset.ph)});
  $$('[data-k]',st).forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{const p=ta.selectionStart??ta.value.length;ta.value=ta.value.slice(0,p)+b.dataset.k+ta.value.slice(p);ta.setSelectionRange(p+1,p+1);ta.focus();draw()}});
  const foot=()=>{const n=(ta.value.match(/\S+/g)||[]).length;ft.hidden=false;ft.className='sfoot';
    ft.innerHTML=`${AI&&n>=15?`<button class="btn ghost block" id="wai2">${I.pen} Låt Claude bedöma texten</button>`:''}<button class="btn block" id="wdone" ${n<20?'disabled':''}>${rec.done?'Spara':'Klar med texten +20 XP'}</button>`;
    $('#wdone').onclick=()=>{if(!rec.done){rec.done=DAY();addXP(20);beep(true);confetti();toast('+20 XP')}save();writerList()};
    const ab=$('#wai2');if(ab)ab.onclick=async()=>{ab.outerHTML=WAIT('Claude läser din text…');
      try{const j=await AI.json(pWrite(t.task,t.kind,ta.value),{modelTier:'default'});$('#wai').innerHTML=`<div class="aifb"><span class="eyebrow">Claude · ${esc(j.grade==='nära'?'Nära G':j.grade||'')}</span><p>${esc(j.strengths_sv||'')}</p><p>${esc(j.improve_sv||'')}</p>${j.feedback_en?`<p class="small muted">${esc(j.feedback_en)}</p>`:''}${j.corrected?`<p class="small">Din text på korrekt svenska: ${esc(j.corrected)}</p>`:''}</div>`;foot();$('#wai').scrollIntoView({behavior:'smooth'})}
      catch(e){const w=$('.aiwait',ft);if(w)w.outerHTML=`<p class="hint">${esc(aiFail(e))}</p>`}}};
  draw()}

/* ---------- v2: readiness for the national test ---------- */
function bestOf(re){let b=null;Object.entries(P.tests||{}).forEach(([k,v])=>{if(re.test(k)&&v[1]){const r=v[0]/v[1];if(b==null||r>b)b=r}});return b}
function readyHTML(){
  const gramDone=ALLST.filter(s=>s.kind==='gram'&&P.done[s.id]).length,gramAll=ALLST.filter(s=>s.kind==='gram').length;
  const civ=Object.entries(P.srs).filter(([k,s])=>k[0]==='c'&&s[0]>=2).length;
  const wr=Object.values(P.wr||{}).filter(x=>x.done).length,tk=P.talkN||0,nw=Object.values(P.news||{}).filter(x=>x.done).length;
  const lasa=bestOf(/^mock_p\d_(lasa|all)$|^mini$/),hora=bestOf(/^mock_p\d_(hora|all)$/);
  const rows=[['Ord',learnedCount()/W.length,`${learnedCount()} av ${W.length}`],['Grammatik',gramDone/gramAll,`${gramDone} av ${gramAll}`],['Läsa',lasa,lasa==null?'Gör ett övningsprov':''],['Höra',hora==null?Math.min(1,nw/20):Math.max(hora,Math.min(1,nw/20)),hora==null?`${nw} nyhetsavsnitt`:''],['Skriva',Math.min(1,wr/8),`${wr} texter`],['Tala',Math.min(1,tk/8),`${tk} inspelningar`],['Samhälle',civ/SF.length,`${civ} av ${SF.length}`]];
  return `${headHTML('Redo för provet?','Hur långt du har kommit')}<section class="card ready">${rows.map(([n,v,sub])=>{const p=v==null?0:Math.round(v*100);const c=p>=75?'g':p>=40?'w':'b';return `<div class="rrow"><b>${n}</b><span class="pbar"><i class="${c}" style="width:${p}%"></i></span><em>${v==null?'–':p+'%'}</em></div>`}).join('')}<p class="small muted" style="margin:0">Grönt från 75 %. Läsa och Höra bygger på dina bästa resultat på övningsproven.</p></section>`}

/* ---------- v2: welcome, settings extras, backup, credits ---------- */
function openWelcome(){sheet(`<div style="display:flex;align-items:center;gap:12px">${mooseHTML('cheer','mz sm')}<div><h2>Nya SFI Kompis</h2><p class="hint" style="margin:2px 0 0">Ny design och nya sätt att öva.</p></div></div>
  <ul class="checks">${[['Dagens pass','Ett tydligt pass på ca 20 minuter varje dag.'],['Kapitelstig','Lektionerna ligger som en stig, kapitel för kapitel.'],['Nyheter på lätt svenska','Riktiga nyheter från Sveriges Radio, med uppgifter.'],['Skrivverkstad','Mallar, fraser och kontroll av din text.'],['Riktiga röster','Höra-delen i övningsproven har nu naturliga röster.'],['Säkerhetskopia','Spara dina framsteg och flytta dem till en ny telefon.']].map(([a,b])=>`<li class="ok"><i>${I.ok}</i><span>${a}<small>${b}</small></span></li>`).join('')}</ul>
  <div class="onb"><label class="lab" for="wexam">När skriver du nationella provet? (valfritt)</label><input type="date" id="wexam" value="${esc(P.exam||'')}"></div>
  <button class="btn block" id="wgo">Kör igång</button>`,(p,close)=>{const fin=()=>{const v=$('#wexam',p).value;if(v)P.exam=v;P.v2=1;save();close();render()};$('#wgo',p).onclick=fin;p.parentNode.addEventListener('click',e=>{if(e.target===p.parentNode){P.v2=1;save()}})})}
function backupCode(){return btoa(unescape(encodeURIComponent(JSON.stringify(P))))}
function restoreFrom(txt){txt=String(txt||'').trim();let o=null;
  try{o=JSON.parse(txt)}catch(e){try{o=JSON.parse(decodeURIComponent(escape(atob(txt.replace(/\s+/g,'')))))}catch(e2){}}
  if(!o||typeof o!=='object'||!o.srs||!o.days)return false;P=Object.assign(blank(),o);P.updated=Date.now();save();push();return true}
function openBackup(){sheet(`<div class="row"><h2>Säkerhetskopia</h2><button class="iconbtn" data-close aria-label="Stäng">${I.x}</button></div>
  <p class="hint" style="margin:0">Dina framsteg sparas bara i den här webbläsaren. Spara en kopia ibland, och särskilt innan du byter telefon.</p>
  <button class="btn block" id="bdl">${I.save} Spara som fil</button>
  <button class="btn ghost block" id="bcp">Kopiera kod</button>
  ${headHTML('Återställ')}
  <p class="hint" style="margin:0">Välj filen eller klistra in koden från din andra telefon. Det ersätter framstegen här.</p>
  <input type="file" id="bfile" accept=".json,application/json,text/plain" style="font-size:14px">
  <textarea class="codebox" id="bcode" placeholder="Klistra in koden här"></textarea>
  <button class="btn ghost block" id="brs" style="color:var(--bad)">Återställ från kod</button>`,(p,close)=>{
  $('[data-close]',p).onclick=close;
  $('#bdl',p).onclick=()=>{try{const b=new Blob([JSON.stringify(P)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`sfi-kompis-${new Date().toISOString().slice(0,10)}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast('Filen sparas i Hämtade filer')}catch(e){toast('Det gick inte att spara filen')}};
  $('#bcp',p).onclick=async()=>{const c=backupCode();try{await navigator.clipboard.writeText(c);toast('Koden är kopierad')}catch(e){$('#bcode',p).value=c;$('#bcode',p).select();toast('Markera och kopiera koden')}};
  $('#bfile',p).onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{if(restoreFrom(r.result)){close();render();toast('Dina framsteg är återställda')}else toast('Filen kunde inte läsas')};r.readAsText(f)};
  $('#brs',p).onclick=()=>{if(restoreFrom($('#bcode',p).value)){close();render();toast('Dina framsteg är återställda')}else toast('Koden kunde inte läsas')}})}
function openCredits(){sheet(`<div class="row"><h2>Källor och tack</h2><button class="iconbtn" data-close aria-label="Stäng">${I.x}</button></div><div class="aboutt">
  <p>SFI Kompis är ett privat studieprojekt för en person. Innehållet bygger på dessa källor:</p>
  <h3>Kursen</h3><ul><li>Svenska dag för dag (Folkuniversitetets förlag): kapitlens teman, ord och grammatik. Texterna i appen är egna sammanfattningar och övningar.</li></ul>
  <h3>Medborgarskapsprovet</h3><ul><li>Sverige i fokus, utbildningsmaterial till medborgarskapsprov (UHR och Skolverket, 2026). Frågorna och faktatexterna är egna, skrivna utifrån materialet.</li></ul>
  <h3>Nyheter på lätt svenska</h3><ul><li>Sveriges Radio: Klartext och Radio Sweden på lätt svenska, via Sveriges Radios öppna API.</li><li>SVT: Nyheter på lätt svenska (länk).</li><li>8 Sidor, Centrum för lättläst (länk).</li></ul>
  <h3>Röster och ljud</h3><ul><li>Inspelningarna i Höra-delen av övningsproven är skapade med ElevenLabs.</li><li>Övrig uppläsning använder telefonens inbyggda svenska röst.</li></ul>
  <h3>Typsnitt</h3><ul><li>Nunito av Vernon Adams m.fl., SIL Open Font License.</li></ul>
  <h3>Övrigt</h3><ul><li>Övningsproven är nyskrivna och följer bara upplägget i det nationella provet.</li><li>Älgen Kompis och illustrationerna är egna, ritade för appen.</li><li>Byggd med Claude.</li></ul></div>
  <button class="btn block" data-close>Stäng</button>`,(p,close)=>$$('[data-close]',p).forEach(b=>b.onclick=close))}

/* ---------- v2: mock exam audio (natural voices) ---------- */
const AUDBASE=/(^|\.)sfikompis\.com$|^localhost$|^127\.0\.0\.1$/.test(location.hostname)?'':'https://sfikompis.com';
let MA=null;
function stopMockAudio(){try{if(MA){MA.pause();MA=null}}catch(e){}}
function playClip(t){stopSpeak();stopMockAudio();
  if(!t.audio)return playLines(t.lines);
  const a=MA=new Audio(AUDBASE+t.audio);a.playbackRate=1;let fell=false;const fb=()=>{if(fell)return;fell=true;if(MA===a){MA=null;playLines(t.lines)}};
  a.onerror=fb;a.play().catch(fb)}

/* ---------- badges ---------- */
const unitDone=ui=>LINES[ui].every(s=>P.done[s.id]);
const BADGES=[
 {id:'forsta',ti:'Första lektionen',d:'Klara din första lektion',ic:'star',ok:()=>Object.keys(P.done).length>=1},
 {id:'mening7',ti:'Sju meningar',d:'Öva dagens mening sju dagar',ic:'spk',ok:()=>(P.dmN||0)>=7},
 {id:'dagar7',ti:'7 dagar i rad',d:'Öva sju dagar i rad',ic:'fire',ok:()=>streakNow()>=7},
 {id:'dagar30',ti:'30 dagar i rad',d:'Öva trettio dagar i rad',ic:'fire',ok:()=>streakNow()>=30},
 {id:'ord100',ti:'100 ord',d:'Lär dig 100 ord',ic:'book',ok:()=>learnedCount()>=100},
 {id:'ord500',ti:'500 ord',d:'Lär dig 500 ord',ic:'book',ok:()=>learnedCount()>=500},
 {id:'verb',ti:'Verbmästare',d:'Klara alla sex verbformsavsnitt',ic:'verb',ok:()=>['vinf','vpres','vpret','vsup','vimp','vform'].every(g=>LINES.flat().some(s=>s.kind==='gram'&&s.g.id===g&&P.done[s.id]))},
 {id:'kapitel1',ti:'Första kapitlet',d:'Klara alla lektioner i ett kapitel',ic:'crown',ok:()=>U.some((u,ui)=>unitDone(ui))},
 {id:'kapitelAlla',ti:'Hela kursen',d:'Klara alla elva kapitel',ic:'crown',ok:()=>U.every((u,ui)=>unitDone(ui))},
 {id:'fokus',ti:'Samhällskunnig',d:'Svara rätt på 50 frågor om Sverige',ic:'flag',ok:()=>Object.entries(P.srs).filter(([k,s])=>k[0]==='c'&&s[0]>=2).length>=50},
 {id:'prov',ti:'Första provet',d:'Gör ett prov eller övningsprov',ic:'test',ok:()=>Object.keys(P.tests).length>=1},
 {id:'mot_g',ti:'På väg mot G',d:'Minst 75 % på ett helt övningsprov',ic:'test',ok:()=>Object.entries(P.tests).some(([k,v])=>/^mock_p\d_all$/.test(k)&&v[1]&&v[0]/v[1]>=.75)},
];
function checkBadges(){P.badges=P.badges||{};const nw=[];BADGES.forEach(b=>{if(!P.badges[b.id]){let ok=false;try{ok=b.ok()}catch(e){}if(ok){P.badges[b.id]=DAY();nw.push(b)}}});if(nw.length)save();return nw}
function newBadgesHTML(nw){return nw.map(b=>`<span class="badge-new">${I[b.ic]}Nytt märke · ${esc(b.ti)}</span>`).join('')}
function badgesHTML(){P.badges=P.badges||{};const n=BADGES.filter(b=>P.badges[b.id]).length;
  return `${headHTML('Märken',`${n} av ${BADGES.length}`)}<div class="card badges">${BADGES.map(b=>{const got=!!P.badges[b.id];return `<div class="bd ${got?'got':''}" title="${esc(b.d)}"><span class="bi">${I[b.ic]}</span><b>${esc(b.ti)}</b><small>${esc(b.d)}</small></div>`}).join('')}</div>`}


/* ---------- the exam section: views ---------- */
/* date moved from 12 to 29 January (30 Dec): set the new date once, and drop ticks on days whose plan changed */
if(NPT.length&&!(P.np&&P.np.init===2)&&new Date()<new Date(NPDAY+'T23:59')){const n=npS();n.init=2;P.exam=NPDAY;Object.keys(n.done).forEach(k=>{if(k.slice(0,10)>'2026-12-30')delete n.done[k]});save()}
let npSeg='plan',npSk='mejl',npEx=false,npDay=null;try{npSeg=sessionStorage.getItem('sfi-np')||'plan'}catch(e){}
const npToday=()=>{const t=new Date();return `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`};
const npLeft=()=>Math.round((new Date(NPDAY+'T12:00')-new Date(npToday()+'T12:00'))/86400000);
const npDate=d=>{const t=new Date(d+'T12:00');return P.lang==='en'?`${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][t.getDay()]} ${t.getDate()} ${t.getMonth()?'Dec':'Jan'}`:`${['sön','mån','tis','ons','tor','fre','lör'][t.getDay()]} ${t.getDate()} ${t.getMonth()?'dec':'jan'}`};
const npCur=()=>{const t=npToday();return NP.DAYS.find(d=>d.d===t)||(t<NP.DAYS[0].d?NP.DAYS[0]:null)};
const npKey=d=>{if(d.d===NPDAY)return 1;const f=re=>d.items.findIndex(i=>re.test(i[3]||''));const w=f(/^(w|set):/);return w>=0?w:Math.max(0,f(/^news$|hora/))};
const NPBASE=[[/^vn(?!:tema)/,['Ord','Words']],[/^news$|hora/,['Lyssna','Listen']],[/^tp?:|^vn:tema/,['Prata','Speak']]];
const npBaseHTML=()=>{const n=npS().done,D0=NP.DAYS.filter(d=>d.d!==NPDAY);return `<div class="npbase">${NPBASE.map(([re,t])=>{const D1=D0.filter(d=>d.items.some(i=>re.test(i[3]||''))),c=D1.filter(d=>d.items.some((i,j)=>re.test(i[3]||'')&&n[d.d+'_'+j])).length;return `<div><b>${esc(tx(t))}</b><i><u style="width:${c/D1.length*100}%"></u></i><span>${c} ${tx(['av','of'])} ${D1.length} ${tx(['dagar','days'])}</span></div>`}).join('')}</div>`};
const npMins=d=>d.items.reduce((a,i)=>a+i[0],0);
function npDoneN(d){const n=npS().done;return d.items.filter((_,i)=>n[d.d+'_'+i]).length}
function npItemsHTML(d){const n=npS().done,k=npKey(d);return `<ul class="npi">${d.items.map((it,i)=>`<li class="${n[d.d+'_'+i]?'dn':''}"><button class="npc" data-npt="${d.d}_${i}" aria-pressed="${!!n[d.d+'_'+i]}" aria-label="${esc(tx(['Klar','Done']))}">${n[d.d+'_'+i]?I.ok:''}</button><span class="npx"><b>${esc(tx([it[1],it[2]]))}</b>${i===k?`<em>${tx(['Viktigast i dag','Most important today'])}</em>`:''}</span><span class="npn">${it[0]} min</span>${it[3]?`<button class="btn ${i===k?'':'ghost'} npgo" data-np="${it[3]}">${tx(['Öppna','Open'])}</button>`:'<span></span>'}</li>`).join('')}</ul>`}
function npHomeHTML(){const d=npCur();if(!d||!NPT.length)return '';const l=npLeft();
  return `<section class="card nph" data-notr><div class="nphl"><b>${l}</b><span>${tx(l===1?['dag kvar','day left']:['dagar kvar','days left'])}</span></div><div class="nphm"><h2>${esc(tx(d.ti))}</h2><p>${esc(tx(d.why))}</p></div><button class="btn sun" data-np="seg:plan">${tx(['Öppna dagens plan','Open today’s plan'])}</button></section>`}
function npQ(q){return mcq({label:'',prompt:q.q,opts:shuffle(q.o),ans:q.a,fb:tx(q.f)})}
function npDrill(id){let qs=[],ti='';
  if(id==='mix'){ti=tx(['Blandad drill','Mixed drill']);qs=shuffle(NP.DR.flatMap(g=>shuffle(g.q||[]).slice(0,3).map(npQ))).slice(0,15)}
  else{const g=NP.DR.find(x=>x.id===id);ti=tx(g.ti);qs=[...(g.q||[]).map(npQ),...(g.t||[]).map(([q,a,b])=>({type:'type',label:'',prompt:q,ans:a,acc:b?[a,b]:[a],exact:true})),...(g.b||[]).map(x=>{const k=x.split(' ');return {type:'build',label:'',toks:k,tiles:shuffle(k.map((w,i)=>i?w:w[0].toLowerCase()+w.slice(1))),ans:x+'.',fb:tx(['Verbet på plats 2.','The verb in second place.'])}})];qs=shuffle(qs)}
  runSession({title:ti,lc:'var(--accent)',qs,np:id})}
function npStruct(){const L={h:['Hälsning eller rubrik','Greeting or headline'],i:['Inledning','Introduction'],m:['Svar på en punkt','Answer to a bullet'],s:['Avslutning','Ending']};
  const miss=shuffle(NPT).slice(0,6).map(t=>{const c=t.p.map((x,i)=>i).filter(i=>t.p[i][2].length===1);const k=pick(c),b=t.p[k][2][0];
    return mcq({label:'',html:`<div class="card xtext" data-notr><p class="npts">${esc(t.task)}</p>${npSrcHTML(t)}</div><div class="npm" data-notr>${t.p.filter((_,i)=>i!==k).map(x=>`<div class="npp r-${x[0]}x"><p>${esc(x[1])}</p></div>`).join('')}</div>`,prompt:tx(['Vilken punkt saknas i texten?','Which bullet is missing from the text?']),opts:t.bul.slice(),ans:t.bul[b],fb:tx(['Det här stycket saknades: ','This paragraph was missing: '])+t.p[k][1]})});
  const role=shuffle(NPT.flatMap(t=>t.p.filter(x=>'ims'.includes(x[0])).map(x=>x))).slice(0,4).map(x=>mcq({label:'',html:`<div class="card xtext" data-notr><p style="margin:0;font-size:17px;line-height:1.6">${esc(x[1])}</p></div>`,prompt:tx(['Vilken del av texten är det här?','Which part of the text is this?']),opts:['i','m','s'].map(k=>tx(L[k])),ans:tx(L[x[0]])}));
  runSession({title:tx(['Strukturdrill','Structure drill']),lc:'var(--accent)',qs:[...miss,...role],np:'struct'})}
/* talking points per topic (tools/np/talk.py): study page inside the Tala tab, with a keywords-only mode */
const TL=D.TL||{T:{},FR:[],SIM:[]};let npTopic=null,npKw=false;
const tlText=o=>[o.o[0],...o.pts.flatMap(p=>p.s.map(x=>x[0])),o.c[0]].join(' ');
function npTopicHTML(id){const o=TL.T[id],t=NP.TA.find(x=>x.id===id),par=!!o.q.length,ids=NP.TA.map(x=>x.id),nx=ids[(ids.indexOf(id)+1)%ids.length];
  const say=(x,big)=>`<div class="say tls"><div><p>${esc(x[0])}</p><small>${esc(x[1])}</small></div>${spkBtn(x[0],'sm')}</div>`;
  const row=(k,x,l)=>`<div class="tlr"><b>${esc(k)}</b><div class="tlb">${l.map(say).join('')}</div></div>`;
  return `<div class="tltop"><button class="linkbtn" data-np="seg:tala">‹ ${tx(['Alla ämnen','All topics'])}</button></div>
  <section class="card nptop"><span class="eyebrow">${par?tx(['Diskutera i par','Discuss in pairs']):tx(['Ge råd','Give advice'])}</span><h2>${esc(t.task)}</h2><p>${esc(o.ti[1])}</p></section>
  <div class="vnbar"><button class="btn sun" data-np="t:${id}">${tx(['Prata på tid','Speak on the clock'])}</button><button class="btn ghost" id="tlkw" aria-pressed="${npKw}">${npKw?tx(['Visa meningarna','Show the sentences']):tx(['Visa bara stödord','Show only keywords'])}</button></div>
  <p class="hint vnhint">${npKw?tx(['Prata fritt från stödorden. Tryck på ett stödord om du fastnar.','Speak freely from the keywords. Tap a keyword if you get stuck.']):tx(['Läs högt två gånger. Byt ut exemplen mot dina egna, och prata sedan från stödorden.','Read aloud twice. Swap the examples for your own, then speak from the keywords.'])}</p>
  <section class="card tl ${npKw?'kw':''}">${row(tx(['Börja','Start']),0,[o.o])}${o.pts.map(p=>`<div class="tlr"><b>${esc(p.k[0])}${p.x?`<em>${tx(['egen faktor','own factor'])}</em>`:''}<small>${esc(p.k[1])}</small></b><div class="tlb">${p.s.map(say).join('')}</div></div>`).join('')}${par?row(tx(['Fråga din partner','Ask your partner']),0,o.q):''}${row(par?tx(['Kom överens om två','Agree on two']):tx(['Avsluta','Finish']),0,[o.c])}</section>
  <button class="btn ghost" data-np="tp:${nx}">${tx(['Nästa ämne','Next topic'])}: ${esc(NP.TA.find(x=>x.id===nx).ti.split('.')[0])}</button>`}
const npPhrHTML=()=>`<div class="tlph">${TL.FR.map(f=>`<section class="card"><h3>${esc(tx([f[0],f[1]]))}</h3>${f[2].map(x=>`<div class="say tls"><div><p>${esc(x[0])}</p><small>${esc(x[1])}</small></div>${spkBtn(x[0],'sm')}</div>`).join('')}</section>`).join('')}</div>`;
function npTalk(id){const t=NP.TA.find(x=>x.id===id);runMock({id:'np_'+id,title:'Tala',mocks:[{id:'np_'+id,lasaA:[],lasaB:[],hora:[],skriva:[],tala:[{n:t.typ==='rad'?1:2,sec:t.typ==='rad'?240:300,kind:t.typ==='rad'?'Berätta och ge råd':'Samtal i par',task:t.task,help:t.help,partner:t.partner,model:TL.T[id]?tlText(TL.T[id]):t.model}]}],parts:['tala']})}
function npSet(n){if(n<=MK.length)return startMock(MK[n-1].id+':skriva');
  runMock({id:'set_'+n,title:'Skriva · set '+n,mocks:[{id:'set'+n,lasaA:[],lasaB:[],hora:[],tala:[],skriva:NPT.filter(t=>t.set===n).map(npTask)}],parts:['skriva']})}
function npLong(part){runMock({id:'long_'+part,title:tx(['Full längd','Full length']),mocks:MK.slice(0,2),parts:part==='hora'?['hora']:['lasaA','lasaB']})}
function npAsk(){sheet(`<div class="row"><h2>${tx(['Frågor till läraren','Questions for the teacher'])}</h2><button class="iconbtn" data-close aria-label="Stäng">${I.x}</button></div><p class="hint" style="margin:0" data-notr>${tx(['Kopiera och skicka som mejl, helst redan i dag.','Copy it and send it as an email, today if you can.'])}</p><textarea class="codebox" id="npat" style="min-height:340px;font-family:inherit;font-size:15px">${esc(NP.ASK)}</textarea><button class="btn block" id="npac">${tx(['Kopiera','Copy'])}</button>`,(p,close)=>{$('[data-close]',p).onclick=close;$('#npac',p).onclick=()=>{const t=$('#npat',p);navigator.clipboard.writeText(t.value).then(()=>toast('Kopierat')).catch(()=>{t.select();toast('Markera och kopiera')})}})}
function npGo(a){const i=a.indexOf(':'),k=i<0?a:a.slice(0,i),v=i<0?'':a.slice(i+1);
  if(k==='tp'){npTopic=v;npKw=false;npSeg='tala';TAB='np';try{sessionStorage.setItem('sfi-tab',TAB);sessionStorage.setItem('sfi-np','tala')}catch(e){};render();$('#view').scrollTop=0;return}
  if(k==='seg'){npTopic=null;npSeg=v;TAB='np';try{sessionStorage.setItem('sfi-tab',TAB);sessionStorage.setItem('sfi-np',v)}catch(e){};render();$('#view').scrollTop=0;return}
  if(k==='vnmix')return vnQuiz('mix');
  if(k==='vn'){TAB='vn';if(v==='verb'||v==='sub'||v==='regler'||v==='tema'||v==='hjalp')vnSeg=v;else if(v){vnSeg='verb';vnP.verb=vnP.sub=+v-1}try{sessionStorage.setItem('sfi-tab',TAB);sessionStorage.setItem('sfi-vn',vnSeg)}catch(e){};render();$('#view').scrollTop=0;return}
  if(k==='w')return openWriter(v);if(k==='set')return npSet(+v);if(k==='d')return npDrill(v);if(k==='struct')return npStruct();if(k==='t')return npTalk(v);
  if(k==='news')return openNews();if(k==='mock')return startMock(v);if(k==='long')return npLong(v);if(k==='fraga')return npAsk();
  if(k==='g'){const s=ALLST.find(x=>x.kind==='gram'&&x.g.id===v);if(s)startStation(s)}}
function bindNP(v){$$('[data-np]',v).forEach(b=>b.onclick=()=>npGo(b.dataset.np));
  $$('[data-npt]',v).forEach(b=>b.onclick=()=>{const n=npS().done,k=b.dataset.npt;if(n[k])delete n[k];else{n[k]=DAY();addXP(10)}save();const st=$('#view').scrollTop;render();$('#view').scrollTop=st})}
const npH=(t,s)=>`<div class="sect" data-notr><h2>${esc(tx(t))}</h2>${s?`<span>${esc(tx(s))}</span>`:''}</div>`;
const NPSEG=[['plan',['Plan','Plan']],['skriva',['Skriva','Writing']],['fel',['Mina fel','My errors']],['tala',['Tala','Speaking']],['hl',['Höra och läsa','Listening and reading']],['kurs',['Kursen på ett kort','Course on one card']]];
function npPlanHTML(){const cur=npDay?NP.DAYS.find(d=>d.d===npDay):npCur()||NP.DAYS[NP.DAYS.length-1],l=npLeft(),td=npToday();
  const facts=[[['När','When'],['Fredag 29 januari 2027. Alla fyra delar samma dag.','Friday 29 January 2027. All four parts on the same day.']],
   [['Tid och plats','Time and place'],['Kommer i kallelsen från rektorn.','Comes in the call-up letter from the principal.']],
   [['Skriva','Writing'],['Två texter, räkna med 90 minuter. Varje text får 0 eller 1.','Two texts, count on 90 minutes. Each text gets 0 or 1.']],
   [['Läsa och Höra','Reading and listening'],['38–39 och 24 frågor på 2024 års prov.','38–39 and 24 questions on the 2024 tests.']],
   [['Tala','Speaking'],['Ge råd i 3–5 minuter. Diskutera i par i ungefär 10.','Give advice for 3–5 minutes. Discuss in pairs for about 10.']],
   [['Poäng','Points'],['Godkänt är minst 6 av 8. Läsa och Höra ger 0 eller 2 var. Skriva och Tala ger 0, 1 eller 2 var. Du måste göra alla fyra delar.','A pass is at least 6 out of 8. Reading and listening give 0 or 2 each. Writing and speaking give 0, 1 or 2 each. You must do all four parts.']],
   [['Inte klart än','Not confirmed yet'],['Ordbok, ordning och tider för Läsa och Höra.','Dictionary, order, and times for reading and listening.']]];
  return `<section class="card npd"><div class="npdh"><div><span class="eyebrow">${esc(npDate(cur.d))}${cur.d===td?` · ${tx(['i dag','today'])}`:''}</span><h2>${esc(tx(cur.ti))}</h2><p>${esc(tx(cur.why))}</p></div><div class="npleft"><b>${Math.max(0,l)}</b><span>${tx(l===1?['dag kvar','day left']:['dagar kvar','days left'])}</span></div></div>
   ${npItemsHTML(cur)}<p class="npok"><b>${tx(['Klart när','Done when'])}:</b> ${esc(tx(cur.done))}. ${cur.d===NPDAY?'':tx([`Totalt ${npMins(cur)} min. Har du bara en halvtimme: gör det viktigaste.`,`${npMins(cur)} min in total. If you only have half an hour, do the most important one.`])}</p></section>
  ${npH(['Varje dag','Every day'],['Grunden som allt annat vilar på','The base for everything else'])}<section class="card npbox">${npBaseHTML()}</section>
  ${(NP.PH||[]).map((ph,pi)=>`${npH(ph[1])}<p class="hint npph">${esc(tx(ph[2]))}</p><div class="npdays">${NP.DAYS.filter(d=>d.d>=ph[0]&&(!NP.PH[pi+1]||d.d<NP.PH[pi+1][0])).map(d=>{const n=npDoneN(d);return `<button class="npday ${d.d===cur.d?'on':''} ${n===d.items.length?'full':''} ${d.d===td?'td':''}" data-npday="${d.d}"><span>${esc(npDate(d.d))}</span><b>${esc(tx(d.ti))}</b><small>${npMins(d)} min · ${n}/${d.items.length}</small></button>`}).join('')}</div>`).join('')}
  ${npH(['Vad som väntar','What you are in for'])}<dl class="card npf">${facts.map(([a,b])=>`<div><dt>${esc(tx(a))}</dt><dd>${esc(tx(b))}</dd></div>`).join('')}</dl>
  <button class="btn ghost" data-np="fraga">${tx(['Mejl med frågor till läraren','Email with questions for the teacher'])}</button>`}
function npSkrivaHTML(){const k=NP.SK.find(x=>x.id===npSk),ex=k.ex&&NPT.find(t=>t.key===k.ex),wr=P.wr||{};
  return `<section class="card nptop"><h2>${tx(['Tre saker ger poängen','Three things earn the point'])}</h2><ol><li>${tx(['<b>Svara på varje punkt.</b> En punkt som saknas kan ge noll, även om svenskan är bra.','<b>Answer every bullet.</b> One missing bullet can mean zero, even if your Swedish is good.'])}</li><li>${tx(['<b>Visa strukturen.</b> Inledning, ett stycke per punkt, avslutning. En tom rad emellan.','<b>Show the structure.</b> Introduction, one paragraph per bullet, ending. A blank line between them.'])}</li><li>${tx(['<b>Säg varför.</b> Varje stycke behöver ett eftersom och ett exempel. Då når du 150–250 ord.','<b>Say why.</b> Every paragraph needs an eftersom and an example. That gets you to 150–250 words.'])}</li></ol></section>
  ${npH(['1. Skelettet','1. The skeleton'],['Välj texttyp','Choose the text type'])}
  <div class="seg npseg2" role="group">${NP.SK.map(x=>`<button data-npsk="${x.id}" aria-pressed="${x.id===npSk}">${esc(tx(x.ti))}</button>`).join('')}</div>
  <section class="card npbox"><p class="hint" style="margin:0 0 12px">${esc(tx(k.sub))}</p>${npSkelHTML(k)}${ex?`<button class="btn ghost" id="npex" aria-expanded="${npEx}">${npEx?tx(['Dölj exemplet','Hide the example']):tx(['Visa samma skelett i en färdig text','Show the same skeleton in a finished text'])}</button>${npEx?`<div class="npexb"><p class="npts">${esc(ex.task)}</p>${npBulHTML(ex)}${npModelHTML(ex)}</div>`:''}`:''}</section>
  ${npH(['2. Stycket i fyra steg','2. The four-step paragraph'],['Samma recept i varje stycke','The same recipe in every paragraph'])}
  <section class="card npbox"><ol class="npst">${NP.STEP.map(([a,b],i)=>`<li><b>${i+1}. ${esc(tx(a))}</b><p>${esc(b)}</p></li>`).join('')}</ol></section>
  ${npH(['3. Klockan: 45 minuter per text','3. The clock: 45 minutes per text'])}
  <section class="card npbox"><dl class="npck">${NP.CLOCK.map(([a,b])=>`<div><dt>${a} min</dt><dd>${esc(tx(b))}</dd></div>`).join('')}</dl></section>
  ${npH(['4. Fem varv innan du lämnar in','4. Five passes before you hand in'],['Alltid i samma ordning','Always in the same order'])}
  <section class="card npbox"><ol class="nppa">${NP.PASS5.map(([a,b])=>`<li><b>${esc(tx(a))}</b><p>${esc(tx(b))}</p></li>`).join('')}</ol></section>
  ${npH(['5. Öva','5. Practise'],['Skriv för hand om du kan','Write by hand if you can'])}
  ${listHTML([rowHTML({icon:I.bulb,title:tx(['Strukturdrill','Structure drill']),sub:tx(['Vilken punkt saknas? Vilken del är det?','Which bullet is missing? Which part is it?']),attrs:'data-np="struct"'}),...[...new Set(NPT.map(t=>t.set))].map(n=>rowHTML({icon:I.clock,title:tx([`Skrivprov på tid, set ${n}`,`Timed writing test, set ${n}`]),sub:tx(['Två texter, 90 minuter','Two texts, 90 minutes']),attrs:`data-np="set:${n}"`}))])}
  ${npH(['En text i taget','One text at a time'],['Med mall, avprickning och kontroll','With template, checklist and checks'])}
  ${listHTML(NPT.map(t=>rowHTML({icon:(wr[t.key]||{}).done?I.ok:I.pen,color:(wr[t.key]||{}).done?'var(--good)':'',title:t.task.split(/[.?!]/)[0],sub:`Set ${t.set} · ${tx(NP.SK.find(k=>k.id===t.tt).ti)}`,attrs:`data-np="w:${t.key}"`})))}
  ${npH(['Så bedöms texten','How the text is marked'],['Kraven på provet, med enkla ord','The test criteria in plain words'])}<section class="card npbox">${npCritHTML()}</section>`}
function npFelHTML(){const dr=npS().dr;return `<p class="hint" style="margin:0">${tx(['Börja med de två första. De är de vanligaste felen i dina texter.','Start with the first two. They are the most common errors in your texts.'])}</p>${listHTML([...NP.DR.map(g=>[g.id,tx(g.ti),tx(g.sub)]),['mix',tx(['Blandad drill','Mixed drill']),tx(['15 frågor från alla grupper','15 questions from every group'])]].map(([id,a,b])=>rowHTML({icon:id==='mix'?I.bolt:I.pen,title:a,sub:b+(dr[id]?` · ${tx(['senast','last'])} ${dr[id][0]}/${dr[id][1]}`:''),attrs:`data-np="d:${id}"`})))}
  ${npH(['Regeln bakom','The rule behind it'],['Lektioner från kursen','Lessons from the course'])}${listHTML([['modal','Modala hjälpverb och att'],['bisats','Bisats och BIFF-regeln'],['ordf','Ordföljd i huvudsats'],['vpret','Preteritum'],['temp','Tempus'],['adjdef','Bestämd form och adjektiv'],['bind','Bindeord']].map(([g,t])=>rowHTML({icon:I.bulb,title:t,sub:tx(['Regel, exempel och övning','Rule, examples and practice']),attrs:`data-np="g:${g}"`})))}`}
function npTalaHTML(){if(npTopic&&TL.T[npTopic])return npTopicHTML(npTopic);
  const row=t=>rowHTML({icon:t.typ==='rad'?I.mic||I.spk:I.chat,title:t.ti,sub:TL.T[t.id].pts.map(p=>p.k[0]).join(' · '),attrs:`data-np="tp:${t.id}"`});
  return `<section class="card nptop"><h2>${tx(['Prata hellre enkelt än perfekt','Simple and flowing beats perfect'])}</h2><p>${tx(['Lär dig inte ett tal utantill. Om det låter inövat får du en ny fråga. Kan du skelettet och frågorna klarar du vilket ämne som helst.','Don’t memorise a speech. If it sounds rehearsed you get a new question. With the skeleton and the questions you can handle any topic.'])}</p></section>
  ${listHTML([rowHTML({icon:I.verb,title:tx(['Teman, frågor och orden du behöver','Themes, questions and the words you need']),sub:tx(['Tio teman, 100 verb och 120 substantiv','Ten themes, 100 verbs and 120 nouns']),attrs:'data-np="vn:tema"'})])}
  ${npH(['Ge råd: 3–5 minuter ensam','Give advice: 3–5 minutes alone'])}<section class="card npbox"><ol class="npst five">${NP.TSTEP.map(([a,b],i)=>`<li><b>${i+1}. ${esc(tx(a))}</b><p>${esc(b)}</p></li>`).join('')}</ol></section>${listHTML(NP.TA.filter(t=>t.typ==='rad').map(row))}
  ${npH(['Diskutera i par: ungefär 10 minuter','Discuss in pairs: about 10 minutes'],['Fråga, håll med, kom överens','Ask, agree, decide together'])}<section class="card npbox"><dl class="npck">${NP.TPH.map(([a,b])=>`<div><dt>${esc(tx(a))}</dt><dd>${b.map(x=>`<span class="nps">${esc(x)}</span>`).join('')}</dd></div>`).join('')}</dl></section>${listHTML(NP.TA.filter(t=>t.typ==='par').map(row))}
  ${npH(['Fraser till alla ämnen','Phrases for any topic'],['Lär dig dem utantill','Learn these by heart'])}${npPhrHTML()}
  ${npH(['Får du ett annat ämne?','A different topic?'],['Använd punkterna härifrån','Reuse the points from here'])}<section class="card npbox"><dl class="npck">${TL.SIM.map(x=>`<div><dt>${esc(x[0])}</dt><dd>${x[2].split(', ').map(i=>`<button class="nps tlk" data-np="tp:${i}">${esc(NP.TA.find(t=>t.id===i).ti.split('.')[0])}</button>`).join('')}</dd></div>`).join('')}</dl></section>`}
function npHLHTML(){const ul=a=>`<section class="card npbox"><ol class="npli">${a.map(x=>`<li>${esc(tx(x))}</li>`).join('')}</ol></section>`;
  return `${npH(['Höra','Listening'],['20–30 minuter om dagen','20–30 minutes a day'])}${ul(NP.HL.hora)}${listHTML([rowHTML({icon:I.ear,title:tx(['Höra i full längd','Listening, full length']),sub:tx(['24 frågor, som på provet','24 questions, as on the test']),attrs:'data-np="long:hora"'}),rowHTML({icon:I.radio,title:tx(['Nyheter på lätt svenska','News in easy Swedish']),sub:'Klartext, Radio Sweden',attrs:'data-np="news"'})])}
  ${npH(['Läsa','Reading'])}${ul(NP.HL.lasa)}${listHTML([rowHTML({icon:I.book,title:tx(['Läsa, lång version','Reading, long version']),sub:tx(['46 frågor. Provet har 38–39.','46 questions. The test has 38–39.']),attrs:'data-np="long:lasa"'})])}
  ${npH(['Skolverkets egna exempel','Skolverket’s own samples'],['Med ljud, men utan facit','With audio, no answer key'])}<a class="card npa" href="https://www.skolverket.se/prov-och-bedomning/nationella-prov/nationella-prov-pa-papper/gamla-nationella-prov" target="_blank" rel="noopener">${tx(['Öppna exempeluppgifterna. Kurs D: Boka en resa, Hur ofta går de på bio, Hur vill de bo när de blir gamla.','Open the sample tasks. Course D: Boka en resa, Hur ofta går de på bio, Hur vill de bo när de blir gamla.'])}</a>`}
function npKursHTML(){return `${npH(['Grammatiken som syns i en text','The grammar that shows in a text'])}<div class="npgr">${NP.CARD.map(([a,b,r,w])=>`<section class="card"><b>${esc(tx(a))}</b><p>${esc(tx(b))}</p><p class="ok">${I.ok}${esc(r)}</p><p class="no">${I.x}${esc(w)}</p></section>`).join('')}</div>
  ${npH(['Bindeord','Linking words'],['Minst fyra olika per text','At least four different ones per text'])}<section class="card npbox"><dl class="npck">${NP.LINK.map(([a,b])=>`<div><dt>${esc(tx(a))}</dt><dd>${b.map(x=>`<span class="nps">${esc(x)}</span>`).join('')}</dd></div>`).join('')}</dl></section>
  ${npH(['Nio teman, två meningar var','Nine themes, two sentences each'],['Meningar som passar i nästan alla texter','Sentences that fit almost any text'])}<div class="npch">${NP.CH.map(([n,w,s],i)=>`<section class="card"><h3>${i+1}. ${esc(n)}</h3><ul>${w.map(([a,b])=>`<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ul>${s.map(x=>`<div class="say"><p>${esc(x)}</p>${spkBtn(x,'sm')}</div>`).join('')}</section>`).join('')}</div>`}
function vNP(v){v.innerHTML=`<div class="stack npv" data-notr><div class="seg npseg" role="group">${NPSEG.map(([k,t])=>`<button data-npseg="${k}" aria-pressed="${k===npSeg}">${esc(tx(t))}</button>`).join('')}</div>${({plan:npPlanHTML,skriva:npSkrivaHTML,fel:npFelHTML,tala:npTalaHTML,hl:npHLHTML,kurs:npKursHTML}[npSeg]||npPlanHTML)()}</div>`;
  bindNP(v);$$('[data-npseg]',v).forEach(b=>b.onclick=()=>npGo('seg:'+b.dataset.npseg));
  {const b=$('#tlkw',v);if(b)b.onclick=()=>{npKw=!npKw;const s=$('#view').scrollTop;vNP(v);$('#view').scrollTop=s}}$$('.tl.kw .tlr',v).forEach(x=>x.onclick=()=>x.classList.toggle('open'));
  $$('[data-npsk]',v).forEach(b=>b.onclick=()=>{npSk=b.dataset.npsk;npEx=false;const s=$('#view').scrollTop;vNP(v);$('#view').scrollTop=s});
  {const e=$('#npex',v);if(e)e.onclick=()=>{npEx=!npEx;const s=$('#view').scrollTop;vNP(v);$('#view').scrollTop=s}}
  $$('[data-npday]',v).forEach(b=>b.onclick=()=>{npDay=b.dataset.npday;vNP(v);$('#view').scrollTop=0})}

/* ---------- verbs and nouns (tab vn): rules, 100 verbs, 120 nouns, themes. Data: tools/vn/content.py ---------- */
const VN=D.VN||{V:[],N:[],TH:[],VT:[]};
let vnSeg='regler',vnP={verb:0,sub:0},vnHide=false;try{vnSeg=sessionStorage.getItem('sfi-vn')||'regler'}catch(e){}
function vnS(){const n=P.vn=P.vn||{};n.r=n.r||{};n.l=n.l||'en';return n}
const te=a=>(Array.isArray(a)?a[vnS().l==='sv'?0:1]:(a||'')).replace(/(^|[\s(])-(?=[a-zåäö])/g,'$1\u2011'); // explanations: English unless switched
const vnSeq=(a,l)=>`<button class="spk sm" data-seq="${esc(a.filter(x=>x&&x!=='—').join('|'))}" aria-label="${esc(tx(['Lyssna på','Listen to']))} ${esc(l)}">${I.spk}</button>`;
/* play a word's forms one after another from the recordings; the browser voice reads what is missing */
function vnPlay(b){const L=b.dataset.seq.split('|');stopSpeak();if(L.some(t=>!voicesFor(svOnly(t)).length))return ttsSpeak(L.join(', '));
  let vs=voicesFor(L[0]).filter(v=>L.every(t=>voicesFor(t).includes(v)));const v=vs.length?vs[VI++%vs.length]:null;let i=0;b.classList.add('playing');
  const nx=()=>{if(i>=L.length){b.classList.remove('playing');return}const t=L[i++],a=CLIP=new Audio(audBase()+'/audio/v/'+(v||voicesFor(t)[0])+'/'+fnv(t)+'.mp3');a.playbackRate=spd();
    a.onended=()=>{if(CLIP===a)setTimeout(()=>{if(CLIP===a)nx()},180)};a.onerror=()=>{if(CLIP===a){b.classList.remove('playing');ttsSpeak(L.join(', '))}};a.play().catch(()=>{})};nx()}
const vnEnd=(f,g,k)=>{if(f==='—')return '<i class="vnno">—</i>';if(g==='4')return `<b class="irr">${esc(f)}</b>`;
  const m=f.match(k===0?/^(.*?)(ar|er|r)( sig)?$/:k===1?/^(.*?)(ade|dde|de|te)( sig)?$/:/^(.*?)(at|tt|t)( sig)?$/);return m?`${esc(m[1])}<b>${m[2]}</b>${esc(m[3]||'')}`:esc(f)};
const vnScore=k=>{const x=vnS().r[k];return x?`${tx(['senast','last'])} ${x[0]}/${x[1]}`:''};
const vnDone=k=>{const x=vnS().r[k];return !!x&&x[0]/Math.max(1,x[1])>=.8};
const vnChips=(k,names)=>`<div class="vnch" role="group">${names.map((n,i)=>`<button data-vnp="${k}:${i}" aria-pressed="${vnP[k]===i}" class="${vnDone(k[0]+i)?'ok':''}"><b>${i+1}</b>${esc(tx(n))}${vnDone(k[0]+i)?I.ok:''}</button>`).join('')}</div>`;
const vnBar=(k,i,n)=>`<div class="vnbar"><button class="btn sun" data-vnq="${k}:${i}">${tx(['Öva paketet','Practise this pack'])}</button><button class="btn ghost" data-vnq="mix">${tx(['Öva blandat','Practise mixed'])}</button><button class="btn ghost" id="vnhide" aria-pressed="${vnHide}">${vnHide?tx(['Visa formerna','Show the forms']):tx(['Dölj formerna','Hide the forms'])}</button><span>${n}${vnScore(k[0]+i)?' · '+vnScore(k[0]+i):''}</span></div>`;
function vnVerbHTML(){const i=vnP.verb,L=VN.V[i];
  return `${vnChips('verb',VN.VT)}${vnBar('verb',i,tx(['10 verb','10 verbs']))}<p class="hint vnhint">${vnHide?tx(['Säg formerna högt. Tryck sedan på raden för att kolla.','Say the forms aloud. Then tap the row to check.']):tx(['Blått är ändelsen i grupp 1–3. Rött är grupp 4: de formerna måste du lära dig.','Blue is the ending in groups 1–3. Red is group 4: those forms you have to learn.'])}</p>
  <section class="card vnt vv ${vnHide?'hid':''}"><div class="vnr vnh"><span></span><span>Infinitiv</span><span>Presens</span><span>Preteritum</span><span>Supinum</span><span>${tx(['Grupp','Group'])}</span></div>
  ${L.map(v=>`<div class="vnr">${vnSeq(v.slice(0,4),v[0])}<span class="w"><b>${esc(v[0])}</b><small>${esc(v[5])}</small></span>${[0,1,2].map(k=>`<span class="f" data-l="${['Presens','Preteritum','Supinum'][k]}">${vnEnd(v[k+1],v[4],k)}</span>`).join('')}<span class="g">${v[4]}</span><p>${esc(v[6])} <i>${esc(v[7])}</i></p></div>`).join('')}</section>`}
function vnSubHTML(){const i=vnP.sub,L=VN.N[i];
  return `${vnChips('sub',VN.TH.map(t=>t.ti))}${vnBar('sub',i,tx(['12 substantiv','12 nouns']))}<p class="hint vnhint">${vnHide?tx(['Säg en eller ett och plural högt. Tryck sedan på raden för att kolla.','Say en or ett and the plural aloud. Then tap the row to check.']):tx(['Lär dig alltid en eller ett tillsammans med ordet. — betyder att formen nästan aldrig används.','Always learn en or ett together with the word. — means the form is almost never used.'])}</p>
  <section class="card vnt nn ${vnHide?'hid':''}"><div class="vnr vnh"><span></span><span>${tx(['Ordet','The word'])}</span><span>${tx(['Bestämd form','The …'])}</span><span>Plural</span><span>${tx(['Bestämd plural','The … (plural)'])}</span></div>
  ${L.map(n=>`<div class="vnr">${vnSeq([n[0]==='—'?n[1]:n[0]+' '+n[1],...n.slice(2,5)].filter((x,j,a)=>a.indexOf(x)===j),n[1])}<span class="w"><b><em class="g-${n[0]==='ett'?'ett':'en'}">${n[0]==='—'?'':n[0]}</em> ${esc(n[1])}</b><small>${esc(n[5])}</small></span>${[2,3,4].map(k=>`<span class="f" data-l="${esc(tx([['Bestämd','The …'],['Plural','Plural'],['Best. plural','The … (pl.)']][k-2]))}">${n[k]==='—'?'<i class="vnno">—</i>':esc(n[k])}</span>`).join('')}</div>`).join('')}</section>`}
function vnTemaHTML(){return `<section class="card nptop"><h2>${te(['Det här brukar provet handla om','This is what the test tends to be about'])}</h2><p>${te(['Provets rapporter nämner utbildning, arbete, boende, familj och vänner, fritid, köp, trafik, kultur, miljö och ekonomi. Frågorna här är våra egna exempel på de områdena, inte riktiga provfrågor.','The test reports name education, work, housing, family and friends, free time, shopping, traffic, culture, environment and money. The questions here are our own examples for those areas, not real test questions.'])}</p></section>
  <div class="vnth">${VN.TH.map((t,i)=>`<section class="card"><h3>${i+1}. ${esc(tx(t.ti))}</h3><ul>${t.q.map(q=>`<li><div class="say"><b>${esc(q[0])}</b>${spkBtn(q[0],'sm')}</div><small>${esc(q[1])}</small></li>`).join('')}</ul><details><summary>${tx(['Exempelsvar på en av frågorna','Sample answer to one of them'])}</summary><div class="say"><p>${esc(t.sv)}</p>${spkBtn(t.sv,'sm')}</div><p class="muted small">${esc(t.en)}</p></details><button class="linkbtn" data-vnp="sub:${i}">${tx(['Substantiven till temat','The nouns for this theme'])}</button></section>`).join('')}</div>`}
function vnRegHTML(){const l=vnS().l,ex=a=>`<div class="say vnex"><p><b>${esc(a[0])}</b> <i>${esc(a[1])}</i></p>${spkBtn(a[0],'sm')}</div>`;
  return `<div class="vnlang"><span>${te(['Förklaringar på','Explanations in'])}</span><div class="seg"><button data-vnl="en" aria-pressed="${l==='en'}">English</button><button data-vnl="sv" aria-pressed="${l==='sv'}">Svenska</button></div></div>
  ${`<div class="sect"><h2>${te(['1. De fyra formerna','1. The four forms'])}</h2></div>`}
  <section class="card vnline"><div><small>infinitiv</small><b>springa</b><i>run</i></div><div><small>presens</small><b>springer</b><i>run, am running</i></div><div><small>preteritum</small><b>sprang</b><i>ran</i></div><div><small>supinum</small><b><em>har</em> sprungit</b><i>have run</i></div></section>
  <div class="vnfo">${VN.FORMS.map(f=>`<section class="card k-${f[0]}"><h3>${f[1]} <span>${esc(f[2])}</span></h3><p>${esc(te(f[3]))}</p><dl><div><dt>${te(['Så ser den ut','What it looks like'])}</dt><dd>${esc(te(f[4]))}</dd></div><div><dt>${te(['Kommer efter','Look for'])}</dt><dd class="cue">${f[5][0].split(', ').map(x=>`<span>${esc(x)}</span>`).join('')}</dd></div><div><dt>${te(['Testa på engelska','Test it in English'])}</dt><dd>${esc(te(f[6]))}</dd></div></dl>${f[7].map(ex).join('')}</section>`).join('')}</div>
  ${listHTML([rowHTML({icon:I.bolt,title:tx(['Vilken form?','Which form?']),sub:tx(['14 meningar. Hitta ordet som avgör.','14 sentences. Find the word that decides.'])+(vnScore('form')?' · '+vnScore('form'):''),attrs:'data-vnq="form"'})])}
  <div class="sect"><h2>${te(['2. Räkna ut en form du inte kan','2. Work out a form you don’t know'])}</h2><span>${te(['Titta på presens','Look at the present form'])}</span></div>
  <section class="card vnt vg"><div class="vnr vnh"><span>${te(['Om …','If …'])}</span><span>Presens</span><span>Preteritum</span><span>Supinum</span></div>${VN.GR.map(g=>`<div class="vnr"><span class="w"><b>${esc(te(g[1]))}</b><small>${te(['Grupp','Group'])} ${g[0]}</small></span>${g[5].map((x,k)=>`<span class="f" data-l="${['Presens','Preteritum','Supinum'][k]}">${vnEnd(x,g[0],k)}</span>`).join('')}<p>${esc(te(g[6]))}</p></div>`).join('')}</section>
  <section class="card npbox"><h3>${te(['Mönster i grupp 4','Patterns in group 4'])}</h3><dl class="npck">${VN.PAT.map(a=>`<div><dt>${a[0]}</dt><dd>${a[1].map(x=>`<span class="nps">${esc(x)}</span>`).join('')}<span class="muted">${esc(a[2])}</span></dd></div>`).join('')}</dl></section>
  ${listHTML([rowHTML({icon:I.verb,title:tx(['Räkna ut formen','Work out the form']),sub:tx(['12 verb som inte finns i listan. Använd regeln.','12 verbs that are not in the list. Use the rule.'])+(vnScore('regel')?' · '+vnScore('regel'):''),attrs:'data-vnq="regel"'})])}
  <div class="sect"><h2>${te(['3. Substantiv','3. Nouns'])}</h2></div>
  <div class="vnfo">${VN.NR.map(([t,d,rows])=>`<section class="card"><h3>${esc(te(t))}</h3><p>${esc(te(d))}</p><dl>${rows.map(([g,w,e,x])=>`<div><dt><em class="g-${g}">${g}</em></dt><dd><b>${esc(te(w))}</b><br>${esc(e)}${x?`<br><span class="muted">${te(['Undantag','Exceptions'])}: ${esc(x)}</span>`:''}</dd></div>`).join('')}</dl></section>`).join('')}
  ${VN.DF.map(([t,d,rows])=>`<section class="card"><h3>${esc(te(t))}</h3><p>${esc(te(d))}</p><dl>${rows.map(([a,b,c])=>`<div><dt>${esc(a)}</dt><dd><b>${esc(b)}</b><br>${esc(c)}</dd></div>`).join('')}</dl></section>`).join('')}</div>
  <section class="card npbox"><h3>${te(['Fem sätt att göra plural','Five ways to make a plural'])}</h3><dl class="npck">${VN.PL.map(([e,w,x,n])=>`<div><dt>${e==='—'?te(['ingen ändelse','no ending']):e}</dt><dd class="blk"><b>${esc(te(w))}</b><span>${esc(x)}</span><span class="muted">${esc(te(n))}</span></dd></div>`).join('')}</dl></section>`}
function vnHjHTML(){const ex=x=>`<p>${esc(x)}</p>`,sec=(a,b)=>`<div class="sect"><h2>${tx(a)}</h2>${b?`<span>${tx(b)}</span>`:''}</div>`;
  const f=(x,l,c='')=>`<span class="f ${c}" data-l="${esc(tx(l))}">${x==='–'?'<i class="vnno">–</i>':esc(x.replace(' *',''))}</span>`;
  const head=a=>`<div class="vnr vnh"><span></span>${a.map(x=>`<span>${esc(tx(x))}</span>`).join('')}</div>`,EN_=['Engelska','English'],NU=['Nu','Now'],IN=['Inte','Not'],DA=['Dåtid','Past'],SV=['Svenska','Swedish'];
  const w=(en,sv)=>`<span class="w"><b>${esc(sv)}</b><small>${esc(en)}</small></span>`,say=(a,x)=>vnSeq([...a.filter(y=>y!=='–').map(y=>y.replace(' *','')),x],a[0]);
  return `<section class="card nptop"><h2>${tx(['Jag ska, jag måste, jag borde','I will, I must, I should'])}</h2><p>${tx(['Välj en början och lägg till huvudverbet i grundform: Jag ska ringa. Jag måste ringa. Formen är samma för alla personer.','Pick a start and add the main verb in its base form: Jag ska ringa. Jag måste ringa. The form is the same for every person.'])}</p></section>
  ${listHTML([rowHTML({icon:I.bolt,title:tx(['Öva hjälpverben','Practise the helper verbs']),sub:tx(['15 meningar från engelska','15 sentences from English'])+(vnScore('hjalp')?' · '+vnScore('hjalp'):''),attrs:'data-vnq="hjalp"'})])}
  ${sec(['Nu, inte och dåtid','Now, not and past'])}<section class="card vnt hv">${head([NU,IN,DA])}${VN.HA.map(a=>`<div class="vnr">${say(a.slice(1,4),a[4])}${w(a[0],a[1])}${f(a[2],IN)}${f(a[3],DA)}${ex(a[4])}</div>`).join('')}</section>
  ${sec(['Jag borde ha, jag kunde ha','I should have, I could have'],['+ formen på -t','+ the -t form'])}<section class="card vnt hv h2">${head([SV,IN])}${VN.HB.map(a=>`<div class="vnr">${say(a.slice(1,3),a[3])}${w(a[0],a[1])}${f(a[2],IN)}${ex(a[3])}</div>`).join('')}</section>
  ${sec(['Oftast, särskilt och andra småord','Usually, especially and other small words'],['Direkt efter första verbet','Right after the first verb'])}<section class="card vnt hv h1">${VN.HC.map(a=>`<div class="vnr">${say([a[1]],a[2])}${w(a[0],a[1])}${ex(a[2])}</div>`).join('')}</section>
  ${sec(['Kom ihåg','Remember'])}<section class="card npbox"><ol class="npli">${VN.HR.map(a=>`<li>${esc(tx(a[0]))}<br><b>${esc(a[1])}</b></li>`).join('')}</ol></section>`}
const VNSEG=[['regler',['Reglerna','The rules']],['hjalp',['Hjälpverb','Helper verbs']],['verb',['100 verb','100 verbs']],['sub',['120 substantiv','120 nouns']],['tema',['Teman och frågor','Themes and questions']]];
function vVN(v){v.innerHTML=`<div class="stack npv vn" data-notr><div class="seg npseg" role="group">${VNSEG.map(([k,t])=>`<button data-vns="${k}" aria-pressed="${k===vnSeg}">${esc(tx(t))}</button>`).join('')}</div>${({regler:vnRegHTML,hjalp:vnHjHTML,verb:vnVerbHTML,sub:vnSubHTML,tema:vnTemaHTML}[vnSeg]||vnRegHTML)()}</div>`;
  const again=top=>{const y=$('#view').scrollTop;vVN(v);$('#view').scrollTop=top?0:y};
  const seg=k=>{vnSeg=k;try{sessionStorage.setItem('sfi-vn',k)}catch(e){}};
  $$('[data-vns]',v).forEach(b=>b.onclick=()=>{seg(b.dataset.vns);again(1)});
  $$('[data-vnl]',v).forEach(b=>b.onclick=()=>{vnS().l=b.dataset.vnl;save();again()});
  $$('[data-vnp]',v).forEach(b=>b.onclick=()=>{const [k,i]=b.dataset.vnp.split(':');const sw=vnSeg!==k;vnP[k]=+i;seg(k);again(sw)});
  $$('[data-vnq]',v).forEach(b=>b.onclick=()=>vnQuiz(...b.dataset.vnq.split(':')));
  $$('[data-seq]',v).forEach(b=>b.onclick=e=>{e.stopPropagation();vnPlay(b)});
  const h=$('#vnhide',v);if(h)h.onclick=()=>{vnHide=!vnHide;again()};
  $$('.vnt.hid .vnr:not(.vnh)',v).forEach(x=>x.onclick=()=>x.classList.toggle('open'))}
function vnQuiz(k,i){i=+i||0;let qs=[],ti='',id=k;const ty=(prompt,ans,fb,acc)=>({type:'type',label:'',prompt,ans,acc:acc||[ans],exact:true,fb});
  if(k==='hjalp'){ti=tx(['Hjälpverb','Helper verbs']);qs=shuffle(VN.HQ).map(([e,q,a,o,f])=>mcq({label:'',prompt:`${q} (${e})`,opts:shuffle(o),ans:a,fb:te(f)}))}
  else if(k==='form'){ti=tx(['Vilken form?','Which form?']);qs=shuffle(VN.FQ).map(([q,a,o,f])=>mcq({label:'',prompt:q,opts:shuffle(o),ans:a,fb:te(f)}))}
  else if(k==='regel'){ti=tx(['Räkna ut formen','Work out the form']);const why=g=>{const r=VN.GR.find(x=>x[0]===g);return `${te(['Grupp','Group'])} ${g}: ${te(r[1])}. ${te(['Då blir det','Then it is'])} ${r[3]}, ${r[4]}.`};
    qs=shuffle(VN.GQ).slice(0,12).map(([p,d,s,g,en],j)=>j%3===2?ty(`${p} (${en}) → har ___`,s,why(g)):ty(`${p} (${en}) → ${tx(['i går','yesterday'])} ___`,d,why(g)))}
  else{const all=VN.V.flat(),alln=VN.N.flat();
    const vq=v=>{const fb=v.slice(0,4).filter(x=>x!=='—').join(', '),o=shuffle(all.filter(x=>x!==v&&x[5]!==v[5]&&x[5].split(/[;,(]/)[0].trim()!==v[5].split(/[;,(]/)[0].trim())).slice(0,3);
      const f=v[3]!=='—'&&Math.random()<.5?ty(`${v[0]} (${v[5]}) → har ___`,v[3],fb):ty(`${v[0]} (${v[5]}) → ${tx(['i går','yesterday'])} ___`,v[2],fb,v[0]==='säga'?['sa','sade']:v[0]==='betala'?['betalade','betalte']:null);
      if(v[0]==='ge'&&f.ans==='gett')f.acc=['gett','givit'];if(v[0]==='betala'&&f.ans==='betalat')f.acc=['betalat','betalt'];if(v[0]==='växa'&&f.ans==='vuxit')f.acc=['vuxit','växt'];
      return [mcq({label:'',prompt:v[5],opts:shuffle([v[0],...o.map(x=>x[0])]),ans:v[0],fb}),f]};
    const sq=n=>{const w=n[0]==='—'?n[1]:n[0]+' '+n[1],fb=[w,...n.slice(2,5)].filter(x=>x!=='—').join(', '),o=shuffle(alln.filter(x=>x!==n&&x[5]!==n[5])).slice(0,3);
      const a=mcq({label:'',prompt:n[5],opts:shuffle([n[1],...o.map(x=>x[1])]),ans:n[1],fb});if(n[0]==='—')return [a];
      return [a,n[3]!=='—'&&Math.random()<.6?ty(`${w} → ${tx(['två','two'])} ___`,n[3],fb):mcq({label:'',prompt:`___ ${n[1]}`,opts:['en','ett'],ans:n[0],two:true,fb})]};
    if(k==='mix'){ti=tx(['Blandat från dina svagaste paket','Mixed from your weakest packs']);
      /* the three weakest opened packs of each kind; packs never practised come after them */
      const weak=t=>[...Array(10).keys()].map(j=>{const x=vnS().r[t+j];return [x?x[0]/Math.max(1,x[1]):2+Math.random(),j]}).sort((a,b)=>a[0]-b[0]).slice(0,3).map(a=>a[1]);
      const one=a=>a[a.length-1];qs=shuffle([...shuffle(weak('v').flatMap(j=>VN.V[j])).slice(0,10).map(v=>one(vq(v))),...shuffle(weak('s').flatMap(j=>VN.N[j])).slice(0,10).map(n=>one(sq(n)))])}
    else if(k==='verb'){id='v'+i;ti=tx(VN.VT[i])+' · verb';qs=shuffle(VN.V[i].flatMap(vq))}
    else{id='s'+i;ti=tx(VN.TH[i].ti)+' · '+tx(['substantiv','nouns']);qs=shuffle(VN.N[i].flatMap(sq))}}
  runSession({title:ti,lc:'var(--accent)',qs,vn:id})}

/* ---------- interface language: Swedish (default) or English ----------
   Learning content (words, sentences, texts, exam items, grammar names) always stays Swedish.
   Only the interface around it is translated. */
const EN={"Verb och ord":"Verbs and words","Verb och substantiv":"Verbs and nouns","Reglerna och orden som räcker långt":"The rules and the words that go a long way","Regler, 100 verb och 120 substantiv":"Rules, 100 verbs and 120 nouns","Provet 29/1":"The test 29/1","Provet 29 januari":"The test, 29 January","Nationella provet, sfi kurs D":"National test, SFI course D","Starta 45 minuter":"Start 45 minutes","Bedöm din text":"Mark your text","Åtta krav på provet":"Eight criteria on the test","Kopiera för bedömning i Claude":"Copy for marking in Claude","Kopiera texten för bedömning i Claude":"Copy the text for marking in Claude","Rubrik först":"Headline first","Signatur sist":"Signature last","En kort mening med din åsikt. Ingen hälsning i en insändare.":"One short sentence with your opinion. No greeting in a letter to the editor.","Grundform efter hjälpverb och att":"Base form after helper verbs and att","En eller ett":"En or ett","Peka på stycket som svarar på varje punkt innan du bockar av.":"Point at the paragraph that answers each bullet before you tick it.","Sikta på 150–250 ord.":"Aim for 150–250 words.","Alla fyra delar görs samma dag den 29 januari. Provet väger tungt, men läraren gör en helhetsbedömning av dina kunskaper.":"All four parts are done on the same day, 29 January. The test counts heavily, but the teacher makes an overall assessment.","Öva den del som är svagast och gör sedan om den.":"Practise your weakest part, then do it again.","Idag":"Today","Plugga":"Study","Utforska":"Explore","Framsteg":"Progress","Sök":"Search","Ditt namn":"Your name","Dagens lektion":"Today's lesson","Starta lektion":"Start lesson","Mina fel":"My mistakes","Provträning":"Practice test","Övningsprov":"Practice exam","Lätt svenska i dag":"Easy Swedish today","Nya ord väntar":"New words waiting","Inga fel just nu":"No mistakes right now","Din plan idag":"Your plan today","Ändra mål":"Change goal","Klart":"Done","Dagens pass är klart. Snyggt jobbat!":"Today's session is done. Nice work!","Lite fakta varje dag, testa dig när du vill":"A few facts a day, test yourself when you like","Följ kursboken, lektion för lektion":"Follow the coursebook, lesson by lesson","Ord, meningar, verb och hörförståelse":"Words, sentences, verbs and listening","Förbered dig för nationella provet":"Get ready for the national test","Alla ord och meningar i kursen":"All the words and sentences in the course","Din vecka, dina märken och hur redo du är":"Your week, your badges and how ready you are","Den här veckan":"This week","senaste 7 dagarna":"last 7 days","Ord som sitter":"Words you know","Studietid":"Study time","Tiden räknas när du övar, läser eller lyssnar i appen.":"Time counts while you practise, read or listen in the app.","Ditt förnamn":"Your first name","Vad heter du?":"What's your name?","Tre snabba frågor, sedan är appen anpassad efter dig.":"Three quick questions, then the app is set up for you.","Sverige i fokus":"Sweden in focus","Sök i ordboken (/)":"Search the dictionary (/)","Studietid i dag":"Study time today",
 "Dagens fakta":"Today's facts",
 "Lär dig fakta om Sverige":"Learn facts about Sweden",
 "Repetition":"Review",
 "Rätt":"Right",
 "Nu vet du":"Now you know",
 "Läs, lyssna och gå vidare. Inga frågor nu.":"Read, listen and move on. No questions now.",
 "Jag har läst":"I have read it",
 "Klart för i dag":"Done for today",
 "Lär mig en till":"Teach me one more",
 "Alla fakta och test":"All facts and tests",
 "Bra att veta":"Good to know", "Försök igen":"Try again", "Läs dagens fakta igen":"Read today's facts again", "Testa dig under Sverige":"Test yourself under Sverige",
 "Sverige":"Sweden",
 "Sverige i fokus":"Sweden in focus",
 "Lär dig lite varje dag. Testa bara det du har läst.":"Learn a little every day. Only test what you have read.",
 "Lärda fakta":"Facts learned",
 "Testa det jag har lärt mig":"Test what I have learned",
 "Provträning · 25 frågor":"Practice test · 25 questions from everything",
 "Läs några fakta först, så kan du testa dig.":"Read a few facts first, then you can test yourself.",
 "Nya fakta per dag":"New facts per day",
 "Sök bland fakta":"Search the facts",
 "Visa engelska":"Show English",
 "Dölj engelska":"Hide English",
 "Lärd":"Learned",
 "Inte läst än":"Not read yet",
 "Testet tar frågor från hela temat.":"The test uses questions from the whole theme.",
 "Testa temat":"Test the theme",
 "Testa det du har lärt dig":"Test what you have learned",
 "Fakta att lära sig och test, under Sverige":"Facts to learn and tests, under Sweden",
 "Du har läst alla fakta!":"You have read all the facts!",
 "Nytt ord. Lyssna och läs. Inget att svara på.":"New word. Listen and read. Nothing to answer.",
 "Tryck på högtalaren för att höra ordet igen. Gå vidare med Jag har koll.":"Tap the speaker to hear the word again. Move on with Got it.",
 "Läs regeln och exemplen. Sedan övar du.":"Read the rule and the examples. Then you practise.",
 "Lyssna på exemplen. Frågorna kommer efter den här sidan.":"Listen to the examples. The questions come after this page.",
 "Läs förklaringen. Inget att svara på.":"Read the explanation. Nothing to answer.",
 "Byt till Svenska för att läsa samma text på svenska.":"Switch to Svenska to read the same text in Swedish.",
 "Läs texten. Lyssna gärna på varje stycke.":"Read the text. Listen to each paragraph if you like.",
 "Läs en gång, lyssna en gång och återberätta sedan med egna ord.":"Read once, listen once, then retell it in your own words.",
 "Lyssna och säg meningen högt.":"Listen and say the sentence aloud.",
 "Det här är uttalsövning. Du får inga poäng, säg bara meningen ett par gånger.":"This is pronunciation practice. No points, just say the sentence a couple of times.",
 "Lyssna. Välj sedan vad du hörde.":"Listen. Then choose what you heard.",
 "Ljudet spelas automatiskt. Mellanslag spelar igen. Välj med 1 till 4.":"The audio plays automatically. Space plays it again. Choose with 1 to 4.",
 "Välj rätt alternativ.":"Choose the right option.",
 "Välj rätt svar.":"Choose the right answer.",
 "Välj med musen eller med 1 till 4. Enter kontrollerar.":"Choose with the mouse or with 1 to 4. Enter checks.",
 "Lyssna och skriv det du hör.":"Listen and write what you hear.",
 "Ljudet spelas automatiskt. Mellanslag spelar igen. Skriv och tryck Enter.":"The audio plays automatically. Space plays it again. Type and press Enter.",
 "Skriv svaret på svenska.":"Write the answer in Swedish.",
 "Använd å, ä och ö på tangentbordet eller knapparna. Enter kontrollerar.":"Use å, ä and ö on the keyboard or the buttons. Enter checks.",
 "Lyssna och bygg meningen.":"Listen and build the sentence.",
 "Tryck på orden i rätt ordning. Tryck på ett ord i raden för att ta bort det.":"Tap the words in the right order. Tap a word in the line to remove it.",
 "Bygg meningen. Tryck på orden i rätt ordning.":"Build the sentence. Tap the words in the right order.",
 "Tryck på ett ord i raden för att ta bort det. Enter kontrollerar.":"Tap a word in the line to remove it. Enter checks.",
 "Para ihop varje svenskt ord med betydelsen.":"Match each Swedish word with its meaning.",
 "Tryck på ett ord till vänster och sedan på betydelsen till höger.":"Tap a word on the left, then its meaning on the right.",
 "Svara med egna ord, högt eller skriftligt.":"Answer in your own words, aloud or in writing.",
 "Tryck sedan Visa modellsvar och bedöm själv hur det gick.":"Then tap Show model answer and judge how it went.",
 "Läs":"Read",
 "Starta din resa":"Start your journey",
 "Två saker, sedan är appen anpassad efter dig.":"Two things, then the app fits you.",
 "Vilket kapitel läser du nu?":"Which chapter are you studying now?",
 "Spara och börja":"Save and start",
 "Klart! Dagens pass börjar i ditt kapitel.":"Done! Today's session starts in your chapter.",
 "Ingen svensk röst hittades. Lägg till en svensk röst i datorns eller telefonens inställningar för uppläsning.":"No Swedish voice was found. Add a Swedish voice in your computer or phone speech settings.",
 "Nyheter":"News",
 "Skriva":"Writing",
 "Inställningar":"Settings",
 "Kortkommandon":"Keyboard shortcuts",
 "Dagens mål":"Daily goal",
 "Datum för nationella provet":"Date of the national test",
 "Lägg in datumet så räknar appen ut takten":"Add the date and the app works out your pace",
 "Installera":"Install",
 "1–4 välj · Enter kolla · Mellanslag lyssna · Esc stäng":"1–4 choose · Enter check · Space listen · Esc close",
 "Välj ett svar":"Choose an answer",
 "Kolla svaret, fortsätt":"Check the answer, continue", "Försök igen efter fel svar":"Try again after a wrong answer",
 "Lyssna igen, vänd kortet, spela eller pausa":"Listen again, flip the card, play or pause",
 "Igen, Svårt, Bra, Lätt":"Again, Hard, Good, Easy",
 "Stäng lektionen eller rutan":"Close the lesson or the box",
 "Sök i Ordboken":"Search the Dictionary",
 "Välj ett avsnitt till vänster.":"Choose an episode on the left.",
 "Okej":"OK",
 "Dagens pass":"Today's session",
 "Allt klart i dag":"All done today",
 "Repetera":"Review",
 "Lär dig nya ord":"Learn new words",
 "Nästa lektion":"Next lesson",
 "Lyssna på nyheter":"Listen to the news",
 "Klartext eller Radio Sweden på lätt svenska":"Klartext or Radio Sweden in easy Swedish",
 "Två frågor om Sverige":"Two questions about Sweden",
 "Fortsätt":"Continue",
 "Starta dagens pass":"Start today's session",
 "Bra jobbat! Vill du göra mer? Välj en lektion under Kapitel.":"Well done! Want more? Pick a lesson under Chapters.",
 "Kvar till provet":"Until the test",
 "Provdag i dag. Lycka till!":"Test day today. Good luck!",
 "Alla lektioner är klara. Repetera och gör övningsprov.":"All lessons done. Review and take practice tests.",
 "Dagens mål är nått. Snyggt!":"Daily goal reached. Nice!",
 "God morgon!":"Good morning!",
 "Hej igen!":"Hi again!",
 "God kväll!":"Good evening!",
 "Start":"Start",
 "Starta +XP":"Start +XP",
 "Fortsätt +XP":"Continue +XP",
 "Öva igen +XP":"Practise again +XP",
 "Nya ord":"New words",
 "Meningar":"Sentences",
 "Grammatik":"Grammar",
 "Snabbövning":"Quick drill",
 "Läsning":"Reading",
 "Övningsboken":"Workbook",
 "Kapiteltest":"Chapter test",
 "Riktig svenska":"Real Swedish",
 "Lyssna, läs och skriv":"Listen, read and write",
 "Nyheter på lätt svenska":"News in easy Swedish",
 "Sveriges Radio, SVT och 8 Sidor":"Sveriges Radio, SVT and 8 Sidor",
 "Skrivverkstad":"Writing workshop",
 "Mallar, fraser och kontroll av din text":"Templates, phrases and a check of your text",
 "Spel":"Games",
 "Vänd kort och sortera":"Flip and sort cards",
 "Para ihop orden":"Match the words",
 "Bygg meningar":"Build sentences",
 "Diktamen":"Dictation",
 "Verbformer":"Verb forms",
 "60 sekunder":"60 seconds",
 "Hämtar de senaste avsnitten…":"Loading the latest episodes…",
 "Mer på lätt svenska":"More in easy Swedish",
 "Jag har läst eller tittat i dag":"I read or watched today",
 "Redan registrerat i dag":"Already logged today",
 "Bra! +10 XP":"Great! +10 XP",
 "SVT Nyheter på lätt svenska":"SVT News in easy Swedish",
 "Tv-nyheter varje vardag. Titta på ett inslag med textning.":"TV news every weekday. Watch a report with subtitles.",
 "Lättlästa nyheter. Läs en artikel och återberätta den.":"Easy-to-read news. Read an article and retell it.",
 "Klartext på webben":"Klartext online",
 "Korta nyheter med text och ljud, läs och lyssna samtidigt.":"Short news with text and audio: read and listen at the same time.",
 "‹ Alla avsnitt":"‹ All episodes",
 "Din uppgift":"Your task",
 "Lyssna en gång utan att stanna. Vilka nyheter handlar det om?":"Listen once without stopping. What are the news items about?",
 "Lyssna igen och stanna efter varje nyhet. Skriv en mening om den.":"Listen again and pause after each item. Write one sentence about it.",
 "Säg efter: spola tillbaka 5 sekunder och säg meningen högt.":"Repeat after: go back 5 seconds and say the sentence aloud.",
 "Skriv ner tre nya ord och slå upp dem i Ordboken.":"Write down three new words and look them up in the Dictionary.",
 "Klar med avsnittet +15 XP":"Done with the episode +15 XP",
 "Klar · lyssna gärna igen":"Done · feel free to listen again",
 "Det gick inte att hämta nyheterna.":"Could not load the news.",
 "Kontrollera att du har internet och försök igen. Du kan också öppna länkarna nedan.":"Check your internet connection and try again. You can also open the links below.",
 "Skriv en text":"Write a text",
 "Välj en uppgift. Jag kollar längd, stycken, bindeord och ordföljd medan du skriver.":"Pick a task. I check length, paragraphs, linking words and word order as you write.",
 "Informella texter":"Informal texts",
 "Formella texter":"Formal texts",
 "Till en vän":"To a friend",
 "Till myndighet, hyresvärd eller arbetsgivare":"To an authority, landlord or employer",
 "‹ Alla uppgifter":"‹ All tasks",
 "Fraser att använda":"Useful phrases",
 "Kontroll":"Check",
 "Kontrollen är ett stöd och hittar inte alla fel. Läs alltid igenom texten själv.":"The check is a support and does not find every mistake. Always read your text through yourself.",
 "Visa exempeltext":"Show model text",
 "Läs efter att du har skrivit själv":"Read it after writing your own",
 "Klar med texten +20 XP":"Done with the text +20 XP",
 "Spara":"Save",
 "Hälsning i början":"Greeting at the start",
 "Avslutning och hälsningsfras":"Closing and sign-off",
 "Ordföljd: verbet på plats 2":"Word order: verb in second place",
 "Bisats: inte före verbet (BIFF)":"Subordinate clause: inte before the verb (BIFF)",
 "Stor bokstav":"Capital letters",
 "Ton":"Tone",
 "Redo för provet?":"Ready for the test?",
 "Hur långt du har kommit":"How far you have come",
 "Ord":"Words",
 "Läsa":"Reading",
 "Höra":"Listening",
 "Skriva":"Writing",
 "Tala":"Speaking",
 "Samhälle":"Society",
 "Gör ett övningsprov":"Take a practice test",
 "Grönt från 75 %. Läsa och Höra bygger på dina bästa resultat på övningsproven.":"Green from 75%. Reading and Listening use your best practice-test results.",
 "Nya SFI Kompis":"The new SFI Kompis",
 "Ny design och nya sätt att öva.":"New design and new ways to practise.",
 "Kapitelstig":"Chapter path",
 "Riktiga röster":"Real voices",
 "Säkerhetskopia":"Backup",
 "Kör igång":"Let's go",
 "När skriver du nationella provet? (valfritt)":"When do you take the national test? (optional)",
 "Språk i appen":"App language",
 "Menyer och instruktioner. Det du övar på är alltid på svenska.":"Menus and instructions. What you practise is always in Swedish.",
 "Datum för nationella provet":"Date of the national test",
 "Visar en nedräkning och hur många lektioner du behöver göra per dag.":"Shows a countdown and how many lessons you need per day.",
 "Jag läser just nu":"I am currently studying",
 "Nästa lektion tas från det här kapitlet.":"The next lesson comes from this chapter.",
 "Framsteg":"Progress",
 "Spara som fil":"Save as file",
 "Kopiera kod":"Copy code",
 "Återställ":"Restore",
 "Återställ från kod":"Restore from code",
 "Koden är kopierad":"The code is copied",
 "Dina framsteg är återställda":"Your progress is restored",
 "Källor och tack":"Sources and thanks",
 "Dina framsteg sparas bara i den här webbläsaren. Spara en kopia ibland, och särskilt innan du byter telefon.":"Your progress is saved only in this browser. Save a copy now and then, especially before you change phones.",
 "Välj filen eller klistra in koden från din andra telefon. Det ersätter framstegen här.":"Choose the file or paste the code from your other phone. It replaces the progress here.",
 "Dagens pass är klart! +20 XP":"Today's session is done! +20 XP",
 "Två frågor om Sverige varje dag":"Two questions about Sweden every day",
 'Redo för lite svenska?':'Ready for some Swedish?','Märken':'Badges','Nytt märke':'New badge','Ingen fara, vi tar det igen!':'No problem, let\'s try again!','Dagens mening är klar. Ny mening i morgon.':'Today\'s sentence is done. A new one tomorrow.',
 'Ingen fara!':'No problem!','Det här är svårt. Läs svaret högt en gång, så tar vi nästa.':'This one is hard. Read the answer out loud once, then we\'ll take the next one.',
 'Första lektionen':'First lesson','Klara din första lektion':'Finish your first lesson','Sju meningar':'Seven sentences','Öva dagens mening sju dagar':'Practise the sentence of the day seven times',
 '7 dagar i rad':'7 days in a row','Öva sju dagar i rad':'Practise seven days in a row','30 dagar i rad':'30 days in a row','Öva trettio dagar i rad':'Practise thirty days in a row',
 '100 ord':'100 words','Lär dig 100 ord':'Learn 100 words','500 ord':'500 words','Lär dig 500 ord':'Learn 500 words','Verbmästare':'Verb master','Klara alla sex verbformsavsnitt':'Finish all six verb form topics',
 'Första kapitlet':'First chapter','Klara alla lektioner i ett kapitel':'Finish every lesson in a chapter','Hela kursen':'Whole course','Klara alla elva kapitel':'Finish all eleven chapters',
 'Första provet':'First test','Gör ett prov eller övningsprov':'Take a test or practice test','På väg mot G':'On track for G','Minst 75 % på ett helt övningsprov':'At least 75% on a full practice test',
 'Nivå':'Level','Skriv här':'Write here','Skriv bestämd plural':'Write the definite plural','Skriv bestämd form plural':'Write the definite plural',
 'Starkt resultat på kapitel 8–9. Repetera de fel du har kvar i morgon.':'Strong result on chapters 8–9. Review your remaining mistakes tomorrow.',
 'Sikta på minst 16 av 20. Fel på presens particip: läs lektionen om -nde/-ende. Fel på tempus: öva tidslinjen före nu, nu, efter nu och före då, då, efter då.':'Aim for at least 16 of 20. Mistakes with present participles: read the lesson on -nde/-ende. Mistakes with tenses: practise the timeline before now, now, after now and before then, then, after then.',
 'Guidens mål är minst 16 av 20. Fel på substantiv eller adjektiv: repetera lektion 1–5. Fel på satt/suttit eller lade/låg: öva lektion 7. Svårt med ordföljd: lektion 15–16.':'The guide\'s target is at least 16 of 20. Mistakes with nouns or adjectives: review lessons 1–5. Mistakes with satt/suttit or lade/låg: practise lesson 7. Word order difficult: lessons 15–16.',
 '34–40: god återgivning. Förklara varför svaren fungerar och träna flyt.':'34–40: good command. Explain why the answers work and practise fluency.',
 '26–33: gå tillbaka till den svaga lektionen och gör om just de frågorna i morgon.':'26–33: go back to the weak lesson and redo those questions tomorrow.',
 'Under 26: öva ett grammatikområde i taget med kortare meningar och gör sedan om provet.':'Under 26: practise one grammar area at a time with shorter sentences, then retake the test.',
 // navigation and shell
 'Hem':'Home','Kapitel':'Chapters','Öva':'Practise','Prov':'Tests','Ordbok':'Dictionary','Tillbaka':'Back','Inställningar':'Settings','Huvudmeny':'Main menu','Stäng':'Close','Lyssna':'Listen',
 'Ladda ner appen':'Get the app','Appen':'App','Lägg till på hemskärmen':'Add to Home Screen','Lägg till':'Add','Okej':'OK','Sparas på den här enheten':'Saved on this device','Synkas mellan dina enheter':'Synced across your devices',
 'SFI Kompis finns nu på din hemskärm':'SFI Kompis is now on your home screen',
 // home
 "SFI Kompis är ett privat studieprojekt. Appen hjälper dig att öva på kursens teman, ord och grammatik, kapitel för kapitel, och på Sverige i fokus inför medborgarskapsprovet.":"SFI Kompis is a private study project. It helps you practise the course's themes, vocabulary and grammar, chapter by chapter, and Sverige i fokus for the citizenship test.","Appen är ett komplement till kursboken och lektionerna. Den ersätter inte kursmaterialet. Läs texterna och gör uppgifterna i boken som vanligt.":"The app complements the coursebook and lessons. It doesn't replace the course material. Read the texts and do the tasks in the book as usual.","SFI Kompis är inte kopplad till din skola, till kursbokens förlag eller till Skolverket.":"SFI Kompis is not affiliated with your school, the coursebook's publisher or Skolverket.","Övningsproven är nyskrivna och följer bara upplägget i det nationella provet. Frågorna om Sverige i fokus bygger på utbildningsmaterialet från UHR och Skolverket (2026), men de är inte provets riktiga frågor.":"The practice exams are newly written and only follow the format of the national test. The Sverige i fokus questions are based on the study material from UHR and Skolverket (2026), but they are not the real test questions.","Appen kan innehålla fel. Hittar du något som inte stämmer, säg gärna till.":"The app may contain mistakes. If you find something that's wrong, please say so.","Dina framsteg sparas bara på din telefon. Appen har inga konton och samlar inte in några uppgifter om dig.":"Your progress is saved only on your phone. The app has no accounts and collects no information about you.","Om SFI Kompis":"About SFI Kompis","Om appen":"About the app","Stäng":"Close",
 'Nästa fråga':'Next question','Nya frågor i morgon':'New questions tomorrow','Två frågor om Sverige varje dag':'Two questions about Sweden every day','Rätt!':'Correct!','Nu vet du det.':'Now you know.','Alla frågor':'All questions','Sverige i fokus · alla frågor':'Sverige i fokus · all questions',
 'Visste du?':'Did you know?','Öva 10 frågor':'Practise 10 questions','Ny fråga i morgon':'New question tomorrow','Fråga om Sverige':'Question about Sweden','Dölj engelska':'Hide English','Medborgarskapsprovet':'Citizenship test','Snabbquiz':'Quick quiz','10 frågor om Sverige, med förklaring':'10 questions about Sweden, with explanations','Provträning':'Test practice','Alla 100 frågor':'All 100 questions','Hela materialet, kapitel för kapitel':'The whole material, chapter by chapter','Öva ett kapitel':'Practise a chapter','13 kapitel i Sverige i fokus':'13 chapters in Sverige i fokus','Samhällskunnig':'Society expert','Svara rätt på 50 frågor om Sverige':'Answer 50 questions about Sweden correctly','Klar i dag':'Done today','Bygger på Sverige i fokus, utbildningsmaterial till medborgarskapsprov (UHR och Skolverket, 2026). Frågorna är övningsfrågor, inte provets riktiga frågor.':'Based on Sverige i fokus, the official study material for the citizenship test (UHR and Skolverket, 2026). These are practice questions, not the real test questions.','Medborgarskapsprov · övning':'Citizenship test · practice','Sverige i fokus · alla 100':'Sverige i fokus · all 100',
 'God morgon':'Good morning','Hej igen':'Hello again','God kväll':'Good evening','Fortsätt':'Continue','Kör':'Go','Dagens mening':'Sentence of the day','Visa översättning':'Show translation','Dölj översättning':'Hide translation',
 'Öva meningen':'Practise it','Öva igen':'Practise again','Klar i dag':'Done today','Repetera':'Review','Dagens repetition':'Daily review','Inget väntar, du får nya ord':'Nothing due, you get new words','Mina fel':'My mistakes',
 'Inga fel just nu':'No mistakes right now','Din vecka':'Your week','I dag':'Today','Dagar i rad':'Days in a row','Total XP':'Total XP',
 'mån':'Mon','tis':'Tue','ons':'Wed','tor':'Thu','fre':'Fri','lör':'Sat','sön':'Sun',
 // chapters
 'Del 1':'Part 1','Del 2':'Part 2','Del 3':'Part 3','Kapiteltest':'Chapter test','Blandat test för hela kapitlet':'Mixed test for the whole chapter','Repetition':'Revision',
 'Bostad':'Housing','Sjukvård och hälsa':'Healthcare and health','Fritid och resor':'Leisure and travel','Skola och utbildning':'School and education','Pengar och ekonomi':'Money and finances','Miljö':'Environment',
 'Arbete':'Work','Språkinlärning':'Language learning','Familj och relationer':'Family and relationships','Grammatik och kärnord, kapitel 1–3':'Grammar and core words, chapters 1–3','Grammatik och kärnord, kapitel 4–7':'Grammar and core words, chapters 4–7',
 'Grammatik':'Grammar','Läsning':'Reading','Skriv':'Writing','Tala':'Tala (speaking)','Läsfrågor':'Reading questions','Skrivuppgift med modelltext':'Writing task with model text','Taluppgift · säg svaret högt':'Speaking task · answer out loud',
 'Snabbövning med 10 frågor':'Quick drill with 10 questions','Läsning · sammanfattning':'Reading · summary','regel, exempel och':'rule, examples and',
 // practice
 'Spel':'Games','Kortlek':'Flashcards','Memory':'Memory','Meningsbygget':'Sentence builder','Lyssna och skriv':'Listen and write','Verbgymmet':'Verb gym','En eller ett?':'En or ett?',
 'Vänd kort, sortera efter hur väl du kan dem':'Flip cards, sort them by how well you know them','Para ihop svenska och engelska':'Match Swedish and English','Bygg meningar med ordbrickor':'Build sentences with word tiles',
 'Diktamen med ord och meningar':'Dictation with words and sentences','Presens, preteritum och supinum':'Present, past and supine','60 sekunder, så många du hinner':'60 seconds, as many as you can',
 'Övningsboken':'Workbook','Från studieguiden':'From the study guide','Hela guiden':'Whole guide','Välj':'Choose','Välj ord':'Choose words',
 // tests
 'Nationella provet':'National test','Samma format som kurs D':'Same format as course D','Miniprov':'Mini test','Öva en del':'Practise one part','Välj version':'Choose a version',
 'Läsa A och B':'Läsa A and B (reading)','Höra':'Höra (listening)','Skriva':'Skriva (writing)','Så ser provet ut':'What the test looks like','Fyra delar, betyg G eller IG':'Four parts, grade G (pass) or IG (fail)',
 'Kursprov':'Course tests','Slutprov del 1':'Final test part 1','Slutprov del 2':'Final test part 2','Slutprov del 3':'Final test part 3','Snabbprov':'Quick test','Ordprov':'Word test',
 '20 blandade uppgifter':'20 mixed questions','25 ord att skriva':'25 words to write','Vardag, boende och fritid':'Everyday life, housing and leisure','Arbete, hälsa och samhälle':'Work, health and society','Skola, ekonomi, miljö och familj':'School, money, environment and family',
 'alla fyra delar':'all four parts','15 minuter':'15 minutes','läsa, lucktext och höra, blandat':'reading, gap-fill and listening, mixed',
 'Annonser, tabeller, e-post, artiklar, insändare':'Ads, tables, emails, articles, letters to the editor','ca 90 min':'about 90 min','4 inspelningar, lyssna högst två gånger':'4 recordings, listen at most twice','ca 35 min':'about 35 min',
 '1 informell och 1 formell text':'1 informal and 1 formal text','90 min':'90 min','Enskild uppgift och samtal i par':'Individual task and paired conversation','ca 15 min':'about 15 min',
 'Kursproven bygger på studieguiden. Mål: minst 16 av 20 på del 1 och del 3, och 34 av 40 på del 2.':'The course tests are based on the study guide. Target: at least 16 of 20 on parts 1 and 3, and 34 of 40 on part 2.',
 'Hela provet tar ungefär 4–5 timmar, ofta uppdelat på flera dagar. Du måste klara varje del för att få G.':'The whole test takes about 4–5 hours, often split over several days. You must pass every part to get G.',
 'Övningsprovet följer upplägget i det nationella provet för sfi kurs D. Texterna och uppgifterna är nyskrivna för övning och är inte riktiga provuppgifter. Gränserna för godkänt bestäms för varje prov och visas därför inte här.':'The practice test follows the format of the national test for SFI course D. The texts and tasks are newly written for practice and are not real test items. The pass marks are set for each test, so they are not shown here.',
 'Läsa.':'Läsa (reading).','Höra.':'Höra (listening).','Skriva.':'Skriva (writing).','Tala.':'Tala (speaking).',
 'Två häften, A och B. Annonser, tabeller, e-post, artiklar, insändare och intervjuer. Uppgifter med svarsalternativ, rubriker, lucktext och frågor som ska paras ihop med svar.':'Two booklets, A and B. Ads, tables, emails, articles, letters to the editor and interviews. Multiple choice, headings, gap-fill and questions to match with answers.',
 'Inspelningar med korta berättelser, samtal, nyheter och längre berättelser. I övningen kan du lyssna högst två gånger på varje inspelning.':'Recordings of short stories, conversations, news and longer stories. In this practice you can listen to each recording at most twice.',
 'Två texter på 90 minuter. Uppgift 1 är informell (till exempel ett mejl till en vän). Uppgift 2 är mer formell och har en allmän del.':'Two texts in 90 minutes. Task 1 is informal (for example an email to a friend). Task 2 is more formal and has a general part.',
 'En enskild uppgift (ungefär 5 minuter) och ett samtal i par (ungefär 10 minuter).':'An individual task (about 5 minutes) and a paired conversation (about 10 minutes).',
 // mock exam
 'Läsförståelse, häfte A':'Reading comprehension, booklet A','Läsförståelse, häfte B':'Reading comprehension, booklet B','Hörförståelse':'Listening comprehension','Två texter':'Two texts','Enskilt och i par':'Individual and in pairs',
 'Läs texterna och svara på frågorna. Du kan gå fram och tillbaka mellan sidorna.':'Read the texts and answer the questions. You can move back and forth between pages.',
 'Längre texter: rubriker till stycken, åsikter och syfte, och frågor som ska paras ihop med svar.':'Longer texts: headings for paragraphs, opinions and purpose, and questions to match with answers.',
 'Läs frågorna först. Tryck sedan på Spela upp. Du får lyssna två gånger. Texten visas inte förrän du är klar.':'Read the questions first. Then tap Play. You can listen twice. The text is only shown when you have finished.',
 'Du har 90 minuter för båda texterna. Skriv på svenska, tänk på vem du skriver till och svara på alla delar av uppgiften.':'You have 90 minutes for both texts. Write in Swedish, think about who you are writing to, and answer every part of the task.',
 'Läs kortet, förbered dig en minut och prata sedan högt. Appen kan läsa upp samtalsfrågorna som en partner.':'Read the card, prepare for a minute, then speak out loud. The app can read the conversation questions aloud like a partner.',
 'Texter':'Texts','Frågor':'Questions','Uppgifter':'Tasks','Minuter':'Minutes','Minuter, ca':'Minutes, approx.','Föregående':'Previous','Nästa':'Next','Lämna in provet':'Hand in the test',
 'Spela upp':'Play','Spela igen':'Play again','Du har lyssnat två gånger':'You have listened twice','Två personer pratar.':'Two people are talking.','Välj…':'Choose…','Välj rubrik…':'Choose a heading…',
 'Välj det ord som passar i varje lucka.':'Choose the word that fits each gap.','Välj rätt rubrik till varje stycke. Två rubriker blir över.':'Choose the right heading for each paragraph. Two headings are left over.',
 'Välj rätt svar till varje fråga. Ett svar blir över.':'Choose the right answer to each question. One answer is left over.','Stycke':'Paragraph',
 'Skriv din text här':'Write your text here','Förbered 1 min':'Prepare 1 min','Spela in svar':'Record answer','Spela in igen':'Record again','Stoppa':'Stop','Stoppa klockan':'Stop the clock','Stoppa inspelningen':'Stop recording',
 'Samtalspartner':'Conversation partner','Tryck på en fråga för att höra den. Svara högt och ge skäl för din åsikt. Fråga också vad din partner tycker.':'Tap a question to hear it. Answer out loud and give reasons for your opinion. Ask what your partner thinks too.',
 'Tips':'Tips','Börja med en mening som svarar på frågan direkt.':'Start with a sentence that answers the question directly.','Ge exempel från ditt eget liv.':'Give examples from your own life.',
 'Använd bindeord: först, sedan, eftersom, men, till exempel, därför, å ena sidan … å andra sidan.':'Use linking words: först, sedan, eftersom, men, till exempel, därför, å ena sidan … å andra sidan.',
 'Visa att du lyssnar: Jag håller med dig. Hur menar du? Det har jag inte tänkt på.':'Show that you are listening: Jag håller med dig. Hur menar du? Det har jag inte tänkt på.',
 'Spela in ditt svar och lyssna. Välj sedan hur det gick.':'Record your answer and listen. Then choose how it went.','Spela in ditt svar så kan Claude bedöma det. Välj sedan hur det gick.':'Record your answer and Claude can assess it. Then choose how it went.',
 'Svårt':'Hard','Ganska bra':'Quite good','Bra':'Good','Visa ett exempelsvar':'Show a model answer','Exempelsvar':'Model answer','Spelar in':'Recording','Startar mikrofonen…':'Starting the microphone…',
 'Börja prata, texten visas här…':'Start talking, the text appears here…','Din inspelning':'Your recording','Låt Claude bedöma mitt svar':'Let Claude assess my answer',
 'Det telefonen hörde. Rätta bara ord som tydligt blev fel. Ord som ofta hörs fel kan vara ett tips om uttal.':'What the phone heard. Only fix words that are clearly wrong. Words that are often misheard can be a pronunciation hint.',
 'Din webbläsare kan inte skriva ut tal här, men du kan lyssna på dig själv efteråt.':'Your browser cannot transcribe speech here, but you can listen to yourself afterwards.',
 'Försök prata längre, minst 1–2 minuter. Utveckla med exempel och skäl.':'Try to speak for longer, at least 1–2 minutes. Develop your answer with examples and reasons.',
 'Du pratar ganska långsamt. Det är okej, men försök hålla flytet utan långa pauser.':'You speak quite slowly. That is fine, but try to keep going without long pauses.',
 'Använd fler bindeord, till exempel eftersom, därför, till exempel, dessutom, å andra sidan.':'Use more linking words, for example eftersom, därför, till exempel, dessutom, å andra sidan.',
 'Förberedelsen är slut. Börja prata!':'Preparation time is over. Start talking!','Tiden är slut.':'Time is up.','Tiden för Skriva är slut. Avsluta din text.':'Writing time is over. Finish your text.',
 'Säg minst ett par meningar först.':'Say at least a couple of sentences first.','Ditt resultat':'Your result','Godkänt i alla delar':'Passed every part',
 'I det riktiga provet måste du klara varje del för att få G. Öva den del som är svagast.':'In the real test you must pass every part to get G. Practise your weakest part.',
 'Om du klarar så här på provdagen ligger du bra till. Gör en annan version för att vara säker.':'If you do this well on test day, you are in good shape. Try another version to be sure.',
 'På god väg mot G':'On track for G','Nära, öva lite till':'Close, practise a bit more','Behöver mer övning':'Needs more practice','Inte bedömd än':'Not assessed yet','bedöm dina texter nedan':'assess your texts below',
 'Vägledning, inte en officiell bedömning. Gränserna för G sätts för varje riktigt prov. Här visas grönt från 75 %.':'Guidance, not an official assessment. The pass marks are set for each real test. Green here means 75% or more.',
 'Ditt svar:':'Your answer:','Rätt svar:':'Correct answer:','Visa vad som sades':'Show what was said','Visa vad du sa':'Show what you said','Visa exempeltext':'Show model text','Ingen text skriven.':'No text written.',
 'Din bedömning:':'Your rating:','Nära G':'Close to G','Bedöm själv efter att du har läst exempeltexten.':'Rate yourself after reading the model text.','Eller bedöm själv efter att du har läst exempeltexten.':'Or rate yourself after reading the model text.',
 'Claude läser din text… det kan ta en halv minut':'Claude is reading your text… this can take half a minute','Claude lyssnar på din text… det kan ta en halv minut':'Claude is listening to your text… this can take half a minute',
 'Låt Claude bedöma texten':'Let Claude assess the text','Öva uttalet:':'Practise pronouncing:','Så kan du säga det:':'You could say it like this:','Vilken rubrik passar stycket?':'Which heading fits the paragraph?','Vilket svar passar frågan?':'Which answer fits the question?',
 'Formell text':'Formal text','Informell text':'Informal text','Enskild uppgift':'Individual task','Samtal i par':'Paired conversation',
 // lessons and questions
 'Nytt':'New','Nytt ord':'New word','Substantiv':'Noun','Verb':'Verb','Adjektiv':'Adjective','Uttryck':'Expression','Adverb':'Adverb','Jag har koll':'Got it','Kontrollera':'Check','Jag vet inte':'I don\'t know',
 'Vad betyder ordet?':'What does the word mean?','Vad betyder meningen?':'What does the sentence mean?','Lyssna och välj betydelsen':'Listen and choose the meaning','Välj rätt svenska ord':'Choose the right Swedish word',
 'Skriv på svenska':'Write in Swedish','Skriv på svenska med en/ett':'Write in Swedish with en/ett','Översätt till svenska':'Translate into Swedish','Lyssna och skriv meningen':'Listen and write the sentence','Lyssna och bygg meningen':'Listen and build the sentence',
 'Bygg meningen':'Build the sentence','Para ihop orden':'Match the words','Tryck på ett svenskt ord och sedan på dess betydelse':'Tap a Swedish word and then its meaning','Fyll i luckan':'Fill the gap',
 'Skriv bestämd form singular':'Write the definite singular','Skriv obestämd plural':'Write the indefinite plural','Skriv presens':'Write the present tense','Skriv preteritum':'Write the past tense','Skriv supinum':'Write the supine','Välj supinum':'Choose the supine',
 'Vilken form passar?':'Which form fits?','Vilket tempus?':'Which tense?','Lägga eller ligga?':'Lägga or ligga?','Lyssna och säg meningen högt':'Listen and say the sentence out loud','Jag har sagt den':'I have said it','Säg den högt och kontrollera':'Say it out loud and check',
 'Lyssna och säg meningen högt två gånger.':'Listen and say the sentence out loud twice.','Jag hörde:':'I heard:','Bra uttalat!':'Well pronounced!','Nästan':'Almost','Försök igen':'Try again','Öva på:':'Practise:',
 'Tillåt mikrofonen för att kontrollera uttalet':'Allow the microphone to check your pronunciation','Mikrofonen gick inte att starta':'The microphone could not start',
 'Rätt!':'Correct!','Snyggt!':'Nice!','Bra jobbat!':'Well done!','Precis!':'Exactly!','Utmärkt!':'Excellent!','Inte riktigt':'Not quite','Nästan rätt':'Almost right','Rätt, enligt Claude':'Correct, according to Claude',
 'Nästan, ett litet stavfel.':'Almost, a small spelling mistake.','Kolla å, ä och ö.':'Check å, ä and ö.','Guidens svar:':'Guide\'s answer:','Guidens svar':'Guide\'s answer','Rätt svar':'Correct answer',
 'Mitt svar var också rätt':'My answer was also right','Mitt svar var rätt':'My answer was right','igen':'again','Visa ledtråd':'Show hint','Visa modellsvar':'Show model answer','Modellsvar':'Model answer',
 'Jämför med ditt svar. Hur gick det?':'Compare with your answer. How did it go?','Inte än':'Not yet','Delvis':'Partly','Jag kunde':'I knew it','Claudes förslag':'Claude\'s suggestion',
 'Skriv ett svar så kan Claude ge feedback.':'Write an answer and Claude can give feedback.','Ditt svar på korrekt svenska':'Your answer in correct Swedish','Ditt svar rättat':'Your answer corrected',
 'Skriv ditt svar på svenska (valfritt), eller svara högt':'Write your answer in Swedish (optional), or answer out loud','Säg ditt svar högt. Skriv gärna stödord här.':'Say your answer out loud. You can write key words here.',
 'Jag har läst':'I have read it','Svenska':'Swedish','Svenska + English':'Swedish + English','English':'English','Tips från guiden: läs en gång, lyssna en gång och återberätta sedan med egna ord utan att titta.':'Tip from the guide: read once, listen once, then retell it in your own words without looking.',
 'The rule':'The rule','Regeln':'The rule','Pattern':'Pattern','Mönster':'Pattern','Examples':'Examples','Exempel':'Examples','Common mistakes':'Common mistakes','Vanliga misstag':'Common mistakes','Klart':'Done',
 // completion
 'Fortsätt':'Continue','Klar':'Done','Toppen!':'Great!','Bra kämpat!':'Good effort!','Övningen är klar.':'The practice is finished.','Rätt':'Correct','Tid':'Time','Drag':'Moves','Rekord':'Record','Nytt rekord!':'New record!',
 'Alla par hittade!':'All pairs found!','Kortleken är klar':'The deck is finished','Kunde':'Knew','Öva mer':'Practise more','Starta':'Start',
 'Vänd kortet':'Flip the card','Tryck för att vända':'Tap to flip','Vänd två kort. Hitta det svenska ordet och dess betydelse.':'Flip two cards. Find the Swedish word and its meaning.','Försök klara det på så få drag som möjligt':'Try to finish in as few moves as possible',
 'Igen':'Again','Lätt':'Easy','Du får ett substantiv. Välj artikel så snabbt du kan. Klockan går i 60 sekunder.':'You get a noun. Choose the article as fast as you can. The clock runs for 60 seconds.',
 'Felen ligger nu i din repetition. Öva dem i lugn takt.':'Your mistakes are now in your review. Practise them at a calm pace.','Starkt resultat.':'Strong result.','Bra grund. Felen ligger nu i din repetition.':'Good foundation. Your mistakes are now in your review.',
 'Du nådde guidens mål på minst 16 av 20.':'You reached the guide\'s target of at least 16 of 20.','Claude har rättat om dina skrivna svar.':'Claude has re-marked your written answers.',
 // dictionary
 'Ord':'Words','Sök på svenska eller engelska':'Search in Swedish or English','Alla':'All','Alla kapitel':'All chapters','Inga ord matchar.':'No words match.','Regel, exempel och övning':'Rule, examples and practice',
 'Studieguidens text':'Study guide text','Fördjupning':'Further reading',
 // settings
 'Dagligt mål':'Daily goal','Uppläsningstakt':'Reading speed','Långsam':'Slow','Normal':'Normal','Snabb':'Fast','Testa rösten':'Test the voice','Claude-rättning':'Claude marking','Ljudeffekter':'Sound effects','På':'On','Av':'Off',
 'Framsteg':'Progress','Dina framsteg sparas i den här webbläsaren.':'Your progress is saved in this browser.','Nollställ allt':'Reset everything','Allt är nollställt':'Everything has been reset','Språk':'Language',
 'Inte tillgänglig här. Svaren jämförs med guidens facit.':'Not available here. Answers are compared with the guide\'s answer key.','Uppläsning stöds inte här.':'Read-aloud is not supported here.',
 'Ingen svensk röst hittades. Lägg till en svensk röst i datorns eller telefonens inställningar för uppläsning.(Hjälpmedel › Uppläst innehåll › Röster).':'No Swedish voice was found. Add Swedish in your phone\'s speech settings (Accessibility › Spoken Content › Voices).',
 'Dina framsteg sparas i ditt konto och följer med mellan telefon och dator.':'Your progress is saved in your account and follows you between phone and computer.',
 // toasts and messages
 'Inga fel att öva. Snyggt!':'No mistakes to practise. Nice!','Inget väntar. Här är nya ord.':'Nothing due. Here are new words.','Inget att öva här':'Nothing to practise here','Inga kort här än':'No cards here yet',
 'Inga verb här':'No verbs here','För få ord här':'Too few words here','För få substantiv här':'Too few nouns here','Uppläsning stöds inte i den här webbläsaren':'Read-aloud is not supported in this browser',
 'Claude kunde inte rätta just nu.':'Claude could not mark this right now.','Claude har många frågor just nu. Försök igen om en stund.':'Claude is busy right now. Try again in a moment.',
 'Claude-rättning är avstängd för den här sidan.':'Claude marking is turned off for this page.','Logga in igen för att använda Claude-rättning.':'Sign in again to use Claude marking.',
 // install guide
 'Tryck på Dela-knappen':'Tap the Share button','längst ner i Safari.':'at the bottom of Safari.','uppe till höger i adressfältet i Chrome.':'at the top right of the address bar in Chrome.',
 'i menyn i Firefox.':'in the Firefox menu.','i menyn i Edge.':'in the Edge menu.','Välj':'Choose','Tryck på':'Tap','. SFI Kompis finns nu bland dina appar och fungerar även utan nät.':'. SFI Kompis is now among your apps and works offline too.',
};
const ENRX=[
 [/^(Söndag|Måndag|Tisdag|Onsdag|Torsdag|Fredag|Lördag) (\d+) (januari|februari|mars|april|maj|juni|juli|augusti|september|oktober|november|december)$/,m=>({Söndag:'Sunday',Måndag:'Monday',Tisdag:'Tuesday',Onsdag:'Wednesday',Torsdag:'Thursday',Fredag:'Friday',Lördag:'Saturday'})[m[1]]+' '+m[2]+' '+({januari:'January',februari:'February',mars:'March',april:'April',maj:'May',juni:'June',juli:'July',augusti:'August',september:'September',oktober:'October',november:'November',december:'December'})[m[3]]],
 [/^(God morgon|Hej igen|God kväll), (.+)!$/,m=>({'God morgon':'Good morning','Hej igen':'Hi again','God kväll':'Good evening'})[m[1]]+', '+m[2]+'!'],
 [/^ca (\d+) min$/,'about $1 min'],[/^(\d+) min$/,'$1 min'],[/^(\d+) \/ (\d+) min$/,'$1 / $2 min'],[/^(\d+) av (\d+) min i dag$/,'$1 of $2 min today'],[/^av (\d+) min$/,'of $1 min'],
 [/^(\d+) (dag|dagar) i rad$/,(m)=>m[1]+(m[1]==='1'?' day':' days')+' in a row'],[/^(\d+) av (\d+) klara$/,'$1 of $2 done'],[/^(\d+) (dag|dagar) kvar till provet$/,m=>m[1]+(m[1]==='1'?' day':' days')+' until the test'],
 [/^(\d+) kort väntar$/,'$1 cards waiting'],[/^(\d+) att öva igen$/,'$1 to practise again'],
 [/^(\d+) dagar i rad\. Fortsätt så!$/,'$1 days in a row. Keep it up!'],[/^(\d+) av (\d+)$/,'$1 of $2'],[/^(.+) klart!$/,m=>(trS(m[1])||m[1])+' done!'],
 [/^Du har klarat alla lektioner i (.+)\.$/,m=>'You have finished every lesson in '+(trS(m[1])||m[1])+'.'],[/^Nytt märke · (.+)$/,m=>'New badge · '+(trS(m[1])||m[1])],
 [/^Dagens mål är nått · (\d+) dagar i rad$/,'Daily goal reached · $1 days in a row'],
 [/^(\d+) av (\d+) XP$/,'$1 of $2 XP'],[/^(\d+) av (\d+)$/,'$1 of $2'],[/^(\d+) ord sitter$/,'$1 words learned'],[/^(\d+) av (\d+) lektioner klara$/,'$1 of $2 lessons done'],
 [/^(\d+) av (\d+) lektioner$/,'$1 of $2 lessons'],[/^(\d+) ord$/,'$1 words'],[/^(\d+) kort väntar$/,'$1 cards due'],[/^(\d+) saker att öva igen$/,'$1 things to practise again'],
 [/^Ord (\d+)$/,'Words $1'],[/^Meningar (\d+)$/,'Sentences $1'],[/^Kapitel (\d+)$/,'Chapter $1'],[/^Kapitel (\d+)–(\d+)$/,'Chapters $1–$2'],[/^Kapitel (\d+)–(\d+) · (\d+) uppgifter$/,'Chapters $1–$2 · $3 questions'],
 [/^Version (\d+)$/,'Version $1'],[/^Poäng: (\d+)$/,'Score: $1'],[/^(\d+) drag$/,'$1 moves'],[/^(\d+) dag$/,'1 day'],[/^(\d+) dagar i rad$/,'$1 days in a row'],[/^Kort (\d+)$/,'Card $1'],
 [/^(\d+) uppgifter$/,'$1 questions'],[/^(\d+) klara$/,'$1 done'],[/^(\d+) övningar$/,'$1 exercises'],[/^Öva nu · (\d+) frågor$/,'Practise now · $1 questions'],[/^Uppgift (\d+)$/,'Task $1'],
 [/^Lektionen har nu (\d+) av 3 kronor\.$/,'This lesson now has $1 of 3 crowns.'],[/^Dagens mål är nått$/,'Daily goal reached'],[/^senast (.+) av (\d+)$/,'last $1 of $2'],
 [/^Visar (\d+) av (\d+)\. Sök för att hitta fler\.$/,'Showing $1 of $2. Search to find more.'],[/^(\d+) ord · sikta på ungefär (.+) ord$/,'$1 words · aim for about $2 words'],
 [/^Läsfrågor, kapitel (.+)$/,'Reading questions, chapters $1'],[/^Skrivuppgifter, alla kapitel$/,'Writing tasks, all chapters'],[/^Taluppgifter, alla kapitel$/,'Speaking tasks, all chapters'],
 [/^Nästa lektion: (.+)$/,m=>'Next lesson: '+(trS(m[1])||m[1])],[/^Starta (.+)$/,m=>'Start '+(trS(m[1])||m[1])],[/^Klar med (.+)$/,m=>'Done with '+(trS(m[1])||m[1])],
 [/^Övning: (.+)$/,m=>'Practice: '+m[1]],[/^Lucktext: (.+)$/,m=>'Gap-fill: '+m[1]],[/^Grammatik · regel, exempel och (\d+) övningar$/,'Grammar · rule, examples and $1 exercises'],
 [/^Visa översättning$/,'Show translation'],[/^Jag hörde: (.+)$/,m=>'I heard: '+m[1]],[/^(\d+) min$/,'$1 min'],[/^Prata (\d+) min$/,'Speak $1 min'],[/^(\d+)% av orden$/,'$1% of the words'],
 [/^(\d+) bindeord$/,'$1 linking words'],[/^(\d+) ord\/min$/,'$1 words/min'],[/^Bindeord du använde: (.+)$/,m=>'Linking words you used: '+m[1]],[/^(\d+) kvar$/,'$1 left'],
 [/^Fråga (\d+) av (\d+)$/,'Question $1 of $2'],[/^(\d+) av (\d+) rätt$/,'$1 of $2 correct'],[/^(\d+) frågor, kapitel för kapitel$/,'$1 questions, chapter by chapter'],
 [/^ca 20 minuter · (\d+) av (\d+) klara$/,'about 20 minutes · $1 of $2 done'],[/^(\d+) kort väntar$/,'$1 cards due'],[/^(\d+) lektioner kvar · ungefär (\d+) om dagen$/,'$1 lessons left · about $2 a day'],[/^(\d+) av (\d+) lektioner · (\d+) ord$/,'$1 of $2 lessons · $3 words'],[/^Längd: (\d+) ord$/,'Length: $1 words'],[/^Stycken: (\d+)$/,'Paragraphs: $1'],[/^Bindeord: (\d+)$/,'Linking words: $1'],[/^(\d+) texter$/,'$1 texts'],[/^(\d+) inspelningar$/,'$1 recordings'],[/^(\d+) nyhetsavsnitt$/,'$1 news episodes'],[/^Del (\d) · kapitel (.+)$/,'Part $1 · chapters $2'],
 [/^Fakta (\d+) av (\d+)$/,'Fact $1 of $2'],[/^Repetition (\d+) av (\d+)$/,'Review $1 of $2'],[/^(\d+) nya$/,'$1 new'],[/^Du har lärt dig (\d+) av (\d+) fakta om Sverige\.$/,'You have learned $1 of $2 facts about Sweden.'],[/^(\d+) av (\d+) lärda$/,'$1 of $2 learned'],
 [/^Låt Claude rätta om (\d+) skrivna svar$/,'Let Claude re-mark $1 written answers'],
];
function trS(t){if(Object.prototype.hasOwnProperty.call(EN,t))return EN[t];
  for(const [r,f] of ENRX){const m=t.match(r);if(m)return typeof f==='function'?f(m):t.replace(r,f)}
  if(t.includes(' · ')){const ps=t.split(' · ');const tp=ps.map(p=>trS(p));if(tp.some(x=>x!=null))return ps.map((p,i)=>tp[i]!=null?tp[i]:p).join(' · ')}
  return null}
const NOTR='.bigword,.opt,.tile,.mt,.cloze,.qtitle,.reader,.exl b,.dmsv,.wl .wt,.forms,.xo,.xqq,.xsel,.sfib,.brand,.gtable,.livebox p,#trx,.ans,.dmen,.ex,.rules,.pit,.face,.mc .b,.xtext,.aifb p b,.lang,script,style,textarea,[data-notr]';
const TRA=['placeholder','aria-label','title'];
function trText(n){const el=n.parentElement;if(!el||el.closest(NOTR))return;const raw=n.nodeValue;const t=raw.trim();if(!t||t.length>400)return;const r=trS(t);if(r!=null&&r!==t){if(!ORIG.has(n))ORIG.set(n,raw);n.nodeValue=raw.replace(t,r)}}
function trTree(root){if(P.lang!=='en'||!root)return;
  if(root.nodeType===3)return trText(root);if(root.nodeType!==1)return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const ns=[];while(n=w.nextNode())ns.push(n);ns.forEach(trText);
  const els=[root,...root.querySelectorAll('[placeholder],[aria-label],[title]')];
  els.forEach(e=>{if(!e.getAttribute||e.closest(NOTR))return;TRA.forEach(a=>{const v=e.getAttribute(a);if(v){const r=trS(v.trim());if(r!=null&&r!==v){ORIGA.push([e,a,v]);e.setAttribute(a,r)}}})})}
const LMO=new MutationObserver(ms=>{if(P.lang!=='en')return;for(const m of ms){if(m.type==='characterData')trText(m.target);else m.addedNodes.forEach(trTree)}});
LMO.observe(document.body,{childList:true,subtree:true,characterData:true});
function spdHTML(){return `<div class="lang spd" role="group" aria-label="Uppläsningstakt"><button data-spd="1" aria-pressed="${spd()===1}">100%</button><button data-spd="0.85" aria-pressed="${spd()!==1}">85%</button></div>`}
function ctlHTML(){return `<div class="qctl">${langHTML()}${spdHTML()}</div>`}
const ORIG=new Map(),ORIGA=[];
function setLang(l){if(P.lang===l)return;P.lang=l;save();$$('[data-lang]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.lang===l));
  if(l==='en'){if(SES)trTree(document.body);else render()}
  else{ORIG.forEach((raw,n)=>{if(n.isConnected)n.nodeValue=raw});ORIG.clear();ORIGA.forEach(([e,a,v])=>{if(e.isConnected)e.setAttribute(a,v)});ORIGA.length=0;if(!SES)render()}}
function setSpd(v){P.spd=v;save();$$('[data-spd]').forEach(x=>x.setAttribute('aria-pressed',(+x.dataset.spd===1)===(v===1)));toast(v===1?'Uppläsning 100 %':'Uppläsning 85 %, lite långsammare')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lang],[data-spd]');if(!b)return;e.preventDefault();
  if(b.dataset.lang){const l=b.dataset.lang;setLang(l===P.lang&&b.closest('.qctl')?(l==='en'?'sv':'en'):l)}else{const v=+b.dataset.spd;setSpd(v===spd()?(v===1?.85:1):v)}},true);
new MutationObserver(()=>{$$('.shead').forEach(h=>{if(!h.querySelector('.qctl'))h.insertAdjacentHTML('beforeend',ctlHTML())})}).observe(document.getElementById('app'),{childList:true,subtree:true});
function langHTML(){return `<div class="lang" role="group" aria-label="Språk"><button data-lang="sv" aria-pressed="${P.lang!=='en'}">SV</button><button data-lang="en" aria-pressed="${P.lang==='en'}">EN</button></div>`}
function bindLang(){}

/* ---------- boot ---------- */
render();
window.__build=buildStation;window.__disp=disp;window.__svOnly=svOnly;window.__D={W,S,X,R,L,GR,MK,LINES,WTASKS,SF};
})();
