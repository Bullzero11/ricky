/* Router, event delegation, tema */
const $=s=>document.querySelector(s),app=$('#app'),root=document.documentElement;
let wtab='w',wq='',lastRoute='',lastHtml='',lastNav='';
try{const t=localStorage.getItem('kq-theme');if(t)root.dataset.theme=t}catch(e){}
const route=()=>location.hash.replace(/^#\/?/,'')||'home';
const go=r=>route()===r?render():(location.hash='#/'+r);
function render(){
  let r=route();if(r==='quiz'&&!Quiz.active())r='home';
  const fin=r==='quiz'&&Quiz.get().fin;
  const html=r==='quiz'?(fin?Result():QuizScreen()):r==='words'?Words(wtab,wq):r==='kanji'?Kanji():r==='grammar'?Grammar():r.startsWith('jlpt/')&&MODE[r.slice(5)]?Mode(r.slice(5)):Home();
  if(html!==lastHtml){app.innerHTML=html;lastHtml=html}
  document.body.dataset.v=r;
  if(r!==lastNav){$('#nav').innerHTML=Nav(r);$('#tabbar').innerHTML=Tab(r);lastNav=r}
  if(r!==lastRoute||fin){window.scrollTo(0,0);lastRoute=r}
  if(r==='quiz'&&!fin){const f=$('#nx')||$('#ans');if(f)f.focus({preventScroll:true})}
}
function submit(){const f=$('#ans');if(f&&!f.disabled){Quiz.judge(f.value);render()}}
function toggleTheme(){
  const dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches,v=dark?'light':'dark';
  root.dataset.theme=v;try{localStorage.setItem('kq-theme',v)}catch(e){}
}
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-act]');if(!t)return;e.preventDefault();
  const n=+t.dataset.n;
  switch(t.dataset.act){
    case'start':Quiz.start(Store.Q[n],'quest',n);go('quiz');break;
    case'review':{const w=Store.wrong();if(w.length){Quiz.start(w,'review');go('quiz')}break}
    case'exit':{const q=Quiz.get(),g=q.type==='g',m=q.m;Quiz.end();go(g?'jlpt/'+m:'kanji');break}
    case'gstart':Quiz.start(Store.GQ[t.dataset.m][n],'quest',n,'g',t.dataset.m);go('quiz');break;
    case'greview':{const m=t.dataset.m,w=Store.gWrong(m);if(w.length){Quiz.start(w,'review',-1,'g',m);go('quiz')}break}
    case'pick':Quiz.judge(+t.dataset.i);render();break;
    case'check':submit();break;
    case'skip':Quiz.judge('');render();break;
    case'next':Quiz.next();render();break;
    case'jump':Quiz.jump(+t.dataset.i);render();break;
    case'retry':Quiz.start(Quiz.get().qs.filter(q=>!q.ok).map(q=>q.x),'review',-1,Quiz.get().type,Quiz.get().m);render();break;
    case'tab':wtab=t.dataset.t;render();break;
    case'theme':toggleTheme();break;
  }
});
document.addEventListener('keydown',e=>{
  if(Quiz.active()&&Quiz.get().type==='g'&&!Quiz.get().fin&&!Quiz.q().d&&/^[1-4]$/.test(e.key)){Quiz.judge(+e.key-1);render();return}
  if(e.target.id==='ans'&&e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();submit()}
});
document.addEventListener('input',e=>{if(e.target.id==='wq'){wq=e.target.value;$('#wl').innerHTML=WordList(wtab,wq)}});
window.addEventListener('hashchange',render);
render();
