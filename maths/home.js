/* Home page: search box, filters and the list of chapters or lessons. */
{
const $=i=>document.getElementById(i),LV={E:'Easy',M:'Medium',H:'Hard'},FIRST=16;
const lev=d=>`<span class="lev"><svg width="18" height="16" viewBox="0 0 18 16" aria-hidden="true"><rect y="10" width="4" height="6" rx="1"/><rect x="7" y="5" width="4" height="11" rx="1"${d==='E'?' class="o"':''}/><rect x="14" width="4" height="16" rx="1"${d==='H'?'':' class="o"'}/></svg>${LV[d]}</span>`;
const count=(n,w)=>`${n} ${w}${n===1?'':'s'}`,esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const saved={},all=[],LN=Object.fromEntries(LINES.flatMap(l=>l[2].map(t=>[t,l[0]])));
for(const [k,id,c,no,chapter,t,keys,ls] of DATA){try{saved[k]=JSON.parse(localStorage.getItem('maths:'+id))||{}}catch(e){saved[k]={}}saved[k].done??={};
 ls.forEach(([d,name,title],i)=>all.push({k,i,c,no,chapter,t,keys,d,name,title}))}
const s={q:'',c:0,t:'',d:'',open:'',all:false};
// the address keeps the search, so Back returns to the same results
const read=()=>{const p=new URLSearchParams(location.hash.slice(1));s.q=p.get('q')||'';s.c=+p.get('c')||0;s.t=p.get('t')||'';s.d=p.get('d')||'';s.open=p.get('open')||''};
const write=()=>{const p=new URLSearchParams();for(const k of ['q','c','t','d','open'])if(s[k])p.set(k,s[k]);try{history.replaceState(null,'',p.size||String(p)?'#'+p:location.pathname+location.search)}catch(e){}};
const link=(l,sub)=>`<a class="les" href="${l.k}.html#${l.i+1}"><span><b>${esc(l.name)}</b>${sub?`<small>${esc(sub)}</small>`:''}</span>${saved[l.k].done[l.i]?'<span class="ok">Done</span>':''}${lev(l.d)}</a>`;
function draw(){
 const find=!!(s.q.trim()||s.d),res=find?findLessons(all,s.q,{c:s.c,t:s.t,d:s.d}):DATA.filter(r=>(!s.c||r[2]===s.c)&&(!s.t||r[5]===s.t)),show=s.all?res:res.slice(0,FIRST);
 $('cls').innerHTML=[0,...CLASSES].map(c=>`<button id="c${c}" data-c="${c}" aria-pressed="${c===s.c}"${c?` aria-label="Class ${c}"`:' aria-label="All classes"'}>${c||'All'}</button>`).join('');
 $('t').value=s.t;$('d').value=s.d;$('clear').hidden=!(s.q||s.c||s.t||s.d);
 $('n').textContent=find?(!res.length?'No lesson found. Try a shorter word, or clear the filters.':res.close?'No exact match. These lessons are the closest.':count(res.length,'lesson')):`${count(res.length,'chapter')}, ${count(res.reduce((a,r)=>a+r[7].length,0),'lesson')}`;
 // exam topics that fit every word typed
 const ws=s.q.toLowerCase().split(/[^a-z]+/).filter(w=>w.length>2),et=!ws.length||s.t||s.d?[]:EXAM.filter(x=>ws.every(w=>(x[1]+' '+x[2]).toLowerCase().split(/[^a-z]+/).some(y=>y.startsWith(w)))).slice(0,3);
 if(et.length&&!res.length)$('n').textContent='No lesson with this name, but there is exam practice.';
 $('list').className=find?'flat':'cols';
 $('list').innerHTML=find?et.map(x=>`<a class="les" href="exams.html#${x[0]}"><span><b>${x[1]}</b><small>Exam practice: quick method and questions</small></span></a>`).join('')+show.map(l=>link(l,`Class ${l.c}, ${l.chapter}`)).join(''):show.map(r=>{const k=r[0],n=r[7].length,d=Object.keys(saved[k].done).filter(x=>x!=='c').length,o=s.open===k;
  return `<div data-t="${LN[r[5]]}"><button class="chap${d===n||saved[k].done.c>=9?' dn':''}" id="b-${k}" data-k="${k}" aria-expanded="${o}"><span><b>${esc(r[4])}</b><small>Class ${r[2]}, ${r[5]}, ${saved[k].done.c>=9?'you know this':d?`${d} of ${count(n,'lesson')} done`:count(n,'lesson')}</small></span><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 6l6 6 6-6"/></svg></button>${o?`<div class="in">${all.filter(l=>l.k===k).map(l=>link(l)).join('')}<a class="les" href="${k}.html#${n+1}"><span><b>Final challenge, 10 mixed questions</b></span>${saved[k].done.c?`<span class="ok">${saved[k].done.c} of 10</span>`:''}</a></div>`:''}</div>`}).join('');
 $('more').hidden=show.length===res.length;$('more').textContent=`Show all ${res.length}`}
const change=()=>{s.all=false;s.open='';write();draw()};
read();$('q').value=s.q;
// the class buttons and the six lines
$('cl').innerHTML=CLASSES.map(c=>`<button data-c="${c}" aria-label="Class ${c}">${c}</button>`).join('');
$('cl').onclick=e=>{const b=e.target.closest('button');if(!b)return;s.q=s.t=s.d='';$('q').value='';s.c=+b.dataset.c;change();$('lessons').scrollIntoView({block:'start'});$('c'+s.c).focus({preventScroll:true})};
$('lines').innerHTML=LINES.map(([k,n,ts,p])=>{const l=all.filter(x=>x.c>2&&ts.includes(x.t)),d=l.filter(x=>saved[x.k].done[x.i]||saved[x.k].done.c>=9).length;return`<a href="path.html#${k}" data-t="${k}"><b>${n}</b><div class="bar2"><u></u><i style="width:${d?Math.max(6,Math.round(d/l.length*100)):0}%"></i></div><small><span>${p}</span><span>${d} of ${l.length}</span></small></a>`}).join('');
const last=DATA.filter(r=>saved[r[0]].l>=0&&saved[r[0]].l<r[7].length).sort((a,b)=>(saved[b[0]].at||0)-(saved[a[0]].at||0))[0];
if(last)$('cont').innerHTML=`<a href="${last[0]}.html#${saved[last[0]].l+1}"><span>Continue where you stopped</span><b>${esc(last[7][saved[last[0]].l][1])}</b></a>`;
$('q').oninput=e=>{s.q=e.target.value;change();if(s.q.length===2||s.q.length===3)$('n').scrollIntoView({block:'nearest'})};
$('q').onkeydown=e=>{if(e.key==='Enter'){e.target.blur();$('lessons').scrollIntoView({block:'start'})}};
$('t').onchange=e=>{s.t=e.target.value;change()};$('d').onchange=e=>{s.d=e.target.value;change()};
$('cls').onclick=e=>{const b=e.target.closest('button');if(b){s.c=+b.dataset.c;change();$('c'+s.c).focus()}};
$('clear').onclick=()=>{s.q=s.t=s.d='';s.c=0;$('q').value='';change();$('q').focus()};
$('more').onclick=()=>{const n=$('list').children.length;s.all=true;draw();$('list').children[n]?.querySelector('button')?.focus();if($('list').children[n]?.matches('a'))$('list').children[n].focus()};
$('list').onclick=e=>{const b=e.target.closest('[data-k]');if(b){s.open=s.open===b.dataset.k?'':b.dataset.k;write();draw();$('b-'+b.dataset.k).focus()}};
// one true thing with one question; the button brings another one
const seen=[];
function wow(){T.raw=1;T.keys='text';if(seen.length>=FUN.length)seen.length=0;const x=pick(FUN.filter(f=>!seen.includes(f))),[k,n]=x.split('#'),u=USES[k][n],r=DATA.find(r=>r[0]===k);seen.push(x);$('wow').hidden=false;
 $('wow').innerHTML=`<p class="src">One true thing</p><h2>${u.t}</h2><p>${T(u.w)}</p>${u.p||''}<p class="q">${T(u.q)}</p>${u.b?tryIt(u.b,u.n,0,u.any,u.q):''}<details><summary>Show how it is solved</summary><ol>${u.s.map(s=>`<li>${T(s)}</li>`).join('')}</ol><p><b>Answer:</b> ${T(u.a)}</p></details><div class="row"><button class="b" id="again">Another one</button><a class="b" href="${k}.html#${u.l}p">Play with this idea</a></div><p class="src">Class ${r[2]}, ${esc(r[4])}. Source: <a href="${u.src[1]}" target="_blank" rel="noopener">${esc(u.src[0])}</a></p>`}
const more=()=>{wow();$('wow').scrollIntoView({block:'start'});const h=$('wow').querySelector('h2');h.tabIndex=-1;h.focus({preventScroll:true})};
$('fun').onclick=more;$('wow').addEventListener('click',e=>{if(e.target.id==='again')more()});wow();
// some hosts drop the #3 from a link, so the lesson is also noted here for the chapter page
$('lessons').addEventListener('click',e=>{const a=e.target.closest('a[href*="#"]');if(!a)return;const [f,n]=a.getAttribute('href').split('#'),r=DATA.find(r=>r[0]+'.html'===f);if(r)try{localStorage.setItem('maths:open',r[1]+'#'+n)}catch(x){}});
draw();
}
