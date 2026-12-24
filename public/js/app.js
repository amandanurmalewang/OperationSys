// ================= UTIL =================
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BL=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const MON={jan:0,feb:1,peb:1,mar:2,apr:3,mei:4,may:4,jun:5,jul:6,agu:7,ags:7,aug:7,sep:8,okt:9,oct:9,nov:10,des:11,dec:11};
const n=v=>Number(v)||0, rp=v=>Math.round(n(v)).toLocaleString('id-ID'), pct=(a,b)=>b?Math.round(a/b*100):null;
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const dOf=s=>{if(!s||!/^\d{4}-\d\d-\d\d$/.test(s))return null;const d=new Date(s+'T00:00:00');return isNaN(d)?null:d};
const diff=s=>{const d=dOf(s);return d?Math.round((d-today())/864e5):null};
// ---- ikon tombol (garis tipis, gaya Lucide/Feather) ----
const ICN={"send":"<line x1=\"22\" y1=\"2\" x2=\"11\" y2=\"13\"/><polygon points=\"22 2 15 22 11 13 2 9 22 2\"/>","msg":"<path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/>","pencil": "<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z\"/>", "trash": "<path d=\"M3 6h18\"/><path d=\"M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/><path d=\"M10 11v6\"/><path d=\"M14 11v6\"/>", "copy": "<rect x=\"9\" y=\"9\" width=\"13\" height=\"13\" rx=\"2\"/><path d=\"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1\"/>", "calc": "<rect x=\"4\" y=\"2\" width=\"16\" height=\"20\" rx=\"2\"/><line x1=\"8\" y1=\"6\" x2=\"16\" y2=\"6\"/><path d=\"M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01M16 14v4\"/>", "plus": "<line x1=\"12\" y1=\"5\" x2=\"12\" y2=\"19\"/><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/>", "check": "<polyline points=\"20 6 9 17 4 12\"/>", "x": "<line x1=\"18\" y1=\"6\" x2=\"6\" y2=\"18\"/><line x1=\"6\" y1=\"6\" x2=\"18\" y2=\"18\"/>", "back": "<line x1=\"19\" y1=\"12\" x2=\"5\" y2=\"12\"/><polyline points=\"12 19 5 12 12 5\"/>", "users": "<path d=\"M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M23 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>", "arrow": "<line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/><polyline points=\"12 5 19 12 12 19\"/>", "plane": "<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z\"/>", "dollar": "<line x1=\"12\" y1=\"1\" x2=\"12\" y2=\"23\"/><path d=\"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6\"/>", "cols": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><line x1=\"12\" y1=\"3\" x2=\"12\" y2=\"21\"/>"};
function ic(k,z){z=z||18;return`<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICN[k]||''}</svg>`}
// ---- approval Owner pada Quotation ----
const APR_KEYS=['aprStatus','aprBy','aprEmail','aprAt','aprNote','aprHash','aprReqBy','aprReqAt'];
const stab=o=>o===undefined?'null':o===null||typeof o!='object'?JSON.stringify(o):Array.isArray(o)?'['+o.map(stab).join(',')+']':'{'+Object.keys(o).filter(k=>o[k]!==undefined).sort().map(k=>JSON.stringify(k)+':'+stab(o[k])).join(',')+'}';
const qhash=q=>{const c={...q};delete c.status;const t=stab(c);let h=5381;for(let i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))|0;return String(h)};
const isApprover=()=>ME.role=='owner'||(!!(window.FBX&&window.FBX.rootEmail)&&String(ME.email||'').toLowerCase()==String(window.FBX.rootEmail).toLowerCase());
const fdt=v=>{const d=new Date(v);if(!v||isNaN(d))return'–';const z=n=>String(n).padStart(2,'0');return`${z(d.getDate())}/${z(d.getMonth()+1)}/${d.getFullYear()} ${z(d.getHours())}:${z(d.getMinutes())}`};
const aprC=st=>({Menunggu:['var(--s-bel)','#111','Menunggu approval'],Disetujui:['var(--s-mat)','#fff','Disetujui'],Revisi:['var(--s-can)','#fff','Perlu revisi']}[st]);
function aprReset(p){p.aprStatus='';p.aprBy='';p.aprEmail='';p.aprAt='';p.aprHash='';p.aprReqBy='';p.aprReqAt='';if(p.qt&&(p.qt.status=='Released'||p.qt.status=='Diajukan'))p.qt.status='Draft'}
const qmod=p=>p.tipe=='Incentive'?(p.kategori=='Umroh'?'qtnIU':'qtnI'):(p.kategori=='Umroh'?'qtnSU':'qtnSL');
const fdate=s=>{const d=dOf(s);return d?d.getDate()+' '+BL[d.getMonth()].slice(0,3)+' '+d.getFullYear():esc(s||'–')};
const safeSrc=(v,img)=>{v=String(v||'');return(img?/^data:image\/[a-z0-9.+-]+;base64,[A-Za-z0-9+\/=]+$/i:/^data:[a-z]+\/[a-z0-9.+-]+;base64,[A-Za-z0-9+\/=]+$/i).test(v)||/^https?:\/\/[^\s"'<>]+$/i.test(v)?v:''};
const mk=(y,m,d)=>{const x=new Date(y,m,d);return x.getMonth()==m&&x.getDate()==d?x:null};
// ================= INPUT TANGGAL dd/mm/yyyy (tersimpan tetap yyyy-mm-dd) =================
const i2d=s=>{const m=String(s||'').match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);return m?m[3]+'/'+m[2]+'/'+m[1]+(m[4]?' '+m[4]+':'+m[5]:''):''};
const d2i=(s,t)=>{const m=String(s||'').match(t?/^(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2})$/:/^(\d{2})\/(\d{2})\/(\d{4})$/);if(!m||+m[3]<1900||(t&&(+m[4]>23||+m[5]>59)))return null;const d=mk(+m[3],m[2]-1,+m[1]);return d?iso(d)+(t?'T'+m[4]+':'+m[5]:''):null};
const maskD=(v,t)=>{const d=String(v).replace(/\D/g,'').slice(0,t?12:8);let o=d.slice(0,2);if(d.length>2)o+='/'+d.slice(2,4);if(d.length>4)o+='/'+d.slice(4,8);if(t&&d.length>8)o+=' '+d.slice(8,10);if(t&&d.length>10)o+=':'+d.slice(10,12);return o};
const dtIn=(attrs,v,t,req)=>`<span class="dtw"><input class="dtx" ${t?'data-t="1"':''} ${req?'required':''} inputmode="numeric" autocomplete="off" placeholder="${t?'dd/mm/yyyy jj:mm':'dd/mm/yyyy'}" maxlength="${t?16:10}" value="${esc(i2d(v))}"><input type="hidden" ${attrs} value="${esc(v||'')}"><button type="button" class="dtp" tabindex="-1" title="Pilih dari kalender">📅</button><input type="${t?'datetime-local':'date'}" class="dtn" tabindex="-1" aria-hidden="true"></span>`;
function bindDates(root){root.querySelectorAll('.dtw').forEach(w=>{if(w._b)return;w._b=1;
 const x=w.querySelector('.dtx'),h=w.querySelector('input[type=hidden]'),pk=w.querySelector('.dtn'),t=!!x.dataset.t;
 const sync=()=>{const v=x.value?d2i(x.value,t):'';if(v===null){x.setCustomValidity('Isi lengkap dengan format '+x.placeholder);return}x.setCustomValidity('');if(h.value!==v){h.value=v;['input','change'].forEach(ev=>h.dispatchEvent(new Event(ev,{bubbles:true})))}};
 x.addEventListener('input',()=>{const m=maskD(x.value,t);if(m!==x.value)x.value=m;sync()});
 w.querySelector('.dtp').onclick=()=>{try{pk.value=h.value||'';pk.showPicker()}catch(e){try{pk.focus();pk.click()}catch(_){}}};
 pk.onchange=()=>{x.value=i2d(pk.value);sync()}})}

// ================= ITINERARY (format WHI): isian per hari + dokumen cetak =================
const WHI={hdr:'img/kop-header.png',ftr:'img/kop-footer.png'};
const TRN=['FLIGHT','BUS','KERETA','KAPAL','ARRIVAL'];
const DEFPRICES=[{l:'HARGA PAKET'},{l:'ANAK NO BED (USIA 0–5 TAHUN)'},{l:'SINGLE SUPPLEMENT (1 KAMAR SENDIRI)',plus:true}];
const svgI=(p,c,s)=>`<svg viewBox="0 0 24 24" width="${s||14}" height="${s||14}" fill="${c||'#fff'}"><path d="${p}"/></svg>`;
const PLANE='M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z';
const optSel=(L,v,cls)=>`<select class="${cls}"><option value=""></option>${L.map(o=>`<option ${o==v?'selected':''}>${o}</option>`).join('')}</select>`;
/* akomodasi: pilih bintang + tulis kota + nama hotel; disimpan sebagai "★4 KOTA" + baris nama hotel (format lama tetap terbaca) */
const hotSplit=v=>{const a=String(v||'').split(/\r?\n/),m=(a[0]||'').match(/^\s*★\s*(\d)\s*(.*)$/);return m?{s:m[1],c:m[2].trim(),n:a.slice(1).join('\n').trim()}:{s:'',c:(a[0]||'').trim(),n:a.slice(1).join('\n').trim()}};
const hotJoin=(s,c,n)=>[((s?'★'+s+' '+c.trim().toUpperCase():c.trim())).trim(),n.trim()].filter(Boolean).join('\n');
const hotIn=v=>{const x=hotSplit(v);return`<div class="hrow"><select class="hs" title="Bintang hotel"><option value="">Bintang</option>${[2,3,4,5].map(n=>`<option value="${n}" ${x.s==n?'selected':''}>★${n}</option>`).join('')}</select><input class="hc" value="${esc(x.c)}" placeholder="Kota, mis. KUNMING"></div><textarea class="hn2" rows="2" placeholder="Nama hotel (setaraf)">${esc(x.n)}</textarea>`};
const hotVal=r=>hotJoin(r.querySelector('.hs').value,r.querySelector('.hc').value,r.querySelector('.hn2').value);
const dayRow=(d,i)=>{d=d||{};return`<tr class="dyr"><td class="dno"><b>DAY</b><br><b class="dn">${i+1}</b></td><td class="dpg"><input class="dt" value="${esc(d.t||'')}" placeholder="Judul hari, mis. KUNMING – DALI"><input class="dtk" value="${esc(d.tw||'')}" placeholder="Toko wajib (opsional), mis. Yak Museum"><textarea class="dl" rows="4" placeholder="Program: satu poin per baris">${esc(d.l??d.desc??'')}</textarea><input class="dop" value="${esc(d.op||'')}" placeholder="Optional (opsional), mis. Tiger Leaping Gorge — RMB 280/pax"></td><td class="dml"><label class="ck"><input type="checkbox" class="dmp" ${d.mp?'checked':''}> Sarapan</label><label class="ck"><input type="checkbox" class="dms" ${d.ms?'checked':''}> Siang</label><label class="ck"><input type="checkbox" class="dmm" ${d.mm?'checked':''}> Malam</label></td><td class="dht">${hotIn(d.h)}<a class="dsm">sama dengan hari sebelumnya</a></td><td class="dtr">${optSel(TRN,d.t1,'dt1')}${optSel(TRN,d.t2,'dt2')}<input class="dtn" value="${esc(d.tn||'')}" placeholder="mis. ± 4,5 jam"></td><td class="act"><a class="dx">Hapus</a></td></tr>`};
const dayBox=(f,v)=>{const a=Array.isArray(v)&&v.length?v:[{}];return`<div class="dyb" data-dy><div class="tbl" style="margin:0"><table class="dyt"><thead><tr><th>Hari</th><th>Destinasi &amp; Program</th><th>Makan</th><th>Akomodasi</th><th>Transport</th><th>Opsi</th></tr></thead><tbody>${a.map((d,i)=>dayRow(d,i)).join('')}</tbody></table></div><div style="margin-top:8px;display:flex;gap:10px;align-items:center;flex-wrap:wrap"><button type="button" class="sm" data-dadd>+ Tambah Hari</button><small style="color:var(--mute)">Tanggal tiap hari dihitung otomatis dari "Tanggal hari ke-1".</small></div>${f._old?`<div class="note" style="margin:8px 0 0">Itinerary lama (teks): ${esc(f._old)}</div>`:''}<input type="hidden" name="${f.k}" value="${esc(JSON.stringify(Array.isArray(v)?v:[]))}"></div>`};
function bindDays(root){root.querySelectorAll('[data-dy]').forEach(b=>{if(b._b)return;b._b=1;
 const h=b.querySelector('input[name]'),tb=b.querySelector('tbody'),q=(r,x)=>r.querySelector(x);
 const sync=()=>{[...tb.rows].forEach((r,i)=>q(r,'.dn').textContent=i+1);h.value=JSON.stringify([...tb.rows].map(r=>({t:q(r,'.dt').value.trim(),tw:q(r,'.dtk').value.trim(),l:q(r,'.dl').value.trim(),op:q(r,'.dop').value.trim(),mp:q(r,'.dmp').checked,ms:q(r,'.dms').checked,mm:q(r,'.dmm').checked,h:hotVal(r),t1:q(r,'.dt1').value,t2:q(r,'.dt2').value,tn:q(r,'.dtn').value.trim()})).filter(x=>x.t||x.tw||x.l||x.op||x.mp||x.ms||x.mm||x.h||x.t1||x.t2||x.tn))};
 b.addEventListener('input',sync);b.addEventListener('change',sync);
 q(b,'[data-dadd]').onclick=()=>{tb.insertAdjacentHTML('beforeend',dayRow({},tb.rows.length));sync()};
 b.addEventListener('click',e=>{const x=e.target.closest('.dx'),y=e.target.closest('.dsm');if(x){x.closest('tr').remove();sync()}if(y){const r=y.closest('tr'),p=r.previousElementSibling;if(p){q(r,'.hs').value=q(p,'.hs').value;q(r,'.hc').value=q(p,'.hc').value;q(r,'.hn2').value=q(p,'.hn2').value;sync()}}})})}
// rincian biaya: daftar bebas (keterangan + nominal)
const PWH=[['atas','Harga atas'],['belum','Belum termasuk'],['opsional','Optional']];
const prRow=p=>{p=p||{};const w=p.where||'atas';return`<tr data-src="${esc(p.src||'')}"><td><input class="pl" value="${esc(p.l||'')}" placeholder="mis. HARGA PAKET">${p.src?'<small class="psrc">dari Quotation</small>':''}</td><td>${nIn('placeholder="Nominal per pax (IDR)"',p.v,'pv')}</td><td><select class="pw" title="Tampil di mana pada hasil cetak">${PWH.map(([k,l])=>`<option value="${k}" ${w==k?'selected':''}>${l}</option>`).join('')}</select></td><td style="text-align:center"><label class="ck"><input type="checkbox" class="pp" ${p.plus?'checked':''}> tambahan (+)</label></td><td class="act"><a class="px">Hapus</a></td></tr>`};
const priceBox=(f,v)=>{const a=Array.isArray(v)&&v.length?v:[{}];return`<div class="prb" data-pb><div class="tbl" style="margin:0"><table class="ft"><thead><tr><th>Keterangan</th><th>Nominal per pax (IDR)</th><th>Tampil di</th><th>Tanda +</th><th>Opsi</th></tr></thead><tbody>${a.map(p=>prRow(p)).join('')}</tbody></table></div><div style="margin-top:8px;display:flex;gap:10px;align-items:center;flex-wrap:wrap"><button type="button" class="sm" data-padd>+ Tambah Baris Biaya</button><small style="color:var(--mute)">Baris tanpa nominal tidak ikut dicetak.</small></div><input type="hidden" name="${f.k}" value="${esc(JSON.stringify(Array.isArray(v)?v:[]))}"></div>`};
function bindPrices(root){root.querySelectorAll('[data-pb]').forEach(b=>{if(b._b)return;b._b=1;
 const h=b.querySelector('input[name]'),tb=b.querySelector('tbody'),q=(r,x)=>r.querySelector(x);
 const sync=()=>{h.value=JSON.stringify([...tb.rows].map(r=>{const v=q(r,'.pv').value;const o={l:q(r,'.pl').value.trim(),v:v===''?'':pn(v),plus:q(r,'.pp').checked,where:q(r,'.pw').value};if(r.dataset.src)o.src=r.dataset.src;return o}).filter(x=>x.l||x.v!==''))};
 b.addEventListener('input',sync);b.addEventListener('change',sync);
 q(b,'[data-padd]').onclick=()=>{tb.insertAdjacentHTML('beforeend',prRow({}));sync()};
 b.addEventListener('click',e=>{const x=e.target.closest('.px');if(x){x.closest('tr').remove();sync()}})})}

