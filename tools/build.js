// Reads site.json (name, address, repository, UPI ID) and writes it into every page: titles, descriptions,
// sharing tags, text for search engines, sitemap.xml, robots.txt, 404.html and CNAME. Run: node tools/build.js
const fs=require('fs'),vm=require('vm'),path=require('path'),ROOT=path.join(__dirname,'..')+'/',R=ROOT+'maths/';
const S=JSON.parse(fs.readFileSync(ROOT+'site.json','utf8')),OLD=JSON.parse(fs.readFileSync(ROOT+'tools/applied.json','utf8')),SITE=S.address,NAME=S.name;if(!SITE.endsWith('/'))throw Error('The address must end with /');
const BASE=SITE+'maths/';
// "Classes 1 and 6 to 10": the classes that are there now
const CL=vm.runInNewContext(fs.readFileSync(R+'data.js','utf8')+';CLASSES'),run=[];for(const c of CL){const l=run.at(-1);if(l&&l[1]===c-1)l[1]=c;else run.push([c,c])}
S.span='Classes '+run.map(([a,b])=>a===b?a:b===a+1?`${a} and ${b}`:`${a} to ${b}`).join(', ').replace(/, ([^,]*)$/,' and $1');
// a new name, repository or address: replace the old one everywhere (tools/applied.json remembers what the pages have now)
const html=s=>s.replace(/&/g,'&amp;');
for(const f of['README.md','maths/index.html','maths/support.html'])if(OLD.span&&OLD.span!==S.span)fs.writeFileSync(ROOT+f,fs.readFileSync(ROOT+f,'utf8').replaceAll(OLD.span,S.span));
for(const d of[ROOT,R])for(const f of fs.readdirSync(d))if(/\.(html|js|md)$|^LICENSE$/.test(f)){const p=d+f,t=fs.readFileSync(p,'utf8');let n=t;for(const k of['repo','address','name'])if(S[k]!==OLD[k])n=n.replaceAll(html(OLD[k]),()=>html(S[k])).replaceAll(OLD[k],()=>S[k]);if(n!==t)fs.writeFileSync(p,n)}
const DATA=vm.runInNewContext(fs.readFileSync(R+'data.js','utf8')+';DATA'),LINES={};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'),n=DATA.length,les=DATA.reduce((a,r)=>a+r[7].length,0);
const P={'index.html':[''+NAME+': free maths lessons for '+S.span,`Free interactive maths for ${S.span}: ${n} chapters and ${les} lessons. Guess first, play with the idea, see it solved step by step, then practise.`],
'path.html':['Maths learning path from the basics to exams | '+NAME,'Six lines from easy to advanced maths: numbers, fractions, algebra, shapes, measuring and data. A short check finds your first lesson.'],
'exams.html':['Maths for competitive exams: practice and timed tests | '+NAME,'Free maths practice for exams such as NMMS, Sainik School, SSC CGL and railway jobs. Quick methods, explained mistakes and timed tests.'],
'practise.html':['Practise maths: puzzles, flashcards, worksheets | '+NAME,'Hard puzzles, real uses of maths, flashcards, worksheets with answers and timed tests. Free, no sign-up.'],
'guide.html':['Maths guide for parents and teachers | '+NAME,'Help a child with maths in ten minutes a day, or plan a 40 minute lesson. New questions with answers for every chapter.'],
'applied.html':['Where maths is used in real life | '+NAME,'Real uses of school maths, each with its source and a question to solve, for every chapter of Classes 6 to 10.'],
'cards.html':['Maths flashcards for Classes 6 to 10 | '+NAME,'Free maths flashcards for every chapter of Classes 6 to 10, on the site or as Anki decks.'],
'challenge.html':['Class challenge: hard maths puzzles | '+NAME,'Hard maths puzzles with hints and full solutions, and a race against your best time, for Classes 6 to 10.'],
'sheet.html':['Maths worksheets with answers | '+NAME,'Make a new maths worksheet with an answer key for any chapter. Print it for free.'],
'support.html':['Support '+NAME,'Every lesson is free and stays free. You can share the site, or give something back with UPI.']};
const list={};
for(const [k,,c,no,name,topic,,ls] of DATA){P[k+'.html']=[`${name}, Class ${c} maths | ${NAME}`,`${name}, Class ${c} ${no}: ${ls.map(l=>l[1]).join(', ')}. Free lessons with games, solved examples and practice.`];
 list[k+'.html']=`<h1>${esc(name)}</h1><p>Class ${c}, ${no}. Free lessons with games, solved examples and practice.</p><ol>${ls.map((l,i)=>`<li><a href="${k}.html#${i+1}">${esc(l[1])}</a></li>`).join('')}</ol>`}
