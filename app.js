{
/* ========== util & state ========== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const V=$('#view');
const C=['#ef5246','#6f9cf2','#e9b949','#3fcf8c','#c084fc','#2dd4bf'];
const GRUP=['Muskuloskeletal','Saraf','Kardiovaskular','Respirasi','Pencernaan','Urogenital','Indera'];
const P={};ATLAS.forEach(p=>P[p.id]=p);
const TOTAL=ATLAS.reduce((a,p)=>a+p.pins.length,0);
const babOf=id=>MATERI.findIndex(b=>(b.fig||[]).includes(id));
const KEY='anatomi-ringkas-v2';
let S={xp:0,day:'',streak:0,dday:'',dx:0,seen:{},read:[],lat:0,qn:0,qok:0,iq:0,iok:0,last:null};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
if(!S.v3){S.read=[];S.v3=1}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const dstr=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const today=()=>dstr(new Date());
const yday=()=>{const d=new Date();d.setDate(d.getDate()-1);return dstr(d)};
const LV=300;
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const seenN=()=>Object.values(S.seen).reduce((a,x)=>a+x.length,0);
let tt;const toast=m=>{const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),1500)};
function addXp(n,msg){
 const t=today();
 if(S.day!==t){S.streak=S.day===yday()?S.streak+1:1;S.day=t}
 if(S.dday!==t){S.dday=t;S.dx=0}
 const l0=Math.floor(S.xp/LV);S.xp+=n;S.dx+=n;save();hud();
 if(Math.floor(S.xp/LV)>l0)toast('Naik ke Level '+(Math.floor(S.xp/LV)+1)+'!');else if(msg)toast(msg);
}
function hud(){
 const lv=Math.floor(S.xp/LV)+1;
 $('#sLv').textContent='Level '+lv;$('#sBar').style.width=(S.xp%LV)/LV*100+'%';
 $('#sXp').textContent=S.xp+' XP · '+(LV-S.xp%LV)+' XP lagi';$('#tXp').textContent='Lv '+lv+' · '+S.xp+' XP';
}
const img=id=>`img/${id}.webp`;
const ar=id=>{const d=DIMS[id]||[1,1];return d[0]/d[1]};
function markSeen(id,i){S.seen[id]=S.seen[id]||[];if(!S.seen[id].includes(i)){S.seen[id].push(i);addXp(2);return true}return false}
const go=h=>{if(location.hash==='#'+h)route();else location.hash='#'+h;scrollTo(0,0)};
/* gambar kecil dengan satu pin */
function crop(id,i,h=250){
 const [x,y]=P[id].pins[i];
 return `<div class="crop" style="height:${h}px"><div class="wrap" style="height:100%;aspect-ratio:${ar(id)};max-width:100%"><img src="${img(id)}" alt="" style="position:static;width:100%;height:100%;object-fit:contain"><span class="pin on" style="left:${x}%;top:${y}%">?</span></div></div>`;
}

/* ========== beranda ========== */
const SYSCARD=[['Tulang','p-rangka','skeletal','#e8dcc0','Kerangka, tengkorak, vertebra'],['Otot','p-otot','muscular','#d06a5b','600+ otot, origo-insersio'],['Organ dalam','p-cerna','visceral','#e08a6a','Cerna, napas, kemih'],['Otak & saraf','otak','nervous','#f2c94c','Otak, saraf kranial, pleksus'],['Jantung & pembuluh','jantung','cardio','#e0584b','Jantung, aorta, vena kava'],['Indera','telinga','nervous','#7fb7e6','Mata, telinga, lidah'],['Limfoid & endokrin','limpa','lymph','#9b8ad6','Limpa, timus, KGB, tiroid']];
function beranda(){
 const h=new Date().getHours(),sap=h<11?'Selamat pagi':h<15?'Selamat siang':h<19?'Selamat sore':'Selamat malam';
 const dx=S.dday===today()?S.dx:0,pc=Math.min(100,Math.round(dx/TGT()*100));
 const nB=Math.max(0,MATERI.findIndex((_,i)=>!S.read.includes(i))),lb=S.last&&S.last.t==='b'?S.last.n:nB,B=MATERI[lb]||MATERI[0];
 const o3=ORG3D.find(o=>o[6].includes(B.id)&&o[3]!=='_')||ORG3D[0];
 const due=revDue().length,k3=(S.s3||[]).length;
 V.innerHTML=`<section class="dash">
 <span class="eyebrow">${sap} 👋</span>
 <h1 class="serif">Siap belajar anatomi hari ini?</h1>
 <p class="mut">${k3} dari 2.300+ struktur 3D sudah kamu kenali. Sedikit demi sedikit, tapi rutin.</p>
 <div class="contc">
  <div class="cct"><span class="chip acc">LANJUTKAN</span><h2 class="serif">${B.t}</h2><p class="mut sm">${B.s}</p>
   <div class="row"><button class="btn" data-go="bab-${lb+1}">▶ Lanjut belajar</button><button class="btn g" data-og3="${o3[0]}">◆ Lihat 3D</button><button class="btn o" data-go="jalur">Jalur belajar</button></div></div>
  <div class="ccp"><img src="img3d/${SYSTH(B.id)}.webp" alt="" onerror="this.src='${img((B.fig||['rangka'])[0])}';this.style.background='#fff'"></div>
 </div>
 <div class="tiles">
  <div class="tile"><div class="ring" style="--p:${pc}"><span>${pc}%</span></div><div><small class="mut">Target harian</small><b>${dx}/${TGT()} XP</b><small class="mut">Tingkat ${Math.floor(S.xp/LV)+1}</small></div></div>
  <button class="tile" data-go="ulasan"><span class="ti" style="background:#3b82f6">↻</span><div><b>Ulasan</b><small class="mut">${due?due+' kartu jatuh tempo':'Tidak ada yang jatuh tempo'}</small></div></button>
  <div class="tile"><span class="ti" style="background:#22c55e">🔥</span><div><b>${S.streak||0} hari</b><small class="mut">Hari beruntun</small></div></div>
  <button class="tile" id="ujk"><span class="ti" style="background:#a855f7">⚡</span><div><b>Ujian kilat</b><small class="mut">10 soal acak</small></div></button>
 </div>
 <button class="banner" data-go="bedah"><span class="ti" style="background:#ef4444">🔪</span><div><b>Simulasi pembedahan 3D</b><small class="mut">Diseksi toraks, abdomen, kepala, leher, tungkai lapis demi lapis</small></div><span class="chip acc">Coba</span></button>
 <div class="sec-h"><h2 class="serif">Video cara kerja tubuh</h2><button class="btn g" data-go="video" data-vk="fisiologi">Semua video</button></div>
 <div class="vrow">${VIDEO.filter(v=>vj(v)==='fisiologi').map(vcard).join('')}</div>
 <div class="sec-h"><h2 class="serif">Video anatomi &amp; pembuluh darah</h2></div>
 <div class="vrow">${VIDEO.filter(v=>vj(v)!=='fisiologi').map(vcard).join('')}</div>
 <div class="sec-h"><h2 class="serif">Sistem tubuh</h2><button class="btn g" data-go="organ">Semua organ</button></div>
 <div class="syc">${SYSCARD.map(c=>`<button class="sy" data-og3="${c[1]}" style="--c:${c[3]}"><img src="img3d/${c[1]}.webp" alt="" loading="lazy" onerror="this.remove()"><b>${c[0]}</b><small>${c[4]}</small></button>`).join('')}</div>
 <div class="sec-h"><h2 class="serif">Cara belajar di sini</h2></div>
 <div class="how4">
  <button data-go="model"><span class="ti" style="background:#f0b43c;color:#1a1408">1</span><b>Pelajari</b><small class="mut">Putar model 3D HD, ketuk struktur, ikuti percabangan; baca bab bermindmap.</small></button>
  <button data-go="latin"><span class="ti" style="background:#3b82f6">2</span><b>Ketik</b><small class="mut">Hafal istilah Latin sambil mengetik dengan struktur yang disorot di 3D.</small></button>
  <button data-go="kuis"><span class="ti" style="background:#22c55e">3</span><b>Tanya</b><small class="mut">${KUIS.length} soal teori + kuis gambar + Uji 3D.</small></button>
  <button data-go="ulasan"><span class="ti" style="background:#a855f7">4</span><b>Ulang</b><small class="mut">Yang salah muncul lagi dengan jarak 1–30 hari.</small></button>
 </div></section>`;
 $$('[data-og3]').forEach(b=>b.onclick=()=>{POG=b.dataset.og3;go('organ')});
 $('#ujk').onclick=()=>{go('kuis');setTimeout(()=>kuisT(null),30)};
}
const SYSTH=id=>({term:'p-rangka',axial:'tengkorak','d-tengkorak':'tengkorak',apend:'p-rangka',artro:'lutut',otot1:'p-otot',otot2:'p-otot',ssp:'otak','d-otak':'otak',kranial:'otak',spinal:'otak',otonom:'otak',jsaraf:'otak',jantung:'jantung','d-jantung':'jantung','d-pembuluh':'jantung',vaskular:'jantung',limfe:'limpa',respi:'p-cerna','d-paru':'p-cerna',cerna:'p-cerna',urin:'p-cerna',repro:'p-cerna',endo:'limpa',indera:'telinga',integ:'p-otot',janin:'p-rangka'}[id]||'p-rangka');

/* ========== atlas ========== */
function atlasList(){
 V.innerHTML=`<div class="row" style="justify-content:space-between"><h1 style="margin:0">Atlas 2D</h1><button class="btn g" data-go="galeri">Galeri 400+ gambar</button></div><p class="mut">${ATLAS.length} ilustrasi asli dengan ${TOTAL} struktur berlabel. Ketuk plate, lalu ketuk nomor pada gambar.</p>
 <div class="tools">${['Semua',...GRUP].map((g,i)=>`<button class="tg ${i?'':'on'}" data-fg="${g}">${g}</button>`).join('')}</div>
 <div id="pls"></div>
 <details class="card" style="margin-top:28px"><summary style="cursor:pointer;font-weight:700">Sumber gambar</summary><p class="mut sm">Seluruh ilustrasi berlisensi terbuka. Pin, nomor, dan keterangan ditambahkan oleh aplikasi ini.</p><ul class="sm">${Object.values(SRC).map(s=>`<li>${s}</li>`).join('')}</ul></details>`;
 const draw=g=>{$('#pls').innerHTML=(g==='Semua'?GRUP:[g]).map(G=>`<div class="grp">${G}</div><div class="plates">${ATLAS.filter(p=>p.g===G).map(p=>{const n=(S.seen[p.id]||[]).length;return `<button class="pl" data-go="atlas-${p.id}"><img src="${img(p.id)}" alt="" loading="lazy"><b>${p.t}</b><small>${p.v} · ${p.pins.length} struktur</small><div class="pb"><i style="width:${n/p.pins.length*100}%"></i></div></button>`}).join('')}</div>`).join('')};
 draw('Semua');
 $$('[data-fg]').forEach(b=>b.onclick=()=>{$$('[data-fg]').forEach(x=>x.classList.toggle('on',x===b));draw(b.dataset.fg)});
}
let AV=null,PEND=null;
function plate(id){
 const p=P[id];S.last={t:'p',id};save();
 AV={id,i:-1,z:1,lab:false,hide:false,quiz:false,qi:-1,qa:false,qok:0,qn:0};
 const ps=ATLAS.filter(x=>x.g===p.g),k=ps.indexOf(p),bi=babOf(id);
 V.innerHTML=`<div class="row" style="justify-content:space-between;margin-bottom:6px"><button class="btn g" data-go="atlas">← Atlas</button><div class="row">${k>0?`<button class="ib" data-go="atlas-${ps[k-1].id}" aria-label="Plate sebelumnya">‹</button>`:''}${k<ps.length-1?`<button class="ib" data-go="atlas-${ps[k+1].id}" aria-label="Plate berikutnya">›</button>`:''}</div></div>
 <h1 style="margin:10px 0 2px">${p.t}</h1><p class="mut" style="margin:0">${p.g} · ${p.v} · ${p.pins.length} struktur</p>
 <div class="tools"><button class="tg" id="tLab">Tampilkan nama</button><button class="tg" id="tHide">Sembunyikan pin</button><button class="tg" id="tQuiz">Uji gambar</button>${bi>=0?`<button class="tg" data-go="bab-${bi+1}">Materi bab ${bi+1}</button>`:''}</div>
 <div class="seg pm3" role="tablist" aria-label="Mode tampilan"><button data-pm="2d" class="on">Gambar 2D</button><button data-pm="3d">Model 3D</button></div>
 <div class="viewer"><div><div id="p3" hidden><div id="p3n"></div>${orgViewerHTML()}</div><div class="stage"><div class="zbar"><button id="zi" aria-label="Perbesar">+</button><button id="zo" aria-label="Perkecil">−</button><button id="zr" aria-label="Ukuran awal" style="font-size:13px">1×</button></div>
 <div class="sc" id="sc"><div class="wrap hidelab" id="wrap"><img src="${img(id)}" alt="${p.t}, ${p.v}" draggable="false">${p.pins.map((q,i)=>`<button class="pin ${(S.seen[id]||[]).includes(i)?'seen':''}" data-pi="${i}" style="left:${q[0]}%;top:${q[1]}%" aria-label="Struktur ${i+1}">${i+1}<span class="lb">${q[2]}</span></button>`).join('')}</div></div></div>
 <p class="credit">Ilustrasi: ${SRC[p.src]}. Cubit dua jari atau tombol + untuk memperbesar.</p></div>
 <div class="info"><div class="card" id="inf"></div><div class="card" style="margin-top:12px;padding:8px"><div class="slist" id="sl">${p.pins.map((q,i)=>`<button data-si="${i}"><span class="n ${(S.seen[id]||[]).includes(i)?'seen':''}">${i+1}</span><span><b>${q[2]}</b><br><span class="mut sm">${q[3]}</span></span></button>`).join('')}</div></div></div></div>`;
 const sc=$('#sc'),wrap=$('#wrap');
 const fit=()=>{if(!AV||AV.id!==id)return;const W=sc.clientWidth,H=Math.min(innerHeight*.66,900);const base=innerWidth<700?W:Math.min(W,H*ar(id));wrap.style.width=base*AV.z+'px'};
 fit();new ResizeObserver(fit).observe(sc);
 const zoom=(nz,cx,cy)=>{nz=Math.max(1,Math.min(5,nz));const r=sc.getBoundingClientRect();cx=cx??r.width/2;cy=cy??r.height/2;const fx=(sc.scrollLeft+cx)/wrap.offsetWidth,fy=(sc.scrollTop+cy)/wrap.offsetHeight;AV.z=nz;fit();sc.scrollLeft=fx*wrap.offsetWidth-cx;sc.scrollTop=fy*wrap.offsetHeight-cy};
 $('#zi').onclick=()=>zoom(AV.z*1.5);$('#zo').onclick=()=>zoom(AV.z/1.5);$('#zr').onclick=()=>zoom(1);
 sc.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();const r=sc.getBoundingClientRect();zoom(AV.z*(e.deltaY<0?1.15:.87),e.clientX-r.left,e.clientY-r.top)}},{passive:false});
 const pts=new Map();let d0=0,z0=1;
 sc.addEventListener('touchstart',e=>{if(e.touches.length===2){const[a,b]=e.touches;d0=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);z0=AV.z}},{passive:true});
 sc.addEventListener('touchmove',e=>{if(e.touches.length===2&&d0){e.preventDefault();const[a,b]=e.touches;const d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);const r=sc.getBoundingClientRect();zoom(z0*d/d0,(a.clientX+b.clientX)/2-r.left,(a.clientY+b.clientY)/2-r.top)}},{passive:false});
 sc.addEventListener('touchend',()=>{d0=0},{passive:true});
 $('#tLab').onclick=e=>{AV.lab=!AV.lab;e.target.classList.toggle('on',AV.lab);wrap.classList.toggle('hidelab',!AV.lab)};
 $('#tHide').onclick=e=>{AV.hide=!AV.hide;e.target.classList.toggle('on',AV.hide);wrap.classList.toggle('hidepins',AV.hide)};
 $('#tQuiz').onclick=e=>{AV.quiz=!AV.quiz;e.target.classList.toggle('on',AV.quiz);wrap.classList.toggle('quizm',AV.quiz);$('#sl').parentElement.style.display=AV.quiz?'none':'';if(AV.quiz){AV.lab=false;$('#tLab').classList.remove('on');wrap.classList.add('hidelab');AV.qok=0;AV.qn=0;pquiz()}else{$$('.pin').forEach(b=>b.classList.remove('on'));info(-1)}};
 $$('.pm3 [data-pm]').forEach(b=>b.onclick=async()=>{const m3=b.dataset.pm==='3d';if(!!AV.m3===m3)return;AV.m3=m3;
  $$('.pm3 button').forEach(x=>x.classList.toggle('on',x===b));
  $('.stage').hidden=m3;$('.stage').nextElementSibling.hidden=m3;$('#p3').hidden=!m3;$('#sl').classList.toggle('m3on',m3);
  if(AV.quiz)$('#tQuiz').click();$('#tLab').hidden=m3;$('#tHide').hidden=m3;$('#tQuiz').hidden=m3;
  if(m3){const cf=(window.PLATE3D||{})[id]||['p-rangka'];$('#p3n').innerHTML=cf[1]?`<div class="note3">${cf[1]}</div>`:'';
   const fns=await Promise.all(p.pins.map(q=>pinRe(q[2])));$$('#sl [data-si]').forEach(x=>x.classList.toggle('no3',!fns[+x.dataset.si]));
   await mountOrg(cf[0]);if(AV&&AV.m3&&AV.i>=0)pin3d(AV.i)}
  else{if(OV){OV.dispose();OV=null}}});
 if(PEND!=null){const i=PEND;PEND=null;setTimeout(()=>sel(i,true),60)}else info(-1);
}
function info(i){
 const p=P[AV.id];
 if(i<0){$('#inf').innerHTML=`<span class="mut sm">${p.v}</span><h3 style="margin:6px 0">Ketuk nomor pada gambar</h3><p class="mut sm" style="margin:0">${(S.seen[AV.id]||[]).length} dari ${p.pins.length} struktur sudah kamu buka. Setiap struktur baru +2 XP.</p><div class="bar" style="margin-top:10px"><i style="width:${(S.seen[AV.id]||[]).length/p.pins.length*100}%;background:var(--ok)"></i></div>`;return}
 const q=p.pins[i];
 $('#inf').innerHTML=`<div class="row" style="justify-content:space-between"><span class="chip">No. ${i+1} / ${p.pins.length}</span><div class="row"><button class="ib" id="pv" aria-label="Sebelumnya">‹</button><button class="ib" id="nx" aria-label="Berikutnya">›</button></div></div>
 <p class="lat">${q[2]}</p><b>${q[3]}</b>${AV.m3?'<div id="p3x" style="margin-top:6px"></div>':''}<p style="margin:.6em 0 0">${q[4]==='—'?'<span class="mut">Lihat struktur di sekitarnya.</span>':q[4]}</p>`;
 $('#pv').onclick=()=>sel((i-1+p.pins.length)%p.pins.length,true);$('#nx').onclick=()=>sel((i+1)%p.pins.length,true);
}
function sel(i,scroll){
 if(!AV)return;if(AV.quiz)return;
 AV.i=i;$$('.pin').forEach(b=>b.classList.toggle('on',+b.dataset.pi===i));$$('#sl button').forEach(b=>b.classList.toggle('on',+b.dataset.si===i));
 if(markSeen(AV.id,i)){const b=$(`.pin[data-pi="${i}"]`);b&&b.classList.add('seen');const n=$(`#sl [data-si="${i}"] .n`);n&&n.classList.add('seen')}
 info(i);if(AV.m3)pin3d(i);
 if(scroll&&!AV.m3){const b=$(`.pin[data-pi="${i}"]`),sc=$('#sc');if(b&&sc){const r=sc.getBoundingClientRect(),br=b.getBoundingClientRect();if(br.left<r.left||br.right>r.right||br.top<r.top||br.bottom>r.bottom){sc.scrollLeft+=br.left-r.left-r.width/2;sc.scrollTop+=br.top-r.top-r.height/2}}const s=$(`#sl [data-si="${i}"]`);s&&s.scrollIntoView({block:'nearest'})}
}
function opts(id,i){
 const p=P[id],right=p.pins[i][2];
 let pool=p.pins.map(q=>q[2]).filter(n=>n!==right);
 if(pool.length<3)pool=pool.concat(ATLAS.filter(x=>x.g===p.g&&x.id!==id).flatMap(x=>x.pins.map(q=>q[2])).filter(n=>n!==right));
 return shuf([right,...shuf([...new Set(pool)]).slice(0,3)]);
}
function pquiz(){
 const p=P[AV.id];AV.qa=false;
 let i;do{i=Math.random()*p.pins.length|0}while(p.pins.length>1&&i===AV.qi);AV.qi=i;
 $$('.pin').forEach(b=>b.classList.toggle('on',+b.dataset.pi===i));
 const o=opts(AV.id,i);
 $('#inf').innerHTML=`<div class="row" style="justify-content:space-between"><span class="chip r">Uji gambar</span><span class="chip">Benar ${AV.qok}/${AV.qn}</span></div><h3 style="margin:10px 0 0">Struktur yang ditandai hitam adalah…</h3><div class="qopt">${o.map(t=>`<button class="op" data-o="${t.replace(/"/g,'&quot;')}">${t}</button>`).join('')}</div><div id="qx"></div>`;
 const b=$(`.pin[data-pi="${i}"]`),sc=$('#sc');if(b){const r=sc.getBoundingClientRect(),br=b.getBoundingClientRect();if(br.top<r.top||br.bottom>r.bottom)sc.scrollTop+=br.top-r.top-r.height/2}
 $$('#inf .op').forEach(btn=>btn.onclick=()=>{
  if(AV.qa)return;AV.qa=true;AV.qn++;S.iq++;const ok=btn.dataset.o===p.pins[i][2];
  $$('#inf .op').forEach(x=>{if(x.dataset.o===p.pins[i][2])x.classList.add('ok');else if(x===btn)x.classList.add('no')});
  if(ok){AV.qok++;S.iok++;addXp(5,'+5 XP')}else save();
  $('#qx').innerHTML=`<div class="ex"><b>${p.pins[i][2]}</b> — ${p.pins[i][3]}. ${p.pins[i][4]==='—'?'':p.pins[i][4]}</div><button class="btn" id="qn" style="margin-top:10px">Berikutnya</button>`;
  $('#qn').onclick=pquiz;
 });
}

