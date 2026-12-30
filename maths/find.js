/* Lesson search: every word typed must match; plain topic counts most, small typing mistakes are forgiven. */
const plain=s=>s.toLowerCase().replace(/²/g,'2').replace(/[’']/g,'').replace(/[^a-z0-9√°]+/g,' ').trim();
const alias={math:'',maths:'',lesson:'',chapter:'',the:'',of:'',and:'',a:'',an:'',in:'',on:'',to:'',for:'',how:'',find:'',gcf:'hcf',pi:'circle',pythagorean:'pythagoras',thales:'proportionality',percent:'percent',percents:'percent',mensuration:'mensuration',averages:'average',avg:'average',probablity:'probability',bodmas:'bodmas',pemdas:'bodmas',trigo:'trigonometry',trig:'trigonometry',eqn:'equation',simultaneous:'simultaneous',indices:'exponents',surds:'irrational'};
// extra words for single lessons, by chapter file and lesson number
const also={};for(const k of ['c6-patterns#5','c6-area#3','c7-decimals-2#2','c7-letters#1','c7-averages#1','c7-averages#3','c8-data#2','c9-data#1','c9-sequences#3','c9-solids#3','c10-ap#3','c10-statistics#1','c10-solids#3'])also[k]='cricket';
for(const k of ['c10-trig-uses#1','c10-trig-uses#3','c10-triangles#4'])also[k]='height tower building tree';
const near=(a,b)=>{ // one letter wrong, missing, extra or swapped
 if(Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;let x=a.length,y=b.length;while(x>i&&y>i&&a[x-1]===b[y-1]){x--;y--}
 return x-i<=1&&y-i<=1||x-i===2&&y-i===2&&a[i]===b[i+1]&&a[i+1]===b[i]};
const stem=w=>w.length>4?w.replace(/(ies|es|s)$/,m=>m==='ies'?'y':''):w;
const hit=(w,words)=>{let r=0;for(const x of words){if(x===w||stem(x)===stem(w))return 3;if(w.length>1&&x.startsWith(stem(w)))r=Math.max(r,2);else if(w.length>4&&near(stem(w),stem(x)))r=Math.max(r,1)}return r};
// each lesson: {c class, t topic group, d difficulty, name, title, chapter, keys}
function findLessons(all,q,f){
 let cls=f.c;let text=plain(q).replace(/\b(?:class|grade|std|standard) ?(1[0-2]|[1-9])(?:st|nd|rd|th)?\b/g,(m,n)=>{cls=cls||+n;return ' '});let level=f.d;
 text=text.replace(/\b(easy|medium|hard)\b/g,(m,d)=>{level=level||d[0].toUpperCase();return ' '});
 const words=text.split(' ').map(w=>w in alias?alias[w]:w).filter(Boolean);
 const run=all_=>{const out=[];
 all.forEach((l,i)=>{if(cls&&l.c!==cls||f.t&&l.t!==f.t||level&&l.d!==level)return;let s=0;
  l.w??=[plain(l.name).split(' '),plain(l.chapter+' '+l.title).split(' '),plain(l.keys+' '+l.t+' '+(also[l.k+'#'+(l.i+1)]||'')).split(' ')];
  for(const w of words){const a=hit(w,l.w[0])*4,b=hit(w,l.w[1])*2,c=hit(w,l.w[2]);if(!(a+b+c)&&all_)return;s+=a+b+c}
  if(s||!words.length)out.push([s,i,l])});
 return out.sort((a,b)=>b[0]-a[0]||a[1]-b[1]).map(x=>x[2])};
 const r=run(true);if(r.length||words.length<2)return r;const c=run(false).slice(0,12);c.close=true;return c} // no lesson has every word: show the closest
