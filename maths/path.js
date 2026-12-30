/* Learning path: one line at a time, chapter by chapter from Class 3 to exam questions, and a short check that finds the first stop. */
{
const $=i=>document.getElementById(i),app=$('app'),KEY='maths:path',LV={E:'Easy',M:'Medium',H:'Hard'};
const get=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let me=get(KEY),k='',open='',ck=null;me.from??={};me.st??={};
const seq=k=>{const l=LINES.find(l=>l[0]===k);return DATA.filter(r=>r[2]>2&&l[2].includes(r[5])).sort((a,b)=>a[2]-b[2])}; // sort keeps the book order inside a class
const read=h=>{h??=location.hash.slice(1);return LINES.some(l=>l[0]===h)?h:''};
// the first stop is kept as a file name. Earlier versions kept a place in the list, which began with Class 6
const first=k=>{const q=seq(k),six=q.filter(r=>r[2]>5);if(!me.st[k]&&me.from[k]!=null)me.st[k]=(six[me.from[k]]||[''])[0];const i=q.findIndex(r=>r[0]===(me.st[k]??six[0][0]));return i<0?q.length:i};
const state=r=>{const s=get('maths:'+r[1]),d=s.done||{};return{d,n:r[7].filter((l,i)=>d[i]).length,all:d.c>=9||r[7].every((l,i)=>d[i])}};
const PARTS=[['First steps','Classes 3 to 5. Go here if the next part feels hard.',r=>r[2]<6],['Basics','Classes 6 and 7.',r=>r[2]===6||r[2]===7],['Building up','Class 8. The rules get names, and you use them together.',r=>r[2]===8],['Advanced','Classes 9 and 10, up to the board exam.',r=>r[2]===9||r[2]===10],['Higher maths','Classes 11 and 12.',r=>r[2]>10]];
const down='<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 6l6 6 6-6"/></svg>';
function draw(){$('hero').hidden=false;const l=LINES.find(l=>l[0]===k),q=seq(k),st=q.map(state),from=first(k);let nx=q.findIndex((r,i)=>i>=from&&!st[i].all);if(nx<0)nx=q.findIndex((r,i)=>!st[i].all);
 document.body.dataset.t=k;$('pick').innerHTML=LINES.map(l=>`<button data-l="${l[0]}" aria-pressed="${l[0]===k}"><i data-t="${l[0]}"></i>${l[1]}</button>`).join('');
 const total=q.reduce((a,r)=>a+r[7].length,0),done=st.reduce((a,s,i)=>a+(s.all?q[i][7].length:s.n),0),n=nx<0?null:q[nx];
 const row=(r,i)=>{const s=st[i],o=open===r[0],li=x=>`<a class="les" href="${r[0]}.html#${x+1}" data-open="${r[1]}#${x+1}"><span><b>${r[7][x][1]}</b></span>${s.d[x]?'<span class="ok">Done</span>':`<small>${LV[r[7][x][0]]}</small>`}</a>`;
  return`<li class="${s.all?'dn':i===nx?'nx':''}"><button data-r="${r[0]}" id="b-${r[0]}" aria-expanded="${o}"><span><b>${r[4]}</b><small>Class ${r[2]}, ${s.all?'done':s.n?`${s.n} of ${r[7].length} lessons done`:r[7].length+' lessons'}</small>${i===nx?'<small class="here">Your next stop</small>':!s.all&&i<from?'<small>You can skip this one</small>':''}</span>${down}</button>${o?`<div class="in">${r[7].map((l,x)=>li(x)).join('')}</div>`:''}</li>`};
 app.innerHTML=`<h2 tabindex="-1">${l[1]}</h2><p>${l[3]}. ${done} of ${total} lessons done.</p>
 <div class="row">${n?`<a class="b go" href="${n[0]}.html#all" data-open="${n[1]}#all">${done||me.st[k]!=null?'Go on':'Start'}: ${n[4]}</a>`:`<a class="b go" href="exams.html#line-${k}">Go on: exam questions</a>`}<button class="b" data-do="check">Find my first stop</button></div>
 <ol class="route">${PARTS.filter(x=>q.some(x[2])).map(([t,p,f])=>`<li class="lv"><h2>${t}</h2><p>${p}</p></li>`+q.map((r,i)=>f(r)?row(r,i):'').join('')).join('')}<li class="lv"><h2>Exam level</h2><p>Scholarships, olympiads and job tests.</p></li><li><a href="exams.html#line-${k}"><span><b>Exam questions for this line</b><small>Quick methods and endless practice</small></span></a></li></ol>`}
/* The check looks for the first chapter that is not known yet: it asks two questions about the chapter in the middle,
   and goes on with the later half when both are right, else with the earlier half. */
const CH={},load=f=>CH[f]?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=f+'.js';s.dataset.k=f;s.onload=()=>CH[f]?ok():no();s.onerror=no;document.body.append(s)});
startChapter=C=>{CH[document.currentScript.dataset.k]=C};
async function ask(){const q=seq(k);if(ck.lo>=ck.hi)return result();const i=ck.lo+ck.hi>>1,r=q[i];app.innerHTML='<p>Getting the question ready …</p>';const mine=ck;try{await load(r[0])}catch(e){app.innerHTML='<p>The question did not load. Please check your connection and try again.</p><div class="row"><button class="b" data-do="path">Back to the path</button></div>';return}
 if(ck!==mine)return;$('hero').hidden=true;const C=CH[r[0]];ck.i=i;T.raw=C.raw;T.keys=C.keys||'numeric';
 // the lessons that are not marked hard, two different ones
 const can=r[7].map((l,x)=>x).filter(x=>r[7][x][0]!=='H'&&x!==ck.was);ck.was=pick(can.length?can:[0]);const p=ck.p=C.lessons[ck.was].make(R(0,5));ck.over=0;
 app.innerHTML=`<p>Question ${ck.n+1}, at most ${ck.max}. Use paper. If you don’t know it, that is fine.</p><p class="q">${T(p.q)}</p>${p.pic||''}<div id="ans">${p.o?`<div class="row">${p.o.map((o,j)=>`<button class="b" data-o="${j}">${T(o)}</button>`).join('')}</div>`:`<form id="fa"><p class="eq">${T(p.ans,true)}</p><div class="row"><button class="b go">Check</button></div></form>`}</div><div class="row"><button class="b" data-do="no">I don’t know this yet</button><button class="link" data-do="path">Stop the check</button></div><div id="msg" aria-live="polite"></div>`;scrollTo(0,0)}
