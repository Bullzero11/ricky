/* Helper tampilan: escape, ikon, navigasi, komponen kecil */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=p=>`<svg class=ic viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=1.8 stroke-linecap=round stroke-linejoin=round aria-hidden=true>${p}</svg>`;
const ICON={
  home:ic('<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
  redo:ic('<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>'),
  list:ic('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),
  kanji:ic('<path d="M4 5h16M12 5v14M7 10h10M5 19h14"/>'),
  book:ic('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M9 8h6"/>'),
  moon:ic('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>')
};
const strokes=w=>[...new Set([...w].filter(c=>/\p{Script=Han}/u.test(c)))].map(c=>`<a class=lk href="https://jisho.org/search/${encodeURIComponent(c+' #kanji')}" target=_blank rel=noopener>${c} cara tulis</a>`).join('');
const rr=x=>rd(x).map(r=>`${esc(r)}<br><span class="mut sm">${esc(toRomaji(r))}</span>`).join('<br>');
const Row=(x,ok,note)=>`<div class="row ${ok?'g':'b'}"><div><div class="w jp">${esc(x.w)}</div>${note?`<span class="mut sm">${note}</span>`:''}${ok?'':`<div class=lks>${strokes(x.w)}</div>`}</div><div class=rr>${rr(x)}</div></div>`;
function navItems(r){
  return[
    {h:'#/home',l:'Beranda',i:ICON.home,on:r==='home'},
    {h:'#/kanji',l:'Kanji',i:ICON.kanji,on:r==='kanji'},
    {h:'#/grammar',l:'JLPT N4',i:ICON.book,on:r==='grammar'||r.startsWith('jlpt/')},
    {h:'#/words',l:'Daftar kata',i:ICON.list,on:r==='words'}
  ];
}
const link=(n,badge)=>`<a ${n.h?`href="${n.h}"`:`href="#" data-act="${n.a}"`} ${n.on?'aria-current=page':''}>${n.i}<span>${n.l}</span>${badge&&n.badge?`<span class=count>${n.badge}</span>`:''}</a>`;
const Nav=r=>`<div class=brand><span class=mark>漢</span>Kanji harian</div>`+navItems(r).map(n=>link(n,true)).join('');
const Tab=r=>navItems(r).map(n=>link(n,false)).join('');
const GRow=q=>{const x=q.x;return `<div class="row ${q.ok?'g':'b'}"><div><div class="jp gs">${fmt(x.q,`<b>${esc(x.o[x.a])}</b>`)}</div><span class="mut sm">${esc(x.g)}</span>${q.ok?'':`<div class="mut sm">Jawabanmu: ${q.ans==null?'-':esc(x.o[q.ans])}</div>`}<div class=sm>${esc(x.e)}</div></div></div>`};
const fmt=(q,fill)=>{const s=esc(q).replace(/\[\[(.+?)\]\]/g,'<u>$1</u>');return s.includes('★')?s.replace(/＿＿/g,'<span class=blank>＿＿</span>'):s.replace('＿＿',fill)};
const MODE={kotoba:{t:'Kotoba (語彙)',d:'Bacaan kanji, penulisan, pilihan kata, dan kata berarti mirip.'},bunpou:{t:'Bunpou (文法)',d:'Pola tata bahasa dan susun kalimat dengan tanda ★.'},dokkai:{t:'Dokkai (読解)',d:'Bacaan pendek dengan pertanyaan pilihan ganda.'}};
