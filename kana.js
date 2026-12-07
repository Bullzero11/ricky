/* Mesin romaji <-> kana dan pencocokan jawaban */
const VW={a:'ぁあかがさざただなはばぱまゃやらわ',i:'ぃいきぎしじちぢにひびぴみり',u:'ぅうくぐすずつづぬふぶぷむゅゆるゔ',e:'ぇえけげせぜてでねへべぺめれ',o:'ぉおこごそぞとどのほぼぽもょよろをん'};
const choon=s=>s.replace(/([ぁ-ゔ])ー/g,(m,p)=>{const k=Object.keys(VW).find(v=>VW[v].includes(p));return k?p+{a:'あ',i:'い',u:'う',e:'え',o:'お'}[k]:m});
const kana=s=>choon(s.normalize('NFKC').replace(/\s/g,'').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)));
const M={};
[['','あいうえお'],['k','かきくけこ'],['s','さしすせそ'],['t','たちつてと'],['n','なにぬねの'],['h','はひふへほ'],['m','まみむめも'],['y','や-ゆ-よ'],['r','らりるれろ'],['w','わゐ-ゑを'],['g','がぎぐげご'],['z','ざじずぜぞ'],['d','だぢづでど'],['b','ばびぶべぼ'],['p','ぱぴぷぺぽ']].forEach(([c,k])=>[...k].forEach((z,j)=>{if(z!=='-')M[c+'aiueo'[j]]=z}));
Object.assign(M,{shi:'し',chi:'ち',tsu:'つ',fu:'ふ',ji:'じ'});
Object.entries({k:'き',g:'ぎ',s:'し',z:'じ',t:'ち',n:'に',h:'ひ',b:'び',p:'ぴ',m:'み',r:'り',d:'ぢ'}).forEach(([p,k])=>'auo'.split('').forEach((v,j)=>M[p+'y'+v]=k+'ゃゅょ'[j]));
Object.entries({sh:'し',ch:'ち',j:'じ'}).forEach(([p,k])=>'auo'.split('').forEach((v,j)=>M[p+v]=k+'ゃゅょ'[j]));
function toKana(s){
  s=s.normalize('NFKC').toLowerCase().replace(/[āâ]/g,'aa').replace(/[īî]/g,'ii').replace(/[ūû]/g,'uu').replace(/[ēê]/g,'ee').replace(/[ōô]/g,'ou').replace(/-/g,'ー');
  let o='',i=0;
  while(i<s.length){
    const c=s[i];
    if(!/[a-z']/.test(c)){o+=c;i++;continue}
    if((c===s[i+1]&&/[kstpgzdbfhjmr]/.test(c))||(c==='t'&&s[i+1]==='c')){o+='っ';i++;continue}
    let m=null;
    for(let l=3;l>0;l--){const k=s.substr(i,l);if(M[k]){m=k;break}}
    if(m){o+=M[m];i+=m.length;continue}
    if(c==='n'){o+='ん';i+=s[i+1]==="'"?2:1;continue}
    o+=c;i++;
  }
  return o;
}
const lv=s=>s.replace(/おう/g,'おお').replace(/えい/g,'ええ');
const rd=x=>[...new Set(D.filter(y=>y.w===x.w).flatMap(y=>[y.r,...(y.a||[])]))];
const R={};Object.entries(M).forEach(([k,v])=>{if(!/^(si|ti|tu|hu|zi|di|du|[stzj]y[auo])$/.test(k)&&!R[v])R[v]=k});R['ぢ']='ji';R['づ']='zu';R['ん']='n';
function toRomaji(s){
  s=s.normalize('NFKC');let o='',i=0,dbl=false;
  while(i<s.length){
    const c=s[i];
    if(c==='っ'){dbl=true;i++;continue}
    if(c==='ー'){o+=o.slice(-1);i++;continue}
    let t=R[s.substr(i,2)],l=2;
    if(!t){t=R[c];l=1}
    if(!t){o+=c;i++;dbl=false;continue}
    if(dbl){t=t.startsWith('ch')?'t'+t:t[0]+t;dbl=false}
    if(c==='ん'){const nx=R[s.substr(i+1,2)]||R[s[i+1]];if(nx&&/^[aiueoy]/.test(nx))t="n'"}
    o+=t;i+=l;
  }
  return o;
}
function match(a,x){return a.split(/[\/,、・]/).some(p=>rd(x).some(r=>m1(p,r)))}
function m1(a,r){
  const b=r.normalize('NFKC').replace(/[～〜~]/g,''),v=[b,b.replace(/[()]/g,''),b.replace(/\(.*?\)/g,'')];
  const n=lv(kana(toKana(a.replace(/[～〜~]/g,''))));return n!==''&&v.some(s=>lv(kana(s))===n);
}