/* ========== materi ========== */
const OSTH={};
function materiList(){
 let g='',h='';
 if(!OSTH._){OSTH._=1;figs().then(F=>{F.forEach(f=>{if(!OSTH[f.b])OSTH[f.b]='os/'+f.id+'.webp'});$$('.bab img[data-b]').forEach(im=>{const u=OSTH[im.dataset.b];u&&(im.src=u)})})}
 MATERI.forEach((b,i)=>{if(b.g!==g){h+=(g?'</div>':'')+`<div class="grp">${b.g}</div><div class="babs">`;g=b.g}
  h+=`<button class="bab ${S.read.includes(i)?'done':''}" data-go="bab-${i+1}"><img src="${b.fig&&b.fig[0]!=='rangka'?img(b.fig[0]):(OSTH[b.id]||img('rangka'))}" ${b.fig&&b.fig[0]!=='rangka'?'':`data-b="${b.id}"`} alt="" loading="lazy"><span><span class="n">BAB ${i+1}</span><br><b>${b.t}</b><br><span class="mut sm">${b.s}</span></span></button>`});
 V.innerHTML=`<h1>Materi teori</h1><p class="mut">${MATERI.length} bab dari dasar sampai klinis. Tiap bab punya mindmap, tabel, gambar atlas, poin penting, dan aplikasi untuk Kedokteran, Keperawatan, serta Kebidanan.</p><div class="bar" style="margin:10px 0 4px"><i style="width:${S.read.length/MATERI.length*100}%;background:var(--ok)"></i></div><span class="mut sm">${S.read.length}/${MATERI.length} bab selesai</span>${h}</div>`;
}
const tbl=([hd,rows])=>`<div class="tb scroll"><table class="${hd.length>2?'stack':''}"><thead><tr>${hd.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
function block(b){
 if(typeof b==='string')return `<p>${b}</p>`;
 if(b.t)return tbl(b.t);
 if(b.l)return `<ul>${b.l.map(x=>`<li>${x}</li>`).join('')}</ul>`;
 if(b.k)return `<div class="call"><b>Ingat:</b> ${b.k}</div>`;
 if(b.f&&P[b.f])return `<figure class="fig"><button data-go="atlas-${b.f}" aria-label="Buka ${P[b.f].t} di atlas"><img src="${img(b.f)}" alt="${P[b.f].t}" loading="lazy"></button><figcaption><span>${b.c||P[b.f].t}</span><button class="btn g" data-go="atlas-${b.f}" style="min-height:36px;padding:6px 12px;font-size:13px">Buka atlas</button></figcaption></figure>`;
 return '';
}
function bab(n){
 if(OV){OV.dispose();OV=null}
 const b=MATERI[n];if(!b)return materiList();const OL=ORG3D.filter(o=>o[6].includes(b.id)),VL=VIDEO.filter(v=>v[4].includes(b.id)).sort((x,y)=>x[4].indexOf(b.id)-y[4].indexOf(b.id));S.last={t:'b',n};save();
 const [r,br]=b.mm;
 V.innerHTML=`<div class="read"><div class="row" style="justify-content:space-between"><button class="btn g" data-go="materi">← Semua bab</button><span class="chip">${b.g}</span></div>
 <p class="mut" style="margin:16px 0 4px;font-weight:700">BAB ${n+1}</p><h1>${b.t}</h1><p class="intro">${b.intro}</p>
 <nav class="toc" aria-label="Isi bab"><a href="#m-mm">Mindmap</a>${VL.length?'<a href="#m-vid">Video</a>':''}${OL.length?'<a href="#m-3d">Model 3D</a>':''}${b.sec.map((s,i)=>`<a href="#m-${i}">${s[0]}</a>`).join('')}<a href="#m-kl">Klinis</a><a href="#m-pp">Poin penting</a><a href="#m-gal">Galeri</a></nav>
 ${VL.length?`<h2 id="m-vid">Video</h2><p class="mut sm" style="margin-top:-4px">Tonton anatominya, lanjut ke cara kerjanya, lalu baca materinya.</p><div class="vgrid">${VL.map(vcard).join('')}</div>`:''}
 <h2 id="m-mm">Mindmap</h2><div class="mm"><div class="root">${r}</div><div class="br">${br.map(([t,ls],j)=>`<div class="bx" style="--c:${C[j%C.length]}"><b>${t}</b><ul>${ls.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}</div></div>
 ${OL.length?`<h2 id="m-3d">Model 3D organ</h2><p class="mut sm" style="margin-top:-4px">Model HD tiap organ di bab ini. Ketuk nama organ, lalu putar, perbesar, dan ketuk bagiannya.</p><div class="o3chips">${orgChips(OL)}</div>${orgViewerHTML()}`:''}
 ${b.sec.map((s,i)=>`<h2 id="m-${i}">${s[0]}</h2>${s[1].map(block).join('')}`).join('')}
 <h2 id="m-kl">Aplikasi klinis per prodi</h2><div class="kl">${b.kl.map(([p,t])=>`<div class="card"><b>${p}</b>${t}</div>`).join('')}</div>
 <h2 id="m-pp">Poin penting</h2><div class="pp">${b.poin.map(x=>`<div>${x}</div>`).join('')}</div>
 <h2 id="m-gal">Galeri referensi</h2><p class="mut sm">Gambar berlabel (bahasa Inggris) dari OpenStax <i>Anatomy &amp; Physiology 2e</i>. Ketuk untuk memperbesar.</p><div class="gal" id="bgal"><span class="mut">Memuat…</span></div>
 <div class="row" style="margin-top:22px">${S.read.includes(n)?'<span class="chip" style="color:var(--ok)">✓ Bab selesai</span>':`<button class="btn" id="done">Tandai selesai · +40 XP</button>`}${KUIS.some(q=>q[0]===b.id)?`<button class="btn g" data-kb="${b.id}">Kuis bab ini</button>`:''}<button class="btn g" data-m3="${b.id}">Lihat di 3D</button>${n<MATERI.length-1?`<button class="btn o" data-go="bab-${n+2}">Bab ${n+2} →</button>`:''}</div></div>`;
 const d=$('#done');if(d)d.onclick=()=>{S.read.push(n);addXp(40,'+40 XP · bab selesai');bab(n)};
 if(OL.length)wireOrg();
 figs().then(F=>{const g=$('#bgal');if(!g)return;const L=F.filter(f=>f.b===(b.gal||b.id));g.innerHTML=L.length?L.map(galItem).join(''):'<span class="mut sm">Untuk bab regional, gunakan gambar dari bab sistem terkait dan model 3D.</span>'});
 $$('.toc a').forEach(a=>a.onclick=e=>{e.preventDefault();document.getElementById(a.getAttribute('href').slice(1)).scrollIntoView({behavior:'smooth'})});
}


/* ========== Organ 3D (viewer per organ) ========== */
let OV=null,POG=null;
const orgFn=o=>{const re=new RegExp(o[5]);return (n,g)=>re.test(n.replace(/\.([a-z]{0,2}\d{0,2}[lr]?)$/,'')+'|'+(g||[]).join('/'))};
const ORGCAT=()=>[...new Set(ORG3D.map(o=>o[3]))].filter(c=>c!=='_');
function orgChips(list){return list.map(o=>`<button class="ogc" data-og="${o[0]}">${o[1]}</button>`).join('')}
function orgViewerHTML(){return `<div class="v3w o3v" id="o3v" hidden><div class="prog" id="o3pg">Memuat…</div>
 <div class="v3o" style="left:10px;top:10px"><button data-ov="0,.08,1">Depan</button><button data-ov="1,.08,.01">Samping</button><button data-ov="0,1,.01">Atas</button><button data-ov="0,.08,-1">Belakang</button></div>
 <div class="v3o" style="right:10px;top:10px;flex-direction:column"><button id="o3r" aria-label="Pusatkan kembali">⟲</button><button id="o3c" title="Tampilkan struktur sekitar secara transparan">Konteks</button><button id="o3l" title="Titik penanda pada organ ini">Penanda</button><button id="o3f">Penuh</button></div></div>
 <div class="exp3" id="oexw" hidden><span>Sebar</span><input type="range" id="oex" min="0" max="100" value="0" aria-label="Sebar struktur"><span class="mut sm" id="oexv">0%</span></div>
 <div class="o3i" id="o3i"><span class="mut sm">👆 Pilih organ untuk membuka model 3D HD-nya. Putar dengan seret, perbesar dengan cubit, ketuk bagian mana pun untuk melihat namanya.</span></div>`}
function wireOrg(){
 $$('[data-og]').forEach(b=>b.onclick=()=>{mountOrg(b.dataset.og);const v=$('#o3v');v&&setTimeout(()=>v.scrollIntoView({behavior:'smooth',block:'center'}),60)});
}
async function mountOrg(id){
 const o=ORG3D.find(x=>x[0]===id);if(!o||!$('#o3v'))return;
 $$('[data-og]').forEach(b=>b.classList.toggle('on',b.dataset.og===id));
 const box=$('#o3v'),pg=$('#o3pg');box.hidden=false;pg.style.display='';pg.textContent='Memuat model 3D…';
 $('#o3i').innerHTML=`<div class="row" style="justify-content:space-between;align-items:baseline"><b style="font-size:17px">${o[1]}</b><i class="mut sm">${o[2]}</i></div><p class="mut sm" style="margin:4px 0 0">${o[7]}</p><div id="o3s"></div>`;
 await lat3();
 if(!OV){
  let mod;try{mod=await import('./viewer3d.js')}catch(e){pg.textContent='3D tidak dapat dimuat di perangkat ini.';return}
  if(!$('#o3v'))return;
  OV=mod.createViewer($('#o3v'),{quality:Q3D(),label:i=>i.lm?lmN(i.name):nmL(i.name),
   onSelect:inf=>window._o3Sel(inf)});
  window._o3Sel=async inf=>{const s=$('#o3s');if(!s)return;if(!inf){s.innerHTML='';return}const T=inf.lm?null:await tree3();const b=base3(inf.name);
    const L=inf.lm?lmN(inf.name):nmL(inf.name),E=inf.lm?inf.name:nm3(inf.name),X=inf.lm&&LX(inf.name);
    s.innerHTML=`<div class="o3p"><span class="chip" style="${inf.lm?'background:#ffd23a;color:#111':''}">${inf.lm?'● Penanda':(KAT3[inf.c]||'Struktur')}</span><b>${escA(L)}</b>${L!==E?`<span class="mut sm">${escA(E)}</span>`:''}${X?`<span class="sm"><b>Dilalui/isi:</b> ${escA(X[1])}</span>`:''}${inf.lm?'':deskHTML(b,inf.g)+treeHTML(b,T)}</div>`};
  lm3().then(L=>OV&&OV.setLandmarks(L));
  $('#o3r').onclick=()=>OV.reframe();
  $$('#o3v [data-ov]').forEach(b=>b.onclick=()=>OV.reframe(b.dataset.ov.split(',').map(Number)));
  $('#o3c').onclick=async e=>{const on=!OV.orgCtx;e.target.classList.toggle('on',on);
   if(on&&!OV.shown('skeletal')){pg.style.display='';pg.textContent='Memuat konteks tulang…';await OV.load('skeletal');pg.style.display='none'}
   OV.setCtx(on)};
  $('#o3l').onclick=e=>{OV.showLM(!OV.lmOn);e.target.classList.toggle('on',OV.lmOn)};
  $('#oex').oninput=e=>{OV.setExplode(e.target.value/100);$('#oexv').textContent=e.target.value+'%'};
  $('#o3f').onclick=()=>{const c=OV._cur;const oo=ORG3D.find(x=>x[0]===c);POG=c;PRE3D=oo?oo[4]:null;go('model')};
 }
 OV._cur=id;
 try{for(const sy of o[4]){await OV.load(sy,p=>{pg.textContent='Memuat '+Math.round(p*100)+'%'})}}catch(e){pg.textContent='Model gagal dimuat. Periksa koneksi lalu coba lagi.';return}
 if(OV._cur!==id||!$('#o3v'))return;
 pg.style.display='none';
 const ex=$('#oex');if(ex){ex.value=0;$('#oexv').textContent='0%';$('#oexw').hidden=false}OV.setExplode(0);
 const n=OV.organ(orgFn(o),$('#o3c').classList.contains('on'),(window.ORG3D_ONE||[]).includes(id),(window.ORG3D_NODEF||[]).includes(id));OV.resetExplodeCentre();
 if(!n)$('#o3s').innerHTML='<p class="mut sm">Struktur ini tidak tersedia di model 3D.</p>';
}
let TREEP=null;
const tree3=()=>TREEP||(TREEP=fetch('3d/tree.json').then(r=>r.json()).then(T=>{const C={};for(const[c,p] of Object.entries(T))(C[p]=C[p]||[]).push(c);for(const k in C)C[k].sort();return {P:T,C}}).catch(()=>({P:{},C:{}})));
const DK=(b,g)=>{const D=window.DESKID||{};const up=t=>t.charAt(0).toUpperCase()+t.slice(1);
 return D[b]||D[up(b.replace(/^(Left|Right) /,''))]||(/left atrioventricular valve/i.test(b)&&D['Left atrioventricular valve'])||(/leaflet of pulmonary valve/i.test(b)&&D['Pulmonary valve'])||(g&&g[0]&&D[g[0]])||(/pulmonary vein/i.test(b)&&D['pulmonary vein'])||(/papillary/i.test(b)&&D['papillary'])||null};
function deskHTML(b,g){const d=DK(b,g);if(!d)return '';const row=(t,v)=>v&&v!=='—'?`<div><b>${t}</b>${escA(v)}</div>`:'';
 return `<p class="dk0">${escA(d[0])}</p><div class="lmx">${row(/^V\.|^Vv\.|vena|anak sungai/i.test(d[0]+d[1])&&/Anak sungai/.test(d[1])?'Anak sungai / muara':'Percabangan / isi',d[1])}${row('Memperdarahi / fungsi',d[2])}${row('Klinis',d[3])}</div>`}
function treeHTML(b,T){if(!T)return '';const p=T.P[b],ch=[...new Set(T.C[b]||[])];if(!p&&!ch.length)return '';
 return `<div class="tr3">${p?`<div class="trp"><span>Cabang dari</span><button class="tnv up" data-nav="${escA(p)}">↑ ${escA(nmL(p))}</button></div>`:''}${ch.length?`<div class="trp"><span>Percabangan (${ch.length})</span></div><div class="nvw">${ch.map(c=>`<button class="tnv" data-nav="${escA(c)}">${escA(nmL(c))}</button>`).join('')}</div><button class="tnv all" data-sub="${escA(b)}">✦ Sorot seluruh percabangan</button>`:''}</div>`}
document.addEventListener('click',async e=>{const n=e.target.closest&&e.target.closest('[data-nav],[data-sub]');if(!n)return;
 const V=(n.closest('#i3')&&VW)||(n.closest('#o3i')&&OV);if(!V)return;e.preventDefault();
 const [I,T]=await Promise.all([idx3(),tree3()]);
 if(n.dataset.nav){const b=n.dataset.nav;const r=I.find(x=>base3(x[0])===b);
  if(r){const sy=SYSN[r[1]];if(!V.shown(sy)){if(V===VW&&window._loadS)await window._loadS(sy);else{toast('Memuat '+SYST[sy][0]+'…');await V.load(sy)}}}
  V.pickSet(nm=>base3(nm)===b,nmL(b));
  const inf={name:r?r[0]:b,c:r?r[2]:'',g:r?(r[3]||'').split('/'):[]};
  if(V===VW)sel3(inf,true,true);else window._o3Sel&&window._o3Sel(inf)}
 else{const b=n.dataset.sub;const set=new Set([b]),st=[b];while(st.length){const x=st.pop();(T.C[x]||[]).forEach(c=>{if(!set.has(c)){set.add(c);st.push(c)}})}
  const need=new Set(I.filter(x=>set.has(base3(x[0]))).map(x=>SYSN[x[1]]));for(const sy of need)if(!V.shown(sy)){if(V===VW&&window._loadS)await window._loadS(sy);else await V.load(sy)}
  V.pickSet(nm=>set.has(base3(nm)),nmL(b)+' + '+(set.size-1)+' cabang');toast((set.size-1)+' cabang disorot')}
});
let PINR=null;
async function pinRe(lat){
 if(!PINR){const [I,L]=await Promise.all([idx3(),lm3(),lat3()]);const nz=t=>t.toLowerCase().replace(/\([^)]*\)/g,'').replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim();
  const R={};Object.entries(LAT).forEach(([e,l])=>R[nz(l)]=e);const EN={};I.forEach(x=>EN[nz(base3(x[0]))]=base3(x[0]));(L||[]).forEach(x=>EN[nz(x[0])]=x[0]);PINR={nz,R,EN}}
 let pat=(window.PIN3D||{})[lat];
 if(!pat){const k=PINR.nz(lat),e=PINR.R[k]||PINR.EN[k];if(e)pat='^'+e.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(\\||$)'}
 if(!pat)return null;const re=new RegExp(pat);return (n,g)=>re.test(base3(n)+'|'+(g||[]).join('/'));
}
async function pin3d(i){
 if(!AV||!AV.m3||!OV)return;const q=P[AV.id].pins[i];const fn=await pinRe(q[2]);
 const ok=fn&&OV.pickSet(fn,(i+1)+'. '+q[2]);
 const n=$('#p3x');n&&(n.innerHTML=ok?`<span class="chip" style="background:#3ad1ff;color:#0b0c0e">● Disorot di model 3D</span>`:`<span class="chip">Struktur ini tidak ada di model 3D</span>`);
}
function organPage(){
 V.innerHTML=`<div class="orgpage"><div class="m3h"><div><h1 style="margin:0">Organ 3D</h1><p class="mut sm" style="margin:2px 0 0">${ORG3D.filter(o=>o[3]!=='_').length} organ & struktur · model HD terisolasi</p></div><button class="btn g" data-go="model">3D seluruh tubuh</button></div>
 <div class="orgR">${orgViewerHTML()}</div>
 <input class="srch" id="ogs" type="search" placeholder="Cari organ: jantung, koklea, paratiroid…" aria-label="Cari organ" style="margin:14px 0 4px">
 <div id="ogl">${ORGCAT().map(c=>`<h2 class="ogh">${c}</h2><div class="o3chips ogcards">${ORG3D.filter(o=>o[3]===c).map(o=>`<button class="ogc card2" data-og="${o[0]}"><b>${o[1]}</b><small class="mut">${o[2]}</small><small>${o[7]}</small></button>`).join('')}</div>`).join('')}</div>
 <p class="credit">Model: Z-Anatomy (CC BY-SA 4.0) berbasis BodyParts3D, DBCLS. Model anatomi pria; organ reproduksi wanita belum tersedia dalam 3D.</p></div>`;
 wireOrg();
 $('#ogs').oninput=e=>{const v=e.target.value.trim().toLowerCase();$$('#ogl .ogc').forEach(b=>{const o=ORG3D.find(x=>x[0]===b.dataset.og);b.hidden=!!v&&!(o[1]+' '+o[2]+' '+o[7]).toLowerCase().includes(v)});$$('#ogl .ogh').forEach(h=>{const c=h.nextElementSibling;h.hidden=c.querySelectorAll('.ogc:not([hidden])').length===0;c.hidden=h.hidden})};
 if(POG){const id=POG;POG=null;mountOrg(id)}
}

/* ========== latin ========== */
const EXP={n:'nervus',m:'musculus',a:'arteria',v:'vena',lig:'ligamentum',mm:'musculi',vv:'venae',aa:'arteriae',r:'ramus',rr:'rami'};
const clean=s=>s.replace(/\([^)]*\)/g,'').replace(/\s+/g,' ').trim();
const norm=s=>clean(s).toLowerCase().replace(/[^a-zà-ž0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const expd=s=>norm(s).split(' ').map(w=>EXP[w]||w).join(' ');
const LPOOL=[...ATLAS.filter(p=>p.id!=='dermatom').flatMap(p=>p.pins.map((q,i)=>({lat:clean(q[2]),id:q[3],g:p.g,p:p.id,i}))).filter(x=>!/[&\/–]/.test(x.lat)&&x.lat.length<=32),...LATIN_EXTRA.map(([l,i])=>({lat:l,id:i,g:'Istilah dasar'}))];
const LUNIQ=[];{const s=new Set();LPOOL.forEach(x=>{const k=x.lat.toLowerCase()+'|'+x.id;if(!s.has(k)){s.add(k);LUNIQ.push(x)}})}
let LQ=null;
let LMODE='2d';const KBD=()=>(S.kbd??(matchMedia('(pointer:coarse)').matches?'1':'0'))==='1';
function latin(){
 const gs=['Semua',...GRUP,'Istilah dasar'];
 V.innerHTML=`<h1>Hafal istilah Latin</h1><p class="mut">Lihat struktur yang ditandai, baca artinya, lalu ketik nama Latinnya. ${LUNIQ.length} istilah. Singkatan N., M., A., V., Lig. boleh ditulis lengkap.</p>
 <div class="row" style="margin:0 0 16px"><label class="sm mut" for="lg">Topik</label><select class="sel" id="lg">${gs.map(g=>`<option>${g}</option>`).join('')}</select><span class="chip" id="lsc">Benar 0 · Combo 0</span></div>
 <div class="seg lm3" style="max-width:360px;margin:0 auto 12px"><button data-lm="2d" class="${LMODE==='2d'?'on':''}">Gambar 2D</button><button data-lm="3d" class="${LMODE==='3d'?'on':''}">Model 3D</button></div>
 <div class="ty"><div id="l3w" ${LMODE==='3d'?'':'hidden'}>${orgViewerHTML()}</div><div id="lpic"></div><span class="chip" id="lct"></span><p class="q" id="lq"></p><div class="ans" id="lans" aria-hidden="true"></div>
 <input class="tin" id="lin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="ketik nama Latin…" aria-label="Jawaban istilah Latin">
 <div class="row" style="justify-content:center;margin-top:12px"><button class="btn g" id="lh">Petunjuk</button><button class="btn" id="lok">Cek</button><button class="btn g" id="lsk">Lewati</button></div><div class="fb" id="lfb"></div>${KBD()?kbdHTML():''}</div>`;
 LQ={pool:shuf(LMODE==='3d'?LUNIQ.filter(x=>x.p&&(window.PLATE3D||{})[x.p]&&!/^(dermatom|nefron|reproduksi-wanita|konduksi)$/.test(x.p)):LUNIQ),i:0,ok:0,combo:0,hint:0,done:false};
 $('#lg').onchange=e=>{const g=e.target.value;LQ.pool=shuf(g==='Semua'?LUNIQ:LUNIQ.filter(x=>x.g===g));LQ.i=0;lnext(true)};
 $('#lin').oninput=ldraw;$('#lin').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();LQ.done?lnext():lcheck()}};
 $('#lok').onclick=()=>LQ.done?lnext():lcheck();
 $('#lsk').onclick=()=>{if(LQ.done)return lnext();LQ.combo=0;LQ.done=true;revAdd('l:'+cur().lat+'|'+cur().id);$('#lfb').innerHTML=`Jawabannya: <b>${cur().lat}</b>`;$('#lok').textContent='Lanjut';ldraw()};
 $('#lh').onclick=()=>{LQ.hint=Math.min(LQ.hint+1,cur().lat.length);ldraw()};
 if(KBD()){const i=$('#lin');i.setAttribute('inputmode','none');kbdWire(i,()=>LQ.done?lnext():lcheck(),()=>$('#lh').click())}
 $$('[data-lm]').forEach(b=>b.onclick=()=>{if(LMODE===b.dataset.lm)return;LMODE=b.dataset.lm;if(OV){OV.dispose();OV=null}latin()});
 lnext(true);
}
const cur=()=>LQ.pool[LQ.i%LQ.pool.length];
async function l3show(x){
 const tok=LQ.i;const cf=x.p&&(window.PLATE3D||{})[x.p];const fn=x.p&&await pinRe(x.lat);
 if(tok!==LQ.i)return;
 if(!cf||!fn){$('#lpic').innerHTML=(x.p?crop(x.p,x.i,230):'')+'<p class="mut sm" style="text-align:center">Istilah ini belum ada di model 3D, ditampilkan gambar 2D.</p>';return}
 if(!OV||OV._cur!==cf[0])await mountOrg(cf[0]);
 if(tok!==LQ.i||!OV)return;
 const o=$('#o3i');o&&(o.hidden=true);
 if(!OV.pickSet(fn,'?'))$('#lpic').innerHTML=crop(x.p,x.i,230);
}
function lnext(first){
 if(!first)LQ.i++;LQ.hint=0;LQ.done=false;LQ.miss=0;const x=cur();
 if(LMODE==='3d'){l3show(x);$('#lpic').innerHTML=''}else $('#lpic').innerHTML=x.p?crop(x.p,x.i,230):'';
 $('#lq').textContent=x.id;$('#lct').textContent=x.g+(x.p?' · '+P[x.p].t:'');
 const i=$('#lin');i.value='';i.className='tin';$('#lfb').textContent='';$('#lok').textContent='Cek';ldraw();i.focus({preventScroll:true});
}
function ldraw(){
 const t=cur().lat,v=$('#lin').value.toLowerCase();let h='';
 for(let j=0;j<t.length;j++){const c=t[j],lc=c.toLowerCase();
  if(LQ.done)h+=`<span>${c}</span>`;
  else if(j<v.length)h+=v[j]===lc?`<span>${c}</span>`:`<span class="w">${v[j]===' '?'␣':v[j]}</span>`;
  else if(j<LQ.hint||c===' '||c==='.')h+=`<span class="g">${c===' '?'&nbsp;':c}</span>`;
  else h+='<span class="g">_</span>';}
 $('#lans').innerHTML=h;
}
function lcheck(){
 const i=$('#lin'),x=cur();
 if(i.value.trim()&&(norm(i.value)===norm(x.lat)||expd(i.value)===expd(x.lat))){LQ.ok++;LQ.combo++;S.lat++;LQ.done=true;i.className='tin ok';const g=LQ.hint?4:8+Math.min(LQ.combo,5);addXp(g,'+'+g+' XP');$('#lfb').innerHTML=`<b style="color:var(--ok)">Benar!</b> ${x.lat} = ${x.id}`;$('#lok').textContent='Lanjut';ldraw()}
 else{i.className='tin';void i.offsetWidth;i.className='tin no';if(!LQ.miss){LQ.miss=1;revAdd('l:'+x.lat+'|'+x.id)}LQ.combo=0;$('#lfb').textContent='Belum tepat. Huruf merah menunjukkan yang salah, atau pakai Petunjuk.'}
 $('#lsc').textContent='Benar '+LQ.ok+' · Combo '+LQ.combo;
}

