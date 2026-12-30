/* Helpers for Classes 1 to 5: pictures, questions with big answers to tap, and games.
   A chapter file calls kid(id, title, intro, lessons). kids-play.js shows the lessons; the worksheet and guide pages use make(). */
// n pictures in rows, so that they are easy to count. The pictures are real characters, so a screen reader can count them too
const em=(e,n,per=5)=>`<div class="em" style="--n:${Math.min(per,Math.max(n,1))}">${upto(n,()=>`<span>${e}</span>`).join('')||'<span>&nbsp;</span>'}</div>`;
const side=(...a)=>`<div class="side">${a.map(x=>`<div>${x}</div>`).join('')}</div>`,big=s=>`<div class="big">${s}</div>`,cap=(p,t)=>`<div>${p}<p class="cap">${t}</p></div>`;
// two groups with a sign between them; what is taken away is crossed out
const addPic=(e,a,b,f=e)=>side(em(e,a),big('+'),em(f,b)),gone=(e,a,b)=>`<div class="em" style="--n:5">${upto(a,i=>`<span${i>=a-b?' class="x"':''}>${e}</span>`).join('')}</div>`;
// tens and ones: bundles of ten sticks and single sticks
const tens=(t,o)=>{const w=Math.max(60,t*34+o*13+24);return svg(w,92,upto(t,i=>{const x=8+i*34;return upto(5,j=>`<rect x="${x+j*5}" y="10" width="4" height="72" rx="2" fill="${j%2?F2:F1}" stroke="var(--edge)" stroke-width=".8"/>`).join('')+`<rect x="${x-2}" y="38" width="28" height="13" rx="4" fill="#b8474a"/>`+tx(x+12,49,'10',11,'#fff')}).join('')+upto(o,i=>`<rect x="${t*34+18+i*13}" y="10" width="6" height="72" rx="3" fill="${F2}" stroke="var(--edge)" stroke-width=".8"/>`).join(''),`sticks: ${t} bundles of ten and ${o} single sticks`)};
const clock=(h,mi,z=190)=>`<svg viewBox="0 0 200 200" role="img" aria-label="a clock. The short hand is ${mi?'after':'at'} ${h}, the long hand is at ${mi?mi/5||12:12}" style="max-width:${z}px;margin:8px auto"><circle cx="100" cy="100" r="92" fill="var(--card)" stroke="#8a6a45" stroke-width="7"/>${upto(12,i=>{const[x,y]=at(100,100,73,60-i*30);return tx(x,y+7,i+1,20)}).join('')}${(([x,y])=>ln(100,100,x,y,'#b8474a',9))(at(100,100,42,90-(h%12)*30-mi/2))}${(([x,y])=>ln(100,100,x,y,'var(--ink)',5))(at(100,100,66,90-mi*6))}<circle cx="100" cy="100" r="7" fill="var(--ink)"/></svg>`;
const SHN={circle:'circle',triangle:'triangle',square:'square',rectangle:'rectangle'};
const shp=(k,c='#d18c62',z=100,r=0)=>`<svg viewBox="0 0 100 100" role="img" aria-label="${SHN[k]?'a shape':k}" style="width:${z}px;margin:4px auto"><g transform="rotate(${r} 50 50)" fill="${c}" stroke="#6b4a35" stroke-width="3" stroke-linejoin="round">${{circle:'<circle cx="50" cy="50" r="38"/>',triangle:'<path d="M50 14L90 84H10Z"/>',square:'<rect x="17" y="17" width="66" height="66"/>',rectangle:'<rect x="6" y="28" width="88" height="44"/>'}[k]}</g></svg>`;
// coins and notes
const mon=v=>v<20?`<svg class="mon" viewBox="0 0 70 70" role="img" aria-label="${v} rupee coin"><circle cx="35" cy="35" r="31" fill="${v===10?'#e6c07a':'#cfd3d6'}" stroke="#7d7466" stroke-width="3"/>${v===10?'<circle cx="35" cy="35" r="21" fill="#e4e6e8" stroke="#7d7466" stroke-width="1.5"/>':''}${tx(35,43,'₹'+v,21,D1)}</svg>`:`<svg class="mon n" viewBox="0 0 120 60" role="img" aria-label="${v} rupee note"><rect x="2" y="2" width="116" height="56" rx="5" fill="${{20:'#d9dc8a',50:'#8fd0dc',100:'#c3b2dd',200:'#f0b866',500:'#c3c4ba'}[v]}" stroke="#7d7466" stroke-width="2.5"/>${tx(60,40,'₹'+v,26,D1)}</svg>`;
const money=l=>`<div class="mons">${l.map(mon).join('')}</div>`;
// a chart made of pictures: rows [name, picture, how many]
const chart=rows=>`<table class="pch"><tbody>${rows.map(([n,e,k])=>`<tr><th scope="row">${n}</th><td>${upto(k,()=>`<span>${e}</span>`).join('')}</td></tr>`).join('')}</tbody></table>`;
const stick=(l,c='#d18c62',e='')=>`<svg viewBox="0 0 320 34" role="img" aria-label="a ${e||'stick'}" style="max-width:320px;margin:2px 0"><rect x="4" y="8" width="${l*30}" height="18" rx="7" fill="${c}" stroke="#6b4a35" stroke-width="2"/></svg>`;
// A question with answers to tap. The first answer in the list is the right one; they are mixed here (numbers are put in order)
const kq=(q,pic,o,why,a,st)=>{const ok=o[0],l=[...new Set(o)],s=l.every(x=>/^\d+$/.test(x))?l.sort((x,y)=>x-y):shuffle(l);return{...ask(q,s,s.indexOf(ok),st||[['Look',why,`${a??ok}`,why]]),pic,why,a:String(a??ok)}};
// three numbers to choose from, close to the right one
const near3=(n,lo=0,hi=1e9,d=1)=>{const o=[n];while(o.length<3){const x=n+d*pick([-2,-1,1,2]);if(x>=lo&&x<=hi&&!o.includes(x))o.push(x)}return o.map(String)};
const nq=(q,pic,n,why,lo=0,hi=1e9,d=1)=>kq(q,pic,near3(n,lo,hi,d),why);
const pick2=(l,n=2)=>shuffle(l).slice(0,n);
/* Games. Each is a small object with t (the kind), q (what to do) and yes (what is said after it is done).
   count: tap n of the pictures · order: tap in the right order · pick: tap the right one · sort: put each one in its basket
   build: add pieces until the value is n · share: give everyone the same · line: hop to a number · clock: turn the hands */
