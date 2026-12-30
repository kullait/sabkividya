/* Class challenge: the hard puzzles of a whole class, one at a time, and 10 mixed questions against the clock.
   The puzzles come from puzzles.js. Solved ones are saved with the chapter, so the chapter page shows them too. */
{
const $=i=>document.getElementById(i),app=$('app'),KEY='maths:challenge',CH={},NEEDED=10,EXTRA=20;
const get=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
// the clock stops while an answer is shown
const sofar=()=>((race.stop||Date.now())-race.t0)/1000+race.add;
let best=get(KEY),c=+(best.c||6),mode='',now=null,race=null,tick=0;
const h=location.hash.match(/^#class-(\d+)$/);if(h&&+h[1]>=6&&+h[1]<=10)c=+h[1];
const rows=()=>DATA.filter(r=>r[2]===c),mem={},won=r=>(mem[r[0]]??=get('maths:'+r[1]))?.x?.s||{};
const all=()=>rows().flatMap(r=>(PUZ[r[0]]||[]).map((x,i)=>({r,i,x})));
const time=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
function menu(){clearInterval(tick);mode='';const a=all(),d=a.filter(p=>won(p.r)[p.i]).length,b=best['t'+c];
 $('cls').innerHTML=[6,7,8,9,10].map(n=>`<button class="b" data-c="${n}" aria-pressed="${n===c}">Class ${n}</button>`).join('');
 app.innerHTML=`<section class="use"><h2>Hard puzzles</h2><p>${a.length} puzzles from all ${rows().length} chapters of Class ${c}, mixed. ${d===a.length?'<b>You solved every one!</b>':d?`<b>${d} of ${a.length} solved.</b>`:'No clock and no marks.'}</p><div class="row"><button class="b go" data-do="puzzle">${d&&d<a.length?'Go on':'Start'}</button></div></section>
 <section class="use"><h2>Beat your time</h2><p>${NEEDED} questions from different lessons of Class ${c}. A wrong answer adds ${EXTRA} seconds. The clock stops while you read an answer. The questions are new every time.</p><p>${b?`<b>Your best time: ${time(b)}</b>`:'You have no time to beat yet.'}</p><div class="row"><button class="b go" data-do="race">Start the clock</button></div></section>`}
// puzzles: one that is not solved yet, never the same twice in a row
function puzzle(){mode='puzzle';const a=all(),open=a.filter(p=>!won(p.r)[p.i]),l=(open.length?open:a).filter(p=>!now||p.x!==now.x);now=pick(l.length?l:a);T.raw=0;T.keys='text';const {r,x}=now;
 app.innerHTML=`<section class="use"><p class="src">${r[4]}. ${a.length-open.length} of ${a.length} solved.</p><h2>${x.t}</h2><p class="q">${T(x.q)}</p>${x.p||''}${tryIt(x.a,x.n,0,x.any,x.q)}<details><summary>Give me a hint</summary><p>${T(x.h)}</p></details><details><summary>Show the full solution</summary><ol>${x.s.map(s=>`<li>${T(s)}</li>`).join('')}</ol><p><b>Answer:</b> ${T(x.a)}</p></details><div class="row nav"><button class="b" data-do="menu">Back</button><button class="b" data-do="puzzle">Another puzzle</button></div></section>`;scrollTo(0,0)}
app.addEventListener('solved',()=>{if(mode!=='puzzle')return;const {r,i}=now,s=mem[r[0]]=get('maths:'+r[1]);((s.x??={}).s??={})[i]=1;s.done??={};put('maths:'+r[1],s);const n=app.querySelector('[data-do=puzzle]');n.classList.add('go');n.textContent='Next puzzle'});
// the race needs the question makers of all chapters of the class
const load=ks=>Promise.all(ks.filter(k=>!CH[k]).map(k=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=k+'.js';s.dataset.k=k;s.onload=()=>CH[k]?ok():no();s.onerror=no;document.body.append(s)})));
startChapter=C=>{CH[document.currentScript.dataset.k]=C};
async function begin(){mode='race';app.innerHTML='<p>Getting the questions ready …</p>';try{await load(rows().map(r=>r[0]))}catch(e){app.innerHTML='<p>The questions did not load. Please check your connection and try again.</p><div class="row"><button class="b" data-do="menu">Back</button></div>';return}
 if(mode!=='race')return;
 // two of three questions come from medium and hard lessons
 const L=shuffle(rows().flatMap(r=>r[7].map((l,i)=>({r,i,d:l[0]})))),hard=L.filter(l=>l.d!=='E'),easy=L.filter(l=>l.d==='E'),n=Math.min(7,hard.length),plan=shuffle([...hard.slice(0,n),...easy,...hard.slice(n)].slice(0,NEEDED));
 race={plan,i:0,right:0,add:0,miss:[],t0:Date.now()};clearInterval(tick);tick=setInterval(()=>{if($('clock'))$('clock').textContent=time(sofar())},500);question()}
