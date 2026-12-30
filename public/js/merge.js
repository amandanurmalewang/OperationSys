// Penggabungan tiga arah: base = keadaan terakhir di server yang diketahui, mine = data di layar, theirs = data server terbaru.
// Perubahan kedua pihak dipertahankan. Kalau isian yang sama persis diubah keduanya, yang dipakai adalah mine.
const J=v=>JSON.stringify(v===undefined?null:v);
export const same=(a,b)=>a===b||J(a)===J(b);
const obj=v=>v!==null&&typeof v=='object'&&!Array.isArray(v);
const copy=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v));

// Pasangkan baris base dengan baris side. at[i] = indeks pasangan base[i] (-1 = dihapus), ins[i] = baris baru sebelum base[i].
function align(base,side){const n=base.length,m=side.length,A=base.map(J),B=side.map(J);
  const L=Array.from({length:n+1},()=>new Uint16Array(m+1));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=A[i]===B[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  const at=Array(n).fill(-1),ins=Array.from({length:n+1},()=>[]);let i=0,j=0,gi=0,gj=0;
  const gap=(ei,ej)=>{while(gi<ei&&gj<ej)at[gi++]=gj++;while(gj<ej)ins[ei].push(gj++)}; // baris di celah yang sama = baris yang diubah
  while(i<n&&j<m){if(A[i]===B[j]){gap(i,j);at[i]=j;i++;j++;gi=i;gj=j}else if(L[i+1][j]>=L[i][j+1])i++;else j++}
  gap(n,m);return{at,ins}}

function rowsMerge(base,mine,theirs){const a=align(base,mine),b=align(base,theirs),out=[];
  for(let i=0;i<=base.length;i++){b.ins[i].forEach(k=>out.push(copy(theirs[k])));a.ins[i].forEach(k=>out.push(mine[k]));
    if(i==base.length)break;const x=a.at[i],y=b.at[i];
    if(x<0&&y<0)continue;
    if(x<0){if(!same(base[i],theirs[y]))out.push(copy(theirs[y]));continue}   // dihapus di sini, tapi diubah orang lain: jangan hilang
    if(y<0){if(!same(base[i],mine[x]))out.push(mine[x]);continue}
    out.push(merge3(base[i],mine[x],theirs[y]))}
  return out}

// Mengubah mine di tempat bila berupa objek/array (referensi yang dipegang layar tetap berlaku) dan mengembalikan hasilnya.
export function merge3(base,mine,theirs){
  if(same(mine,theirs)||same(base,theirs))return mine;
  if(Array.isArray(mine)&&Array.isArray(theirs)){const b=Array.isArray(base)?base:[];let r;
    if(same(b,mine))r=copy(theirs);
    else if([...b,...mine,...theirs].some(x=>!obj(x))){const add=mine.filter(x=>!b.includes(x)&&!theirs.includes(x)),del=b.filter(x=>!mine.includes(x));r=[...theirs.filter(x=>!del.includes(x)),...add]}
    else r=rowsMerge(b,mine,theirs);
    mine.splice(0,mine.length,...r);return mine}
  if(obj(mine)&&obj(theirs)){const b=obj(base)?base:{};
    new Set([...Object.keys(b),...Object.keys(theirs)]).forEach(k=>{
      if(same(b[k],theirs[k])&&(k in b)==(k in theirs))return;
      if(!(k in theirs)){if(same(b[k],mine[k]))delete mine[k];return}
      if(!(k in mine)){if(!(k in b))mine[k]=copy(theirs[k]);return}
      mine[k]=merge3(b[k],mine[k],theirs[k])});
    return mine}
  return same(base,mine)?copy(theirs):mine}

// Untuk dokumen biasa: digabung per kolom, isi satu kolom (mis. perhitungan quotation) tidak pernah dicampur.
export function mergeFields(base,mine,theirs){
  new Set([...Object.keys(base),...Object.keys(theirs)]).forEach(k=>{if(same(base[k],theirs[k])||!same(base[k],mine[k]))return;
    if(k in theirs)mine[k]=copy(theirs[k]);else delete mine[k]});
  return mine}
