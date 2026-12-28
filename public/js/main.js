// Login (Firebase Auth) + sinkronisasi data (Firestore) + log aktivitas.
import {initializeApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getAuth,onAuthStateChanged,sendEmailVerification,GoogleAuthProvider,signInWithPopup,signOut} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {getFirestore,collection,doc,getDoc,getDocs,setDoc,addDoc,deleteDoc,onSnapshot,query,where,orderBy,limit,startAfter,serverTimestamp,deleteField,Bytes} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import {FIREBASE_CONFIG,SUPER_EMAIL} from "./config.js";

const $=id=>document.getElementById(id), gate=$('gate');
const ROOT=SUPER_EMAIL.toLowerCase();
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const showGate=h=>{gate.style.display='flex';gate.innerHTML=`<div class="gbox">${h}</div>`};
const hideGate=()=>{gate.style.display='none';gate.innerHTML=''};
const ERR={'auth/invalid-credential':'Email atau password salah.','auth/wrong-password':'Email atau password salah.','auth/user-not-found':'Email atau password salah.','auth/email-already-in-use':'Email ini sudah terdaftar. Silakan Masuk, atau pakai "Lupa password".','auth/weak-password':'Password minimal 6 karakter.','auth/invalid-email':'Format email tidak valid.','auth/too-many-requests':'Terlalu banyak percobaan. Tunggu beberapa menit lalu coba lagi.','auth/network-request-failed':'Tidak ada koneksi internet.','auth/unauthorized-domain':'Domain website ini belum didaftarkan di Firebase (Authentication → Settings → Authorized domains).','auth/popup-blocked':'Popup diblokir browser. Izinkan popup lalu coba lagi.'};
const emsg=e=>ERR[e.code]||(e.code=='auth/popup-closed-by-user'||e.code=='auth/cancelled-popup-request'?'':(e.message||String(e)));

if(!FIREBASE_CONFIG.apiKey||FIREBASE_CONFIG.apiKey.startsWith('ISI_')){
  showGate(`<h2>Firebase belum dikonfigurasi</h2><p>Isi <b>public/js/config.js</b> dengan konfigurasi project Firebase (lihat README.md, langkah 2), lalu muat ulang halaman ini.</p>`);
  throw new Error('Firebase belum dikonfigurasi');
}
const app=initializeApp(FIREBASE_CONFIG), auth=getAuth(app), db=getFirestore(app);
const APPX=window.APP;
let U=null,ME=null,booted=false;

// ---------- Log aktivitas ----------
function writeLog(e){if(!U)return Promise.resolve();return addDoc(collection(db,'logs'),{ts:serverTimestamp(),uid:U.uid,email:ME.email,name:ME.name,...e}).catch(x=>console.warn('log gagal',x))}

// ---------- Login / gerbang ----------
function loginView(msg){
  showGate(`<h2>Operation <span>Sys</span></h2><p class="gs">Masuk untuk melanjutkan</p>${msg?`<div class="gm">${esc(msg)}</div>`:''}
  <button class="pri" id="gg" style="width:100%;margin-top:10px">Masuk dengan Google</button>
  <p class="gs" style="font-size:.8rem;margin-top:12px">Gunakan akun Gmail yang sudah didaftarkan Super Admin.</p>`);
  $('gg').onclick=async()=>{try{await signInWithPopup(auth,new GoogleAuthProvider())}catch(e){const x=emsg(e);if(x)loginView(x)}}}
function verifyView(u){showGate(`<h2>Verifikasi email</h2><p>Kami mengirim link verifikasi ke <b>${esc(u.email)}</b>. Buka emailnya (cek juga folder spam), klik link-nya, lalu tekan tombol di bawah.</p><button class="pri" id="vd" style="width:100%">Saya sudah verifikasi</button><button id="vr" style="width:100%;margin-top:8px">Kirim ulang email</button><p class="gl"><a id="vo">Keluar</a></p>`);
  $('vd').onclick=async()=>{try{await u.reload();await u.getIdToken(true)}catch(e){}handleUser(auth.currentUser)};
  $('vr').onclick=async()=>{try{await sendEmailVerification(u);$('vr').textContent='Terkirim ✓'}catch(e){$('vr').textContent=emsg(e)}};
  $('vo').onclick=()=>signOut(auth)}
