/* Applied maths page: pick a class and a chapter, see where the maths is used, guess, then type the answer.
   #surprise shows one use at a time. */
{
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;'),R=DATA.filter(r=>USES[r[0]]);let k=landed('applied'),one=null,seen=[];
if(k!=='surprise'&&!USES[k])try{k=localStorage.getItem('maths:deck')||''}catch(e){}
if(k==='surprise')one=1;if(!USES[k])k=R[0][0];
T.raw=1;T.keys='text';
const card=(k,u,n)=>{const r=R.find(r=>r[0]===k),many=(u.b||'').split('[').length>2;return`<section class="use"><h2>${n}${u.t}</h2><p>${T(u.w)}</p><p class="src">Source: <a href="${u.src[1]}" target="_blank" rel="noopener">${esc(u.src[0])}</a></p><h3>Try it</h3><p class="q">${T(u.q)}</p>${u.p||''}${u.mu?'<p class="src">The numbers in this question are made up for practice.</p>':''}${u.b?tryIt(u.b,u.n,!many&&u.n,u.any,u.q):''}<details><summary>Show how it is solved</summary><ol>${u.s.map(s=>`<li>${T(s)}</li>`).join('')}</ol><p><b>Answer:</b> ${T(u.a)}</p></details><p><a href="${k}.html#${u.l}${one?'p':''}" data-open="${u.l}${one?'p':''}" data-k="${k}">${one?'Play with this idea':'Learn it'}: ${esc(r[7][u.l-1][1])}</a></p></section>`};
function draw(){
 $('pick').hidden=!!one;$('intro').textContent=one?'One true thing, one question, one game. Two minutes, no marks.':'See where people really use each chapter. Read the fact, make a guess, then type your answer.';$('sur').textContent=one?'Another surprise':'Surprise me';
 if(one){let l=FUN.filter(x=>!seen.includes(x));if(!l.length){seen=[];l=FUN}const x=pick(l),[f,n]=x.split('#');seen.push(x);$('app').innerHTML=card(f,USES[f][n],'')+'<p><a href="index.html">Go to the home page</a></p>';return}
 const r=R.find(r=>r[0]===k),c=r[2];$('c').value=c;
 $('k').innerHTML=R.filter(x=>x[2]===c).map(x=>`<option value="${x[0]}">${esc(x[4])}</option>`).join('');$('k').value=k;
 $('app').innerHTML=USES[k].map((u,i)=>card(k,u,`${i+1}. `)).join('')}
const set=n=>{k=n;try{history.replaceState(null,'','#'+k)}catch(e){}draw()};
$('c').onchange=e=>set(R.find(r=>r[2]===+e.target.value)[0]);$('k').onchange=e=>set(e.target.value);
$('sur').onclick=e=>{e.preventDefault();one=1;try{history.replaceState(null,'','#surprise')}catch(x){}draw();scrollTo(0,0)};
document.addEventListener('click',e=>{const a=e.target.closest('[data-open]');if(a)try{localStorage.setItem('maths:open',DATA.find(r=>r[0]===a.dataset.k)[1]+'#'+a.dataset.open)}catch(x){}});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h==='surprise'){one=1;draw()}else if(USES[h]){one=null;k=h;draw()}});draw();
}
