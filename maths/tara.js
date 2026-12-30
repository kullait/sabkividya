// Tara, drawn in code: face("happy"), face("think") or face("wow")
function face(m){const eye=x=>m==='happy'?`<path d="M${x-10} 86q10-14 20 0" fill="none" stroke="#332b38" stroke-width="4" stroke-linecap="round"/>`:
 `<ellipse cx="${x}" cy="84" rx="10" ry="${m==='wow'?15:13}" fill="#fff"/><ellipse cx="${x+(m==='think'?2:0)}" cy="${m==='think'?81:85}" rx="7.5" ry="${m==='wow'?11:10}" fill="#6b5872"/><ellipse cx="${x+(m==='think'?2:0)}" cy="${m==='think'?80:84}" rx="4" ry="6" fill="#332b38"/><circle cx="${x+3}" cy="78" r="3.2" fill="#fff"/><circle cx="${x-3}" cy="90" r="1.8" fill="#fff"/><path d="M${x-11} 76q11-10 22 0" fill="none" stroke="#332b38" stroke-width="3.5" stroke-linecap="round"/>`;
 const mouth={happy:'<path d="M70 106q10 14 20 0z" fill="#a8324a"/>',think:'<path d="M74 108q6 4 12 0" fill="none" stroke="#8a3a3a" stroke-width="3" stroke-linecap="round"/>',wow:'<ellipse cx="80" cy="110" rx="5" ry="7" fill="#a8324a"/>'}[m];
 return `<svg viewBox="0 0 160 180" role="img" aria-label="Tara, a schoolgirl, looking ${{happy:'happy',think:'curious',wow:'amazed'}[m]}">
 <path d="M34 78C20 18 140 18 126 78c4 30 10 52 2 72H32c-8-20-2-42 2-72z" fill="#3a3340"/>
 <path d="M28 180c2-34 22-42 52-42s50 8 52 42z" fill="#fff"/><path d="M58 138l22 26 22-26 8 5-30 37-30-37z" fill="#3f6b5c"/><path d="M80 160l-9 20h18z" fill="#c0605f"/>
 <path d="M70 120h20v20q-10 10-20 0z" fill="#d99468"/>
 <path d="M42 72c0-30 76-30 76 0 2 30-16 54-38 54S40 102 42 72z" fill="#f0b48a"/>
 <ellipse cx="52" cy="101" rx="7" ry="4" fill="#ee8274" opacity=".6"/><ellipse cx="108" cy="101" rx="7" ry="4" fill="#ee8274" opacity=".6"/>
 ${eye(63)}${eye(97)}<path d="M79 97l3 3" stroke="#c27a52" stroke-width="2.5" stroke-linecap="round"/>${mouth}
 <path d="M36 82C30 24 130 24 124 82c-5-12-10-20-16-26 0 8-2 12-4 15-4-8-9-14-14-18 0 8-3 14-6 18-5-7-9-12-12-17-4 9-10 15-17 18 1-5 1-8 0-11-9 6-15 12-19 21z" fill="#4b4152"/>
 <path d="M54 44q22-14 46-4" fill="none" stroke="#8d8094" stroke-width="4" stroke-linecap="round"/>
 <path d="M112 38l12-9 1 15 12 6-14 5-4 13-7-12-14-2 10-9z" fill="#ebc866"/></svg>`}