/* ========== kuis ========== */
let QS=null,KB=null;
function kuisHome(){
 V.innerHTML=`<h1>Kuis</h1><p class="mut">Pilih mode. Setiap sesi berisi 10 soal acak.</p>
 <div class="modes"><div class="card"><h3>Kuis teori</h3><p class="mut sm">${KUIS.length} soal pilihan ganda dengan pembahasan. Benar +10 XP.</p><label class="sm mut" for="kb">Bab</label><br><select class="sel" id="kb" style="width:100%;margin:6px 0 12px"><option value="">Semua bab</option>${MATERI.map((b,i)=>`<option value="${b.id}">Bab ${i+1} · ${b.t} (${KUIS.filter(q=>q[0]===b.id).length})</option>`).join('')}</select><button class="btn" id="kt" style="width:100%">Mulai kuis teori</button></div>
 <div class="card"><h3>Kuis gambar</h3><p class="mut sm">Tebak nama struktur yang ditandai pada ilustrasi asli. Benar +5 XP.</p><label class="sm mut" for="kg">Sistem</label><br><select class="sel" id="kg" style="width:100%;margin:6px 0 12px"><option value="">Semua sistem</option>${GRUP.map(g=>`<option>${g}</option>`).join('')}</select><button class="btn" id="ki" style="width:100%">Mulai kuis gambar</button></div></div>
 <p class="mut sm">Akurasi teori: ${S.qn?Math.round(S.qok/S.qn*100)+'% dari '+S.qn+' soal':'belum ada'} · Akurasi gambar: ${S.iq?Math.round(S.iok/S.iq*100)+'% dari '+S.iq+' soal':'belum ada'}</p>`;
 $('#kt').onclick=()=>kuisT($('#kb').value||null);
 $('#ki').onclick=()=>kuisG($('#kg').value||null);
}
function kuisT(b){
 const pool=b==null?KUIS:KUIS.filter(q=>q[0]===b);if(!pool.length)return kuisHome();
 QS={k:'t',b,list:shuf(pool).slice(0,10).map(q=>({b:q[0],bi:MATERI.findIndex(x=>x.id===q[0]),q:q[1],o:shuf(q[2]),a:q[2][0],e:q[3]})),i:0,ok:0};qdraw();
}
function kuisG(g){
 const all=ATLAS.filter(p=>(!g||p.g===g)&&p.id!=='dermatom').flatMap(p=>p.pins.map((q,i)=>({p:p.id,i})));
 QS={k:'g',g,list:shuf(all).slice(0,10).map(x=>({...x,o:opts(x.p,x.i),a:P[x.p].pins[x.i][2]})),i:0,ok:0};qdraw();
}
function qdraw(){
 const n=QS.list.length;
 if(QS.i>=n){V.innerHTML=`<div class="qz"><h1>Skor ${QS.ok}/${n}</h1><p class="mut">${QS.ok===n?'Sempurna!':QS.ok>=n*.7?'Bagus, tinggal sedikit lagi.':'Ulangi materi terkait lalu coba lagi.'}</p><div class="bar" style="height:12px;margin:16px 0"><i style="width:${QS.ok/n*100}%;background:var(--ok)"></i></div><div class="row"><button class="btn" id="qa">Main lagi</button><button class="btn g" data-go="kuis">Pilih mode lain</button>${QS.k==='t'&&QS.b!=null?`<button class="btn o" data-go="bab-${MATERI.findIndex(x=>x.id===QS.b)+1}">Baca babnya</button>`:''}</div></div>`;
  $('#qa').onclick=()=>QS.k==='t'?kuisT(QS.b):kuisG(QS.g);return}
 const it=QS.list[QS.i];
 const head=`<div class="row" style="justify-content:space-between;margin-bottom:10px"><button class="btn g" data-go="kuis">← Keluar</button><span class="chip">Soal ${QS.i+1}/${n} · Benar ${QS.ok}</span></div><div class="bar" style="margin-bottom:16px"><i style="width:${QS.i/n*100}%"></i></div>`;
 const body=QS.k==='t'?`<span class="chip">Bab ${it.bi+1} · ${MATERI[it.bi].t}</span><h2 style="margin-top:12px">${it.q}</h2>`:`${crop(it.p,it.i,280)}<span class="chip">${P[it.p].t}</span><h2 style="margin-top:12px">Struktur yang ditandai adalah…</h2>`;
 V.innerHTML=`<div class="qz">${head}${body}<div class="qopt">${it.o.map(t=>`<button class="op" data-o="${t.replace(/"/g,'&quot;')}">${t}</button>`).join('')}</div><div id="qx"></div></div>`;
 let done=false;
 $$('.op').forEach(btn=>btn.onclick=()=>{
  if(done)return;done=true;const ok=btn.dataset.o===it.a;
  $$('.op').forEach(x=>{if(x.dataset.o===it.a)x.classList.add('ok');else if(x===btn)x.classList.add('no')});
  if(QS.k==='t'){S.qn++;if(ok){S.qok++;QS.ok++;addXp(10,'+10 XP')}else{revAdd('q:'+KUIS.findIndex(q=>q[1]===it.q))}}else{S.iq++;if(ok){S.iok++;QS.ok++;addXp(5,'+5 XP')}else revAdd('g:'+it.p+'|'+it.i)}
  const ex=QS.k==='t'?it.e:(()=>{const q=P[it.p].pins[it.i];return `${q[3]}. ${q[4]==='—'?'':q[4]}`})();
  $('#qx').innerHTML=`<div class="ex"><b>${ok?'Tepat.':'Kurang tepat.'}</b> ${QS.k==='g'?'<b>'+it.a+'</b> — ':''}${ex}</div><button class="btn" id="qn" style="margin-top:12px">${QS.i+1<n?'Soal berikutnya':'Lihat skor'}</button>`;
  $('#qn').onclick=()=>{QS.i++;qdraw();scrollTo(0,0)};
 });
}