function question(){const {plan,i}=race,{r,i:l}=plan[i],C=CH[r[0]];T.raw=C.raw;T.keys=C.keys||'numeric';const p=race.p=C.lessons[l].make(Math.floor(Math.random()*6));race.over=0;
 app.innerHTML=`<p class="clock" id="clock">${time(sofar())}</p><h2>Question ${i+1} of ${NEEDED}</h2><p class="q">${T(p.q)}</p>${p.pic||''}<div id="ans">${p.o?`<div class="row">${p.o.map((o,j)=>`<button class="b" data-o="${j}">${T(o)}</button>`).join('')}</div>`:`<form id="fa"><p class="eq">${T(p.ans,true)}</p><div class="row"><button class="b go">Check</button></div></form>`}</div><div id="msg"></div>`;$('x0')?.focus()}
function judge(ok,j){if(race.over)return;race.over=1;race.stop=Date.now();const {p,plan,i}=race;if(ok)race.right++;else{race.add+=EXTRA;race.miss.push(plan[i])}
 $('ans').querySelectorAll('button,input').forEach(e=>e.disabled=true);if(p.o)$('ans').querySelectorAll('[data-o]').forEach((e,n)=>{if(n===p.r)e.classList.add('right');else if(n===j)e.classList.add('wrong')});
 $('clock').textContent=time(sofar());$('msg').innerHTML=(ok?say('happy','<p>Yes!</p>'):say('think',`<p>No, that is ${EXTRA} seconds more. The answer is ${T(p.a)}.</p>`))+`<div class="row"><button class="b go" data-do="next">${race.i+1<NEEDED?'Next question':'See my time'}</button></div>`;$('msg').querySelector('button').focus()}
function finish(){clearInterval(tick);const t=(race.end-race.t0)/1000+race.add,k='t'+c,old=best[k],rec=race.right>=6&&(!old||t<old);if(rec){best[k]=t;best.c=c;put(KEY,best)}const m=[...new Map(race.miss.map(x=>[x.r[0]+x.i,x])).values()];
 app.innerHTML=`<h2>${race.right} of ${NEEDED} right in ${time(t)}</h2>${say('happy',`<p>${rec?old?`A new best! You were ${time(old-t)} faster than before.`:'That is your first time to beat.':race.right<6?'A time counts from 6 right answers. Try again when you like.':`Your best is still ${time(old)}.`}</p>`)}${m.length?`<p>These lessons are worth a look:</p><ul>${m.map(({r,i})=>`<li><a href="${r[0]}.html#${i+1}" data-open="${r[1]}#${i+1}">${r[7][i][1]}</a></li>`).join('')}</ul>`:''}<div class="row nav"><button class="b" data-do="menu">Back</button><button class="b go" data-do="race">Race again</button></div>`;scrollTo(0,0)}
app.addEventListener('submit',e=>{if(e.target.id!=='fa')return;e.preventDefault();const b=[...e.target.querySelectorAll('.blank')],v=b.map(x=>num(x.value)),w=b.map(x=>+x.dataset.a),p=race.p;
 if(v.some(x=>!Number.isFinite(x))){$('msg').innerHTML=say('think','<p>Write a number in every box first.</p>');return}
 const up=a=>[...a].sort((x,y)=>x-y),eq=(a,b)=>a.every((x,i)=>x===b[i]);judge(p.eq&&w[1]?v[1]>0&&v[0]*w[1]===v[1]*w[0]:p.any?eq(up(v),up(w)):eq(v,w))});
document.addEventListener('click',e=>{const a=e.target.closest('[data-open]');if(a)try{localStorage.setItem('maths:open',a.dataset.open)}catch(x){}const b=e.target.closest('button');if(!b||b.disabled)return;const D=b.dataset;
 if(D.c){c=+D.c;best.c=c;put(KEY,best);now=null;try{history.replaceState(null,'','#class-'+c)}catch(x){}return menu()}
 if(D.o!=null)return judge(+D.o===race.p.r,+D.o);
 switch(D.do){case'menu':return menu();case'puzzle':return puzzle();case'race':return begin();case'next':if(!race?.over)return;race.over=0;race.t0+=Date.now()-race.stop;race.stop=0;race.i++;if(race.i<NEEDED)return question();race.end=Date.now();return finish()}});
menu();
}