function deniedView(u,why){showGate(`<h2>Akses ditolak</h2><p>Akun <b>${esc(u.email)}</b> ${why||'belum terdaftar di sistem ini'}. Hubungi Super Admin (${esc(SUPER_EMAIL)}) untuk didaftarkan.</p><button class="pri" id="do" style="width:100%">Keluar</button>`);$('do').onclick=()=>signOut(auth)}

async function member(u){const em=u.email.toLowerCase();
  if(em===ROOT)return{role:'super_admin',name:u.displayName||'Super Admin'};
  const s=await getDoc(doc(db,'allowed',em));if(!s.exists())return null;const d=s.data();
  if(d.active===false)return{off:true};return{role:d.role||'staff',tl:d.tl||'',name:d.name||u.displayName||em}}
async function handleUser(u){
  if(!u){U=null;ME=null;booted=false;loginView();return}
  if(!u.emailVerified){verifyView(u);return}
  showGate('<p class="gs">Memeriksa akses…</p>');
  try{await u.getIdToken(true);const m=await member(u);
    if(!m)return deniedView(u);if(m.off)return deniedView(u,'sudah dinonaktifkan');
    if(m.role=='tour_leader'){if(!m.tl)return deniedView(u,'belum dihubungkan ke nama Tour Leader');
      // pengaman: kalau aturan lama masih aktif, akun TL bisa membaca semua data. Jangan masuk sebelum aturan baru di-Publish.
      let lama=false;try{await getDocs(query(collection(db,'product'),limit(1)));lama=true}catch(e){if(e.code!='permission-denied')throw e}if(lama)return deniedView(u,'belum bisa dipakai karena aturan database (firestore.rules) terbaru belum di-Publish')}
    if(booted)return;booted=true;U=u;ME={email:u.email.toLowerCase(),name:m.name,role:m.role,tl:m.tl||''};await boot()}
  catch(e){booted=false;showGate(`<h2>Gagal masuk</h2><div class="gm">${esc(e.message)}</div><p>Kemungkinan aturan database (firestore.rules) belum di-deploy.</p><button class="pri" id="do" style="width:100%">Keluar</button>`);$('do').onclick=()=>signOut(auth)}}
onAuthStateChanged(auth,handleUser);

// ---------- Sinkronisasi Firestore <-> APP.DB ----------
const DB=APPX.DB,ARR=APPX.ARR,KEYED=['manifest','perl'],ALLC=[...ARR,...KEYED,'meta'];
const SH=new Map(); // key -> {col,id,s,o} = keadaan terakhir yang diketahui tersimpan di server
const clean=v=>v===undefined?null:JSON.parse(JSON.stringify(v));
const mkSh=(col,id,val)=>{const o=clean(val);return{col,id,s:JSON.stringify(o),o}};
const isEmpty=v=>v==null||(Array.isArray(v)?!v.length:typeof v=='object'&&!Object.keys(v).length);
const ownerKey=(col,id)=>col=='meta'?id:col;           // meta/master -> DB.master
function getLocal(col,id){if(ARR.includes(col))return(DB[col]||[]).find(d=>d.id==id);if(col=='meta')return DB[id];return(DB[col]||{})[id]}
function replaceInPlace(dst,src){if(Array.isArray(dst)&&Array.isArray(src)){dst.splice(0,dst.length,...src)}else{Object.keys(dst).forEach(k=>delete dst[k]);Object.assign(dst,src)}}
function setLocal(col,id,val){
  if(ARR.includes(col)){const a=DB[col]=DB[col]||[],cur=a.find(d=>d.id==id);cur?replaceInPlace(cur,val):a.push(val);return}
  if(col=='meta'){const cur=DB[id];cur&&typeof cur=='object'?replaceInPlace(cur,val):DB[id]=val;return}
  const m=DB[col]=DB[col]||{},cur=m[id];cur&&typeof cur=='object'?replaceInPlace(cur,val):m[id]=val}