/* ========== cari ========== */
const IDX=[...ATLAS.flatMap(p=>p.pins.map((q,i)=>({k:'s',p:p.id,i,t:q[2],s:q[3]+' · '+p.t,x:(q[2]+' '+q[3]+' '+q[4]).toLowerCase()}))),...MATERI.map((b,i)=>({k:'b',i,t:'Bab '+(i+1)+' · '+b.t,s:b.s,x:(b.t+' '+b.s+' '+b.sec.map(s=>s[0]).join(' ')).toLowerCase()}))];
function cari(){
 V.innerHTML=`<h1>Cari</h1><input class="srch" id="q" type="search" placeholder="mis. femur, nervus vagus, katup mitral…" aria-label="Cari struktur atau bab" autocomplete="off"><div class="res" id="rs"><p class="mut">Cari di 2.300+ struktur 3D (nama Inggris), ${TOTAL} struktur atlas 2D, dan ${MATERI.length} bab materi.</p></div>`;
 const q=$('#q');q.focus();
 q.oninput=()=>{const v=q.value.trim().toLowerCase();if(v.length<2){$('#rs').innerHTML='<p class="mut">Ketik minimal 2 huruf.</p>';return}
  const r=IDX.filter(x=>v.split(' ').every(w=>x.x.includes(w))).slice(0,40);
  Promise.all([idx3(),lat3()]).then(([I])=>{const r3=I.filter(x=>hit3(x,v)).slice(0,25);const el=$('#rs3x');if(el)el.innerHTML=r3.length?'<div class="grp">Struktur 3D</div>'+r3.map(x=>`<button data-q3="${escA(x[0])}"><span class="chip" style="flex:none">3D</span><span><b>${escA(nmL(x[0]))}</b><br><span class="mut sm">${LAT[base3(x[0])]?escA(base3(x[0]))+' · ':''}${KAT3[x[2]]||''}</span></span></button>`).join(''):''});
  const rv=VIDEO.filter(x=>v.split(' ').every(w=>(x[1]+' '+x[2]+' '+x[6].join(' ')).toLowerCase().includes(w)));$('#rs').innerHTML=rv.slice(0,8).map(x=>`<button data-go="video-${x[0]}"><img src="${vimg(x[0])}" alt=""><span><b>Video: ${x[1]}</b><br><span class="mut sm">${x[2]}</span></span></button>`).join('')+(r.length?r.map(x=>x.k==='s'?`<button data-s="${x.p}|${x.i}"><img src="${img(x.p)}" alt=""><span><b>${x.t}</b><br><span class="mut sm">${x.s}</span></span></button>`:`<button data-go="bab-${x.i+1}"><img src="${img((MATERI[x.i].fig||['rangka'])[0])}" alt=""><span><b>${x.t}</b><br><span class="mut sm">${x.s}</span></span></button>`).join(''):'<p class="mut">Tidak ada di atlas 2D & materi.</p>')+'<div class="res" id="rs3x"></div>'};
}

/* ========== galeri OpenStax & lightbox ========== */
let FIGP=null;const figs=()=>FIGP||(FIGP=fetch('os/figs.json').then(r=>r.json()).catch(()=>[]));
const escA=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const galItem=f=>`<button data-lb="${f.id}"><img src="os/${f.id}.webp" alt="${escA(f.cap.slice(0,120))}" loading="lazy"><span>${escA(f.cap||f.mod)}</span></button>`;
async function lightbox(id){
 const F=await figs(),f=F.find(x=>x.id===id);if(!f)return;let z=1;
 const d=document.createElement('div');d.className='lbx';d.setAttribute('role','dialog');
 d.innerHTML=`<div class="lbar"><b style="flex:1;font-size:14px">${escA(f.mod)}</b><button id="lz1" aria-label="Perkecil">−</button><button id="lz2" aria-label="Perbesar">+</button><button id="lzx" aria-label="Tutup">✕</button></div><div class="lsc"><img src="os/${f.id}.webp" alt=""></div><p>${escA(f.cap)} <span style="opacity:.6">— OpenStax A&amp;P 2e, CC BY-NC-SA 4.0</span></p>`;
 document.body.appendChild(d);const im=d.querySelector('img'),sc=d.querySelector('.lsc');
 const fit=()=>{const k=Math.min(sc.clientWidth/f.w,sc.clientHeight/f.h);im.style.width=f.w*k*z+'px'};fit();
 d.querySelector('#lz1').onclick=()=>{z=Math.max(1,z/1.5);fit()};d.querySelector('#lz2').onclick=()=>{z=Math.min(6,z*1.5);fit()};
 const close=()=>{d.remove();removeEventListener('keydown',kd)};const kd=e=>{if(e.key==='Escape')close()};addEventListener('keydown',kd);
 d.querySelector('#lzx').onclick=close;
}
async function galeri(){
 V.innerHTML=`<div class="row" style="justify-content:space-between"><h1 style="margin:0">Galeri gambar</h1><button class="btn g" data-go="atlas">Plate berpin</button></div><p class="mut">Ratusan gambar berlabel dari OpenStax <i>Anatomy &amp; Physiology 2e</i>, dikelompokkan per bab. Ketuk untuk memperbesar.</p><input class="srch" id="gq" type="search" placeholder="Cari judul gambar (bahasa Inggris), mis. heart, femur…" aria-label="Cari gambar"><div id="gl"><p class="mut">Memuat…</p></div>`;
 const F=await figs();
 const draw=q=>{q=q.toLowerCase();$('#gl').innerHTML=MATERI.map((b,i)=>{const L=F.filter(f=>f.b===b.id&&(!q||f.cap.toLowerCase().includes(q)||f.mod.toLowerCase().includes(q)));return L.length?`<div class="grp">Bab ${i+1} · ${b.t} <span class="mut sm">(${L.length})</span></div><div class="gal">${L.map(galItem).join('')}</div>`:''}).join('')||'<p class="mut">Tidak ditemukan.</p>'};
 draw('');$('#gq').oninput=e=>draw(e.target.value);
}

