/* Solids that turn when dragged, drawn as SVG with no library. x right, y back, z up; no perspective, so front, top and side views are exact.
   S3(label,[scene,...numbers],{yaw,pitch,views}) gives the HTML of a picture; it starts working as soon as it is on the page. */
const S3=(()=>{
const YE='#ebc866',YD='#e8c15f',OR='#dc9a72',BL='#a3c1d3',PA='#e9eef7',RE='#c56467',TAU=2*Math.PI,W=400,H=300,rad=Math.PI/180;
const ring=(r,z,n=40,x=0,y=0)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i/n*TAU),y+r*Math.sin(i/n*TAU),z]);
// turned solid: pr is a list of [radius, height] going up; f moves each point (for example to lay it down)
const lathe=(pr,c,o={})=>{const n=o.n||40,F=[],f=o.f||(p=>p);for(let j=1;j<pr.length;j++){const[a,y]=pr[j-1],[b,z]=pr[j];for(let i=0;i<n;i++){const t=i/n*TAU,s=(i+1)/n*TAU,q=(r,t,z)=>f([(o.x||0)+r*Math.cos(t),(o.y||0)+r*Math.sin(t),z]);
  F.push({p:!a?[q(b,s,z),q(b,t,z),q(0,0,y)]:!b?[q(a,t,y),q(a,s,y),q(0,0,z)]:[q(a,t,y),q(a,s,y),q(b,s,z),q(b,t,z)],c,b:o.b||c,s:c,w:o.o?0:.7,o:o.o,cull:!o.o&&!o.open})}}return F};