const rpd=n=>(+n||0).toLocaleString('id-ID');
const paras=t=>String(t||'').split(/\n+/).map(x=>x.trim()).filter(Boolean);
const fd2=d=>d?String(d.getDate()).padStart(2,'0')+' '+BL[d.getMonth()].slice(0,3):'';
const fdy=d=>d?fd2(d)+' '+d.getFullYear():'';
const hm=s=>s&&s.length>10?s.slice(11,16):'';
const ITIN_CSS=`@page{size:A4;margin:0}
:root{--or:#EA580C;--sl:#1E293B;--mu:#475569;--bd:#CBD5E1;--zb:#F8FAFC}
*{box-sizing:border-box}html,body{margin:0;padding:0}
body{font-family:Calibri,Carlito,'Segoe UI',Arial,sans-serif;font-size:8.5pt;line-height:1.4;color:var(--sl);background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.hd{position:fixed;top:3mm;left:11mm;right:11mm;height:28mm}.hd img,.ft img{display:block;width:100%;height:auto}
.ft{position:fixed;bottom:3mm;left:11mm;right:11mm;height:19mm}
table.wrap{width:100%;border-collapse:collapse}.wrap td{padding:0}.sph{height:32mm}.spf{height:23mm}
.wrap td.body{padding:0 11mm}
.ban{background:var(--or);color:#fff;padding:3.5mm 5mm 4mm;border-radius:1.5mm}
.ban .kd{text-align:right;font-size:7.5pt;font-weight:700;letter-spacing:.04em;color:#FDE68A}
.ban .bt{font-size:19pt;font-weight:800;line-height:1.12;margin-top:1mm}
.ban .br{font-size:10pt;margin-top:1.4mm;color:#FFF7ED}
table.inf{width:100%;border-collapse:collapse;margin:3mm 0 1mm}
.inf td{vertical-align:top;padding:0}.il{width:64%;padding-right:3.5mm!important}.ir{width:36%}
.kv{margin-bottom:1mm;font-size:9pt}.kv b:first-child{color:var(--or)}
.fh{background:var(--sl);color:#fff;font-weight:700;font-size:8pt;padding:1.4mm 2.4mm;margin-top:1.5mm;border-radius:1mm 1mm 0 0}
.fh svg{vertical-align:-1.5px;margin-right:1.4mm}
table.fl{width:100%;border-collapse:collapse;font-size:7.8pt}.fl td{border:.25mm solid var(--bd);padding:1mm 2mm;background:var(--zb)}
.bg{font-size:7.6pt;color:var(--mu);margin-top:1.2mm}
.hl{background:#FFF7ED;border:.3mm solid #FDBA74;border-radius:1.5mm;padding:2.6mm 3mm;font-size:8pt}.hl>b{color:var(--or);font-size:9pt;display:block;margin-bottom:1mm}
ul{margin:0;padding:0;list-style:none}li{margin:0 0 .6mm;padding-left:3.2mm;position:relative}li:before{content:'•';position:absolute;left:0;color:var(--or)}
h2.st{margin:4.5mm 0 2mm;font-size:10.5pt;font-weight:800;border-left:1.4mm solid var(--or);padding-left:2.4mm;color:var(--sl);break-after:avoid;page-break-after:avoid}
table.it{width:100%;border-collapse:collapse;font-size:8pt}
.it th{background:var(--or);color:#fff;font-size:7.4pt;padding:2mm 1.5mm;text-align:center;border:.25mm solid #fff}
.it td{border:.25mm solid var(--bd);padding:1.8mm 2mm;vertical-align:top}.it tr{break-inside:avoid;page-break-inside:avoid}
.it td.c{text-align:center}.it td.d1{background:var(--zb);width:19mm}.it .dy{color:var(--or);font-size:8.4pt}
.it .pt{display:block;margin-bottom:.8mm;text-transform:uppercase;font-size:8.6pt}.it .tw{color:var(--or);font-weight:700}.it .op{font-style:italic;color:#1E40AF}
.it td.ml{width:21mm;font-size:7.6pt}.ml .y{font-weight:700}.ml .no{color:#94A3B8}
.it .hn{color:var(--or);display:block}.it td.tr{width:23mm}.tr .tn{font-size:7.2pt;color:var(--mu)}
table.pr{width:100%;border-collapse:collapse;table-layout:fixed;break-inside:avoid;page-break-inside:avoid}
.pr th{background:var(--or);color:#fff;font-size:7.6pt;padding:2mm;text-align:center;border:.25mm solid #fff}.pr td{border:.25mm solid var(--bd);padding:2.6mm;text-align:center;font-weight:800;font-size:10pt}
.nt{background:#FFF7ED;border:.3mm solid #FDBA74;border-radius:1.5mm;padding:2.6mm 3.2mm;font-size:8pt;break-inside:avoid;page-break-inside:avoid}.nt b{color:var(--or);display:block}
table.ie{width:calc(100% + 6mm);margin:3mm -3mm 0;border-collapse:separate;border-spacing:3mm 0;font-size:8pt;break-inside:avoid;page-break-inside:avoid}
.ie td{width:50%;vertical-align:top;border-radius:1.5mm;padding:2.6mm 3.2mm}
.ie td.ok{background:#ECFDF5;color:#065F46}.ie td.ng{background:#FEF2F2;color:#991B1B}.ie td>b{display:block;margin-bottom:1mm;font-size:8.6pt}
.ie li:before,.ot li:before{color:inherit}
.ot{background:#EFF6FF;color:#1E40AF;border-radius:1.5mm;padding:2.6mm 3.2mm;margin-top:3mm;font-size:8pt;break-inside:avoid;page-break-inside:avoid}.ot>b{display:block;margin-bottom:1mm;font-size:8.6pt}
@media screen{body{max-width:210mm;margin:0 auto;box-shadow:0 0 14px #0006}.hd,.ft{position:static;height:auto;padding:3mm 11mm 0}.ft{padding-bottom:3mm}.sph,.spf{display:none}}`;
/* rute otomatis dari judul tiap hari: "KUNMING – DALI" + "DALI – LIJIANG" -> KUNMING • DALI • LIJIANG */
function autoRute(D){const seen=new Set(),o=[];(D||[]).forEach(d=>String(d&&d.t||'').split(/\s+[-/]\s+|\s*[–—>→]\s*|\s+(?:ke|to)\s+/i).forEach(x=>{x=x.trim().replace(/^[\d.\s]+/,'');const k=x.toUpperCase();if(x.length>1&&!seen.has(k)){seen.add(k);o.push(x)}}));return o.join(' • ')}
function itinDoc(r){
 const D=(Array.isArray(r.days)?r.days:[]).filter(Boolean),n=D.length,st=dOf(r.tglBerangkat),
  at=i=>st?new Date(st.getFullYear(),st.getMonth(),st.getDate()+i):null,en=n?at(n-1):null,
  rng=st?(n>1&&en?(st.getFullYear()==en.getFullYear()?fd2(st)+' – '+fdy(en):fdy(st)+' – '+fdy(en)):fdy(st))+(n?` (${n} Hari)`:''):'',
  U=p=>new URL(p,document.baseURI).href,
  fl=(Array.isArray(r.flights)?r.flights:[]).filter(x=>x&&(x.no||x.sektor||x.dep)),
  air=[...new Set(fl.map(x=>x.airline).filter(Boolean))].join(' / ').toUpperCase(),
  flR=x=>{const a=x.dep?dOf(x.dep.slice(0,10)):null,b=x.arr?dOf(x.arr.slice(0,10)):null,df=a&&b?Math.round((b-a)/864e5):0,
   dt=a?(df>0?fd2(a)+' – '+fd2(b):fdy(a)):'',tm=hm(x.dep)+(x.arr?(hm(x.dep)?' – ':'')+hm(x.arr)+(df>0?'+'+df:''):'');
   return`<tr><td><b>${esc(x.no||'')}</b></td><td>${esc(dt)}</td><td>${esc((x.sektor||'').replace(/\s*-\s*/g,' – '))}</td><td><b>${esc(tm)}</b></td></tr>`},
  PA=(Array.isArray(r.prices)?r.prices:[]).filter(x=>x&&+x.v>0),P=PA.filter(x=>!x.where||x.where=='atas'),PB=PA.filter(x=>x.where=='belum'),PO=PA.filter(x=>x.where=='opsional'),pli=x=>`<li>${esc(x.l||'')} — <b>IDR ${rpd(x.v)} / pax</b></li>`,
  bl=t=>{const a=paras(t);return a.length?`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''},
  meal=(v,k)=>v?`<div class="y">${k} : YES</div>`:`<div class="no">${k} : –</div>`,
  hot=t=>{const a=paras(t);return a.length>1?`<b class="hn">${esc(a[0])}</b><div>${a.slice(1).map(x=>esc(x)).join('<br>')}</div>`:esc(a[0]||'')},
  trn=d=>[d.t1,d.t2].filter(Boolean).map(x=>`<b>${esc(x)}</b>`).join('<br>')+(d.tn?`<div class="tn">${esc(d.tn)}</div>`:''),
  row=(d,i)=>{const dt=at(i);return`<tr><td class="c d1"><b class="dy">DAY ${String(i+1).padStart(2,'0')}</b><div>${esc(dt?fdy(dt):'')}</div></td><td><b class="pt">${esc(d.t||'')}</b>${d.tw?`<div class="tw">• TOKO WAJIB: ${esc(d.tw)}</div>`:''}${paras(d.l??d.desc).map(x=>`<div>• ${esc(x)}</div>`).join('')}${d.op?`<div class="op">• OPTIONAL: ${esc(d.op)}</div>`:''}</td><td class="c ml">${meal(d.mp,'B')}${meal(d.ms,'L')}${meal(d.mm,'D')}</td><td class="c">${hot(d.h)}</td><td class="c tr">${trn(d)}</td></tr>`};
 return`<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${esc(r.kode||r.produk||'Itinerary')}</title><style>${ITIN_CSS}</style></head><body>
<div class="hd"><img src="${U(WHI.hdr)}" alt="WHI Tour &amp; Travel"></div><div class="ft"><img src="${U(WHI.ftr)}" alt="Kantor Pusat WHI"></div>
<table class="wrap"><thead><tr><td><div class="sph"></div></td></tr></thead><tfoot><tr><td><div class="spf"></div></td></tr></tfoot><tbody><tr><td class="body">
<div class="ban"><div class="kd">KODE TOUR: ${esc(r.kode||'-')}</div><div class="bt">${esc(r.produk||'')}</div>${(r.rute||autoRute(D))?`<div class="br">${esc(r.rute||autoRute(D))}</div>`:''}</div>
<table class="inf"><tr><td class="il"><div class="kv"><b>DATE</b> : <b>${esc(rng||'-')}</b></div><div class="kv"><b>TOTAL</b> : <b>${r.pax?esc(r.pax)+' PAX':'-'}</b></div>${fl.length?`<div class="fh">${svgI(PLANE,'#fff',11)}FLIGHT DETAILS${air?` (${esc(air)})`:''}</div><table class="fl">${fl.map(flR).join('')}</table>`:''}${r.bagasi?`<div class="bg"><b>Baggage Details:</b> ${esc(r.bagasi)}</div>`:''}</td><td class="ir">${r.highlight?`<div class="hl"><b>✦ HIGHLIGHT TOUR</b>${bl(r.highlight)}</div>`:''}</td></tr></table>
${n?`<h2 class="st">ITINERARY (${n} HARI)</h2><table class="it"><thead><tr><th>DATE</th><th>DESTINATION &amp; PROGRAM</th><th>MEALS</th><th>ACCOMMODATION</th><th>TRANSPORT</th></tr></thead><tbody>${D.map(row).join('')}</tbody></table>`:''}
${P.length?`<h2 class="st">RINCIAN BIAYA</h2><table class="pr"><tr>${P.map(x=>`<th>${esc(x.l||'')}</th>`).join('')}</tr><tr>${P.map(x=>`<td>${x.plus?'+ ':''}IDR ${rpd(x.v)} / pax</td>`).join('')}</tr></table>`:''}
${r.catatan?`<h2 class="st">KETENTUAN PAKET</h2><div class="nt"><b>NOTE:</b>${paras(r.catatan).map((x,i)=>`<div>${i+1}. ${esc(x)}</div>`).join('')}</div>`:''}
${r.tnc&&(DB.master.tnc||[]).length?`<h2 class="st">SYARAT &amp; KETENTUAN</h2><div class="nt">${numHtml(DB.master.tnc)}</div>`:''}
${(()=>{const vt=VISAT.find(x=>x[0]==r.visaJenis),L=vt?(DB.master[vt[1]]||[]):[];return L.length?`<h2 class="st">SYARAT VISA — ${esc(r.visaJenis)}</h2><div class="nt">${numHtml(L)}</div>`:''})()}
${r.inc||r.exc||PB.length?`<table class="ie"><tr><td class="ok"><b>✓ HARGA SUDAH TERMASUK</b>${bl(r.inc)}</td><td class="ng"><b>✕ HARGA BELUM TERMASUK</b>${bl(r.exc)}${PB.length?`<ul>${PB.map(pli).join('')}</ul>`:''}</td></tr></table>`:''}
${r.optt||PO.length?`<div class="ot"><b>OPTIONAL TOUR (PILIHAN TAMBAHAN / TIDAK WAJIB)</b>${bl(r.optt)}${PO.length?`<ul>${PO.map(pli).join('')}</ul>`:''}</div>`:''}
</td></tr></tbody></table></body></html>`}
function itinPreview(r){if(!r)return;const o0=document.getElementById('docov');if(o0)o0.remove();
 const o=document.createElement('div');o.id='docov';o.innerHTML='<div class="dvb"><b>Pratinjau Itinerary</b><span><button class="pri" id="dvp" type="button">Cetak / Simpan PDF</button> <button id="dvx" type="button">Tutup</button></span></div><iframe id="dvf" title="Pratinjau"></iframe>';
 document.body.appendChild(o);const fr=o.querySelector('#dvf');fr.srcdoc=itinDoc(r);
 o.querySelector('#dvx').onclick=()=>o.remove();
 o.querySelector('#dvp').onclick=()=>{const w=fr.contentWindow,t=document.title;document.title=(r.kode||r.produk||'Itinerary')+' - Itinerary';w.focus();w.print();setTimeout(()=>{document.title=t},1500)}}

// ================= FLIGHT DETAILS: baris penerbangan (tambah baris untuk transit) =================
const FDIR=['Berangkat','Kembali'];
const hmOf=s=>{const m=String(s||'').match(/T(\d\d:\d\d)/);return m?m[1]:''};
const jamN=s=>{const m=String(s||'').match(/(\d{1,2})\s*[:.]?\s*(\d{2})/);return m&&+m[1]<24&&+m[2]<60?String(+m[1]).padStart(2,'0')+':'+m[2]:''};
function flNorm(r){r=r||{};const tgl=r.tgl||(r.dep?String(r.dep).slice(0,10):'');let j1=r.jam1,j2=r.jam2;if(j1==null)j1=hmOf(r.dep);if(j2==null){j2=hmOf(r.arr);const a=dOf(String(r.dep||'').slice(0,10)),b=dOf(String(r.arr||'').slice(0,10));if(j2&&a&&b&&b>a)j2+=' +'+Math.round((b-a)/864e5)}return{...r,tgl,jam1:j1||'',jam2:j2||''}}
function flDerive(x){const d=dOf(x.tgl);x.dep=d&&jamN(x.jam1)?x.tgl+'T'+jamN(x.jam1):(x.tgl||'');let n=0;const pm=String(x.jam2||'').match(/\+\s*(\d)/);if(pm)n=+pm[1];else if(jamN(x.jam1)&&jamN(x.jam2)&&jamN(x.jam2)<=jamN(x.jam1))n=1;
 if(d&&jamN(x.jam2)){const e=new Date(d);e.setDate(e.getDate()+n);x.arr=iso(e)+'T'+jamN(x.jam2)}else x.arr='';return x}
/* arah otomatis dari sektor: baris yang kembali ke bandara asal (dan sesudahnya) = Kembali */
function flDirs(a){const o=(String(a[0]&&a[0].sektor||'').toUpperCase().match(/[A-Z]{3}/)||[''])[0];let back=false;a.forEach((x,i)=>{const s=String(x.sektor||'').toUpperCase().match(/[A-Z]{3}/g)||[];if(!o||s.length<2){if(!x.arah)x.arah='Berangkat';return}if(back||(i>0&&s[s.length-1]==o))back=true;x.arah=back?'Kembali':'Berangkat'});return a}
const flRow=(r,i)=>{r=flNorm(r);return`<tr><td class="fno">${i+1}</td><td><select class="fa"><option value=""></option>${optList(DB.master.airline||[],r.airline||'').map(o=>`<option ${o==r.airline?'selected':''}>${esc(o)}</option>`).join('')}</select></td><td><input class="fn" value="${esc(r.no||'')}" placeholder="mis. SV 817"></td><td>${dtIn('class="fdt"',r.tgl,0)}</td><td><input class="fs" value="${esc(r.sektor||'')}" placeholder="mis. CGK-JED"></td><td><input class="fj1" value="${esc(r.jam1)}" placeholder="20:00" maxlength="8" style="min-width:80px"></td><td><input class="fj2" value="${esc(r.jam2)}" placeholder="02:00 +1" maxlength="10" style="min-width:90px"></td><td class="act"><a class="fx ia d" title="Hapus penerbangan">${ic('trash',16)}</a></td></tr>`};
const flBox=(f,v)=>{const a=Array.isArray(v)&&v.length?v:[{}];return`<div class="flb" data-fl><div class="tbl" style="margin:0"><table class="ft"><thead><tr><th>No</th><th>Nama Maskapai</th><th>Nomor Penerbangan</th><th>Tanggal</th><th>Sektor</th><th>Jam Berangkat</th><th>Jam Tiba</th><th>Opsi</th></tr></thead><tbody>${a.map((r,i)=>flRow(r,i)).join('')}</tbody></table></div><div style="margin-top:8px;display:flex;gap:10px;align-items:center;flex-wrap:wrap"><button type="button" class="sm ico" data-fadd title="Tambah penerbangan">${ic('plus',14)}${ic('plane')}</button><small style="color:var(--mute)">Tambah baris untuk penerbangan transit / sambungan</small></div>${f._old?`<div class="note" style="margin:8px 0 0">Catatan lama: ${esc(f._old)}</div>`:''}<input type="hidden" name="${f.k}" value="${esc(JSON.stringify(Array.isArray(v)?v:[]))}"></div>`};
function bindFlights(root){root.querySelectorAll('[data-fl]').forEach(b=>{if(b._b)return;b._b=1;
 const h=b.querySelector('input[name]'),tb=b.querySelector('tbody'),q=(r,x)=>r.querySelector(x);
 const sync=()=>{[...tb.rows].forEach((r,i)=>q(r,'.fno').textContent=i+1);const A=[...tb.rows].map(r=>({airline:q(r,'.fa').value,no:q(r,'.fn').value.trim(),tgl:q(r,'.fdt').value,sektor:q(r,'.fs').value.trim(),jam1:q(r,'.fj1').value.trim(),jam2:q(r,'.fj2').value.trim()})).filter(x=>Object.values(x).some(Boolean));h.value=JSON.stringify(flDirs(A.map(flDerive)))};
 b.addEventListener('input',sync);b.addEventListener('change',sync);
 q(b,'[data-fadd]').onclick=()=>{tb.insertAdjacentHTML('beforeend',flRow({},tb.rows.length));bindDates(b);sync()};

 b.addEventListener('click',e=>{const x=e.target.closest('.fx');if(x){x.closest('tr').remove();sync()}})})}
function parseStart(per){const s=String(per||''),dm=s.match(/^\s*(\d{1,2})/),ms=[...s.matchAll(/[A-Za-z]{3,}/g)].map(x=>MON[x[0].slice(0,3).toLowerCase()]).filter(x=>x!==undefined),ys=[...s.matchAll(/\b(20\d\d)\b/g)].map(x=>+x[1]);
 if(!dm||!ms.length||!ys.length)return null;let y=ys[0];if(ys.length==1&&ms.length>1&&ms[1]<ms[0])y--;const d=mk(y,ms[0],+dm[1]);return d?iso(d):null}

// ================= STATUS =================
const ST=['Materialized','Belum Materialized','Issued','Cancel'],STV={Materialized:'mat','Belum Materialized':'bel',Issued:'iss',Cancel:'can'};
const badge=v=>v?`<span class="bdg" style="background:var(--s-${STV[v]||'bel'});color:var(--s-${STV[v]||'bel'}-t)">${esc(v)}</span>`:'–';
const PS={Belum:'bel',Proses:'pro',Done:'don'},pbadge=v=>`<span class="bdg" style="background:var(--p-${PS[v]});color:var(--p-${PS[v]}-t)">${v}</span>`;
const PROG=['-','PROCESS','DONE','CANCEL'];
/* Hari libur: akhir pekan + tanggal di Master Data 'Hari Libur' (baris "YYYY-MM-DD keterangan") */
const LIBUR0=['2026-12-24 Cuti bersama Natal','2026-12-25 Natal','2027-01-01 Tahun Baru 2027','2027-01-05 Isra Mikraj','2027-02-05 Cuti bersama Imlek','2027-02-06 Imlek','2027-03-08 Nyepi','2027-03-09 Cuti bersama Idulfitri','2027-03-10 Idulfitri','2027-03-11 Idulfitri','2027-03-12 Cuti bersama Idulfitri','2027-03-15 Cuti bersama Idulfitri','2027-03-25 Cuti bersama Wafat Yesus Kristus','2027-03-26 Wafat Yesus Kristus','2027-03-28 Paskah','2027-05-01 Hari Buruh','2027-05-06 Kenaikan Yesus Kristus','2027-05-17 Idul Adha','2027-05-18 Cuti bersama Idul Adha','2027-05-19 Cuti bersama Waisak','2027-05-20 Waisak','2027-06-01 Hari Lahir Pancasila','2027-06-06 Tahun Baru Islam','2027-08-15 Maulid Nabi','2027-08-17 Hari Kemerdekaan','2027-12-24 Cuti bersama Natal','2027-12-25 Natal','2027-12-26 Isra Mikraj'];
const isLibur=d=>d.getDay()==0||d.getDay()==6||(DB.master.libur||[]).some(x=>String(x).slice(0,10)==iso(d));
const addD=(d,k)=>{const x=new Date(d);x.setDate(x.getDate()+k);return x};
/* Handling keberangkatan = H-3 sebelum berangkat; kalau libur dimajukan ke hari kerja sebelumnya */
const handDep=s=>{const d=dOf(s);if(!d)return'';let x=addD(d,-3),n=0;while(isLibur(x)&&n++<30)x=addD(x,-1);return iso(x)};
const handPul=s=>{const d=dOf(s);return d?iso(addD(d,-1)):''};
const TLF=[['tlHandling','Handling Keberangkatan (H-3)'],['tlHandlingP','Handling Pulang ke airport (H-1)'],['tlDp','DP / Deposit'],['tlFp','Full Payment'],['tlNameIn','Name In'],['tlTtl','Issued Tiket (TTL)'],['tlItin','Final Itinerary'],['tlDoc','Dokumen / Visa']];
/* timelimit dianggap selesai bila ditandai Done, atau progress terkait (Name In / Issued Ticket / Final Itinerary) sudah Done */
const TLPROG={tlNameIn:'nameIn',tlTtl:'issuedTicket',tlItin:'finalItin'};
const tlOk=(g,k)=>{const v=DB.tldone['groups|'+g.id+'|'+k],pk=TLPROG[k];return v===true||(typeof v=='string'&&v===g[k])||!!(pk&&g[pk]=='Done')};
function tlNext(g){return TLF.filter(([k])=>g[k]&&!tlOk(g,k)&&dOf(g[k])).map(([k,l])=>({k,l,tgl:g[k]})).sort((a,b)=>a.tgl<b.tgl?-1:a.tgl>b.tgl?1:0)[0]}

/* PNR Quotation <-> Seat Block (dicocokkan lewat kode PNR) */
const pnrN=v=>String(v||'').trim().toUpperCase();
const sbFind=v=>pnrN(v)?rows('seatBlock').find(r=>pnrN(r.pnr)==pnrN(v)):null;
const sbCalc=r=>{if(!pnrN(r.pnr))return'';const s=sbFind(r.pnr);return s?(+s.booked||0)+' / '+(+s.blockSeat||0)+' seat':'PNR belum ada di Seat Block'};
const sbUse=r=>pnrN(r.pnr)?rows('product').filter(p=>pnrN(p.pnr)==pnrN(r.pnr)).map(p=>p.produk||p.client||'(tanpa nama)').join(', '):'';
/* Itinerary untuk quotation Series: tertaut (qRef) atau tanggal hari ke-1 + kategori sama */
const itOf=r=>{const k=r.kategori||'Leisure',L=rows('productHighlight').filter(x=>(x.kategori||'Leisure')==k&&(x.qRef==r.id||(!x.qRef&&r.tanggal&&x.tglBerangkat==r.tanggal&&String(r.produk||'').toUpperCase().split(/[^A-Z0-9]+/).some(w=>w.length>=4&&String(x.produk||'').toUpperCase().includes(w)))));return L.length?1:0};
const sbInfo=s=>`Seat Block: ${esc(s.airline||'-')} · Block ${+s.blockSeat||0} · Booked ${+s.booked||0}${s.releaseNotice?' · Release notice '+esc(fdate(s.releaseNotice)):''}`;
/* Budget Plan: budget total = margin group/pax x blocking seat + margin add-on; pencapaian = actual margin / budget total */
function bpBudget(r){const b=(+r.marginGroup||0)*(+r.blockingSeat||0)+(+r.marginAddOn||0);return b||''}
function bpAch(r){const b=bpBudget(r);if(!b||r.actualMargin===undefined||r.actualMargin===null||r.actualMargin==='')return'';return Math.round((+r.actualMargin||0)/b*1000)/10}
/* Tour Leader: data operasional TL per grup (koleksi tlData, dipisah dengan fix.jenis) */
const tlOf=r=>{const g=gById(r.grupId);return g?(g.tourLeader||''):''};
const chkN=(r,ks)=>{const n=ks.filter(k=>r[k]).length;return n+' / '+ks.length};
const PRE_K=['pBriefing','pItin','pManifest','pTiket','pVisa','pPerl','pLO','pAsuransi'];
const DOK_K=['dItin','dManifest','dRooming','dTiket','dVoucher','dAsuransi','dVisa','dKontak','dUang'];
const feeHari=r=>{if(+r.hari>0)return +r.hari;const g=gById(r.grupId),a=g&&dOf(g.tglBerangkat),b=g&&dOf(g.tglPulang);return a&&b&&b>=a?Math.round((b-a)/864e5)+1:0};
const feeTotalFee=r=>(+r.feePerHari||0)*feeHari(r);
const feeAllow=r=>(+r.allowance||0)*((r.mataUang||'IDR')=='IDR'?1:(+r.kurs||0));
const feeTotal=r=>feeTotalFee(r)+feeAllow(r);
const idr=v=>v?'Rp '+rp(v):'';
// ================= MASTER DATA (sumber dropdown) =================
const MK={destinasi:['Destinasi',[['groups','destinasi'],['push','destinasi'],['release','destinasi'],['budgetPlan','destinasi']]],
 airline:['Airlines',[['groups','airlines'],['push','airline'],['seatBlock','airline'],['productHighlight','airline'],['tlSchedule','maskapai'],['budgetPlan','airlines'],['product','airline']]],
 tourLeader:['Tour Leader',[['groups','tourLeader'],['review','tourLeader'],['tlSchedule','tourLeader']]],
 landOperator:['Land Operator',[['groups','landOperator'],['review','landOperator'],['files','landOperator'],['product','landOperator']]],
 cs:['CS',[['release','cs']]],pic:['PIC',[['product','pic']]],
 perlengkapan:['Item Perlengkapan',[]],dokumen:['Dokumen Peserta',[]],
 tnc:['S&K Standar (Itinerary)',[]],vEVISA:['Syarat Visa: EVISA',[]],vVOA:['Syarat Visa: VOA',[]],vGROUP:['Syarat Visa: VISA GROUP',[]],vSCHENGEN:['Syarat Visa: SCHENGEN',[]],vWAIVER:['Syarat Visa: WAIVER/JAVES',[]],libur:['Hari Libur (untuk Timelimit Handling)',[]]};
/* daftar yang urutannya dijaga (ceklis / baris teks template) */
const MORD=new Set(['perlengkapan','dokumen','tnc','vEVISA','vVOA','vGROUP','vSCHENGEN','vWAIVER','libur']),MTXT=new Set(['tnc','vEVISA','vVOA','vGROUP','vSCHENGEN','vWAIVER','libur']);
/* Daftar teks bertingkat: baris berawalan "- " adalah sub-baris dari baris di atasnya */
const isKid=x=>/^-\s/.test(String(x));
const normLine=x=>{x=String(x).replace(/\s+$/,'');const kid=/^(\s{2,}|\t)/.test(x)||/^\s*[-•>]\s*/.test(x);let t=x.trim().replace(/^[-•>]\s*/,'').replace(/^\d{1,2}\s*[.)]\s+/,'').trim();return t?(kid?'- ':'')+t:''};
const grpItems=L=>{const o=[];(L||[]).forEach(x=>{if(isKid(x)&&o.length)o[o.length-1].kids.push(String(x).slice(2));else o.push({t:isKid(x)?String(x).slice(2):String(x),kids:[]})});return o};
const numHtml=L=>grpItems(L).map((g,i)=>`<div>${i+1}. ${esc(g.t)}</div>`+g.kids.map((k,j)=>`<div style="padding-left:22px">${j+1}. ${esc(k)}</div>`).join('')).join('');
const VISAT=[['EVISA','vEVISA'],['VOA','vVOA'],['VISA GROUP','vGROUP'],['SCHENGEN','vSCHENGEN'],['WAIVER/JAVES/EVISA','vWAIVER']],VOPT=['',...VISAT.map(x=>x[0])];
/* Daftar master buatan sendiri: DB.master.customList berisi baris "visa|Nama" atau "daftar|Nama" */
const cSlug=l=>String(l).toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
function applyCustom(d){(d.master&&d.master.customList||[]).forEach(x=>{const i=String(x).indexOf('|'),kind=String(x).slice(0,i),lab=String(x).slice(i+1).trim();if(!lab)return;
 if(kind=='visa'){const k='vc_'+cSlug(lab);if(!MK[k]){MK[k]=['Syarat Visa: '+lab,[]];MORD.add(k);MTXT.add(k)}if(!VISAT.some(v=>v[1]==k)){VISAT.push([lab,k]);VOPT.push(lab)}}
 else{const k='mc_'+cSlug(lab);if(!MK[k]){MK[k]=[lab,[]];MORD.add(k)}}})}
function dropCustom(def){const i=def.indexOf('|'),kind=def.slice(0,i),lab=def.slice(i+1),k=(kind=='visa'?'vc_':'mc_')+cSlug(lab);delete MK[k];MORD.delete(k);MTXT.delete(k);
 const a=VISAT.findIndex(v=>v[1]==k);if(a>=0)VISAT.splice(a,1);const b=VOPT.indexOf(lab);if(b>0)VOPT.splice(b,1);delete DB.master[k];return k}
/* isi awal (draft, silakan disesuaikan di Master Data) */
const TMPL0={libur:LIBUR0,
 tnc:['Harga dapat berubah sewaktu-waktu mengikuti kurs, tarif maskapai, dan ketersediaan hotel hingga pembayaran lunas.','Pendaftaran dianggap sah setelah DP diterima; pelunasan dilakukan paling lambat sesuai timelimit yang diinformasikan.','Pembatalan oleh peserta dikenakan biaya sesuai ketentuan maskapai, hotel, dan land operator yang berlaku saat pembatalan.','Urutan acara, hotel, dan transportasi dapat berubah mengikuti kondisi di lapangan tanpa mengurangi isi program.','Peserta wajib memiliki paspor dengan masa berlaku minimal 6 bulan dari tanggal keberangkatan.','Biaya yang tidak tercantum pada "Harga sudah termasuk" menjadi tanggung jawab peserta.'],
 vEVISA:['Paspor asli dengan masa berlaku minimal 6 bulan dari tanggal keberangkatan','Scan halaman data paspor (jelas dan berwarna)','Pas foto berwarna terbaru, latar putih','Data peserta harus sama dengan paspor (nama, tempat dan tanggal lahir)','Proses dan lama pengerjaan mengikuti kebijakan kedutaan dan dapat berubah'],
 vVOA:['Paspor asli dengan masa berlaku minimal 6 bulan dari tanggal keberangkatan','Pas foto berwarna terbaru','Tiket pergi-pulang dan bukti akomodasi','Biaya VOA dibayar di bandara kedatangan (jika belum termasuk paket)'],
 vGROUP:['Paspor asli dengan masa berlaku minimal 6 bulan dari tanggal keberangkatan','Pas foto berwarna terbaru, latar putih','Fotokopi KTP dan Kartu Keluarga','Formulir visa diisi lengkap dan ditandatangani','Paspor diserahkan ke kantor sesuai jadwal collect visa'],
 vSCHENGEN:['Paspor asli dengan masa berlaku minimal 6 bulan dan minimal 2 halaman kosong','Pas foto berwarna sesuai standar biometrik','Fotokopi KTP dan Kartu Keluarga','Rekening koran 3 bulan terakhir','Surat keterangan kerja / usaha','Kehadiran untuk perekaman biometrik jika diwajibkan'],
 vWAIVER:['Paspor asli dengan masa berlaku minimal 6 bulan dari tanggal keberangkatan','Scan halaman data paspor','Pendaftaran / aplikasi online sesuai ketentuan negara tujuan']};

const DEF_PERL=['Koper','Totebag','Buku doa','Sajadah','Kain ihram / mukena','ID card','Luggage tag','Banner'],DEF_DOK=['Paspor','Foto','KTP','KK','Visa'];

// ================= SKEMA MODUL =================
const sel=o=>({type:'select',opt:o}),cb=m=>({type:'combo',m});
const F=(k,l,x={})=>({k,l,...x});
const tlG=k=>r=>r.id+'|'+(r[k]||'');
const tlSerF=[F('destinasi','Destinasi',{list:1}),F('periode','Tanggal',{list:1}),F('status','Status',{type:'status',list:1}),
 F('tlDp','TL Deposit',{type:'tlin',ro:1,list:1,calc:tlG('tlDp')}),F('tlNameIn','TL Namelist',{type:'tlin',ro:1,list:1,calc:tlG('tlNameIn')}),F('tlTtl','TL Issued Ticket',{type:'tlin',ro:1,list:1,calc:tlG('tlTtl')}),F('tlFp','TL Fullpayment Operator',{type:'tlin',ro:1,list:1,calc:tlG('tlFp')})];
const tlSerH=[...tlSerF,F('tlHandling','TL Handling (H-3)',{type:'date',ro:1,list:1})];
const tlRel=r=>r.status!='Cancel';
const S=[
{id:'qtnSU',col:'product',fix:{tipe:'Series',kategori:'Umroh'},title:'Quotation Series Umroh',sheet:'SERIES – QUOTATION',fields:[F('produk','Produk',{list:1,req:1}),F('pic','PIC',{...cb('pic'),list:1}),F('totalSeat','Total Seat',{list:1,seat:1}),F('tanggal','Tgl Berangkat',{type:'date',list:1,brk:1}),F('tglPulang','Tgl Pulang',{type:'date',list:1}),F('aprStatus','Approval',{type:'apr',ro:1,list:1}),F('specialReq','Special Req'),F('pnr','Kode PNR',{brk:1}),F('_sb','Seat Block (booked / block)',{ro:1,list:1,calc:sbCalc}),F('_it','Itinerary',{ro:1,list:1,calc:itOf,type:'ck2'}),F('flights','Flight Details',{type:'flights'})]},
{id:'qtnSL',col:'product',fix:{tipe:'Series',kategori:'Leisure'},dflt:{kategori:'Leisure'},title:'Quotation Series Leisure',sheet:'SERIES – QUOTATION',fields:[F('produk','Produk',{list:1,req:1}),F('pic','PIC',{...cb('pic'),list:1}),F('totalSeat','Total Seat',{list:1,seat:1}),F('tanggal','Tgl Berangkat',{type:'date',list:1,brk:1}),F('tglPulang','Tgl Pulang',{type:'date',list:1}),F('aprStatus','Approval',{type:'apr',ro:1,list:1}),F('specialReq','Special Req'),F('pnr','Kode PNR',{brk:1}),F('_sb','Seat Block (booked / block)',{ro:1,list:1,calc:sbCalc}),F('_it','Itinerary',{ro:1,list:1,calc:itOf,type:'ck2'}),F('flights','Flight Details',{type:'flights'})]},
{id:'katalogU',col:'productHighlight',fix:{kategori:'Umroh'},title:'Itinerary Series Umroh',sheet:'PRODUCT HIGHLIGHT',fields:[F('bulan','Bulan',{...sel(BL),list:1}),F('produk','Produk',{list:1,req:1}),F('tanggal','Tanggal',{list:1}),F('airline','Airline',{...cb('airline'),list:1}),F('harga','Harga (IDR)',{type:'number',list:1}),F('maxDisc','Max Disc / pax',{type:'number'}),F('tipping','Tipping / Visa / Biaya lain',{type:'textarea'}),F('highlight','Highlight',{type:'textarea'}),F('status','Status',{...sel(['AVAILABLE','SOLD','CANCEL']),list:1}),F('itinerary','Itinerary (per hari)',{type:'textarea'}),F('gambar','Gambar / flyer',{type:'img',list:1})]},
{id:'katalog',col:'productHighlight',fix:{kategori:'Leisure'},dflt:{kategori:'Leisure'},doc:1,seed:()=>{const x=rows('productHighlight').find(r=>r.catatan||r.inc||r.exc);return{prices:(x&&Array.isArray(x.prices)&&x.prices.length?x.prices:DEFPRICES).map(p=>({l:p.l,plus:!!p.plus})),...(x?{catatan:x.catatan,inc:x.inc,exc:x.exc}:{})}},title:'Itinerary Series Leisure',sheet:'PRODUCT HIGHLIGHT',fields:[F('kode','Kode tour',{list:1,sec:'Info tour'}),F('produk','Judul tour',{list:1,req:1}),F('rute','Rute',{ro:1}),F('tglBerangkat','Tanggal hari ke-1',{type:'date',list:1}),F('pax','Total pax',{type:'number',list:1}),F('status','Status',{...sel(['AVAILABLE','SOLD','CANCEL']),list:1}),F('highlight','Highlight tour (satu poin per baris)',{type:'textarea'}),F('flights','Penerbangan',{type:'flights',sec:'Penerbangan'}),F('bagasi','Detail bagasi'),F('days','Itinerary per hari',{type:'days',sec:'Itinerary per hari'}),F('prices','Rincian biaya',{type:'prices',sec:'Rincian biaya'}),F('catatan','Catatan (satu poin per baris)',{type:'textarea',sec:'Ketentuan paket'}),F('tnc','Cetak syarat & ketentuan standar',{type:'check'}),F('visaJenis','Syarat visa otomatis',{...sel(VOPT)}),F('inc','Harga sudah termasuk (satu poin per baris)',{type:'textarea'}),F('exc','Harga belum termasuk (satu poin per baris)',{type:'textarea'}),F('optt','Optional tour (satu poin per baris)',{type:'textarea'}),F('maxDisc','Max Disc / pax',{type:'number',sec:'Internal (tidak ikut dicetak)'}),F('tipping','Tipping / Visa / Biaya lain',{type:'textarea'})]},
{id:'qtnIU',col:'product',fix:{tipe:'Incentive',kategori:'Umroh'},title:'Quotation Incentive Umroh',sheet:'INCENTIVE – QUOTATION',fields:[F('client','Nama Client / Perusahaan',{list:1}),F('picClient','PIC Client'),F('produk','Nama Program',{list:1,req:1}),F('pic','PIC',{...cb('pic'),list:1}),F('totalSeat','Total Seat',{list:1,seat:1}),F('tanggal','Tgl Berangkat',{type:'date',list:1,brk:1}),F('tglPulang','Tgl Pulang',{type:'date',list:1}),F('aprStatus','Approval',{type:'apr',ro:1,list:1}),F('specialReq','Special Req'),F('pnr','Kode PNR',{brk:1}),F('_sb','Seat Block (booked / block)',{ro:1,list:1,calc:sbCalc}),F('_it','Itinerary',{ro:1,list:1,calc:itOf,type:'ck2'}),F('flights','Flight Details',{type:'flights'})]},
{id:'qtnI',col:'product',fix:{tipe:'Incentive',kategori:'Leisure'},dflt:{kategori:'Leisure'},title:'Quotation Incentive Leisure',sheet:'INCENTIVE – QUOTATION',fields:[F('client','Nama Client / Perusahaan',{list:1}),F('picClient','PIC Client'),F('produk','Nama Program',{list:1,req:1}),F('pic','PIC',{...cb('pic'),list:1}),F('totalSeat','Total Seat',{list:1,seat:1}),F('tanggal','Tgl Berangkat',{type:'date',list:1,brk:1}),F('tglPulang','Tgl Pulang',{type:'date',list:1}),F('aprStatus','Approval',{type:'apr',ro:1,list:1}),F('specialReq','Special Req'),F('pnr','Kode PNR',{brk:1}),F('_sb','Seat Block (booked / block)',{ro:1,list:1,calc:sbCalc}),F('_it','Itinerary',{ro:1,list:1,calc:itOf,type:'ck2'}),F('flights','Flight Details',{type:'flights'})]},
{id:'offeringU',col:'offering',fix:{kategori:'Umroh'},title:'Offering Incentive Umroh',sheet:'OFFERING',fields:[F('client','Client',{list:1}),F('judul','Judul Penawaran',{list:1}),F('periode','Periode',{list:1}),F('pax','Jumlah Pax',{type:'number',list:1}),F('harga','Harga / pax (IDR)',{type:'number',list:1}),F('status','Status',{...sel(['Draft','Dikirim','Deal','Batal']),list:1}),F('deskripsi','Deskripsi / Highlight',{type:'textarea'}),F('gambar','Gambar penawaran',{type:'img',list:1})]},
{id:'offering',fix:{kategori:'Leisure'},dflt:{kategori:'Leisure'},title:'Offering Incentive Leisure',sheet:'OFFERING',fields:[F('client','Client',{list:1}),F('judul','Judul Penawaran',{list:1}),F('periode','Periode',{list:1}),F('pax','Jumlah Pax',{type:'number',list:1}),F('harga','Harga / pax (IDR)',{type:'number',list:1}),F('status','Status',{...sel(['Draft','Dikirim','Deal','Batal']),list:1}),F('deskripsi','Deskripsi / Highlight',{type:'textarea'}),F('gambar','Gambar penawaran',{type:'img',list:1})]},
{id:'groups',title:'Monthly Report',sheet:'NEW OPERATION – REPORT',fields:[
 F('tahun','Tahun',{type:'number',sec:'Info grup'}),F('bulan','Bulan',{...sel(BL),list:1}),F('destinasi','Destinasi',{...cb('destinasi'),list:1,req:1}),F('periode','Tanggal (teks)',{list:1}),F('tglBerangkat','Tgl berangkat',{type:'date'}),F('tglPulang','Tgl pulang',{type:'date'}),F('airlines','Airlines',{...cb('airline'),list:1}),F('kategori','Kategori',{...sel(['Leisure','Incentive','Umroh','Ticket Only']),list:1}),F('matPct','Target Materialisasi (%) — status otomatis: Actual ≥ Blocking × %',{type:'number'}),F('status','Status',{type:'status',list:1}),F('blockingSeat','Blocking Seat',{type:'number',list:1}),F('actualSeat','Actual Seat',{type:'number',list:1}),F('tourLeader','Tour Leader',{...cb('tourLeader'),list:1}),F('landOperator','Land Operator',cb('landOperator')),
 F('tlDp','DP / Deposit',{type:'date',sec:'Timelimit'}),F('tlFp','Full Payment',{type:'date'}),F('tlNameIn','Name In',{type:'date'}),F('tlTtl','Issued Tiket (TTL)',{type:'date'}),F('tlItin','Final Itinerary',{type:'date'}),F('tlDoc','Dokumen / Visa',{type:'date'}),F('tlCatatan','Catatan timelimit',{type:'textarea'}),
 F('nameIn','Name In',{...sel(PROG),sec:'Progress'}),F('issuedTicket','Issued Ticket',sel([...PROG,'LA ONLY'])),F('finalItin','Final Itinerary',sel(PROG)),
 F('visa','Jenis Visa',{...sel(['NON VISA','EVISA','VOA','VISA GROUP','SCHENGEN','WAIVER/JAVES/EVISA','LA ONLY']),sec:'Visa & paspor'}),F('visaCollect','Visa: Collect Data',{type:'number'}),F('visaProcess','Visa: On Process',{type:'number'}),F('visaReject','Visa: Reject',{type:'number'}),F('visaApproved','Visa: Approved',{type:'number'}),F('pasporWHI','Paspor di WHI',{type:'number'}),F('pasporPeserta','Paspor di Peserta',{type:'number'}),
 F('remarks','Catatan / Remarks',{type:'textarea',sec:'Catatan & report after trip'}),F('handling','Report: Handling'),F('reportVideo','Report Video',sel(['Yes','No'])),F('reportTour','Report Tour',sel(['Yes','No'])),F('loReport','Report: Land Operator',{type:'textarea'}),F('details','Report: Details',{type:'textarea'})]},
{id:'review',title:'Report After Trip',sheet:'REPORT TL & LO',fields:[F('grupId','Grup',{type:'group',list:1,req:1}),F('tourLeader','Tour Leader',{...cb('tourLeader'),list:1}),F('skorTL','Nilai TL (1-5)',{...sel([1,2,3,4,5]),list:1}),F('plusTL','TL – Plus',{type:'textarea'}),F('minusTL','TL – Minus',{type:'textarea'}),F('landOperator','Land Operator',{...cb('landOperator'),list:1}),F('skorLO','Nilai LO (1-5)',{...sel([1,2,3,4,5]),list:1}),F('plusLO','LO – Plus',{type:'textarea'}),F('minusLO','LO – Minus',{type:'textarea'}),F('hotel','Hotel'),F('makan','Makan'),F('bus','Bus & Driver'),F('guide','Guide'),F('masukan','Masukan',{type:'textarea'})]},
{id:'tlSchedule',title:'Jadwal Tour Leader',sheet:'JADWAL TL',fields:[F('paket','Paket',{list:1}),F('bulan','Bulan',{...sel(BL),list:1}),F('tanggal','Tanggal',{list:1}),F('seat','Jumlah Seat',{list:1}),F('maskapai','Maskapai',cb('airline')),F('harga','Harga Paket',{type:'number'}),F('tourLeader','Tour Leader',{...cb('tourLeader'),list:1}),F('status','Status',{...sel(['-','CONFIRM','CANCEL']),list:1})]},
{id:'seatBlock',title:'Seat Block Airline',sheet:'SEAT BLOCK',fields:[F('airline','Airline',{...cb('airline'),list:1}),F('departure','Departure Date',{type:'date',list:1}),F('return','Return Date',{type:'date'}),F('blockSeat','Block Seat',{type:'number',list:1}),F('booked','Actual Booked',{type:'number',list:1}),F('releaseNotice','Block Release Notice',{type:'date',list:1}),F('pttn','PTTN'),F('pnr','PNR',{list:1}),F('_use','Dipakai di Quotation',{ro:1,list:1,calc:sbUse})]},
{id:'tlSer',col:'groups',only:r=>(r.kategori||'Leisure')!='Incentive'&&(r.kategori||'Leisure')!='Ticket Only'&&tlRel(r),noAdd:1,title:'Timelimit Product Series',sheet:'GRUP SERIES (RELEASE & GO AHEAD)',fields:tlSerH},
{id:'tlDocM',col:'groups',only:tlRel,noAdd:1,title:'Timelimit Document',sheet:'GRUP (RELEASE & GO AHEAD)',fields:[F('destinasi','Destinasi',{list:1}),F('periode','Tanggal',{list:1}),F('kategori','Kategori',{list:1}),F('status','Status',{type:'status',list:1}),F('tlItin','TL Final Itinerary',{type:'tlin',ro:1,list:1,calc:tlG('tlItin')}),F('tlDoc','TL Dokumen / Visa',{type:'tlin',ro:1,list:1,calc:tlG('tlDoc')})]},
{id:'tlInc',col:'groups',only:r=>r.kategori=='Incentive'&&tlRel(r),noAdd:1,title:'Timelimit Incentive',sheet:'GRUP INCENTIVE (RELEASE & GO AHEAD)',fields:tlSerH},
{id:'tlHalper',col:'tlData',fix:{jenis:'Halper'},title:'Halper',sheet:'TL – HALPER',fields:[F('grupId','Grup',{type:'group',list:1,req:1}),F('_tl','Tour Leader',{ro:1,list:1,calc:tlOf}), F('nama','Nama Halper',{list:1,req:1}),F('peran','Peran / Tugas',{list:1}),F('hp','No. HP / WhatsApp',{list:1}),F('catatan','Catatan',{type:'textarea'})]},
{id:'tlPre',col:'tlData',fix:{jenis:'Pre Departure'},title:'Pre Departure Trip',sheet:'TL – PRE DEPARTURE',fields:[F('grupId','Grup',{type:'group',list:1,req:1}),F('_tl','Tour Leader',{ro:1,list:1,calc:tlOf}), F('tglBriefing','Tanggal Briefing',{type:'date',list:1}),F('metode','Metode',{...sel(['Offline','Zoom / Online','WhatsApp']),list:1}),F('pBriefing','Briefing TL selesai',{type:'check',sec:'Checklist sebelum berangkat'}),F('pItin','Itinerary final diterima TL',{type:'check'}),F('pManifest','Manifest diterima TL',{type:'check'}),F('pTiket','Tiket / e-ticket siap',{type:'check'}),F('pVisa','Visa / dokumen perjalanan siap',{type:'check'}),F('pPerl','Perlengkapan sudah dibagikan',{type:'check'}),F('pLO','Kontak Land Operator diberikan',{type:'check'}),F('pAsuransi','Asuransi / polis siap',{type:'check'}),F('_prog','Progress',{ro:1,list:1,calc:r=>chkN(r,PRE_K)}),F('catatan','Catatan',{type:'textarea'})]},
{id:'tlDok',col:'tlData',fix:{jenis:'Dokumen Trip'},title:'Dokumen Trip',sheet:'TL – DOKUMEN TRIP',fields:[F('grupId','Grup',{type:'group',list:1,req:1}),F('_tl','Tour Leader',{ro:1,list:1,calc:tlOf}), F('tglSerah','Tanggal Diserahkan',{type:'date',list:1}),F('diserahkanKe','Diserahkan ke',{list:1}),F('dItin','Itinerary',{type:'check',sec:'Dokumen yang diserahkan ke TL'}),F('dManifest','Manifest',{type:'check'}),F('dRooming','Rooming List',{type:'check'}),F('dTiket','Tiket / e-ticket',{type:'check'}),F('dVoucher','Voucher hotel & servis',{type:'check'}),F('dAsuransi','Asuransi',{type:'check'}),F('dVisa','Visa / paspor grup',{type:'check'}),F('dKontak','Daftar kontak (LO, hotel, guide)',{type:'check'}),F('dUang','Uang operasional / allowance',{type:'check'}),F('_prog','Kelengkapan',{ro:1,list:1,calc:r=>chkN(r,DOK_K)}),F('catatan','Catatan',{type:'textarea'})]},
{id:'tlFee',col:'tlData',fix:{jenis:'Allowance & Fee'},title:'Allowance & Fee TL',sheet:'TL – ALLOWANCE & FEE',fields:[F('grupId','Grup',{type:'group',list:1,req:1}),F('_tl','Tour Leader',{ro:1,list:1,calc:tlOf}), F('feePerHari','Fee TL per hari (IDR)',{type:'number',sec:'Fee'}),F('hari','Jumlah hari (kosongkan = otomatis dari tanggal grup)',{type:'number'}),F('_hari','Jumlah hari dipakai',{ro:1,list:1,calc:r=>feeHari(r)||''}),F('_fee','Total fee',{ro:1,list:1,calc:r=>idr(feeTotalFee(r))}),F('allowance','Uang saku / allowance',{type:'number',sec:'Allowance'}),F('mataUang','Mata uang',sel(['IDR','USD','KRW','JPY','EUR','SAR','CNY','THB','MYR','SGD','AUD'])),F('kurs','Kurs ke IDR (jika bukan IDR)',{type:'number'}),F('_allow','Allowance (IDR)',{ro:1,list:1,calc:r=>idr(feeAllow(r))}),F('_total','Total diterima TL',{ro:1,list:1,calc:r=>idr(feeTotal(r))}),F('bayar','Status bayar',{...sel(['Belum','Sudah dibayar']),list:1,sec:'Pembayaran'}),F('tglBayar','Tanggal bayar',{type:'date'}),F('catatan','Catatan',{type:'textarea'})]},
{id:'budgetPlan',title:'Budget Plan',sheet:'BUDGET PLAN',fields:[F('destinasi','Destinasi',{...cb('destinasi'),list:1}),F('tanggal','Tanggal',{list:1}),F('airlines','Airlines',cb('airline')),F('kategori','Kategori',{...sel(['Leisure','Incentive','Umroh']),list:1}),F('blockingSeat','Blocking Seat',{type:'number',list:1}),F('marginGroup','Margin Group / pax',{type:'number'}),F('marginAddOn','Margin Add On',{type:'number'}),F('actualSeat','Actual Seat',{type:'number',list:1}),F('actualMargin','Actual Margin',{type:'number',list:1}),F('budgetTotal','Budget total',{type:'number',ro:1,list:1,calc:bpBudget}),F('achPct','Pencapaian',{type:'pct',ro:1,list:1,calc:bpAch})]},
{id:'files',title:'Penawaran LA & Invoice',sheet:'FOLDER',fields:[F('jenis','Jenis',{...sel(['Penawaran LA','Invoice']),list:1}),F('grupId','Grup',{type:'group',list:1}),F('landOperator','Land Operator / Vendor',{...cb('landOperator'),list:1}),F('noInvoice','No. Dokumen',{list:1}),F('nominal','Nominal (IDR)',{type:'number',list:1}),F('jatuhTempo','Jatuh tempo',{type:'date'}),F('file','File (PDF/gambar)',{type:'file',list:1}),F('cekOps','Dicek Operation',{type:'check',list:1}),F('cekRizal','Dicek Rizal',{type:'check',list:1}),F('cekYun','Dicek Ka Yun',{type:'check',list:1}),F('catatan','Catatan',{type:'textarea'})]},
{id:'push',title:'Push Selling',sheet:'PUSH SELLING',fields:[F('tahun','Tahun',{type:'number'}),F('bulan','Bulan report',sel(BL)),F('destinasi','Destinasi',{...cb('destinasi'),req:1}),F('tanggal','Tanggal'),F('airline','Airline',cb('airline')),F('status','Status',{type:'status'}),F('urgent','Urgent',{type:'check'}),F('blockSeat','Block Seat',{type:'number'}),F('actualSeat','Actual Seat',{type:'number'}),F('tlOp','Timelimit OP',{type:'date'}),F('tlDoc','Timelimit Dokumen',{type:'date'}),F('catatan','Catatan',{type:'textarea'})]},
{id:'release',title:'Produk Release',sheet:'PRODUK RELEASE',fields:[F('tahun','Tahun',{type:'number'}),F('bulan','Bulan report',sel(BL)),F('destinasi','Destinasi',{...cb('destinasi'),req:1}),F('tanggal','Tanggal'),F('cs','CS',cb('cs')),F('status','Status',{type:'status'}),F('grupId','Grup terkait',{type:'group'}),F('kategori','Kategori',sel(['Leisure','Incentive'])),F('detail','Detail',sel(['Release','Flyer','Itinerary','Quotation','WHISys','Cancel'])),F('harga','Harga Release',{type:'number'}),F('catatan','Catatan',{type:'textarea'})]}];
const SS=id=>S.find(s=>s.id==id);
/* Bagian Progress s/d Report After Trip disembunyikan dari form grup (data lama tetap tersimpan) */
{const g=S.find(x=>x.id=='groups');if(g){const H=['nameIn','issuedTicket','finalItin','visa','visaCollect','visaProcess','visaReject','visaApproved','pasporWHI','pasporPeserta','remarks','handling','reportVideo','reportTour','loReport','details'];g.fields.forEach(f=>{if(H.includes(f.k))f.ro=1})}}
/* Kolom Timelimit Handling Pulang (otomatis H-1 sebelum grup pulang) khusus Itinerary Umroh */
const grpOfIt=r=>{if(!r)return null;if(r.qRef){const q=rows('product').find(x=>x.id==r.qRef);if(q&&q.grupId){const g=gById(q.grupId);if(g)return g}}
 const k=r.kategori||'Leisure',W=String(r.produk||'').toUpperCase().split(/[^A-Z0-9]+/).filter(w=>w.length>=4);
 const L=rows('groups').filter(g=>g.tglBerangkat&&g.tglBerangkat==r.tglBerangkat&&(g.kategori||'Leisure')==k&&g.status!='Cancel');
 return L.find(g=>W.some(w=>String(g.destinasi||'').toUpperCase().includes(w)))||(L.length==1?L[0]:null)};
const pulOf=r=>{const g=grpOfIt(r);if(g&&dOf(g.tglPulang))return g.tglPulang;const F=(Array.isArray(r.flights)?r.flights:[]).map(f=>f.tgl).filter(x=>dOf(x)).sort();if(F.length>1)return F[F.length-1];const d=dOf(r.tglBerangkat),n=Array.isArray(r.days)?r.days.length:0;return d&&n>1?iso(addD(d,n-1)):''};
const hpIt=r=>handPul(pulOf(r));
/* Itinerary Series Umroh memakai template yang sama dengan Leisure (hanya kategori berbeda) */
{const i=S.findIndex(s=>s.id=='katalogU'),k=S.find(s=>s.id=='katalog');if(i>=0&&k)S[i]={...k,id:'katalogU',fix:{kategori:'Umroh'},dflt:{kategori:'Umroh'},title:'Itinerary Series Umroh'};const ui=S[i].fields.findIndex(f=>f.k=='pax');S[i].fields=[...S[i].fields];S[i].fields.splice(ui>=0?ui+1:S[i].fields.length,0,F('_hp','TL Handling Pulang (H-1)',{ro:1,list:1,type:'date',calc:hpIt}))}

// ================= DATABASE (disinkronkan ke Firestore oleh main.js) =================
const ARR=['groups','push','release','product','productHighlight','offering','review','files','tlSchedule','seatBlock','budgetPlan','tlData'];
const DB={},rows=c=>DB[c]||(DB[c]=[]);
let ME={email:'',name:'',role:'staff'},SYNC='',started=false;
const isSuper=()=>ME.role=='super_admin';
const gById=id=>rows('groups').find(g=>g.id==id);
const glab=g=>g?`${g.destinasi||'?'} | ${g.periode||fdate(g.tglBerangkat)}`:'(grup tidak ditemukan)';
const up=v=>String(v??'').trim().replace(/\s+/g,' ').toUpperCase();
const newId=()=>'n'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const DKEY={groups:'tglBerangkat',product:'tanggal',productHighlight:'tglBerangkat'};
const byDep=k=>(x,y)=>String(x[k]||'9999').localeCompare(String(y[k]||'9999'))||(x.ord??0)-(y.ord??0)||String(x.produk||x.destinasi||'').localeCompare(String(y.produk||y.destinasi||''));
function sortCol(c){const a=DB[c];if(!a)return;if(DKEY[c])a.sort(byDep(DKEY[c]));else a.sort((x,y)=>(x.ord??0)-(y.ord??0))}
function addRow(c,d){const r={...d,id:newId(),ord:-Date.now()};rows(c).push(r);sortCol(c);return r}
function ensure(d){ARR.forEach(c=>d[c]=d[c]||[]);d.manifest=d.manifest||{};d.perl=d.perl||{};d.tldone=d.tldone||{};if(!d.master)d.master={};applyCustom(d);
 Object.entries(MK).forEach(([m,[,src]])=>{if(d.master[m]!==undefined)return;if(m=='perlengkapan'){d.master[m]=[...DEF_PERL];return}if(m=='dokumen'){d.master[m]=[...DEF_DOK];return}if(TMPL0[m]){d.master[m]=[...TMPL0[m]];return}
  const s=new Set();src.forEach(([c,k])=>(d[c]||[]).forEach(r=>{const v=r[k];if(v)s.add(String(v).trim())}));d.master[m]=[...s].sort()});return d}
function toast(m,err){const t=document.createElement('div');t.textContent=m;if(err)t.className='err';$('toast').appendChild(t);setTimeout(()=>t.remove(),err?9000:2600)}
/* Jadwal TL otomatis: tiap grup yang sudah punya Tour Leader dibuatkan baris (id tetap tl_<id grup>); baris manual tidak disentuh */
/* Materialisasi: target pax = ceil(Blocking x %); Actual >= target => Materialized. Cancel & Issued tidak diubah. */
const matTarget=g=>{const b=+g.blockingSeat||0,p=+g.matPct||0;return b>0&&p>0?Math.ceil(b*p/100-1e-9):0};
function syncMat(){let ch=0;rows('groups').forEach(g=>{const T=matTarget(g);if(!T||g.status=='Cancel'||g.status=='Issued')return;const s=(+g.actualSeat||0)>=T?'Materialized':'Belum Materialized';if(g.status!==s){g.status=s;ch++}});return ch}
function syncPax(){let ch=0;rows('productHighlight').forEach(r=>{if(!r.qRef)return;const q=rows('product').find(x=>x.id==r.qRef);if(!q)return;const n=parseInt(q.totalSeat);if(n>0&&+r.pax!==n){r.pax=n;ch++}});return ch}
function syncTL(){if(!DB||!DB.groups)return 0;let ch=0;const want=new Map();
 DB.groups.forEach(g=>{if(!g||!g.tourLeader)return;const tgl=g.periode||(g.tglBerangkat?fdate(g.tglBerangkat)+(g.tglPulang?' – '+fdate(g.tglPulang):''):'');want.set('tl_'+g.id,{paket:g.destinasi||'',bulan:g.bulan||'',tanggal:tgl,seat:g.blockingSeat||g.actualSeat||'',maskapai:g.airlines||'',tourLeader:g.tourLeader,status:g.status=='Cancel'?'CANCEL':'CONFIRM',grupId:g.id,auto:true})});
 DB.tlSchedule=DB.tlSchedule||[];want.forEach((w,id)=>{const r=DB.tlSchedule.find(x=>x.id==id);if(!r){DB.tlSchedule.push({...w,id,ord:-Date.now()});ch++}else Object.keys(w).forEach(k=>{if(r[k]!==w[k]){r[k]=w[k];ch++}})});
 const n0=DB.tlSchedule.length;DB.tlSchedule=DB.tlSchedule.filter(r=>!r.auto||want.has(r.id));ch+=n0-DB.tlSchedule.length;if(ch)sortCol('tlSchedule');return ch}
function syncHand(){let ch=0;rows('groups').forEach(g=>{const a=handDep(g.tglBerangkat),b=(g.kategori=='Umroh')?handPul(g.tglPulang):'';if((g.tlHandling||'')!==a){g.tlHandling=a;ch++}if((g.tlHandlingP||'')!==b){g.tlHandlingP=b;ch++}});return ch}
function save(){syncTL();syncPax();syncMat();syncHand();if(window.APP_HOOKS)window.APP_HOOKS.save();return true}
function addMaster(m,v){v=String(v||'').trim();if(!m||!v)return;const L=DB.master[m]=DB.master[m]||[];if(!L.includes(v)){L.push(v);L.sort()}}
// label untuk log aktivitas
const COLMENU={groups:'Monthly Report',push:'Push Selling',release:'Produk Release',product:'Quotation',productHighlight:'Itinerary',offering:'Offering',review:'Report After Trip',files:'Penawaran LA & Invoice',tlSchedule:'Jadwal Tour Leader',seatBlock:'Seat Block',budgetPlan:'Budget Plan',tlData:'Tour Leader',manifest:'Manifest',perl:'Perlengkapan',tldone:'Timelimit',master:'Master Data'};
function logLabel(c,d,id){d=d||{};if(c=='groups')return glab(d);if(c=='review'||c=='files')return(d.jenis?d.jenis+' · ':'')+glab(gById(d.grupId));if(c=='manifest'||c=='perl')return glab(gById(id));if(c=='tldone'||c=='master')return'';
 if(c=='push'||c=='release')return[d.destinasi,d.tanggal].filter(Boolean).join(' | ');return[d.tipe,d.produk||d.judul||d.paket||d.airline||d.noInvoice||d.destinasi||d.client].filter(Boolean).join(' · ')}
function fieldLabel(c,k){if(k=='qt')return'Quotation';if(k=='aprStatus')return'Approval Owner';if(k=='aprBy')return'Diputuskan oleh';if(k=='aprAt')return'Waktu keputusan';if(k=='aprNote')return'Catatan Owner';if(k=='aprReqBy')return'Diajukan oleh';if(k=='aprReqAt')return'Waktu pengajuan';for(const s of S){if((s.col||s.id)!=c)continue;const f=s.fields.find(x=>x.k==k);if(f)return f.l}return k}
function fieldValue(c,k,v){if(v===undefined||v===null||v==='')return'';if(k=='aprAt'||k=='aprReqAt')return fdt(v);if(typeof v=='string'&&v.startsWith('data:'))return'(file)';if(k=='grupId')return glab(gById(v));if(k=='days'&&Array.isArray(v))return v.length+' hari';if(k=='prices'&&Array.isArray(v))return v.map(x=>[x.l,x.v].filter(Boolean).join(' ')).join('; ');if(k=='flights'&&Array.isArray(v))return v.map(r=>[r.airline,r.no,r.sektor].filter(Boolean).join(' ')).filter(Boolean).join(' → ');if(typeof v=='boolean')return v?'Ya':'Tidak';if(typeof v=='object')return JSON.stringify(v).slice(0,140);return String(v).slice(0,140)}

// ================= LAYOUT / NAV =================
const NAV=[['',['dashboard']],['PRODUCT',['qtnSU','qtnSL','katalogU','katalog','tlSer']],['INCENTIVE',['qtnIU','qtnI','offeringU','offering','tlInc']],['DOCUMENT',['tlDocM','manifest','perlDok']],['REPORT',['groups','review','tlSchedule','seatBlock','budgetPlan','perlStok']],['OUTPUT',['outGroup','outTL','outLO']],['TOUR LEADER',['tlHalper','tlPre','tlDok','tlFee']],['FOLDER',['files']],['PENGATURAN',['master','users','logs','dataio']]];
const TITLE={dashboard:'Dashboard',perlStok:'Perlengkapan',manifest:'Manifest & Roominglist Group',perlDok:'Checklist Syarat Visa',outGroup:'Report per Grup',outTL:'Tour Leader Report',outLO:'Land Operator Report',master:'Master Data',users:'Kelola User',logs:'Log Aktivitas',dataio:'Impor / Ekspor Data'};
const SUPERONLY=['users','logs','dataio'];
let cur='dashboard',q='',OPEN={},QCUR=null,LST={};
const ttl=id=>TITLE[id]||SS(id)?.title||id;
let sideCur=null;
function side(){if(sideCur!==cur){OPEN={};NAV.forEach(([g,ids])=>{if(g&&ids.includes(cur))OPEN[g]=1});sideCur=cur}

 const vis=ids=>ids.filter(id=>!SUPERONLY.includes(id)||isSuper());
 $('side').innerHTML='<h1>Operation <span>Sys</span></h1>'+NAV.map(([g,all])=>{const ids=vis(all);if(!ids.length)return'';return(g?`<div class="nh ${OPEN[g]?'op':''}" data-g="${g}">${g}<span>${OPEN[g]?'▾':'▸'}</span></div>`:'')+(!g||OPEN[g]?ids.map(id=>`<button class="${id==cur?'on':''} ${g?'sub':''}" data-m="${id}">${ttl(id)}</button>`).join(''):'')}).join('')+`<small><b style="color:#fff">${esc(ME.name||ME.email)}</b><br>${isSuper()?'Super Admin':'Staff'}<br><span id="syncst">${esc(SYNC)}</span><br><a id="lo">Keluar</a></small>`;
 $('side').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>go(b.dataset.m));
 $('side').querySelectorAll('[data-g]').forEach(h=>h.onclick=()=>{const g=h.dataset.g,was=OPEN[g];OPEN={};if(!was)OPEN[g]=1;side()});
 $('lo').onclick=()=>window.FBX.logout()}
function go(id){if(SUPERONLY.includes(id)&&!isSuper())return;cur=id;q='';gsel='';render();try{if(matchMedia('(max-width:700px)').matches)document.body.classList.add('hs')}catch(e){}window.scrollTo(0,0)}
function render(){QCUR=null;side();(PAGES[cur]||(()=>mod(SS(cur))))()}
const tb=(h,r,f='')=>`<div class="tbl"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.join('')||`<tr><td colspan="${h.length}" style="color:var(--mute)">Belum ada data</td></tr>`}${f}</tbody></table></div>`;
const pc=v=>v==null?'–':`<b style="color:${v>=90?'var(--s-mat)':v<50?'var(--s-can)':'inherit'}">${v}%</b>`;
const yrsAll=()=>{const s=new Set([...rows('groups'),...rows('push'),...rows('release')].map(g=>n(g.tahun)).filter(Boolean));s.add(new Date().getFullYear());return[...s].sort()};
const ymsel=(Y,M,id,withYear=true)=>`<select id="${id}y" style="width:auto">${yrsAll().map(y=>`<option ${y==Y?'selected':''}>${y}</option>`).join('')}</select>${M==null?'':`<select id="${id}m" style="width:auto">${BL.map((b,i)=>`<option value="${i}" ${i==M?'selected':''}>${b}</option>`).join('')}</select>`}`;
const inMonth=(Y,M)=>g=>n(g.tahun)==Y&&g.bulan==BL[M];
function bindEd(root=$('main')){root.querySelectorAll('[data-tlx]').forEach(i=>{i.onclick=e=>e.stopPropagation();i.onchange=()=>{const[id,k]=i.dataset.tlx.split('|'),g=gById(id);if(!g||!i.value)return;g[k]=i.value;save();toast('Timelimit diperbarui');render()}});
 root.querySelectorAll('[data-gdel]').forEach(a=>a.onclick=e=>{e.stopPropagation();if(!isSuper())return;const g=gById(a.dataset.gdel);if(!g)return;
  const ref=['review','files','tlData','budgetPlan'].reduce((s,c)=>s+rows(c).filter(r=>r.grupId==g.id).length,0);
  confirmBox('Hapus grup '+glab(g)+'?'+(ref?' ('+ref+' data terkait di Report After Trip / Folder / Tour Leader akan kehilangan tautan grup)':''),'Hapus',()=>{DB.groups=rows('groups').filter(r=>r.id!=g.id);save();toast('Grup dihapus');render()})});
 root.querySelectorAll('[data-ed]').forEach(a=>a.onclick=e=>{if(e.target.closest('[data-done]'))return;const[c,id]=a.dataset.ed.split('|');form(SS(c),rows(c).find(r=>r.id==id))})}

// ================= GENERIK: LIST + FORM =================
function fmt(v,f){if(f.type=='tlin'){const[a,b]=String(v||'|').split('|');return`<input type="date" class="tlin" data-itl="${a}|${f.k}" value="${b||''}" style="width:100%;min-width:140px;padding:8px;font-size:14px">`}if(f.type=='check')return v?'✅':'⬜';if(f.type=='ck2')return v===''||v==null?'–':`<span class="ck2" title="${v?'Ada':'Belum ada'}" style="display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;font-weight:800;font-size:.8rem;${v?'background:#16A34A;color:#fff':'background:#3A3F4B;color:#7B8190'}">✓</span>`;if(v===undefined||v===null||v==='')return'–';
 if(f.type=='pct'){const x=+v,c=x>=100?['#14532D','#BBF7D0']:x>=80?['#713F12','#FDE68A']:['#7F1D1D','#FECACA'];return`<span class="bdg" style="background:${c[0]};color:${c[1]}">${String(x).replace('.',',')}%</span>`}
 if(f.type=='apr'){const c=aprC(v);return c?`<span class="bdg" style="background:${c[0]};color:${c[1]}">${c[2]}</span>`:'–'}
 if(f.type=='img'){const u=safeSrc(v,1);return u?`<img src="${u}" style="height:44px;border-radius:4px">`:'–'}if(f.type=='file'){const u=safeSrc(v);return u?`<a href="${u}" download>📎 Buka</a>`:'–'}
 if(f.type=='status')return badge(v);if(f.type=='group')return esc(glab(gById(v)));if(f.type=='date')return fdate(v);
 if(f.type=='number'&&/harga|margin|nominal/i.test(f.k))return rp(v);return esc(v)}
function mod(s){const K=s.col||s.id,cols=s.fields.filter(f=>f.list),all=rows(K).filter(r=>(!s.only||s.only(r))&&(!s.fix||Object.keys(s.fix).every(k=>(r[k]??(s.dflt&&s.dflt[k]))==s.fix[k]))),
 grp=K=='product'||K=='productHighlight'||!!s.only,dk=K=='product'?'tanggal':'tglBerangkat',yOf=r=>{const d=dOf(r[dk]);return d?d.getFullYear():null},mOf=r=>{const d=dOf(r[dk]);return d?d.getMonth():null},
 Yrs=grp?[...new Set(all.map(yOf).filter(v=>v!=null))].sort((a,b)=>b-a):[],G=grp?(LST[s.id]=LST[s.id]||{y:0,m:12}):null;
 const EY=grp?(G.y||(Yrs.length?Yrs[0]:new Date().getFullYear())):0
 const inY=grp?all.filter(r=>EY==-1||yOf(r)==EY||yOf(r)==null):all,
 base=!grp||q?all:G.m==12?inY:G.m==13?all.filter(r=>yOf(r)==null):inY.filter(r=>mOf(r)==G.m),
 R=[...base].sort(grp?byDep(dk):s.only?byDep('tglBerangkat'):()=>0).filter(r=>!q||cols.some(c=>String(c.type=='group'?glab(gById(r[c.k])):r[c.k]??'').toLowerCase().includes(q.toLowerCase())));
 $('main').innerHTML=`<header><div><h2>${s.title}</h2><small>Template dari sheet: ${s.sheet} · ${all.length} data</small></div><button class="pri${K=='product'?' bi':''}" id="add">${K=='product'?ic('plus')+'Input baru':'+ Input baru'}</button></header><input class="search" id="q" placeholder="Cari… (mencakup semua bulan dan tahun)" value="${esc(q)}">`+(grp?`<div class="tabs"><select id="lsy" style="width:auto"><option value="-1" ${EY==-1?'selected':''}>Semua tahun</option>${[...new Set([...Yrs,EY].filter(v=>v>0))].sort((a,b)=>b-a).map(y=>`<option ${y==EY?'selected':''}>${y}</option>`).join('')}</select>${[...BL.map(b=>b.slice(0,3)),'Semua','Tanpa tgl'].map((b,i)=>{const n=i<12?inY.filter(r=>mOf(r)==i).length:i==12?inY.length:all.filter(r=>yOf(r)==null).length;return`<button data-lm="${i}" class="${i==G.m?'pri':''}" ${n||i==G.m?'':'style="opacity:.55"'}>${b}${n?` (${n})`:''}</button>`}).join('')}</div>`:'')+
 tb([...cols.map(c=>c.l),''],R.slice(0,300).map(r=>`<tr>${cols.map(c=>`<td>${fmt(c.calc?c.calc(r):r[c.k],c)}</td>`).join('')}<td class="act">${K=='product'?`<a class="ia" data-qt="${r.id}" title="Quotation (buka editor hitung)">${ic('calc')}</a><a class="ia" data-dup="${r.id}" title="Duplikat">${ic('copy')}</a>`:''}${s.doc?`<a data-pr="${r.id}">Cetak / PDF</a>`:''}${K=='product'?`<a class="ia" data-e="${r.id}" title="Ubah">${ic('pencil')}</a><a class="ia d" data-d="${r.id}" title="Hapus">${ic('trash')}</a>`:(K=='tlSchedule'&&r.auto)||s.only?`<a data-og="${s.only?r.id:r.grupId}">Buka grup</a>`:`<a data-e="${r.id}">Ubah</a><a data-d="${r.id}" style="color:var(--s-can)">Hapus</a>`}</td></tr>`))+(R.length>300?`<p>Menampilkan 300 dari ${R.length}. Pakai pencarian untuk mempersempit.</p>`:'');
 if(s.noAdd)$('add').style.display='none';
 $('add').onclick=()=>form(s,{...(s.fix||{}),...(s.seed?s.seed():{})});
  if(grp){$('lsy').onchange=e=>{G.y=+e.target.value;mod(s)};$('main').querySelectorAll('[data-lm]').forEach(x=>x.onclick=()=>{G.m=+x.dataset.lm;mod(s)})}
 $('main').querySelectorAll('[data-itl]').forEach(i=>{i.onclick=e=>e.stopPropagation();i.onchange=()=>{const[id,k]=i.dataset.itl.split('|'),g=gById(id);if(!g)return;g[k]=i.value;save();toast('Timelimit diperbarui')}});
 $('main').querySelectorAll('[data-pr]').forEach(a=>a.onclick=()=>itinPreview(rows(K).find(r=>r.id==a.dataset.pr)));
 $('q').oninput=e=>{q=e.target.value;mod(s);const i=$('q');i.focus();i.setSelectionRange(q.length,q.length)};
 $('main').querySelectorAll('[data-og]').forEach(a=>a.onclick=()=>{const g=gById(a.dataset.og);if(!g){toast('Grup tidak ditemukan',1);return}go('groups');form(SS('groups'),g)});
 $('main').querySelectorAll('[data-e]').forEach(a=>a.onclick=()=>form(s,rows(K).find(r=>r.id==a.dataset.e)));
 $('main').querySelectorAll('[data-dup]').forEach(a=>a.onclick=()=>{const r=rows(K).find(x=>x.id==a.dataset.dup);if(!r)return;const c=JSON.parse(JSON.stringify(r));delete c.id;delete c.ord;delete c.pnr;delete c.grupId;APR_KEYS.forEach(k=>delete c[k]);c.produk=(c.produk||'')+' (Salinan)';if(c.qt)c.qt.status='Draft';form(s,c);toast('Salinan siap: sesuaikan nama, tanggal, lalu Simpan')});
 $('main').querySelectorAll('[data-qt]').forEach(a=>a.onclick=()=>quot(s,rows(K).find(r=>r.id==a.dataset.qt)));
 $('main').querySelectorAll('[data-d]').forEach(a=>a.onclick=()=>confirmBox('Hapus data ini?','Hapus',()=>{DB[K]=rows(K).filter(r=>r.id!=a.dataset.d);save();render()}))}
function confirmBox(msg,yes,fn){$('modal').innerHTML=`<div class="modal"><div class="box" style="max-width:420px"><h3>${esc(msg)}</h3><div class="btns"><button id="no">Batal</button><button class="pri" id="ya">${yes}</button></div></div></div>`;$('no').onclick=()=>$('modal').innerHTML='';$('ya').onclick=()=>{$('modal').innerHTML='';fn()}}
const optList=(L,v)=>{const a=[...L.map(String)];if(v!==''&&v!=null&&!a.includes(String(v)))a.unshift(String(v));return a};
function gOptions(v,L){return[...(L||rows('groups'))].sort((a,b)=>(n(b.tahun)*12+BL.indexOf(b.bulan))-(n(a.tahun)*12+BL.indexOf(a.bulan))).map(g=>`<option value="${g.id}" ${g.id==v?'selected':''}>${esc(g.tahun||'')} · ${esc((g.bulan||'').slice(0,3))} · ${esc(glab(g))}${g.status=='Cancel'?' (Cancel)':''}</option>`).join('')}
function inp(f,v){v=v??'';const nm=`name="${f.k}"`;
 if(f.type=='select')return`<select ${nm}><option></option>${optList(f.opt,v).map(o=>`<option ${String(o)==String(v)?'selected':''}>${esc(o)}</option>`).join('')}</select>`;
 if(f.type=='status')return`<select ${nm}><option></option>${optList(ST,v).map(o=>`<option ${o==v?'selected':''}>${esc(o)}</option>`).join('')}</select>`;
 if(f.type=='combo')return`<select ${nm} data-combo="${f.m}"><option></option>${optList(DB.master[f.m]||[],v).map(o=>`<option ${o==v?'selected':''}>${esc(o)}</option>`).join('')}<option value="__new">＋ Tambah baru…</option></select><input name="${f.k}__new" placeholder="Ketik ${f.l.toLowerCase()} baru" style="display:none">`;
 if(f.type=='group')return`<select ${nm} ${f.req?'required':''}><option value="">— pilih grup —</option>${gOptions(v)}</select>`;
 if(f.type=='textarea')return`<textarea rows="3" ${nm}>${esc(v)}</textarea>`;
 if(f.type=='check')return`<input type="checkbox" ${nm} ${v?'checked':''}>`;
 if(f.type=='img'||f.type=='file')return`${v?(f.type=='img'?(safeSrc(v,1)?`<img src="${safeSrc(v,1)}" style="max-height:90px;align-self:flex-start">`:''):'📎 '+esc(f._n||'file tersimpan')):''}<input type="file" ${nm} ${f.type=='img'?'accept="image/*"':'accept="application/pdf,image/*"'}><span style="font-size:.75rem;color:var(--mute)">${f.type=='img'?'Gambar otomatis dikecilkan':'Maks ±650 KB'}</span>`;
 if(f.seat){const a=String(v==null?'':v).split('+');return`<div class="seatw"><input class="sin" data-s="0" inputmode="numeric" autocomplete="off" placeholder="Seat" value="${esc((a[0]||'').replace(/\D/g,''))}"><b>+</b><input class="sin" data-s="1" inputmode="numeric" autocomplete="off" placeholder="TL" value="${esc((a[1]||'').replace(/\D/g,''))}"><input type="hidden" ${nm} value="${esc(v)}"></div>`}
 if(f.type=='date')return dtIn(nm,v,0,f.req);
 if(f.type=='flights')return flBox(f,v);
 if(f.type=='days')return dayBox(f,v);
 if(f.type=='prices')return priceBox(f,v);
 if(f.type=='number'&&f.k!='tahun')return nIn(nm+(f.req?' required':''),v);return`<input ${nm} type="${f.type||'text'}" value="${esc(v)}" ${f.req?'required':''}>`}
function shrink(file){return new Promise(res=>{const R=new FileReader();R.onload=()=>{if(!file.type.startsWith('image/'))return res(R.result);const im=new Image();im.onload=()=>{const k=Math.min(1,1100/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.8))};im.onerror=()=>res(R.result);im.src=R.result};R.readAsDataURL(file)})}
/* Kode tour otomatis: RUTE(3 huruf bandara tujuan) + DDMMYY tgl hari ke-1 + kode maskapai. Contoh: ICN050127GA */
const AIRC=[['GARUDA','GA'],['SAUDI','SV'],['LION','JT'],['BATIK','ID'],['CITILINK','QG'],['AIRASIA','QZ'],['AIR ASIA','QZ'],['SINGAPORE','SQ'],['QATAR','QR'],['EMIRATES','EK'],['ETIHAD','EY'],['TURKISH','TK'],['KOREAN','KE'],['ASIANA','OZ'],['JEJU','7C'],['JAPAN AIR','JL'],['ALL NIPPON','NH'],['ANA','NH'],['CATHAY','CX'],['THAI','TG'],['MALAYSIA','MH'],['SCOOT','TZ'],['VIETNAM','VN'],['CHINA SOUTHERN','CZ'],['CHINA EASTERN','MU'],['AIR CHINA','CA'],['SHENZHEN','ZH'],['XIAMEN','MF'],['SICHUAN','3U'],['HAINAN','HU'],['EGYPT','MS'],['OMAN','WY'],['GULF','GF'],['KUWAIT','KU'],['FLYNAS','XY'],['FLYADEAL','F3'],['ROYAL BRUNEI','BI'],['PHILIPPINE','PR'],['CEBU','5J'],['INDIGO','6E'],['SRILANKAN','UL']];
function airCode(f){if(!f)return'';const m=String(f.no||'').toUpperCase().match(/^([A-Z0-9]{2})\s*\d/);if(m)return m[1];const n=String(f.airline||'').toUpperCase();const h=AIRC.find(([k])=>n.includes(k));return h?h[1]:''}
function genKode(r){const F=(Array.isArray(r.flights)?r.flights:[]).filter(x=>x&&(x.no||x.sektor||x.airline)),d=dOf(r.tglBerangkat);if(!F.length||!d)return'';
 const out=F.filter(x=>x.arah!='Kembali'),L=(out.length?out:F).filter(x=>x.sektor);if(!L.length)return'';
 const ap=String(L[L.length-1].sektor).toUpperCase().split(/\s*[-–—>]+\s*/).map(x=>x.trim()).filter(Boolean),dest=ap[ap.length-1]||'';if(!/^[A-Z]{3}$/.test(dest))return'';
 const ac=airCode(F[0]);if(!ac)return'';
 return dest+String(d.getDate()).padStart(2,'0')+String(d.getMonth()+1).padStart(2,'0')+String(d.getFullYear()).slice(2)+ac}
function uniqKode(k,id){if(!k)return'';let c=k,i=2;const used=new Set(rows('productHighlight').filter(r=>r.id!=id&&r.kode).map(r=>String(r.kode).toUpperCase()));while(used.has(c.toUpperCase()))c=k+'-'+i++;return c}
function fixRemarks(){let n=0;rows('groups').forEach(g=>{const m=/^Dibuat dari quotation \((.*)\)$/.exec(g.remarks||'');if(m){g.remarks=/^Opsi \d+$/i.test(m[1])?'':m[1];n++}});return n}
function backfillKode(){let n=0;rows('productHighlight').forEach(r=>{if(r.kode)return;const k=genKode(r);if(k){r.kode=uniqKode(k,r.id);n++}});if(n){save();toast('Kode tour otomatis dibuat untuk '+n+' itinerary ✓')}return n}
function kodeAuto(init){const f=$('f'),E=f.elements,el=E.kode;if(!el)return;el.placeholder='otomatis: rute + tanggal + flight (mis. ICN050127GA)';
 const cur=()=>genKode({tglBerangkat:E.tglBerangkat&&E.tglBerangkat.value,flights:(()=>{try{return JSON.parse(E.flights.value||'[]')}catch(e){return[]}})()});
 let auto=!init.kode||init.kode==genKode(init)||init.kode==uniqKode(genKode(init),init.id);
 el.addEventListener('input',e=>{if(!el._set)auto=false});
 const upd=()=>{if(!auto)return;const k=cur();el._set=1;el.value=k?uniqKode(k,init.id):'';el._set=0};
 f.addEventListener('input',e=>{if(e.target!==el)upd()});f.addEventListener('change',e=>{if(e.target!==el)upd()});
 if(!init.kode)upd()}
/* Rincian Biaya otomatis dari harga jual Quotation: kolom harga jual -> Harga atas, Additional -> Optional */
function pricesFromQt(p){const q=p.qt||{},o=[],C=q.cols||[],S=q.sell||[],hr=Array.isArray(q.rm)&&q.rm.length;
 S.forEach((v,j)=>{if(!(+v>0))return;const n=(q.paxs||[])[j];o.push({l:hr?'HARGA PAKET '+(q.rm[j]||''):(C.length>1&&n?'HARGA PAKET ('+n+' PAX)':'HARGA PAKET'),v:Math.round(+v),plus:false,where:'atas',src:p.id})});
 (q.add||[]).forEach(a=>{if(a&&+a.sell>0)o.push({l:String(a.l||'ADD-ON').toUpperCase(),v:Math.round(+a.sell),plus:true,where:'opsional',src:p.id})});return o}
function pullPrices(p){const b=document.querySelector('#f [data-pb]');if(!b)return 0;const tb=b.querySelector('tbody'),n=pricesFromQt(p);if(!n.length){toast('Quotation ini belum punya harga jual',1);return 0}
 const keep=[...tb.rows].filter(r=>!r.dataset.src&&!(r.querySelector('.pv').value===''&&/^HARGA PAKET/i.test(r.querySelector('.pl').value.trim())));
 const old=keep.map(r=>r.outerHTML);tb.innerHTML=n.map(prRow).join('')+old.join('');
 const bn=b.querySelectorAll('tbody tr');bindDates(b);b.dispatchEvent(new Event('input',{bubbles:true}));toast(n.length+' harga dari Quotation dimasukkan ✓');return n.length}
function qPrices(s,init){const b=document.querySelector('#f [data-pb]');if(!b)return;const kat=(s.fix&&s.fix.kategori)||'Leisure',L=rows('product').filter(p=>p.tipe=='Series'&&(p.kategori||'Leisure')==kat).sort((a,c)=>String(c.tanggal||'').localeCompare(String(a.tanggal||'')));
 const cur=((init.prices||[]).find(x=>x&&x.src)||{}).src||'';
 b.insertAdjacentHTML('afterbegin',`<div class="qpull"><select id="qpr"><option value="">${L.length?'— Ambil harga jual dari Quotation —':'(belum ada quotation)'}</option>${L.map(p=>`<option value="${p.id}" ${p.id==cur?'selected':''}>${esc(p.produk||'(tanpa nama)')} · ${esc(fdate(p.tanggal)||'tgl ?')}</option>`).join('')}</select><button type="button" class="sm" id="qprb">Tarik harga</button></div>`);
 $('qprb').onclick=()=>{const p=L.find(x=>x.id==$('qpr').value);if(!p){toast('Pilih quotation dulu',1);return}pullPrices(p)}}
/* angka Quotation untuk Budget Plan: profit grup (kolom harga jual), profit Additional, seat */
function qProfit(p){const Q=p.qt;if(!Q||!Array.isArray(Q.cols))return null;const {nett}=qcalc(Q),HRm=Array.isArray(Q.rm),cs=HRm?Q.cols.map((_,j)=>j):[0];
 const bp=j=>((+Q.sell[j]||0)-nett[j])*qp(Q,j);let grp=cs.reduce((a,j)=>a+bp(j),0),seat=cs.reduce((a,j)=>a+qp(Q,j),0);
 const add=(Q.add||[]).reduce((a,it)=>a+((+it.sell||0)-(+it.cost||0)*(Q.kurs[it.c]||0))*(+it.qty||0),0);
 const ts=parseInt(p.totalSeat);if(!HRm&&ts)seat=ts;return{grp:Math.round(grp),add:Math.round(add),seat:Math.round(seat),perPax:seat?Math.round(grp/seat):0}}
function bpImport(init){const f=$('f'),g=f.querySelector('.grid'),L=rows('product').filter(p=>p.qt).sort((a,b)=>String(b.tanggal||'').localeCompare(String(a.tanggal||'')));
 g.insertAdjacentHTML('afterbegin',`<label class="wide">Ambil angka dari Quotation (opsional)<select id="bqi"><option value="">${L.length?'— pilih quotation —':'(belum ada quotation)'}</option>${L.map(p=>`<option value="${p.id}">${esc(p.produk||p.client||'(tanpa nama)')} · ${esc([p.tipe,p.kategori].filter(Boolean).join(' '))} · ${esc(fdate(p.tanggal)||'tgl ?')}</option>`).join('')}</select><small style="color:var(--mute)">Margin Group/pax = profit grup ÷ seat, Margin Add On = total profit Additional, Blocking Seat = jumlah seat</small></label>`);
 $('bqi').onchange=e=>{const p=L.find(x=>x.id==e.target.value);if(!p)return;const E=f.elements,r=qProfit(p);if(!r){toast('Quotation belum punya perhitungan',1);return}
  const set=(n,v)=>{const el=E[n];if(!el||v===''||v==null)return;if(el.tagName=='SELECT'&&![...el.options].some(o=>o.value==v||o.text==v)){const o=new Option(v,v),nw=[...el.options].find(x=>x.value=='__new');el.add(o,nw||null)}el.value=el.classList.contains('nm')?fmtN(v):v;el.dispatchEvent(new Event('input',{bubbles:true}))};
  const dn=up(String(p.produk||p.client||'')),air=((Array.isArray(p.flights)?p.flights:[]).find(x=>x&&x.airline)||{}).airline;
  if(dn){addMaster('destinasi',dn);}set('destinasi',dn);set('tanggal',fdate(p.tanggal)+(p.tglPulang?' – '+fdate(p.tglPulang):''));if(air){addMaster('airline',air);set('airlines',air)}
  set('kategori',p.tipe=='Incentive'?'Incentive':(p.kategori||'Leisure'));set('blockingSeat',r.seat);set('marginGroup',r.perPax);set('marginAddOn',r.add);toast('Angka dari Quotation dimasukkan ✓ — cek dan sesuaikan')}}
/* ambil data dari Quotation: produk, tanggal, pax, penerbangan, jumlah hari */
function qImport(s,init){const edit=!!init.id,f=$('f'),g=f.querySelector('.grid'),L=rows('product').filter(p=>(p.tipe=='Series'||p.tipe=='Incentive')&&(p.kategori||'Leisure')==s.fix.kategori).sort((a,b)=>String(b.tanggal||'').localeCompare(String(a.tanggal||'')));
 g.insertAdjacentHTML('afterbegin',`<label class="wide">${edit?'Tautkan ke Quotation (Total pax ikut otomatis)':'Ambil data dari Quotation (opsional)'}<select id="qimp"><option value="">${L.length?'— pilih quotation —':'(belum ada quotation untuk kategori ini)'}</option>${L.map(p=>`<option value="${p.id}" ${p.id==init.qRef?'selected':''}>${esc(p.produk||'(tanpa nama)')} · ${esc(fdate(p.tanggal)||'tgl ?')}</option>`).join('')}</select></label>`);
 $('qimp').onchange=e=>{const p=L.find(x=>x.id==e.target.value);if(!p){init.qRef='';return}init.qRef=p.id;const E=f.elements,fire=el=>['input','change'].forEach(v=>el.dispatchEvent(new Event(v,{bubbles:true})));
  if(edit){const pax=parseInt(p.totalSeat);if(pax&&E.pax){E.pax.value=pax;if(E.pax.classList.contains('nm'))E.pax.value=fmtN(pax)}toast('Quotation ditautkan. Total pax akan mengikuti quotation.');return}
  E.produk.value=p.produk||'';
  if(p.tanggal){const w=E.tglBerangkat.closest('.dtw'),x=w.querySelector('.dtx');x.value=i2d(p.tanggal);fire(x)}
  const pax=parseInt(p.totalSeat);if(pax&&E.pax){E.pax.value=pax;if(E.pax.classList.contains('nm'))E.pax.value=fmtN(pax)}
  const fl=(Array.isArray(p.flights)?p.flights:[]).filter(Boolean);
  if(fl.length){const b=f.querySelector('[data-fl]'),tb=b.querySelector('tbody');tb.innerHTML=fl.map((r,i)=>flRow(r,i)).join('');bindDates(b);fire(tb.rows[0].querySelector('select,input'))}
  const a=dOf(p.tanggal),z=dOf(p.tglPulang),n=a&&z?Math.round((z-a)/864e5)+1:0,db=f.querySelector('[data-dy]');
  if(n>0&&n<=60&&db){const tb=db.querySelector('tbody'),cur=[...tb.rows].filter(r=>r.querySelector('.dt').value.trim()||r.querySelector('.dl').value.trim()).length;
   if(!cur){tb.innerHTML=Array.from({length:n},(_,i)=>dayRow({},i)).join('');fire(tb.rows[0].querySelector('input'))}}
  if($('qpr')){$('qpr').value=p.id}pullPrices(p)}}
function form(s,init,after){init=init||{};const K=s.col||s.id,o0=JSON.parse(JSON.stringify(init));
 $('modal').innerHTML=`<div class="modal"><form id="f"><h3>${init.id?'Ubah':'Input'} ${s.title}</h3><div class="grid">${s.fields.filter(f=>!f.ro).map(f=>(f.sec?`<div class="sech">${f.sec}</div>`:'')+(f.type=='flights'||f.type=='days'||f.type=='prices'?`<div class="wide fld">${f.l}${inp({...f,_old:f.type=='days'?init.itinerary:init.flight},init[f.k])}</div>`:`<label class="${f.type=='textarea'||f.type=='img'?'wide':''}${f.brk?' brk':''}">${f.l}${f.req?' *':''}${inp(f.type=='file'?{...f,_n:init[f.k+'_n']}:f,init[f.k])}</label>`)).join('')}</div><div class="btns">${K=='product'?`<button type="button" id="x" class="ico" title="Batal">${ic('x')}</button><button class="pri bi">${ic('check')}Simpan</button>`:'<button type="button" id="x">Batal</button><button class="pri">Simpan</button>'}</div></form></div>`;
 $('f').querySelectorAll('[data-combo]').forEach(el=>el.onchange=()=>{const t=el.nextElementSibling;t.style.display=el.value=='__new'?'':'none';if(el.value=='__new')t.focus()});
 bindDates($('f'));bindSeats($('f'));bindFlights($('f'));bindDays($('f'));bindPrices($('f'));
  if(K=='productHighlight'&&s.fix&&s.fix.kategori)qImport(s,init);
  {const pe=$('f').elements.pnr;if(pe)pe.placeholder='mis. 17ZS23';if(pe&&K=='product'){const dl=document.createElement('datalist');dl.id='pnrdl';dl.innerHTML=rows('seatBlock').filter(r=>r.pnr).map(r=>`<option value="${esc(r.pnr)}">${esc(r.airline||'')}</option>`).join('');pe.setAttribute('list','pnrdl');pe.after(dl);const hi=document.createElement('small');hi.className='pnrh';dl.after(hi);const sh=()=>{const v=pnrN(pe.value),s=sbFind(v);hi.innerHTML=v?(s?sbInfo(s):'PNR ini belum ada di menu Seat Block'):'';hi.style.color=v&&!s?'var(--s-can)':'var(--mute)'};pe.addEventListener('input',sh);sh()}if(pe)pe.addEventListener('input',()=>{const a=pe.selectionStart;pe.value=pe.value.toUpperCase();try{pe.setSelectionRange(a,a)}catch(e){}})}
  if(K=='productHighlight')kodeAuto(init);
  if(K=='budgetPlan')bpImport(init);
  if(K=='productHighlight'&&!init.id&&init.tnc===undefined){const c=$('f').elements.tnc;if(c)c.checked=true}
  if(K=='productHighlight'&&s.fix&&s.fix.kategori)qPrices(s,init);
 if(K=='groups'){const E0=$('f').elements;if(E0.tglBerangkat&&E0.tahun&&E0.bulan)E0.tglBerangkat.addEventListener('change',()=>{const d=dOf(E0.tglBerangkat.value);if(!d)return;E0.tahun.value=d.getFullYear();E0.bulan.value=BL[d.getMonth()]})}
 $('x').onclick=()=>$('modal').innerHTML='';
 $('f').onsubmit=async e=>{e.preventDefault();const E=e.target.elements,d={...init};
  for(const f of s.fields.filter(f=>!f.ro)){const el=E[f.k];
   if(f.type=='img'||f.type=='file'){const fl=el.files[0];if(fl){if(f.type=='file'&&fl.size>6.5e5){toast('File terlalu besar (maks ±650 KB)',1);continue}const du=await shrink(fl);if(du.length>9e5){toast('File terlalu besar (maks ±650 KB)',1);continue}d[f.k]=du;d[f.k+'_n']=fl.name}}
   else if(f.type=='check'){if(el.checked!==!!o0[f.k])d[f.k]=el.checked}
   else if(f.type=='flights'||f.type=='days'||f.type=='prices'){let a=[];try{a=JSON.parse(el.value||'[]')}catch(e){}if(JSON.stringify(a)==JSON.stringify(o0[f.k]||[]))continue;d[f.k]=a}
   else if(f.type=='combo'){let v=el.value;if(v=='__new'){v=up(E[f.k+'__new'].value);addMaster(f.m,v)}if(String(v)===String(o0[f.k]??''))continue;d[f.k]=v}
   else{const nv=f.type=='number'&&el.value!==''?(el.classList.contains('nm')?pn(el.value):Number(el.value)):el.value;if(String(nv)===String(o0[f.k]??''))continue;d[f.k]=nv}}
  if(K=='product'&&d.tanggal&&d.tglPulang&&d.tglPulang<d.tanggal){toast('Tgl Pulang tidak boleh sebelum Tgl Berangkat',1);return}
  if(K=='groups'&&!d.tglBerangkat){const t=parseStart(d.periode);if(t)d.tglBerangkat=t}
  if(K=='product'&&d.pnr)d.pnr=String(d.pnr).trim().toUpperCase().replace(/\s+/g,' ');
  if(K=='productHighlight'&&!d.kode){const k=genKode(d);if(k)d.kode=uniqKode(k,d.id)}
  if(JSON.stringify(d).length>9.5e5){toast('Ukuran data terlalu besar (lebih dari 950 KB). Hapus atau kurangi beberapa foto hari.',1);return}
  if(d.id&&!rows(K).some(r=>r.id==d.id)){toast('Data ini sudah dihapus oleh user lain, perubahan TIDAK disimpan. Klik Batal lalu cek daftar.',1);return}
  if(d.id)DB[K]=rows(K).map(r=>r.id==d.id?d:r);else addRow(K,d);
  if(save()){$('modal').innerHTML='';toast('Tersimpan ✓')}after?after():render()}}

// ================= QUOTATION =================
// ---- input nominal: titik ribuan, koma desimal, scroll mouse tidak mengubah angka ----
const fmtN=v=>{if(v===''||v==null||isNaN(Number(v)))return'';const t=String(Number(v)).split('.');return t[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.')+(t[1]?','+t[1]:'')};
const pn=t=>{t=String(t==null?'':t).replace(/\./g,'').replace(',','.').replace(/[^0-9.\-]/g,'');return t===''||isNaN(Number(t))?0:Number(t)};
const nIn=(attrs,v,cls)=>`<input type="text" inputmode="decimal" autocomplete="off" class="nm ${cls||''}" ${attrs} value="${fmtN(v)}">`;
document.addEventListener('input',e=>{const el=e.target;if(!el||!el.classList||!el.classList.contains('nm'))return;const raw=el.value,pos=el.selectionStart==null?raw.length:el.selectionStart,left=raw.slice(0,pos).replace(/[^0-9,]/g,'').length;
 let c=raw.replace(/[^0-9,]/g,'');const i=c.indexOf(',');if(i>=0)c=c.slice(0,i+1)+c.slice(i+1).replace(/,/g,'');const a=c.split(',');a[0]=a[0].replace(/^0+(?=\d)/,'').replace(/\B(?=(\d{3})+(?!\d))/g,'.');const out=a.length>1?a[0]+','+a[1]:a[0];
 if(out!==raw){el.value=out;let n=0,k=0;while(k<out.length&&n<left){if(/[0-9,]/.test(out[k]))n++;k++}try{el.setSelectionRange(k,k)}catch(_){}}},true);
const bindSeats=r=>r.querySelectorAll('.seatw').forEach(w=>{const [a,b]=w.querySelectorAll('.sin'),h=w.querySelector('input[type=hidden]'),sync=()=>{a.value=a.value.replace(/\D/g,'');b.value=b.value.replace(/\D/g,'');h.value=(a.value||b.value)?(a.value||'0')+(b.value?'+'+b.value:''):''};a.oninput=sync;b.oninput=sync});
document.addEventListener('wheel',e=>{const el=document.activeElement;if(el&&el.tagName=='INPUT'&&(el.type=='number'||(el.classList&&el.classList.contains('nm')))&&el===e.target)el.blur()},{passive:true,capture:true});
const KURS_DEF={USD:16500,SAR:4400,JPY:110,SGD:12500,GBP:21500,EUR:19000};
const qp=(Q,j)=>+((Q.paxs&&Q.paxs[j]!=null)?Q.paxs[j]:Q.pax)||0;
const QDEF0=p=>({status:'Draft',pax:parseInt(p.totalSeat)||20,hari:7,kurs:{IDR:1,USD:16500},kursOn:['USD'],paxs:[parseInt(p.totalSeat)||20],cols:[''],sell:[0],sec:[
{n:'Tiket',g:0,it:[['Tiket pesawat','IDR']]},{n:'Land Tour',g:0,it:[['Land tour (LA)','USD'],['Visa','IDR'],['Tipping','IDR'],['City tour / transit','IDR']]},
{n:'Variable Cost TL (total grup, dibagi pax)',g:1,it:[['Tiket TL','IDR'],['Fee TL','IDR'],['Banner','IDR'],['Asuransi TL','IDR'],['Misc TL','IDR'],['LA & visa FOC','IDR']]},
{n:'Perlengkapan / Other',g:0,it:[['Totebag','IDR'],['Kain ihram / kerudung','IDR'],['Buku doa','IDR'],['Sajadah','IDR'],['Airport handling','IDR'],['Asuransi','IDR']]},
{n:'Marketing Cost',g:0,it:[['Agent comm / reseller','IDR'],['Digital marketing','IDR']]}].map(s=>({...s,it:s.it.map(([l,c])=>({l,c,v:[0]}))}))});
const RMT=['QUAD','TRIPLE','DOUBLE'],isUm=p=>(p.tipe=='Series'||p.tipe=='Incentive')&&p.kategori=='Umroh';
const QDEF=p=>{const o=QDEF0(p);if(isUm(p)){o.rm=[...RMT];o.cols=['','',''];o.sell=[0,0,0];o.paxs=[o.pax,0,0];o.sec.forEach(x=>x.it.forEach(i=>i.v=[0,0,0]))}return o};
function qcalc(Q){const k=Q.cols.length,sub=Q.sec.map(s=>Array.from({length:k},(_,j)=>s.it.reduce((a,i)=>a+(+i.v[j]||0)*(Q.kurs[i.c]||0),0)/(s.g?Math.max(qp(Q,j),1):1)));return{sub,nett:Array.from({length:k},(_,j)=>sub.reduce((a,x)=>a+x[j],0))}}
function quot(s,p,ko){QCUR={s,p};p.qt=p.qt||QDEF(p);const h0=p.aprHash?qhash(p.qt):'';{const q=p.qt;q.kurs=q.kurs||{};q.kurs.IDR=1;if(!Array.isArray(q.kursOn))q.kursOn=[...new Set(q.sec.flatMap(x=>x.it.map(i=>i.c)))].filter(c=>c!='IDR');q.kursOn.forEach(c=>{if(q.kurs[c]==null)q.kurs[c]=KURS_DEF[c]||0});if(!Array.isArray(q.paxs))q.paxs=[];if(!Array.isArray(q.add))q.add=[];if(Array.isArray(q.rm))while(q.rm.length<q.cols.length)q.rm.push(RMT[q.rm.length%3]);q.sec.forEach(x=>x.it.forEach(i=>{if(i.l=='Fee TL (Rp1jt × hari)')i.l='Fee TL'}));q.cols.forEach((_,j)=>{if(q.paxs[j]==null)q.paxs[j]=q.pax});if(!Array.isArray(q.rm)&&isUm(p)){const o=q.cols.map((_,x)=>x),T=f=>o.flatMap(x=>RMT.map((_,t)=>f(x,t))),c0=q.cols,px=q.paxs,sl=q.sell||[];q.sec.forEach(sc=>sc.it.forEach(i=>{const v=i.v;i.v=T(x=>v[x]||0)}));q.cols=T(x=>c0[x]);q.paxs=T((x,t)=>t?0:(+px[x]||0));q.sell=T(x=>sl[x]||0);q.rm=T((x,t)=>RMT[t])};if(Array.isArray(q.rm)&&isUm(p)&&q.cols.length>3){q.cols=q.cols.slice(0,3);q.rm=q.rm.slice(0,3);q.paxs=q.paxs.slice(0,3);q.sell=(q.sell||[]).slice(0,3);q.sec.forEach(sc=>sc.it.forEach(i=>{i.v=i.v.slice(0,3)}));q.rm=RMT.slice();setTimeout(save,0)}}if(h0&&h0===p.aprHash)p.aprHash=qhash(p.qt);const Q=new Proxy({},{get:(_,x)=>p.qt[x],set:(_,x,v)=>(p.qt[x]=v,true),has:(_,x)=>x in p.qt,ownKeys:()=>Reflect.ownKeys(p.qt),getOwnPropertyDescriptor:(_,x)=>({enumerable:true,configurable:true,writable:true,value:p.qt[x]})}),k=Q.cols.length,HR=Array.isArray(p.qt.rm),UM=isUm(p),num=(key,v)=>nIn(`data-p="${key}"`,v),C=f=>Q.cols.map((_,j)=>f(j)).join('');
 const used=x=>Q.sec.some(z=>z.it.some(i=>i.c==x))||Q.add.some(i=>i.c==x),rest=Object.keys(KURS_DEF).filter(c=>!Q.kursOn.includes(c)),
  kadd=!rest.length?'':ko?`<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"><small>Pilih mata uang:</small>${rest.map(c=>`<button type="button" class="sm" data-ka="${c}">${c}</button>`).join('')}<a id="kcx">Batal</a></div>`:`<button type="button" id="kadd">+ Tambah kurs</button>`,
  rmSel=j=>`<select data-p="rm.${j}" style="min-width:0;width:100%;font-weight:800">${RMT.map(o=>`<option ${o==Q.rm[j]?'selected':''}>${o}</option>`).join('')}</select>`,LOS=DB.master.landOperator||[],loSel=j=>{const v=Q.cols[j]||'',cur=/^Opsi \d+$/.test(v)?'':v,list=cur&&!LOS.includes(cur)?[...LOS,cur]:LOS;return`<select data-p="cols.${j}" style="min-width:0"><option value="" ${cur?'':'selected'}>Pilih Land Operator</option>${list.map(o=>`<option ${o==cur?'selected':''}>${esc(o)}</option>`).join('')}</select>`};
 let h=`<header><div><a id="bk" class="ia" title="Kembali">${ic('back')}</a><h2>Quotation: ${esc(p.produk)}</h2><small>${esc([p.tipe,(p.tipe=='Series'||p.tipe=='Incentive')&&(p.kategori||p.tipe=='Series')?(p.kategori||'Leisure'):''].filter(Boolean).join(' · '))} · ${fdate(p.tanggal)}${p.tglPulang?' – '+fdate(p.tglPulang):''}${p.pnr?' · PNR '+esc(p.pnr)+(sbFind(p.pnr)?' ('+(+sbFind(p.pnr).booked||0)+'/'+(+sbFind(p.pnr).blockSeat||0)+' seat)':''):''}${/^\d+\+\d+$/.test(String(p.totalSeat||''))?' · Seat '+String(p.totalSeat).split('+')[0]+' + '+String(p.totalSeat).split('+')[1]+' TL':''}</small></div><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><select data-p="status" style="width:auto">${['Draft','Diajukan','Released','Go Ahead','Closed','Cancel'].map(o=>`<option ${o==Q.status?'selected':''}>${o}</option>`).join('')}</select>${HR?'':`<button id="ac" class="ico" title="Tambah kolom pembanding (Land Operator lain)">${ic('plus',14)}${ic('cols')}</button>`}${Q.status=='Go Ahead'?`<button class="pri bi" id="mkgrp" title="${gById(p.grupId)?'Grup sudah dibuat — buka grup':'Jadikan grup'}">${ic('users')}${gById(p.grupId)?'Lihat grup':'Jadikan grup'}${ic('arrow',16)}</button>`:''}</div></header>`;
 h+=`<div id="aprbox" class="apr"></div>`;
 h+=`<div class="note">${HR?'Kolom sudah per tipe kamar: QUAD, TRIPLE, DOUBLE. Isi biaya (terutama hotel), jumlah pax, dan harga jual per tipe kamar; total profit gabungan dihitung otomatis.':'Kolom pembanding = Land Operator lain.'} Total pax diisi per kolom di baris pertama tabel. Semua angka diinput per pax, kecuali bagian TL yang diinput total lalu dibagi pax.</div><div class="grid" style="margin-bottom:14px;align-items:end"><label>Jumlah hari${num('hari',Q.hari)}</label>${Q.kursOn.map(x=>`<label><span>Kurs ${x}${used(x)?'':` &nbsp;<a data-kx="${x}" style="font-weight:600">hapus</a>`}</span>${num('kurs.'+x,Q.kurs[x])}</label>`).join('')}${kadd}</div>`;
 h+=`<div class="tbl"><table class="qtt"><thead><tr><th>Komponen</th><th>Mata uang</th>${C(j=>`<th><div style="display:flex;flex-direction:column;gap:6px;min-width:138px">${HR?rmSel(j):''}${loSel(j)}</div></th>`)}</tr></thead><tbody><tr><td colspan="2"><b>Total pax</b></td>${C(j=>`<td>${num('paxs.'+j,Q.paxs[j])}</td>`)}</tr>`;
 Q.sec.forEach((sc,a)=>{h+=`<tr><td colspan="${k+2}" style="background:var(--soft);font-weight:800;color:var(--ink)">${sc.n} &nbsp;<a data-ai="${a}" class="ia xs" title="Tambah item">${ic('plus',14)}</a></td></tr>`;
  sc.it.forEach((it,b)=>h+=`<tr><td><input data-p="sec.${a}.it.${b}.l" value="${esc(it.l)}"></td><td><select data-c="${a}.${b}">${['IDR',...Q.kursOn].map(x=>`<option ${x==it.c?'selected':''}>${x}</option>`).join('')}</select></td>${C(j=>`<td>${num(`sec.${a}.it.${b}.v.${j}`,it.v[j]||0)}</td>`)}</tr>`);
  h+=`<tr><td colspan="2" style="color:var(--mute)">Subtotal per pax (IDR)</td>${C(j=>`<td id="s${a}_${j}"></td>`)}</tr>`});
 h+=`<tr class="tot"><td colspan="2">NETT / pax</td>${C(j=>`<td id="n${j}"></td>`)}</tr><tr><td colspan="2"><b>Selling price / pax</b></td>${C(j=>`<td>${num('sell.'+j,Q.sell[j]||0)}</td>`)}</tr><tr class="tot"><td colspan="2">Profit / pax</td>${C(j=>`<td id="p${j}"></td>`)}</tr><tr><td colspan="2">Profit % (dari nett)</td>${C(j=>`<td id="r${j}"></td>`)}</tr><tr class="tot"><td colspan="2">Total profit grup</td>${C(j=>`<td id="t${j}"></td>`)}</tr>${HR?`<tr class="tot"><td colspan="2">Total profit grup gabungan (QUAD + TRIPLE + DOUBLE)</td>${Array.from({length:Math.ceil(k/3)},(_,b)=>`<td colspan="${Math.min(3,k-3*b)}" id="gb${b}" class="gbc"></td>`).join('')}</tr>`:''}</tbody></table></div>`;
 h+=`<div class="note" style="margin-top:14px">Additional = add-on yang hanya diambil sebagian peserta (mis. upgrade kamar, tour tambahan). Isi biaya dan harga jual per pax, serta jumlah peserta yang mengambilnya. Profit Additional tidak ikut di Total profit grup tabel atas; totalnya digabung di baris "Total profit grup + Additional" di paling bawah.</div><div class="tbl"><table class="addt"><thead><tr><th>Additional (add-on peserta) &nbsp;<a id="aa" class="ia xs" title="Tambah add-on">${ic('plus',14)}</a></th><th>Mata uang biaya</th><th>Biaya / pax</th><th>Harga jual / pax (IDR)</th><th>Jml peserta</th><th>Profit / pax</th><th>Total profit</th><th></th></tr></thead><tbody>${Q.add.length?Q.add.map((it,i)=>`<tr><td><input data-p="add.${i}.l" value="${esc(it.l)}"></td><td><select data-p="add.${i}.c">${['IDR',...Q.kursOn].map(x=>`<option ${x==it.c?'selected':''}>${x}</option>`).join('')}</select></td><td>${num('add.'+i+'.cost',it.cost||0)}</td><td>${num('add.'+i+'.sell',it.sell||0)}</td><td>${num('add.'+i+'.qty',it.qty||0)}</td><td id="ap${i}"></td><td id="at${i}"></td><td><a data-ad="${i}" class="ia d" title="Hapus add-on">${ic('trash',16)}</a></td></tr>`).join(''):`<tr><td colspan="8" style="color:var(--mute)">Belum ada add-on. Klik tombol + di judul tabel untuk menambah.</td></tr>`}${Q.add.length?`<tr class="tot"><td colspan="6">Total profit Additional</td><td id="adt"></td><td></td></tr>`:''}</tbody></table></div>`;
 h+=`<div class="tbl" style="margin-top:14px"><table><tbody><tr class="tot"><td>Total profit grup + Additional</td>${(HR?Q.cols.filter((_,j)=>j%3==0):Q.cols).map((_,b)=>HR?3*b:b).map(j=>`<td><small style="color:var(--mute);display:block;font-weight:600">${esc(Q.cols[j]||(HR?'Land Operator '+(j/3+1):'Kolom '+(j+1)))}</small><span id="gt${j}"></span></td>`).join('')}</tr></tbody></table></div>`;
 $('main').innerHTML=h;
 const sv=()=>{if((p.aprStatus=='Disetujui'||p.aprStatus=='Menunggu')&&p.aprHash&&qhash(p.qt)!=p.aprHash){const was=p.aprStatus;aprReset(p);toast(was=='Disetujui'?'Angka diubah setelah disetujui: approval dihapus, ajukan ulang ke Owner':'Angka diubah setelah diajukan: pengajuan dibatalkan, ajukan ulang ke Owner',1);aprBox();fixSt()}save()};
 const fixSt=()=>{const e=document.querySelector('[data-p="status"]');if(!e)return;[...e.options].forEach(o=>{o.disabled=o.value=='Released'&&p.aprStatus!='Disetujui'&&Q.status!='Released'});e.value=Q.status};
 const aprBox=()=>{const el=$('aprbox');if(!el)return;const st=p.aprStatus||'',ap=isApprover(),c=aprC(st)||['var(--soft)','var(--ink2)','Belum diajukan'],ok=st=='Disetujui';
  el.className='apr apr-'+(st||'none');
  el.innerHTML=`<div class="apr-h"><b>Approval Owner</b><span class="bdg" style="background:${c[0]};color:${c[1]}">${c[2]}</span></div><div class="apr-g"><div><small>Disetujui oleh</small><b>${ok?esc(p.aprBy||''):'–'}</b></div><div><small>Tanggal approve</small><b>${ok?fdt(p.aprAt):'–'}</b></div><div><small>Diajukan oleh</small><b>${p.aprReqBy?esc(p.aprReqBy)+' · '+fdt(p.aprReqAt):'–'}</b></div></div>${p.aprNote&&(st=='Revisi'||ok)?`<div class="apr-n"><small>Catatan Owner${st=='Revisi'?' (perlu revisi)':''}:</small> ${esc(p.aprNote)}</div>`:''}<div class="apr-a">${st==''||st=='Revisi'?`<button class="pri bi" id="aprReq">${ic('send')}${st=='Revisi'?'Ajukan ulang ke Owner':'Ajukan ke Owner'}</button>`:''}${st=='Menunggu'?`<button class="bi" id="aprWa" title="Buka WhatsApp dengan pesan siap kirim">${ic('msg')}Kirim WhatsApp ke Owner</button>${ap?`<input id="aprNote" placeholder="Catatan (wajib jika minta revisi)" style="max-width:300px"><button class="pri bi" id="aprOk">${ic('check')}Approve</button><button class="bi" id="aprNo">${ic('x')}Revisi</button>`:'<small>Menunggu keputusan Bapak (Owner)</small>'}`:''}${ok?'<small>Angka terkunci: kalau diubah, approval otomatis dihapus.</small>':''}</div>`;
  if($('aprReq'))$('aprReq').onclick=()=>{if(!Q.sell.some(v=>+v>0)){toast('Isi harga jual dulu sebelum diajukan ke Owner',1);return}p.aprStatus='Menunggu';p.aprReqBy=ME.name||ME.email;p.aprReqAt=new Date().toISOString();p.aprBy='';p.aprEmail='';p.aprAt='';p.aprHash=qhash(p.qt);Q.status='Diajukan';save();toast('Diajukan ke Owner ✓ — klik "Kirim WhatsApp" untuk memberi tahu Bapak');aprBox();fixSt()};
  if($('aprWa'))$('aprWa').onclick=()=>{const gt=[...document.querySelectorAll('[id^="gt"]')].map(x=>x.textContent).join(' / '),t=`Mohon approval quotation:
*${p.produk||''}* (${[p.tipe,p.kategori].filter(Boolean).join(' ')})
Berangkat: ${fdate(p.tanggal)}${p.tglPulang?' – '+fdate(p.tglPulang):''}
Total profit: ${gt}
Diajukan oleh: ${p.aprReqBy||''}

Buka Operation Sys > Dashboard > Menunggu Approval:
${location.origin}`;window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank','noopener')};
  if($('aprOk'))$('aprOk').onclick=()=>{const note=($('aprNote').value||'').trim();confirmBox('Setujui quotation "'+(p.produk||'')+'"?','Approve',()=>{if(qhash(p.qt)!=p.aprHash){toast('Angka berubah sejak diajukan. Minta tim mengajukan ulang.',1);aprReset(p);save();quot(s,p);return}p.aprStatus='Disetujui';p.aprBy=ME.name||ME.email;p.aprEmail=ME.email;p.aprAt=new Date().toISOString();p.aprNote=note;Q.status='Released';save();toast('Quotation disetujui ✓');quot(s,p)})};
  if($('aprNo'))$('aprNo').onclick=()=>{const note=($('aprNote').value||'').trim();if(!note){toast('Tulis catatan revisi dulu',1);return}p.aprStatus='Revisi';p.aprBy=ME.name||ME.email;p.aprEmail=ME.email;p.aprAt=new Date().toISOString();p.aprNote=note;p.aprHash='';Q.status='Draft';save();toast('Dikembalikan ke tim untuk revisi');quot(s,p)}};
 const upd=()=>{const{sub,nett}=qcalc(Q);Q.cols.forEach((_,j)=>{sub.forEach((x,a)=>$(`s${a}_${j}`).textContent=rp(x[j]));const pr=(+Q.sell[j]||0)-nett[j];$('n'+j).textContent=rp(nett[j]);$('p'+j).textContent=rp(pr);$('p'+j).style.color=pr<0?'var(--s-can)':'';$('r'+j).textContent=nett[j]?(pr/nett[j]*100).toFixed(2)+'%':'–';$('t'+j).textContent=rp(pr*qp(Q,j))});const ad=Q.add.map((it,i)=>{const pr=(+it.sell||0)-(+it.cost||0)*(Q.kurs[it.c]||0),tt=pr*(+it.qty||0);$('ap'+i).textContent=rp(pr);$('ap'+i).style.color=pr<0?'var(--s-can)':'';$('at'+i).textContent=rp(tt);return tt}).reduce((a,x)=>a+x,0);if($('adt'))$('adt').textContent=rp(ad);const bp=j=>((+Q.sell[j]||0)-nett[j])*qp(Q,j),red=v=>v<0?'var(--s-can)':'';if(HR){Q.pax=[0,1,2].reduce((a,t)=>a+qp(Q,t),0);for(let b=0;3*b<Q.cols.length;b++){let sm=0;for(let j=3*b;j<Math.min(3*b+3,Q.cols.length);j++)sm+=bp(j);$('gb'+b).textContent=rp(sm);$('gb'+b).style.color=red(sm);$('gt'+3*b).textContent=rp(sm+ad);$('gt'+3*b).style.color=red(sm+ad)}}else Q.cols.forEach((_,j)=>{const gt=bp(j)+ad;$('gt'+j).textContent=rp(gt);$('gt'+j).style.color=red(gt)});sv()};
 const setp=(key,v)=>{const ks=key.split('.');let o=Q;ks.slice(0,-1).forEach(x=>o=o[x]);o[ks.at(-1)]=v};
 $('main').querySelectorAll('[data-p]').forEach(el=>el.addEventListener(el.tagName=='SELECT'?'change':'input',()=>{setp(el.dataset.p,el.classList.contains('nm')?pn(el.value):el.value);if(el.dataset.p=='paxs.0')Q.pax=+el.value;el.dataset.p=='status'?(save(),quot(s,p)):upd()}));
 $('main').querySelectorAll('[data-c]').forEach(el=>el.onchange=()=>{const[a,b]=el.dataset.c.split('.');Q.sec[a].it[b].c=el.value;upd()});
 $('main').querySelectorAll('[data-ai]').forEach(el=>el.onclick=()=>{Q.sec[el.dataset.ai].it.push({l:'Item baru',c:'IDR',v:Q.cols.map(()=>0)});sv();quot(s,p)});
 if($('ac'))$('ac').onclick=()=>{Q.cols.push('');Q.paxs.push(Q.paxs[k-1]);Q.sell.push(Q.sell[k-1]||0);Q.sec.forEach(x=>x.it.forEach(i=>i.v.push(i.v[k-1]||0)));sv();quot(s,p)};
 if($('kadd'))$('kadd').onclick=()=>quot(s,p,1);
 if($('kcx'))$('kcx').onclick=()=>quot(s,p);
 $('main').querySelectorAll('[data-ka]').forEach(el=>el.onclick=()=>{const c=el.dataset.ka;if(Q.kurs[c]==null)Q.kurs[c]=KURS_DEF[c];if(!Q.kursOn.includes(c))Q.kursOn.push(c);sv();quot(s,p)});
 $('main').querySelectorAll('[data-kx]').forEach(el=>el.onclick=e=>{e.preventDefault();const c=el.dataset.kx;if(used(c)){toast('Kurs '+c+' masih dipakai di komponen',1);return}Q.kursOn=Q.kursOn.filter(x=>x!=c);sv();quot(s,p)});
 $('aa').onclick=e=>{e.preventDefault();Q.add.push({l:'Add-on baru',c:'IDR',cost:0,sell:0,qty:1});sv();quot(s,p)};
 $('main').querySelectorAll('[data-ad]').forEach(el=>el.onclick=e=>{e.preventDefault();Q.add.splice(+el.dataset.ad,1);sv();quot(s,p)});
 $('bk').onclick=()=>render();
 if($('mkgrp'))$('mkgrp').onclick=()=>{const d=dOf(p.tanggal),dest=up(p.produk);
  const ex=gById(p.grupId);if(ex){toast('Quotation ini sudah dijadikan grup. Tidak dibuat dobel.',1);go('groups');return}
  const kat=p.tipe=='Incentive'?'Incentive':p.kategori=='Umroh'?'Umroh':'Leisure',dup=d&&rows('groups').find(g=>g.tglBerangkat==p.tanggal&&up(g.destinasi)==dest&&(g.kategori||'Leisure')==kat&&g.status!='Cancel');
  if(dup){toast('Sudah ada grup '+dest+' ('+fdate(p.tanggal)+', '+kat+') di Monthly Report. Tidak dibuat dobel; cek grup yang ada.',1);return}
  if(!d){toast('Isi Tanggal di data quotation dulu (tombol Ubah), baru dijadikan grup — supaya grup masuk ke bulan yang benar',1);return}addMaster('destinasi',dest);
  const gNew=addRow('groups',{tahun:d?d.getFullYear():new Date().getFullYear(),bulan:d?BL[d.getMonth()]:p.bulan,destinasi:dest,periode:d?fdate(p.tanggal)+(p.tglPulang?' – '+fdate(p.tglPulang):''):(p.tanggal||''),tglBerangkat:d?p.tanggal:'',tglPulang:p.tglPulang||'',tourLeader:p.tourLeader||'',airlines:p.airline||[...new Set((Array.isArray(p.flights)?p.flights:[]).map(x=>x.airline).filter(Boolean))].join(' / ').toUpperCase(),kategori:p.tipe=='Incentive'?'Incentive':p.kategori=='Umroh'?'Umroh':'Leisure',status:'Belum Materialized',blockingSeat:(HR?[0,1,2].reduce((a,t)=>a+qp(Q,t),0):+Q.pax)||0,actualSeat:0,landOperator:p.landOperator||(Q.cols||[]).find(Boolean)||'',remarks:HR?(p.landOperator||''):(Q.cols[0]||p.landOperator||''),qId:p.id});
  p.grupId=gNew.id;Q.status='Closed';save();toast('Grup dibuat di Monthly Report ✓');if(d){RY=d.getFullYear();RM=d.getMonth()}go('groups')};
 aprBox();fixSt();upd()}

// ================= PERLENGKAPAN & DOKUMEN =================
/* Itinerary yang terhubung ke grup (lewat quotation, atau tanggal berangkat + kategori + kata tujuan yang sama) */
function itOfG(g){const its=rows('productHighlight');
 let r=its.find(x=>x.qRef&&(rows('product').find(q=>q.id==x.qRef)||{}).grupId==g.id);if(r)return r;
 const k=g.kategori||'Leisure',L=its.filter(x=>g.tglBerangkat&&x.tglBerangkat==g.tglBerangkat&&(x.kategori||'Leisure')==k),W=String(g.destinasi||'').toUpperCase().split(/[^A-Z0-9]+/).filter(w=>w.length>=4);
 return L.find(x=>W.some(w=>String(x.produk||'').toUpperCase().includes(w)))||(L.length==1?L[0]:null)}
/* Syarat dokumen peserta: mengikuti jenis visa yang dipilih di Itinerary; kalau belum ada, pakai daftar dokumen standar */
function docInfo(g){const it=itOfG(g),vt=it&&VISAT.find(x=>x[0]==it.visaJenis),L0=vt?(DB.master[vt[1]]||[]).filter(Boolean):[],GI=grpItems(L0),L=GI.map(g=>g.t),K={};GI.forEach(g=>{if(g.kids.length)K[g.t]=g.kids});
 return L.length?{D:L,K,src:'Visa '+it.visaJenis+' (dari Itinerary '+(it.kode||it.produk||'')+')',ok:1}:{D:DB.master.dokumen||[],K:{},src:it?'Itinerary ditemukan tetapi jenis visa belum dipilih — memakai daftar dokumen standar':'Itinerary belum ada — memakai daftar dokumen standar',ok:0}}
const docSplit=v=>{const k=v.indexOf('|');return[v.slice(0,k),v.slice(k+1)]};
const SHOW_PERL=false; /* ceklis perlengkapan disembunyikan sementara (data DB.perl tetap tersimpan) */
function pdStat(g){const P=SHOW_PERL?DB.master.perlengkapan:[],D=docInfo(g).D,pk=DB.perl[g.id]||{},M=DB.manifest[g.id]||[];
 const pd=P.filter(x=>pk[x]).length,ppl=Math.max(M.length,n(g.actualSeat)),dd=M.reduce((a,m)=>a+D.filter(x=>m.dok?.[x]).length,0),dt=ppl*D.length;
 const done=pd+dd,tot=P.length+dt;return{pd,pt:P.length,dd,dt,st:done==0?'Belum':done>=tot?'Done':'Proses'}}
const frac=(a,b)=>`<b>${a}</b>/${b}`;
let gsel='',PY=0,PM=-1;
/* tab Tahun + Bulan (seperti di Quotation / Itinerary) untuk daftar grup */
function ymTabs(key,list){const st=LST[key]=LST[key]||{y:0,m:12},dd=g=>dOf(g.tglBerangkat),yr=g=>{const d=dd(g);return d?d.getFullYear():(n(g.tahun)||null)},mo=g=>{const d=dd(g);if(d)return d.getMonth();const i=BL.indexOf(g.bulan);return i>=0?i:null};
 const Y=[...new Set(list.map(yr).filter(v=>v))].sort((a,b)=>b-a),EY=st.y||(Y[0]||new Date().getFullYear()),inY=list.filter(g=>EY==-1||yr(g)==EY||yr(g)==null);
 const out=q?list:st.m==12?inY:st.m==13?list.filter(g=>yr(g)==null):inY.filter(g=>mo(g)==st.m);
 const html=`<div class="tabs"><select data-ymy style="width:auto"><option value="-1" ${EY==-1?'selected':''}>Semua tahun</option>${[...new Set([...Y,EY].filter(v=>v>0))].sort((a,b)=>b-a).map(y=>`<option ${y==EY?'selected':''}>${y}</option>`).join('')}</select>${[...BL.map(b=>b.slice(0,3)),'Semua','Tanpa tgl'].map((b,i)=>{const c=i<12?inY.filter(g=>mo(g)==i).length:i==12?inY.length:list.filter(g=>yr(g)==null).length;return`<button data-ymm="${i}" class="${i==st.m?'pri':''}" ${c||i==st.m?'':'style="opacity:.55"'}>${b}${c?` (${c})`:''}</button>`}).join('')}</div>`;
 return{html,out:[...out].sort(byDep('tglBerangkat')),bind(fn){const m=$('main');m.querySelectorAll('[data-ymy]').forEach(e=>e.onchange=()=>{st.y=+e.value;fn()});m.querySelectorAll('[data-ymm]').forEach(b=>b.onclick=()=>{st.m=+b.dataset.ymm;fn()})}}}
function perlDok(){const now=new Date();if(!PY){PY=now.getFullYear();PM=now.getMonth()}
 const g=gsel&&gById(gsel);if(g)return pdDetail(g);
 const YM=ymTabs('perlDok',rows('groups').filter(x=>x.status!='Cancel')),G=YM.out;
 $('main').innerHTML=`<header><div><h2>Checklist Syarat Visa</h2><small>Syarat dokumen per peserta · status otomatis</small></div></header>${YM.html}
 <div class="note">Status: <b>Belum</b> = belum ada yang dicentang · <b>Proses</b> = sebagian · <b>Done</b> = syarat dokumen semua peserta lengkap. Syarat mengikuti jenis visa di Itinerary; daftar syarat bisa diubah di PENGATURAN → Master Data.</div>`+
 tb(['Destinasi','Berangkat','Pax','Dokumen peserta','Status',''],G.map(x=>{const p=pdStat(x);return`<tr><td><b>${esc(x.destinasi)}</b><br><small>${esc(x.periode)}</small></td><td>${fdate(x.tglBerangkat)}</td><td>${n(x.actualSeat)}</td><td>${frac(p.dd,p.dt)}</td><td>${pbadge(p.st)}</td><td><button class="sm pri" data-open="${x.id}">Buka ceklis</button></td></tr>`}));
 YM.bind(render);
 $('main').querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{gsel=b.dataset.open;render()})}
