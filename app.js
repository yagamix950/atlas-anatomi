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
const LV=300,TARGET=60;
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
function beranda(){
 const h=new Date().getHours(),sap=h<11?'Selamat pagi':h<15?'Selamat siang':h<19?'Selamat sore':'Selamat malam';
 const dx=S.dday===today()?S.dx:0,pc=Math.min(100,Math.round(dx/TARGET*100));
 let cont='';
 if(S.last&&S.last.t==='p'&&P[S.last.id]){const p=P[S.last.id];cont=`<div class="cont"><img src="${img(p.id)}" alt=""><div style="flex:1"><span class="mut sm">Lanjutkan atlas</span><h3 style="margin:2px 0">${p.t}</h3><span class="mut sm">${(S.seen[p.id]||[]).length}/${p.pins.length} struktur dipelajari</span></div><button class="btn" data-go="atlas-${p.id}">Buka</button></div>`}
 else{const n=S.last&&S.last.t==='b'?S.last.n:Math.max(0,MATERI.findIndex((_,i)=>!S.read.includes(i)));const b=MATERI[n]||MATERI[0];cont=`<div class="cont"><img src="${img((b.fig||['rangka'])[0])}" alt=""><div style="flex:1"><span class="mut sm">Lanjutkan materi</span><h3 style="margin:2px 0">Bab ${n+1} · ${b.t}</h3><span class="mut sm">${b.s}</span></div><button class="btn" data-go="bab-${n+1}">Buka</button></div>`}
 V.innerHTML=`<section class="hero"><div>
 <div class="row"><span class="chip r">${S.streak?'🔥 '+S.streak+' hari beruntun':'Mulai streak hari ini'}</span><span class="chip">2.300+ struktur 3D · ${TOTAL} pin 2D</span></div>
 <h1 style="margin-top:14px">${sap}, siap menghafal anatomi?</h1>
 <p class="mut">Model 3D seluruh tubuh, atlas bergambar, ${MATERI.length} bab materi dari kepala sampai kaki, dan latihan untuk Kedokteran, Keperawatan, dan Kebidanan.</p>
 <div class="row" style="margin-top:12px;gap:14px"><div class="ringw" style="--p:${pc}"><div style="width:58px;height:58px;border-radius:50%;background:conic-gradient(var(--red) ${pc}%,var(--ln) 0);display:grid;place-items:center"><span style="width:44px;height:44px;border-radius:50%;background:var(--pn);display:grid;place-items:center;font:700 12px Sora">${pc}%</span></div></div><div><b>Target hari ini</b><br><span class="mut sm">${dx}/${TARGET} XP</span></div></div>
 ${cont}</div>
 <div class="pic" style="flex-direction:column;gap:10px"><img src="${img('rangka')}" alt="Ilustrasi kerangka manusia tampak depan" style="max-height:300px"><div class="row" style="justify-content:center"><button class="btn" data-go="model">Anatomi 3D</button><button class="btn g" data-go="organ">Organ 3D</button></div></div></section>
 <div class="stats">
 <div class="card"><b>${Math.floor(S.xp/LV)+1}</b><span class="mut sm">Level · ${S.xp} XP</span><div class="bar" style="margin-top:8px"><i style="width:${(S.xp%LV)/LV*100}%"></i></div></div>
 <div class="card"><b>${seenN()}<span class="mut" style="font-size:15px">/${TOTAL}</span></b><span class="mut sm">Struktur dipelajari</span></div>
 <div class="card"><b>${S.read.length}<span class="mut" style="font-size:15px">/${MATERI.length}</span></b><span class="mut sm">Bab selesai</span></div>
 <div class="card"><b>${S.qn+S.iq?Math.round((S.qok+S.iok)/(S.qn+S.iq)*100)+'%':'–'}</b><span class="mut sm">Akurasi kuis</span></div></div>
 <div class="sec-h"><h2>Cara belajar di sini</h2></div>
 <div class="how">
  <button data-go="model"><span class="ic" style="background:#3ad1ff">3D</span><b>Anatomi 3D</b><span class="mut sm">Putar seluruh tubuh, nyalakan tulang–otot–saraf–organ, ketuk untuk nama</span></button>
  <button data-go="galeri"><span class="ic" style="background:${C[4]}">G</span><b>Galeri 400+ gambar</b><span class="mut sm">Gambar berlabel OpenStax per bab</span></button>
  <button data-go="atlas"><span class="ic" style="background:${C[0]}">A</span><b>Atlas bergambar</b><span class="mut sm">${TOTAL} struktur di ${ATLAS.length} ilustrasi — perbesar, ketuk pin, baca keterangannya</span></button>
  <button data-go="materi"><span class="ic" style="background:${C[1]}">M</span><b>Materi ${MATERI.length} bab</b><span class="mut sm">Subbab, tabel, mindmap, poin klinis per prodi</span></button>
  <button data-go="latin"><span class="ic" style="background:${C[2]}">L</span><b>Hafal istilah Latin</b><span class="mut sm">Lihat gambar, ketik nama Latinnya</span></button>
  <button data-go="kuis"><span class="ic" style="background:${C[3]}">K</span><b>Kuis teori & gambar</b><span class="mut sm">${KUIS.length} soal + tebak struktur dari gambar</span></button>
 </div>
 <div class="sec-h"><h2>Sistem tubuh</h2><button class="btn g" data-go="atlas">Semua plate</button></div>
 <div class="plates">${GRUP.map(g=>{const ps=ATLAS.filter(p=>p.g===g);return `<button class="pl" data-go="atlas-${ps[0].id}"><img src="${img(ps[0].id)}" alt="" loading="lazy"><b>${g}</b><small>${ps.length} plate · ${ps.reduce((a,p)=>a+p.pins.length,0)} struktur</small></button>`}).join('')}</div>`;
}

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
 const b=MATERI[n];if(!b)return materiList();const OL=ORG3D.filter(o=>o[6].includes(b.id));S.last={t:'b',n};save();
 const [r,br]=b.mm;
 V.innerHTML=`<div class="read"><div class="row" style="justify-content:space-between"><button class="btn g" data-go="materi">← Semua bab</button><span class="chip">${b.g}</span></div>
 <p class="mut" style="margin:16px 0 4px;font-weight:700">BAB ${n+1}</p><h1>${b.t}</h1><p class="intro">${b.intro}</p>
 <nav class="toc" aria-label="Isi bab"><a href="#m-mm">Mindmap</a>${OL.length?'<a href="#m-3d">Model 3D</a>':''}${b.sec.map((s,i)=>`<a href="#m-${i}">${s[0]}</a>`).join('')}<a href="#m-kl">Klinis</a><a href="#m-pp">Poin penting</a><a href="#m-gal">Galeri</a></nav>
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
  $('#o3f').onclick=()=>{const c=OV._cur;const oo=ORG3D.find(x=>x[0]===c);POG=c;PRE3D=oo?oo[4]:null;go('model')};
 }
 OV._cur=id;
 try{for(const sy of o[4]){await OV.load(sy,p=>{pg.textContent='Memuat '+Math.round(p*100)+'%'})}}catch(e){pg.textContent='Model gagal dimuat. Periksa koneksi lalu coba lagi.';return}
 if(OV._cur!==id||!$('#o3v'))return;
 pg.style.display='none';
 const n=OV.organ(orgFn(o),$('#o3c').classList.contains('on'),(window.ORG3D_ONE||[]).includes(id),(window.ORG3D_NODEF||[]).includes(id));
 if(!n)$('#o3s').innerHTML='<p class="mut sm">Struktur ini tidak tersedia di model 3D.</p>';
}
let TREEP=null;
const tree3=()=>TREEP||(TREEP=fetch('3d/tree.json').then(r=>r.json()).then(T=>{const C={};for(const[c,p] of Object.entries(T))(C[p]=C[p]||[]).push(c);for(const k in C)C[k].sort();return {P:T,C}}).catch(()=>({P:{},C:{}})));
const DK=(b,g)=>{const D=window.DESKID||{};const up=t=>t.charAt(0).toUpperCase()+t.slice(1);
 return D[b]||D[up(b.replace(/^(Left|Right) /,''))]||(/left atrioventricular valve/i.test(b)&&D['Left atrioventricular valve'])||(/leaflet of pulmonary valve/i.test(b)&&D['Pulmonary valve'])||(g&&g[0]&&D[g[0]])||(/pulmonary vein/i.test(b)&&D['pulmonary vein'])||(/papillary/i.test(b)&&D['papillary'])||null};
function deskHTML(b,g){const d=DK(b,g);if(!d)return '';const row=(t,v)=>v&&v!=='—'?`<div><b>${t}</b>${escA(v)}</div>`:'';
 return `<p class="dk0">${escA(d[0])}</p><div class="lmx">${row(/^V\.|^Vv\.|vena|anak sungai/i.test(d[0]+d[1])&&/Anak sungai/.test(d[1])?'Anak sungai / muara':'Percabangan / isi',d[1])}${row('Memperdarahi / fungsi',d[2])}${row('Klinis',d[3])}</div>`}
function treeHTML(b,T){if(!T)return '';const p=T.P[b],ch=[...new Set(T.C[b]||[])];if(!p&&!ch.length)return '';
 return `<div class="tr3">${p?`<div class="trp"><span>Cabang dari</span><button class="nv up" data-nav="${escA(p)}">↑ ${escA(nmL(p))}</button></div>`:''}${ch.length?`<div class="trp"><span>Percabangan (${ch.length})</span></div><div class="nvw">${ch.map(c=>`<button class="nv" data-nav="${escA(c)}">${escA(nmL(c))}</button>`).join('')}</div><button class="nv all" data-sub="${escA(b)}">✦ Sorot seluruh percabangan</button>`:''}</div>`}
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
 V.innerHTML=`<div class="m3h"><div><h1 style="margin:0">Organ 3D</h1><p class="mut sm" style="margin:2px 0 0">${ORG3D.filter(o=>o[3]!=='_').length} organ & struktur · model HD terisolasi</p></div><button class="btn g" data-go="model">3D seluruh tubuh</button></div>
 ${orgViewerHTML()}
 <input class="srch" id="ogs" type="search" placeholder="Cari organ: jantung, koklea, paratiroid…" aria-label="Cari organ" style="margin:14px 0 4px">
 <div id="ogl">${ORGCAT().map(c=>`<h2 class="ogh">${c}</h2><div class="o3chips">${orgChips(ORG3D.filter(o=>o[3]===c))}</div>`).join('')}</div>
 <p class="credit">Model: Z-Anatomy (CC BY-SA 4.0) berbasis BodyParts3D, DBCLS. Model anatomi pria; organ reproduksi wanita belum tersedia dalam 3D.</p>`;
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
function latin(){
 const gs=['Semua',...GRUP,'Istilah dasar'];
 V.innerHTML=`<h1>Hafal istilah Latin</h1><p class="mut">Lihat struktur yang ditandai, baca artinya, lalu ketik nama Latinnya. ${LUNIQ.length} istilah. Singkatan N., M., A., V., Lig. boleh ditulis lengkap.</p>
 <div class="row" style="margin:0 0 16px"><label class="sm mut" for="lg">Topik</label><select class="sel" id="lg">${gs.map(g=>`<option>${g}</option>`).join('')}</select><span class="chip" id="lsc">Benar 0 · Combo 0</span></div>
 <div class="ty"><div id="lpic"></div><span class="chip" id="lct"></span><p class="q" id="lq"></p><div class="ans" id="lans" aria-hidden="true"></div>
 <input class="tin" id="lin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="ketik nama Latin…" aria-label="Jawaban istilah Latin">
 <div class="row" style="justify-content:center;margin-top:12px"><button class="btn g" id="lh">Petunjuk</button><button class="btn" id="lok">Cek</button><button class="btn g" id="lsk">Lewati</button></div><div class="fb" id="lfb"></div></div>`;
 LQ={pool:shuf(LUNIQ),i:0,ok:0,combo:0,hint:0,done:false};
 $('#lg').onchange=e=>{const g=e.target.value;LQ.pool=shuf(g==='Semua'?LUNIQ:LUNIQ.filter(x=>x.g===g));LQ.i=0;lnext(true)};
 $('#lin').oninput=ldraw;$('#lin').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();LQ.done?lnext():lcheck()}};
 $('#lok').onclick=()=>LQ.done?lnext():lcheck();
 $('#lsk').onclick=()=>{if(LQ.done)return lnext();LQ.combo=0;LQ.done=true;$('#lfb').innerHTML=`Jawabannya: <b>${cur().lat}</b>`;$('#lok').textContent='Lanjut';ldraw()};
 $('#lh').onclick=()=>{LQ.hint=Math.min(LQ.hint+1,cur().lat.length);ldraw()};
 lnext(true);
}
const cur=()=>LQ.pool[LQ.i%LQ.pool.length];
function lnext(first){
 if(!first)LQ.i++;LQ.hint=0;LQ.done=false;const x=cur();
 $('#lpic').innerHTML=x.p?crop(x.p,x.i,230):'';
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
 else{i.className='tin';void i.offsetWidth;i.className='tin no';LQ.combo=0;$('#lfb').textContent='Belum tepat. Huruf merah menunjukkan yang salah, atau pakai Petunjuk.'}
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
  if(QS.k==='t'){S.qn++;if(ok){S.qok++;QS.ok++;addXp(10,'+10 XP')}else save()}else{S.iq++;if(ok){S.iok++;QS.ok++;addXp(5,'+5 XP')}else save()}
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
  $('#rs').innerHTML=(r.length?r.map(x=>x.k==='s'?`<button data-s="${x.p}|${x.i}"><img src="${img(x.p)}" alt=""><span><b>${x.t}</b><br><span class="mut sm">${x.s}</span></span></button>`:`<button data-go="bab-${x.i+1}"><img src="${img((MATERI[x.i].fig||['rangka'])[0])}" alt=""><span><b>${x.t}</b><br><span class="mut sm">${x.s}</span></span></button>`).join(''):'<p class="mut">Tidak ada di atlas 2D & materi.</p>')+'<div class="res" id="rs3x"></div>'};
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
 V.innerHTML=`<div class="m3h"><div><h1 style="margin:0">Anatomi 3D</h1><p class="mut sm" style="margin:2px 0 0">2.300+ struktur · 750+ penanda · <button class="qchip" id="qb3" title="Ganti kualitas model">${Q3D()==='hd'?'HD':'Ringan'}</button></p></div><div class="row" style="gap:6px;flex:none"><button class="btn g" data-go="organ">Organ</button><button class="btn" id="q3b">Uji 3D</button></div></div>
 <div class="syschips" role="group" aria-label="Sistem tubuh">${SYSN.map(k=>`<button class="sc3" data-sy="${k}"><i style="background:${SYST[k][1]}"></i>${SYST[k][0]}</button>`).join('')}</div>
 <div class="sr3"><input class="srch" id="s3" type="search" placeholder="Cari: foramen ovale, N. vagus, valva…" aria-label="Cari struktur 3D" autocomplete="off"><div class="dd" id="dd3" hidden></div></div>
 <div class="v3w" id="v3"><div class="prog" id="pg">Memuat model 3D…</div>
 <div class="v3o" style="left:10px;top:10px"><button data-vw="depan">Depan</button><button data-vw="belakang">Belakang</button><button data-vw="kiri">Kiri</button><button data-vw="kanan">Kanan</button></div>
 <div class="v3o" style="right:10px;top:10px;flex-direction:column"><button id="rs3" aria-label="Kamera awal">⟲</button><button id="gh3" title="Transparankan selain yang dipilih">Hantu</button><button id="sa3" title="Tampilkan lagi yang disembunyikan">Semua</button><button id="lm3b" title="Tampilkan titik penanda: foramen, prosesus, fisura">Penanda</button></div>
 <div class="hint3" id="h3t">👆 Ketuk struktur untuk melihat namanya</div>
 <div class="sh3" id="i3" hidden></div></div>
 <div class="cut3"><div class="row" style="justify-content:space-between;margin-bottom:8px"><b>Potongan</b><span class="mut sm" id="cutn">Tubuh utuh</span></div>
 <div class="seg" id="cuts"><button data-ct="" class="on">Utuh</button><button data-ct="sag">Sagital</button><button data-ct="kor">Koronal</button><button data-ct="trans">Transversal</button></div>
 <div id="cutc" hidden><input type="range" id="cutr" min="0" max="1000" value="500" aria-label="Posisi potongan"><div class="lv3" id="cutl"></div>
 <div class="row" style="margin-top:8px"><button class="btn g" id="cutf">Balik sisi</button><button class="btn g" id="cuta">Hadapkan ke bidang</button></div></div></div>
 <details class="card hlp3"><summary>Cara pakai</summary><ul class="sm"><li>Seret untuk memutar, cubit atau scroll untuk zoom.</li><li>Ketuk struktur: nama Latin langsung muncul. Ketuk labelnya untuk deskripsi.</li><li><b>Hantu</b> membuat struktur lain transparan, <b>Isolasi</b> hanya menampilkan yang dipilih, <b>Semua</b> mengembalikan yang disembunyikan.</li><li>Fasia dan peritoneum disembunyikan sejak awal agar organ di bawahnya terlihat.</li><li><b>Penanda</b> menampilkan titik kuning untuk foramen, kanal, prosesus, fossa, fisura, dan bagian kecil organ. Ketuk titiknya; untuk foramen langsung tampil struktur yang melewatinya.</li><li>Nama Latin disusun dari nama Inggris model mengikuti pola Terminologia Anatomica; nama Inggris aslinya selalu ditampilkan untuk dicocokkan.</li></ul></details>
 <p class="credit">Model: Z-Anatomy (CC BY-SA 4.0) berbasis BodyParts3D, DBCLS (CC BY-SA 2.1 JP), disederhanakan untuk HP. Deskripsi struktur: Wikipedia (CC BY-SA). Model anatomi pria.</p>`;
 await lat3();if(!document.getElementById('v3'))return;
 let mod;try{mod=await import('./viewer3d.js')}catch(e){$('#pg').textContent='Gagal memuat mesin 3D. Periksa koneksi lalu muat ulang.';return}
 if(!document.getElementById('v3'))return;
 VW=mod.createViewer($('#v3'),{quality:Q3D(),onFallback:()=>{toast('Model HD gagal dimuat, memakai mode Ringan');const b=$('#qb3');b&&(b.textContent='Ringan')},onSelect:sel3,label:i=>i.lm?lmN(i.name):nmL(i.name),onTag:()=>{const d=$('#ds3');if(d){d.hidden=false;$('#i3').classList.add('ex');const t=$('#dt3');t&&(t.textContent='Tutup deskripsi')}}});
 $('#qb3').onclick=()=>{const n=Q3D()==='hd'?'std':'hd';try{localStorage.setItem('anat-q3',n)}catch(e){};toast(n==='hd'?'Mode HD: detail tinggi (±28 MB total)':'Mode Ringan: hemat kuota & memori');VW&&VW.dispose();VW=null;model()};
 cutUI();lm3().then(L=>VW&&VW.setLandmarks(L));
 $('#lm3b').onclick=e=>{VW.showLM(!VW.lmOn);e.target.classList.toggle('on',VW.lmOn);toast(VW.lmOn?'Penanda aktif: ketuk titik kuning':'Penanda disembunyikan')};
 const loadS=window._loadS=async k=>{const b=$(`[data-sy="${k}"]`);b.classList.add('on');$('#pg').style.display='grid';$('#pg').textContent='Memuat '+SYST[k][0]+'…';try{await VW.load(k,p=>{$('#pg')&&($('#pg').textContent='Memuat '+SYST[k][0]+' '+Math.round(p*100)+'%')})}catch(e){toast('Gagal memuat '+SYST[k][0]);b.classList.remove('on')}$('#pg')&&($('#pg').style.display='none');const c=VW&&VW.cut;c&&VW.setCut(c.axis,c.t,c.flip,false)};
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
function route(){
 const h=location.hash.slice(1)||'beranda';let m;
 const tab=h.startsWith('atlas')||h==='galeri'?'atlas':h.startsWith('bab')?'materi':h==='organ'?'model':h;
 $$('.nv').forEach(n=>n.classList.toggle('on',n.dataset.go===tab));
 $$('.lbx').forEach(x=>x.remove());AV=null;if(VW&&h!=='model'){VW.dispose();VW=null}if(OV){OV.dispose();OV=null}
 if((m=h.match(/^atlas-(.+)$/))&&P[m[1]])plate(m[1]);
 else if((m=h.match(/^bab-(\d+)$/))&&MATERI[m[1]-1])bab(m[1]-1);
 else if(h==='kuis'&&KB!=null){const b=KB;KB=null;kuisT(b)}
 else ({atlas:atlasList,materi:materiList,latin,kuis:kuisHome,cari,model,galeri,organ:organPage}[h]||beranda)();
 window.claude?.hot?.snapshot?.(()=>({h:location.hash}));
}
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-go],[data-pi],[data-si],[data-s],[data-kb],[data-m3],[data-lb],[data-q3]');if(!t)return;
 if(t.dataset.go){e.preventDefault();go(t.dataset.go)}
 else if(t.dataset.pi!=null)sel(+t.dataset.pi,false);
 else if(t.dataset.si!=null)sel(+t.dataset.si,true);
 else if(t.dataset.s){const[p,i]=t.dataset.s.split('|');PEND=+i;go('atlas-'+p)}
 else if(t.dataset.kb!=null){KB=t.dataset.kb;go('kuis')}
 else if(t.dataset.m3){const b=MATERI.find(x=>x.id===t.dataset.m3);PRE3D=b?b.d3:null;PCUT=b&&b.c3||null;PLM=b&&b.lm||null;PSEL=b&&b.s3||null;go('model')}
 else if(t.dataset.lb){lightbox(t.dataset.lb)}
 else if(t.dataset.q3){PRE3D=null;PSEL=t.dataset.q3;go('model')}
});
addEventListener('hashchange',route);
hud();
const start=d=>{if(d&&d.h&&!location.hash)history.replaceState(null,'',d.h);route()};
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