function removeLocal(col,id){if(ARR.includes(col)){DB[col]=(DB[col]||[]).filter(d=>d.id!=id)}else if(col!='meta'&&DB[col])delete DB[col][id]}
const fromDoc=(col,id,data)=>ARR.includes(col)?{...data,id}:data.d;

let pendingRefresh=false;
function refresh(){if(!pendingRefresh)return;if(APPX.busyUI())return;pendingRefresh=false;APPX.refresh()}
document.addEventListener('focusout',()=>setTimeout(refresh,250));
function applySnap(col,snap){let changed=false;
  snap.docChanges().forEach(ch=>{const id=ch.doc.id,key=col+'/'+id;if(ch.doc.metadata.hasPendingWrites)return; // gema dari tulisan lokal
    const sh=SH.get(key),cur=getLocal(col,id);
    if(sh&&cur!==undefined&&JSON.stringify(clean(cur))!==sh.s)return;                                  // ada perubahan lokal yang belum tersimpan
    if(ch.type=='removed'){removeLocal(col,id);SH.delete(key);changed=true;return}
    const val=fromDoc(col,id,ch.doc.data()),same=cur!==undefined&&JSON.stringify(clean(cur))===JSON.stringify(clean(val));
    if(!same){setLocal(col,id,val);changed=true}SH.set(key,mkSh(col,id,val))});
  if(changed&&ARR.includes(col))APPX.sort(col);return changed}
// Tour Leader hanya memuat data yang ditandai untuknya (field _tlv, diisi syncVis di app.js) + daftar master
const isTL=()=>ME.role=='tour_leader',TLC=['files','productHighlight','offering','tlData'];
function applyOne(s){if(s.exists()&&!s.metadata.hasPendingWrites){const val=s.data().d;setLocal('meta',s.id,val);SH.set('meta/'+s.id,mkSh('meta',s.id,val))}return false}
function attach(){return Promise.all((isTL()?[...TLC,'master']:ALLC).map(col=>new Promise((res,rej)=>{let first=true;const mst=col=='master';
  onSnapshot(mst?doc(db,'meta','master'):isTL()?query(collection(db,col),where('_tlv','array-contains',ME.tl)):collection(db,col),s=>{const ch=mst?applyOne(s):applySnap(col,s);if(first){first=false;res()}else if(ch){pendingRefresh=true;refresh()}},e=>{if(first){first=false;rej(e)}else console.warn(col,e)})})))}

// ---------- Simpan (diff terhadap SH, tulis perubahan + log) ----------
const KEYS_SKIP=new Set(['id','ord','aprHash','aprEmail','sellHash','sellCol','auto','pid','parts','it','srcId','srcCol','upAt','upBy','opTipe','_tlv','_tlIt']);
function localMap(){const m=new Map();
  ARR.forEach(c=>(DB[c]||[]).forEach(d=>m.set(c+'/'+d.id,{col:c,id:d.id,val:d})));
  KEYED.forEach(c=>Object.entries(DB[c]||{}).forEach(([id,v])=>m.set(c+'/'+id,{col:c,id,val:v})));
  ['tldone','master'].forEach(id=>m.set('meta/'+id,{col:'meta',id,val:DB[id]||{}}));return m}