function pdDetail(g){const P=SHOW_PERL?DB.master.perlengkapan:[],DI=docInfo(g),D=DI.D,pk=DB.perl[g.id]=DB.perl[g.id]||{},M=DB.manifest[g.id]=DB.manifest[g.id]||[],p=pdStat(g);
 $('main').innerHTML=`<header><div><a id="bk">← Kembali ke daftar</a><h2>${esc(g.destinasi)} <small style="font-size:1rem">${esc(g.periode)}</small></h2><small>Pax ${n(g.actualSeat)} · Peserta di manifest ${M.length}</small></div><div>${pbadge(p.st)}</div></header>
  <h3>Syarat dokumen per peserta <small>${p.dd}/${p.dt} lengkap</small></h3><div class="note" style="${DI.ok?'':'border-color:var(--s-bel)'}">${esc(DI.src)}</div>`+(M.length?tb(['#','Nama',...D.map((x,i)=>`<div style="min-width:140px;max-width:260px;white-space:normal;text-transform:none">${esc(x)}${(DI.K[x]||[]).map((k,j)=>`<div style="font-weight:400;font-size:.8rem;padding-left:10px">${j+1}. ${esc(k)}</div>`).join('')}</div><a data-all="${i}" style="font-size:.7rem;text-transform:none">centang semua</a>`)],M.map((m,i)=>`<tr><td>${i+1}</td><td><b>${esc(m.nama||'(tanpa nama)')}</b></td>${D.map(x=>`<td><input type="checkbox" data-dk="${i}|${esc(x)}" ${m.dok?.[x]?'checked':''}></td>`).join('')}</tr>`)):'')+
 (M.length<n(g.actualSeat)?`<div class="note">Manifest baru berisi ${M.length} dari ${n(g.actualSeat)} pax. <a id="tomf">Lengkapi di Manifest →</a></div>`:'');
 $('bk').onclick=()=>{gsel='';render()};if($('tomf'))$('tomf').onclick=()=>{cur='manifest';render()};
 $('main').querySelectorAll('[data-pk]').forEach(c=>c.onchange=()=>{pk[c.dataset.pk]=c.checked;save();render()});
 $('main').querySelectorAll('[data-dk]').forEach(c=>c.onchange=()=>{const[i,x]=docSplit(c.dataset.dk);const m=M[i];m.dok=m.dok||{};m.dok[x]=c.checked;save();render()});
 $('main').querySelectorAll('[data-all]').forEach(a=>a.onclick=()=>{const x=D[a.dataset.all],on=!M.every(m=>m.dok?.[x]);M.forEach(m=>{m.dok=m.dok||{};m.dok[x]=on});save();render()})}