/* ========== 3D ========== */
let VW=null,PRE3D=null,PSEL=null,PCUT=null,PLM=null,IDX3=null,DESC3=null,Q3=null,LAT={},LATP=null,LMP=null;
const Q3D=()=>{try{return localStorage.getItem('anat-q3')||'hd'}catch(e){return 'hd'}};
const lm3=()=>LMP||(LMP=fetch('3d/lm.json').then(r=>r.json()).catch(()=>[]));
const LX=n=>(window.LMX||{})[n];const lmN=n=>(LX(n)||[])[0]||n.replace(/^\((.*)\)$/,'$1');
const lat3=()=>LATP||(LATP=fetch('3d/lat.json').then(r=>r.json()).then(j=>LAT=j).catch(()=>LAT));
const idx3=()=>IDX3||(IDX3=fetch('3d/index.json').then(r=>r.json()).catch(()=>[]));
const desc3=()=>DESC3||(DESC3=fetch('3d/desc.json').then(r=>r.json()).catch(()=>({})));
const SYSN=['skeletal','joints','muscular','nervous','cardio','visceral','lymph'];
const SYST={skeletal:['Tulang','#e8dcc0'],joints:['Sendi & ligamen','#d6cc9e'],muscular:['Otot','#c0504d'],nervous:['Saraf & otak','#f2cf3a'],cardio:['Jantung & pembuluh','#d93a32'],visceral:['Organ dalam','#e39a8a'],lymph:['Limfoid','#6fbf5f']};
const KAT3={bone:'Tulang',cart:'Tulang rawan',tooth:'Gigi',muscle:'Otot',fascia:'Fasia / tendon',brain:'Otak & medula spinalis',nerve:'Saraf',eye:'Mata',sense:'Organ indera',csf:'Ruang cairan serebrospinal',mening:'Meninges',artery:'Arteri',vein:'Vena',heart:'Jantung',resp:'Organ pernapasan',urin:'Organ kemih',genit:'Organ reproduksi',endo:'Kelenjar endokrin',dig:'Organ pencernaan',liver:'Hati',organ:'Organ',lig:'Ligamen / sendi',lymph:'Organ limfoid'};
const sfx=/\.([a-z]{0,2}\d{0,2}[lr]?)$/;const base3=n=>n.replace(sfx,'').replace(/^\((.*)\)$/,'$1');
const nm3=n=>{const m=n.match(sfx);const sd=m&&/[lr]$/.test(m[1])?m[1].slice(-1):'';const oe=m&&/^[oe]/.test(m[1])?(m[1][0]==='o'?' · area origo':' · area insersio'):'';return base3(n)+oe+(sd?(sd==='l'?' (kiri)':' (kanan)'):'')};
const TRW=[[/^bones? of /i,'Tulang '],[/^muscles? of /i,'Otot '],[/^joints? of /i,'Sendi '],[/^lymph nodes of /i,'KGB '],[/^fasciae of /i,'Fasia '],[/^bursae of /i,'Bursa '],[/^tendon sheaths of /i,'Selubung tendo '],[/^branches of /i,'Cabang '],[/^regions of /i,'Regio '],[/^synovial joints of /i,'Sendi sinovial '],[/^muscular system of /i,'Otot '],[/free part of /i,''],[/upper limb/i,'ekstremitas atas'],[/lower limb/i,'ekstremitas bawah'],[/\bhead\b/i,'kepala'],[/\bneck\b/i,'leher'],[/\bthorax\b/i,'toraks'],[/\bfoot\b/i,'kaki'],[/\bhand\b/i,'tangan'],[/\bforearm\b/i,'lengan bawah'],[/\barm\b/i,'lengan atas'],[/\bthigh\b/i,'paha'],[/\bleg\b/i,'tungkai bawah'],[/\bpelvic girdle\b/i,'gelang panggul'],[/\bpectoral girdle\b/i,'gelang bahu'],[/\bvertebral column\b/i,'kolumna vertebralis'],[/\bskull\b/i,'tengkorak'],[/\babdomen\b/i,'abdomen'],[/\bback\b/i,'punggung'],[/^Systemic arteries$/i,'Arteri sistemik'],[/^Systemic veins$/i,'Vena sistemik'],[/^Arterial system$/i,'Sistem arteri'],[/^Venous system$/i,'Sistem vena'],[/^Spinal nerves$/i,'Saraf spinal'],[/^Cranial nerves$/i,'Saraf kranial'],[/^Brachial plexus$/i,'Pleksus brakialis'],[/^Lumbosacral plexus$/i,'Pleksus lumbosakral'],[/^Sacral plexus$/i,'Pleksus sakral'],[/^Lumbar plexus$/i,'Pleksus lumbal'],[/^Ribs$/i,'Iga'],[/^True ribs$/i,'Iga sejati'],[/^False ribs$/i,'Iga palsu'],[/^Floating ribs$/i,'Iga melayang'],[/^Teeth$/i,'Gigi'],[/^Brain$/i,'Otak'],[/^Brainstem$/i,'Batang otak'],[/^Cerebellum$/i,'Serebelum'],[/^Cerebrum$/i,'Serebrum'],[/ lobe$/i,' (lobus)'],[/^Digestive system$/i,'Sistem pencernaan'],[/^Respiratory system$/i,'Sistem pernapasan'],[/^Urinary system$/i,'Sistem kemih'],[/^Endocrine glands$/i,'Kelenjar endokrin'],[/^Heart$/i,'Jantung'],[/^Eye$/i,'Mata'],[/^Ear$/i,'Telinga'],[/compartment/i,'kompartemen'],[/^Anterior /i,'Anterior '],[/^Posterior /i,'Posterior ']];
const nmL=n=>{const b=base3(n),L=LAT[b];return L?nm3(n).replace(b,L):nm3(n)};
const bL=n=>LAT[base3(n)]||base3(n);
const hit3=(x,v)=>x[0].toLowerCase().includes(v)||(LAT[base3(x[0])]||'').toLowerCase().includes(v);
const trG=g=>{let x=g;for(const[a,b]of TRW)x=x.replace(a,b);return x};
async function model(){
 if(Q3)Q3.active=false;const pre=PRE3D||['skeletal'];PRE3D=null;const psel=PSEL;PSEL=null;const pcut=PCUT;PCUT=null;const plm=PLM;PLM=null;const pog=POG;POG=null;
 V.innerHTML=`<div class="m3page"><div class="m3h"><div><h1 style="margin:0">Anatomi 3D</h1><p class="mut sm" style="margin:2px 0 0">2.300+ struktur · 750+ penanda · <button class="qchip" id="qb3" title="Ganti kualitas model">${Q3D()==='hd'?'HD':'Ringan'}</button></p></div><div class="row" style="gap:6px;flex:none"><button class="btn g" data-go="organ">Organ</button><button class="btn" id="q3b">Uji 3D</button></div></div>
 <div class="syschips" role="group" aria-label="Sistem tubuh">${SYSN.map(k=>`<button class="sc3" data-sy="${k}"><i style="background:${SYST[k][1]}"></i>${SYST[k][0]}</button>`).join('')}</div>
 <div class="sr3"><input class="srch" id="s3" type="search" placeholder="Cari: foramen ovale, N. vagus, valva…" aria-label="Cari struktur 3D" autocomplete="off"><div class="dd" id="dd3" hidden></div></div>
 <div class="v3w" id="v3"><div class="prog" id="pg">Memuat model 3D…</div>
 <div class="v3o" style="left:10px;top:10px"><button data-vw="depan">Depan</button><button data-vw="belakang">Belakang</button><button data-vw="kiri">Kiri</button><button data-vw="kanan">Kanan</button></div>
 <div class="v3o" style="right:10px;top:10px;flex-direction:column"><button id="rs3" aria-label="Kamera awal">⟲</button><button id="gh3" title="Transparankan selain yang dipilih">Hantu</button><button id="sa3" title="Tampilkan lagi yang disembunyikan">Semua</button><button id="lm3b" title="Tampilkan titik penanda: foramen, prosesus, fisura">Penanda</button></div>
 <div class="hint3" id="h3t">👆 Ketuk struktur untuk melihat namanya</div>
 <div class="sh3" id="i3" hidden></div></div>
 <div class="exp3 card"><span>Sebar</span><input type="range" id="ex3" min="0" max="100" value="0" aria-label="Sebar struktur"><span class="mut sm" id="ex3v">0%</span></div>
 <div class="cut3"><div class="row" style="justify-content:space-between;margin-bottom:8px"><b>Potongan</b><span class="mut sm" id="cutn">Tubuh utuh</span></div>
 <div class="seg" id="cuts"><button data-ct="" class="on">Utuh</button><button data-ct="sag">Sagital</button><button data-ct="kor">Koronal</button><button data-ct="trans">Transversal</button></div>
 <div id="cutc" hidden><input type="range" id="cutr" min="0" max="1000" value="500" aria-label="Posisi potongan"><div class="lv3" id="cutl"></div>
 <div class="row" style="margin-top:8px"><button class="btn g" id="cutf">Balik sisi</button><button class="btn g" id="cuta">Hadapkan ke bidang</button></div></div></div>
 <details class="card hlp3"><summary>Cara pakai</summary><ul class="sm"><li>Seret untuk memutar, cubit atau scroll untuk zoom.</li><li>Ketuk struktur: nama Latin langsung muncul. Ketuk labelnya untuk deskripsi.</li><li><b>Hantu</b> membuat struktur lain transparan, <b>Isolasi</b> hanya menampilkan yang dipilih, <b>Semua</b> mengembalikan yang disembunyikan.</li><li>Fasia dan peritoneum disembunyikan sejak awal agar organ di bawahnya terlihat.</li><li><b>Penanda</b> menampilkan titik kuning untuk foramen, kanal, prosesus, fossa, fisura, dan bagian kecil organ. Ketuk titiknya; untuk foramen langsung tampil struktur yang melewatinya.</li><li>Nama Latin disusun dari nama Inggris model mengikuti pola Terminologia Anatomica; nama Inggris aslinya selalu ditampilkan untuk dicocokkan.</li></ul></details>
 <p class="credit">Model: Z-Anatomy (CC BY-SA 4.0) berbasis BodyParts3D, DBCLS (CC BY-SA 2.1 JP), disederhanakan untuk HP. Deskripsi struktur: Wikipedia (CC BY-SA). Model anatomi pria.</p></div>`;
 await lat3();if(!document.getElementById('v3'))return;
 let mod;try{mod=await import('./viewer3d.js')}catch(e){$('#pg').textContent='Gagal memuat mesin 3D. Periksa koneksi lalu muat ulang.';return}
 if(!document.getElementById('v3'))return;
 VW=mod.createViewer($('#v3'),{quality:Q3D(),onFallback:()=>{toast('Model HD gagal dimuat, memakai mode Ringan');const b=$('#qb3');b&&(b.textContent='Ringan')},onSelect:sel3,label:i=>i.lm?lmN(i.name):nmL(i.name),onTag:()=>{const d=$('#ds3');if(d){d.hidden=false;$('#i3').classList.add('ex');const t=$('#dt3');t&&(t.textContent='Tutup deskripsi')}}});
 $('#qb3').onclick=()=>{const n=Q3D()==='hd'?'std':'hd';try{localStorage.setItem('anat-q3',n)}catch(e){};toast(n==='hd'?'Mode HD: detail tinggi (±28 MB total)':'Mode Ringan: hemat kuota & memori');VW&&VW.dispose();VW=null;model()};
 $('#ex3').oninput=e=>{VW.setExplode(e.target.value/100);$('#ex3v').textContent=e.target.value+'%'};
 cutUI();lm3().then(L=>VW&&VW.setLandmarks(L));
 $('#lm3b').onclick=e=>{VW.showLM(!VW.lmOn);e.target.classList.toggle('on',VW.lmOn);toast(VW.lmOn?'Penanda aktif: ketuk titik kuning':'Penanda disembunyikan')};
 const loadS=window._loadS=async k=>{const b=$(`[data-sy="${k}"]`);b.classList.add('on');$('#pg').style.display='grid';$('#pg').textContent='Memuat '+SYST[k][0]+'…';try{await VW.load(k,p=>{$('#pg')&&($('#pg').textContent='Memuat '+SYST[k][0]+' '+Math.round(p*100)+'%')})}catch(e){toast('Gagal memuat '+SYST[k][0]);b.classList.remove('on')}$('#pg')&&($('#pg').style.display='none');VW&&VW.resetExplodeCentre();const c=VW&&VW.cut;c&&VW.setCut(c.axis,c.t,c.flip,false)};
 $$('[data-sy]').forEach(b=>b.onclick=()=>{if(!VW)return;const k=b.dataset.sy;if(VW.shown(k)){VW.hideSys(k);b.classList.remove('on')}else loadS(k)});
 $$('[data-vw]').forEach(b=>b.onclick=()=>VW.view(b.dataset.vw));
 $('#rs3').onclick=()=>VW.reset();$('#sa3').onclick=()=>{VW.showAll();$('#gh3').classList.remove('on')};
 $('#gh3').onclick=e=>{VW.setGhost(!VW.ghost);e.target.classList.toggle('on',VW.ghost)};
 $('#q3b').onclick=()=>q3();
 const I=await idx3();window._LL=await lm3();
 $('#s3').oninput=e=>{const v=e.target.value.trim().toLowerCase(),dd=$('#dd3');if(v.length<2){dd.hidden=true;return}
  const r=I.filter(x=>hit3(x,v)).slice(0,30);dd.hidden=false;const LL=window._LL||[];const rl=LL.filter(x=>x[0].toLowerCase().includes(v)||lmN(x[0]).toLowerCase().includes(v)).slice(0,15);
  dd.innerHTML=r.length?r.map(x=>`<button data-n3="${escA(x[0])}" data-sx="${x[1]}"><b>${escA(nmL(x[0]))}</b><br><span class="mut sm">${LAT[base3(x[0])]?escA(base3(x[0]))+' · ':''}${KAT3[x[2]]||''} · ${SYST[SYSN[x[1]]][0]}</span></button>`).join(''):'<p class="mut sm" style="padding:10px">Tidak ditemukan.</p>';
  if(rl.length)dd.insertAdjacentHTML('afterbegin',rl.map(x=>`<button data-lmn="${escA(x[0])}" data-sx="${x[1]}"><b>● ${escA(lmN(x[0]))}</b><br><span class="mut sm">Penanda · ${x[5]?escA(bL(x[5])):''}</span></button>`).join(''));
  $$('#dd3 [data-lmn]').forEach(b=>b.onclick=async()=>{dd.hidden=true;$('#s3').value='';const k=SYSN[+b.dataset.sx];if(!VW.shown(k))await loadS(k);VW.lmByName(b.dataset.lmn);$('#lm3b').classList.add('on');if(!VW.ghost&&!VW.cut){VW.setGhost(true);$('#gh3').classList.add('on')}});
  $$('#dd3 [data-n3]').forEach(b=>b.onclick=async()=>{dd.hidden=true;$('#s3').value='';const k=SYSN[+b.dataset.sx];if(!VW.shown(k))await loadS(k);if(!VW.ghost){VW.setGhost(true);$('#gh3').classList.add('on')}VW.byNameSel(b.dataset.n3)})};
 for(const k of pre)await loadS(k);
 if(pog){const oo=ORG3D.find(x=>x[0]===pog);if(oo){VW.organ(orgFn(oo),false,false);toast(oo[1]+' · ketuk “Semua” untuk kembali ke seluruh tubuh')}}
 if(plm){VW.showLM(true);$('#lm3b').classList.add('on')}
 if(pcut&&window._cutSet)window._cutSet(pcut[0],pcut[1]);
 if(psel){const x=I.find(r=>r[0]===psel);if(x){const k=SYSN[x[1]];if(!VW.shown(k))await loadS(k);VW.byNameSel(psel)}}
}
async function sel3(inf,user,nav){
 const box=$('#i3');if(!box)return;
 if(Q3&&Q3.active)return;
 const ht=$('#h3t');ht&&(ht.hidden=!!inf);
 if(!inf){box.hidden=true;box.classList.remove('ex');VW&&VW.setShift(0);return}
 VW&&VW.setShift(.22);
 if(inf.lm){const X=LX(inf.name);box.hidden=false;box.classList.toggle('ex',!!X);
  box.innerHTML=`<div class="shh"><span class="chip" style="background:#ffd23a;color:#111">● Penanda</span><button class="x3" id="x3" aria-label="Tutup">✕</button></div>
  <p class="lat">${escA(lmN(inf.name))}</p><p class="en3"><span>Inggris</span> ${escA(inf.name.replace(/^\((.*)\)$/,'$1'))}</p>${inf.host?`<p class="en3"><span>Pada</span> ${escA(bL(inf.host))}</p>`:''}
  ${X?`<div class="lmx"><div><b>Dilalui / isi</b>${escA(X[1])}</div>${X[2]&&X[2]!=='—'?`<div><b>Klinis</b>${escA(X[2])}</div>`:''}</div>`:''}
  <div class="acts"><button id="dt3">Deskripsi</button></div><div id="ds3" hidden><div id="dx3" class="mut sm">Memuat…</div></div>`;
  $('#x3').onclick=()=>VW.select(null);
  $('#dt3').onclick=()=>{const d=$('#ds3');d.hidden=!d.hidden;box.classList.toggle('ex',!d.hidden||!!X);$('#dt3').textContent=d.hidden?'Deskripsi':'Tutup deskripsi'};
  const D=await desc3();let d=D[inf.name.replace(/^\((.*)\)$/,'$1').toLowerCase()];const el=$('#dx3');if(!el)return;
  if(d)d=d.replace(/\s*See:[\s\S]*$/,'').replace(/https?:\/\/\S+/g,'').trim();
  el.outerHTML=d?`<p style="margin:.4em 0" lang="en">${escA(d)}</p><p class="credit" style="margin:0">Deskripsi: Wikipedia (CC BY-SA), bahasa Inggris.</p>`:'<p class="mut sm">Belum ada deskripsi untuk penanda ini.</p>';return}
 S.s3=S.s3||[];const base=base3(inf.name);if(!S.s3.includes(base)){S.s3.push(base);addXp(1)}
 const L=LAT[base];const TT=await tree3();if(!$('#i3'))return;
 box.hidden=false;box.classList.toggle('ex',!!(DK(base,inf.g)||(TT.C[base]||[]).length));
 box.innerHTML=`<div class="shh"><span class="chip">${KAT3[inf.c]||'Struktur'}</span><button class="x3" id="x3" aria-label="Tutup">✕</button></div>
 <p class="lat">${escA(nmL(inf.name))}</p>${L?`<p class="en3"><span>Inggris</span> ${escA(nm3(inf.name))}</p>`:''}
 ${deskHTML(base,inf.g)}${treeHTML(base,TT)}
 <div class="acts"><button id="f3">Fokus</button><button id="h3">Sembunyikan</button><button id="o3">Isolasi</button><button id="dt3">Wikipedia (EN)</button></div>
 <div id="ds3" hidden><div class="crumb">${[...new Set(inf.g.slice().reverse().map(trG))].map(x=>`<span>${escA(x)}</span>`).join('')}</div><div id="dx3" class="mut sm">Memuat…</div></div>`;
 $('#x3').onclick=()=>VW.select(null);
 $('#f3').onclick=()=>{const m=VW.meshes.find(m=>m.userData.name===inf.name);m&&VW.focus(m)};
 $('#h3').onclick=()=>VW.hideSel();$('#o3').onclick=()=>VW.isolate();
 $('#dt3').onclick=()=>{const d=$('#ds3');d.hidden=!d.hidden;box.classList.add('ex');$('#dt3').textContent=d.hidden?'Wikipedia (EN)':'Tutup Wikipedia'};
 const D=await desc3();let d=D[base.toLowerCase()];const el=$('#dx3');if(!el)return;
 if(d){d=d.replace(/\s*See:[\s\S]*$/,'').replace(/https?:\/\/\S+/g,'').trim()}
 el.outerHTML=d?`<p style="margin:.4em 0" lang="en">${escA(d)}</p><p class="credit" style="margin:0">Deskripsi: Wikipedia (CC BY-SA), bahasa Inggris.</p>`:'<p class="mut sm">Belum ada deskripsi untuk struktur ini.</p>';
}
function q3(){
 if(!VW)return;const vis=[...new Set(VW.visibleNames())].filter(n=>!/^\(/.test(n)&&!/\.[oe]\d*[lr]?$/.test(n));
 if(vis.length<4){toast('Tampilkan minimal satu sistem dulu');return}
 Q3=Q3||{ok:0,n:0};Q3.active=true;$('#v3').classList.add('quiz');if(!VW.ghost){VW.setGhost(true);$('#gh3').classList.add('on')}
 const name=vis[Math.random()*vis.length|0];const m=VW.meshes.find(x=>x.userData.name===name);const c=m.userData.c;
 VW.highlight(name);$('#h3t')&&($('#h3t').hidden=true);
 const right=bL(name);
 const pool=[...new Set(VW.meshes.filter(x=>x.userData.c===c&&!/\.[oe]\d*[lr]?$/.test(x.userData.name)&&!/^\(/.test(x.userData.name)).map(x=>bL(x.userData.name)))].filter(t=>t!==right);
 const o=shuf([right,...shuf(pool).slice(0,3)]);
 const box=$('#i3');box.hidden=false;box.classList.add('ex');VW.setShift(.3);
 box.innerHTML=`<div class="shh"><span class="chip r">Uji 3D · Benar ${Q3.ok}/${Q3.n}</span><button class="x3" id="q3e" aria-label="Selesai">✕</button></div><h3 style="margin:8px 0 0;font-size:16px">Struktur berwarna biru adalah…</h3><div class="qopt q3o">${o.map(t=>`<button class="op" data-o="${escA(t)}">${escA(t)}</button>`).join('')}</div><div id="q3x"></div>`;
 const end=()=>{Q3.active=false;VW.setShift(0);$('#v3')&&$('#v3').classList.remove('quiz');VW.setGhost(false);$('#gh3').classList.remove('on');VW.select(null);VW.reset()};
 $('#q3e').onclick=end;
 let done=false;$$('#i3 .op').forEach(b=>b.onclick=()=>{if(done)return;done=true;Q3.n++;const ok=b.dataset.o===right;
  $$('#i3 .op').forEach(x=>{if(x.dataset.o===right)x.classList.add('ok');else if(x===b)x.classList.add('no')});
  if(ok){Q3.ok++;addXp(5,'+5 XP')}
  $('#q3x').innerHTML=`<div class="row" style="margin-top:10px"><button class="btn" id="q3n">Berikutnya</button><button class="btn g" id="q3d">Selesai</button></div>`;
  $('#q3n').onclick=q3;$('#q3d').onclick=end});
}

const CUTS={sag:['Sagital','membagi kanan–kiri, dilihat dari samping',[['Median',.5],['Paramedian',.45],['Lateral',.36],['Bahu',.3]]],
 kor:['Koronal','membagi depan–belakang, dilihat dari depan',[['Anterior',.7],['Tengah',.52],['Posterior',.36]]],
 trans:['Transversal','membagi atas–bawah, dilihat dari atas',[['Otak',.94],['Mata',.915],['Leher',.85],['Bahu',.81],['Jantung',.735],['Hati',.67],['Ginjal',.625],['Pusar',.59],['Panggul',.53],['Paha',.4],['Lutut',.285],['Betis',.19],['Pergelangan kaki',.06]]]};
function cutUI(){
 let ax='',flip=false;const r=$('#cutr');
 const apply=aim=>{if(!VW)return;VW.setCut(ax||null,r.value/1000,flip,aim);$('#cutn').textContent=ax?CUTS[ax][0]+' · '+CUTS[ax][1]:'Tubuh utuh'};
 const lvl=()=>{$$('#cutl button').forEach(b=>b.classList.toggle('on',Math.abs(b.dataset.v*1000-r.value)<4))};
 $$('#cuts [data-ct]').forEach(b=>b.onclick=()=>{ax=b.dataset.ct;flip=false;$$('#cuts button').forEach(x=>x.classList.toggle('on',x===b));$('#cutc').hidden=!ax;
  if(ax){const L=CUTS[ax][2];r.value=Math.round(L[0][1]*1000);$('#cutl').innerHTML=L.map(([t,v])=>`<button data-v="${v}">${t}</button>`).join('');
   $$('#cutl button').forEach(x=>x.onclick=()=>{r.value=Math.round(x.dataset.v*1000);apply(true);lvl()});lvl()}
  else VW&&VW.reset();
  apply(!!ax)});
 r.oninput=()=>{apply(false);lvl()};
 window._cutSet=(a,t)=>{const b=$(`#cuts [data-ct="${a}"]`);if(!b)return;b.click();r.value=Math.round(t*1000);apply(true);lvl()};
 $('#cutf').onclick=()=>{flip=!flip;apply(true)};$('#cuta').onclick=()=>apply(true);
}
/* ========== router ========== */
/* ========== EKSTENSI: ulasan, pencapaian, progres, pengaturan, jalur, bedah, latin 3D ========== */
const TGT=()=>S.tgt||60;
const BOX=[1,2,4,7,15,30];
const addDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return dstr(d)};
const dnum=s=>{const a=(s||'0-0-0').split('-').map(Number);return a[0]*10000+a[1]*100+a[2]};
function revAdd(k){S.rev=S.rev||{};if(!S.rev[k])S.rev[k]={b:0,d:today()};else{S.rev[k].b=0;S.rev[k].d=today()}save()}
function revAns(k,ok){S.rev=S.rev||{};const r=S.rev[k]||{b:0};if(ok){if(r.b>=BOX.length-1){delete S.rev[k];S.mast=(S.mast||0)+1;save();return}r.b++;r.d=addDays(BOX[r.b])}else{r.b=0;r.d=today()}S.rev[k]=r;save()}
const revDue=()=>Object.entries(S.rev||{}).filter(([k,r])=>dnum(r.d)<=dnum(today())).map(([k])=>k);
window._revAdd=revAdd;

/* ---------- Ulasan ---------- */
let RS=null;
function ulasan(){
 const due=revDue(),all=Object.keys(S.rev||{}).length;
 V.innerHTML=`<div class="pgh"><div><span class="eyebrow">Pengulangan berjarak</span><h1>Ulasan</h1><p class="mut">Soal yang salah, struktur yang terlewat, dan istilah Latin yang keliru masuk ke sini, lalu muncul lagi dengan jarak 1 → 2 → 4 → 7 → 15 → 30 hari sampai benar-benar hafal.</p></div></div>
 <div class="stats3"><div class="card"><b>${due.length}</b><span class="mut sm">Jatuh tempo hari ini</span></div><div class="card"><b>${all}</b><span class="mut sm">Total kartu ulasan</span></div><div class="card"><b>${S.mast||0}</b><span class="mut sm">Sudah dikuasai</span></div></div>
 ${due.length?`<button class="btn big" id="rgo">Mulai ulasan (${Math.min(due.length,20)} kartu)</button>`:`<div class="card empty"><h3>Tidak ada ulasan hari ini 🎉</h3><p class="mut">Kerjakan kuis, kuis gambar, atau latihan Latin. Jawaban yang salah otomatis dijadwalkan ulang di sini.</p><div class="row"><button class="btn" data-go="kuis">Bank soal</button><button class="btn g" data-go="latin">Latihan Latin</button></div></div>`}
 ${all?`<h2 style="margin-top:26px">Jadwal kartu</h2><div class="card"><div class="boxes">${BOX.map((d,i)=>{const n=Object.values(S.rev).filter(r=>r.b===i).length;return `<div><b>${n}</b><span class="mut sm">Kotak ${i+1}<br>${d} hari</span></div>`}).join('')}</div></div>`:''}`;
 const g=$('#rgo');if(g)g.onclick=()=>{RS={list:shuf(due).slice(0,20),i:0,ok:0};rdraw()};
}
function rdraw(){
 const n=RS.list.length;
 if(RS.i>=n){V.innerHTML=`<div class="qz"><span class="eyebrow">Ulasan selesai</span><h1>${RS.ok}/${n} benar</h1><p class="mut">Kartu yang benar dijadwalkan lebih jauh; yang salah kembali besok.</p><div class="row"><button class="btn" data-go="ulasan">Kembali ke Ulasan</button><button class="btn g" data-go="beranda">Beranda</button></div></div>`;return}
 const k=RS.list[RS.i],[t,...rest]=k.split(':'),key=rest.join(':');
 const head=`<div class="row" style="justify-content:space-between;margin-bottom:10px"><button class="btn g" data-go="ulasan">← Keluar</button><span class="chip">Kartu ${RS.i+1}/${n} · Benar ${RS.ok}</span></div><div class="bar" style="margin-bottom:16px"><i style="width:${RS.i/n*100}%"></i></div>`;
 const fin=(ok,msg)=>{revAns(k,ok);if(ok){RS.ok++;addXp(6,'+6 XP')}$('#rx').innerHTML=`<div class="ex"><b>${ok?'Tepat.':'Kurang tepat.'}</b> ${msg}</div><button class="btn" id="rn" style="margin-top:12px">${RS.i+1<n?'Kartu berikutnya':'Selesai'}</button>`;$('#rn').onclick=()=>{RS.i++;rdraw();scrollTo(0,0)}};
 if(t==='q'){const q=KUIS[+key];if(!q){RS.i++;return rdraw()}const o=shuf(q[2]);
  V.innerHTML=`<div class="qz">${head}<span class="chip">Bank soal</span><h2 style="margin-top:12px">${q[1]}</h2><div class="qopt">${o.map(x=>`<button class="op" data-o="${escA(x)}">${x}</button>`).join('')}</div><div id="rx"></div></div>`;
  let d=false;$$('.op').forEach(b=>b.onclick=()=>{if(d)return;d=true;const ok=b.dataset.o===q[2][0];$$('.op').forEach(x=>{if(x.dataset.o===q[2][0])x.classList.add('ok');else if(x===b)x.classList.add('no')});fin(ok,q[3])})}
 else if(t==='g'){const [pid,i]=key.split('|');const p=P[pid];if(!p){RS.i++;return rdraw()}const a=p.pins[+i][2],o=opts(pid,+i);
  V.innerHTML=`<div class="qz">${head}${crop(pid,+i,260)}<span class="chip">${p.t}</span><h2 style="margin-top:12px">Struktur yang ditandai adalah…</h2><div class="qopt">${o.map(x=>`<button class="op" data-o="${escA(x)}">${x}</button>`).join('')}</div><div id="rx"></div></div>`;
  let d=false;$$('.op').forEach(b=>b.onclick=()=>{if(d)return;d=true;const ok=b.dataset.o===a;$$('.op').forEach(x=>{if(x.dataset.o===a)x.classList.add('ok');else if(x===b)x.classList.add('no')});fin(ok,`<b>${a}</b> — ${p.pins[+i][3]}`)})}
 else{const [lat,id]=key.split('|');
  V.innerHTML=`<div class="qz">${head}<span class="chip">Istilah Latin</span><h2 style="margin-top:12px">${escA(id)}</h2><p class="mut">Ketik nama Latinnya.</p><input class="tin" id="rin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ketik nama Latin…"><div class="row" style="margin-top:10px"><button class="btn" id="rok">Cek</button></div><div id="rx"></div></div>`;
  const ck=()=>{const v=$('#rin').value;if(!v.trim())return;const ok=norm(v)===norm(lat)||expd(v)===expd(lat);$('#rok').disabled=true;fin(ok,`Jawabannya <b>${escA(lat)}</b>.`)};
  $('#rok').onclick=ck;$('#rin').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();ck()}};$('#rin').focus()}
}