const trunc=v=>String(v).slice(0,140);
function fieldChanges(col,o,n){const out=[],keys=new Set([...Object.keys(o||{}),...Object.keys(n||{})]);
  for(const k of keys){if(KEYS_SKIP.has(k))continue;const blank=v=>v===undefined||v===null||v===''||v===false;if(JSON.stringify(o?.[k])===JSON.stringify(n?.[k])||(blank(o?.[k])&&blank(n?.[k])))continue;
    out.push(k=='qt'?{f:'Quotation',from:'',to:'perhitungan diubah'}:{f:APPX.flabel(col,k),from:trunc(APPX.fvalue(col,k,o?.[k])),to:trunc(APPX.fvalue(col,k,n?.[k]))});if(out.length>=25)break}return out}
const setDiff=(a,b)=>[(b||[]).filter(x=>!(a||[]).includes(x)),(a||[]).filter(x=>!(b||[]).includes(x))];
function describe(col,id,o,n){ // -> {menu,ref,changes,note}
  if(col=='manifest')return{menu:'Manifest',ref:APPX.label(col,null,id),changes:[{f:'Peserta',from:String((o||[]).length),to:String((n||[]).length)}],note:'data peserta diubah'};
  if(col=='perl'){const [on,off]=setDiff(Object.keys(o||{}).filter(k=>o[k]),Object.keys(n||{}).filter(k=>n[k]));return{menu:'Perlengkapan',ref:APPX.label(col,null,id),changes:[...on.map(x=>({f:x,from:'',to:'✓ siap'})),...off.map(x=>({f:x,from:'siap',to:'belum'}))]}}
  if(id=='tldone'){const ch=[];new Set([...Object.keys(o||{}),...Object.keys(n||{})]).forEach(k=>{if((o||{})[k]!==(n||{})[k]){const[c,rid,f]=k.split('|'),r=(DB[c]||[]).find(x=>x.id==rid);ch.push({f:(APPX.flabel(c,f)||f)+(r?' · '+(c=='groups'?APPX.label('groups',r):r.destinasi||''):''),from:'',to:(n||{})[k]?'ditandai selesai':'batal selesai'})}});return{menu:'Timelimit',ref:'',changes:ch.slice(0,25)}}
  if(id=='master'){const ch=[];new Set([...Object.keys(o||{}),...Object.keys(n||{})]).forEach(k=>{const[add,rem]=setDiff((o||{})[k],(n||{})[k]);if(add.length)ch.push({f:k,from:'',to:'+ '+add.join(', ')});if(rem.length)ch.push({f:k,from:rem.join(', '),to:'dihapus'})});return{menu:'Master Data',ref:'',changes:ch.slice(0,25)}}
  return{menu:col=='product'?(n?.tipe||o?.tipe?'Quotation '+(n?.tipe||o?.tipe)+(((n?.tipe||o?.tipe)=='Series'||(n?.tipe||o?.tipe)=='Incentive')&&(n?.kategori||o?.kategori)?' '+(n?.kategori||o?.kategori):''):'Quotation'):col=='productHighlight'?'Itinerary Series '+(n?.kategori||o?.kategori||'Leisure'):col=='tlData'?'Tour Leader – '+(n?.jenis||o?.jenis||''):col=='offering'?'Offering Incentive '+(n?.kategori||o?.kategori||'Leisure'):APPX.menu[col],ref:APPX.label(col,n||o,id),changes:o&&n?fieldChanges(col,o,n):[]}}