// ================= STOK PERLENGKAPAN =================
const stokK=x=>'stok|'+x,pplG=g=>Math.max((DB.manifest[g.id]||[]).length,n(g.actualSeat));
function perlStok(){const P=DB.master.perlengkapan||[],td=new Date();td.setHours(0,0,0,0);
 const G=rows('groups').filter(g=>g.status!='Cancel'),dep=g=>{const d=dOf(g.tglBerangkat);return d&&d<=td};
 const use=(x,f)=>G.filter(f).reduce((a,g)=>a+((DB.perl[g.id]||{})[x]?pplG(g):0),0);
 const Gd=G.filter(dep).sort(byDep('tglBerangkat')).reverse();
 $('main').innerHTML=`<header><div><h2>Perlengkapan</h2><small>Stok perlengkapan dan total yang terpakai · terpakai dihitung otomatis dari grup yang sudah berangkat</small></div></header>
 <div class="note"><b>Terpakai</b> = jumlah pax grup yang sudah berangkat dan item itu sudah dicentang di ceklis perlengkapan grup (1 item per peserta). Ceklis perlengkapan sedang disembunyikan dari Checklist Syarat Visa, jadi angka Terpakai belum bertambah sampai ceklis itu dipakai lagi. <b>Rencana</b> = kebutuhan grup yang belum berangkat. <b>Sisa</b> = Stok − Terpakai. Daftar item diatur di PENGATURAN → Master Data.</div>`+
 tb(['Perlengkapan','Stok','Terpakai','Sisa','Rencana (belum berangkat)','Sisa setelah rencana'],P.map(x=>{const st=n(DB.tldone[stokK(x)]),u=use(x,dep),r=use(x,g=>!dep(g)),sa=st-u,sr=sa-r,c=v=>v<0?'color:var(--s-can);font-weight:700':'';return`<tr><td><b>${esc(x)}</b></td><td><input type="number" min="0" data-stok="${esc(x)}" value="${DB.tldone[stokK(x)]??''}" style="width:110px;padding:8px;font-size:14px"></td><td>${u}</td><td style="${c(sa)}">${sa}</td><td>${r}</td><td style="${c(sr)}">${sr}</td></tr>`}))+
 `<h3>Pemakaian per grup yang sudah berangkat</h3>`+tb(['Destinasi','Berangkat','Pax','Item perlengkapan dipakai'],Gd.map(g=>{const pk=DB.perl[g.id]||{},L=P.filter(x=>pk[x]);return`<tr><td><b>${esc(g.destinasi)}</b><br><small>${esc(g.periode)}</small></td><td>${fdate(g.tglBerangkat)}</td><td>${pplG(g)}</td><td>${L.length?esc(L.join(', ')):'<small>belum ada yang dicentang</small>'}</td></tr>`}));
 $('main').querySelectorAll('[data-stok]').forEach(i=>i.onchange=()=>{DB.tldone[stokK(i.dataset.stok)]=i.value===''?'':n(i.value);save();perlStok();toast('Stok diperbarui')})}