const cut=s=>s.length<=160?s:s.slice(0,157).replace(/[ ,.:]+\S*$/,'')+'…';
for(const f in P){let h=fs.readFileSync(R+f,'utf8');const[t,d0]=P[f],d=cut(d0),url=BASE+(f==='index.html'?'':f),r=DATA.find(r=>r[0]+'.html'===f);
 const ld=f==='index.html'?{'@context':'https://schema.org','@type':'WebSite',name:NAME,url,description:d,inLanguage:'en',isAccessibleForFree:true}:r?{'@context':'https://schema.org','@type':'LearningResource',name:r[4],url,description:d,inLanguage:'en',isAccessibleForFree:true,educationalLevel:'Class '+r[2],learningResourceType:'Interactive lesson',teaches:r[7].map(l=>l[1]),isPartOf:{'@type':'WebSite',name:NAME,url:BASE}}:null;
 h=h.replace(/\n?<!--seo-->[\s\S]*?<!--\/seo-->/,'').replace(/<meta name="(claude:search|description)"[^>]*>\n?/g,'').replace(/<title>[\s\S]*?<\/title>/,()=>`<title>${esc(t)}</title>
<!--seo--><meta name="description" content="${esc(d)}"><link rel="canonical" href="${url}"><link rel="icon" href="icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="icon-180.png"><meta name="theme-color" content="#24403a">
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(NAME)}"><meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(d)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${BASE}share.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(NAME)}: maths, one stop at a time"><meta name="twitter:card" content="summary_large_image">${ld?`
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>`:''}<!--/seo-->`);
 // text for search engines and slow phones; the scripts replace it
 if(list[f]){const m=h.match(/<main id="app">[\s\S]*?<\/main>/);if(!m)throw Error(f);h=h.replace(m[0],()=>`<main id="app">${list[f]}</main>`)}
 if(f==='index.html'){const x=/<div id="list">[\s\S]*?<\/div>(?=<button id="more")/;if(!x.test(h))throw Error('list');h=h.replace(x,()=>`<div id="list">${DATA.map(r=>`<a class="les" href="${r[0]}.html">${esc(r[4])}, Class ${r[2]}</a>`).join('')}</div>`)}
 fs.writeFileSync(R+f,h)}
fs.writeFileSync(ROOT+'sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(P).map(f=>`<url><loc>${BASE}${f==='index.html'?'':f}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(ROOT+'robots.txt',`User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
const u=new URL(SITE),top=(t,x='')=>`<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${x}\n<title>${esc(t)}</title><link rel="stylesheet" href="${u.pathname}maths/lesson.css"></head>`;
fs.writeFileSync(ROOT+'404.html',top('Page not found | '+NAME,'<meta name="robots" content="noindex">')+`<body class="wide"><main><h1>This page doesn’t exist</h1><p>The link may be old. All lessons are on the home page.</p><p><a class="b" href="${u.pathname}">Go to the home page</a></p></main></body></html>\n`);
// one subject so far, so the front door leads straight to maths; with a second subject this becomes a page to choose from
fs.writeFileSync(ROOT+'index.html',top(NAME,`<meta http-equiv="refresh" content="0;url=maths/"><link rel="canonical" href="${BASE}">`).replace(`${u.pathname}maths/lesson.css`,'maths/lesson.css')+`<body class="wide"><main><h1>${esc(NAME)}</h1><p><a class="b" href="maths/index.html">Open the maths lessons</a></p></main></body></html>\n`);
if(u.hostname.endsWith('github.io'))fs.rmSync(ROOT+'CNAME',{force:true});else fs.writeFileSync(ROOT+'CNAME',u.hostname+'\n');
fs.writeFileSync(ROOT+'tools/applied.json',JSON.stringify(S,null,2)+'\n');
if(S.upi!==OLD.upi||S.name!==OLD.name)console.log('Now run: python3 tools/support.py, then this file again');
console.log(Object.keys(P).length,'pages');
