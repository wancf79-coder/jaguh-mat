/* ===== Jaguh Matematik — antara muka ===== */
const CFG={url:'https://gqhvxplwxvbghkfzshdl.supabase.co',key:'sb_publishable_Qsrf4-BucGa5NYyfr8bm1Q_StVZEIm8'};
const REVIEW=true; // true = semua tahap, kuiz & bab terbuka (mod semakan). Tukar ke false sebelum dilancar.
const EN_ON=false; // English disembunyikan buat sementara (kod & kandungan EN dikekalkan). Tukar ke true untuk aktifkan semula.
const MAIN_NAME='Jaguh Sekolah',APP_NAME='Jaguh Matematik'; // aplikasi utama / subjek
const KEY='jaguhmat_v1',STAGE_Q=8,QUIZ_Q=10;
const TCOL={1:'#ff7a2f',2:'#0fa3a0',3:'#7c5cff'};
const NEGERI=['Johor','Kedah','Kelantan','Melaka','Negeri Sembilan','Pahang','Perak','Perlis','Pulau Pinang','Sabah','Sarawak','Selangor','Terengganu','W.P. Kuala Lumpur','W.P. Labuan','W.P. Putrajaya'];

let ST=load();
function def(){return{lang:'ms',sound:true,name:'',prog:{},hist:[],online:null,pending:[],openAll:false}}
function load(){let s;try{s=Object.assign(def(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){s=def()}if(!EN_ON)s.lang='ms';return s}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}
const tr=o=>o==null?'':typeof o==='object'?(o[ST.lang]??o.ms):String(o);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rich=o=>/^<svg/.test(tr(o))?tr(o):esc(tr(o)).replace(/(\d+)\/(\d+)/g,'<span class="fr"><b>$1</b><b>$2</b></span>');

const UI={
 tag:T('Matematik KSSR Tahun 1–3, bab demi bab.','KSSR Maths for Year 1–3, chapter by chapter.'),
 name:T('Siapa nama kamu?','What is your name?'),go:T('Mula','Start'),hi:T('Hai','Hi'),
 year:T('Tahun','Year'),chap:T('Bab','Chapter'),chaps:T('bab','chapters'),stage:T('Tahap','Stage'),
 board:T('Papan Skor','Scoreboard'),acct:T('Akaun Online','Online Account'),
 quiz:T('Kuiz Bab','Chapter Quiz'),best:T('Terbaik','Best'),locked:T('Berkunci','Locked'),
 q:T('Soalan','Question'),of:T('daripada','of'),score:T('Markah','Points'),
 right:T('Jawapan betul','Correct answer'),tapNext:T('Ketik untuk teruskan','Tap to continue'),
 again:T('Main lagi','Play again'),next:T('Tahap seterusnya','Next stage'),back:T('Kembali ke bab','Back to chapter'),
 fail:T('Hampir berjaya! Perlu 4 betul untuk buka tahap seterusnya.','Almost! You need 4 correct to unlock the next stage.'),
 quizOpen:T('Siapkan semua tahap untuk buka kuiz.','Finish all stages to unlock the quiz.'),
 openAll:T('Mod ulang kaji: buka semua bab','Revision mode: unlock all chapters'),
 me:T('Saya','Me'),online:T('Online','Online'),total:T('Jumlah markah','Total points'),stars:T('Bintang','Stars'),
 recent:T('Kuiz terkini','Recent quizzes'),none:T('Belum ada kuiz. Jom main!','No quizzes yet. Let\'s play!'),
 all:T('Semua','All'),week:T('Minggu ini','This week'),ever:T('Sepanjang masa','All time'),school:T('Sekolah saya','My school'),
 allBab:T('Semua bab','All chapters'),loading:T('Memuatkan…','Loading…'),empty:T('Belum ada pemain di sini. Jadilah yang pertama!','No players here yet. Be the first!'),
 offline:T('Papan skor online tidak dapat dicapai sekarang. Cuba lagi nanti.','The online scoreboard can’t be reached right now. Try again later.'),
 join:T('Daftar percuma untuk bersaing dengan murid lain di seluruh Malaysia.','Sign up free to compete with pupils across Malaysia.'),
 register:T('Daftar','Sign up'),login:T('Log masuk','Log in'),logout:T('Log keluar','Log out'),
 nick:T('Nama samaran (3–20 huruf)','Nickname (3–20 letters)'),pin:T('PIN 4–6 digit','4–6 digit PIN'),
 sekolah:T('Nama sekolah','School name'),negeri:T('Negeri','State'),saveP:T('Simpan','Save'),
 pinNote:T('Ingat PIN ini untuk log masuk di peranti lain. Jangan guna nama penuh sebenar.','Remember this PIN to log in on another device. Don’t use your real full name.'),
 sent:T('Skor dihantar ke papan skor online','Score sent to the online scoreboard'),rank:T('Kedudukan kamu','Your rank'),
 queued:T('Tiada talian — skor akan dihantar kemudian','Offline — score will be sent later'),
 myRank:T('Kedudukan saya','My rank'),players:T('pemain','players'),sound:T('Bunyi','Sound'),
 timeUp:T('Masa tamat!','Time’s up!'),streak:T('berturut','in a row'),
 E:{NICKNAME_TAKEN:T('Nama samaran ini sudah digunakan.','This nickname is taken.'),BAD_NICKNAME:T('Nama samaran mesti 3–20 huruf/nombor.','Nickname must be 3–20 letters/numbers.'),
  BAD_PIN:T('PIN salah atau tidak sah (4–6 digit).','Wrong or invalid PIN (4–6 digits).'),NOT_FOUND:T('Nama samaran tidak dijumpai.','Nickname not found.'),
  LOCKED:T('Terlalu banyak cubaan. Cuba lagi selepas 15 minit.','Too many tries. Try again in 15 minutes.'),BAD_TAHUN:T('Pilih tahun.','Pick a year.'),
  NET:T('Tidak dapat berhubung. Semak internet kamu.','Can’t connect. Check your internet.')}
};
const OKW=[T('Betul! Hebatnya!','Correct! Awesome!'),T('Betul! Pandai!','Right! So clever!'),T('Betul! Teruskan!','Correct! Keep going!'),T('Betul! Bagus sekali!','Correct! Well done!'),T('Betul! Kamu memang jaguh!','Correct! You’re a champ!'),T('Betul! Mantap!','Correct! Brilliant!')];
const BADW=[T('Alamak, salah!','Oops, not quite!'),T('Oooo salah la…','Ooh, that’s wrong…'),T('Emmm, salah. Takpe!','Hmm, wrong. That’s okay!'),T('Hampir! Cuba lagi nanti.','So close! Next time.')];

/* ---------- kemajuan ---------- */
const P=id=>ST.prog[id]||(ST.prog[id]={st:[],qb:0,qc:0,qs:0});
const starsOf=(ok,n)=>{const r=ok/n;return r>=.875?3:r>=.625?2:r>=.5?1:0};
const stageOpen=(id,i)=>REVIEW||i===0||(P(id).st[i-1]||0)>0;
const quizOpen=id=>REVIEW||BAB[id].st.every((_,i)=>(P(id).st[i]||0)>0);
const babDone=id=>(P(id).qs||0)>0;
const babOpen=id=>{const b=BAB[id];if(REVIEW||ST.openAll||b.n===1)return true;return babDone(`t${b.tahun}b${b.n-1}`)};
const babStars=id=>BAB[id].st.reduce((t,_,i)=>t+(P(id).st[i]||0),0)+(P(id).qs||0);
const babMax=id=>(BAB[id].st.length+1)*3;
const totalPts=()=>Object.values(ST.prog).reduce((t,p)=>t+(p.qb||0),0);
const totalStars=()=>Object.keys(BAB).reduce((t,id)=>t+(ST.prog[id]?babStars(id):0),0);
const starRow=(n,max=3)=>`<span class="stars" aria-label="${n}/${max}">${[...Array(max)].map((_,i)=>`<svg viewBox="0 0 32 32" class="${i<n?'on':''}"><use href="#i-star2"/></svg>`).join('')}</span>`;

/* ---------- bunyi ---------- */
let AC;
function beep(kind){if(!ST.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const N=kind==='ok'?[660,880]:[523,659,784,1047],t0=AC.currentTime;
  N.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),t=t0+i*.1;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.22,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.28);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+.3)})}catch(e){}}

/* ---------- suara (Gemini TTS melalui Supabase, cache) ---------- */
const DEN_EN={2:['half','halves'],3:['third','thirds'],4:['quarter','quarters'],5:['fifth','fifths'],6:['sixth','sixths'],7:['seventh','sevenths'],8:['eighth','eighths'],9:['ninth','ninths'],10:['tenth','tenths']};
const UNIT_MS={mm:'milimeter',cm:'sentimeter',m:'meter',kg:'kilogram',g:'gram',ml:'mililiter',l:'liter'};
const UNIT_EN={mm:'millimetres',cm:'centimetres',m:'metres',kg:'kilograms',g:'grams',ml:'millilitres',l:'litres'};
/* Skrip suara: baca ARAHAN/SOALAN sahaja. Nombor, susunan, tanda & penukaran yang
   dipaparkan pada skrin TIDAK dibaca (kecuali operasi asas "a + b = ?"). */