/* ---------- Pencapaian & progres ---------- */
const BADGES=[
['🦴','Kenalan pertama','Ketuk 1 struktur di model 3D',()=>(S.s3||[]).length>=1],
['🔎','Pengamat','Kenali 50 struktur 3D',()=>(S.s3||[]).length>=50],
['🧭','Penjelajah','Kenali 250 struktur 3D',()=>(S.s3||[]).length>=250],
['🏛️','Ahli anatomi','Kenali 1.000 struktur 3D',()=>(S.s3||[]).length>=1000],
['📖','Pembaca','Selesaikan 1 bab',()=>S.read.length>=1],
['📚','Kutu buku','Selesaikan 10 bab',()=>S.read.length>=10],
['🎓','Tamat teori','Selesaikan semua bab',()=>S.read.length>=MATERI.length],
['🔥','Mulai panas','Streak 3 hari',()=>S.streak>=3],
['⚡','Seminggu penuh','Streak 7 hari',()=>S.streak>=7],
['🌋','Tak terbendung','Streak 30 hari',()=>S.streak>=30],
['✍️','Lidah Latin','50 istilah Latin benar',()=>S.lat>=50],
['🏺','Fasih Latin','300 istilah Latin benar',()=>S.lat>=300],
['🎯','Penembak jitu','Akurasi kuis ≥ 80% (min. 30 soal)',()=>(S.qn+S.iq)>=30&&(S.qok+S.iok)/(S.qn+S.iq)>=.8],
['🗂️','Rajin mengulang','Kuasai 25 kartu ulasan',()=>(S.mast||0)>=25],
['🔪','Ahli bedah muda','Selesaikan 1 simulasi bedah',()=>(S.op||[]).length>=1],
['🩺','Ahli bedah','Selesaikan semua simulasi bedah',()=>(S.op||[]).length>=5],
['🗺️','Kartografer','Lihat semua struktur di 1 plate atlas',()=>ATLAS.some(p=>(S.seen[p.id]||[]).length>=p.pins.length)],
['⭐','Level 10','Capai level 10',()=>Math.floor(S.xp/LV)+1>=10]];
async function capai(){
 const got=BADGES.filter(b=>b[3]()).length;const I=await idx3();
 const bySys={};SYSN.forEach(k=>bySys[k]=[0,0]);const seen=new Set(S.s3||[]);const done=new Set();
 I.forEach(x=>{const b=base3(x[0]);if(done.has(b+'|'+x[1]))return;done.add(b+'|'+x[1]);const k=SYSN[x[1]];bySys[k][1]++;if(seen.has(b))bySys[k][0]++});
 const acc=S.qn+S.iq?Math.round((S.qok+S.iok)/(S.qn+S.iq)*100):0;
 V.innerHTML=`<div class="pgh"><div><span class="eyebrow">Progres & pencapaian</span><h1>Perjalananmu</h1><p class="mut">Level ${Math.floor(S.xp/LV)+1} · ${S.xp} XP · ${got}/${BADGES.length} lencana</p></div></div>
 <div class="stats3"><div class="card"><b>${(S.s3||[]).length}</b><span class="mut sm">Struktur 3D dikenali</span></div><div class="card"><b>${S.read.length}/${MATERI.length}</b><span class="mut sm">Bab selesai</span></div><div class="card"><b>${seenN()}/${TOTAL}</b><span class="mut sm">Pin atlas dilihat</span></div><div class="card"><b>${acc}%</b><span class="mut sm">Akurasi kuis (${S.qn+S.iq} soal)</span></div><div class="card"><b>${S.lat}</b><span class="mut sm">Istilah Latin benar</span></div><div class="card"><b>${S.streak}</b><span class="mut sm">Hari beruntun</span></div></div>
 <h2 style="margin-top:24px">Penguasaan per sistem (3D)</h2>
 <div class="card">${SYSN.map(k=>{const [a,t]=bySys[k];const pc=t?Math.round(a/t*100):0;return `<div class="sysb"><span><i style="background:${SYST[k][1]}"></i>${SYST[k][0]}</span><div class="bar"><i style="width:${pc}%;background:${SYST[k][1]}"></i></div><span class="mut sm">${a}/${t}</span></div>`}).join('')}</div>
 <h2 style="margin-top:24px">Lencana</h2>
 <div class="badges">${BADGES.map(b=>{const ok=b[3]();return `<div class="bdg ${ok?'on':''}"><span>${b[0]}</span><b>${b[1]}</b><small class="mut">${b[2]}</small></div>`}).join('')}</div>`;
}

