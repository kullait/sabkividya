/* Small helpers shared by the chapter files. */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b),upto=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const m=n=>String(n).replace('-','−'),plural=(n,w)=>n+' '+w+(n===1?'':'s');
const hasBlank=s=>/\[−?\d/.test(s);
// One step: title, explanation, line with [blanks], help after a wrong answer, picture
const S=(t,x,e,help='Read the step again, slowly.',pic='')=>({t,x,e,help,pic});
const W=(e,x,help='Look at the line above.')=>({e,x,help});
// lines without a blank are kept as pre and post, so that Classes 11 and 12 show the whole written method
const short=st=>{const w=[];let pre=[];for(const s of st){if(!hasBlank(s.e)){if(s.e)pre.push(s.e);continue}w.push({...W(s.e,s.x,s.help),any:s.any,pre});pre=[]}if(w.length)w.at(-1).post=pre;return w};
// Problem with typed answer, and problem with options. w is the short exam method.
const stp=l=>l.map(s=>Array.isArray(s)?S(...s):s),wr=o=>o.w?{...o,w:o.w.map(l=>Array.isArray(l)?W(...l):l)}:o;
const prob=(q,ans,a,steps,o={})=>{steps=stp(steps);return{q,ans,a,steps,w:short(steps),...wr(o)}};
const ask=(q,o,r,steps,why,x={})=>{steps=stp(steps);return{q,o,r,a:o[r],why,steps,w:short(steps),...wr(x)}};
const chapter=(id,title,cls,no,intro,lessons,x={})=>startChapter({id,full:cls>10,title,intro:`Hi, I’m Tara! ${intro} In each lesson you guess, play, see problems solved, learn the exam way, and then try on your own.`,note:`Your progress is saved in this browser. These are original lessons on the same topic as chapter ${no} of the NCERT Class ${cls} maths book. They are not made or approved by NCERT.`,lessons,...x});
// Pictures
const svg=(w,h,b,l)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${l}" style="max-width:${Math.round(w*1.35)}px;margin:8px 0">${b}</svg>`;
const tx=(x,y,s,z=16,c='var(--ink)',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${z}" font-weight="700" fill="${c}">${s}</text>`;
const ln=(a,b,c,d,k='var(--ink)',w=3,x='')=>`<path d="M${a} ${b}L${c} ${d}" stroke="${k}" stroke-width="${w}" fill="none" stroke-linecap="round" ${x}/>`;
const dot=(x,y,r=6,c='var(--hot)')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const F1='#e6c07a',F2='#d18c62';
// Grid of dots; fn(row, column) gives a colour or ''
const grid=(r,c,fn,l,z=26)=>svg(c*z+8,r*z+8,upto(r*c,i=>{const y=Math.floor(i/c),x=i%c,k=fn(y,x);return k?dot(x*z+z/2+4,y*z+z/2+4,z*.38,k):''}).join(''),l);
// Point on a circle; angles in degrees, anticlockwise from the right
const at=(cx,cy,r,a)=>[+(cx+r*Math.cos(a*Math.PI/180)).toFixed(1),+(cy-r*Math.sin(a*Math.PI/180)).toFixed(1)];
const arc=(cx,cy,r,a,b,c='var(--hot)',w=4)=>{const[p,q]=at(cx,cy,r,a),[s,t]=at(cx,cy,r,b===a+360?b-.1:b);return`<path d="M${p} ${q}A${r} ${r} 0 ${b-a>180?1:0} 0 ${s} ${t}" stroke="${c}" stroke-width="${w}" fill="none"/>`};
const numLine=(lo,hi,marks=[],l='')=>{const w=340,x=v=>16+(v-lo)*(w-32)/(hi-lo),st=hi-lo>14?5:hi-lo>10?2:1;return svg(w,70,ln(8,34,w-8,34)+upto(hi-lo+1,i=>{const v=lo+i;return ln(x(v),v%st?30:26,x(v),v%st?38:42,'var(--ink)',2)+(v%st?'':tx(x(v),60,m(v),13))}).join('')+marks.map(([v,c,u])=>u==null?dot(x(v),34,8,c):u===v?'':ln(x(v),14,x(u),14,c,4)+ln(x(u),14,x(u)+(u>v?-7:7),8,c,4)+ln(x(u),14,x(u)+(u>v?-7:7),20,c,4)).join(''),l||`number line from ${lo} to ${hi}`)};
// Short ways to write a lesson: think, play with sliders, play by choosing, and the whole lesson
const Th=(q,o,a,why,pic)=>({q,o,a,why,pic});
const P=(how,start,sliders,draw,learn,ms,x={})=>({how,start,sliders,draw,learn,missions:ms.map(([q,ok,yes,no,set])=>({q,ok,yes:'Yes! '+yes,no,set})),...x});
const opt=(o,v)=>`<div class="row">${o.map((n,i)=>`<button class="b" data-t="${i}" aria-pressed="${v===i}" ${v===i?'style="background:var(--card);border-color:var(--hot)"':''}>${T(n)}</button>`).join('')}</div>`;
// items: [question, right option, hint, reason, picture, own options]
const choose=(how,o,learn,items)=>({how,o,start:{v:-1,i:0},sliders:[],tap:(s,i)=>{s.v=i},draw:s=>(items[s.i][4]||'')+opt(items[s.i][5]||o,s.v),learn,missions:items.map(([q,r,hint,yes],i)=>({q,set:{v:-1,i},sol:[r],ok:s=>s.v===r||(s.v<0?'Tap one of the answers first.':hint),yes:'Yes! '+yes}))});
const les=(title,think,play,examples,make,[say,rule,ex,mk],sum,trap,use,teach)=>({title,think,play,examples,make,exam:{say,rule,ex,...(mk&&{make:mk})},sum,trap,use,teach});
// Numbers: tidy decimals, Indian commas, simplest fraction, number that is not 0
const fx=(n,k=6)=>+n.toFixed(k),dc=n=>m(fx(n)),inr=n=>n.toLocaleString('en-IN');
const low2=(a,b)=>{const g=gcd(Math.abs(a),Math.abs(b));return[a/g,b/g]},sf=(a,b)=>{const[x,y]=low2(a,b);return y===1?`${x}`:`{${x}/${y}}`};
const nz=(l,h)=>{let x;do x=R(l,h);while(!x);return x},br=n=>n<0?`(${m(n)})`:`${n}`,sg=n=>n<0?`− ${-n}`:`+ ${n}`;
const eqn=s=>`<p class="eq">${T(s)}</p>`;
// Rectangle split into columns with widths ws, height h: used for area pictures
const areaPic=(ws,h,lab,l='rectangle in parts')=>{const t=ws.reduce((a,b)=>a+b),z=Math.min(28,250/t);let x=30;return svg(t*z+60,Math.min(120,h*z)+50,ws.map((w,i)=>{const o=`<rect x="${x}" y="24" width="${w*z}" height="${Math.min(120,h*z)}" fill="${i%2?F2:F1}" stroke="var(--edge)" stroke-width="3"/>`+tx(x+w*z/2,18,w,14)+(lab?tx(x+w*z/2,30+Math.min(120,h*z)/2,lab[i],14,'#14213d'):'');x+=w*z;return o}).join('')+tx(16,30+Math.min(120,h*z)/2,h,14),l)};
const ord=n=>n+(n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th');
// Powers, right-angled triangle, and any shape from a list of points
const Q='<sup>2</sup>',C3='<sup>3</sup>',pw=(b,e)=>`${b}<sup>${m(e)}</sup>`;
const rtri=(a,b,la,lb,lc)=>{const z=Math.min(200/b,125/a),w=b*z,h=a*z;return svg(w+80,h+45,`<path d="M40 10V${h+10}H${w+40}Z" fill="${F1}" stroke="var(--edge)" stroke-width="3"/>`+ln(40,h-3,53,h-3,'#14213d',2)+ln(53,h-3,53,h+10,'#14213d',2)+tx(20,h/2+14,la,15)+tx(40+w/2,h+32,lb,15)+tx(50+w/2,h/2-2,lc,15,'var(--ink)','start'),`right-angled triangle with sides ${la}, ${lb}, ${lc}`)};
const poly=(p,labs=[],w=300,h=170,x='',f=F1)=>svg(w,h,`<path d="M${p.map(q=>q.join(' ')).join('L')}Z" fill="${f}" stroke="var(--edge)" stroke-width="3"/>`+x+labs.map(([a,b,t,c])=>tx(a,b,t,15,c||'var(--ink)')).join(''),'shape with labels '+labs.map(l=>l[2]).join(', '));
const D1='#14213d';
// Coordinate plane from −n to n (or lo to hi). it: ['p',x,y,label,colour] point, ['s',x1,y1,x2,y2,colour] segment, ['l',m,c,colour] line y = mx + c, ['f',fn,colour] curve
const plane=(n,it,l='coordinate plane',lo=-n)=>{const W=300,k=n-lo,z=(W-24)/k,X=v=>+(12+(v-lo)*z).toFixed(1),Y=v=>+(W-12-(v-lo)*z).toFixed(1),st=k>24?5:k>12?2:1,id='c'+n+'_'+(lo<0?'m'+-lo:lo);return svg(W,W,`<clipPath id="${id}"><rect x="12" y="12" width="${W-24}" height="${W-24}"/></clipPath>`+upto(k+1,i=>ln(X(lo+i),12,X(lo+i),W-12,'var(--line)',.6)+ln(12,Y(lo+i),W-12,Y(lo+i),'var(--line)',.6)).join('')+ln(12,Y(0),W-12,Y(0),'var(--ink)',2)+ln(X(0),12,X(0),W-12,'var(--ink)',2)+upto(k+1,i=>lo+i).filter(v=>v&&v%st===0&&v!==lo&&v!==n).map(v=>tx(X(v),Y(0)+13,m(v),9)+tx(X(0)-9,Y(v)+4,m(v),9)).join('')+it.map(a=>{const c=a.at(-1);if(a[0]==='p')return dot(X(a[1]),Y(a[2]),6,a[4]||'#b8474a')+(a[3]?tx(X(a[1])+(a[1]>n*.6?-10:10),Y(a[2])-9,a[3],14):'');if(a[0]==='s')return ln(X(a[1]),Y(a[2]),X(a[3]),Y(a[4]),a[5]||'#b8474a',3);if(a[0]==='l')return ln(X(lo),Y(a[1]*lo+a[2]),X(n),Y(a[1]*n+a[2]),a[3]||'#b8474a',3,`clip-path="url(#${id})"`);if(a[0]==='f')return`<path clip-path="url(#${id})" fill="none" stroke="${a[2]||'#b8474a'}" stroke-width="3" d="M${upto(k*8+1,i=>{const x=lo+i/8,y=a[1](x);return X(x)+' '+Y(Math.max(lo-k,Math.min(n+k,y)))}).join('L')}"/>`;return''}).join(''),l)};
// Linear expression text: 3x + 2, −x − 4
const lin=(a,b,v='x')=>`${a===1?'':a===-1?'−':m(a)}${v}${b?' '+sg(b):''}`;
// Right-angled triangle with the angle on the left: height h, base b, labels, angle text
const tg=(h,b,lh,lb,lc,an='')=>{const z=Math.min(200/b,130/h),H=h*z,B=b*z,x=30,y=150;return svg(290,175,`<path d="M${x} ${y}H${x+B}V${y-H}Z" fill="${F1}" stroke="var(--edge)" stroke-width="3"/><path d="M${x+B-13} ${y}V${y-13}H${x+B}" fill="none" stroke="${D1}" stroke-width="2"/>`+(an?arc(x,y,30,0,Math.atan2(H,B)*180/Math.PI,'#b8474a',3)+tx(x+44,y-7,an,13,D1):'')+tx(x+B+9,y-H/2,lh,16,'var(--ink)','start')+tx(x+B/2,y+19,lb)+tx(x+B/2-18,y-H/2-10,lc),`right-angled triangle, height ${lh}, base ${lb}, long side ${lc}`)};
// Small table as a picture
const tb=(head,rows,w=100,hi=-1)=>svg(head.length*w+8,(rows.length+1)*28+8,[head,...rows].map((r,i)=>r.map((c,j)=>`<rect x="${4+j*w}" y="${4+i*28}" width="${w}" height="28" fill="${i===0?F1:i-1===hi?'#b5d2dd':'var(--bg)'}" stroke="var(--edge)" stroke-width="1.5"/>`+tx(4+(j+.5)*w,23+i*28,c,13,i===0||i-1===hi?D1:'var(--ink)')).join('')).join(''),'table: '+[head,...rows].map(r=>r.join(' ')).join('; '));
// Classes 11 and 12: small raised numbers, factorial, choices, polynomial text, problem whose answer is the filled line
const us=n=>String(n).replace(/[-−]/,'⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]),fact=n=>n<2?1:n*fact(n-1),nPr=(n,r)=>fact(n)/fact(n-r),nCr=(n,r)=>Math.round(nPr(n,r)/fact(r));
const pl=(c,v='x')=>{const n=c.length-1,s=c.map((k,i)=>{const e=n-i,a=Math.abs(k);return k?`${k<0?'− ':'+ '}${a===1&&e?'':a}${e?v:''}${e>1?us(e):''}`:''}).filter(Boolean).join(' ');return s?s.replace(/^\+ /,'').replace(/^− /,'−'):'0'};
const pq=(q,ans,steps,o)=>prob(q,ans,ans.replace(/\[(−?[\d.]+)\]/g,'$1'),steps,o);
// two circles that overlap; on lists the coloured parts: a, b (both), c, o (outside)
const venn=(a,b,c,on='',o='',n=['A','B'])=>{const f=k=>on.includes(k)?F1:'var(--bg)',s='stroke="var(--edge)" stroke-width="3"';return svg(290,170,`<rect x="6" y="6" width="278" height="158" rx="8" fill="${f('o')}" ${s}/><path d="M145 37A60 60 0 1 0 145 134A60 60 0 0 1 145 37Z" fill="${f('a')}" ${s}/><path d="M145 37A60 60 0 0 1 145 134A60 60 0 0 1 145 37Z" fill="${f('b')}" ${s}/><path d="M145 37A60 60 0 1 1 145 134A60 60 0 0 0 145 37Z" fill="${f('c')}" ${s}/>`+[[85,90,a,'a'],[145,90,b,'b'],[205,90,c,'c'],[258,150,o,'o']].map(([x,y,t,k])=>tx(x,y,t,17,on.includes(k)?'#14213d':'var(--ink)')).join('')+tx(48,34,n[0],16)+tx(242,34,n[1],16),`two overlapping circles ${n[0]} and ${n[1]}`)};
// Matrix: rows of numbers or texts; with bl = true every number is a blank. dt = straight bars for a determinant
const mt=(r,bl,bar)=>`<span class="mx${bar?' dt2':''}">${r.map(q=>`<span>${q.map(v=>`<span>${typeof v==='number'?(bl?`[${m(v)}]`:m(v)):v}</span>`).join('')}</span>`).join('')}</span>`,dt=r=>mt(r,0,1);
