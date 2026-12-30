/* The lesson player for Classes 1 to 5: short parts, big buttons, and a voice that reads everything aloud. */
startChapter=C=>{
const app=$('app'),KEY='maths:'+C.id,N=C.lessons.length,I=INFO,NEED=5;let S={l:-1,s:0,done:{},got:{}},V={};
const load=()=>{try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&o.done)S={...S,...o}}catch(e){}S.got??={}},save=()=>{S.at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};load();
document.body.classList.add('kid');
/* the voice */
let on=1;try{on=localStorage.getItem('maths:voice')!=='0'}catch(e){}
const synth=window.speechSynthesis,SP='<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9q2.5 3 0 6M18.5 6.5q5 5.500 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const words=h=>{const d=document.createElement('div');d.innerHTML=String(h).replace(/<svg.*?<\/svg>/gs,' ').replace(/<div class="(em|side)".*?<\/div>/gs,' ').replace(/<\/(p|h\d|li|div)>/g,'. ');return d.textContent.replace(/₹ ?(\d[\d,]*)/g,'$1 rupees').replace(/(\d),(?=\d)/g,'$1').replace(/ \+ /g,' plus ').replace(/ [−-] /g,' minus ').replace(/ × /g,' times ').replace(/ ÷ /g,' divided by ').replace(/ = /g,' is equal to ').replace(/_{2,}|☐|\?(?= )/g,m=>m==='?'?'?':' what ').replace(/\p{Extended_Pictographic}/gu,' ').replace(/(\. ?){2,}/g,'. ').replace(/\s+/g,' ').trim()};
const speak=(h,force)=>{if(!synth||!on&&!force)return;if(!force&&navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;synth.cancel();const t=words(h);if(!t)return;const u=new SpeechSynthesisUtterance(t);u.lang='en-IN';u.rate=.85;const v=synth.getVoices();u.voice=v.find(x=>/en[-_]IN/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null;synth.speak(u)};
addEventListener('pagehide',()=>synth?.cancel());
const talk=(m,h)=>`<div class="say"><div>${face(m)}</div><div aria-live="polite">${h}</div></div>`;
let said='';const tell=h=>{said=h;speak(h)},ear=()=>synth?`<button class="b ear" data-k="ear" aria-label="Read it to me again">${SP}</button>`:'';
const ask1=q=>`<div class="ask"><p class="q">${T(q)}</p>${ear()}</div>`;
/* top bar */
const bar=()=>{$('bar').innerHTML=`<div class="brand"><a class="logo" href="index.html"><svg width="32" height="32" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="8" fill="#24403a"/><path d="M8 14h12M14 7.6v.2M14 20.2v.2" stroke="#e6c981" stroke-width="2.4" stroke-linecap="round"/></svg>Sabki Vidya</a>${synth?`<button class="b voice" data-k="voice" aria-pressed="${!!on}">${SP}<span>Voice ${on?'on':'off'}</span></button>`:''}</div>`};bar();
const L=()=>C.lessons[S.l],parts=()=>['Look','Play',...(L().examples.length?['Solve']:[]),'Your turn','At home'];
const go=(l,s)=>{S.l=l;S.s=s;V={};save();try{history.replaceState(null,'','#'+(l<0?'all':l+1))}catch(e){}draw();scrollTo(0,0);const h=document.querySelector('h1,h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}};
const stars=(n,of)=>`<p class="stars" role="img" aria-label="${n} of ${of} stars">${upto(of,i=>`<i class="${i<n?'d':''}">★</i>`).join('')}</p>`;
const nav=(ok,next='Next')=>`<div class="row nav"><button class="b" data-k="back">Back</button><button class="b ${ok?'go':''}" data-k="next">${ok?next:'Skip'}</button></div>`;
function top(){const p=parts();$('head').innerHTML=`<button class="link" data-k="home">Class ${I.c}, ${I.name}</button><p class="ttl">${L().title}</p><div class="kst">${p.map((x,i)=>`<button data-s="${i}"${i===S.s?' aria-current="step"':''} class="${i<=S.s?'d':''}">${x}</button>`).join('')}</div>`}
function draw(){if(S.l<0||S.l>N)return home();if(S.l===N)return mix();top();({Look:look,Play:play,Solve:solve,'Your turn':turn,'At home':end})[parts()[S.s]||'Look']()}
function home(){S.l=-1;const n=upto(N).filter(i=>S.done[i]).length,nx=Math.max(0,C.lessons.findIndex((l,i)=>!S.done[i]));$('head').innerHTML=`<p class="cls">Class ${I.c}, ${I.n}</p><h1>${I.name}</h1>`;
 const to=(p,t)=>p?`<a class="b" href="${p[0]}.html#all" data-to="${p[0]}#all">${t}: ${p[1]}</a>`:'';
 app.innerHTML=`${talk('happy',`<p>Hi, I’m Tara! ${C.intro}</p>`)}<div class="kls">${C.lessons.map((l,i)=>`<button class="b" data-l="${i}"><span class="no">${i+1}</span><span><b>${l.title}</b><small>${S.done[i]?'★★★★★':i===nx?'Start here':S.got[i]?'★'.repeat(S.got[i]):'New'}</small></span></button>`).join('')}<button class="b" data-l="${N}"><span class="no">★</span><span><b>Mixed game</b><small>${S.done.c?`Best: ${S.done.c} of 10`:'10 questions from all lessons'}</small></span></button></div>
 <section class="grown"><h2>For the grown-up</h2><p>${I.c<3?'Sit together for these lessons. Tara reads everything aloud, so your child does not need to read yet. Five or ten minutes is enough for one day.':'Tara can read everything aloud. Ten or fifteen minutes is enough for one day. Keep paper and a pencil ready.'} Each lesson ends with something to do away from the screen. That part matters most.</p>${synth?'':'<p>This browser can’t read aloud. Please read the text to your child.</p>'}<div class="row"><a class="b" id="ws" href="sheet.html#${C.id}">Worksheet for this chapter</a></div></section>
 <div class="row nav">${to(I.k?.[0],'Before')}${to(I.k?.[1],'Next')}</div><p><small>${C.note}</small></p>`;
 said=`${I.name}. ${C.intro}`}
/* Look: one picture and one or two sentences at a time */
function look(){V.i??=0;const l=L().look,[p,t]=l[V.i],last=V.i===l.length-1;app.innerHTML=`<h2 class="vh">Look</h2><div class="card">${p}</div>${talk(last?'happy':'think',`<p>${T(t)}</p>`)}<div class="row">${ear()}${last?'':`<button class="b go" data-k="more">Go on</button><small>${V.i+1} of ${l.length}</small>`}</div>${nav(last,'Play now')}`;tell(T(t))}
/* Play */
function play(){V.m??=0;const l=L().play,g=l[V.m];if(!g){app.innerHTML=`<h2>Well played!</h2>${stars(l.length,l.length)}${talk('happy',`<p>${T(L().sum[0])}</p>`)}<div class="row"><button class="b" data-k="replay">Play again</button></div>${nav(true)}`;return tell('Well played! '+T(L().sum[0]))}
 V.g=null;app.innerHTML=`<h2 class="vh">Play, game ${V.m+1} of ${l.length}</h2>${stars(V.m,l.length)}${ask1(g.q)}<div class="card" id="gm"></div><div id="msg"></div>${nav(false)}`;start(g);tell(T(g.q))}
const opts=(o,x='')=>`<div class="opts${o.some(a=>/</.test(a))?' pics':o.every(a=>a.length<5)?' few':''}">${o.map((a,i)=>`<button class="b" data-o="${i}"${x}>${T(a)}</button>`).join('')}</div>`;
const okBtn='<div class="row"><button class="b go" data-k="ok">Done</button><button class="b" data-k="zero">Start again</button></div>';
function start(g){const s=V.g={on:new Set(),seq:[],v:0,i:0,h:12,mi:0,at:g.from,put:[]};if(g.t==='pick'){s.o=shuffle(g.o)}if(g.t==='order')s.o=shuffle(g.a.map((x,i)=>i));if(g.t==='share')s.put=upto(g.k,()=>0);if(g.t==='sort')s.o=shuffle(g.items);board(g)}
function board(g){const s=V.g,B=$('gm');
 if(g.t==='count')B.innerHTML=`<div class="em tap${g.cell?' cell':''}" style="--n:${g.per||5}">${upto(g.of,i=>`<button data-i="${i}" aria-pressed="${s.on.has(i)}" aria-label="${s.on.has(i)?'chosen':'tap'}">${g.cell?'':g.e}</button>`).join('')}</div><p class="big">${s.on.size}</p>${okBtn}`;
 if(g.t==='pick')B.innerHTML=(g.pic||'')+opts(s.o);
 if(g.t==='order')B.innerHTML=`<p class="line2">${s.seq.map(i=>`<span>${T(g.a[i])}</span>`).join('')||'&nbsp;'}</p><div class="opts">${s.o.map(i=>`<button class="b" data-i="${i}"${s.seq.includes(i)?' disabled':''}>${T(g.a[i])}</button>`).join('')}</div>`;
 if(g.t==='sort')B.innerHTML=`<div class="big">${s.o[s.i][0]}</div><p class="cap">${s.i+1} of ${s.o.length}</p>${opts(g.bins)}`;
 if(g.t==='build')B.innerHTML=`<div class="built">${g.show?g.show(s.seq):s.seq.map(i=>g.u[i][1]).join('')}</div><p class="big">${g.pre||''}${s.v}${g.post||''}</p><div class="opts">${g.u.map((u,i)=>`<button class="b" data-i="${i}" aria-label="add ${u[2]||u[0]}">+ ${u[1]}</button>`).join('')}</div>${okBtn}`;
 if(g.t==='share'){const left=g.n-s.put.reduce((a,b)=>a+b,0);B.innerHTML=`<p>Left: <b>${left}</b></p>${em(g.e,left)}<div class="opts plates">${s.put.map((n,i)=>`<button class="b" data-i="${i}" aria-label="plate ${i+1}, has ${n}"${left?'':' disabled'}><b>${g.who?.[i]||'Plate '+(i+1)}</b><span class="em" style="--n:3">${upto(n,()=>`<span>${g.e}</span>`).join('')}</span></button>`).join('')}</div>${okBtn}`}
 if(g.t==='line')B.innerHTML=`<div class="nl">${upto((g.hi-g.lo)/g.st+1,i=>g.lo+i*g.st).map(v=>`<button data-i="${v}" aria-pressed="${v===s.at}">${v===s.at?'<em>🐸</em>':''}${v}</button>`).join('')}</div>${okBtn}`;
 if(g.t==='clock')B.innerHTML=`${clock(s.h,s.mi)}<div class="row"><button class="b" data-i="h">Move the short hand</button>${g.st<60?'<button class="b" data-i="m">Move the long hand</button>':''}</div>${okBtn}`}
function won(g){$('gm').querySelectorAll('button').forEach(b=>b.disabled=true);$('msg').innerHTML=talk('happy',`<p>${T(g.yes)}</p>`)+'<div class="row"><button class="b go" data-k="won">Go on</button></div>';tell('Yes! '+T(g.yes));$('msg').querySelector('button').focus()}
const oops=t=>{$('msg').innerHTML=talk('think',`<p>${T(t)}</p>`);tell(t)};
function tapped(g,b){const s=V.g,i=+b.dataset.i;$('msg').innerHTML='';
 if(g.t==='count'){s.on.has(i)?s.on.delete(i):s.on.add(i);speak(''+s.on.size);board(g)}
 if(g.t==='order'){if(T(g.a[i])===T(g.a[s.seq.length])){s.seq.push(i);board(g);speak(g.a[i]);if(s.seq.length===g.a.length)won(g)}else return oops('Not that one yet. Which one comes next?')}
 if(g.t==='build'){s.v=+(s.v+g.u[i][0]).toFixed(2);s.seq.push(i);board(g);speak(''+s.v)}
 if(g.t==='share'){s.put[i]++;board(g)}
 if(g.t==='line'){s.at=i;board(g);speak(''+i)}
 if(g.t==='clock'){if(b.dataset.i==='h')s.h=s.h%12+1;else s.mi=(s.mi+g.st)%60;board(g)}
 if(g.t!=='order')app.querySelector(`#gm [data-i="${b.dataset.i}"]`)?.focus()}
function check(g){const s=V.g;
 if(g.t==='count')return s.on.size===g.n?won(g):oops(s.on.size<g.n?`You have ${s.on.size}. You need more.`:`You have ${s.on.size}. That is too many. Tap one again to take it away.`);
 if(g.t==='build')return s.v===g.n&&(!g.most||s.seq.length<=g.most)?won(g):oops(s.v===g.n?'That is right, but you can do it with fewer pieces. Start again.':s.v<g.n?`You have ${g.pre||''}${s.v}. You need more.`:`You have ${g.pre||''}${s.v}. That is too much. Start again.`);
 if(g.t==='share'){const left=g.n-s.put.reduce((a,b)=>a+b,0),fair=s.put.every(x=>x===s.put[0]);return fair&&left===(g.left||0)?won(g):oops(!fair?'Not everyone has the same. Start again and go round, one for each.':left>=g.k?'There are more to give.':'Look at how many are left.')}
 if(g.t==='line')return s.at===g.n?won(g):oops(`The frog is on ${s.at}. Try again.`);
 if(g.t==='clock')return s.h===g.h&&s.mi===g.mi?won(g):oops(s.h!==g.h?'Look at the short hand. Which number should it show?':'The short hand is right. Now move the long hand.')}
function chose(g,b){const s=V.g,i=+b.dataset.o;
 if(g.t==='pick'){if(s.o[i]===g.o[0]){b.classList.add('right');won(g)}else{b.disabled=true;b.classList.add('wrong');oops(g.hint||'Not this one. Look again.')}}
 if(g.t==='sort'){if(i===s.o[s.i][1]){s.i++;$('msg').innerHTML='';if(s.i<s.o.length){board(g);speak('Yes!')}else won(g)}else oops('Not in there. Look again.')}}
/* Solve: examples line by line (from Class 3) */
function solve(){V.e??=0;V.k??=1;const ex=L().examples,p=ex[V.e],all=V.k>=p.steps.length,last=V.e===ex.length-1;app.innerHTML=`<h2>Watch how it is solved</h2>${ask1(p.q)}${p.pic||''}${p.steps.slice(0,V.k).map((s,i)=>`<div class="step ${i===V.k-1?'new':''}">${stepHtml(s,i)}</div>`).join('')}${all?talk('happy',`<p><b>Answer:</b> ${T(p.a)}</p>`):''}<div class="row">${all?last?'':'<button class="b go" data-k="ex">Next example</button>':'<button class="b go" data-k="step">Show the next step</button>'}</div>${nav(all&&last)}`;const s=p.steps[V.k-1];tell(V.k>1?`${T(s.t)}. ${T(s.x)} ${T(s.e)}`:T(p.q)+'. '+T(s.t)+'. '+T(s.x)+' '+T(s.e))}
/* Your turn, and the mixed game */
const seen=new Set();
function fresh(l,n){let p,k,t=0;do{p=C.lessons[l].make(t<20?n%8:R(0,7));k=p.q+(p.pic||'')+p.a}while(seen.has(k)&&++t<40);if(t>=40)seen.clear();seen.add(k);return p}
function qbox(p,h){V.p=p;V.t=0;V.over=0;app.innerHTML=`${h}${ask1(p.q)}${p.pic?`<div class="card">${p.pic}</div>`:''}<div id="ans">${p.o?opts(p.o):`<form id="fa"><p class="eq">${T(p.ans,true)}</p><div class="row"><button class="b go">Check</button></div></form>`}</div><div id="msg"></div>`;tell(T(p.q)+(p.o&&p.o.every(o=>!/</.test(o))&&p.o.join('').length<90?'. '+p.o.map(o=>T(o)).join(', or '):''))}
function turn(){V.r??=S.done[S.l]?0:S.got[S.l]||0;V.i??=0;if(V.r>=NEED){S.done[S.l]=1;S.got[S.l]=NEED;save();app.innerHTML=`<h2>Five stars!</h2>${stars(5,5)}${talk('happy','<p>You did it all on your own!</p>')}<div class="row"><button class="b" data-k="again">More questions</button></div>${nav(true)}`;return tell('Five stars! You did it all on your own!')}
 qbox(fresh(S.l,V.i),`<h2 class="vh">Your turn</h2>${stars(V.r,NEED)}`);app.insertAdjacentHTML('beforeend',nav(false))}
function mix(){V.i??=0;V.r??=0;$('head').innerHTML=`<button class="link" data-k="home">Class ${I.c}, ${I.name}</button><p class="ttl">Mixed game</p>`;if(V.i>=10){S.done.c=Math.max(S.done.c||0,V.r);save();app.innerHTML=`<h2>${V.r} of 10</h2>${stars(V.r,10)}${talk('happy',`<p>${V.r>7?'Wonderful! You know this chapter.':'Good work! Look at one lesson again, then play once more.'}</p>`)}<div class="row nav"><button class="b" data-k="home">All lessons</button><button class="b go" data-k="again">Play again</button></div>`;return tell(`You got ${V.r} of 10.`)}
 V.plan??=shuffle(upto(10,i=>i%N));qbox(fresh(V.plan[V.i],R(0,7)),`<h2 class="vh">Question ${V.i+1} of 10</h2><p><small>Question ${V.i+1} of 10</small></p>`)}
function judge(ok,b,typed){const p=V.p;if(V.over)return;
 if(ok||V.t||p.o?.length===2||S.l===N){V.over=1;const star=ok&&!V.t;if(star){V.r++;if(S.l<N&&!S.done[S.l]){S.got[S.l]=V.r;save()}}
  $('ans').querySelectorAll('button,input').forEach(e=>e.disabled=true);if(p.o)$('ans').querySelectorAll('[data-o]').forEach((e,i)=>{if(i===p.r)e.classList.add('right');else if(e===b)e.classList.add('wrong')});
  const st=p.steps.length>1||!p.o,w=ok?`<p><b>Yes!</b> ${star?'A star for you.':'You found it.'}</p>`:`<p>${st?'Let’s solve it together.':T(p.why||p.steps[0].x)}</p>${p.o&&/</.test(p.a)?'':`<p>The answer is <b>${T(p.a)}</b>.</p>`}`;
  $('msg').innerHTML=talk(ok?'happy':'think',w)+(st?ok?`<details><summary>See how it is solved</summary>${p.steps.map((s,i)=>`<div class="step">${stepHtml(s,i)}</div>`).join('')}</details>`:p.steps.map((s,i)=>`<div class="step">${stepHtml(s,i)}</div>`).join(''):'')+'<div class="row"><button class="b go" data-k="nq">Next question</button></div>';
  tell(ok?star?'Yes! A star for you.':'Yes! You found it.':T(p.why||p.steps[0].x)+' The answer is '+T(p.a));$('msg').querySelector('[data-k]').focus({preventScroll:!ok})}
 else{V.t=1;if(b){b.disabled=true;b.classList.add('wrong')}const tr=typed&&p.trap?p.trap(typed):'',h=p.o&&p.steps.length<2?p.why:tr||`${p.steps[0].t}. ${p.steps[0].help||p.steps[0].x}`;$('msg').innerHTML=talk('think',`<p>Not yet. ${T(h)}</p><p>Try once more.</p>`);tell('Not yet. '+T(h)+' Try once more.')}}
function end(){const l=L();app.innerHTML=`<h2>Remember</h2>${talk('happy',`<p>${T(l.sum[0])}</p>`)}<h2>At home</h2><div class="card home"><p>${T(l.home)}</p></div><div class="row">${ear()}</div>${nav(true,S.l<N-1?'Next lesson':'Mixed game')}`;tell(T(l.sum[0])+' At home. '+T(l.home))}
app.addEventListener('submit',e=>{e.preventDefault();const b=[...e.target.querySelectorAll('.blank')],v=b.map(x=>num(x.value)),w=b.map(x=>+x.dataset.a),p=V.p;if(v.some(x=>!Number.isFinite(x)))return oops('Write a number in every box first.');const up=a=>[...a].sort((x,y)=>x-y),eq=(a,c)=>a.every((x,i)=>x===c[i]),ok=p.eq&&w[1]?v[1]>0&&v[0]*w[1]===v[1]*w[0]:p.any?eq(up(v),up(w)):eq(v,w);if(!ok)b.forEach((x,i)=>x.classList.toggle('good',v[i]===w[i]));judge(ok,null,v)});
document.addEventListener('click',e=>{const to=e.target.closest?.('[data-to]');if(to)try{localStorage.setItem('maths:open',to.dataset.to)}catch(x){}if(e.target.id==='ws')try{localStorage.setItem('maths:deck',C.id)}catch(x){}
 const b=e.target.closest('button');if(!b||b.disabled)return;const D=b.dataset,g=S.l>=0&&S.l<N&&parts()[S.s]==='Play'?L().play[V.m]:null;
 if(D.l!=null)return go(+D.l,0);if(D.s!=null)return go(S.l,+D.s);
 if(D.o!=null)return g?chose(g,b):judge(+D.o===V.p.r,b);if(D.i!=null&&g)return tapped(g,b);
 switch(D.k){case'home':return go(-1,0);case'back':return S.s?go(S.l,S.s-1):go(-1,0);case'next':return S.s<parts().length-1?go(S.l,S.s+1):go(S.l+1,0);
  case'ear':return speak(said,1);case'voice':on=!on;try{localStorage.setItem('maths:voice',on?'1':'0')}catch(x){}if(!on)synth?.cancel();bar();if(on)speak(said);return document.querySelector('.voice').focus();
  case'more':V.i++;look();return app.querySelector('.go')?.focus();case'won':V.m++;play();return scrollTo(0,0);case'replay':V.m=0;return play();case'ok':return check(g);case'zero':start(g);$('msg').innerHTML='';return;
  case'step':V.k++;solve();return app.querySelector('.new').scrollIntoView({block:'center'});case'ex':V.e++;V.k=1;solve();return scrollTo(0,0);
  case'nq':V.i++;S.l===N?mix():turn();return scrollTo(0,0);case'again':V={};if(S.l===N)return mix();V.r=0;return turn()}});
const jump=()=>{let h=location.hash.slice(1);try{const w=(localStorage.getItem('maths:open')||'').split('#');localStorage.removeItem('maths:open');if(!h&&w[0]===C.id)h=w[1]}catch(e){}if(h==='all')S.l=-1;else if(/^\d+p?$/.test(h)&&+parseInt(h)>0&&parseInt(h)<=N+1){const p=h.endsWith('p');if(S.l!==parseInt(h)-1||p){S.l=parseInt(h)-1;S.s=p?1:0;V={}}}};
addEventListener('hashchange',()=>{jump();draw()});jump();draw()};
