/* Logika sesi kuis (tanpa DOM). type: 'k' kanji, 'g' tata bahasa */
const Quiz=(()=>{
  let s=null;
  const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const prep=(x,type)=>{if(type!=='g')return{x};const c=x.o[x.a],o=shuf(x.o);return{x:{...x,o,a:o.indexOf(c)}}};
  return{
    start(words,mode,n=-1,type='k',m=''){s={mode,n,type,m,idx:0,fin:false,qs:shuf(words).map(x=>prep(x,type))}},
    end(){s=null},
    active:()=>!!s,
    get:()=>s,
    q:()=>s.qs[s.idx],
    score(){
      const ok=s.qs.filter(q=>q.ok).length,no=s.qs.filter(q=>q.d&&!q.ok).length,t=s.qs.length;
      return{ok,no,t,left:t-ok-no,pass:ok>=t*.6};
    },
    judge(ans){
      const q=s.qs[s.idx];if(q.d)return;
      if(s.type==='g'){q.ok=ans===q.x.a;Store.gRecord(q.x,q.ok)}else{q.ok=match(ans,q.x);Store.record(q.x,q.ok)}
      q.ans=ans;q.d=true;
    },
    next(){
      const n=s.qs.length;
      for(let k=1;k<=n;k++){const j=(s.idx+k)%n;if(!s.qs[j].d){s.idx=j;return}}
      s.fin=true;const sc=this.score();
      if(s.mode==='quest'&&sc.pass)Store.complete(s.n,sc.ok,s.type,s.m);
    },
    jump(i){if(s.qs[i]&&!s.qs[i].d)s.idx=i}
  };
})();