let busy=false,again=false,dirty=false,timer=null,failMsg='';
async function pool(tasks,n=15){const it=tasks[Symbol.iterator]();await Promise.all(Array.from({length:Math.min(n,tasks.length)},async()=>{for(let t=it.next();!t.done;t=it.next())await t.value()}))}
async function flush(){
  if(busy){again=true;return}busy=true;dirty=false;APPX.setSync('Menyimpan…');const errs=[];
  try{const cur=localMap(),ops=[];
    cur.forEach((e,key)=>{const o=clean(e.val),s=JSON.stringify(o),sh=SH.get(key);if(sh&&sh.s===s)return;if(!sh&&isEmpty(o))return;ops.push({key,...e,o,s,sh})});
    SH.forEach((sh,key)=>{if(!cur.has(key)&&ARR.includes(sh.col))ops.push({key,col:sh.col,id:sh.id,del:true,sh})});
    if(isTL()){const mine=ops.filter(x=>x.col=='tlData'&&!x.del&&x.sh&&x.o.jenis=='Hal Perhatian');ops.length=0;ops.push(...mine)} // TL hanya boleh merevisi Halper
    const tasks=ops.map(op=>async()=>{const ref=doc(db,op.col,op.id);
      try{
        if(op.del){await deleteDoc(ref);SH.delete(op.key);if(op.id.startsWith('gt_'))return;if(op.col=='files'&&op.sh.o.parts)delParts(op.sh.o.pid,op.sh.o.parts);const d=describe(op.col,op.id,op.sh.o,null);await writeLog({action:'delete',col:op.col,docId:op.id,menu:d.menu,ref:d.ref,changes:[]});return}
        const isArr=ARR.includes(op.col);let payload,action='update';
        if(isArr){if(!op.sh){payload=op.o;action='create'}else{payload={};Object.keys(op.o).forEach(k=>{if(JSON.stringify(op.o[k])!==JSON.stringify(op.sh.o[k]))payload[k]=op.o[k]});Object.keys(op.sh.o).forEach(k=>{if(!(k in op.o))payload[k]=deleteField()})}}
        else payload={d:op.o};
        await setDoc(ref,payload,isArr&&op.sh?{merge:true}:undefined);
        SH.set(op.key,{col:op.col,id:op.id,s:op.s,o:op.o});
        if(op.col=='tlData'&&op.id.startsWith('gt_'))return; // salinan ringkas grup untuk TL, otomatis
        if(isArr&&action=='update'&&Object.keys(payload).every(k=>k=='_tlv'||k=='_tlIt'))return; // penanda akses otomatis, tidak perlu dicatat di log
        const d=describe(op.col,op.id,op.sh?.o,op.o);if(action=='update'&&!d.changes.length&&!isArr)d.changes=[];
        await writeLog({action,col:op.col,docId:op.id,menu:d.menu,ref:d.ref,changes:d.changes,...(d.note?{note:d.note}:{})});
      }catch(e){errs.push(e)}});
    await pool(tasks)}
  catch(e){errs.push(e)}
  busy=false;
  if(errs.length){const e=errs[0];failMsg=e.code=='permission-denied'?'Tidak punya izin menyimpan (cek aturan database / status akun).':(e.message||'Gagal menyimpan');APPX.setSync('⚠ Gagal menyimpan');toast(failMsg)}
  else APPX.setSync(dirty||again?'Menyimpan…':'Tersimpan ✓');
  if(again||dirty){again=false;schedule()}}
function toast(m){const t=document.createElement('div');t.className='err';t.textContent='⚠ '+m;$('toast').appendChild(t);setTimeout(()=>t.remove(),9000)}
function schedule(){clearTimeout(timer);timer=setTimeout(flush,700)}
window.APP_HOOKS={save(){dirty=true;APPX.setSync('Belum tersimpan…');schedule()}};
window.addEventListener('beforeunload',e=>{if(dirty||busy){e.preventDefault();e.returnValue=''}});

// ---------- Isi file (koleksi fileParts): dipotong 900 KB, hanya diambil saat berkas dibuka ----------
const PART=900*1024,partRef=(id,i)=>doc(db,'fileParts',id+'_'+i);
async function delParts(id,n){for(let i=0;i<n;i++)try{await deleteDoc(partRef(id,i))}catch(e){console.warn('hapus potongan gagal',e)}}
async function putFile(id,file,onp){const b=new Uint8Array(await file.arrayBuffer()),n=Math.ceil(b.length/PART);let i=0;
  try{for(;i<n;i++){await setDoc(partRef(id,i),{b:Bytes.fromUint8Array(b.slice(i*PART,(i+1)*PART)),by:ME.email,ts:serverTimestamp()});if(onp)onp(Math.round((i+1)/n*100)+'%')}}catch(e){if(i)delParts(id,i);throw e}return n}