const cap=(r,z,up,c,o={})=>{const p=ring(r,z,40,o.x||0,o.y||0).map(o.f||(p=>p));return{p:up?p:p.reverse(),c,b:c,o:o.o,cull:!o.o,w:o.o?1:1.6}};
const bow=(r,z,a,b,n=9)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*rad;return[Math.abs(Math.cos(t))<1e-9?0:r*Math.cos(t),z+r*Math.sin(t)]});
const edge=(r,z,x=0,y=0)=>({p:[...ring(r,z,40,x,y),[x+r,y,z]],c:'#5b3a12',w:1.6,thin:1});
const SC={
 // two walls of a box that open flat; y: height where the path crosses the edge (−1: no path)
 ant(a,b,h,u,y){const t=(1-u)*Math.PI/2,c=Math.cos(t),s=Math.sin(t),B=(d,z)=>[d*c,d*s,z],o=Math.max(0,1-u*2.2),A=(d,z)=>[d-a,0,z];
  return{faces:[...[[[-a,0,h],[0,0,h],[0,b,h],[-a,b,h]],[[-a,b,0],[-a,0,0],[-a,0,h],[-a,b,h]],[[0,b,0],[-a,b,0],[-a,b,h],[0,b,h]]].map(p=>({p,c:PA,o,cull:true})),{p:[A(0,0),A(a,0),A(a,h),A(0,h)],c:YE},{p:[B(0,0),B(b,0),B(b,h),B(0,h)],c:OR}],
   lines:y<0?[]:[{p:[A(0,0),A(a,y),B(b,h)]}],dots:[A(0,0),B(b,h)],text:[[[-a/2,0,0],`${a} cm`,0,18],[B(b/2,0),`${b} cm`,8,18],[[-a,0,h/2],`${h} cm`,-28,0]]}},
 // paper around a tin: it keeps its size and only bends less and less
 tin(r,h,u){const n=44,w=TAU*r,wrap=TAU*(1-u),F=[],P=(i,z)=>{const s=(i/n-.5)*w;if(wrap<.02)return[s,-r,z];const R=w/wrap,a=s/R;return[R*Math.sin(a),-r+R-R*Math.cos(a),z]};
  for(let i=0;i<n;i++){const c=i%2?YE:YD;F.push({p:[P(i,0),P(i+1,0),P(i+1,h),P(i,h)],c,b:PA,s:c,w:.8})}const d=u*r*.9;
  F.push({p:ring(r,h+d),c:OR,b:OR},{p:ring(r,-d),c:OR,b:OR});return{faces:F,text:u>.99?[[[0,-r,h/2],`${+(44*r/7).toFixed(2)} × ${h}`]]:[]}},
 // paper cone that unrolls into a slice of a circle; l is the slant height
 cone(r,l,u){const n=48,R=r+(l-r)*u,ht=Math.sqrt(Math.max(0,l*l-R*R)),wrap=TAU*r/R,F=[],P=(i,k)=>{const a=(i/n-.5)*wrap-Math.PI/2;return[R*k*Math.cos(a),R*k*Math.sin(a),ht*(1-k)]},gap=Math.PI-Math.PI*r/l;
  for(let i=0;i<n;i++)for(let j=0;j<6;j++){const a=j/6,b=(j+1)/6,c=i%2?YE:YD;F.push({p:a?[P(i,a),P(i,b),P(i+1,b),P(i+1,a)]:[P(i,0),P(i,b),P(i+1,b)],c,b:PA,s:c,w:.8})}
  const d=Math.sin(Math.PI*u)*l*.3,y=u*Math.min(gap<Math.PI/2?r/Math.sin(gap):r,l+r)*1.02;F.push({p:ring(r,-d-.02*l*(1-u),40,0,y),c:OR,b:OR,z:-d});return{faces:F}},
 // see-through cone with its right-angled triangle
 coneIn(r,h,l,last){return{faces:[...lathe([[r,0],[r*2/3,h/3],[r/3,h*2/3],[0,h]],YE,{o:.42}),cap(r,0,true,OR,{o:.5}),{p:[[0,0,0],[r,0,0],[0,0,h]],c:RE,b:RE,o:.5}],lines:[edge(r,0),{p:[[0,0,0],[r,0,0],[0,0,h],[0,0,0]],w:3}],text:[[[r/2,0,0],r,0,16],[[0,0,h/2],h,-18,0],[[r/2,0,h/2],last?l:'l',16,-6]]}},
 // towers of cubes, g[row][column]; the last row is the front. gap pulls a row of cubes apart and shows the hidden faces
 cubes(g,gap=0,M=0){const R=g.length,C=g[0].length,F=[],Z=(r,c)=>g[r]?.[c]||0;
  g.forEach((row,r)=>row.forEach((n,c)=>{const x=c*(1+gap)-(C+(C-1)*gap)/2,y=R/2-1-r;for(let z=0;z<n;z++){const f=(p,c)=>F.push({p,c,cull:true});
   if(z===n-1)f([[x,y,n],[x+1,y,n],[x+1,y+1,n],[x,y+1,n]],BL);
   if(Z(r+1,c)<=z)f([[x,y,z],[x+1,y,z],[x+1,y,z+1],[x,y,z+1]],YE);
   if(Z(r-1,c)<=z)f([[x+1,y+1,z],[x,y+1,z],[x,y+1,z+1],[x+1,y+1,z+1]],YE);
   if(gap||Z(r,c+1)<=z)f([[x+1,y,z],[x+1,y+1,z],[x+1,y+1,z+1],[x+1,y,z+1]],Z(r,c+1)>z?RE:OR);
   if(gap||Z(r,c-1)<=z)f([[x,y+1,z],[x,y,z],[x,y,z+1],[x,y+1,z+1]],Z(r,c-1)>z?RE:OR)}}));return{faces:F,fit:M?[[-M/2,0,0],[M/2,0,M]]:[]}},
 // flat-faced solids, see-through so that every edge can be counted
 flat(kind,n){const F=[],c=[YE,OR,BL],f=(p,i)=>F.push({p,c:c[i%3],b:c[i%3],o:.62,w:2.6}),a=n===4?Math.PI/4:-Math.PI/2,k=n===4?1.25:1.1,q=(i,z)=>[k*Math.cos(a+i/n*TAU),k*Math.sin(a+i/n*TAU),z],base=z=>Array.from({length:n},(_,i)=>q(i,z));
  if(kind==='prism'){f(base(0).reverse(),2);f(base(1.77),2);for(let i=0;i<n;i++)f([q(i,0),q(i+1,0),q(i+1,1.77),q(i,1.77)],i%2)}
  if(kind==='long'){const P=(x,y,z)=>[x*1.5,y,z*.8];[[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]],[[1,1,-1],[-1,1,-1],[-1,1,1],[1,1,1]],[[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]],[[-1,1,-1],[-1,-1,-1],[-1,-1,1],[-1,1,1]],[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],[[-1,1,-1],[1,1,-1],[1,-1,-1],[-1,-1,-1]]].forEach((p,i)=>f(p.map(v=>P(...v)),i>>1))}
  if(kind==='pyramid'){f(base(0).reverse(),2);for(let i=0;i<n;i++)f([q(i,0),q(i+1,0),[0,0,1.8]],i%2)}
  if(kind==='octa')for(let i=0;i<4;i++){f([q(i,0),q(i+1,0),[0,0,1.25]],i%2);f([q(i+1,0),q(i,0),[0,0,-1.25]],(i+1)%2)}return{faces:F}},
 ball(r,fit=0){return{faces:[...lathe(bow(r,0,-90,0),OR),...lathe(bow(r,0,0,90),YE)],fit:fit?[[-fit,0,0],[fit,0,0]]:[]}},
 half(r){return{faces:[...lathe(bow(r,0,-90,0),YE),cap(r,0,true,OR)],lines:[{p:[[0,0,0],[r,0,0]],w:3}],text:[[[r/2,0,0],r,0,-13]]}},
 // three cones of water fill the glass
 pour(n){const h=3.4;return{faces:[...lathe([[1.5,0],[1.5,h]],'#c3d5df',{o:.22,x:-1.9}),...(n?[...lathe([[1.5,0],[1.5,h*n/3]],BL,{o:.75,x:-1.9}),cap(1.5,h*n/3,true,BL,{x:-1.9})]:[]),...lathe([[0,0],[1.5,h]],n<3?BL:'#c3d5df',{o:n<3?.8:.25,x:1.9}),...(n<3?[cap(1.5,h,true,BL,{x:1.9})]:[])],lines:[edge(1.5,0,-1.9),edge(1.5,h,-1.9),edge(1.5,h,1.9)]}},
 // balls with radius 3 in a glass with radius 6
 sink(n){const w=10+n,F=[];for(let i=0;i<n;i++){const l=i>>1,s=i%2?3:-3,z=3+l*4.25;F.push(...lathe(bow(2.95,z,-90,90,8),OR,{n:18,x:l%2?0:s,y:l%2?s:0}))}
  return{faces:[...F,...lathe([[6,0],[6,w/2],[6,w]],BL,{o:.34}),cap(6,w,true,BL,{o:.45})],lines:[edge(6,0),edge(6,18),edge(6,w),{p:[[-6,0,0],[-6,0,18]],c:'#5b3a12',w:1.6,thin:1},{p:[[6,0,0],[6,0,18]],c:'#5b3a12',w:1.6,thin:1}],text:[[[0,0,18],n?`+${n} cm`:'',0,-2]],fit:[[-6,0,0],[6,0,18]]}},
 ice(r,h){return{faces:[...lathe([[0,-h],[r/2,-h/2],[r,0]],YE),...lathe(bow(r,0,0,90),OR)]}},
 tent(r,w,h){return{faces:[...lathe([[r,0],[r,w]],YE),...lathe([[r,w],[r/2,w+h/2],[0,w+h]],OR)]}},
 tank(r,h){const f=([x,y,z])=>[z,x,y];return{faces:[...lathe(bow(r,-h/2,-90,0),OR,{f}),...lathe([[r,-h/2],[r,0],[r,h/2]],YE,{f}),...lathe(bow(r,h/2,0,90),OR,{f})]}},
 cut(r,h){return{faces:[...lathe([[r,0],[r,h/2],[r,h]],BL,{o:.3}),cap(r,h,true,BL,{o:.3}),...lathe([[r*.99,0],[r*.5,h/2],[0,h]],OR)],lines:[edge(r,0),edge(r,h)]}},
 // tower or tree of height h seen from a point at distance d on the ground
 tower(h,d){const w=h*.09,F=[],box=(x,y,a,b,z,t,c)=>[[[x-a,y-b,z],[x+a,y-b,z],[x+a,y-b,t],[x-a,y-b,t]],[[x+a,y+b,z],[x-a,y+b,z],[x-a,y+b,t],[x+a,y+b,t]],[[x+a,y-b,z],[x+a,y+b,z],[x+a,y+b,t],[x+a,y-b,t]],[[x-a,y+b,z],[x-a,y-b,z],[x-a,y-b,t],[x-a,y+b,t]],[[x-a,y-b,t],[x+a,y-b,t],[x+a,y+b,t],[x-a,y+b,t]]].forEach(p=>F.push({p,c,cull:true})),x=d/2,g=h*.5;
  F.push({p:[[-x-g*.5,-g,0],[x+g*.5,-g,0],[x+g*.5,g,0],[-x-g*.5,g,0]],c:'#c9dcc0',b:'#c9dcc0',z:-1e4,w:1});box(x,0,w,w,0,h*.45,'#a9714b');F.push(...lathe([[h*.2,h*.35],[0,h]],'#719a76',{x}));F.push({p:[[-x,0,0],[x,0,0],[x,0,h]],c:YE,b:YE,o:.5,z:1e4});
  return{faces:F,lines:[{p:[[-x,0,0],[x,0,0],[x,0,h],[-x,0,0]],w:3}],dots:[[-x,0,0]],text:[[[0,0,0],`${d} m`,0,18],[[x,0,h/2],`${h} m`,30,0]]}}
};
const off={};let hinted=0;
function mount(el){el.dataset.on=1;const d=JSON.parse(el.dataset.s),box=el.firstElementChild,s=SC[d.a[0]](...d.a.slice(1)),v=off[el.dataset.k]??=[0,0];let raf=0,anim=0;
 const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(const p of [...s.faces.filter(f=>f.o!==0).flatMap(f=>f.p),...(s.fit||[])])for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],p[i]);hi[i]=Math.max(hi[i],p[i])}
 const c=lo.map((a,i)=>(a+hi[i])/2),wide=Math.hypot(hi[0]-lo[0],hi[1]-lo[1]),tall=hi[2]-lo[2],pad=s.text?.length?56:28;
 const draw=()=>{raf=0;const yaw=(d.yaw+v[0])*rad,pit=Math.max(-10,Math.min(90,d.pitch+v[1]))*rad,cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit),k=Math.min((W-pad-(s.text?.length?24:0))/wide,(H-pad)/(tall*cp+wide*Math.abs(sp)));
  const at=([x,y,z])=>{x-=c[0];y-=c[1];z-=c[2];const a=x*cy-y*sy,b=x*sy+y*cy;return[W/2+a*k,H/2-(z*cp+b*sp)*k,z*sp-b*cp]},f=n=>n.toFixed(1),path=q=>q.map((a,i)=>(i?'L':'M')+f(a[0])+' '+f(a[1])).join(''),out=[];
  for(const g of s.faces){if(g.o===0)continue;const q=g.p.map(at),n=q.length;let ar=0,nx=0,ny=0,nz=0;
   for(let i=0;i<n;i++){const a=g.p[i],b=g.p[(i+1)%n],A=q[i],B=q[(i+1)%n];nx+=(a[1]-b[1])*(a[2]+b[2]);ny+=(a[2]-b[2])*(a[0]+b[0]);nz+=(a[0]-b[0])*(a[1]+b[1]);ar+=A[0]*B[1]-B[0]*A[1]}
   const front=ar<0;if(g.cull&&ar>-.01)continue;const M=Math.hypot(nx,ny,nz)||1,li=(nx*(-.45*cy-.55*sy)+ny*(.45*sy-.55*cy)+nz*.7)/M*(front?1:-1),sh=Math.max(0,Math.min(.42,.3-li*.36)),P=path(q)+'Z',o=g.o??1;
   out.push([q.reduce((t,a)=>t+a[2],0)/n+(g.z||0),`<path d="${P}" fill="${!front&&g.b||g.c}" stroke="${g.w===0?'none':g.s||'#5b3a12'}" stroke-width="${g.w??1.6}" stroke-linejoin="round" opacity="${o}"/><path d="${P}" fill="#1a1030" opacity="${(sh*o).toFixed(3)}"/>`])}
  out.sort((a,b)=>a[0]-b[0]);
  const ln=(s.lines||[]).map(l=>{const P=path(l.p.map(at)),w=l.w||4;return(l.thin?'':`<path d="${P}" fill="none" stroke="#fff" stroke-width="${w+3}" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`)+`<path d="${P}" fill="none" stroke="${l.c||'#a5423f'}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`}),dots=(s.dots||[]).map(p=>{const q=at(p);return`<circle cx="${f(q[0])}" cy="${f(q[1])}" r="7" fill="#a5423f" stroke="#fff" stroke-width="2.5"/>`}),tx=(s.text||[]).map(([p,w,x=0,y=0])=>{const q=at(p);return`<text x="${f(q[0]+x)}" y="${f(q[1]+y)}" text-anchor="middle" dominant-baseline="central">${w}</text>`});
  box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${out.map(x=>x[1]).join('')}${ln.join('')}${dots.join('')}${tx.join('')}</svg>`};
 const turn=(a,b)=>{cancelAnimationFrame(anim);hinted=1;v[0]+=a;v[1]=Math.max(-10,Math.min(90,d.pitch+v[1]+b))-d.pitch;el.querySelectorAll('[data-w]').forEach(b=>b.setAttribute('aria-pressed',false));el.querySelector('small')?.remove();raf||=requestAnimationFrame(draw)};
 let last=null;box.onpointerdown=e=>{last=[e.clientX,e.clientY];box.setPointerCapture(e.pointerId)};
 box.onpointermove=e=>{if(!last)return;turn((e.clientX-last[0])*.5,e.pointerType==='touch'?0:(e.clientY-last[1])*.4);last=[e.clientX,e.clientY]};box.onpointerup=box.onpointercancel=()=>{last=null};
 box.onkeydown=e=>{const t={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];if(t){e.preventDefault();turn(...t)}};
 el.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const g=JSON.parse(b.dataset.w),a=[...v],t=[g[0]-d.yaw,g[1]-d.pitch];a[0]=((a[0]-t[0]+180)%360+360)%360-180+t[0];cancelAnimationFrame(anim);el.querySelectorAll('[data-w]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const go=u=>{const w=u*u*(3-2*u);v[0]=a[0]+(t[0]-a[0])*w;v[1]=a[1]+(t[1]-a[1])*w;draw()};if(matchMedia('(prefers-reduced-motion: reduce)').matches)return go(1);const t0=performance.now(),f=t=>{const u=Math.min(1,Math.max(0,(t-t0)/600));go(u);if(u<1)anim=requestAnimationFrame(f)};anim=requestAnimationFrame(f)});
 if(hinted)el.querySelector('small')?.remove();draw()}
const scan=()=>{const now=new Set();document.querySelectorAll('.s3').forEach(e=>{now.add(e.dataset.k);if(!e.dataset.on)mount(e)});for(const k in off)if(!now.has(k))delete off[k]};
if(typeof MutationObserver!=='undefined')new MutationObserver(scan).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
const VIEWS=[['Front',[0,0]],['Top',[0,90]],['Right side',[-90,0]],['Corner',[-35,28]]];
return(label,a,o={})=>`<div class="s3" data-k="${label}" data-s='${JSON.stringify({a,yaw:o.yaw??-35,pitch:o.pitch??24})}'><div tabindex="0" role="img" aria-label="${label}. Turn it by dragging or with the arrow keys."></div>${o.views?`<div class="row">${VIEWS.map(([n,g])=>`<button type="button" class="b" data-w="${JSON.stringify(g)}" aria-pressed="false">${n}</button>`).join('')}</div>`:''}<small>Drag to turn it.</small></div>`})();
