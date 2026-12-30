// Adds the classes in tools/catalog/*.json to maths/data.js and writes their chapter pages. Then run: node tools/build.js
// A catalog row: [file, chapter number, chapter, topic, search words, [[difficulty, plain topic, title?], ...], [[lessons it builds on], ...]?]
const fs=require('fs'),vm=require('vm'),path=require('path'),R=path.join(__dirname,'..','maths')+'/',CD=__dirname+'/catalog/';
const src=fs.readFileSync(R+'data.js','utf8'),i=src.indexOf('const DATA='),old=vm.runInNewContext(src+';DATA'),cat={};
for(const f of fs.readdirSync(CD))cat[+f.match(/\d+/)[0]]=JSON.parse(fs.readFileSync(CD+f,'utf8'));
const J=o=>JSON.stringify(o).replace(/<\//g,'<\\/'),rows=old.filter(r=>!cat[r[2]]);
for(const c in cat)for(const [k,no,name,topic,words,ls] of cat[c])rows.push([k,k,+c,'chapter '+no,name,topic,words,ls.map(l=>[l[0],l[1],l[2]||l[1]])]);
rows.sort((a,b)=>a[2]-b[2]); // the sort keeps the book order inside a class
fs.writeFileSync(R+'data.js',src.slice(0,i)+'const DATA='+J(rows).replace(/\],\["([\w-]+)","\1",/g,'],\n["$1","$1",')+';\nconst CLASSES=[...new Set(DATA.map(r=>r[2]))];\n');
const LINES=vm.runInNewContext(src+';LINES'),by=Object.fromEntries(rows.map(r=>[r[0],r]));
const FONT='<link href="https://fonts.googleapis.com/css2?family=Anek+Latin:wght@400;500;600;700;800&display=swap" rel="stylesheet">\n<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap" rel="stylesheet">\n<link rel="stylesheet" href="lesson.css">';
for(const c in cat)cat[c].forEach(([k,no,name,topic,,ls,base],n)=>{const L=LINES.find(l=>l[2].includes(topic));if(!L)throw Error(k+' '+topic);
 const kid=c<6,near=r=>r&&[r[0],r[4]],seq=rows.filter(r=>r[2]===+c),at=seq.findIndex(r=>r[0]===k),I={c:+c,n:'chapter '+no,name,l:ls.map(l=>l.slice(0,2))};
 if(kid){const a=rows.indexOf(by[k]);I.k=[near(rows[a-1]),near(rows[a+1])]}
 else{const q=rows.filter(r=>L[2].includes(r[5])&&r[2]>2),j=q.indexOf(by[k]),st=r=>r?[r[0],r[4],r[1],r[2]]:0;I.p=[L[0],L[1],j+1,q.length,st(q[j-1]),st(q[j+1])];
  I.b=ls.map((l,i)=>(base?.[i]||[]).map(x=>{const[f,m]=x.split('#'),r=by[f];if(!r||!r[7][m-1])throw Error(k+' builds on '+x);return[x,r[7][m-1][1],r[1],...(r[2]!==+c?[r[2]]:[])]}))}
 const js=fs.readFileSync(R+k+'.js','utf8');
 fs.writeFileSync(R+k+'.html',`<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>x</title>\n${FONT}</head><body data-t="${L[0]}">\n<header><div id="bar"></div></header><div id="head"></div><main id="app"></main>\n<script>const INFO=${J(I)}</script>\n${['tara','engine','kit',...(kid?['kids','kids-play']:[]),...(js.includes('S3(')?['solid']:[]),...(kid?[]:['applied']),k].map(s=>`<script src="${s}.js"></script>`).join('')}</body></html>\n`)});
// the place on the learning path changes when classes are added, so write it into the older chapter pages too
for(const r of rows)if(!cat[r[2]]){const f=R+r[0]+'.html',h=fs.readFileSync(f,'utf8'),n=h.replace(/const INFO=(\{.*\})<\/script>/,(m,j)=>{const I=JSON.parse(j),L=LINES.find(l=>l[2].includes(r[5])),q=rows.filter(x=>x[2]>2&&L[2].includes(x[5])),i=q.indexOf(r),st=x=>x?[x[0],x[4],x[1],x[2]]:0;I.p=[L[0],L[1],i+1,q.length,st(q[i-1]),st(q[i+1])];return`const INFO=${J(I)}</script>`});if(n!==h)fs.writeFileSync(f,n)}
console.log(rows.length,'chapters',rows.reduce((a,r)=>a+r[7].length,0),'lessons');