const G={count:(q,e,n,of,yes,x={})=>({t:'count',q,e,n,of,yes,...x}),order:(q,a,yes)=>({t:'order',q,a,yes}),pick:(q,pic,o,yes,hint)=>({t:'pick',q,pic,o,yes,hint}),sort:(q,bins,items,yes)=>({t:'sort',q,bins,items,yes}),build:(q,u,n,yes,x={})=>({t:'build',q,u,n,yes,...x}),share:(q,e,n,k,yes,x={})=>({t:'share',q,e,n,k,yes,...x}),line:(q,lo,hi,from,n,yes,st=1)=>({t:'line',q,lo,hi,from,n,yes,st}),clock:(q,h,mi,yes,st=60)=>({t:'clock',q,h,mi,yes,st})};
// title, slides [picture, text], games, question maker, what to remember, what to do at home, solved examples (from Class 3)
const kl=(title,look,play,make,sum,home,ex)=>({title,look,play,make,sum:[sum],home,examples:ex||[],trap:'',teach:home});
const kid=(id,title,intro,lessons)=>startChapter({id,title,intro,lessons,kids:1,note:'Your stars are saved in this browser. These are our own lessons on the topic of this chapter. They are not made or approved by NCERT.'});
const THINGS=[['🥭','mangoes'],['🐦','birds'],['🌼','flowers'],['🐟','fish'],['🍌','bananas'],['⚽','balls'],['🐘','elephants'],['🍎','apples'],['🚗','cars'],['🦋','butterflies'],['🐐','goats'],['🥕','carrots']];
const NW=['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