/* ---------- Pengaturan ---------- */
function atur(){
 const th=S.theme||'dark';
 V.innerHTML=`<div class="pgh"><div><span class="eyebrow">Pengaturan</span><h1>Pengaturan</h1></div></div>
 <div class="card setl">
  <div class="setr"><div><b>Tema</b><br><span class="mut sm">Tampilan aplikasi</span></div><div class="seg">${[['dark','Gelap'],['light','Terang'],['auto','Ikuti sistem']].map(([v,t])=>`<button data-th="${v}" class="${th===v?'on':''}">${t}</button>`).join('')}</div></div>
  <div class="setr"><div><b>Kualitas model 3D</b><br><span class="mut sm">HD ±6 juta segitiga (±28 MB total) · Ringan ±1 juta</span></div><div class="seg">${[['hd','HD'],['std','Ringan']].map(([v,t])=>`<button data-q="${v}" class="${Q3D()===v?'on':''}">${t}</button>`).join('')}</div></div>
  <div class="setr"><div><b>Target harian</b><br><span class="mut sm">XP per hari untuk cincin target</span></div><div class="seg">${[30,60,100,150].map(v=>`<button data-tg="${v}" class="${TGT()===v?'on':''}">${v}</button>`).join('')}</div></div>
  <div class="setr"><div><b>Keyboard layar Latin</b><br><span class="mut sm">Pakai keyboard di layar saat latihan Latin (bagus untuk tablet)</span></div><div class="seg">${[['1','Aktif'],['0','Mati']].map(([v,t])=>`<button data-kb="${v}" class="${(S.kbd??(matchMedia('(pointer:coarse)').matches?'1':'0'))===v?'on':''}">${t}</button>`).join('')}</div></div>
  <div class="setr"><div><b>Reset progres</b><br><span class="mut sm">Hapus XP, streak, bab selesai, kartu ulasan di perangkat ini</span></div><button class="btn o" id="rst">Reset</button></div>
 </div>
 <details class="card" style="margin-top:16px"><summary style="font-weight:700;cursor:pointer">Sumber & lisensi</summary><ul class="sm"><li>Model 3D: Z-Anatomy (CC BY-SA 4.0), berbasis BodyParts3D © The Database Center for Life Science (CC BY-SA 2.1 JP).</li><li>Deskripsi struktur bahasa Inggris: Wikipedia (CC BY-SA).</li><li>Galeri: OpenStax Anatomy & Physiology 2e (CC BY-NC-SA 4.0), nonkomersial.</li>${Object.values(SRC).map(s=>`<li>${s}</li>`).join('')}</ul></details>`;
 $$('[data-th]').forEach(b=>b.onclick=()=>{S.theme=b.dataset.th;save();applyTheme();atur()});
 $$('#view [data-q]').forEach(b=>b.onclick=()=>{try{localStorage.setItem('anat-q3',b.dataset.q)}catch(e){}atur()});
 $$('[data-tg]').forEach(b=>b.onclick=()=>{S.tgt=+b.dataset.tg;save();atur()});
 $$('#view [data-kb]').forEach(b=>b.onclick=()=>{S.kbd=b.dataset.kb;save();atur()});
 $('#rst').onclick=()=>{if(confirm('Hapus semua progres di perangkat ini? Tindakan ini tidak bisa dibatalkan.')){const th=S.theme;S={xp:0,day:'',streak:0,dday:'',dx:0,seen:{},read:[],lat:0,qn:0,qok:0,iq:0,iok:0,last:null,v3:1,theme:th};save();hud();toast('Progres direset');atur()}};
}
function applyTheme(){const t=S.theme||'dark';if(t==='auto')document.documentElement.removeAttribute('data-theme');else document.documentElement.dataset.theme=t}

/* ---------- Jalur belajar ---------- */
const JALUR=[['Dasar','Mulai dari bahasa anatomi',['term']],['Muskuloskeletal','Tulang, sendi, otot',['axial','apend','artro','otot1','otot2','d-tengkorak']],['Sistem saraf','Pusat, tepi, otonom',['jsaraf','ssp','d-otak','kranial','spinal','otonom']],['Kardiovaskular & limfatik','Jantung, pembuluh, limfe',['jantung','d-jantung','vaskular','d-pembuluh','limfe']],['Respirasi','Saluran napas & paru',['respi','d-paru']],['Pencernaan','Saluran cerna & kelenjar',['cerna']],['Urogenital','Kemih & reproduksi',['urin','repro','janin']],['Endokrin, indera & kulit','Kelenjar, mata, telinga, kulit',['endo','indera','integ']],['Anatomi regional','Dari kepala sampai kaki',['reg-kepala','reg-thorax','reg-abdomen','reg-atas','reg-bawah']]];
function jalur(){
 let k=0,nextSet=false;
 const sec=JALUR.map(([t,s,ids])=>{const items=ids.map(id=>{const i=MATERI.findIndex(b=>b.id===id);if(i<0)return '';k++;const b=MATERI[i],done=S.read.includes(i);let st=done?'done':'';if(!done&&!nextSet){st='next';nextSet=true}const n3=ORG3D.filter(o=>o[6].includes(b.id)).length;
  return `<button class="jl ${st}" data-go="bab-${i+1}"><span class="jn">${done?'✓':k}</span><span class="jt"><b>${b.t}</b><small class="mut">${b.s}</small>${n3?`<small class="j3">◆ ${n3} model 3D</small>`:''}</span>${st==='next'?'<span class="chip acc">Berikutnya</span>':''}</button>`}).join('');
  const dn=ids.filter(id=>S.read.includes(MATERI.findIndex(b=>b.id===id))).length;
  return `<section class="jsec"><div class="jh"><div><h2>${t}</h2><span class="mut sm">${s}</span></div><span class="chip">${dn}/${ids.length}</span></div>${items}</section>`}).join('');
 V.innerHTML=`<div class="pgh"><div><span class="eyebrow">Jalur belajar</span><h1>Urutan belajar yang disarankan</h1><p class="mut">Ikuti dari atas ke bawah. Setiap bab punya model 3D, mindmap, tabel, poin klinis, dan kuis. Tandai bab selesai di akhir bab untuk membuka langkah berikutnya.</p></div></div>${sec}`;
}

/* ---------- Simulasi bedah (diseksi) ---------- */
const OPS=[
['toraks','Toraks: sternotomi & mediastinum','Dari dinding dada sampai jantung dan mediastinum posterior',['muscular','skeletal','visceral','cardio','nervous'],[
 ['Otot dinding dada','(Pectoralis|Serratus anterior|Subclavius|Deltoid|Platysma|Rectus abdominis|External abdominal oblique)','Insisi kulit, lalu angkat m. pectoralis major & minor serta m. serratus anterior.'],
 ['Otot interkostal','(Intercostal|intercostal|Transversus thoracis|Subcostal|Levatores costarum)','Pisahkan otot interkostal eksterna, interna, dan intima di sela iga.'],
 ['Sternum, iga & klavikula','(rib(\\||$)| rib\\b|Sternum|Costal cartilage|Clavicle)','Sternotomi mediana: belah sternum dan buka sangkar iga.'],
 ['Paru & pleura','(Pleura|lobe of (right|left) lung)','Singkirkan paru kanan dan kiri dari rongga pleura.'],
 ['Timus, jantung & pembuluh besar','(thymus|Thymus|\\batrium\\b|ventricle|leaflet|papillary|coronary|cardiac vein|Ascending aorta|Aortic arch|Pulmonary trunk|pulmonary artery|pulmonary vein|Superior vena cava|brachiocephalic vein|Brachiocephalic trunk|common carotid|subclavian artery|Coronary sinus|Root of)','Buka perikardium (tidak dimodelkan), identifikasi ruang jantung, koroner, dan pembuluh besar, lalu angkat jantung.'],
 ['Mediastinum posterior & diafragma','(Oesophagus|Thoracic aorta|Azygos|azygos|Trachea|bronchus|Diaphragm|Vagus|Phrenic|phrenic|Posterior intercostal|Sympathetic trunk|Thoracic duct|Vertebra T)','Telusuri esofagus, aorta torakal, v. azygos, trakea, n. vagus & n. phrenicus sampai diafragma.']]],
['abdomen','Abdomen: laparotomi','Dinding perut, peritoneum, saluran cerna, organ padat, retroperitoneum',['muscular','visceral','cardio','skeletal','lymph'],[
 ['Dinding perut anterior','(Rectus abdominis|abdominal oblique|Transversus abdominis|Pyramidalis|rectus sheath|Linea alba)','Insisi linea mediana; sisihkan m. rectus, oblikus eksterna, interna, dan transversus.'],
 ['Omentum & peritoneum','(omentum|Omentum|Mesocolon|Peritone|Mesentery)','Angkat omentum mayus dan buka kavum peritoneum.'],
 ['Usus besar & usus halus','(colon|Colon|Caecum|appendix|Meso-appendix|taenia|Jejunum|Ileum|Rectum)','Eksteriorisasi usus: identifikasi sekum, apendiks, kolon, jejunum.'],
 ['Lambung & duodenum','(^Stomach|Duodenum|Oesophagus)','Telusuri lambung dari kardia sampai pilorus dan duodenum berbentuk C.'],
 ['Hati, empedu, pankreas & limpa','(^Liver|Gallbladder|Bile duct|hepatic duct|Cystic duct|Pancrea|Spleen)','Retraksi hati: temukan kandung empedu & segitiga Calot; pankreas dan limpa di belakang lambung.'],
 ['Retroperitoneum','(Kidney|Renal pelvis|Ureter|Suprarenal|Abdominal aorta|Inferior vena cava|renal artery|renal vein|Coeliac|mesenteric artery|common iliac|Psoas|Quadratus lumborum|Lumbar arteries)','Buka retroperitoneum: ginjal, adrenal, ureter, aorta abdominalis dan cabangnya, v. cava inferior.']]],
['kepala','Kepala: kraniotomi','Otot wajah, kelenjar, tengkorak, meninges, otak',['muscular','visceral','skeletal','nervous','cardio'],[
 ['Otot wajah & kulit kepala','(Facial muscles|Epicranius|Occipitofrontalis|Frontalis|Orbicularis|Zygomaticus|Buccinator|Mentalis|Nasalis|Procerus|Risorius|Depressor|Levator labii|Platysma|Temporoparietalis|Auricular muscle)','Refleksikan flap kulit kepala dan otot mimik.'],
 ['Otot pengunyah & kelenjar ludah','(Masseter|Temporalis|pterygoid muscle|Parotid|Submandibular gland|Sublingual)','Angkat m. masseter, m. temporalis, dan kelenjar parotis (perhatikan N. VII di dalamnya).'],
 ['Tengkorak','(Bones of cranium|Cranium|Mandible|Maxilla|Hyoid|Extracranial bones of head|teeth|Incisor|Canine|Premolar|Molar)','Kraniotomi: angkat kalvaria dan tulang wajah.'],
 ['Duramater & sinus vena','(Dura|Falx|Tentorium|Dural venous sinuses|sagittal sinus|Transverse sinus|Sigmoid sinus|Straight sinus|petrosal sinus|Cavernous sinus|Confluence)','Buka duramater; perhatikan falx cerebri, tentorium, dan sinus duramater.'],
 ['Hemisfer serebri','(Telencephalon|Frontal lobe|Parietal lobe|Temporal lobe|Occipital lobe|Limbic lobe|Insula|Interlobar sulci|Commissural|Projection fibres|Corpus callosum)','Angkat hemisfer lapis demi lapis untuk melihat ventrikel dan inti dalam.'],
 ['Inti dalam, batang otak & saraf kranial','(Diencephalon|Thalamus|Hypothalamus|Caudate|Putamen|Globus pallidus|Brainstem|Midbrain|Pons|Medulla oblongata|Cerebellum|cerebell|Cranial nerves|nerve \\((I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII)\\)|ventricle|Optic chiasm)','Identifikasi talamus, ganglia basalis, batang otak, serebelum, dan 12 saraf kranial.']]],
['leher','Leher: diseksi segitiga leher','Otot superfisial, selubung karotis, tiroid, laring',['muscular','visceral','cardio','nervous','skeletal'],[
 ['Platysma & sternokleidomastoid','(Platysma|Sternocleidomastoid|Trapezius)','Refleksikan platysma, lalu m. sternocleidomastoideus.'],
 ['Otot infrahioid & suprahioid','(Infrahyoid|Suprahyoid|Sternohyoid|Sternothyroid|Thyrohyoid|Omohyoid|Digastric|Stylohyoid|Mylohyoid|Geniohyoid)','Angkat otot strap (infrahioid) yang menutupi tiroid.'],
 ['Tiroid & paratiroid','(Thyroid gland|parathyroid)','Identifikasi lobus tiroid, isthmus, dan kelenjar paratiroid di belakangnya.'],
 ['Selubung karotis','(common carotid|Common carotid|Internal carotid|External carotid|internal jugular|Internal jugular|Vagus nerve|Ansa cervicalis|superior thyroid|Facial artery|Lingual artery)','Buka selubung karotis: a. carotis communis, v. jugularis interna, n. vagus.'],
 ['Laring, faring & trakea','(Thyroid cartilage|Cricoid|Arytenoid|Epiglottis|Laryngeal|pharynx|Pharynx|constrictor|Trachea|Oesophagus|Hyoid)','Telusuri laring, faring, trakea, dan esofagus servikal.'],
 ['Skalenus & pleksus brakialis','(Scalene|scalene|Brachial plexus|brachial plexus|subclavian artery|Vertebra C|Phrenic nerve|Longus colli|Longus capitis)','Di dasar leher: m. scalenus, radiks pleksus brakialis, a. subclavia, n. phrenicus.']]],
['tungkai','Tungkai bawah: paha & betis','Otot superfisial, otot dalam, pembuluh & saraf, tulang',['muscular','cardio','nervous','skeletal'],[
 ['Otot superfisial paha & bokong','(Sartorius|Rectus femoris|Vastus lateralis|Vastus medialis|Gracilis|Tensor fasciae latae|Gluteus maximus|Biceps femoris|Semitendinosus|Adductor longus|Iliotibial)','Angkat m. gluteus maximus, sartorius, kuadrisep superfisial, dan hamstring.'],
 ['Otot dalam paha & panggul','(Vastus intermedius|Adductor (brevis|magnus)|Semimembranosus|Gluteus (medius|minimus)|Piriformis|Gemellus|Obturator (internus|externus)|Quadratus femoris|Pectineus|Iliopsoas|Iliacus|Psoas major)','Lapisan dalam: gluteus medius/minimus, rotator eksternal, adduktor magnus, iliopsoas.'],
 ['Otot tungkai bawah','(Gastrocnemius|Soleus|Plantaris|Popliteus|Tibialis (anterior|posterior)|Fibularis|Extensor digitorum longus|Extensor hallucis longus|Flexor digitorum longus|Flexor hallucis longus|Calcaneal tendon)','Kompartemen anterior, lateral, dan posterior tungkai.'],
 ['Pembuluh & saraf tungkai','(Femoral artery|Femoral vein|Deep femoral|Popliteal artery|Popliteal vein|tibial artery|Fibular artery|Dorsalis pedis|saphenous vein|Femoral nerve|Sciatic|Tibial nerve|fibular nerve|Saphenous nerve|Obturator nerve|Sural nerve|gluteal (artery|nerve)|circumflex femoral|External iliac)','Telusuri a./v. femoralis, a. poplitea, n. ischiadicus dan percabangannya.'],
 ['Tulang tungkai','(Hip bone|Femur|Patella|Tibia|Fibula|Talus|Calcaneus|Navicular bone|Cuboid bone|cuneiform bone|Metatarsal|phalanx of .*of foot)','Sisa rangka: os coxae, femur, patela, tibia, fibula, tulang kaki.']]]];