function judge(ok){if(ck.over)return;ck.over=1;ck.n++;if(ok&&!ck.half)ck.half=1;else{if(ok)ck.lo=ck.i+1;else ck.hi=ck.i;ck.half=0;ck.was=-1}
 app.querySelectorAll('#ans button,#ans input').forEach(e=>e.disabled=true);app.querySelector('[data-do=no]').parentElement.remove();$('msg').innerHTML=(ok?say('happy','<p>Yes, that is right.</p>'):say('think',`<p>The answer is ${T(ck.p.a)}. You will learn this on the way.</p>`))+'<div class="row"><button class="b go" data-do="nextq">'+(ck.lo>=ck.hi?'See my first stop':'Next question')+'</button></div>';$('msg').querySelector('button').focus()}
function result(){const q=seq(k),i=ck.lo;const r=q[i];me.st[k]=r?r[0]:'';put(KEY,me);app.innerHTML=`<h2 tabindex="-1">${r?`Start at “${r[4]}”`:'You know this whole line'}</h2>${say('happy',r?`<p>${i?`You can skip the ${i===1?'stop':i+' stops'} before it. They stay open if you want a look back.`:'We begin at the very first stop, so nothing will be missing later.'}</p>`:'<p>Go straight to the exam questions.</p>')}<div class="row">${r?`<a class="b go" href="${r[0]}.html#all" data-open="${r[1]}#all">Open this stop</a>`:`<a class="b go" href="exams.html#line-${k}">Open the exam questions</a>`}<button class="b" data-do="path">Show the path</button></div>`;ck=null;app.querySelector('h2').focus()}
app.addEventListener('submit',e=>{if(e.target.id!=='fa')return;e.preventDefault();const b=[...e.target.querySelectorAll('.blank')],v=b.map(x=>num(x.value)),w=b.map(x=>+x.dataset.a),p=ck.p;
 if(v.some(x=>!Number.isFinite(x))){$('msg').innerHTML=say('think','<p>Write a number in every box first.</p>');return}
 const up=a=>[...a].sort((x,y)=>x-y),eq=(a,b)=>a.every((x,i)=>x===b[i]);judge(p.eq&&w[1]?v[1]>0&&v[0]*w[1]===v[1]*w[0]:p.any?eq(up(v),up(w)):eq(v,w))});
const show=n=>{k=n;open='';ck=null;me.at=k;put(KEY,me);try{history.replaceState(null,'','#'+k)}catch(e){}draw()};
document.addEventListener('click',e=>{const a=e.target.closest('[data-open]');if(a)try{localStorage.setItem('maths:open',a.dataset.open)}catch(x){}const b=e.target.closest('button');if(!b||b.disabled)return;const D=b.dataset;
 if(D.l){show(D.l);return $('pick').querySelector('[aria-pressed=true]').focus()}
 if(D.r){open=open===D.r?'':D.r;draw();return $('b-'+D.r).focus()}
 if(D.o!=null&&ck)return judge(+D.o===ck.p.r);
 switch(D.do){case'check':ck={lo:0,hi:seq(k).length,n:0,half:0,was:-1};ck.max=2*Math.ceil(Math.log2(ck.hi+1));return ask();case'no':return judge(false);case'nextq':if(ck?.over)ask();return;case'path':ck=null;draw();scrollTo(0,0)}});
addEventListener('hashchange',()=>{const h=read();if(h&&h!==k)show(h)});
show(read(landed('path'))||(LINES.some(l=>l[0]===me.at)?me.at:'n'));
}