// ================= MANIFEST =================
const MF=[['nama','Nama (sesuai paspor)'],['gender','L/P'],['dob','Tgl lahir'],['paspor','No paspor'],['exp','Exp paspor'],['kel','Keluarga'],['kamar','Kamar'],['kamarNo','No. Kamar'],['seat','Seat Assignment'],['optional','Optional'],['ket','Remarks']];
const ROOM_L=['SingleSupp','Double','Twin','Triple','CNB'],ROOM_U=['Quad','Triple','Double','Quint'],roomOpts=g=>g.kategori=='Umroh'?ROOM_U:ROOM_L;
/* nilai lama (mis. "TRIPLE 1", "SINGLE") dirapikan ke pilihan dropdown + nomor kamar */
function roomNorm(g,M){let ch=0;const O=roomOpts(g),al={SINGLE:'SingleSupp',SINGLESUPP:'SingleSupp','SINGLE SUPP':'SingleSupp',CHILD:'CNB'};M.forEach(p=>{const v=String(p.kamar||'').trim();if(!v||O.includes(v))return;const m=v.match(/^(.*?)(?:\s+(\d+))?$/),t=m[1].trim().toUpperCase(),c=al[t]||O.find(o=>o.toUpperCase()==t);if(c&&O.includes(c)){p.kamar=c;if(m[2]&&!p.kamarNo)p.kamarNo=m[2];ch++}});return ch}
function gpick(t,sub,body){const YM=ymTabs('gp_'+cur,rows('groups'));const G=[...rows('groups')].sort((a,b)=>(n(b.tahun)*12+BL.indexOf(b.bulan))-(n(a.tahun)*12+BL.indexOf(a.bulan)));
 $('main').innerHTML=`<header><div><h2>${t}</h2><small>${sub}</small></div></header>${YM.html}<select id="gs" style="max-width:640px;margin-bottom:14px"><option value="">— pilih grup —</option>${gOptions(gsel,[...YM.out,...(gById(gsel)&&!YM.out.includes(gById(gsel))?[gById(gsel)]:[])])}</select><div id="gb"></div>`;
 YM.bind(render);$('gs').onchange=e=>{gsel=e.target.value;render()};const g=gById(gsel);if(g)body(g,$('gb'))}
