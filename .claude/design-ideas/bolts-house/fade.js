const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:900},deviceScaleFactor:2});p.on('pageerror',e=>console.log(e.message));
const boltjs=fs.readFileSync('bolt.js','utf8'),con=fs.readFileSync('concepts.js','utf8');
await p.setContent(`<link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;600&display=swap"><style>body{margin:0;background:#fffaf0;font-family:Lexend,sans-serif;color:#211f1b;--bInk:#4a2a17;--bLit:#f47b20;--bShade:#d65f12;--bHi:#ffad66;--bFace:#fff2de;--bFaceShade:#efd9b8}h2{font-size:19px;margin:18px 16px 2px;font-weight:600}h2 b{display:inline-block;background:#4a2a17;color:#fffaf0;border-radius:99px;width:28px;line-height:28px;text-align:center;margin-right:8px;font-size:16px}p{margin:0 16px 8px;font-size:14px;color:#4c463d}svg{display:block}</style><div id=o></div>`);
await p.addScriptTag({content:boltjs});await p.addScriptTag({content:con});
await p.evaluate(()=>{const R=['luna','stretch','boom','finn'],S={luna:.6,stretch:.49,boom:.64,finn:.56},X=[52,147,243,338];let u=0;
 const defs=`<defs>
 <filter id="A" x="-40%" y="-40%" width="180%" height="180%"><feColorMatrix values="0 0 0 0 .62  0 0 0 0 .74  0 0 0 0 .77  0 0 0 6 0"/></filter>
 <filter id="B" x="-40%" y="-40%" width="180%" height="180%"><feMorphology operator="dilate" radius="9"/><feGaussianBlur stdDeviation="11"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 22 -11"/><feComponentTransfer><feFuncA type="linear" slope=".2"/></feComponentTransfer></filter>
 <filter id="C" x="-60%" y="-60%" width="220%" height="220%"><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 6 0"/><feGaussianBlur stdDeviation="11"/><feComponentTransfer><feFuncA type="linear" slope=".34"/></feComponentTransfer></filter></defs>`;
 const cell=(x,id,f,lit)=>{const c='k'+(++u),d=`M${x-42} 118V48Q${x-42} 16 ${x} 16T${x+42} 48V118z`;return `<clipPath id="${c}"><path d="${d}"/></clipPath><path d="${d}" fill="${lit?'#f2c98c':'#143139'}"/><g clip-path="url(#${c})"><g ${f?`filter="url(#${f})"`:''}>${CONCEPTS.robot(id,x+(id==='finn'?2:0),117,S[id])}</g></g>`};
 const row=cells=>`<svg width="390" height="140" viewBox="0 0 390 140">${defs}<path d="M0 0H390V140H0z" fill="#1f4a55"/>${cells}<path d="M0 118H390V126H0z" fill="#b06a3a"/><path d="M0 126H390V131H0z" fill="#8a4a24"/></svg>`;
 const line=(f,lit)=>row(R.map((id,i)=>cell(X[i],id,f,lit)).join(''));
 o.innerHTML=`<h2>The robots</h2><p>Luna, Stretch, Boom and Finn, after they are built</p>${line('',1)}
 <h2><b>A</b>Clear shadow</h2><p>The exact shape. Easy to guess.</p>${line('A')}
 <h2><b>B</b>Faded shape</h2><p>Only the size and a rough outline.</p>${line('B')}
 <h2><b>C</b>Fog</h2><p>Something is there, but no edges at all.</p>${line('C')}
 <h2>When a student builds one</h2><p>Faded, then its shadow, then the real robot</p>${row(cell(X[0]+14,'luna','B')+cell(195,'luna','A')+cell(X[3]-14,'luna','',1)+'<path d="M121 66l12 10-12 10M257 66l12 10-12 10" fill="none" stroke="#ffcf4a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>')}<div style="height:16px"></div>`});
await p.waitForTimeout(500);await p.screenshot({path:'fade.png',fullPage:true});await b.close()})()
