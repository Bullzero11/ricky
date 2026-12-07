/* State dan penyimpanan progres (localStorage, key kompatibel dengan versi lama) */
const Store=(()=>{
  const K='kq1',S={done:{},st:{},streak:0,last:'',g:{done:{},st:{}}};
  try{Object.assign(S,JSON.parse(localStorage.getItem(K)||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
  const ymd=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
  const yesterday=()=>{const d=new Date();d.setDate(d.getDate()-1);return ymd(d)};
  const chunk=a=>{const o=[];for(let i=0;i<a.length;i+=10)o.push(a.slice(i,i+10));return o};
  const Q=chunk(D),GQ={};['kotoba','bunpou','dokkai'].forEach(m=>GQ[m]=chunk(G.filter(x=>x.m===m)));
  Object.keys(S.g.done).forEach(k=>{if(/^\d+$/.test(k)){S.g.done['bunpou-'+k]=S.g.done[k];delete S.g.done[k]}});
  const st=x=>S.st[x.i]||{c:0,w:0,l:''},gst=x=>S.g.st[x.id]||{c:0,w:0,l:''};
  const first=(a,d,m)=>{const n=a.findIndex((_,i)=>!d[(m?m+'-':'')+i]);return n<0?0:n};
  return{
    S,Q,GQ,st,gst,
    wrong:()=>D.filter(x=>st(x).l==='w'),
    right:()=>D.filter(x=>st(x).l==='c'),
    learned:()=>D.filter(x=>st(x).c>0).length,
    gWrong:m=>G.filter(x=>gst(x).l==='w'&&(!m||x.m===m)),
    gLearned:m=>G.filter(x=>gst(x).c>0&&(!m||x.m===m)).length,
    today:()=>S.last===ymd(new Date()),
    streak:()=>(S.last===ymd(new Date())||S.last===yesterday())?S.streak:0,
    next:()=>first(Q,S.done),
    gNext:m=>first(GQ[m],S.g.done,m),
    record(x,ok){const s=S.st[x.i]=st(x);ok?s.c++:s.w++;s.l=ok?'c':'w';save()},
    gRecord(x,ok){const s=S.g.st[x.id]=gst(x);ok?s.c++:s.w++;s.l=ok?'c':'w';save()},
    complete(n,sc,type,m){
      const d=type==='g'?S.g.done:S.done,k=type==='g'?m+'-'+n:n,o=d[k];if(!o||o.s<sc)d[k]={s:sc};
      const t=ymd(new Date());if(S.last!==t){S.streak=S.last===yesterday()?S.streak+1:1;S.last=t}
      save();
    }
  };
})();