/* Paspor kurang dari 6 bulan sejak tanggal berangkat (atau sudah lewat) -> peringatan */
const pasporWarn=(g,exp)=>{const d=dOf(g.tglBerangkat),e=dOf(exp);if(!d||!e)return false;const lim=new Date(d);lim.setMonth(lim.getMonth()+6);return e<lim};
const pwHtml=(g,exp,i)=>`<small data-pw="${i}" style="display:${pasporWarn(g,exp)?'block':'none'};color:var(--s-can);font-weight:800;margin-top:4px">Passport Expired</small>`;
function manifest(){gpick('Manifest & Roominglist Group','Data peserta, pembagian keluarga / kamar, seat, dan optional per grup',(g,el)=>{const M=DB.manifest[g.id]=DB.manifest[g.id]||[];if(roomNorm(g,M))save();
 /* urutan tampil: dikelompokkan per Keluarga (kalau diisi) atau per No. Kamar; yang belum diberi nomor di bagian bawah */
 const bk=p=>p.kel?'F'+p.kel:p.kamarNo?'K'+p.kamarNo+'|'+(p.kamar||''):'',bn=p=>n(p.kel||p.kamarNo),ord=M.map((p,i)=>i).sort((a,b)=>{const A=bk(M[a]),B=bk(M[b]);if(!A&&!B)return a-b;if(!A)return 1;if(!B)return-1;return bn(M[a])-bn(M[b])||(A<B?-1:A>B?1:0)||a-b});
 const COL=['#38bdf8','#f59e0b','#34d399','#f472b6','#a78bfa','#fb923c'],NC=MF.length+2;let seq=0,rowsH=[],cur=null,ci=-1,blocks={};
 ord.forEach(i=>{const k=bk(M[i]);if(k)(blocks[k]=blocks[k]||[]).push(M[i])});
 ord.forEach(i=>{const p=M[i],k=bk(p);if(k!==cur){cur=k;if(k){ci++;const B=blocks[k],rm={};B.forEach(q=>{if(q.kamarNo){const key=q.kamarNo+'|'+(q.kamar||'');(rm[key]=rm[key]||{t:q.kamar||'',no:q.kamarNo,c:0}).c++}});
   const rs=Object.entries(rm).sort((a,b)=>n(a[1].no)-n(b[1].no)).map(([k,v])=>`${v.t||'Kamar'} ${v.no} (${v.c} org)`).join(' · ');
   rowsH.push(`<tr><td colspan="${NC}" style="background:var(--soft);border-left:5px solid ${COL[ci%COL.length]};font-weight:700;padding:8px 12px">${p.kel?'Keluarga '+esc(p.kel):(p.kamar||'Kamar')+' '+esc(p.kamarNo)} · ${B.length} orang${rs&&p.kel?' · <span style="font-weight:600">'+esc(rs)+'</span>':''}</td></tr>`)}
  else if(seq>0)rowsH.push(`<tr><td colspan="${NC}" style="padding:10px;background:var(--soft);font-weight:700">Belum diberi keluarga / kamar</td></tr>`)}
  seq++;const bc=k?`style="border-left:5px solid ${COL[ci%COL.length]}"`:'';
  rowsH.push(`<tr><td ${bc}>${seq}</td>${MF.map(([kk])=>`<td>${kk=='kamar'?`<select data-i="${i}" data-k="kamar" style="min-width:120px"><option></option>${optList(roomOpts(g),p.kamar).map(o=>`<option ${p.kamar==o?'selected':''}>${esc(o)}</option>`).join('')}</select>`:(kk=='kamarNo'||kk=='kel')?`<input type="number" min="1" data-i="${i}" data-k="${kk}" value="${esc(p[kk]||'')}" style="width:76px">`:kk=='gender'?`<select data-i="${i}" data-k="gender" style="min-width:70px"><option></option>${['L','P'].map(o=>`<option ${p.gender==o?'selected':''}>${o}</option>`).join('')}</select>`:kk=='dob'||kk=='exp'?dtIn(`data-i="${i}" data-k="${kk}"`,p[kk],0)+(kk=='exp'?pwHtml(g,p[kk],i):''):`<input data-i="${i}" data-k="${kk}" value="${esc(p[kk])}"${['seat','optional','ket'].includes(kk)?' style="min-width:170px"':kk=='nama'?' style="min-width:210px"':''}>`}</td>`).join('')}<td><a data-x="${i}" style="color:var(--s-can)">Hapus</a></td></tr>`)});
 el.innerHTML=`<div class="note">${esc(glab(g))} · Seat ${n(g.actualSeat)}/${n(g.blockingSeat)} · Peserta di manifest: <b>${M.length}</b> · Isi <b>Keluarga</b> (nomor sama = satu keluarga) dan <b>No. Kamar</b> (nomor sama = satu kamar) supaya daftar otomatis terkelompok dan terlihat pasangan Double / Twin / Triple-nya.</div>`+
 tb(['#',...MF.map(x=>x[1]),''],rowsH)+`<p><button class="pri" id="ap">+ Tambah peserta</button></p>`;
 bindDates(el);
 el.querySelectorAll('[data-k]').forEach(x=>x.addEventListener(x.tagName=='SELECT'?'change':'input',()=>{M[x.dataset.i][x.dataset.k]=x.value;if(x.dataset.k=='exp'){const w=el.querySelector('[data-pw="'+x.dataset.i+'"]');if(w)w.style.display=pasporWarn(g,x.value)?'block':'none'}save()}));
 el.querySelectorAll('[data-k="kel"],[data-k="kamarNo"],[data-k="kamar"]').forEach(x=>x.addEventListener('change',()=>render()));
 el.querySelectorAll('[data-x]').forEach(x=>x.onclick=()=>confirmBox('Hapus peserta ini?','Hapus',()=>{M.splice(x.dataset.x,1);save();render()}));$('ap').onclick=()=>{M.push({});save();render()}})}

