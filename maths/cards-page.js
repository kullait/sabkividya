/* Flashcards page. A card you know moves up one box and comes back after 1, 3, 7, 16 and then 35 days. */
{
const $=i=>document.getElementById(i),GAP=[1,3,7,16,35],NEW=12,KEY='maths:cards';
const d=new Date(),today=Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5); // local date as a day number
let box={};try{box=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(box))}catch(e){}};
const all=DATA.filter(r=>CARDS[r[0]]).flatMap(r=>CARDS[r[0]].flatMap((l,i)=>l.map(([q,a],n)=>({id:r[0]+'/'+i+'/'+n,k:r[0],c:r[2],chapter:r[4],lesson:r[7][i][1],i,q,a}))));
const count=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
let list=[],done=0,known=0,total=0,open=false;
const chapters=()=>{$('k').innerHTML='<option value="">All chapters</option>'+DATA.filter(r=>r[2]===+$('c').value).map(r=>`<option value="${r[0]}">${r[4]}</option>`).join('')};
const mine=()=>all.filter(x=>x.c===+$('c').value&&(!$('k').value||x.k===$('k').value));
function start(extra){const m=mine(),due=m.filter(x=>box[x.id]&&box[x.id][1]<=today),fresh=m.filter(x=>!box[x.id]).slice(0,NEW);list=[...due.slice(0,40),...(due.length<20||extra?fresh:[])];total=list.length;done=known=0;open=false;draw();
 try{localStorage.setItem('maths:cards-at',$('c').value+'/'+$('k').value)}catch(e){}}
function draw(focus){const x=list[0],m=mine(),left=m.filter(x=>!box[x.id]).length;
 if(!x){const next=Math.min(...m.map(x=>box[x.id]?.[1]??1e9));$('app').innerHTML=`<div id="card"><h2 tabindex="-1">${total?'Well done!':'Nothing to repeat today.'}</h2><p>${total?`You went through ${count(total,'card')}${known<total?` and knew ${known} at the first try`:' and knew all of them'}. `:''}${next<1e9?`The next cards come back ${next-today<=1?'tomorrow':`in ${next-today} days`}.`:''}</p></div>${left?`<div class="one"><button class="b go" id="more">Learn ${count(Math.min(left,NEW),'new card')}</button></div>`:''}`;if($('more'))$('more').onclick=()=>start(true)}
 else{$('app').innerHTML=`<p id="n">Card ${Math.min(done+1,total)} of ${total}</p><div id="card"><h2 tabindex="-1">${x.q}</h2>${open?`<div id="ans" aria-live="polite">${x.a}</div>`:''}<small>${x.chapter}</small></div>${open?`<div class="go2"><button class="b" id="no">Not yet</button><button class="b go" id="yes">I knew it</button></div><p><a id="les" href="${x.k}.html#${x.i+1}">Open the lesson: ${x.lesson}</a></p>`:'<div class="one"><button class="b go" id="show">Show the answer</button></div>'}`;
  if(open){$('yes').onclick=()=>mark(true);$('no').onclick=()=>mark(false);$('les').onclick=()=>{try{localStorage.setItem('maths:open',DATA.find(r=>r[0]===x.k)[1]+'#'+(x.i+1))}catch(e){}}}else $('show').onclick=()=>{open=true;draw(true)}}
 if(focus)$('app').querySelector(open?'#yes':'#show,h2')?.focus({preventScroll:!open})}
function mark(ok){const x=list.shift(),b=box[x.id]?.[0]??0;if(ok){if(!x.missed)known++;const n=x.missed?0:Math.min(b,GAP.length-1);box[x.id]=[x.missed?1:Math.min(b+1,GAP.length),today+GAP[n]];x.missed=false;done++}
 else{x.missed=true;box[x.id]=[0,today];list.splice(Math.min(3,list.length),0,x)} // a missed card returns after a few others
 save();open=false;draw(true)}
$('c').onchange=()=>{chapters();start()};$('k').onchange=()=>start();
let want=location.hash.slice(1),at='';try{want=want||localStorage.getItem('maths:deck')||'';localStorage.removeItem('maths:deck');at=localStorage.getItem('maths:cards-at')||''}catch(e){}
const r=DATA.find(r=>r[0]===want&&CARDS[want]),[c0,k0]=r?[r[2],r[0]]:at.split('/');if(c0)$('c').value=c0;chapters();if(k0)$('k').value=k0;if(!$('c').value||$('k').selectedIndex<0){$('c').value='6';chapters()}start();
// Anki files: a plain link on a normal website or from a folder; inside Claude only where saving a file is allowed
const file=c=>`anki/maths-class-${c}.apkg`,decks=dl=>{$('anki').hidden=false;$('decks').innerHTML=[6,7,8,9,10].map(c=>`<a class="b" href="${file(c)}" data-c="${c}" download>Class ${c}</a>`).join('');
 if(dl)$('decks').onclick=async e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();$('dm').textContent='Getting the deck.';try{const f=await fetch(file(a.dataset.c));if(!f.ok)throw 0;await dl.save({filename:`maths-class-${a.dataset.c}.apkg`,data:await f.blob()});$('dm').textContent=''}catch(x){$('dm').textContent='The deck was not saved. You can still use the cards on this page.'}}};
if(window.claude?.use)window.claude.use('downloads').then(d=>d&&decks(d)).catch(()=>{});else decks();
}