const SAY_MS=[
  [/^Nombor (sebelum|selepas) (.+) ialah \.\.\.$/,'Apakah nombor $1 $2?'],
  [/^(.+) (lebih|kurang) daripada (.+) ialah \.\.\.$/,'Berapakah $1 $2 daripada $3?'],
  [/^Dua hari (sebelum|selepas) (.+) ialah \.\.\.$/,'Dua hari $1 $2 ialah hari apa?'],
  [/^Hari (sebelum|selepas) (.+) ialah \.\.\.$/,'Apakah hari $1 $2?'],
  [/^Bulan (sebelum|selepas) (.+) ialah \.\.\.$/,'Apakah bulan $1 $2?'],
  [/^Bulan ke-(\d+) dalam setahun ialah \.\.\.$/,'Apakah bulan ke-$1 dalam setahun?'],
  [/^(.+) daripada (.+) ialah \.\.\.$/,'Berapakah $1 daripada $2?'],
  [/^Digit (.+) dalam (.+) berada di tempat \.\.\.$/,'Digit $1 dalam $2 berada di nilai tempat apa?'],
  [/^(.+) pada waktu \.\.\.$/,(m,a)=>'Pada waktu apakah '+a.charAt(0).toLowerCase()+a.slice(1)+'?'],
  [/^(.+?) = \? (.+)$/,'$1 sama dengan berapa $2?'],
];
const SAY_EN=[
  [/^Two days (before|after) (.+) is \.\.\.$/,'What day is two days $1 $2?'],
  [/^The (day|month) (before|after) (.+) is \.\.\.$/,'What is the $1 $2 $3?'],
  [/^The (.+) month of the year is \.\.\.$/,'What is the $1 month of the year?'],
  [/^The digit (\S+) in (\S+) is in the \.\.\. place\.?$/,'In what place is the digit $1 in $2?'],
  [/^The sun (rise|set)s in the \.\.\.$/,'When does the sun $1?'],
  [/^The moon and (.+) appear at \.\.\.$/,'When do the moon and $1 appear?'],
  [/^We (.+?) (?:at|in the) \.\.\.$/,'When do we $1?'],
  [/^Pupils (.+?) (?:at|in the) \.\.\.$/,'When do pupils $1?'],
  [/^(.+) of (.+) is \.\.\.$/,'What is $1 of $2?'],
  [/^(.+?) = \? (.+)$/,'How many $2 are there in $1?'],
];
function sayText(q){
  const ms=ST.lang==='ms';let t=tr(q.q).replace(/ /g,'').trim();
  if(/^[\d\s.]+$/.test(t))t=ms?'Bandingkan dua nombor ini.':'Compare these two numbers.';
  const opEq=q.eq&&q.eq.replace(/ /g,'').match(/^(\d+\s*[+−×÷]\s*\d+)\s*=\s*\?$/);
  if(opEq&&/^(Berapakah hasil|What is the (sum|difference|product|quotient))/.test(t))t=ms?'Berapakah hasil '+opEq[1]+'?':'What is '+opEq[1]+'?';
  for(const [re,rep] of (ms?SAY_MS:SAY_EN))if(re.test(t)){t=t.replace(re,rep);break}
  t=t.replace(/\s*\.\.\.\s*/g,ms?' apa ':' what ').replace(/["“”]/g,'');
  t=t.replace(/RM(\d+)\.(\d\d)/g,(m,a,b)=>(+a?a+' ringgit ':'')+(+b?(+b)+' sen':'')).replace(/RM(\d+)/g,'$1 ringgit');
  t=t.replace(/(\d+)\/(\d+)/g,(m,a,b)=>{a=+a;b=+b;if(ms)return wMs(a)+' per'+wMs(b);return DEN_EN[b]?(a===1?'one '+DEN_EN[b][0]:wEn(a)+' '+DEN_EN[b][1]):a+' over '+b});
  t=t.replace(/(\d|berapa|what)\s?(mm|cm|kg|ml|m|g|l)\b/g,(m,d,u)=>d+' '+(ms?UNIT_MS:UNIT_EN)[u]);
  t=t.replace(/(\d+) (h|min)\b/g,(m,n,u)=>n+' '+(u==='h'?(+n===1?'hour':'hours'):(+n===1?'minute':'minutes')));
  t=t.replace(/\+/g,ms?' tambah ':' plus ').replace(/−/g,ms?' tolak ':' minus ').replace(/×/g,ms?' darab ':' times ').replace(/÷/g,ms?' bahagi ':' divided by ').replace(/%/g,ms?' peratus':' percent');
  t=t.replace(/\s*\(\s*(nisbah|ratio)\s*(\d+)\s*:\s*(\d+)\)/g,(m,w,a,b)=>', '+(ms?'nisbah '+a+' berbanding '+b:'ratio '+a+' to '+b));
  t=t.replace(/(\d+):(\d\d) (am|pm)/g,(m,h,mm,ap)=>h+(+mm?':'+mm:" o'clock")+' '+(ap==='am'?'a.m.':'p.m.'));
  if(!ms)t=t.replace(/\b(\d)(st|nd|rd|th)\b/g,(m,d)=>['','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth'][+d]);
  t=ms?msNums(t):enNums(t);
  if(ms)t=t.replace(/\bsetem\b/g,'stem'); // sebutan biasa
  if(ms)t=t.replace(/\bper(dua|tiga|empat|lima|enam|tujuh|lapan|sembilan|sepuluh|seratus)\b/g,'per $1');
  t=t.replace(/\s+/g,' ').replace(/\s+([?.,!])/g,'$1').replace(/\.{2,}/g,'.').trim().slice(0,320);return t.charAt(0).toUpperCase()+t.slice(1);
}
function msNums(t){
  const W=n=>+n===0?'sifar':wMs(+n);
  return t.replace(/\bke-(\d+)/g,(m,n)=>+n===1?'pertama':'ke'+W(n))
   .replace(/(\d{1,2}):(\d\d)/g,(m,h,mm)=>'pukul '+W(h)+(+mm?' '+W(mm)+' minit':''))
   .replace(/(\d+)\.(\d+)/g,(m,a,b)=>W(a)+' perpuluhan '+b.split('').map(W).join(' '))
   .replace(/\d+/g,n=>W(n));
}
function enNums(t){ // nombor besar ditulis penuh supaya disebut betul (bukan 'two three four five')
  return t.replace(/(\d+)\.(\d+)/g,(m,a,b)=>wEn(+a)+' point '+b.split('').map(d=>wEn(+d)).join(' '))
   .replace(/(^|[^\d:])(\d{3,5})(?![\d:])/g,(m,p,n)=>p+wEn(+n).replace(/ thousand (?!and )/,' thousand, '));
}
const TTSC=new Map();let curAudio=null,AUD=null,VSTAT='';
const SILENT='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
function unlockAudio(){if(AUD)return;try{AUD=new Audio();AUD.src=SILENT;const p=AUD.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
function setV(st){VSTAT=st;const b=document.querySelector('.say');if(b){b.classList.toggle('busy',st==='load');b.classList.toggle('off',st==='err'||st==='quota')}const n=document.getElementById('vnote');if(n){n.hidden=!(st==='err'||st==='quota');n.textContent=tr(st==='quota'?T('Suara cikgu sedang berehat sekejap. Cuba tekan 🔊 sebentar lagi.','The teacher’s voice is taking a short break. Try 🔊 again soon.'):T('Suara tidak dapat dimuatkan. Semak sambungan internet.','Voice can’t load. Check your internet connection.'))}}
async function sha256(t){const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return[...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,'0')).join('')}
const AUDV='__BUILD__';
function ttsUrl(text,v){const k=v+ST.lang+text;if(TTSC.has(k))return TTSC.get(k);
  // Suara hanya dari storan (fail MP3 yang dah dijana & disemak). App TIDAK menjana suara semasa murid bermain,
  // jadi berapa ramai pengguna pun, tiada had kadar Google & tiada menunggu.
  const p=(async()=>{const L=ST.lang==='en'?'en':'ms',u=`${CFG.url}/storage/v1/object/public/tts/m2/${v}/${L}/${await sha256('v3|'+v+'|'+L+'|'+text)}.mp3`;
    // ?b= ikut versi app: elak jawapan lama "fail tiada" yang tersimpan di phone/CDN selepas suara baru dijana
    let miss=0;for(let t=0;t<4;t++){let r;const q=t===0?`${u}?b=${AUDV}`:`${u}?r=${Date.now()}${t}`;
      try{r=await fetch(q,{cache:t===0?'default':'no-store'})}catch(e){await new Promise(z=>setTimeout(z,700*(t+1)));continue}
      if(r.ok){const b=await r.blob();if(b.size>500)return URL.createObjectURL(b)}
      else if(r.status===400||r.status===404){if(++miss>=2)throw new Error('NONE')}
      await new Promise(z=>setTimeout(z,400*(t+1)))}
    throw new Error('NET')})();
  TTSC.set(k,p);p.catch(e=>{if(!e||e.message!=='NONE')TTSC.delete(k)});return p}
function stopVoice(){if(curAudio){try{curAudio.pause()}catch(e){}curAudio=null}}
function speakView(){const vi=V.view??V.i;if(vi===V.i&&V.picked==null)return speakQ(vi);const q=V.qs[vi];ttsUrl(sayText(q),q.vo||(vi%2?'m':'f')).then(u=>{stopVoice();curAudio=AUD||new Audio();curAudio.src=u;const p=curAudio.play();if(p&&p.catch)p.catch(()=>{})}).catch(e=>setV(e&&e.message==='NONE'?'':'err'))}
function speakQ(i){if(!ST.sound||!CFG.url)return;const q=V.qs[i],v=q.vo||(i%2?'m':'f');
  setV('load');
  ttsUrl(sayText(q),v).then(u=>{if(V.v!=='play'||V.i!==i||V.picked!=null)return;stopVoice();setV('');curAudio=AUD||new Audio();curAudio.src=u;const p=curAudio.play();if(p&&p.catch)p.catch(()=>setV('tap'))}).catch(e=>{if(V.v==='play'&&V.i===i)setV(e&&e.message==='NONE'?'':e&&e.message==='QUOTA'?'quota':'err')});
  prefetch(i+1,2)}
function prefetch(from,k){if(!ST.sound||!CFG.url||!V.qs)return;for(let j=from;j<from+k&&j<V.qs.length;j++)ttsUrl(sayText(V.qs[j]),V.qs[j].vo||(j%2?'m':'f')).catch(()=>{})}

/* ---------- online ---------- */
async function rpc(fn,args){
  if(!CFG.url)throw new Error('NET');
  const h={'Content-Type':'application/json',apikey:CFG.key};if(!CFG.key.startsWith('sb_'))h.Authorization='Bearer '+CFG.key;
  let r;try{r=await fetch(CFG.url+'/rest/v1/rpc/'+fn,{method:'POST',headers:h,body:JSON.stringify(args)})}catch(e){throw new Error('NET')}
  const j=await r.json().catch(()=>null);if(!r.ok)throw new Error((j&&j.message)||'NET');return j;
}
const errMsg=e=>tr(UI.E[e.message]||UI.E.NET);
async function submitScore(rec){
  return rpc('mk_submit_score',{p_token:ST.online.token,p_bab_id:rec.id,p_score:rec.score,p_correct:rec.ok,p_total:rec.n,p_duration_ms:rec.ms});
}
async function flushPending(){
  if(!ST.online||!ST.pending.length)return;const left=[];
  for(const rec of ST.pending){try{await submitScore(rec);await new Promise(r=>setTimeout(r,21000))}catch(e){if(e.message==='NET'||e.message==='TOO_FAST')left.push(rec)}}
  ST.pending=left;save();
}

/* ---------- navigasi ---------- */
const app=document.getElementById('app');
let V={v:'home'},timer=null,tok=0;
function go(v,p){stopTimer();stopVoice();V=Object.assign({v},p||{});render();window.scrollTo(0,0)}
function stopTimer(){if(timer){clearInterval(timer);timer=null}}
function render(){app.innerHTML=bar()+(VIEWS[V.v]||VIEWS.home)();const f=app.querySelector('[autofocus]');if(f&&V.v!=='play')f.focus();if(V.after){const a=V.after;V.after=null;a()}if(V.v==='play'){if(VSTAT==='err'||VSTAT==='quota')setV(VSTAT);const vi=V.view??V.i,q=V.qs[vi],rec=V.rec[vi];app.querySelectorAll('[data-a="box"]').forEach(g=>{if(!rec)return;g.classList.add('done');const k=q.opts.findIndex(o=>(o&&o.ms!=null?o.ms:o)===g.dataset.o);if(k===q.ans)g.classList.add('good');else if(k===rec.picked)g.classList.add('bad')})}if(V.v==='play'&&V.picked==null&&V.view===V.i&&V.saidI!==V.i){if(V.i===0)prefetch(1,V.qs.length);V.saidI=V.i;VSTAT='';speakQ(V.i)}}
function bar(){
  const back=V.v==='home'?'':`<button class="ic" data-a="back" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
  return `<header class="top">${back}<button class="brand" data-a="home" aria-label="${MAIN_NAME} · ${APP_NAME}"><svg viewBox="0 0 140 150" aria-hidden="true"><use href="#i-logo"/></svg><span class="bn"><b>Jaguh <i>Sekolah</i></b><small>Matematik</small></span></button>
  <div class="tools"><button class="ic" data-a="sound" aria-label="${tr(UI.sound)}"><svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/>${ST.sound?'<path d="M16 8a5 5 0 010 8M18.5 5.5a9 9 0 010 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>':'<path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'}</svg></button>
  ${EN_ON?`<div class="lang" role="group"><button data-a="lang" data-l="ms" class="${ST.lang==='ms'?'on':''}">BM</button><button data-a="lang" data-l="en" class="${ST.lang==='en'?'on':''}">EN</button></div>`:''}</div></header>`;
}
function backOf(){const v=V.v;if(v==='year'||v==='board'||v==='acct')return['home'];if(v==='bab')return['year',{t:BAB[V.id].tahun}];if(v==='play'||v==='result')return['bab',{id:V.id}];return['home']}

/* ---------- paparan ---------- */
const VIEWS={
home(){
  const yrs=[1,2,3].map(t=>{const ids=CH[t].map(b=>b.id),got=ids.reduce((s,id)=>s+(ST.prog[id]?babStars(id):0),0),max=ids.reduce((s,id)=>s+babMax(id),0),pct=Math.round(100*got/max);
    return `<button class="yr" style="--c:${TCOL[t]}" data-a="year" data-t="${t}"><span class="yn">${t}</span><span class="yt"><b>${tr(UI.year)} ${t}</b><small>${CH[t].length} ${tr(UI.chaps)}</small></span><span class="meter"><i style="width:${pct}%"></i></span><span class="pc">${pct}%</span></button>`}).join('');
  const who=ST.name?`<div class="hello"><div><b>${tr(UI.hi)}, ${esc(ST.name)}!</b><small>${fmtN(totalPts())} ${tr(UI.score).toLowerCase()} · ${totalStars()} ★</small></div><button class="link" data-a="rename">✎</button></div>`
    :`<form class="namef" data-f="name"><label for="nm">${tr(UI.name)}</label><div class="row"><input id="nm" maxlength="20" autocomplete="off" autofocus><button class="btn">${tr(UI.go)}</button></div></form>`;
  return `<main class="wrap"><section class="hero"><div class="ht"><h1>${APP_NAME}</h1><p>${tr(UI.tag)}</p></div><svg class="hpic" viewBox="0 0 260 170"><use href="#i-hero"/></svg></section>${who}
  <section class="yrs">${yrs}</section><div class="duo"><button class="btn big alt" data-a="board">${tr(UI.board)}</button><button class="btn big ghost" data-a="acct">${ST.online?esc(ST.online.nickname):tr(UI.acct)}</button></div></main>`;
},
year(){
  const t=V.t,list=CH[t].map(b=>{const open=babOpen(b.id),p=P(b.id);
    return `<button class="bab ${open?'':'lock'}" style="--c:${TCOL[t]}" data-a="${open?'bab':'none'}" data-id="${b.id}" ${open?'':'aria-disabled="true"'}><span class="bn"><small>${tr(UI.chap)}</small>${b.n}</span><span class="bt"><b>${rich(b.t)}</b><small>${open?`${babStars(b.id)}/${babMax(b.id)} ★${p.qb?` · ${tr(UI.best)} ${fmtN(p.qb)}`:''}`:tr(UI.locked)}</small></span>${open?'':'<svg class="lk" viewBox="0 0 24 24"><use href="#i-lock"/></svg>'}</button>`}).join('');
  return `<main class="wrap"><h2 class="ttl" style="--c:${TCOL[t]}">${tr(UI.year)} ${t}</h2><div class="babs">${list}</div>
  <label class="tog"><input type="checkbox" data-a="openAll" ${ST.openAll?'checked':''}> ${tr(UI.openAll)}</label></main>`;
},
bab(){
  const b=BAB[V.id],p=P(b.id),c=TCOL[b.tahun];
  const nodes=b.st.map((s,i)=>{const open=stageOpen(b.id,i),st=p.st[i]||0;
    return `<li class="${open?'':'lock'} ${st?'done':''}"><button data-a="${open?'play':'none'}" data-s="${i}" ${open?'':'aria-disabled="true"'}><span class="dot">${open?i+1:'<svg viewBox="0 0 24 24"><use href="#i-lock"/></svg>'}</span><span class="sl"><small>${tr(UI.stage)} ${i+1}</small><b>${rich(s.t)}</b></span>${starRow(st)}</button></li>`}).join('');
  const qo=quizOpen(b.id);
  return `<main class="wrap" style="--c:${c}"><p class="crumb">${tr(UI.year)} ${b.tahun} · ${tr(UI.chap)} ${b.n}</p><h2 class="ttl">${rich(b.t)}</h2>
  <ol class="path">${nodes}<li class="quiz ${qo?'':'lock'}"><button data-a="${qo?'quiz':'none'}" ${qo?'':'aria-disabled="true"'}><span class="dot"><svg viewBox="0 0 32 32"><use href="#i-trophy"/></svg></span><span class="sl"><small>${QUIZ_Q} ${tr(UI.q).toLowerCase()}</small><b>${tr(UI.quiz)}</b>${p.qb?`<small>${tr(UI.best)}: ${fmtN(p.qb)} ${tr(UI.score).toLowerCase()} · ${p.qc}/${QUIZ_Q}</small>`:qo?'':`<small>${tr(UI.quizOpen)}</small>`}</span>${starRow(p.qs||0)}</button></li></ol></main>`;
},
play(){
  const quiz=V.mode==='quiz',vi=V.view??V.i,past=vi<V.i,q=V.qs[vi],rec=V.rec[vi],done=!!rec;
  const opts=q.opts.map((o,k)=>{let cl='';if(done){if(k===q.ans)cl='ok';else if(k===rec.picked)cl='no';else cl='dim'}
    return `<button class="opt ${cl}" data-a="ans" data-k="${k}" ${done?'tabindex="-1" aria-disabled="true"':''}>${rich(o)}</button>`}).join('');
  const fb=done?`<div class="fb ${rec.right?'good':'bad'}" role="status"><div><b>${past?tr(rec.right?T('Kamu jawab betul','You got this right'):T('Kamu jawab salah','You got this wrong')):rec.picked===-1?tr(UI.timeUp):tr(rec.fb)}</b>${rec.right?(quiz&&!past?`<span>+${rec.last} ${tr(UI.score).toLowerCase()}</span>`:''):`<span>${tr(UI.right)}: <strong>${rich(q.opts[q.ans])}</strong></span>`}</div>
    <button class="nx" data-a="next" aria-label="${tr(T('Seterusnya','Next'))}"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>`:'';
  const B=BAB[V.id],crumb=`<p class="pcrumb">${tr(UI.year)} ${B.tahun} · ${tr(UI.chap)} ${B.n}: ${rich(B.t)}<br><b>${quiz?`${tr(UI.quiz)} ${B.n}`:`${tr(UI.stage)} ${V.s+1}: ${rich(B.st[V.s].t)}`}</b></p>`;
  const canBack=vi>0&&(!quiz||V.rec[V.i]),canFwd=done;
  const arrow=(a,ok,d,lbl)=>`<button class="arw" data-a="${ok?a:'none'}" ${ok?'':'disabled'} aria-label="${lbl}"><svg viewBox="0 0 24 24"><path d="${d}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
  const head=crumb+`<div class="ph">${arrow('prev',canBack,'M15 5l-7 7 7 7',tr(T('Soalan sebelum','Previous question')))}<span class="pq">${tr(UI.q)} ${vi+1}/${V.qs.length}${past?` <em>${tr(T('ulang lihat','review'))}</em>`:''}</span>${quiz?`<span class="pts">${fmtN(V.score)} <small>${tr(UI.score).toLowerCase()}</small></span>`:`<span class="pts">${V.ok} ✓</span>`}${arrow('next',canFwd,'M9 5l7 7-7 7',tr(T('Seterusnya','Next')))}</div>
  <div class="prog"><i style="width:${100*(V.i+(V.rec[V.i]?1:0))/V.qs.length}%"></i></div>${quiz&&!past&&!done?`<div class="timer"><i id="tb" style="width:${100*V.left/V.tl}%"></i></div>`:''}`;
  return `<main class="wrap play ${past?'past':''}" style="--c:${TCOL[BAB[V.id].tahun]}">${head}<section class="card"><div class="qrow"><p class="qt">${rich(q.q)}</p>${ST.sound?`<button class="say ${VSTAT==='load'&&!past?'busy':''}" data-a="say" aria-label="${tr(T('Dengar soalan','Listen'))}"><svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8a5 5 0 010 8M18.5 5.5a9 9 0 010 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>`:''}</div>${q.eq?`<p class="eq">${rich(q.eq)}</p>`:''}${q.vis?`<div class="vbox">${tr(q.vis)}</div>`:''}${ST.sound?`<p class="vnote" id="vnote" hidden></p>`:''}</section>
  <div class="opts ${q.opts.some(o=>!/^<svg/.test(tr(o))&&tr(o).length>14)?'wide':''} ${q.opts.some(o=>/^<svg/.test(tr(o)))?'pics':''}">${opts}</div>${fb}</main>`;
},
result(){
  const r=V.r,quiz=r.mode==='quiz',b=BAB[r.id],nextOk=!quiz&&r.stars>0&&r.s<b.st.length-1;
  let onl='';if(quiz){if(r.net==='sending')onl=`<p class="note">${tr(UI.loading)}</p>`;else if(r.net&&r.net.rank)onl=`<p class="note ok">${tr(UI.sent)} · ${tr(UI.rank)}: <b>#${r.net.rank}</b> / ${r.net.players}</p>`;else if(r.net==='queued')onl=`<p class="note">${tr(UI.queued)}</p>`;
    else if(!ST.online)onl=`<p class="note">${tr(UI.join)} <button class="link" data-a="acct">${tr(UI.register)}</button></p>`}
  const msg=r.stars===3?T('Cemerlang!','Excellent!'):r.stars===2?T('Bagus!','Great job!'):r.stars===1?T('Lulus!','You passed!'):T('Cuba lagi!','Try again!');
  return `<main class="wrap res" style="--c:${TCOL[b.tahun]}"><section class="card center"><div class="bigstars">${starRow(r.stars)}</div><h2>${tr(msg)}</h2>
  <p class="sc"><b>${r.ok}</b>/${r.n} ${tr(T('betul','correct'))}</p>${quiz?`<p class="pts big">${fmtN(r.score)} ${tr(UI.score).toLowerCase()}${r.newBest?` <em>${tr(T('Rekod baru!','New best!'))}</em>`:''}</p>`:''}
  ${!quiz&&r.stars===0?`<p class="note">${tr(UI.fail)}</p>`:''}${onl}</section>
  <div class="duo">${nextOk?`<button class="btn big" data-a="play" data-s="${r.s+1}">${tr(UI.next)}</button>`:''}${!quiz&&r.s===b.st.length-1&&quizOpen(b.id)?`<button class="btn big" data-a="quiz">${tr(UI.quiz)}</button>`:''}
  <button class="btn big alt" data-a="${quiz?'quiz':'play'}" data-s="${r.s}">${tr(UI.again)}</button><button class="btn big ghost" data-a="bab" data-id="${r.id}">${tr(UI.back)}</button></div></main>`;
},
board(){
  const tab=V.tab||'me';const tabs=`<div class="tabs"><button data-a="tab" data-t="me" class="${tab==='me'?'on':''}">${tr(UI.me)}</button><button data-a="tab" data-t="online" class="${tab==='online'?'on':''}">${tr(UI.online)}</button></div>`;
  if(tab==='me'){
    const yrs=[1,2,3].map(t=>`<h3 style="--c:${TCOL[t]}">${tr(UI.year)} ${t}</h3><table class="tbl"><tbody>${CH[t].map(b=>{const p=ST.prog[b.id];return `<tr><td>${b.n}. ${rich(b.t)}</td><td class="r">${p&&p.qb?fmtN(p.qb):'–'}</td><td class="r s">${p?babStars(b.id):0}/${babMax(b.id)} ★</td></tr>`}).join('')}</tbody></table>`).join('');
    const h=ST.hist.slice(0,10).map(x=>`<li><span>${tr(UI.year)} ${BAB[x.id].tahun} · ${rich(BAB[x.id].t)}</span><b>${fmtN(x.score)}</b><small>${x.ok}/${x.n} · ${new Date(x.at).toLocaleDateString(ST.lang==='ms'?'ms-MY':'en-MY')}</small></li>`).join('');
    return `<main class="wrap"><h2 class="ttl">${tr(UI.board)}</h2>${tabs}<div class="kpis"><div><b>${fmtN(totalPts())}</b><small>${tr(UI.total)}</small></div><div><b>${totalStars()}</b><small>${tr(UI.stars)}</small></div><div><b>${ST.hist.length}</b><small>${tr(T('Kuiz dijawab','Quizzes taken'))}</small></div></div>
    <h3>${tr(UI.recent)}</h3>${h?`<ul class="hist">${h}</ul>`:`<p class="note">${tr(UI.none)}</p>`}${yrs}</main>`;
  }
  const f=V.f||(V.f={tahun:ST.online?String(ST.online.tahun):'',bab:'',period:'week',mine:false});
  const babOpts=f.tahun?CH[+f.tahun].map(b=>`<option value="${b.id}" ${f.bab===b.id?'selected':''}>${b.n}. ${esc(tr(b.t))}</option>`).join(''):'';
  const filters=`<div class="filters"><select data-a="flt" data-k="tahun"><option value="">${tr(UI.all)}</option>${[1,2,3].map(t=>`<option value="${t}" ${f.tahun==t?'selected':''}>${tr(UI.year)} ${t}</option>`).join('')}</select>
    <select data-a="flt" data-k="bab" ${f.tahun?'':'disabled'}><option value="">${tr(UI.allBab)}</option>${babOpts}</select>
    <div class="seg"><button data-a="per" data-p="week" class="${f.period==='week'?'on':''}">${tr(UI.week)}</button><button data-a="per" data-p="all" class="${f.period==='all'?'on':''}">${tr(UI.ever)}</button></div>
    ${ST.online&&ST.online.sekolah?`<label class="tog"><input type="checkbox" data-a="mine" ${f.mine?'checked':''}> ${tr(UI.school)}</label>`:''}</div>`;
  let body;
  if(V.lb==='loading'||!V.lb)body=`<p class="note">${tr(UI.loading)}</p>`;
  else if(V.lb==='err')body=`<p class="note">${tr(UI.offline)}</p>`;
  else if(!V.lb.length)body=`<p class="note">${tr(UI.empty)}</p>`;
  else body=`<ol class="lb">${V.lb.map(r=>`<li class="${ST.online&&r.nickname===ST.online.nickname?'me':''} ${r.rank<=3?'top'+r.rank:''}"><span class="rk">${r.rank}</span><span class="who"><b>${esc(r.nickname)}</b><small>${esc(r.sekolah||'')}${r.negeri?' · '+esc(r.negeri):''} · ${tr(UI.year)} ${r.tahun}</small></span><span class="pt">${fmtN(r.points)}</span></li>`).join('')}</ol>`;
  const mine=V.my&&V.my.rank?`<div class="myrank">${tr(UI.myRank)}: <b>#${V.my.rank}</b> / ${V.my.players} ${tr(UI.players)} · ${fmtN(V.my.points)} ${tr(UI.score).toLowerCase()}</div>`:'';
  const cta=ST.online?'':`<div class="cta"><p>${tr(UI.join)}</p><button class="btn" data-a="acct">${tr(UI.register)}</button></div>`;
  if(!V.lb)V.after=loadLB;
  return `<main class="wrap"><h2 class="ttl">${tr(UI.board)}</h2>${tabs}${filters}${mine}${body}${cta}</main>`;
},
acct(){
  if(ST.online){const o=ST.online;
    return `<main class="wrap"><h2 class="ttl">${tr(UI.acct)}</h2><section class="card"><p class="who1"><b>${esc(o.nickname)}</b></p>
    <form class="form" data-f="prof"><label>${tr(UI.year)}<select id="f_t">${[1,2,3].map(t=>`<option value="${t}" ${o.tahun==t?'selected':''}>${tr(UI.year)} ${t}</option>`).join('')}</select></label>
    <label>${tr(UI.sekolah)}<input id="f_s" maxlength="60" value="${esc(o.sekolah||'')}"></label><label>${tr(UI.negeri)}<select id="f_n"><option value=""></option>${NEGERI.map(n=>`<option ${o.negeri===n?'selected':''}>${n}</option>`).join('')}</select></label>
    <p class="err" id="err">${V.err||''}</p><button class="btn">${tr(UI.saveP)}</button></form><button class="link" data-a="logout">${tr(UI.logout)}</button></section></main>`}
  const mode=V.mode||'reg';
  const tabs=`<div class="tabs"><button data-a="am" data-m="reg" class="${mode==='reg'?'on':''}">${tr(UI.register)}</button><button data-a="am" data-m="login" class="${mode==='login'?'on':''}">${tr(UI.login)}</button></div>`;
  const reg=`<form class="form" data-f="reg"><label>${tr(UI.nick)}<input id="f_k" maxlength="20" autocomplete="off" value="${esc(V.nk||ST.name||'')}" required></label>
    <label>${tr(UI.pin)}<input id="f_p" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="off" required></label>
    <label>${tr(UI.year)}<select id="f_t"><option value=""></option>${[1,2,3].map(t=>`<option value="${t}">${tr(UI.year)} ${t}</option>`).join('')}</select></label>
    <label>${tr(UI.sekolah)}<input id="f_s" maxlength="60" placeholder="SK …"></label><label>${tr(UI.negeri)}<select id="f_n"><option value=""></option>${NEGERI.map(n=>`<option>${n}</option>`).join('')}</select></label>
    <p class="hint">${tr(UI.pinNote)}</p><p class="err" id="err">${V.err||''}</p><button class="btn big">${tr(UI.register)}</button></form>`;
  const log=`<form class="form" data-f="login"><label>${tr(UI.nick)}<input id="f_k" maxlength="20" autocomplete="off" required></label><label>${tr(UI.pin)}<input id="f_p" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="off" required></label><p class="err" id="err">${V.err||''}</p><button class="btn big">${tr(UI.login)}</button></form>`;
  return `<main class="wrap"><h2 class="ttl">${tr(UI.acct)}</h2><p class="note">${tr(UI.join)}</p>${tabs}<section class="card">${mode==='reg'?reg:log}</section></main>`;
}};

/* ---------- permainan ---------- */
function makeSet(gens,n,min){ // n soalan berbeza; jika ruang soalan kecil, hanya yang unik (sekurang-kurangnya 'min')
  min=min||n;const out=[],seen=new Set(),ansN={},sig=new Set(),gnN={};
  const ak=q=>q.ak||okey(q.opts[q.ans]),ck=q=>okey(q.q)+'|'+(q.eq||'')+'|'+ak(q)+'|'+(q.uk||''),vk=q=>okey(q.q)+'|'+(typeof q.vis==='string'?q.vis.replace(/fill="#[0-9a-f]+"/g,''):'')+(q.ak?'pic':'');
  for(let k=0;out.length<n&&k<n*60;k++){
    const q=genQ(gens(out.length)),key=ck(q);if(seen.has(key))continue; // soalan sama (isi + jawapan) tidak diulang
    if(q.cap&&(gnN[q.gn]||0)>=q.cap)continue; // had bilangan bagi jenis soalan tertentu
    const a=ak(q),used=ansN[a]||0,strict=k<n*25;
    if(used&&(strict||used>=2||sig.has(a+vk(q))))continue;
    seen.add(key);sig.add(a+vk(q));ansN[a]=used+1;gnN[q.gn]=(gnN[q.gn]||0)+1;out.push(q)}
  for(let k=0;out.length<n&&k<n*60;k++){const q=genQ(gens(out.length)),key=ck(q);if(!seen.has(key)&&!(q.cap&&(gnN[q.gn]||0)>=q.cap)){seen.add(key);gnN[q.gn]=(gnN[q.gn]||0)+1;out.push(q)}}
  const vs=new Set(out.map(vk));for(let k=0;out.length<min&&k<min*60;k++){const q=genQ(gens(out.length));if(!vs.has(vk(q))){vs.add(vk(q));out.push(q)}}
  while(out.length<min)out.push(genQ(gens(out.length)));return out}
/* bank soalan tetap (seeded) — supaya suara boleh dijana & disimpan awal */
const BANK_N=20,BANK_V='b2',BANKC={};
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hstr(x){let h=2166136261;for(const c of x){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
// Pembetulan Bab 2 selepas bank dijana, mengikut kunci tahap dan nombor dalam tahap.
const T1B2_REVISIONS = {
  k1: {
    3: { choice: ['3 + 4 = 7', '3 + 2 = 5'] },
    5: { choice: ['5 + 4 = 9', '3 + 4 = 7'] },
    18: { icon: ['hat', 'apple'], text: T('Ada 7 epal dan 1 epal. Berapakah jumlah epal?', 'There are 7 apples and 1 more apple. How many apples are there altogether?') },
  },
  k2: {
    17: { icon: ['bus', 'ball'], text: T('Ada 8 bola. Priya mengambil 6 bola. Berapakah bola yang tinggal?', 'There are 8 balls. Priya takes 6 balls. How many balls are left?') },
    18: { icon: ['balloon', 'apple'], text: T('Berapakah beza antara bilangan epal dengan bilangan telefon?', 'What is the difference between the number of apples and phones?') },
    20: { icon: ['plane', 'umbrella'], text: T('Ada 5 payung. Kavitha mengambil 1 payung. Berapakah payung yang tinggal?', 'There are 5 umbrellas. Kavitha takes 1 umbrella. How many umbrellas are left?') },
  },
  k3: {
    3: { text: T("Daripada 72, berapakah yang perlu ditolak supaya tinggal 17?", "How much must be subtracted from 72 to leave 17?") },
    4: { text: T("Aiman ada 20 pemadam. Sarah ada 28 lebih. Berapakah pemadam Sarah?", "Aiman has 20 erasers. Sarah has 28 more than Aiman. How many erasers does Sarah have?") },
    5: { text: T('Jun Wei ada 27 kereta mainan. Selepas menerima hadiah daripada Kumari, jumlahnya 38. Berapakah kereta mainan yang diberi?', 'Jun Wei has 27 toy cars. After Kumari gives him some, he has 38. How many toy cars does Kumari give him?') },
    8: { text: T("Dina ada 95 pembaris. Amir ada 13 kurang. Berapakah pembaris Amir?", "Dina has 95 rulers. Amir has 13 fewer than Dina. How many rulers does Amir have?") },
    9: { text: T("Ravi ada 20 limau. Nurul memberi 23 lagi kepada Ravi. Berapakah jumlahnya?", "Ravi has 20 oranges. Nurul gives Ravi 23 more. How many does Ravi have altogether?") },
    11: { text: T("Dayang ada 70 pelekat. Dayang memberi 49 kepada Priya. Berapakah baki pelekat Dayang?", "Dayang has 70 stickers and gives 49 to Priya. How many stickers does Dayang have left?") },
    12: { text: T("Hana ada 73 bola. Aisyah ada 29 kurang. Berapakah bola Aisyah?", "Hana has 73 balls. Aisyah has 29 fewer. How many balls does Aisyah have?") },
    13: { text: T("Zaki ada 13 manik. Zura ada 15 lebih. Berapakah manik Zura?", "Zaki has 13 beads. Zura has 15 more. How many beads does Zura have?") },
    14: { text: T("Lina menambah biskut Faiz daripada 16 kepada 31. Berapakah biskut yang Lina beri?", "Lina increases Faiz's biscuits from 16 to 31. How many biscuits does Lina give him?") },
    15: { text: T("Muthu ada 46 bendera merah dan 47 bendera biru. Berapakah jumlahnya?", "Muthu has 46 red flags and 47 blue flags. How many flags altogether?") },
    16: { text: T("Ravi menambah 33 pensel kepada 63 pensel Maya. Berapakah jumlahnya?", "Ravi adds 33 pencils to Maya's 63 pencils. How many pencils are there altogether?") },
    17: { text: T("Jun Wei ada 67 kad dan memberi 16 kepada Lina. Berapakah baki kad Jun Wei?", "Jun Wei has 67 cards and gives 16 to Lina. How many cards does Jun Wei have left?") },
    18: { text: T("Kumari memberi epal kepada Ali. Daripada 38, tinggal 26. Berapakah bahagian Ali?", "Kumari gives some apples to Ali. Of the 38 apples, 26 remain. How many apples does Ali get?") },
    19: { text: T("Samir ada 25 butang. Selvi ada 17 kurang. Berapakah butang Selvi?", "Samir has 25 buttons. Selvi has 17 fewer. How many buttons does Selvi have?") },
    20: { text: T("Arif ada 41 klip kertas merah dan 21 klip kertas biru. Berapakah jumlahnya?", "Arif has 41 red paper clips and 21 blue paper clips. How many paper clips altogether?") },
  },
  k4: {
    5: { text: T("Farah memberi 12 pisang sama rata kepada 3 kawan. Berapakah pisang untuk setiap kawan?", "Farah shares 12 bananas equally among 3 friends. How many bananas does each friend receive?") },
    6: { text: T("Danish memberi 15 oren kepada 3 kawan sama rata. Berapakah bahagian setiap kawan?", "Danish shares 15 oranges equally among 3 friends. How many oranges does each friend receive?") },
    14: { text: T("Aisyah memberi 6 kek cawan sama rata kepada 2 kawan. Berapakah kek cawan untuk setiap kawan?", "Aisyah shares 6 cupcakes equally among 2 friends. How many cupcakes does each friend receive?") },
    15: { icon: ['plane', 'pencil'] },
    20: { text: T("Priya memberi 6 bunga sama rata kepada 2 kawan. Berapakah bunga untuk setiap kawan?", "Priya shares 6 flowers equally among 2 friends. How many flowers does each friend receive?") },
  },
};
function reviseT1B2Question(question, revision) {
  if (revision.text) question.q = revision.text;
  if (revision.icon) {
    const [oldIcon, newIcon] = revision.icon;
    question.vis = question.vis.replaceAll(`href="#i-${oldIcon}"`, `href="#i-${newIcon}"`);
  }
  if (revision.choice) {
    const [oldChoice, newChoice] = revision.choice;
    question.opts = question.opts.map(choice => choice === oldChoice ? newChoice : choice);
  }
  return question;
}
// Ayat BM yang disemak untuk bank Tahun 1, mengikut bab, kunci tahap dan nombor soalan.
const BM_TAHUN_1 = {
  t1b2: {
    k1: {
      2: "Ada 2 ekor ikan. Kemudian, datang lagi 2 ekor ikan. Berapa ekor ikan yang ada sekarang?",
      6: "Ada 4 biji cawan dan 1 biji lagi. Berapakah jumlah cawan?",
      7: "Ada 3 potong tembikai dan 5 potong lagi. Berapa potong tembikai semuanya?",
      8: "Ada 4 buah bas dan 2 buah lagi. Berapakah jumlah bas?",
      9: "Ada 4 ekor burung. Kemudian, datang lagi 3 ekor burung. Berapa ekor burung yang ada sekarang?",
      11: "Ada 7 buah topi dan 3 buah lagi. Berapakah jumlah topi?",
      13: "Ada 7 ekor siput. Kemudian, datang lagi 2 ekor siput. Berapa ekor siput yang ada sekarang?",
      15: "Ada 2 biji mangga dan 1 biji lagi. Berapakah jumlah mangga?",
      16: "Ada 5 buah basikal dan 4 buah lagi. Berapakah jumlah basikal?",
      17: "Ada 6 kon aiskrim dan 1 kon lagi. Berapa kon aiskrim semuanya?",
      18: "Ada 7 biji epal dan 1 biji lagi. Berapakah jumlah epal?",
      19: "Ada 2 ekor kucing. Kemudian, datang lagi 3 ekor kucing. Berapa ekor kucing yang ada sekarang?",
      20: "Ada 3 buah kereta dalam setiap kumpulan. Berapakah jumlah kereta dalam kedua-dua kumpulan?",
    },
    k2: {
      1: "Ada 9 ekor arnab. Seekor arnab pergi. Berapa ekor arnab yang tinggal?",
      3: "Ada 5 biji belon. Ali mengambil 2 biji belon. Berapa biji belon yang tinggal?",
      5: "Berapakah beza antara bilangan kasut dengan bilangan daun?",
      7: "Ada 6 buah buku. Priya mengambil 2 buah buku. Berapa buah buku yang tinggal?",
      14: "Berapakah beza antara bilangan pisang dengan bilangan katak?",
      15: "Ada 10 biji strawberi. Jun Wei makan sebiji strawberi. Berapa biji strawberi yang tinggal?",
      16: "Ada 9 ekor itik. Kemudian, 2 ekor itik pergi. Berapa ekor itik yang tinggal?",
      17: "Ada 8 biji bola. Priya mengambil 6 biji bola. Berapa biji bola yang tinggal?",
      19: "Ada 5 batang pensel. Hana mengambil 2 batang pensel. Berapa batang pensel yang tinggal?",
      20: "Ada 5 kaki payung. Kavitha mengambil sekaki payung. Berapa kaki payung yang tinggal?",
    },
    k3: {
      4: "Aiman ada 20 ketul pemadam. Sarah ada 28 ketul lebih. Berapakah jumlah pemadam Sarah?",
      5: "Jun Wei ada 27 buah kereta mainan. Kumari memberi beberapa buah kepada Jun Wei. Kini jumlahnya 38. Berapakah yang Kumari beri?",
      6: "Arif ada 31 biji belon dan Ali ada 25 biji belon. Berapakah beza bilangan belon mereka?",
      8: "Dina ada 95 batang pembaris. Amir ada 13 batang kurang. Berapakah jumlah pembaris Amir?",
      9: "Ravi ada 20 biji limau. Nurul memberi 23 biji lagi kepada Ravi. Berapakah jumlah limau Ravi?",
      10: "Siti ada 44 biji guli merah dan 30 biji guli biru. Berapakah jumlah guli Siti?",
      11: "Dayang ada 70 keping pelekat. Dayang memberi 49 keping kepada Priya. Berapakah baki pelekat Dayang?",
      12: "Hana ada 73 biji bola. Aisyah ada 29 biji kurang. Berapakah jumlah bola Aisyah?",
      13: "Zaki ada 13 butir manik. Zura ada 15 butir lebih. Berapakah jumlah manik Zura?",
      14: "Lina memberi biskut kepada Faiz. Bilangan biskut Faiz naik daripada 16 kepada 31 keping. Berapa keping yang diberi?",
      15: "Muthu ada 46 helai bendera merah dan 47 helai bendera biru. Berapakah jumlah bendera Muthu?",
      16: "Maya ada 63 batang pensel. Ravi memberi 33 batang lagi kepada Maya. Berapakah jumlah pensel Maya?",
      17: "Jun Wei ada 67 keping kad. Jun Wei memberi 16 keping kepada Lina. Berapakah baki kad Jun Wei?",
      18: "Kumari ada 38 biji epal. Selepas memberi epal kepada Ali, baki epalnya 26 biji. Berapakah yang diterima Ali?",
      19: "Samir ada 25 butir butang. Selvi ada 17 butir kurang. Berapakah jumlah butang Selvi?",
      20: "Arif ada 41 klip kertas merah dan 21 klip kertas biru. Berapakah jumlah klip kertas Arif?",
    },
    k4: {
      3: "Ada 3 kumpulan lebah. Setiap kumpulan ada 2 ekor lebah. Berapa ekor lebah semuanya?",
      4: "Ada 5 kumpulan bola. Setiap kumpulan ada 5 biji bola. Berapa biji bola semuanya?",
      5: "Farah mengagihkan 12 biji pisang sama rata kepada 3 orang kawan. Berapa biji untuk setiap kawan?",
      6: "Danish mengagihkan 15 biji oren sama rata kepada 3 orang kawan. Berapa biji untuk setiap kawan?",
      8: "Ada 2 kumpulan cawan. Setiap kumpulan ada 10 biji cawan. Berapa biji cawan semuanya?",
      11: "Ada 2 kumpulan kapal terbang mainan. Setiap kumpulan ada 5 buah. Berapa buah kapal terbang mainan semuanya?",
      13: "Ada 3 kumpulan rambutan. Setiap kumpulan ada 5 biji rambutan. Berapa biji rambutan semuanya?",
      14: "Aisyah mengagihkan 6 biji kek cawan sama rata kepada 2 orang kawan. Berapa biji untuk setiap kawan?",
      17: "Ada 4 kumpulan kon aiskrim. Setiap kumpulan ada 10 kon. Berapa kon aiskrim semuanya?",
      20: "Priya mengagihkan 6 kuntum bunga sama rata kepada 2 orang kawan. Berapa kuntum untuk setiap kawan?",
    },
  },
  t1b1: {
    4: {
      3: "Priya ada 84 biji bola. Kavitha ada 93 biji bola. Siapakah yang mempunyai bola paling sedikit?",
      8: "Nurul ada 95 keping kad. Arif ada 83 keping kad. Siapakah yang mempunyai kad paling sedikit?",
      10: "Danish ada 94 kuntum bunga. Ali ada 72 kuntum bunga. Siapakah yang mempunyai lebih banyak bunga?",
      14: "Muthu ada 16 batang pensel. Jun Wei ada 36 batang pensel. Siapakah yang mempunyai lebih banyak pensel?",
      15: "Hana ada 38 buah kereta mainan. Mei Ling ada 52 buah kereta mainan. Siapakah yang mempunyai kereta mainan paling sedikit?",
      16: "Wei Jie ada 53 butir manik. Siti ada 14 butir manik. Siapakah yang mempunyai lebih banyak manik?",
      19: "Aiman ada 86 biji epal. Aisyah ada 36 biji epal. Siapakah yang mempunyai lebih banyak epal?",
    },
  },
};
function stageBank(id,s){
  const b=BAB[id],sk=b.st[s]&&b.st[s].sk!=null?b.st[s].sk:s,k=id+'|'+sk;
  if(BANKC[k])return BANKC[k];
  const originalRandom=Math.random;
  Math.random=rng(hstr(BANK_V+'|'+k));
  itemDeckReset();
  try{
    const revisions=id==='t1b2'?T1B2_REVISIONS[sk]:null;
    const teksBM=BM_TAHUN_1[id]?.[sk];
    BANKC[k]=makeSet(()=>b.st[s],BANK_N,STAGE_Q).map((question,i)=>{
      question.vo=i%2?'m':'f';
      question.bk=k+'|'+i;
      const revision=revisions?.[i+1];
      if(revision)reviseT1B2Question(question,revision);
      const ayat=teksBM?.[i+1];
      if(ayat)question.q=T(ayat,question.q.en);
      return question;
    });
  }finally{
    Math.random=originalRandom;
  }
  return BANKC[k];
}
const cloneQ=q=>JSON.parse(JSON.stringify(q));
function pickBank(pools,n){ // pools: senarai bank; selang-seli suara f/m
  const used=new Set(),out=[];
  for(let i=0;out.length<n&&i<n*4;i++){const pool=shuf(pools[i%pools.length]),want=out.length%2?'m':'f';
    const q=pool.find(q=>!used.has(q.bk)&&q.vo===want)||pool.find(q=>!used.has(q.bk));if(q){used.add(q.bk);out.push(cloneQ(q))}}
  return out}
function startStage(id,s){go('play',{id,s,mode:'stage',qs:pickBank([stageBank(id,s)],STAGE_Q),i:0,view:0,rec:[],ok:0,score:0,streak:0,picked:null,t0:Date.now()})}
function startQuiz(id){const b=BAB[id],order=shuf([...b.st.keys()]);const tl=(b.tahun===1?30:25)*1000;
  go('play',{id,s:-1,mode:'quiz',qs:pickBank(order.map(s=>stageBank(id,s)),QUIZ_Q),i:0,view:0,rec:[],ok:0,score:0,streak:0,picked:null,tl,left:tl,t0:Date.now(),after:startTimer})}
function startTimer(){stopTimer();const t=++tok;let last=Date.now();timer=setInterval(()=>{if(t!==tok)return;const now=Date.now();V.left-=now-last;last=now;const el=document.getElementById('tb');if(el)el.style.width=Math.max(0,100*V.left/V.tl)+'%';if(V.left<=0){stopTimer();answer(-1)}},100)}
function answer(k){
  if(V.v!=='play'||V.picked!=null||V.view!==V.i)return;stopTimer();stopVoice();const q=V.qs[V.i],ok=k===q.ans;V.picked=k;V.right=ok;let last=0;
  if(ok){V.ok++;V.streak++;if(V.mode==='quiz'){last=100+Math.round(50*Math.max(0,V.left)/V.tl)+Math.min(50,10*(V.streak-1));V.score+=last}beep('ok')}else V.streak=0;
  V.rec[V.i]={picked:k,right:ok,fb:pick(ok?OKW:BADW),last};render();
}
function next(){if(V.v!=='play')return;stopVoice();
  if(V.view<V.i){V.view++;return render()}
  if(V.picked==null)return;tok++;V.i++;V.view=V.i;V.picked=null;if(V.i>=V.qs.length)return finish();if(V.mode==='quiz'){V.left=V.tl;V.after=startTimer}render()}
function prev(){if(V.v!=='play'||V.view<=0)return;if(V.mode==='quiz'&&!V.rec[V.i])return;stopVoice();V.view--;render()}
function finish(){
  const n=V.qs.length,stars=starsOf(V.ok,n),p=P(V.id),r={id:V.id,s:V.s,mode:V.mode,ok:V.ok,n,stars,score:V.score};
  if(V.mode==='stage'){p.st[V.s]=Math.max(p.st[V.s]||0,stars)}
  else{r.newBest=V.score>(p.qb||0);if(r.newBest){p.qb=V.score;p.qc=V.ok}p.qs=Math.max(p.qs||0,stars);
    const rec={id:V.id,score:V.score,ok:V.ok,n,ms:Date.now()-V.t0,at:Date.now()};ST.hist.unshift(rec);ST.hist=ST.hist.slice(0,50);
    if(ST.online){r.net='sending';submitScore(rec).then(j=>{r.net=j||{};if(V.v==='result'&&V.r===r)render()}).catch(e=>{if(e.message==='NET'||e.message==='TOO_FAST'){ST.pending.push(rec);save();r.net='queued'}else r.net=null;if(V.v==='result'&&V.r===r)render()})}}
  save();if(stars>0)beep('win');go('result',{id:V.id,r});
}
async function loadLB(){
  const f=V.f,a={p_tahun:f.tahun?+f.tahun:null,p_bab_id:f.bab||null,p_period:f.period,p_sekolah:f.mine&&ST.online?ST.online.sekolah:null};const stamp=++tok;
  V.lb='loading';V.my=null;
  try{const [lb,my]=await Promise.all([rpc('mk_leaderboard',Object.assign({p_limit:50},a)),ST.online?rpc('mk_my_rank',Object.assign({p_token:ST.online.token},a)):null]);if(stamp!==tok||V.v!=='board')return;V.lb=lb||[];V.my=my}
  catch(e){if(stamp!==tok||V.v!=='board')return;V.lb='err'}render();
}

/* ---------- acara ---------- */
const ACT={
 home:()=>go('home'),back:()=>{const [v,p]=backOf();go(v,p)},none:()=>{},
 lang:d=>{if(!EN_ON)return;ST.lang=d.l;save();stopVoice();V.saidI=null;document.documentElement.lang=d.l==='ms'?'ms':'en';const keep=V.after;render()},
 sound:()=>{ST.sound=!ST.sound;save();if(!ST.sound)stopVoice();V.saidI=V.i;render()},
 rename:()=>{ST.name='';save();render()},
 year:d=>go('year',{t:+d.t}),bab:d=>go('bab',{id:d.id}),
 play:d=>startStage(V.id||V.r.id,+d.s),quiz:()=>startQuiz(V.id||V.r.id),
 ans:d=>answer(+d.k),box:d=>{if(V.v!=='play')return;const q=V.qs[V.i],k=q?q.opts.findIndex(o=>(o&&o.ms!=null?o.ms:o)===d.o):-1;if(k>=0)answer(k)},say:()=>{if(V.v==='play')speakView()},next:()=>next(),prev:()=>prev(),
 board:()=>go('board',{tab:'me'}),tab:d=>{V.tab=d.t;V.lb=null;render()},
 per:d=>{V.f.period=d.p;V.lb=null;render()},
 acct:()=>go('acct',{mode:'reg'}),am:d=>{V.mode=d.m;V.err='';render()},
 logout:()=>{ST.online=null;save();go('acct',{mode:'login'})}
};
app.addEventListener('click',e=>{unlockAudio();const b=e.target.closest('[data-a]');if(!b||b.tagName==='SELECT'||(b.tagName==='INPUT'))return;const f=ACT[b.dataset.a];if(f){e.preventDefault();f(b.dataset)}});
app.addEventListener('change',e=>{const el=e.target,a=el.dataset.a;
  if(a==='openAll'){ST.openAll=el.checked;save();render()}
  else if(a==='flt'){V.f[el.dataset.k]=el.value;if(el.dataset.k==='tahun')V.f.bab='';V.lb=null;render()}
  else if(a==='mine'){V.f.mine=el.checked;V.lb=null;render()}});
app.addEventListener('submit',async e=>{e.preventDefault();const f=e.target.dataset.f,$=id=>{const x=document.getElementById(id);return x?x.value.trim():''};
  if(f==='name'){const n=$('nm');if(n){ST.name=n.slice(0,20);save();render()}return}
  const btn=e.target.querySelector('button.btn');if(btn)btn.disabled=true;const err=document.getElementById('err');
  try{let o;
    if(f==='reg'){if(!$('f_t'))throw new Error('BAD_TAHUN');o=await rpc('mk_register',{p_nickname:$('f_k'),p_tahun:+$('f_t'),p_sekolah:$('f_s'),p_negeri:$('f_n'),p_pin:$('f_p')})}
    else if(f==='login')o=await rpc('mk_login',{p_nickname:$('f_k'),p_pin:$('f_p')});
    else if(f==='prof')o=await rpc('mk_update_profile',{p_token:ST.online.token,p_tahun:+$('f_t'),p_sekolah:$('f_s'),p_negeri:$('f_n')});
    ST.online=o;if(!ST.name)ST.name=o.nickname;save();flushPending();go('board',{tab:'online'});
  }catch(x){if(err)err.textContent=errMsg(x);if(btn)btn.disabled=false}});
document.addEventListener('keydown',e=>{if(V.v!=='play')return;if(e.key==='ArrowLeft'){prev();return}if(e.key==='ArrowRight'||((e.key==='Enter'||e.key===' ')&&V.rec[V.view??V.i])){e.preventDefault();next();return}if(V.picked==null&&V.view===V.i&&/^[1-4]$/.test(e.key)){const k=+e.key-1;if(k<V.qs[V.i].opts.length)answer(k)}});
document.documentElement.lang=ST.lang==='ms'?'ms':'en';
/* Mod semakan kandungan: ?semak=t1b1 — senarai semua soalan bank bab itu (gambar, pilihan, jawapan, ayat suara) */
const SMK={};function semakView(id){const b=BAB[id];if(!b){app.innerHTML='<p style="padding:20px">Bab tidak dijumpai.</p>';return}
  const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;');let n=0;
  let h=`<div style="max-width:760px;margin:0 auto;padding:16px"><h1 style="font-family:'Baloo 2',sans-serif;color:#123a8f;margin:0">Semakan · Tahun ${b.tahun} · Bab ${b.n}: ${esc(tr(b.t))}</h1><p style="color:#5b6787;margin:4px 0 14px">Semua soalan dalam bank (yang akan keluar dalam game). Jawapan betul berlatar hijau. 🔊 = ayat yang dibaca suara.</p>`;
  b.st.forEach((st,s)=>{const bank=stageBank(id,s);h+=`<h2 style="font-family:'Baloo 2',sans-serif;color:#1f5fe0;margin:22px 0 8px">Tahap ${s+1}: ${esc(tr(st.t))} <small style="color:#5b6787;font-size:14px">(${bank.length} soalan)</small></h2>`;
    bank.forEach(q=>{n++;h+=`<div style="background:#fff;border-radius:16px;padding:12px 14px;margin-bottom:10px;box-shadow:0 2px 0 #d6e2f5"><div style="font-weight:800">${n}. ${esc(tr(q.q))} <span style="font-size:12px;color:${q.vo==='m'?'#1f5fe0':'#d0458a'}">${q.vo==='m'?'Achird':'Kore'}</span></div>${q.eq?`<div style="font:800 22px 'Baloo 2',sans-serif;margin:6px 0">${esc(q.eq)}</div>`:''}${q.vis?`<div style="margin:6px 0">${q.vis}</div>`:''}<div style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0">${q.opts.map((o,i)=>`<span style="padding:6px 12px;border-radius:10px;border:2px solid ${i===q.ans?'#18a058':'#d6e2f5'};background:${i===q.ans?'#eafaf1':'#fff'};font-weight:700">${typeof o==='string'&&o.startsWith('<svg')?o:esc(tr(o))}</span>`).join('')}</div><div style="display:flex;gap:8px;align-items:center;margin-top:6px"><button class="smk" data-n="${n}" style="flex:none;border:0;border-radius:12px;background:#ff8a3d;color:#fff;font:800 15px sans-serif;padding:8px 12px;cursor:pointer">🔊 Dengar</button><span style="font-size:13px;color:#5b6787">${esc(sayText(q))}</span></div></div>`;SMK[n]=q})});
  app.innerHTML=h+'</div>';
  app.onclick=e=>{const btn=e.target.closest('.smk');if(!btn)return;const q=SMK[btn.dataset.n],t0=btn.textContent;btn.textContent='⏳';
    ttsUrl(sayText(q),q.vo).then(u=>{stopVoice();curAudio=new Audio(u);curAudio.onended=()=>{btn.textContent=t0};const p=curAudio.play();btn.textContent='▶️ '+'main';if(p&&p.catch)p.catch(()=>{btn.textContent=t0})})
      .catch(er=>{btn.textContent=er&&er.message==='NONE'?'❌ Belum ada suara':'⚠️ Cuba lagi';btn.style.background=er&&er.message==='NONE'?'#9aa6bf':'#e5484d'})}}
{const m=location.search.match(/[?&]semak=(t\db\d+)/);if(m)semakView(m[1]);else{render();setTimeout(flushPending,3000)}}
/* Kemas kini automatik: jika versi baru diterbitkan, muat semula app (bukan semasa murid sedang menjawab) */
if(!/jsdom/i.test(navigator.userAgent)){const BUILD='__BUILD__';let busy=false;
 const chk=async()=>{if(busy||location.search.includes('semak')||(V&&V.v==='play'))return;busy=true;
  try{const r=await fetch('ver.txt?t='+Date.now(),{cache:'no-store'});if(r.ok){const v=(await r.text()).trim();if(v&&v!==BUILD&&/^[0-9a-f]{10}$/.test(v))location.reload()}}catch(e){}busy=false};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)chk()});setInterval(chk,120000);setTimeout(chk,4000)}