// ================= DASHBOARD =================
function tlItems(){const out=[];
 rows('groups').forEach(g=>{if(g.status=='Cancel')return;TLF.forEach(([k,l])=>{if(g[k])out.push({col:'groups',id:g.id,k,jenis:l,tgl:g[k],dest:g.destinasi,per:g.periode,status:g.status,src:'Grup'})})});
 rows('push').forEach(p=>{if(p.status=='Cancel')return;[['tlOp','Timelimit OP'],['tlDoc','Timelimit Dokumen']].forEach(([k,l])=>{if(p[k])out.push({col:'push',id:p.id,k,jenis:l,tgl:p[k],dest:p.destinasi,per:p.tanggal,status:p.status,src:'Push Selling'})})});
 out.forEach(x=>{x.d=diff(x.tgl);x.key=x.col+'|'+x.id+'|'+x.k;{const v=DB.tldone[x.key];x.ok=v===true||(typeof v=='string'&&v===x.tgl)||(x.col=='groups'&&!!(TLPROG[x.k]&&(gById(x.id)||{})[TLPROG[x.k]]=='Done'))}});return out.filter(x=>x.d!==null).sort((a,b)=>a.tgl<b.tgl?-1:a.tgl>b.tgl?1:0)}
const hlab=d=>d<0?`<span class="hb" style="background:var(--s-can);color:#fff">Lewat ${-d} hr</span>`:d==0?`<span class="hb" style="background:var(--s-can);color:#fff">HARI INI</span>`:`<span class="hb" style="background:${d<=3?'var(--s-bel)':d<=7?'#2563eb':'#64748b'};color:${d<=3?'#111':'#fff'}">H-${d}</span>`;
const urgInfo=d=>d<0?['var(--s-can)','#fff','LEWAT '+(-d)+' hr']:d==0?['#ea580c','#fff','HARI INI']:['var(--s-bel)','#111','H-'+d];
const tlRow=(x,u)=>{const c=u&&!x.ok?urgInfo(x.d):null;return`<tr data-ed="${x.col}|${x.id}" style="cursor:pointer;${x.ok?'opacity:.5':''}"><td${c?` style="box-shadow:inset 5px 0 0 ${c[0]}"`:''}>${x.ok?'<span class="hb" style="background:var(--s-mat);color:#fff">Selesai</span>':c?`<span class="hb" style="background:${c[0]};color:${c[1]}">${c[2]}</span>`:hlab(x.d)}</td><td><b>${fdate(x.tgl)}</b></td><td><b>${esc(x.jenis)}</b></td><td><b>${esc(x.dest)}</b><br><small>${esc(x.per)}</small></td><td>${x.src}</td><td>${badge(x.status)}</td><td><button class="sm ${x.ok?'':'pri'}" data-done="${x.key}" data-tgl="${esc(x.tgl)}" data-ok="${x.ok?1:0}">${x.ok?'Batal selesai':'✓ Selesai'}</button></td></tr>`};
let DY=0,DM=-1;
function dash(){const now=new Date();DY=now.getFullYear();DM=now.getMonth();
 const Y=rows('groups').filter(g=>n(g.tahun)==DY),G=rows('groups').filter(inMonth(DY,DM)),act=G.filter(g=>g.status!='Cancel');
 const T=tlItems(),U=T.filter(x=>!x.ok&&x.d<=3&&x.d>=-14),TM=T.filter(x=>{const d=dOf(x.tgl);return d.getFullYear()==DY&&d.getMonth()==DM});
 const tile=(lab,cnt,sub,col)=>`<div style="border-top-color:${col}"><small>${lab}</small><b>${cnt}</b><i>${sub}</i></div>`;
 const paxY=Y.filter(g=>g.status!='Cancel').reduce((a,g)=>a+n(g.actualSeat),0),blY=Y.filter(g=>g.status!='Cancel').reduce((a,g)=>a+n(g.blockingSeat),0);
 const bl=act.reduce((a,g)=>a+n(g.blockingSeat),0),ac=act.reduce((a,g)=>a+n(g.actualSeat),0);
 const V=act.filter(g=>g.visa||n(g.visaCollect)+n(g.visaProcess)+n(g.visaReject)+n(g.visaApproved));
 let h=`<header><div><h2>Dashboard Operation</h2><small>Bulan berjalan: ${BL[DM]} ${DY} · bulan lain dilihat di REPORT → Monthly Report</small></div></header>`;
 h+=`<h3>Report keseluruhan ${DY}</h3><div class="kpi one">${ST.map(s=>{const a=Y.filter(g=>g.status==s);return tile(s,a.length,a.reduce((x,g)=>x+n(g.actualSeat),0)+' pax',`var(--s-${STV[s]})`)}).join('')}${tile('Total grup',Y.length,paxY+' pax jalan','var(--ink)')}${tile('Load factor',pct(paxY,blY)==null?'–':pct(paxY,blY)+'%',paxY+' / '+blY+' seat','var(--acc)')}</div>`;
 {const PA=rows('product').filter(r=>r.aprStatus=='Menunggu');if(PA.length)h+=`<div class="urg" style="border-color:var(--s-bel)"><h3 style="color:var(--ink)">🕓 MENUNGGU APPROVAL OWNER (${PA.length}) <small>klik baris untuk membuka quotation</small></h3>${tb(['Quotation','Jenis','Diajukan oleh','Waktu pengajuan'],PA.map(r=>`<tr data-qa="${r.id}" style="cursor:pointer"><td><b>${esc(r.produk||'')}</b></td><td>${esc([r.tipe,r.kategori].filter(Boolean).join(' '))}</td><td>${esc(r.aprReqBy||'')}</td><td>${fdt(r.aprReqAt)}</td></tr>`))}</div>`}
 h+=`<div class="urg"><h3>⚠️ UPCOMING TIMELIMIT (TODAY – NEXT 3 DAYS) <small>termasuk yang sudah lewat & belum ditandai selesai · klik baris untuk buka data</small></h3>${U.length?tb(['Prioritas','Tanggal','Timelimit','Grup','Sumber','Status',''],U.map(x=>tlRow(x,1))):'<p style="font-weight:700;color:var(--s-mat)">✓ Tidak ada timelimit mendesak.</p>'}</div>`;
 h+=`<h3>Timelimit ${BL[DM]} ${DY} <small>${TM.length} timelimit · ${TM.filter(x=>x.ok).length} selesai</small></h3>`+tb(['H-','Tanggal','Timelimit','Grup','Sumber','Status',''],TM.map(x=>tlRow(x)));
 h+=`<h3>Total seat ${BL[DM]} ${DY}</h3><div class="kpi">${tile('Grup jalan',act.length,G.length-act.length+' cancel','var(--acc)')}${tile('Blocking seat',bl,'','var(--ink)')}${tile('Actual seat',ac,'','var(--s-mat)')}${tile('Sisa seat',Math.max(0,bl-ac),'','var(--s-bel)')}${tile('Terisi',pct(ac,bl)==null?'–':pct(ac,bl)+'%','','var(--amb)')}</div>`+
 tb(['Grup','Status','Airlines','Block','Actual','Sisa','Terisi','Perl. & Dok'],act.map(g=>`<tr data-ed="groups|${g.id}" style="cursor:pointer"><td><b>${esc(g.destinasi)}</b><br><small>${esc(g.periode)}</small></td><td>${badge(g.status)}</td><td>${esc(g.airlines)}</td><td>${n(g.blockingSeat)}</td><td><b>${n(g.actualSeat)}</b></td><td>${Math.max(0,n(g.blockingSeat)-n(g.actualSeat))}</td><td>${pc(pct(n(g.actualSeat),n(g.blockingSeat)))}</td><td>${pbadge(pdStat(g).st)}</td></tr>`),act.length?`<tr class="tot"><td colspan="3">TOTAL</td><td>${bl}</td><td>${ac}</td><td>${Math.max(0,bl-ac)}</td><td>${pc(pct(ac,bl))}</td><td></td></tr>`:'');
 h+=`<h3>Detail visa ${BL[DM]} ${DY}</h3>`+tb(['Grup','Jenis visa','Collect','Process','Reject','Approved','Paspor WHI','Paspor peserta','Dokumen peserta'],V.map(g=>{const p=pdStat(g);return`<tr data-ed="groups|${g.id}" style="cursor:pointer"><td><b>${esc(g.destinasi)}</b><br><small>${esc(g.periode)}</small></td><td><b>${esc(g.visa||'–')}</b></td><td>${n(g.visaCollect)}</td><td>${n(g.visaProcess)}</td><td style="${n(g.visaReject)?'color:var(--s-can);font-weight:800':''}">${n(g.visaReject)}</td><td><b>${n(g.visaApproved)}</b>/${n(g.actualSeat)}</td><td>${n(g.pasporWHI)}</td><td>${n(g.pasporPeserta)}</td><td>${frac(p.dd,p.dt)}</td></tr>`}));
 $('main').innerHTML=h;
 
 $('main').querySelectorAll('[data-done]').forEach(b=>b.onclick=e=>{e.stopPropagation();const k=b.dataset.done;if(b.dataset.ok=='1')delete DB.tldone[k];else DB.tldone[k]=b.dataset.tgl||true;save();render()});
 $('main').querySelectorAll('[data-qa]').forEach(r=>r.onclick=()=>{const q0=rows('product').find(x=>x.id==r.dataset.qa);if(!q0)return;const m=qmod(q0);go(m);quot(SS(m),q0)});
 bindEd()}

// ================= MONTHLY REPORT =================
let RY=0,RM=-1;
const paxDest=g=>{const o={};g.filter(x=>x.status!='Cancel').forEach(x=>{const d=x.destinasi||'(kosong)';o[d]=o[d]||{pax:0,grp:0,blk:0};o[d].pax+=n(x.actualSeat);o[d].blk+=n(x.blockingSeat);o[d].grp++});return o};
function destTable(o){const E=Object.entries(o).sort((a,b)=>b[1].pax-a[1].pax),mx=Math.max(1,...E.map(x=>x[1].pax)),T=E.reduce((a,x)=>a+x[1].pax,0),TG=E.reduce((a,x)=>a+x[1].grp,0),TB=E.reduce((a,x)=>a+x[1].blk,0);
 return tb(['Destinasi','Grup','Pax','Seat','Terisi',''],E.map(([k,v])=>`<tr><td><b>${esc(k)}</b></td><td>${v.grp}</td><td><b>${v.pax}</b></td><td>${v.blk}</td><td>${pc(pct(v.pax,v.blk))}</td><td style="width:35%"><div class="bar"><div style="width:${v.pax/mx*100}%"></div></div></td></tr>`),E.length?`<tr class="tot"><td>TOTAL</td><td>${TG}</td><td>${T}</td><td>${TB}</td><td>${pc(pct(T,TB))}</td><td></td></tr>`:'')}
function yearChart(series,cols){// series: [[nama,[12 angka]],...]
 const W=820,H=290,pl=44,pb=34,pt=26,cw=(W-pl-10)/12,tot=BL.map((_,i)=>series.reduce((a,s)=>a+s[1][i],0)),mx=Math.max(10,...tot),nice=Math.ceil(mx/(mx>200?100:mx>50?20:10))*(mx>200?100:mx>50?20:10),y=v=>H-pb-(v/nice)*(H-pb-pt);
 let g='';for(let i=0;i<=4;i++){const v=nice*i/4;g+=`<line x1="${pl}" x2="${W-10}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl-6}" y="${y(v)+4}" text-anchor="end" font-size="11" fill="var(--mute)" font-weight="700">${v}</text>`}
 BL.forEach((b,i)=>{let acc=0;const x=pl+i*cw+cw*.18,w=cw*.64;series.forEach((s,k)=>{const v=s[1][i];if(v){g+=`<rect x="${x}" y="${y(acc+v)}" width="${w}" height="${y(acc)-y(acc+v)}" fill="${cols[k]}"><title>${s[0]} ${b}: ${v} pax</title></rect>`;acc+=v}});
  if(tot[i])g+=`<text x="${x+w/2}" y="${y(tot[i])-6}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">${tot[i]}</text>`;g+=`<text x="${x+w/2}" y="${H-pb+18}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink2)">${b.slice(0,3)}</text>`});
 return`<div class="p"><div class="legend">${series.map((s,k)=>`<span style="--c:${cols[k]}">${s[0]}</span>`).join('')}</div><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block" role="img" aria-label="Grafik pax per bulan">${g}</svg></div>`}
function monthRep(){const G=rows('groups'),now=new Date();if(!RY){RY=now.getFullYear();RM=now.getMonth()}
 const ym=inMonth(RY,RM),e=v=>esc(v??''),ed=(c,id)=>`<a data-ed="${c}|${id}">Ubah</a>`;
 let h=`<header><div><h2>Monthly Report</h2><small>Format mengikuti sheet NEW OPERATION – REPORT</small></div><div style="display:flex;gap:6px;flex-wrap:wrap">${ymsel(RY,null,'r')}${RM<12?'<button class="pri" data-new="groups">+ Grup</button><button data-new="push">+ Push Selling</button><button data-new="release">+ Produk Release</button>':''}</div></header><div class="tabs">${[...BL.map(b=>b.slice(0,3)),'Rekap Tahun'].map((b,i)=>`<button data-rm="${i}" class="${i==RM?'pri':''}">${b}</button>`).join('')}</div>`;
 if(RM<12){const g=G.filter(ym).sort(byDep('tglBerangkat')),a=g.filter(x=>x.status!='Cancel'),bl=a.reduce((s,x)=>s+n(x.blockingSeat),0),ac=a.reduce((s,x)=>s+n(x.actualSeat),0),M=BL[RM].toUpperCase();
  h+=`<div class="kpi">${[['Total grup',g.length],['Blocking seat',bl],['Actual seat',ac],['Terisi',pc(pct(ac,bl))],['Cancel',g.length-a.length]].map(k=>`<div><small>${k[0]}</small><b>${k[1]}</b></div>`).join('')}</div>`;
  h+=`<h3>REPORT ${M} — total pax per destinasi</h3>`+destTable(paxDest(g));
  h+=`<h3>GROUP ${M} — detail</h3>`+tb(['No','Destinasi','Tanggal','Airlines','Kategori','Materialisasi','Block','Actual','Terisi','Tour Leader','Timelimit Terdekat','Land Operator',''],g.map((x,i)=>`<tr style="${x.status=='Cancel'?'opacity:.55':''}"><td>${i+1}</td><td><b>${e(x.destinasi)}</b></td><td>${e(x.periode)}</td><td>${e(x.airlines)}</td><td>${e(x.kategori)}</td><td>${badge(x.status)}${matTarget(x)?`<div><small style="color:var(--mute)">target ${matTarget(x)} pax (${+x.matPct}%)</small></div>`:''}</td><td>${n(x.blockingSeat)}</td><td><b>${n(x.actualSeat)}</b></td><td>${pc(pct(n(x.actualSeat),n(x.blockingSeat)))}</td><td>${e(x.tourLeader)}</td><td>${x.status=='Cancel'?'–':(nx=>nx?`<div style="font-size:.8rem;font-weight:600">${nx.l}</div><input type="date" data-tlx="${x.id}|${nx.k}" value="${nx.tgl}" title="Ubah tanggal untuk extend timelimit" style="padding:4px 6px;font-size:.85rem;width:140px"> ${hlab(diff(nx.tgl))}`:'<span style="color:var(--mute)">–</span>')(tlNext(x))}</td><td style="font-size:.85rem">${e(x.landOperator)}</td><td>${ed('groups',x.id)}${isSuper()?` <a data-gdel="${x.id}" style="color:var(--s-can)">Hapus</a>`:''}</td></tr>`),`<tr class="tot"><td colspan="6">TOTAL (tanpa cancel)</td><td>${bl}</td><td>${ac}</td><td>${pc(pct(ac,bl))}</td><td colspan="4"></td></tr>`);
  h+=`<h3>PUSH SELLING</h3>`+tb(['Destinasi','Tanggal','Airline','Status','Block','Actual','Terisi','Timelimit OP','Timelimit Doc','Catatan',''],rows('push').filter(ym).map(x=>`<tr><td><b>${e(x.destinasi)}</b>${x.urgent?' <span class="bdg" style="background:var(--s-can);color:#fff">URGENT</span>':''}</td><td>${e(x.tanggal)}</td><td>${e(x.airline)}</td><td>${badge(x.status)}</td><td>${n(x.blockSeat)}</td><td>${n(x.actualSeat)}</td><td>${pc(pct(n(x.actualSeat),n(x.blockSeat)))}</td><td>${x.tlOp?fdate(x.tlOp):'–'}</td><td>${x.tlDoc?fdate(x.tlDoc):'–'}</td><td style="font-size:.85rem">${e(x.catatan)}</td><td>${ed('push',x.id)}</td></tr>`));
  h+=`<h3>PRODUK RELEASE</h3>`+tb(['Status','Destinasi','Tanggal','CS','Kategori','Detail','Harga','Catatan',''],rows('release').filter(ym).map(x=>`<tr><td>${badge(x.status)}</td><td><b>${e(x.destinasi)}</b></td><td>${e(x.tanggal)}</td><td>${e(x.cs)}</td><td>${e(x.kategori)}</td><td>${e(x.detail)}</td><td>${n(x.harga)?rp(x.harga):e(x.harga)}</td><td>${e(x.catatan)}</td><td>${ed('release',x.id)}</td></tr>`))}
 else{const g=G.filter(x=>n(x.tahun)==RY&&x.status!='Cancel'),sm=f=>BL.map(b=>g.filter(x=>x.bulan==b&&f(x)).reduce((a,x)=>a+n(x.actualSeat),0)),L=sm(x=>x.kategori=='Leisure'),I=sm(x=>x.kategori=='Incentive'),O=sm(x=>x.kategori!='Leisure'&&x.kategori!='Incentive'),T=L.map((v,i)=>v+I[i]+O[i]),sum=a=>a.reduce((x,y)=>x+y,0);
  const ser=[['Leisure',L],['Incentive',I]];if(sum(O))ser.push(['Lainnya (Umroh / Ticket Only / tanpa kategori)',O]);
  h+=`<h3>GRAFIK PENJUALAN ${RY} (pax per bulan)</h3>`+yearChart(ser,['var(--acc)','var(--amb)','#8b919c']);
  h+=`<h3>REKAP PENJUALAN ${RY} (pax)</h3>`+tb(['Tipe',...BL.map(b=>b.slice(0,3)),'Total'],ser.map(([nm,a])=>`<tr><td><b>${nm.split(' (')[0]}</b></td>${a.map(v=>`<td>${v}</td>`).join('')}<td><b>${sum(a)}</b></td></tr>`),`<tr class="tot"><td>TOTAL</td>${T.map(v=>`<td>${v}</td>`).join('')}<td>${sum(T)}</td></tr>`);
  const D=[...new Set(g.map(x=>x.destinasi))].map(d=>[d,sm(x=>x.destinasi==d)]).sort((a,b)=>sum(b[1])-sum(a[1]));
  h+=`<h3>REKAP PER NEGARA / DESTINASI</h3>`+tb(['Destinasi',...BL.map(b=>b.slice(0,3)),'Total'],D.map(([d,a])=>`<tr><td><b>${e(d)}</b></td>${a.map(v=>`<td style="${v?'':'color:var(--mute)'}">${v}</td>`).join('')}<td><b>${sum(a)}</b></td></tr>`))}
 $('main').innerHTML=h;
 $('ry').onchange=x=>{RY=+x.target.value;render()};$('main').querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{RM=+b.dataset.rm;render()});
 $('main').querySelectorAll('[data-new]').forEach(b=>b.onclick=()=>form(SS(b.dataset.new),{tahun:RY,bulan:BL[RM],...(b.dataset.new=='groups'?{status:'Belum Materialized'}:{status:'Belum Materialized'})}));bindEd()}

// ================= REPORT AFTER TRIP =================
let RT='jalan',AY=0,AM=-1;
function afterTrip(){const now=new Date();if(!AY){AY=now.getFullYear();AM=now.getMonth()}
 const tabs=`<div class="tabs"><button data-rt="jalan" class="${RT=='jalan'?'pri':''}">Report Grup Jalan (bulanan)</button><button data-rt="nilai" class="${RT=='nilai'?'pri':''}">Penilaian TL & LO</button></div>`;
 if(RT=='nilai'){mod(SS('review'));$('main').querySelector('h2').textContent='Report After Trip — Penilaian TL & LO';$('main').querySelector('header').insertAdjacentHTML('afterend',tabs)}
 else{const g=rows('groups').filter(inMonth(AY,AM)).filter(x=>x.status!='Cancel'),e=v=>esc(v??'');
  $('main').innerHTML=`<header><div><h2>Report After Trip</h2><small>Report grup jalan per bulan + penilaian TL & LO</small></div><div style="display:flex;gap:6px">${ymsel(AY,AM,'j')}</div></header>${tabs}<h3>REPORT GROUP JALAN — ${BL[AM].toUpperCase()} ${AY}</h3>`+
  tb(['Destinasi','Tour Leader','Handling','Land Operator','Video','Report Tour','Report LO & details',''],g.map(x=>`<tr><td><b>${e(x.destinasi)}</b><br><small>${e(x.periode)}</small></td><td>${e(x.tourLeader)}</td><td>${e(x.handling)}</td><td>${e(x.landOperator)}</td><td>${e(x.reportVideo)}</td><td>${e(x.reportTour)}</td><td style="font-size:.85rem;min-width:320px;white-space:pre-line">${x.loReport?'<b>LO:</b> '+e(x.loReport)+'\n':''}${e(x.details)}</td><td><a data-ed="groups|${x.id}">Isi/Ubah</a></td></tr>`));
  $('jy').onchange=v=>{AY=+v.target.value;render()};$('jm').onchange=v=>{AM=+v.target.value;render()};bindEd()}
 $('main').querySelectorAll('[data-rt]').forEach(b=>b.onclick=()=>{RT=b.dataset.rt;q='';render()})}

