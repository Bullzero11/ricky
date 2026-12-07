/* Layar: Beranda, Kuis, Hasil, Daftar kata */
function Home(){
  const kp=Math.round(Store.learned()/D.length*100),gp=Math.round(Store.gLearned()/G.length*100);
  const card=(r,t,sub,p,txt,mk)=>`<a class="card choice" href="#/${r}"><span class="mark jp">${mk}</span><h2>${t}</h2><p class="mut sm">${sub}</p><div class=meter><i style="width:${p}%"></i></div><span class="mut sm">${txt}</span><span class="btn pri">Buka</span></a>`;
  return `<header class=ph><div><h1>Mau latihan apa hari ini?</h1><p class=mut>Pilih mode belajar. Progres tiap mode tersimpan terpisah.</p></div><button class="btn icon" data-act=theme aria-label="Ganti tema">${ICON.moon}</button></header>
  <p style="margin-bottom:16px"><span class=badge>Streak ${Store.streak()} hari</span></p>
  <section class=choices>${card('kanji','Kanji Quiz','Tebak bacaan kanji Irodori, 10 kata per quest.',kp,kp+'% dikuasai, '+Store.learned()+' dari '+D.length+' kata','漢')}${card('grammar','JLPT N4 Tata Bahasa','Tiga bagian: Kotoba, Bunpou, Dokkai. Latihan buatan sendiri mengikuti pola ujian, bukan soal resmi.',gp,gp+'% dikuasai, '+Store.gLearned()+' dari '+G.length+' soal','文')}</section>`;
}
function Kanji(){
  const {Q,S}=Store,n=D.length,l=Store.learned(),pct=Math.round(l/n*100),w=Store.wrong().length,nx=Store.next(),q=Q[nx];
  const groups=[];Q.forEach((qq,i)=>{const g=groups[groups.length-1];g&&g.b===qq[0].b?g.items.push(i):groups.push({b:qq[0].b,items:[i]})});
  return `<header class=ph><div><h1>Kanji Quiz</h1><p class=mut>${Store.today()?'Quest hari ini sudah selesai. Lanjut kalau masih semangat.':'Sepuluh kata per hari, pelan tapi konsisten.'}</p></div></header>
  <section class=stats>
    <div class="card stat"><span class="mut sm">Dikuasai</span><b>${pct}%</b><span class="mut sm">${l} dari ${n} kata</span><div class=meter><i style="width:${pct}%"></i></div></div>
    <div class="card stat"><span class="mut sm">Streak</span><b>${Store.streak()}</b><span class="mut sm">hari berturut</span></div>
    <div class="card stat"><span class="mut sm">Perlu diulang</span><b>${w}</b><span class="mut sm">kata salah</span></div>
  </section>
  <section class="card hero"><div><h2>Quest ${nx+1} dari ${Q.length}</h2><p class="mut sm">${esc(q[0].b)} 第${q[0].l}課, ${q.length} kata</p></div>
    <div class=chips>${q.map(x=>`<span class="chip jp">${esc(x.w)}</span>`).join('')}</div>
    <div class=actions><button class="btn pri" data-act=start data-n=${nx}>${Store.today()?'Lanjut quest berikutnya':'Mulai quest'}</button>${w?`<button class=btn data-act=review>Latihan kata salah (${w})</button>`:''}</div></section>
  ${groups.map(g=>`<h2 class="sec-h jp">${esc(g.b)}</h2><div class=qgrid>${g.items.map(i=>`<button class="qb ${S.done[i]?'ok':''} ${i===nx?'now':''}" data-act=start data-n=${i} aria-label="Quest ${i+1}"><b>${i+1}</b><small>${S.done[i]?S.done[i].s+'/'+Q[i].length:Q[i].length+' kata'}</small></button>`).join('')}</div>`).join('')}`;
}
function Grammar(){
  const card=m=>{const all=G.filter(x=>x.m===m),l=all.filter(x=>Store.gst(x).c>0).length,p=Math.round(l/all.length*100);
    return `<a class="card choice" href="#/jlpt/${m}"><h2>${MODE[m].t}</h2><p class="mut sm">${MODE[m].d}</p><div class=meter><i style="width:${p}%"></i></div><span class="mut sm">${l} dari ${all.length} soal, ${Store.GQ[m].length} set</span><span class="btn pri">Buka</span></a>`};
  return `<header class=ph><div><h1>JLPT N4</h1><p class=mut>Pilih bagian ujian yang mau dilatih.</p></div></header>
  <aside class="card note"><b>Latihan buatan sendiri, bukan soal resmi JLPT.</b><p class="mut sm">Formatnya mengikuti pola ujian N4. Untuk soal resmi, coba contoh soal di situs JLPT atau buku Official Practice Workbook.</p><div class=actions><a class=btn href="https://www.jlpt.jp/e/samples/forlearners.html" target=_blank rel=noopener>Contoh soal resmi</a><a class=btn href="https://www.jlpt.jp/e/samples/sampleindex.html?mode=pc" target=_blank rel=noopener>Official Practice Workbook</a></div></aside>
  <section class="choices three">${['kotoba','bunpou','dokkai'].map(card).join('')}</section>`;
}
function Mode(m){
  const GQ=Store.GQ[m],d=Store.S.g.done,k=i=>m+'-'+i,all=G.filter(x=>x.m===m),l=all.filter(x=>Store.gst(x).c>0).length,pct=Math.round(l/all.length*100),w=Store.gWrong(m).length,nx=Store.gNext(m),dn=GQ.filter((_,i)=>d[k(i)]).length;
  return `<header class=ph><div><a class="btn ghost" href="#/grammar">‹ JLPT N4</a><h1>${MODE[m].t}</h1><p class=mut>${MODE[m].d}</p></div></header>
  <section class=stats>
    <div class="card stat"><span class="mut sm">Dikuasai</span><b>${pct}%</b><span class="mut sm">${l} dari ${all.length} soal</span><div class=meter><i style="width:${pct}%"></i></div></div>
    <div class="card stat"><span class="mut sm">Set selesai</span><b>${dn}</b><span class="mut sm">dari ${GQ.length} set</span></div>
    <div class="card stat"><span class="mut sm">Perlu diulang</span><b>${w}</b><span class="mut sm">soal salah</span></div>
  </section>
  <section class="card hero"><div><h2>Set ${nx+1} dari ${GQ.length}</h2><p class="mut sm">${GQ[nx].length} soal pilihan ganda</p></div>
    <div class=actions><button class="btn pri" data-act=gstart data-n=${nx} data-m=${m}>Mulai set</button>${w?`<button class=btn data-act=greview data-m=${m}>Latihan soal salah (${w})</button>`:''}</div></section>
  <h2 class=sec-h>Semua set</h2><div class=qgrid>${GQ.map((q,i)=>`<button class="qb ${d[k(i)]?'ok':''} ${i===nx?'now':''}" data-act=gstart data-n=${i} data-m=${m} aria-label="Set ${i+1}"><b>${i+1}</b><small>${d[k(i)]?d[k(i)].s+'/'+q.length:q.length+' soal'}</small></button>`).join('')}</div>`;
}
function Panel(){
  const s=Quiz.get(),sc=Quiz.score();
  return `<aside class="card panel" aria-label="Daftar soal"><header><h2>Daftar soal</h2><span class="mut sm">${sc.ok+sc.no} dari ${sc.t} terjawab</span></header>
  <div class=pills><span class="pill ok">Benar ${sc.ok}</span><span class="pill no">Salah ${sc.no}</span><span class=pill>Sisa ${sc.left}</span></div>
  <div class=tiles>${s.qs.map((q,i)=>{const g=s.type==='g',w=g?String(i+1):q.x.w,c=[...w].length,z=c<=2?'l1':c===3?'l2':c===4?'l3':'l4',t=q.d?(q.ok?'ok':'no'):'';
    return `<button class="tile ${t} ${i===s.idx?'cur':''}" data-act=jump data-i=${i} ${q.d?'disabled':''} ${i===s.idx?'aria-current=step':''} aria-label="Soal ${i+1}${g?'':': '+esc(w)}, ${q.d?(q.ok?'benar':'salah'):'belum dijawab'}">${g?'':`<span class=ti>${i+1}</span>`}<span class="tk jp ${z}">${esc(w)}</span>${q.d?`<span class=tm aria-hidden=true>${q.ok?'✓':'✗'}</span>`:''}</button>`}).join('')}</div></aside>`;
}
function QuizScreen(){
  const s=Quiz.get(),q=Quiz.q(),x=q.x,sc=Quiz.score(),done=sc.ok+sc.no,g=s.type==='g';
  const next=`<button class="btn pri block" id=nx data-act=next>${sc.left?'Lanjut':'Lihat hasil'}</button>`;
  const title=s.mode==='review'?(g?'Latihan soal salah':'Latihan kata salah'):(g?MODE[s.m].t.split(' ')[0]+', set ':'Quest ')+(s.n+1);
  const body=g?`<div class="card qcard"><p class="mut sm">${x.m==='bunpou'&&x.q.includes('★')?'Pilih yang masuk di tanda ★ setelah kalimat disusun.':'Pilih jawaban yang paling tepat.'} Latihan buatan sendiri, bukan soal resmi JLPT.</p>${x.p?`<div class="passage jp">${esc(x.p)}</div>`:''}<div class="gq jp">${fmt(x.q,q.d?`<span class="blank filled">${esc(x.o[x.a])}</span>`:'<span class=blank>＿＿</span>')}</div></div>
    <div class=opts>${x.o.map((o,i)=>`<button class="opt ${q.d?(i===x.a?'ok':i===q.ans?'no':''):''}" data-act=pick data-i=${i} ${q.d?'disabled':''}><span class=k>${i+1}</span><span class=jp>${esc(o)}</span></button>`).join('')}</div>`+
    (q.d?`<div class="fb ${q.ok?'ok':'no'}" role=status><b>${q.ok?'Benar':'Belum tepat'}</b>, ${esc(x.g)}<br>${esc(x.e)}</div>${next}`:'')
    :`<div class="card qcard"><div class="kanji jp">${esc(x.w)}</div><p class="mut sm">Ketik bacaannya dalam romaji atau hiragana</p></div>
    <input id=ans class=field ${q.d?'disabled':''} value="${esc(q.ans||'')}" aria-label="Bacaan kanji" placeholder="romaji / ひらがな" autocomplete=off autocapitalize=off autocorrect=off spellcheck=false>`+
    (q.d?`<div class="fb ${q.ok?'ok':'no'}" role=status><b>${q.ok?'Benar':'Belum tepat'}</b><br>${esc(x.w)} dibaca <b>${rd(x).map(r=>esc(r)+' ('+esc(toRomaji(r))+')').join(' / ')}</b>${q.ok?'':`<div class=lks>${strokes(x.w)}</div>`}</div>${next}`
    :`<div class=actions><button class="btn pri" data-act=check>Cek jawaban</button><button class=btn data-act=skip>Tidak tahu</button></div>`);
  return `<div class=quiz><section class=qmain>
    <div class=qtop><button class="btn ghost" data-act=exit>‹ Keluar</button><span class=badge>${title}</span></div>
    <div class=meter role=progressbar aria-valuemin=0 aria-valuemax=${sc.t} aria-valuenow=${done}><i style="width:${done/sc.t*100}%"></i></div>
    <p class="mut sm">Soal ${s.idx+1} dari ${sc.t}</p>${body}</section>${Panel()}</div>`;
}
function Result(){
  const s=Quiz.get(),g=s.type==='g',sc=Quiz.score(),good=s.qs.filter(q=>q.ok),bad=s.qs.filter(q=>!q.ok),C=2*Math.PI*44,p=sc.ok/sc.t;
  const msg=!bad.length?'Sempurna. Tenang dan konsisten.':p>=.7?'Bagus. Tinggal sedikit lagi.':'Tidak apa-apa. Ulangi pelan-pelan.';
  const note=s.mode==='quest'&&!sc.pass?'<p class="mut sm">Skor minimal 60% supaya quest dihitung selesai.</p>':'';
  const col=(t,a,k)=>a.length?`<div><h2>${t} (${a.length})</h2>${a.map(q=>g?GRow(q):Row(q.x,k,k?'':'jawabanmu: '+esc(q.ans||'tidak tahu'))).join('')}</div>`:'';
  return `<section class=score><p class="mut sm">Hasil kuis</p><svg class=ring viewBox="0 0 100 100" role=img aria-label="Skor ${sc.ok} dari ${sc.t}"><circle class=trk cx=50 cy=50 r=44 /> ${p>0?`<circle class=prg cx=50 cy=50 r=44 stroke-dasharray="${C*p} ${C}" transform="rotate(-90 50 50)"/>`:''}<text x=50 y=57 text-anchor=middle font-size=22 font-weight=700 fill="var(--ink)">${sc.ok}/${sc.t}</text></svg><h2>${msg}</h2>${note}</section>
  <div class=actions style="justify-content:center">${bad.length?`<button class="btn pri" data-act=retry>Ulangi yang salah</button>`:''}${s.mode==='quest'&&s.n+1<(g?Store.GQ[s.m]:Store.Q).length?`<button class="btn pri" data-act=${g?'gstart':'start'} data-n=${s.n+1} data-m=${s.m}>Lanjut ke ${g?'set':'quest'} ${s.n+2}</button>`:''}<button class=btn data-act=exit>Kembali ke beranda</button></div>
  <div class=cols>${col('Salah',bad,false)}${col('Benar',good,true)}</div>`;
}
function WordList(t,q){
  const k=q.trim().toLowerCase(),a=(t==='w'?Store.wrong():Store.right()).filter(x=>!k||x.w.includes(k)||rd(x).some(r=>r.includes(k)||toRomaji(r).includes(k)));
  return a.length?`<div class=lst>${a.map(x=>Row(x,t==='c',`benar ${Store.st(x).c}x, salah ${Store.st(x).w}x`)).join('')}</div>`:`<div class="card empty mut">${q?'Tidak ada kata yang cocok.':'Belum ada. Selesaikan satu quest dulu.'}</div>`;
}
function Words(t,q){
  const w=Store.wrong().length,c=Store.right().length;
  return `<header class=ph><div><h1>Daftar kata</h1><p class=mut>Pantau kata yang sudah dan belum kamu kuasai.</p></div></header>
  <div class=tabs role=tablist><button class="${t==='w'?'on':''}" data-act=tab data-t=w>Salah (${w})</button><button class="${t==='c'?'on':''}" data-act=tab data-t=c>Benar (${c})</button></div>
  <input id=wq class=field style="text-align:left;font-size:16px;margin-bottom:16px" value="${esc(q)}" placeholder="Cari kanji atau bacaan" aria-label="Cari kata" autocomplete=off>
  <div id=wl>${WordList(t,q)}</div>${t==='w'&&w?`<div class=actions style="margin-top:8px"><button class="btn pri" data-act=review>Latihan semua kata salah (${w})</button></div>`:''}`;
}