let OP=null;
function bedah(){
 V.innerHTML=`<div class="pgh"><div><span class="eyebrow">Simulasi pembedahan</span><h1>Diseksi 3D lapis demi lapis</h1><p class="mut">Pilih area, lalu gunakan <b>Pisau</b> untuk mengangkat struktur satu per satu, atau angkat satu lapisan sekaligus mengikuti langkah diseksi. Seperti ruang diseksi kadaver, tetapi bisa diulang.</p></div></div>
 <div class="opgrid">${OPS.map(o=>`<button class="opc ${(S.op||[]).includes(o[0])?'done':''}" data-op="${o[0]}"><b>${o[1]}</b><small class="mut">${o[2]}</small><small class="j3">${o[4].length} langkah${(S.op||[]).includes(o[0])?' · ✓ selesai':''}</small></button>`).join('')}</div>
 <div id="opw" hidden>
  <div class="bgrid">
   <div class="bv">${orgViewerHTML()}<div class="row tools3"><div class="seg" id="tool"><button data-tl="lihat" class="on">🔍 Pinset (lihat)</button><button data-tl="pisau">🔪 Pisau (angkat)</button></div><button class="btn g" id="opu">↶ Urungkan</button><button class="btn g" id="opr">Ulangi dari awal</button></div>
</div>
   <aside class="bs"><div class="card"><div class="row" style="justify-content:space-between"><h3 id="opt" style="margin:0"></h3><span class="chip" id="opc"></span></div><div class="bar" style="margin:10px 0"><i id="opb" style="width:0"></i></div><ol class="steps" id="ops"></ol></div></aside>
  </div>
 </div>`;
 $$('[data-op]').forEach(b=>b.onclick=()=>startOp(b.dataset.op));
}
async function startOp(id){
 const o=OPS.find(x=>x[0]===id);if(!o)return;
 $$('[data-op]').forEach(b=>b.classList.toggle('on',b.dataset.op===id));$('#opw').hidden=false;
 OP={id,o,res:o[4].map(l=>new RegExp(l[1])),stack:[],tool:'lihat'};
 const all=new RegExp(o[4].map(l=>l[1]).join('|'));
 $('#opt').textContent=o[1];
 const box=$('#o3v'),pg=$('#o3pg');box.hidden=false;pg.style.display='';pg.textContent='Menyiapkan meja operasi…';
 $('#o3i').innerHTML=`<p class="mut sm" style="margin:0">Mode <b>Pinset</b>: ketuk struktur untuk melihat namanya. Mode <b>Pisau</b>: ketuk struktur untuk mengangkatnya.</p><div id="o3s"></div>`;
 setTimeout(()=>box.scrollIntoView({behavior:'smooth',block:'start'}),60);
 await lat3();
 if(!OV){let mod;try{mod=await import('./viewer3d.js')}catch(e){pg.textContent='3D tidak dapat dimuat.';return}
  if(!$('#o3v'))return;
  OV=mod.createViewer($('#o3v'),{quality:Q3D(),label:i=>nmL(i.name),onSelect:(inf,user)=>{
   if(OP&&OP.tool==='pisau'&&inf&&!inf.lm&&user){const nm=inf.name;OV.setVis(n=>n===nm,false);OP.stack.push([nm]);addXp(1);toast('🔪 Diangkat: '+nmL(nm));opDraw();return}
   window._o3Sel&&window._o3Sel(inf)}});
  window._o3Sel=async inf=>{const s=$('#o3s');if(!s)return;if(!inf){s.innerHTML='';return}const b=base3(inf.name),T=await tree3();s.innerHTML=`<div class="o3p"><span class="chip">${KAT3[inf.c]||'Struktur'}</span><b>${escA(nmL(inf.name))}</b><span class="mut sm">${escA(nm3(inf.name))}</span>${deskHTML(b,inf.g)}</div>`};
  $('#o3r').onclick=()=>OV.reframe();$$('#o3v [data-ov]').forEach(b=>b.onclick=()=>OV.reframe(b.dataset.ov.split(',').map(Number)));
  $('#o3c').onclick=async e=>{const on=!OV.orgCtx;e.target.classList.toggle('on',on);OV.setCtx(on)};
  $('#o3l').onclick=e=>{OV.showLM(!OV.lmOn);e.target.classList.toggle('on',OV.lmOn)};$('#o3f').hidden=true;
  $$('#tool [data-tl]').forEach(b=>b.onclick=()=>{OP.tool=b.dataset.tl;$$('#tool button').forEach(x=>x.classList.toggle('on',x===b));$('#o3v').classList.toggle('scalpel',OP.tool==='pisau');toast(OP.tool==='pisau'?'Pisau aktif: ketuk struktur untuk mengangkat':'Pinset: ketuk untuk melihat nama')});
  $('#opu').onclick=()=>{const l=OP.stack.pop();if(!l)return toast('Belum ada yang diangkat');const set=new Set(l);OV.setVis(n=>set.has(n),true);opDraw()};
  $('#opr').onclick=()=>startOp(OP.id);
  $('#oex').oninput=e=>{OV.setExplode(e.target.value/100);$('#oexv').textContent=e.target.value+'%'};
 }
 $('#oex').value=0;$('#oexw').hidden=false;OV.setExplode(0);
 for(const sy of o[3]){pg.textContent='Memuat '+SYST[sy][0]+'…';try{await OV.load(sy,p=>{pg.textContent='Memuat '+SYST[sy][0]+' '+Math.round(p*100)+'%'})}catch(e){}}
 if(!OP||OP.id!==id)return;pg.style.display='none';
 OV.organ((n,g)=>all.test(base3(n)+'|'+g.join('/')),false,false,true);OV.resetExplodeCentre();
 opDraw();
}
function opLayer(i){const re=OP.res[i];return OV.meshes.filter(m=>!/\.[oe]\d*[lr]?$/.test(m.userData.name)&&re.test(base3(m.userData.name)+'|'+(m.userData.g||[]).join('/'))&&!OP.res.slice(0,i).some(r=>r.test(base3(m.userData.name)+'|'+(m.userData.g||[]).join('/'))))}
function opDraw(){
 if(!OP||!OV)return;const L=OP.o[4];let doneN=0;
 const rows=L.map((l,i)=>{const ms=opLayer(i),left=ms.filter(m=>m.visible).length,tot=ms.length,done=tot>0&&left===0;if(done)doneN++;
  return `<li class="${done?'done':''}"><div><b>${l[0]}</b><small class="mut">${l[2]}</small><small class="j3">${tot?`${tot-left}/${tot} struktur diangkat`:'tidak tersedia di model'}</small></div><div class="row" style="gap:6px">${tot?`<button class="btn sm2" data-lay="${i}" data-v="${done?1:0}">${done?'Kembalikan':'Angkat lapisan'}</button><button class="btn g sm2" data-foc="${i}">Lihat</button>`:''}</div></li>`}).join('');
 $('#ops').innerHTML=rows;$('#opc').textContent=doneN+'/'+L.length+' langkah';$('#opb').style.width=doneN/L.length*100+'%';
 $$('[data-lay]').forEach(b=>b.onclick=()=>{const i=+b.dataset.lay,show=b.dataset.v==='1';const ms=opLayer(i).filter(m=>m.visible!==show);ms.forEach(m=>m.visible=show);if(!show){OP.stack.push(ms.map(m=>m.userData.name));addXp(3,'Lapisan diangkat: '+L[i][0])}OV.setVis(()=>false,false);opDraw()});
 $$('[data-foc]').forEach(b=>b.onclick=()=>{const ms=opLayer(+b.dataset.foc);const set=new Set(ms.filter(m=>m.visible).map(m=>m.userData.name));if(!set.size)return toast('Lapisan ini sudah diangkat');OV.pickSet(n=>set.has(n),L[+b.dataset.foc][0])});
 if(doneN===L.length){S.op=S.op||[];if(!S.op.includes(OP.id)){S.op.push(OP.id);addXp(50,'🩺 Simulasi selesai! +50 XP')}}
}

/* ---------- Keyboard layar ---------- */
function kbdHTML(){const R=['qwertyuiop','asdfghjkl','zxcvbnm'];return `<div class="kbd" id="kbd">${R.map((r,i)=>`<div class="kr">${i===2?'<button data-k="." class="kk">.</button>':''}${[...r].map(c=>`<button data-k="${c}" class="kk">${c}</button>`).join('')}${i===2?'<button data-k="⌫" class="kk w" aria-label="Hapus">⌫</button>':''}</div>`).join('')}<div class="kr"><button data-k="hint" class="kk w2">Petunjuk</button><button data-k=" " class="kk sp">spasi</button><button data-k="ok" class="kk w2 acc">Cek ↵</button></div></div>`}
function kbdWire(inp,onEnter,onHint){$$('#kbd [data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(k==='ok')return onEnter();if(k==='hint')return onHint();if(k==='⌫')inp.value=inp.value.slice(0,-1);else inp.value+=k;inp.dispatchEvent(new Event('input'))})}

/* ---------- Video sistem organ ---------- */
const VCL=location.hostname.includes('claude'),vsrc=v=>VCL&&VBLOB[v[0]]?VBLOB[v[0]]:`video/${v[0]}.mp4?v=${v[7]?1:2}`,vimg=id=>VCL&&VBLOB[id+'.webp']||`video/${id}.webp?v=2`,VJ=[['anatomi','Anatomi','Tiap struktur dipasang satu per satu dengan istilah medisnya.'],['pembuluh','Pembuluh darah','Telusuri arteri dan vena cabang demi cabang, sampai dinding dan kapilernya.'],['fisiologi','Fisiologi','Cara kerja tiap organ, dari sel sampai grafik yang bergerak.']],vj=v=>v[7]||'anatomi',vdur=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function vcard(v){return `<button class="vcd" data-go="video-${v[0]}"><span class="vth"><img src="${vimg(v[0])}" alt="" loading="lazy"><i class="vpl" aria-hidden="true"></i><em>${vdur(v[5])}</em></span><b>${v[1]}</b><small>${(S.vid||[]).includes(v[0])?'✓ Sudah ditonton':v[2]}</small></button>`}
function video(){
 const J=VJ.find(x=>x[0]===S.vj)||VJ[0],L=VIDEO.filter(v=>vj(v)===J[0]),sn=v=>(S.vid||[]).includes(v[0]),n=VIDEO.filter(sn).length,G=[...new Set(L.map(v=>v[3]))];
 V.innerHTML=`<div class="pgh"><div><h1>Video</h1><p class="mut">${VIDEO.length} video dengan narasi, dua sampai empat menit. ${n} sudah ditonton.</p></div></div>
 <div class="vtab" role="tablist" aria-label="Jenis video">${VJ.map(x=>`<button role="tab" aria-selected="${x===J}" class="${x===J?'on':''}" data-vj="${x[0]}">${x[1]}<em>${VIDEO.filter(v=>vj(v)===x[0]).length}</em></button>`).join('')}</div><p class="mut" style="margin:12px 0 0">${J[2]}</p>
 ${G.map(g=>`${G.length>1?`<h2>${g}</h2>`:'<div style="height:16px"></div>'}<div class="vgrid">${L.filter(v=>v[3]===g).map(vcard).join('')}</div>`).join('')}`;
 $$('[data-vj]').forEach(b=>b.onclick=()=>{S.vj=b.dataset.vj;save();video();$(`[data-vj="${S.vj}"]`).focus()});
}
function videoPg(id){
 const v=VIDEO.find(v=>v[0]===id),SL=VIDEO.filter(x=>vj(x)===vj(v)),nx=SL[(SL.indexOf(v)+1)%SL.length],pr=VIDEO.filter(x=>x!==v&&(vj(x)==='fisiologi')!==(vj(v)==='fisiologi')&&x[4][0]===v[4][0]).slice(0,3),bs=v[4].map(b=>[MATERI.findIndex(m=>m.id===b),b]).filter(x=>x[0]>=0);
 V.innerHTML=`<button class="btn g" data-go="video">← Semua video</button><div class="vpg"><div class="vbox"><video id="vv" controls playsinline preload="metadata" poster="${vimg(id)}" src="${vsrc(v)}"></video><p class="mut sm" id="vmsg" role="status"></p></div>
 <div><h1>${v[1]}</h1><p class="intro">${v[2]}.</p><div class="row" role="group" aria-label="Kecepatan putar">${[.75,1,1.25,1.5].map(r=>`<button class="btn ${r===1?'':'g'} vsp" data-r="${r}" aria-pressed="${r===1}">${String(r).replace('.',',')}×</button>`).join('')}</div>
 <h2>Lanjut belajar</h2><div class="vln">${bs.map(([n])=>`<button class="btn g" data-go="bab-${n+1}">Bab ${n+1}: ${MATERI[n].t}</button>`).join('')}${bs[0]&&KUIS.some(q=>q[0]===bs[0][1])?`<button class="btn" data-kb="${bs[0][1]}">Kerjakan kuisnya</button>`:''}${pr.map(x=>`<button class="btn g" data-go="video-${x[0]}">${vj(x)==='fisiologi'?'Fisiologinya':'Anatominya'}: ${x[1]}</button>`).join('')}<button class="btn o" data-go="video-${nx[0]}">Video berikutnya: ${nx[1]} →</button></div>
 <details class="card vtx"><summary>Naskah video</summary>${v[6].map(x=>`<p>${escA(x)}</p>`).join('')}</details>
 <p class="mut sm">Suara narasi sintetis (Supertonic 3). Model 3D: Z-Anatomy (CC BY-SA 4.0), berbasis BodyParts3D © DBCLS.${id==='wanita'?' Uterus, tuba, ovarium, dan vagina di video ini adalah model ilustrasi.':id==='kemih'?' Nefron adalah model ilustrasi.':id==='jantung'?' Sistem konduksi adalah model ilustrasi.':id==='limfatik'?' Duktus limfatik dan kuman adalah model ilustrasi.':id==='paru'?' Alveoli dan kapiler adalah model ilustrasi.':id==='telinga'?' Liang telinga adalah model ilustrasi.':v[8]?' '+v[8]:''}</p></div></div>`;
 const e=$('#vv'),msg=$('#vmsg');let tr=0;
 e.onerror=async()=>{if(tr++)return msg.textContent='Video gagal dimuat. Periksa koneksi, lalu buka lagi halaman ini.';msg.textContent='Memuat video…';
  try{const r=await fetch(vsrc(v));if(!r.ok)throw 0;const u=URL.createObjectURL(new Blob([await r.arrayBuffer()],{type:'video/mp4'}));if(!e.isConnected)return URL.revokeObjectURL(u);e.src=u;msg.textContent=''}catch(_){msg.textContent='Video gagal dimuat. Periksa koneksi, lalu buka lagi halaman ini.'}};
 $$('.vsp').forEach(b=>b.onclick=()=>{e.playbackRate=e.defaultPlaybackRate=+b.dataset.r;$$('.vsp').forEach(x=>{x.classList.toggle('g',x!==b);x.setAttribute('aria-pressed',x===b)})});
 e.ontimeupdate=()=>{if(e.duration&&e.currentTime>e.duration*.9){S.vid=S.vid||[];if(!S.vid.includes(id)){S.vid.push(id);addXp(15,'+15 XP · video selesai')}}};
}

function route(){
 const h=location.hash.slice(1)||'beranda';let m;
 const tab=h.startsWith('video')?'video':h.startsWith('atlas')||h==='galeri'?'atlas':h.startsWith('bab')?'materi':h;$('#more')&&$('#more').classList.remove('on');
 $$('.nv').forEach(n=>n.classList.toggle('on',n.dataset.go===tab));
 $$('.lbx').forEach(x=>x.remove());AV=null;if(VW&&h!=='model'){VW.dispose();VW=null}if(OV){OV.dispose();OV=null}
 if((m=h.match(/^atlas-(.+)$/))&&P[m[1]])plate(m[1]);
 else if((m=h.match(/^bab-(\d+)$/))&&MATERI[m[1]-1])bab(m[1]-1);
 else if((m=h.match(/^video-(.+)$/))&&VIDEO.some(v=>v[0]===m[1]))videoPg(m[1]);
 else if(h==='kuis'&&KB!=null){const b=KB;KB=null;kuisT(b)}
 else ({atlas:atlasList,materi:materiList,latin,kuis:kuisHome,cari,model,galeri,organ:organPage,ulasan,capai,atur,jalur,bedah,video}[h]||beranda)();
 window.claude?.hot?.snapshot?.(()=>({h:location.hash}));
}
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-go],[data-pi],[data-si],[data-s],[data-kb],[data-m3],[data-lb],[data-q3]');if(!t)return;
 if(t.dataset.go){e.preventDefault();if(t.dataset.vk)S.vj=t.dataset.vk;go(t.dataset.go)}
 else if(t.dataset.pi!=null)sel(+t.dataset.pi,false);
 else if(t.dataset.si!=null)sel(+t.dataset.si,true);
 else if(t.dataset.s){const[p,i]=t.dataset.s.split('|');PEND=+i;go('atlas-'+p)}
 else if(t.dataset.kb!=null){KB=t.dataset.kb;go('kuis')}
 else if(t.dataset.m3){const b=MATERI.find(x=>x.id===t.dataset.m3);PRE3D=b?b.d3:null;PCUT=b&&b.c3||null;PLM=b&&b.lm||null;PSEL=b&&b.s3||null;go('model')}
 else if(t.dataset.lb){lightbox(t.dataset.lb)}
 else if(t.dataset.q3){PRE3D=null;PSEL=t.dataset.q3;go('model')}
});
addEventListener('hashchange',route);
applyTheme();
$('#moreb').onclick=e=>{e.stopPropagation();$('#more').classList.toggle('on')};$('#more').onclick=e=>{if(e.target.id==='more')$('#more').classList.remove('on')};
const _hud=hud;hud=function(){_hud();const n=revDue().length;const e=$('#nRev');e&&(e.textContent=n||'')};
hud();
const start=d=>{if(d&&d.h&&!location.hash)history.replaceState(null,'',d.h);route()};
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
