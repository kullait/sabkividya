/* Worksheet maker: questions from the lessons' own question makers. The sheet number is the seed, so a sheet can be made again. */
{
const $=i=>document.getElementById(i),CH={};let k=location.hash.slice(1),Q=[];
if(!DATA.some(r=>r[0]===k))try{k=localStorage.getItem('maths:deck')||''}catch(e){}
if(!DATA.some(r=>r[0]===k))k=DATA[0][0];
const row=()=>DATA.find(r=>r[0]===k),newNo=()=>1000+Math.floor(Math.random()*9000);
startChapter=C=>{CH[document.currentScript.dataset.k]=C};
const load=k=>CH[k]?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=k+'.js';s.dataset.k=k;s.onload=()=>CH[k]?ok():no();s.onerror=no;document.body.append(s)});
// random numbers that start from the sheet number
const from=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// the lessons that are ticked belong to the sheet number, so they are written on the sheet
const used=()=>{const l=[...document.querySelectorAll('#les input:checked')].map(e=>+e.value+1);return l.length===row()[7].length?'all lessons':l.length>1?`lessons ${l.slice(0,-1).join(', ')} and ${l.at(-1)}`:`lesson ${l[0]}`};
function make(){const C=CH[k],ls=[...document.querySelectorAll('#les input:checked')].map(e=>+e.value),n=+$('n').value,real=Math.random,seen=new Set();Q=[];if(!ls.length)return;T.raw=C.raw;
 Math.random=from(+$('no').value||1);try{for(let i=0;i<n;i++){const l=ls[i%ls.length];let p,t=0;do p=C.lessons[l].make(Math.floor(i/ls.length)%6+t%6);while(++t<40&&(seen.has(p.q+(p.pic||''))||(p.pic&&t<20)));seen.add(p.q+(p.pic||''));Q.push(p)}}finally{Math.random=real}}
function draw(){const r=row(),C=CH[k];$('c').innerHTML=CLASSES.map(c=>`<option value="${c}">Class ${c}</option>`).join('');$('c').value=r[2];$('k').innerHTML=DATA.filter(x=>x[2]===r[2]).map(x=>`<option value="${x[0]}">${x[4]}</option>`).join('');$('k').value=k;make();
 $('sheet').innerHTML=Q.length?`<h2>${r[4]}</h2><p>Class ${r[2]}. Sheet ${$('no').value}, ${used()}. Name: ____________________</p><ol>${Q.map(p=>`<li><p>${T(p.q)}</p>${p.pic||''}${p.o?p.o.some(o=>/<(div|svg|table)/.test(o))?`<div class="side" style="justify-content:flex-start">${p.o.map((o,i)=>`<div style="max-width:170px">${'abcdef'[i]}) ${T(o)}</div>`).join('')}</div>`:`<p>${p.o.map((o,i)=>`${'abcdef'[i]}) ${T(o)}`).join('&nbsp;&nbsp; ')}</p>`:'<p class="line"></p>'}</li>`).join('')}</ol><details class="key"><summary>Show the answers</summary><ol>${Q.map(p=>`<li>${T(p.a)}</li>`).join('')}</ol></details>`:'<p>Pick at least one lesson.</p>'}
const lessons=()=>{$('les').innerHTML=row()[7].map((l,i)=>`<label><input type="checkbox" value="${i}" checked> ${l[1]}</label>`).join('')};
async function open(n){k=n;try{history.replaceState(null,'','#'+k)}catch(e){}$('sheet').innerHTML='<p>Getting the questions ready …</p>';try{await load(k)}catch(e){$('sheet').innerHTML='<p>The questions did not load. Please check your connection and try again.</p>';return}if(k!==n)return;lessons();draw()}
// plain text: {a/b} becomes a/b, x² stays
const text=s=>{const d=document.createElement('div');d.innerHTML=String(s).replace(/<svg.*?<\/svg>/gs,'').replace(/<sup>(.*?)<\/sup>/g,'^$1').replace(/<br\s*\/?>/g,'\n').replace(/\{([^{}/]+)\/([^{}/]+)\}/g,(m,a,b)=>{const w=x=>/[ +−×÷]/.test(x.trim())?`(${x})`:x;return w(a)+'/'+w(b)}).replace(/\[(−?[\d.]+)\]/g,'$1');return d.textContent.replace(/[ \t]+/g,' ').trim()};
const head=t=>`${row()[4]} (Class ${row()[2]}), sheet ${$('no').value}, ${used()}${t}\n`;
const copy=async(t,ok)=>{try{await navigator.clipboard.writeText(t);$('say').textContent=ok}catch(e){$('say').textContent='Your browser did not allow copying. Select the sheet below and copy it by hand.'}};
$('cq').onclick=()=>{const pics=Q.filter(p=>p.pic).length;copy(head('')+'Name: ____________________\n\n'+Q.map((p,i)=>`${i+1}. ${text(p.q)}${p.pic?' (see the picture on the page)':''}\n${p.o?p.o.map((o,j)=>`   ${'abcdef'[j]}) ${text(o)}`).join('\n'):'   ____________________'}`).join('\n\n'),`The questions are copied.${pics?` ${pics===1?'1 question needs':pics+' questions need'} a picture that text can’t hold.`:''} Paste them into a document to print.`)};
$('ca').onclick=()=>copy(head(', answers')+'\n'+Q.map((p,i)=>`${i+1}. ${text(p.a)}`).join('\n'),'The answers are copied.');
$('new').onclick=()=>{$('no').value=newNo();draw();$('sheet').scrollIntoView({block:'start'})};
$('no').onchange=()=>{$('no').value=String(Math.max(1,parseInt($('no').value.replace(/\D/g,''))||newNo()));draw()};
$('n').onchange=draw;$('les').onchange=draw;$('c').onchange=e=>open(DATA.find(r=>r[2]===+e.target.value)[0]);$('k').onchange=e=>open(e.target.value);
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h!==k&&DATA.some(r=>r[0]===h))open(h)});
$('no').value=newNo();$('c').value=row()[2];open(k);
}