async function getFile(id,n,onp){const a=[];let len=0;for(let i=0;i<n;i++){const s=await getDoc(partRef(id,i));if(!s.exists())throw new Error('sebagian isi file tidak ditemukan');const u=s.data().b.toUint8Array();a.push(u);len+=u.length;if(onp)onp(Math.round((i+1)/n*100)+'%')}
  const o=new Uint8Array(len);let p=0;a.forEach(u=>{o.set(u,p);p+=u.length});return o}

// ---------- Admin API ----------
async function pool2(items,fn,onp){let n=0;await pool(items.map(x=>async()=>{await fn(x);n++;if(onp&&n%25==0)onp(n+'/'+items.length)}),20)}
window.FBX={rootEmail:SUPER_EMAIL,putFile,getFile,
  async logout(){await writeLog({action:'logout'});await signOut(auth);location.reload()},
  async listUsers(){const s=await getDocs(collection(db,'allowed'));return s.docs.map(d=>({email:d.id,...d.data()}))},
  async saveUser(u){const email=u.email.toLowerCase();await setDoc(doc(db,'allowed',email),{name:u.name||'',role:u.role||'staff',tl:u.role=='tour_leader'?u.tl||'':'',active:u.active!==false,updatedBy:ME.email,updatedAt:serverTimestamp()},{merge:true});
    await writeLog({action:'user',menu:'Kelola User',ref:email,changes:[{f:'Role',from:'',to:u.role||'staff'},{f:'Status',from:'',to:u.active===false?'nonaktif':'aktif'}]})},
  async removeUser(email){await deleteDoc(doc(db,'allowed',email.toLowerCase()));await writeLog({action:'user',menu:'Kelola User',ref:email,changes:[{f:'User',from:'',to:'dihapus'}]})},
  async loadLogs(cursor){const q=cursor?query(collection(db,'logs'),orderBy('ts','desc'),startAfter(cursor),limit(300)):query(collection(db,'logs'),orderBy('ts','desc'),limit(300));
    const s=await getDocs(q);return{items:s.docs.map(d=>{const x=d.data();return{...x,ts:x.ts?.toMillis?x.ts.toMillis():Date.now()}}),cursor:s.docs.at(-1)||cursor}},
  exportJSON(){const o={};APPX.ARR.forEach(c=>o[c]=DB[c]);['manifest','perl','tldone','master'].forEach(k=>o[k]=DB[k]);
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));a.download='new-operation-cadangan-'+new Date().toISOString().slice(0,10)+'.json';a.click()},
  async importJSON(o,onp){const items=[];
    ARR.forEach(c=>(o[c]||[]).forEach((d,i)=>{if(!d.id)return;items.push({ref:doc(db,c,String(d.id)),data:{...clean(d),ord:d.ord??i}})}));
    ['manifest','perl'].forEach(c=>Object.entries(o[c]||{}).forEach(([id,v])=>{if(!isEmpty(v))items.push({ref:doc(db,c,id),data:{d:clean(v)}})}));
    ['tldone','master'].forEach(k=>{if(o[k])items.push({ref:doc(db,'meta',k),data:{d:clean(o[k])}})});
    if(!items.length)throw new Error('File tidak berisi data yang dikenali');
    await pool2(items,x=>setDoc(x.ref,x.data),onp);
    await writeLog({action:'import',menu:'Impor Data',ref:'',changes:[],note:items.length+' dokumen diimpor'});return items.length}};

async function boot(){
  showGate('<p class="gs">Memuat data…</p>');
  APPX.setMe(ME);
  await attach();
  hideGate();APPX.setSync('Tersimpan ✓');APPX.start();
  writeLog({action:'login'})}