// ================= OUTPUT =================
const stars=v=>v?'★'.repeat(+v)+'☆'.repeat(5-v):'–';
const card=(t,s,p,m)=>`<div class="p"><h3 style="margin:0 0 4px">${esc(t)}</h3><div style="color:var(--amb);font-size:1.3rem">${stars(s)}</div><p><b style="color:var(--s-mat)">＋ Plus:</b> ${esc(p||'-')}</p><p><b style="color:var(--s-can)">－ Minus:</b> ${esc(m||'-')}</p></div>`;
const CK=[['cekOps','Operation'],['cekRizal','Rizal'],['cekYun','Ka Yun']];
function outGroup(){gpick('Report per Grup','Hasil akhir grup: info, review TL & LO, penawaran & invoice',(g,el)=>{const rv=rows('review').filter(r=>r.grupId==g.id),fl=rows('files').filter(r=>r.grupId==g.id);
 el.innerHTML=`<div class="kpi">${[['Status',badge(g.status)],['Seat',n(g.actualSeat)+'/'+n(g.blockingSeat)],['Kategori',esc(g.kategori||'–')],['Airline',esc(g.airlines||'–')],['Visa',esc(g.visa||'–')],['Perl. & Dok',pbadge(pdStat(g).st)]].map(k=>`<div><small>${k[0]}</small><b style="font-size:1.1rem">${k[1]}</b></div>`).join('')}</div>`+
 (rv.length?rv.map(r=>`<div class="grid">${card('Tour Leader: '+(r.tourLeader||'-'),r.skorTL,r.plusTL,r.minusTL)}${card('Land Operator: '+(r.landOperator||'-'),r.skorLO,r.plusLO,r.minusLO)}</div><div class="note"><b>Hotel:</b> ${esc(r.hotel||'-')} · <b>Makan:</b> ${esc(r.makan||'-')} · <b>Bus:</b> ${esc(r.bus||'-')} · <b>Guide:</b> ${esc(r.guide||'-')}<br><b>Masukan:</b> ${esc(r.masukan||'-')}</div>`).join(''):'<div class="note">Belum ada penilaian TL & LO untuk grup ini. Isi di REPORT → Report After Trip → Penilaian TL & LO.</div>')+
 `<h3>Penawaran & invoice</h3>`+(fl.length?tb(['Jenis','LA','No.','Nominal',...CK.map(c=>'Cek '+c[1])],fl.map(f=>`<tr><td>${esc(f.jenis)}</td><td>${esc(f.landOperator)}</td><td>${esc(f.noInvoice)}</td><td>${rp(f.nominal)}</td>${CK.map(c=>`<td>${f[c[0]]?'✅':'⬜'}</td>`).join('')}</tr>`)):'<p>–</p>')})}
function agg(t,k,sk,pk,mk){const m={};rows('review').forEach(r=>{const nm=r[k]||'(kosong)';(m[nm]=m[nm]||[]).push(r)});const li=(a,f)=>a.filter(r=>r[f]).map(r=>`<li>${esc(r[f])} <small style="color:var(--mute)">(${esc(glab(gById(r.grupId)))})</small></li>`).join('')||'<li>–</li>';
 $('main').innerHTML=`<header><div><h2>${t}</h2><small>Rekap otomatis dari semua penilaian di Report After Trip</small></div></header>`+(Object.entries(m).map(([nm,a])=>{const sc=a.filter(r=>+r[sk]),avg=sc.length?sc.reduce((s,r)=>s+ +r[sk],0)/sc.length:0;return`<div class="p"><header style="margin:0"><h3 style="margin:0">${esc(nm)}</h3><span style="color:var(--amb);font-weight:800">${stars(Math.round(avg))} ${avg?avg.toFixed(1):''} · ${a.length} grup</span></header><div class="grid"><div><b style="color:var(--s-mat)">＋ Plus</b><ul>${li(a,pk)}</ul></div><div><b style="color:var(--s-can)">－ Minus</b><ul>${li(a,mk)}</ul></div></div></div>`}).join('')||'<p>Belum ada data.</p>')}

// ================= MASTER DATA =================
let MT='destinasi';
const isCustom=k=>/^(vc|mc)_/.test(k);
const FLC=['product','productHighlight'];
function usage(m,v){let n=MK[m][1].reduce((a,[c,k])=>a+rows(c).filter(r=>r[k]==v).length,0);
 if(m=='airline')FLC.forEach(c=>rows(c).forEach(r=>(Array.isArray(r.flights)?r.flights:[]).forEach(f=>{if(f&&f.airline==v)n++})));
 if(m=='landOperator')rows('product').forEach(r=>{const c=r.qt&&r.qt.cols;if(Array.isArray(c))c.forEach(x=>{if(x==v)n++})});
 if(m=='perlengkapan')Object.values(DB.perl||{}).forEach(o=>{if(o&&o[v])n++});
 if(m=='dokumen')Object.values(DB.manifest||{}).forEach(M=>(M||[]).forEach(p=>{if(p&&p.dok&&p.dok[v])n++}));
 return n}
function renameMaster(m,from,to){to=MORD.has(m)?String(to).trim():up(to);if(!to||to==from)return;const L=DB.master[m];
 MK[m][1].forEach(([c,k])=>rows(c).forEach(r=>{if(r[k]==from)r[k]=to}));
 if(m=='airline')FLC.forEach(c=>rows(c).forEach(r=>(Array.isArray(r.flights)?r.flights:[]).forEach(f=>{if(f&&f.airline==from)f.airline=to})));
 if(m=='landOperator')rows('product').forEach(r=>{const c=r.qt&&r.qt.cols;if(!Array.isArray(c)||!c.includes(from))return;const keep=r.aprHash&&qhash(r.qt)==r.aprHash;r.qt.cols=c.map(x=>x==from?to:x);if(keep)r.aprHash=qhash(r.qt)});
 if(m=='perlengkapan')Object.values(DB.perl).forEach(o=>{if(from in o){o[to]=o[to]||o[from];delete o[from]}});
 if(m=='dokumen')Object.values(DB.manifest).forEach(M=>M.forEach(p=>{if(p.dok&&from in p.dok){p.dok[to]=p.dok[to]||p.dok[from];delete p.dok[from]}}));
 DB.master[m]=[...new Set(L.map(x=>x==from?to:x))];if(!MORD.has(m))DB.master[m].sort()}
function master(){const L=DB.master[MT]||[],ord=MORD.has(MT);
 $('main').innerHTML=`<header><div><h2>Master Data</h2><small>Sumber pilihan dropdown di semua form · ganti nama otomatis memperbarui semua data</small></div></header><div class="tabs">${Object.entries(MK).map(([k,[l]])=>`<button data-mt="${k}" class="${k==MT?'pri':''}">${l} (${(DB.master[k]||[]).length})</button>`).join('')}<button id="mnewlist" style="border-style:dashed">+ Tambah daftar</button></div>
 <div class="note">${MTXT.has(MT)?'Satu baris = satu poin. Baris ini otomatis tercetak di Itinerary (isi awalnya contoh, silakan sesuaikan dengan ketentuan WHI). Urutan sesuai urutan tambah.':MT.startsWith('mc_')?'Daftar tambahan buatan sendiri (satu baris = satu item). Saat ini belum tersambung ke form mana pun; kabari kalau mau dipakai sebagai pilihan di form tertentu.':ord?'Item ini dipakai sebagai ceklis di menu Checklist Syarat Visa.':'Tip: gabungkan nama ganda (mis. "UST SURYA" dan "USTADZ SURYA") dengan <b>Ganti nama</b> salah satunya menjadi nama yang lain.'}</div>
 <div style="display:flex;gap:8px;max-width:760px;margin-bottom:12px;align-items:flex-start">${MTXT.has(MT)?`<textarea id="mnew" rows="4" style="flex:1" placeholder="Satu syarat per baris. Enter = baris berikutnya. Awali dengan - untuk sub-baris, mis.:&#10;Mengisi form berikut:&#10;- Nama&#10;- Alamat rumah&#10;Lalu klik Tambah (atau Ctrl+Enter)."></textarea>`:`<input id="mnew" placeholder="${'Tambah '+MK[MT][0].toLowerCase()+' baru'}">`}<button class="pri" id="madd">Tambah</button></div>`+
 tb(['Nama','Dipakai di data',''],L.map((v,i)=>`<tr><td>${MTXT.has(MT)&&isKid(v)?`<span style="padding-left:22px;font-weight:600">↳ ${esc(String(v).slice(2))}</span>`:`<b>${esc(v)}</b>`}</td><td>${usage(MT,v)}</td><td class="act"><a data-rn="${i}">${MTXT.has(MT)?'Ubah / pecah per baris':'Ganti nama'}</a><a data-rm="${i}" style="color:var(--s-can)">Hapus dari daftar</a></td></tr>`));
 $('main').querySelectorAll('[data-mt]').forEach(b=>b.onclick=()=>{MT=b.dataset.mt;render()});
 $('mnewlist').onclick=()=>{$('modal').innerHTML=`<div class="modal"><div class="box" style="max-width:460px"><h3>Tambah daftar master</h3><label>Jenis daftar</label><select id="clk"><option value="visa">Syarat Visa baru (muncul di pilihan visa Itinerary dan Checklist Syarat Visa)</option><option value="daftar">Daftar lain (satu baris = satu item)</option></select><label style="margin-top:10px">Nama</label><input id="cln" placeholder="mis. JEPANG / E-VISA INDIA"><div class="btns"><button id="no">Batal</button><button class="pri" id="ya">Tambah</button></div></div></div>`;$('no').onclick=()=>$('modal').innerHTML='';$('ya').onclick=()=>{const kind=$('clk').value,lab=up($('cln').value.trim());if(!lab){toast('Isi nama daftar',1);return}const key=(kind=='visa'?'vc_':'mc_')+cSlug(lab);if(MK[key]||(kind=='visa'&&VISAT.some(v=>v[0]==lab))){toast('Nama itu sudah ada',1);return}(DB.master.customList=DB.master.customList||[]).push(kind+'|'+lab);applyCustom(DB);DB.master[key]=[];MT=key;$('modal').innerHTML='';save();toast('Daftar ditambahkan');render()}};
 if(isCustom(MT))$('main').insertAdjacentHTML('beforeend',`<p><button id="mdl" style="color:var(--s-can)">Hapus daftar ini</button></p>`),$('mdl').onclick=()=>{const def=(DB.master.customList||[]).find(x=>(x.startsWith('visa|')?'vc_':'mc_')+cSlug(x.slice(x.indexOf('|')+1))==MT);if(!def)return;const lab=def.slice(def.indexOf('|')+1),u=def.startsWith('visa|')?rows('productHighlight').filter(r=>r.visaJenis==lab).length:0;if(u){toast(`Tidak bisa dihapus: dipakai di ${u} itinerary`,1);return}confirmBox(`Hapus daftar "${lab}" beserta isinya?`,'Hapus',()=>{DB.master.customList=DB.master.customList.filter(x=>x!=def);dropCustom(def);MT='destinasi';save();render()})};
 $('madd').onclick=()=>{const v=$('mnew').value;if(!v.trim())return;if(MTXT.has(MT)){const Ls=v.split(/\r?\n/).map(normLine).filter(Boolean);(DB.master[MT]=DB.master[MT]||[]).push(...Ls);toast(Ls.length+' baris ditambahkan')}else addMaster(MT,ord?v.trim():up(v));if(ord){DB.master[MT]=[...new Set(DB.master[MT])]}save();render()};
 $('mnew').onkeydown=e=>{if(e.key=='Enter'&&(!MTXT.has(MT)||e.ctrlKey||e.metaKey)){e.preventDefault();$('madd').click()}};
 $('main').querySelectorAll('[data-rn]').forEach(a=>a.onclick=()=>{const from=L[a.dataset.rn];if(MTXT.has(MT)){const idx=+a.dataset.rn,pre=(String(from).match(/\s\d{1,2}\s*\.\s/g)||[]).length>=2?String(from).split(/\s+(?=\d{1,2}\s*\.\s)/).map((p,i)=>i?'- '+p.replace(/^\d{1,2}\s*\.\s*/,''):p).join('\n'):String(from);$('modal').innerHTML=`<div class="modal"><div class="box" style="max-width:720px"><h3>Ubah / pecah per baris</h3><div class="note">Satu baris = satu syarat. Awali baris dengan <b>-</b> untuk membuatnya sub-baris (tampil bernomor 1, 2, 3 di bawah baris induknya). Isi yang bernomor di tengah kalimat sudah dipecah otomatis; rapikan seperlunya. Kosongkan semua untuk membatalkan.</div><textarea id="mtx" rows="10" style="width:100%">${esc(pre)}</textarea><div class="btns"><button id="no">Batal</button><button class="pri" id="ya">Simpan</button></div></div></div>`;$('no').onclick=()=>$('modal').innerHTML='';$('ya').onclick=()=>{const Ls=$('mtx').value.split(/\r?\n/).map(normLine).filter(Boolean);if(!Ls.length){$('modal').innerHTML='';return}DB.master[MT].splice(idx,1,...Ls);$('modal').innerHTML='';save();toast('Disimpan ('+Ls.length+' baris)');render()};return}const to=prompt('Ganti nama "'+from+'" menjadi:',from);if(to!=null){renameMaster(MT,from,to);save();toast('Nama diperbarui di semua data ✓');render()}});
 $('main').querySelectorAll('[data-rm]').forEach(a=>a.onclick=()=>{const v=L[a.dataset.rm],u=usage(MT,v);if(u){toast(`Tidak bisa dihapus: "${v}" sudah dipakai di ${u} data. Ganti nama atau ubah datanya dulu.`,1);return}confirmBox(`Hapus "${v}" dari daftar pilihan?`,'Hapus',()=>{if(usage(MT,v)){toast('Tidak bisa dihapus: baru saja dipakai di data lain',1);return}DB.master[MT]=(DB.master[MT]||[]).filter(x=>x!=v);save();render()})})}

// ================= KELOLA USER / LOG / IMPOR-EKSPOR (Super Admin) =================
const fts=ms=>{if(!ms)return'–';const d=new Date(ms);return d.getDate()+' '+BL[d.getMonth()].slice(0,3)+' '+d.getFullYear()+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
async function users(){$('main').innerHTML='<header><div><h2>Kelola User</h2><small>Hanya email yang terdaftar di sini yang bisa masuk</small></div></header><p>Memuat…</p>';
 let L;try{L=await FBX.listUsers()}catch(e){$('main').innerHTML='<div class="note">Gagal memuat: '+esc(e.message)+'</div>';return}
 L.sort((a,b)=>a.email.localeCompare(b.email));
 const ROOT=FBX.rootEmail.toLowerCase(),rootRow=`<tr><td><b>${esc(FBX.rootEmail)}</b></td><td>Amanda</td><td>Super Admin <small>(utama)</small></td><td><span class="bdg" style="background:var(--s-mat);color:#fff">Aktif</span></td><td class="act"><small>Tidak bisa diubah</small></td></tr>`;
 $('main').innerHTML=`<header><div><h2>Kelola User</h2><small>Hanya email yang terdaftar di sini yang bisa masuk</small></div></header>
 <div class="note"><b>Cara menambah:</b> isi email, nama, dan role, lalu klik <b>Tambah user</b>. Semua user masuk lewat <b>Google</b>: orangnya cukup klik <b>Masuk dengan Google</b> di halaman login memakai akun Gmail yang didaftarkan di sini.<br>Super Admin utama: <b>${esc(FBX.rootEmail)}</b> (selalu punya akses penuh).</div>
 <form id="uf" class="grid" style="margin-bottom:16px;align-items:end"><label>Email<input name="email" type="email" required placeholder="nama@email.com"></label><label>Nama<input name="name" required></label><label>Role<select name="role"><option value="staff">Staff</option><option value="owner">Owner (approve quotation)</option><option value="super_admin">Super Admin</option></select></label><button class="pri">+ Tambah user</button></form>`+
 tb(['Email','Nama','Role','Status',''],[rootRow,...L.filter(u=>u.email!=ROOT).map(u=>`<tr><td><b>${esc(u.email)}</b></td><td>${esc(u.name||'')}</td><td><select data-role="${esc(u.email)}" style="min-width:140px"><option value="staff" ${u.role!='super_admin'&&u.role!='owner'?'selected':''}>Staff</option><option value="owner" ${u.role=='owner'?'selected':''}>Owner (approve quotation)</option><option value="super_admin" ${u.role=='super_admin'?'selected':''}>Super Admin</option></select></td><td>${u.active===false?'<span class="bdg" style="background:var(--s-can);color:#fff">Nonaktif</span>':'<span class="bdg" style="background:var(--s-mat);color:#fff">Aktif</span>'}</td><td class="act"><a data-tg="${esc(u.email)}">${u.active===false?'Aktifkan':'Nonaktifkan'}</a><a data-rm="${esc(u.email)}" style="color:var(--s-can)">Hapus</a></td></tr>`)]);
 const by=e=>L.find(u=>u.email==e);
 $('uf').onsubmit=async e=>{e.preventDefault();const f=e.target.elements,em=f.email.value.trim().toLowerCase(),btn=e.target.querySelector('button');btn.disabled=true;btn.textContent='Memproses…';
  try{await FBX.saveUser({email:em,name:f.name.value.trim(),role:f.role.value,active:true});
   toast('User ditambahkan ✓ — minta orangnya klik "Masuk dengan Google"');users()}
  catch(x){toast('Gagal: '+(x.code=='auth/invalid-email'?'format email tidak valid':x.message),1);users()}};
 $('main').querySelectorAll('[data-role]').forEach(s=>s.onchange=async()=>{try{await FBX.saveUser({...by(s.dataset.role),role:s.value});toast('Role diubah ✓');users()}catch(x){toast('Gagal: '+x.message,1)}});
 $('main').querySelectorAll('[data-tg]').forEach(a=>a.onclick=async()=>{const u=by(a.dataset.tg);try{await FBX.saveUser({...u,active:u.active===false});users()}catch(x){toast('Gagal: '+x.message,1)}});
 $('main').querySelectorAll('[data-rm]').forEach(a=>a.onclick=()=>confirmBox('Hapus user '+a.dataset.rm+'? Orang ini tidak bisa masuk lagi.','Hapus',async()=>{try{await FBX.removeUser(a.dataset.rm);users()}catch(x){toast('Gagal: '+x.message,1)}}))}
const LG={items:[],cur:null,done:false,f:{u:'',m:'',a:'',d1:'',d2:''}};
const ACT={create:['Tambah','var(--s-mat)'],update:['Ubah','var(--s-iss)'],delete:['Hapus','var(--s-can)'],login:['Login','#6b7280'],logout:['Logout','#6b7280'],user:['User','var(--acc)'],import:['Impor','var(--acc)']};
async function logs(more){if(!more){LG.items=[];LG.cur=null;LG.done=false}
 if(!LG.done){$('main').innerHTML='<header><div><h2>Log Aktivitas</h2></div></header><p>Memuat…</p>';try{const r=await FBX.loadLogs(LG.cur);LG.items.push(...r.items);LG.cur=r.cursor;if(r.items.length<300)LG.done=true}catch(e){$('main').innerHTML='<div class="note">Gagal memuat log: '+esc(e.message)+'</div>';return}}
 const f=LG.f,U=[...new Set(LG.items.map(x=>x.email))].sort(),M=[...new Set(LG.items.map(x=>x.menu).filter(Boolean))].sort();
 const R=LG.items.filter(x=>(!f.u||x.email==f.u)&&(!f.m||x.menu==f.m)&&(!f.a||x.action==f.a)&&(!f.d1||x.ts>=new Date(f.d1+'T00:00:00').getTime())&&(!f.d2||x.ts<=new Date(f.d2+'T23:59:59').getTime()));
 $('main').innerHTML=`<header><div><h2>Log Aktivitas</h2><small>Riwayat semua perubahan di sistem · hanya bisa dibaca, tidak bisa diubah atau dihapus siapa pun</small></div><button id="lr">↻ Muat ulang</button></header>
 <div class="grid" style="margin-bottom:12px"><label>User<select id="fu"><option value="">Semua</option>${U.map(x=>`<option ${x==f.u?'selected':''}>${esc(x)}</option>`).join('')}</select></label><label>Menu<select id="fm"><option value="">Semua</option>${M.map(x=>`<option ${x==f.m?'selected':''}>${esc(x)}</option>`).join('')}</select></label><label>Aksi<select id="fa"><option value="">Semua</option>${Object.entries(ACT).map(([k,v])=>`<option value="${k}" ${k==f.a?'selected':''}>${v[0]}</option>`).join('')}</select></label><label>Dari tanggal${dtIn('id="fd1"',f.d1,0)}</label><label>Sampai tanggal${dtIn('id="fd2"',f.d2,0)}</label></div>
 <p style="color:var(--mute);font-weight:700">${R.length} dari ${LG.items.length} catatan dimuat</p>`+
 tb(['Waktu','User','Aksi','Menu','Data','Perubahan'],R.map(x=>{const a=ACT[x.action]||[x.action,'#6b7280'];return`<tr><td style="white-space:nowrap">${fts(x.ts)}</td><td><b>${esc(x.name||x.email)}</b><br><small>${esc(x.email)}</small></td><td><span class="bdg" style="background:${a[1]};color:#fff">${a[0]}</span></td><td>${esc(x.menu||'')}</td><td>${esc(x.ref||'')}</td><td style="font-size:.85rem;min-width:260px">${(x.changes||[]).map(c=>`<div><b>${esc(c.f)}</b>${c.from!==undefined&&c.from!==''?': <s style="color:var(--mute)">'+esc(c.from)+'</s> → ':': '}${esc(c.to??'')}</div>`).join('')||esc(x.note||'')}</td></tr>`}))+(LG.done?'':'<p><button id="lm">Muat 300 lagi</button></p>');
 bindDates($('main'));
 [['fu','u'],['fm','m'],['fa','a'],['fd1','d1'],['fd2','d2']].forEach(([id,k])=>$(id).onchange=e=>{LG.f[k]=e.target.value;logs(true)});
 $('lr').onclick=()=>logs(false);if($('lm'))$('lm').onclick=()=>logs(true)}
function dataio(){$('main').innerHTML=`<header><div><h2>Impor / Ekspor Data</h2><small>Khusus Super Admin</small></div></header>
 <h3>Ekspor</h3><div class="note">Unduh salinan semua data (grup, push selling, release, quotation, manifest, dll.) sebagai file JSON untuk cadangan.</div><p><button class="pri" id="ex">⬇ Unduh cadangan (JSON)</button></p>
 <h3>Impor</h3><div class="note"><b>Dipakai sekali untuk memasukkan data awal.</b> Dokumen dengan ID yang sama akan <b>ditimpa</b>; dokumen lain tidak disentuh. Aktivitas ini dicatat di Log.</div>
 <p><input type="file" id="imf" accept="application/json" style="max-width:420px"></p><p><button class="pri" id="im">Impor ke database</button></p><div id="ims" style="font-weight:700"></div>`;
 $('ex').onclick=()=>FBX.exportJSON();
 $('im').onclick=async()=>{const f=$('imf').files[0];if(!f){toast('Pilih file JSON dulu',1);return}let o;try{o=JSON.parse(await f.text())}catch(e){toast('File bukan JSON yang valid',1);return}
  const n=ARR.reduce((a,c)=>a+(o[c]?.length||0),0);confirmBox(`Impor ${n} dokumen ke database? Dokumen dengan ID sama akan ditimpa.`,'Impor',async()=>{$('ims').textContent='Mengimpor…';try{const r=await FBX.importJSON(o,p=>$('ims').textContent='Mengimpor… '+p);$('ims').innerHTML='✅ Selesai: '+r+' dokumen diimpor.'}catch(e){$('ims').innerHTML='<span style="color:var(--s-can)">Gagal: '+esc(e.message)+'</span>'}})}}

// ================= START =================
const PAGES={dashboard:dash,perlStok,groups:monthRep,review:afterTrip,manifest,perlDok,outGroup,outTL:()=>agg('Tour Leader Report','tourLeader','skorTL','plusTL','minusTL'),outLO:()=>agg('Land Operator Report','landOperator','skorLO','plusLO','minusLO'),master,users,logs,dataio};
const MOB=()=>{try{return matchMedia('(max-width:700px)').matches}catch(e){return false}};
if(MOB())document.body.classList.add('hs');else try{if(localStorage.getItem('whi-hs')==='1')document.body.classList.add('hs')}catch(e){}
$('navtg').onclick=()=>{const h=document.body.classList.toggle('hs');if(!MOB())try{localStorage.setItem('whi-hs',h?'1':'0')}catch(e){}};
$('main').addEventListener('click',()=>{if(MOB())document.body.classList.add('hs')},true);
/* tabel baca-saja jadi kartu di HP: beri label kolom pada tiap sel */
function cardTbl(root){(root||document).querySelectorAll('.tbl>table').forEach(tb=>{if(tb.dataset.cd)return;const th=[...tb.querySelectorAll('thead th')];if(!th.length||tb.querySelector('tbody input,tbody select,tbody textarea'))return;
 tb.dataset.cd='1';tb.classList.add('cd');tb.parentElement.classList.add('cdw');const L=th.map(x=>x.textContent.trim());
 tb.querySelectorAll('tbody tr').forEach(tr=>{let i=0;[...tr.children].forEach(td=>{if(td.colSpan>1){td.setAttribute('data-label','');i+=td.colSpan;return}td.setAttribute('data-label',td.classList.contains('act')?'':(L[i]||''));i++})})})}
try{const mo=new MutationObserver(()=>{if(MOB())cardTbl($('main'))});mo.observe($('main'),{childList:true,subtree:true});
 const mo2=new MutationObserver(()=>{if(MOB())cardTbl($('modal'))});mo2.observe($('modal'),{childList:true,subtree:true})}catch(e){}
window.APP={DB,ARR,get ME(){return ME},setMe(m){ME=m},sort:sortCol,label:logLabel,flabel:fieldLabel,fvalue:fieldValue,menu:COLMENU,
 start(){ensure(DB);ARR.forEach(sortCol);started=true;fixRemarks();syncMat();save();backfillKode();render()},
 refresh(){if(!started)return;backfillKode();if(syncTL()|syncPax()|syncMat()|syncHand()|fixRemarks())save();if(QCUR&&rows('product').includes(QCUR.p))quot(QCUR.s,QCUR.p);else{if(QCUR)toast('Data quotation ini sudah dihapus oleh user lain',1);render()}},busyUI(){const a=document.activeElement;return $('modal').innerHTML!==''||(a&&/^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName))},
 setSync(t){SYNC=t;const e=$('syncst');if(e)e.textContent=t}};
