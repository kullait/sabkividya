/* Lesson engine. A chapter file calls startChapter({id,title,intro,lessons,challenge}).
   Text may hold {a/b} for a fraction and [n] for a number the student may have to fill in. */
const $=i=>document.getElementById(i),pick=l=>l[Math.floor(Math.random()*l.length)],shuffle=l=>l.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const T=(s,blank)=>{let k=0;return s.replace(/\{([^{}/]+)\/([^{}/]+)\}/g,(m,a,b)=>`<span class="f"${m.includes('[')&&blank?'':` role="img" aria-label="${(a+' over '+b).replace(/[[\]]/g,'')}"`}><i>${a}</i><i>${b}</i></span>`)
 .replace(/\[(−?\d+(?:\.\d+)?)\]/g,(m,n)=>blank?`<input class="blank${n.length>3?' wide':''}" id="x${k++}" inputmode="${T.keys}" autocomplete="off" maxlength="9" aria-label="missing number ${k}" data-a="${n.replace('−','-')}">`:!T.raw&&/^−?\d{5,}$/.test(n)?n.replace(/\d+/,d=>(+d).toLocaleString('en-IN')):n).replace(/−₹/g,'−\u2060₹')};
T.keys='numeric'; // 'decimal' or 'text' when a chapter needs a point or a minus sign
// A hint says what to do (the step's name), then why, then a small nudge. "lead" is the word in front, like Start here
const {tipOf,hintOf,kindOf,idOf,helpFor}=(()=>{
const bare=s=>String(s??'').replace(/<svg.*?<\/svg>|<[^>]*>/gs,'').trim(),dot=s=>/[.?!:…]$/.test(bare(s))?s:s+'.';
const words=s=>bare(s).toLowerCase().match(/[a-zα-ω\d]+/g)||[];
function tipOf(s){let h=s.help||'';const b=bare(h);
 if(!b||b.startsWith('Read the step again'))return'';
 const seen=new Set([...words(s.t),'it','them','the','both','all','these','two','numbers']),r=words(s.x).join(' ');
 if(words(h).every(w=>seen.has(w))||r.includes(words(h).join(' ')))return'';           // says nothing new
 if(/[+−×÷]/.test(b)&&!/[a-z]{2}|[=?:]/.test(b))return dot('Work out '+h);              // only a sum, like 10 − 5
 if(/^[\dπr²³hl{}/]+$/.test(b)&&/[πr]/.test(b))return dot('Use '+h);                      // only a formula, like πr²
 return dot(h)}
const hintOf=(s,lead)=>{const h=tipOf(s);return`<p><b>${lead}: ${T(dot(s.t))}</b> ${s.x?T(dot(s.x)):h?'':T(s.e)}</p>${h?`<p>${T(h)}</p>`:''}`};
// Two questions are of one kind when their steps have the same names, whatever the numbers are
const kindOf=p=>p.steps.map(s=>s.t.replace(/[−-]?\d[\d.,]*/g,'#').replace(/#([a-z])\b/g,'$1')).join('|'),idOf=p=>p.q+(p.pic||'')+p.a;
const sizeOf=p=>p.steps.reduce((t,s)=>t+(bare(s.e).match(/\d+(\.\d+)?/g)||[]).reduce((a,b)=>a+ +b,0),0);
// For a stuck student: a solved question of the same kind as the missed one, and one more with small numbers
function helpFor(l,miss){const k=kindOf(miss),used=new Set([idOf(miss)]),fit=p=>kindOf(p)===k&&!used.has(idOf(p)),pool=[];
 let ex=l.examples.find(fit);if(ex)used.add(idOf(ex));
 for(let n=0;n<400&&pool.length<9;n++){const p=l.guided&&n<5?l.guided(n):l.make(n%20);if(fit(p)){used.add(idOf(p));pool.push(p)}}
 pool.sort((a,b)=>sizeOf(a)-sizeOf(b));let p=pool[0];
 if(!ex){ex=pool[1]||pool[0]||l.examples.find(e=>!used.has(idOf(e)))||l.examples[0];used.add(idOf(ex));if(p===ex)p=null}
 for(let n=0;!p&&n<60;n++){const c=l.make(n%20);if(!used.has(idOf(c)))p=c}
 return{ex,p:p||l.make(0),like:kindOf(ex)===k}}
return{tipOf,hintOf,kindOf,idOf,helpFor}})();
const say=(m,h)=>`<div class="say"><div>${face(m)}</div><div aria-live="polite">${h}</div></div>`;
const stepHtml=(s,i,blank)=>`<h3>Step ${i+1}. ${T(s.t)}</h3><p>${T(s.x)}</p>${s.pic||''}<p class="eq">${T(s.e,blank)}</p>`;
// p.w is the short written method: lines {e: what to write, x: why, help, soft?}
let FULL=false;
 const given=a=>FULL&&a?a.map(e=>`<div><p class="eq">${T(e)}</p></div>`).join(''):'';
 const book=(w,live)=>`<div class="book">${w.map(l=>`${given(l.pre)}<div><p class="eq">${T(l.e)}</p><small>${T(l.x)}</small></div>${given(l.post)}`).join('')}${live||''}</div>`;
/* Answer boxes outside the lessons. ans holds [n] for every box.
   near: 1 lets a rounded answer count when it is within 1%; a list gives each box its own limit instead.
   any: the first so many boxes may be filled in any order. q is the question: if it asks for lowest terms, an equal fraction is not enough. */
const pairs=ans=>{const m=[...ans.matchAll(/\[−?[\d.]+\]/g)],o=[];for(let i=1;i<m.length;i++){const t=ans.slice(m[i-1].index+m[i-1][0].length,m[i].index);if(t==='/'||t===' : ')o.push(i-1)}return o.join()};
const boxes=a=>{const k=T.keys;T.keys=/\[−/.test(a)?'text':'decimal';const h=T(a,true);T.keys=k;return h};
const tryIt=(ans,near,guess,any,q)=>`${guess?`<form class="guess"><label>First a quick guess. About how much? <input class="blank wide" inputmode="text" autocomplete="off" maxlength="12"></label><button class="b">Keep my guess</button></form>`:''}<form class="try" data-near="${Array.isArray(near)?near.join():near?'1%':''}" data-any="${any||''}" data-eq="${pairs(ans)}" data-low="${/lowest|simplest/i.test(q||'')?1:''}"${guess?' hidden':''}><p class="eq">${boxes(ans)}</p><div class="row"><button class="b go">Check</button></div></form><div class="tmsg" aria-live="polite"></div>`;
const num=v=>v.trim()===''?NaN:Number(v.replace(/[−–]/,'-').replace(/[, ₹%°]/g,''));
document.addEventListener('submit',e=>{const f=e.target;if(!/^(try|guess)$/.test(f.className))return;const m=f.parentElement.querySelector('.tmsg');if(f.className==='guess'){e.preventDefault();f.hidden=true;const t=f.parentElement.querySelector('.try'),g=f.querySelector('input').value.trim();t.hidden=false;if(g)t.insertAdjacentHTML('afterbegin',`<p>Your guess: <b>${g.replace(/[&<]/g,'')}</b>. Now work it out.</p>`);t.querySelector('.blank').focus();return}
 e.preventDefault();const b=[...f.querySelectorAll('.blank')],v=b.map(x=>num(x.value)),w=b.map(x=>+x.dataset.a);if(v.some(x=>!Number.isFinite(x))){m.innerHTML=say('think','<p>Write a number in every box first.</p>');return}
 const {near,any,eq,low}=f.dataset,lim=i=>near==='1%'?Math.abs(w[i])*.01:near?+near.split(',')[i]:0,ok=v.map((x,i)=>Math.abs(x-w[i])<=lim(i)+1e-9);
 if(any){const rest=w.slice(0,+any);for(let i=0;i<+any;i++){const j=rest.indexOf(v[i]);ok[i]=j>=0;if(ok[i])rest.splice(j,1)}}
 let same=0;if(eq)for(const i of eq.split(',').map(Number)){const [a,c]=[v[i],v[i+1]];if(!(ok[i]&&ok[i+1])&&a&&c&&Number.isInteger(a)&&Number.isInteger(c)&&a*w[i+1]===c*w[i]){if(low)same=1;else ok[i]=ok[i+1]=true}}
 b.forEach((x,i)=>x.classList.toggle('good',ok[i]));if(same){m.innerHTML=say('think','<p>That is equal, well done. But the question asks for lowest terms. Divide both numbers by the same number.</p>');return}
 if(ok.every(Boolean))f.dispatchEvent(new CustomEvent('solved',{bubbles:true}));m.innerHTML=ok.every(Boolean)?say('happy','<p>Yes! That is right.</p>'):say('think',`<p>${ok.some(Boolean)?'Part of it is right. The green box is done.':'Not yet.'} Try again, or open the solution below.</p>`)});
// Reasons for steps that have none in the chapter file. w: one {step title: reason} for each lesson; a title may end with *
const reasons=(C,w)=>{if(!w)return;const why=(i,t)=>{const o=w[i]||{};return o[t]||Object.entries(o).find(([k])=>k.endsWith('*')&&t.startsWith(k.slice(0,-1)))?.[1]||''};
 C.lessons.forEach((l,i)=>{const f=p=>{p.steps.forEach(s=>{if(!s.x){s.x=why(i,s.t);for(const y of p.w||[])if(!y.x&&y.e===s.e)y.x=s.x}});return p};l.examples.forEach(f);if(l.exam.ex)f(l.exam.ex);for(const[o,k]of[[l,'make'],[l,'guided'],[l.exam,'make']])if(o[k]){const g=o[k];o[k]=n=>f(g(n))}})};
// some hosts drop the #a from a link, so it is also noted for the next page
const landed=p=>{let h=location.hash.slice(1);try{const w=(localStorage.getItem('maths:go')||'').split('#');localStorage.setItem('maths:go','');if(!h&&w[0]===p)h=w[1]}catch(e){}return h||''};
document.addEventListener('click',e=>{const m=e.target.closest?.('a[href]')?.getAttribute('href').match(/^(path|exams|applied|guide)\.html#(.+)$/);if(m)try{localStorage.setItem('maths:go',m[1]+'#'+m[2])}catch(x){}});
const stages=['Think first','Play','See how it is solved','Solve it together','The exam way','Your turn','Remember'];
function startChapter(C){FULL=!!C.full;
 T.raw=C.raw;if(C.keys)T.keys=C.keys;const KEY='maths:'+C.id,app=$('app');let S={l:-1,s:0,done:{},got:{}},V={};S.got??={};
 try{const o=JSON.parse(localStorage.getItem(KEY)),p=!o&&C.old&&JSON.parse(localStorage.getItem('maths:'+C.old)); // C.old: carry finished lessons over from an earlier version
  if(o&&o.done)S={...S,...o};else if(p&&p.done)C.keep.forEach(i=>{if(p.done[i])S.done[i]=1})}catch(e){}
 const save=()=>{S.at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
 const go=(l,s)=>{S.l=l;S.s=s;V={};save();try{history.replaceState(null,'','#'+(l<0?'all':l+1))}catch(e){}draw();scrollTo(0,0);const h=l<0?$('head').querySelector('h1'):app.querySelector('h1,h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}};
 const L=()=>C.lessons[S.l],N=C.lessons.length,X=typeof INFO!=='undefined'&&INFO.x?{...INFO.x}:{};
 const I=typeof INFO==='undefined'?{c:'',name:C.title,l:C.lessons.map(l=>['',l.title])}:INFO,file=(document.currentScript?.src||'').split('/').pop().replace(/\.js.*/,''),where=(I.c?`Class ${I.c}, `:'')+I.name,LV={E:'Easy',M:'Medium',H:'Hard'};
  reasons(C,I.w);
 const more=typeof MORE==='undefined'?{}:MORE[file]||{};if(typeof FREE!=='undefined'&&FREE[file]&&X.e)X.e=X.e.map(x=>x.k==='proof'?{...x,d:FREE[file]}:x);
 // pages after the final challenge: letter for the saved progress, title, one line, questions
 const PAGES=[X.s&&['s','Stretch puzzles','Hard puzzles for people who want more. Take your time. There are no marks.',X.s,'hard puzzles with hints'],X.e&&['e',more.e?'Board exam practice, set 1':'Board exam practice','One proof, one case study, one assertion and reason, and one mistake to find.',X.e,'questions as in the exam'],more.e&&['f','Board exam practice, set 2','Four new questions of the same kinds. Do set 1 first.',more.e,'more questions as in the exam'],more.p&&['p','Prove it','Why is the rule always true? Build the proof line by line.',more.p,'proof to build']].filter(Boolean);
 // the short way through a lesson leaves out two parts; the choice holds for all chapters
 let short=0;try{short=+localStorage.getItem('maths:short')||0}catch(e){}
 const step=(s,d)=>{do s+=d;while(short&&(s===3||s===4));return s};
 const won=k=>Object.keys(S.x?.[k]||{}).length;
 $('bar').innerHTML='<div class="brand"><a class="logo" href="index.html"><svg width="32" height="32" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="8" fill="#24403a"/><path d="M8 14h12M14 7.6v.2M14 20.2v.2" stroke="#e6c981" stroke-width="2.4" stroke-linecap="round"/></svg>Sabki Vidya</a><nav class="tabs" aria-label="Main"><a href="index.html"><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M3 10.5L11 4l8 6.5M5.5 9v9h11V9"/></svg>Home</a><a href="path.html"><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M4 18h5l5-14h4"/><circle cx="4" cy="18" r="2"/><circle cx="18" cy="4" r="2"/></svg>Path</a><a href="exams.html"><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M7 3h8v6a4 4 0 0 1-8 0zM7 5H3.5c0 3 1.5 4.5 3.8 4.5M15 5h3.5c0 3-1.5 4.5-3.8 4.5M11 13v5M7 19h8"/></svg>Exams</a><a href="practise.html"><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M4 18l1-4L15.5 3.5l3 3L8 17z"/><path d="M13 6l3 3"/></svg>Practise</a><a href="guide.html"><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="8" cy="7" r="3"/><circle cx="15.5" cy="8.5" r="2.3"/><path d="M2.5 18c0-3.5 2.5-5.5 5.5-5.5s5.5 2 5.5 5.5M15 13c2.5 0 4.5 1.5 4.5 4.5"/></svg>Guide</a></nav></div>';
 // the learning path: the line of this chapter and its neighbours
 const W=I.p,stop=(p,t)=>`<a class="b" href="${p[0]}.html#all" data-to="${p[2]}#all">${t}: ${p[1]} (Class ${p[3]})</a>`,onward=()=>W?W[5]?stop(W[5],'Next stop'):`<a class="b" href="exams.html#line-${W[0]}">Next stop: exam questions</a>`:'';
 function top(n,total,label){const les=S.l<C.lessons.length;$('head').innerHTML=`<button class="link" data-go="home">${where}</button><p class="ttl">${les?I.l[S.l][1]:label}</p>${les?`<div class="stages">${stages.map((x,i)=>`<button data-s="${i}" class="${i<=n?'d':''}"${i===n?' aria-current="step"':''} aria-label="Part ${i+1}, ${x}"><span>${x}</span></button>`).join('')}</div><p class="now">Part ${n+1} of ${total}. ${label}</p>`:`<div class="track" aria-hidden="true">${Array.from({length:total},(_,i)=>`<i class="${i<n?'d':i===n?'d c':''}"></i>`).join('')}</div>`}`}
 const nav=(ok,label='Continue',skip='Skip this part')=>`<div class="row nav"><button class="b" data-go="back">Back</button><button class="b ${ok?'go':''}" data-go="next">${ok?label:skip}</button></div>`;
 function draw(){
  S.got??={};if(S.l<0)return home();{const g=PAGES[S.l-N-1];if(g)return extra(...g)}if(S.l>=N){S.l=N;return challenge()}
  top(S.s,stages.length,stages[S.s]);[think,play,show,together,exam,practice,remember][S.s]()}
 function home(){$('head').innerHTML=`<p class="cls">${I.c?`Class ${I.c}, ${I.n}`:''}</p><h1>${I.name}</h1>${W?`<p class="sub"><a class="link" href="path.html#${W[0]}">Stop ${W[2]} of ${W[3]} on the path: ${W[1]}</a></p>`:''}`;const n=Object.keys(S.done).filter(k=>k!=='c').length;
  const best=S.done.c||0,known=best>=9,nxt=Math.max(0,C.lessons.findIndex((l,i)=>!S.done[i])),row=(l,t,d,e,c)=>`<li${c?` class="${c}"`:''}><button class="b" data-l="${l}"><span><b>${t}</b><small>${d}</small></span><span>${e}</span></button></li>`;
  app.innerHTML=`${say('happy',known?`<p>You know this chapter! Your best is ${best} of 10.${X.s?' The Stretch puzzles are for you.':''}</p>`:`<p>${C.intro}</p>`)}
  ${known?'':`<div class="row"><button class="b go" data-l="${nxt}">${n?'Go on with':'Start with'} lesson ${nxt+1}: ${I.l[nxt][1]}</button></div>`}
  <p>${known?'You can still open every lesson.':`${n} of ${N} lessons finished.`}</p><ul class="les">${C.lessons.map((l,i)=>row(i,I.l[i][1],I.l[i][1]===l.title?'':l.title,S.done[i]?'Done':known?'Known':LV[I.l[i][0]]||'Start',S.done[i]||known?'dn':i===nxt?'nx':'')).join('')}${row(N,'Final challenge','10 mixed questions from all lessons',best?`Best: ${best} of 10`:'Start',known?'dn':'')}${PAGES.map((g,i)=>{const w=won(g[0]),t=g[3].length;return row(N+1+i,g[1],`${t} ${g[4]}`,w===t?'All solved':w?`${w} of ${t} solved`:'Open',w===t?'dn':'')}).join('')}</ul>${known?'':`<p><b>Do you know all this already?</b> <button class="link" data-l="${N}">Answer 10 mixed questions instead.</button> With 9 right the whole chapter counts as known.</p>`}${uses().length?`<h2>Applied maths</h2><p>Where people really use this chapter:</p><ul>${uses().map(x=>`<li>${x.t}</li>`).join('')}</ul>${apply('Open Applied maths')}`:''}${file?`<div class="row"><a class="b" id="fc" href="cards.html#${file}">Flashcards for this chapter</a><a class="b" id="ws" href="sheet.html#${file}">Worksheet for this chapter</a><a class="b" href="guide.html#${file}">For parents and teachers</a><button class="b" data-do="slip">Copy my progress</button></div><div id="slip" role="status"></div>`:''}${W?`<div class="row nav">${W[4]?stop(W[4],'Before'):`<a class="b" href="path.html#${W[0]}">See the whole path</a>`}${onward()}</div>`:''}<p><small>${C.note}</small></p>`}
 const needs=(i,t)=>{const b=I.b?.[i]||[];return b.length?`<p class="src">${t} ${b.map(x=>`<a href="${x[0].split('#')[0]}.html#${x[0].split('#')[1]}" data-to="${x[2]}#${x[0].split('#')[1]}">${x[1]}${x[3]?` (Class ${x[3]})`:''}</a>`).join(', ')}</p>`:''};
 function think(){const t=L().think;app.innerHTML=`<h2>${L().title}</h2>${t.pic||''}${say('think',`<p>${T(t.q)}</p>`)}<div class="row">${t.o.map((o,i)=>`<button class="b" data-th="${i}" ${V.c!=null?'disabled':''}>${T(o)}</button>`).join('')}</div>${V.c!=null?say(V.c===t.a?'happy':'wow',`<p>${V.c===t.a?'Good thinking!':'Many people think that. Let’s find out why it isn’t so.'}</p><p>${T(t.why)}</p>`):'<p>Just guess. There are no marks here.</p>'+needs(S.l,'This lesson builds on:')}<p class="src">${short?'You are on the short way: play, one solved example, your turn.':'Short on time? Play, see one solved example, and go straight to your turn.'} <button class="link" data-do="short">${short?'Take all parts':'Take the short way'}</button></p>${nav(V.c!=null)}`}
 function play(){const P=L().play;V.m??=0;const end=V.m>=P.missions.length;
  if(!V.st)V.st={...P.start,...(P.missions[0].set||{})};
  const sl=shown(P),names=sl.map(s=>`<b>${unit(s[1])[0]}</b>`),todo=P.todo||(P.o?'Tap one answer, then <b>Check</b>.':!names.length?'Tap the picture to change it, then <b>Check</b>.':`Drag ${names.length>1?names.slice(0,-1).join(', ')+' and '+names.at(-1):names[0]} until it fits. Then press <b>Check</b>.`),[how,more]=P.o&&P.how.split(' ').length<36?[P.how.replace('|',''),'']:lead(P.how);
  app.innerHTML=`<h2>Play</h2>${end?say('happy',`<p>All ${P.missions.length} missions done!</p><p><b>What you found out:</b> ${T(P.learn)}</p>`):`<p>${T(how)}</p>${more?`<details class="more"${V.more?' open':''}><summary>Tell me more</summary><p>${T(more)}</p></details>`:''}${sl.length?'<div id="pic"></div>':''}<dl class="how"><dt>Your task</dt><dd class="q"><small>Mission ${V.m+1} of ${P.missions.length}</small>${T(P.missions[V.m].q)}</dd><dt>What to do</dt><dd>${todo}</dd></dl>`}<div id="w"></div>${end?'':'<div class="row"><button class="b go" data-do="mission">Check</button></div>'}<div id="msg"></div>${nav(end)}`;widget()}
 // the text above a play: enough sentences to know what you see, the rest behind "Tell me more"; | sets the cut by hand
 const lead=h=>{if(h.includes('|'))return h.split('|');const p=h.split(/(?<=[.?!](?:<\/b>)?) (?=[A-Z“A-Z<√])/);let i=1;while(i<p.length&&p.slice(0,i).join(' ').split(' ').length<8)i++;return[p.slice(0,i).join(' '),p.slice(i).join(' ')]};
 // a slider may count in steps: "Angle (× 10°)" is shown as Angle 30°
 const unit=n=>{const m=n.match(/^(.*?) \((?:× )?(₹?)([\d.]+)(°|%| ml|)(?: each)?\)$/);return m?[m[1],v=>m[2]+String(+(v*m[3]).toFixed(3)).replace('-','−')+m[4]]:[n,v=>String(v).replace('-','−')]};
 const shown=P=>(P.sliders||[]).filter(s=>!P.only?.[V.m]||P.only[V.m].includes(s[0]));
 function widget(){const P=L().play,st=V.st;const top=$('pic')?.closest('#w')?null:$('pic');if(top)top.innerHTML=P.draw(st);$('w').innerHTML=(top?'':`<div id="pic">${P.draw(st)}</div>`)+shown(P).map(([k,n,a,b,w])=>`<label for="r_${k}"><span>${unit(n)[0]}</span><span id="o_${k}">${w?w[st[k]-a]:unit(n)[1](st[k])}</span></label><input type="range" id="r_${k}" data-k="${k}" min="${a}" max="${b}" value="${st[k]}">`).join('')}
 function show(){V.e??=0;V.k??=1;const ex=L().examples,p=ex[V.e],all=V.k>=p.steps.length,last=short||V.e===ex.length-1;
  app.innerHTML=`<h2>Example${short?'':` ${V.e+1} of ${ex.length}`}</h2><p class="q">${T(p.q)}</p>${p.pic||''}${p.steps.slice(0,V.k).map((s,i)=>`<div class="step ${i===V.k-1?'new':''}">${stepHtml(s,i)}</div>`).join('')}${all?say('happy',`<p><b>Answer:</b> ${T(p.a)}</p>${p.check?`<p>${T(p.check)}</p>`:''}`):''}
  <div class="row">${!all?'<button class="b go" data-do="step">Show the next step</button>':last?'':'<button class="b go" data-do="ex">Next example</button>'}</div>${nav(all&&last)}`}
 function together(){V.n??=1;if(!V.p){V.p=fresh(S.l,L().guided||L().make,V.n-1);V.k=0}const p=V.p,all=V.k>=p.steps.length;
  app.innerHTML=`<h2>Solve it together: ${V.n} of 2</h2><p class="q">${T(p.q)}</p>${p.pic||''}${p.steps.slice(0,V.k).map((s,i)=>`<div class="step">${stepHtml(s,i)}</div>`).join('')}${all?say('happy',`<p>You solved every step! <b>Answer:</b> ${T(p.a)}</p>`)+(V.n<2?'<div class="row"><button class="b go" data-do="more">Next problem</button></div>':''):`<form class="step new" id="fm">${stepHtml(p.steps[V.k],V.k,true)}<div class="row"><button class="b go">Check this step</button></div><div id="msg"></div></form>`}${nav(all&&V.n>=2)}`;focusBlank()}
 // V.n 0 is the worked example; 1 and 2 are the student's own
 function exam(){const E=L().exam;V.n??=0;if(!V.p){V.p=V.n?fresh(S.l,E.make||L().make,V.n-1):E.ex||L().examples.at(-1);V.k=V.n?0:1}const p=V.p,w=p.w,all=V.k>=w.length;
  app.innerHTML=(V.n?`<h2>Write it yourself: ${V.n} of 2</h2>`:`<h2>The exam way</h2>${say('happy',`<p>${T(E.say)}</p>`)}<ol class="rule">${E.rule.map(r=>`<li>${T(r)}</li>`).join('')}</ol><h3>Watch me write one</h3>`)+`<p class="q">${T(p.q)}</p>${p.pic||''}`+
  (V.n&&!all?`<form id="fm">${book(w.slice(0,V.k),given(w[V.k].pre)+`<div class="now"><p class="eq">${T(w[V.k].e,true)}</p></div>`)}<div class="row"><button class="b go">Check this line</button></div><div id="msg"></div></form>`:book(w.slice(0,V.k)))+
  (all?say('happy',`<p>${V.n?'That is all you write in the exam. ':''}<b>Answer:</b> ${T(p.a)}</p>`):'')+(all&&V.n<2?`<div class="row"><button class="b go" data-do="more">${V.n?'Next problem':'Now let me try'}</button></div>`:!all&&!V.n?'<div class="row"><button class="b go" data-do="step">Write the next line</button></div>':'')+nav(all&&V.n>=2,'Continue','Leave this for later');focusBlank()}
 const focusBlank=()=>{if(V.typed)$('x0')?.focus()};
 const answer=p=>p.o?`<div class="row">${p.o.map((o,i)=>`<button class="b" data-o="${i}">${T(o)}</button>`).join('')}</div>`:`<form id="fa"><p class="eq">${T(p.ans,true)}</p><div class="row"><button class="b go">Check</button></div></form>`;
 const solution=p=>`${p.w?`<h3>What to write in the exam</h3>${book(p.w)}`:''}<h3>How it is solved</h3>${p.steps.map((s,i)=>`<div class="step">${stepHtml(s,i)}</div>`).join('')}<p><b>Answer:</b> ${T(p.a)}</p>`;
 const NEED=4;
 // a question this visit has not shown yet, and none of the solved examples if there are others. With two answers to pick from, both are right equally often
 const met={},keyOf=p=>p.q+'|'+p.a+'|'+(p.pic||'').replace(/\b(id|data-[\w-]+)="[^"]*"/g,'');
 function fresh(l,make,n){const m=met[l]??={seen:new Set(),last:''},ex=new Set(C.lessons[l].examples.map(keyOf)),side=Math.random()<.5?0:1;let best,rank=99;
  for(let t=0;t<80&&rank;t++){const p=make(t<40?n:n+t),k=keyOf(p),w=(k===m.last?8:0)+(m.seen.has(k)?4:0)+(ex.has(k)?2:0)+(p.o?.length===2&&p.r!==side?1:0);if(w<rank){best=p;rank=w}}
  if(rank>3)m.seen.clear();m.last=keyOf(best);m.seen.add(m.last);return best}
 function practice(){V.r??=S.got[S.l]||0;V.i??=0;V.bad??=0;if(V.easy)return smaller();V.p??=fresh(S.l,L().make,V.i);const end=V.r>=NEED;if(end&&!S.done[S.l]){S.done[S.l]=1;save()}
  app.innerHTML=end?`<h2>Your turn</h2>${say('happy',`<p>${NEED} right answers! You can do this on your own now.</p>`)}<div class="row"><button class="b" data-do="again">Practise more</button></div>${nav(true)}`:
  `<h2>Your turn</h2><p>${V.r?`<b>${V.r} right so far.</b> ${NEED-V.r===1?'One more':NEED-V.r+' more'} and this lesson is done.`:`${NEED} right answers finish this lesson. Use paper and a pencil, and take your time.`}</p><p class="q">${T(V.p.q)}</p>${V.p.pic||''}<div id="ans">${answer(V.p)}</div><div class="row" id="hl"><button class="b" data-do="hint">Give me a hint</button></div><div id="msg"></div>${nav(false)}`;V.t=0;focusBlank()}
 // three wrong answers in a row: a solved example, then a question with only the last line left, then the lessons it builds on
 function smaller(){const E=V.easy;if(!E.p){Object.assign(E,helpFor(L(),V.p||L().examples[0]));
   const last=f=>E.p.steps.findLastIndex(s=>/\[−?\d/.test(s.e)&&f(s.t));E.k=last(t=>!/^Check( without the bracket| by multiplying| the sum)?$/.test(t));if(E.k<0)E.k=last(()=>true)}const{p,k,ex}=E;
  app.innerHTML=`<h2>A smaller step</h2>${say('happy',`<p>That was hard. That is fine. ${E.like?'Here is a question like yours, solved line by line.':'Look at one solved question first.'} Then only one line is left for you.</p>`)}<p class="q">${T(ex.q)}</p>${ex.pic||''}${ex.steps.map((s,i)=>`<div class="step">${stepHtml(s,i)}</div>`).join('')}<p><b>Answer:</b> ${T(ex.a)}</p>
  <h2>Now an easier one</h2><p class="q">${T(p.q)}</p>${p.pic||''}${p.steps.map((s,i)=>i<k||k<0?`<div class="step">${stepHtml(s,i)}</div>`:'').join('')}${k<0?`<div class="row">${p.o.map((o,i)=>`<button class="b" data-eo="${i}">${T(o)}</button>`).join('')}</div>`:`<form class="step new" id="fe">${stepHtml(p.steps[k],k,true)}<div class="row"><button class="b go">Check</button></div></form>`}<div id="msg"></div>${needs(S.l,'Something missing from earlier? Go back to:')}<div class="row nav"><button class="b" data-do="resume">Back to the questions</button></div>`;scrollTo(0,0)}
 const eased=ok=>{V.easy.t=(V.easy.t||0)+1;const p=V.easy.p,s=p.steps[V.easy.k];$('msg').innerHTML=ok?say('happy',`<p>Yes! ${T(p.a)}. You are ready for the questions again.</p>`)+'<div class="row"><button class="b go" data-do="resume">Back to the questions</button></div>':say('think',`<p>Not yet. ${T(s?s.help:'Read the steps above once more.')}</p>${V.easy.t>1?`<p>The answer is ${T(p.a)}. Compare it with the steps above.</p>`:''}`)};
 function remember(){const l=L();app.innerHTML=`<h2>Remember</h2>${S.done[S.l]||S.done.c>=9?'':say('think',`<p>This lesson is not done yet. Get ${NEED} right answers in “Your turn” to finish it.</p>`)+'<div class="row"><button class="b go" data-s="5">Go to Your turn</button></div>'}${say('happy',l.sum.map(x=>`<p>${T(x)}</p>`).join(''))}<h3>Watch out</h3><p>${T(l.trap)}</p><h3>Where people use this</h3>${used(S.l)}<h3>Now teach someone</h3><p>${T(l.teach)}</p><details><summary>Did your explanation have it all?</summary><p>A good one says these things, in your own words:</p><ul>${l.sum.map(x=>`<li>${T(x)}</li>`).join('')}</ul></details>${nav(true,S.l<C.lessons.length-1?'Next lesson':'Final challenge')}`}
 // real uses come from applied.js, each with its source
 const uses=()=>typeof USES==='undefined'?[]:USES[file]||[],apply=t=>`<p><a class="b" href="applied.html#${file}" data-ap>${t}</a></p>`;
 const used=i=>{const u=uses();if(!u.length)return`<p>${T(L().use)}</p>`;const m=u.filter(x=>x.l===i+1);return(m.length?m:u.slice(0,2)).map(x=>`<p><b>${x.t}.</b> ${T(x.w)}</p>`).join('')+apply('Try the numbers in Applied maths')};
 function challenge(){V.i??=0;V.r??=0;V.miss??=[];top(V.i,10,'Final challenge');
  if(V.i>=10){S.done.c=Math.max(S.done.c||0,V.r);save();const m=[...new Set(V.miss)];app.innerHTML=`<h2>You got ${V.r} of 10</h2>${say(V.r>7?'happy':'think',m.length?'<p>These lessons are worth another visit:</p>':'<p>Every one right. You know this chapter!</p>')}${V.r>8?`<p>${m.length?'That is enough: the chapter now counts as known. ':''}${X.s?'Ready for something harder?':''}</p>${X.s?`<div class="row"><button class="b go" data-l="${N+1}">Open the Stretch puzzles</button>${I.c?`<a class="b" href="challenge.html#class-${I.c}">Class ${I.c} challenge</a>`:''}</div>`:''}`:''}<div class="row">${m.map(i=>`<button class="b" data-l="${i}">${I.l[i][1]}</button>`).join('')}</div>${V.r>6&&W?`<p>${onward()}</p>`:''}<div class="row nav"><button class="b" data-go="home">All lessons</button><button class="b go" data-do="retry">Try 10 new ones</button></div>`;return}
  V.plan??=shuffle(Array.from({length:10},(_,i)=>i%C.lessons.length));V.p??=fresh(V.plan[V.i],C.lessons[V.plan[V.i]].make,Math.floor(Math.random()*6));V.t=0;
  app.innerHTML=`<h2>Question ${V.i+1} of 10</h2><p class="q">${T(V.p.q)}</p>${V.p.pic||''}<div id="ans">${answer(V.p)}</div><div id="msg"></div>`;focusBlank()}
 // puzzles and exam questions. Kinds: puzzle, 'proof' (put the lines in order), 'case' (parts), 'ar' (options), 'err' (tap the wrong line)
 const steps=l=>`<ol>${l.map(x=>`<li>${T(x)}</li>`).join('')}</ol>`,sol=(l,a)=>`<details><summary>Show the full solution</summary>${steps(l)}${a?`<p><b>Answer:</b> ${T(a)}</p>`:''}</details>`;
 const AR=['Both are true, and the reason explains the assertion.','Both are true, but the reason does not explain the assertion.','The assertion is true, the reason is false.','The assertion is false, the reason is true.'];
 function extra(key,t,intro,list){$('head').innerHTML=`<button class="link" data-go="home">${where}</button>`;V.x??=list.map(x=>x.k==='proof'?{o:[],mix:shuffle(x.s.map((_,i)=>i))}:x.k==='case'?{c:{}}:{});V.key=key;
  app.innerHTML=`<h1>${t}</h1><p>${intro}</p><p id="won"><b>${won(key)} of ${list.length} solved.</b></p>${list.map((x,i)=>`<section class="use" id="xq${i}">${item(x,i)}</section>`).join('')}<div class="row nav"><button class="b" data-go="home">All lessons</button></div>`}
 const list=()=>PAGES[S.l-N-1][3];
 // a proof line may come when the lines it builds on are there; without a list each line builds on the one before
 const ready=(x,o,j)=>(x.d?x.d[j]:j?[j-1]:[]).every(i=>o.includes(i));
 const solved=i=>{S.x??={};(S.x[V.key]??={})[i]=1;save();if($('won'))$('won').innerHTML=`<b>${won(V.key)} of ${list().length} solved.</b>${won(V.key)===list().length?' Well done, that is all of them!':''}`;const h=$('xq'+i)?.querySelector('h2');if(h&&!h.querySelector('.ok'))h.insertAdjacentHTML('beforeend',' <span class="ok">Solved</span>')};
 function item(x,i){const v=V.x[i],h=`<h2>${i+1}. ${x.t}${x.m?` <small>(${x.m} mark${x.m>1?'s':''})</small>`:''}${S.x?.[V.key]?.[i]?' <span class="ok">Solved</span>':''}</h2><p class="q">${T(x.q)}</p>${x.p||''}`,hint=x.h?`<details><summary>Give me a hint</summary><p>${T(x.h)}</p></details>`:'';
  if(x.k==='proof')return h+`<p>First write the proof on paper. Then build it here: tap the line that comes next.</p>${v.o.length?`<div class="book">${v.o.map(j=>`<div><p>${T(x.s[j])}</p></div>`).join('')}</div>`:''}${v.o.length<x.s.length?v.mix.filter(j=>!v.o.includes(j)).map(j=>`<button class="b line" data-x="${i}" data-j="${j}">${T(x.s[j])}</button>`).join('')+`<div class="tmsg" aria-live="polite">${v.bad?say('think','<p>Not yet. That line builds on another one that is not there yet.</p>'):''}</div>`+hint:say('happy',`<p>The proof is complete. ${T(x.y||'Compare it with yours.')}</p>`)}`;
  if(x.k==='case')return h+x.c.map((c,j)=>`<div><p><b>(${'abc'[j]})</b> ${T(c[0])}</p>${tryIt(c[1],c[3],0,c[4],c[0])}${sol(c[2])}</div>`).join('');
  if(x.k==='ar')return h+`<p><b>Assertion:</b> ${T(x.a)}</p><p><b>Reason:</b> ${T(x.r)}</p>`+AR.map((o,j)=>`<button class="b line ${v.c!=null&&j===x.o?'right':v.c===j?'wrong':''}" data-x="${i}" data-j="${j}">${o}</button>`).join('')+(v.c!=null?say(v.c===x.o?'happy':'think',`<p>${v.c===x.o?'Yes!':'Not this one.'} ${T(x.y)}</p>`):'');
  if(x.k==='err')return h+`<p>One line is wrong. Tap it.</p>`+x.s.map((l,j)=>`<button class="b line ${v.ok&&j===x.o?'wrong':''}" data-x="${i}" data-j="${j}">${j+1}. ${T(l)}</button>`).join('')+(v.ok?say('happy',`<p>You found it! ${T(x.y)}</p>`):v.bad?say('think','<p>That line follows from the one before it. Look again.</p>'):'');
  return h+(/\[−?\d/.test(x.a)?tryIt(x.a,x.n,0,x.any,x.q):'')+hint+sol(x.s,x.a)}
 const vals=f=>[...f.querySelectorAll('.blank')].map(e=>e.value.trim()===''?NaN:Number(e.value.replace(/[−–]/,'-').replace(/[, ]/g,'')));
 // o.any: the numbers may be typed in any order
 const same=(v,w,any)=>{if(any){v=[...v].sort((a,b)=>a-b);w=[...w].sort((a,b)=>a-b)}return v.every((x,i)=>x===w[i])};
 const want=f=>[...f.querySelectorAll('.blank')].map(e=>+e.dataset.a);
 // some boxes right, some wrong: mark the right ones, name them, and give the hint of the step that makes the first wrong one
 const part=(f,v)=>{const w=want(f),b=[...f.querySelectorAll('.blank')];b.forEach((x,i)=>x.classList.toggle('good',v[i]===w[i]));return b.map((x,i)=>i).filter(i=>v[i]!==w[i])};
 const which=(bad,n)=>{const g=Array.from({length:n},(_,i)=>i).filter(i=>!bad.includes(i)).map(i=>i+1),l=a=>a.length>1?`Boxes ${a.slice(0,-1).join(', ')} and ${a.at(-1)} are`:`Box ${a[0]} is`;return`${l(g)} right. ${l(bad.map(i=>i+1))} not right yet.`};
 const stepFor=(p,a)=>{const x=`[${String(a).replace('-','−')}]`,l=p.steps.filter(s=>s.e.includes(x)&&(s.x||s.help));return l.findLast(s=>s.e.lastIndexOf('[')===s.e.lastIndexOf(x))||l.at(-1)||p.steps[0]};
 const SMALL='<button class="b" data-do="smaller">Show me an easier way</button>';
 function judge(ok,typed,chosen){const p=V.p,ch=S.l>=C.lessons.length;let trap=p.trap&&typed?p.trap(typed):'';if(chosen!=null&&p.why)trap=p.why;
  if(ok||ch||V.t>=1||p.o?.length<3){ // finished with this question
   // with two answers to pick from, the first right one after a slip is practice, so tapping alone does not finish a lesson
   const two=!ch&&p.o?.length===2,practise=two&&ok&&V.slip;if(two)V.slip=!ok;
   if(ok){if(!practise)V.r++;V.bad=0;if(!ch){S.got[S.l]=Math.min(NEED,V.r);save()}}else V.bad=(V.bad||0)+1;if(ok);else if(ch)V.miss.push(V.plan[V.i]);V.over=1;$('ans').querySelectorAll('button,input').forEach(e=>e.disabled=true);
   if(p.o)$('ans').querySelectorAll('[data-o]').forEach((e,i)=>{if(i===p.r)e.classList.add('right');else if(i===chosen)e.classList.add('wrong')});
   if($('hl'))$('hl').innerHTML='';
   $('msg').innerHTML=(ok?say('happy',`<p>Yes! ${T(p.a)}</p>${p.note&&typed?`<p>${T(p.note(typed)||'')}</p>`:''}${practise?'<p>This one was for practice. The next right answer counts again.</p>':''}`):say('think',`<p>Not this time.${trap?' '+T(trap):''} Let’s go through it slowly.</p>${two?'<p>The next one is for practice. After that, right answers count again.</p>':''}`)+solution(p))+`<div class="row">${!ch&&V.bad>2?SMALL:''}<button class="b go" data-do="nextq">Next question</button></div>`;
   if(ch&&ok===true){}$('msg').querySelector('[data-do]').focus({preventScroll:!ok})}
  else{V.t++;V.bad=(V.bad||0)+1;const f=!p.any&&!p.eq&&$('fa'),bad=f?part(f,typed):[],n=typed?typed.length:0,some=bad.length&&bad.length<n;$('msg').innerHTML=say('think',`<p>Not yet. ${trap?T(trap)+' ':''}${some?which(bad,n)+' ':''}Try once more.</p>${some?hintOf(stepFor(p,want(f)[bad[0]]),'Look at this part'):hintOf(p.steps[0],'Start here')}`);if(chosen!=null)$('ans').querySelector(`[data-o="${chosen}"]`).disabled=true;if(V.bad>2)$('msg').insertAdjacentHTML('beforeend',`<div class="row">${SMALL}</div>`)}}
 app.addEventListener('submit',e=>{if(/^(try|guess)$/.test(e.target.className))return;e.preventDefault();V.typed=1;const f=e.target,v=vals(f),w=want(f);
  if(v.some(x=>!Number.isFinite(x))){$('msg').innerHTML=say('think','<p>Write a number in every box first.</p>');return}
  if(f.id==='fe')return eased(same(v,w,V.easy.p.steps[V.easy.k].any));
  if(f.id==='fm'){const ex=stages[S.s]==='The exam way',s=(ex?V.p.w:V.p.steps)[V.k];if(same(v,w,s.any)){V.k++;V.t=0;ex?exam():together()}else{V.t=(V.t||0)+1;[...f.querySelectorAll('.blank')].forEach((b,i)=>b.classList.toggle('good',v[i]===w[i]));
    $('msg').innerHTML=say('think',`<p>${T((s.soft&&s.soft(v))||s.help)}</p>${V.t>1?`<p>The answer here is ${w.join(' and ')}. Type it in, and check that you agree.</p>`:''}`)}return}
  if(V.over)return;const p=V.p;judge(p.eq&&w[1]?v[1]>0&&v[0]*w[1]===v[1]*w[0]:same(v,w,p.any),v)});
 app.addEventListener('solved',e=>{const q=e.target.closest('[id^=xq]');if(!q)return;const i=+q.id.slice(2),x=list()[i];if(x.k==='case'){V.x[i].c[[...q.querySelectorAll('form.try')].indexOf(e.target)]=1;if(Object.keys(V.x[i].c).length<x.c.length)return}solved(i)});
 app.addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;V.st[k]=+e.target.value;{const s=L().play.sliders.find(s=>s[0]===k);$('o_'+k).textContent=s[4]?s[4][V.st[k]-s[2]]:unit(s[1])[1](V.st[k])};L().play.fix?.(V.st,k);$('pic').innerHTML=L().play.draw(V.st);$('msg').innerHTML=''});
 document.addEventListener('click',e=>{const to=e.target.closest?.('[data-to]');if(to)try{localStorage.setItem('maths:open',to.dataset.to)}catch(x){}if(/^(fc|ws)$/.test(e.target.id)||e.target.dataset?.ap!=null)try{localStorage.setItem('maths:deck',file)}catch(x){}const b=e.target.closest('button');if(!b||b.disabled)return;const D=b.dataset;
  if(D.x!=null){const i=+D.x,j=+D.j,x=list()[i],v=V.x[i];if(x.k==='proof'){v.bad=!ready(x,v.o,j);if(!v.bad)v.o.push(j)}else if(x.k==='ar')v.c=j;else{v.ok=v.ok||j===x.o;v.bad=!v.ok}$('xq'+i).innerHTML=item(x,i);if(x.k==='proof'?v.o.length===x.s.length:x.k==='ar'?v.c===x.o:v.ok)solved(i);return}
  if(D.eo!=null)return eased(+D.eo===V.easy.p.r);
  if(D.l!=null)return go(+D.l,0);if(D.go==='home')return go(-1,0);if(D.s!=null)return go(S.l,+D.s);
  if(D.go==='back')return S.s?go(S.l,step(S.s,-1)):go(-1,0);if(D.go==='next')return S.s<stages.length-1?go(S.l,step(S.s,1)):go(S.l+1,0);
  if(D.th!=null){V.c=+D.th;return think()}
  if(D.t!=null){L().play.tap(V.st,+D.t);$('pic').innerHTML=L().play.draw(V.st);$('msg').innerHTML='';return app.querySelector(`[data-t="${D.t}"]`)?.focus()}
  if(D.o!=null&&!V.over)return judge(+D.o===V.p.r,null,+D.o);
  switch(D.do){
   case'mission':{const P=L().play,m=P.missions[V.m],r=m.ok(V.st);if(r===true){V.m++;const n=P.missions[V.m];V.st={...V.st,...(n?.set||{})};play();$('msg').innerHTML=say('happy',`<p>${T(m.yes)}</p>`)}else $('msg').innerHTML=say('think',`<p>${T(r||m.no)}</p>`);break}
   case'step':V.k++;if(stages[S.s]==='The exam way'){exam();break}show();app.querySelector('.new').scrollIntoView({block:'center'});break;
   case'ex':V.e++;V.k=1;show();scrollTo(0,0);break;
   case'more':V.n++;V.p=null;stages[S.s]==='The exam way'?exam():together();scrollTo(0,0);break;
   case'hint':V.h=(V.h||0);{const s=V.p.steps[Math.min(V.h,V.p.steps.length-1)];V.h++;$('msg').innerHTML=say('think',hintOf(s,V.h>1?'Next':'Start here'))+(s.pic||'')}break;
   case'nextq':V.i++;V.p=null;V.over=0;V.h=0;S.l>=C.lessons.length?challenge():practice();scrollTo(0,0);break;
   case'smaller':V.easy={};practice();break;
   case'resume':{const {ex,p}=V.easy,k=kindOf(p),seen=met[S.l]?.seen,old=[idOf(ex),idOf(p),V.p&&idOf(V.p)];let q=null;for(let n=0;!q&&n<200;n++){const c=L().make(n%20);if(kindOf(c)===k&&!old.includes(idOf(c))&&(n>99||!seen?.has(keyOf(c))))q=c}if(q)seen?.add(keyOf(q));V.easy=null;V.bad=0;V.p=q;}V.over=0;V.h=0;V.i++;practice();scrollTo(0,0);break;
   case'again':V.r=0;V.p=null;V.over=0;practice();break;
   case'short':short=short?0:1;try{localStorage.setItem('maths:short',short)}catch(x){}think();break;
   case'slip':{const d=C.lessons.map((l,i)=>S.done[i]?I.l[i][1]:0).filter(Boolean),t=[`Sabki Vidya, ${where}, ${new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}`,`Lessons finished: ${d.length} of ${N}${d.length?' ('+d.join('; ')+')':''}`,`Final challenge: ${S.done.c?`best ${S.done.c} of 10`:'not yet'}`,...PAGES.map(g=>`${g[1]}: ${won(g[0])} of ${g[3].length} solved`)].join('\n'),m=$('slip');const by=()=>{m.innerHTML='<p>Copy this text by hand:</p><pre></pre>';m.querySelector('pre').textContent=t};if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>{m.innerHTML='<p>Copied. Paste it into a message to your teacher or your family.</p>'},by);else by();break}
   case'retry':go(C.lessons.length,0)}});
 const hot=window.claude?.hot;hot?.snapshot?.(()=>S);const jump=()=>{let h=location.hash.slice(1);try{const w=(localStorage.getItem('maths:open')||'').split('#');localStorage.removeItem('maths:open');if(!h&&w[0]===C.id)h=w[1]}catch(e){}if(h==='all')S.l=-1;else if(/^\d+p?$/.test(h)&&parseInt(h)>0&&parseInt(h)<=N+1+PAGES.length&&(S.l!==parseInt(h)-1||h.endsWith('p'))){S.l=parseInt(h)-1;S.s=h.endsWith('p')?1:0;V={}}else return;save()}; // page.html#3 opens lesson 3
 addEventListener('hashchange',()=>{jump();draw()});const start=d=>{if(d?.done)S={...S,...d};jump();draw()};hot?.ready?hot.ready(start):start(hot?.data);
}
