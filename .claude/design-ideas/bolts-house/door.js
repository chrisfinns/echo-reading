const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const b=await chromium.launch(),day=new Date().toLocaleDateString('en-CA'),src=fs.readFileSync(__dirname+'/concepts.js','utf8');
await Promise.all([['a',390,844,85],['b',390,844,1320],['c',390,844,24000],['d',360,640,85],['e',360,640,24000],['f',320,568,1320],['g',1280,800,1320]].map(async([n,w,h,pts])=>{
 const c=await b.newContext({viewport:{width:w,height:h}}),p=await c.newPage();p.on('pageerror',e=>console.log(n,'ERR',e.message));
 const td=pts>200?240:85,k={'echo.v3.s':{who:'Leo',players:['Leo']},'echo.v3.p.Leo':{pts,takes:9,best:{'u2-3':95},days:{[day]:td},at:'u2-3'}};
 await p.addInitScript(k=>{window.__asrStub=()=>'x';for(const i in k)localStorage[i]=JSON.stringify(k[i])},k);
 await p.goto('http://localhost:8123/index.html?preview=1');await p.waitForTimeout(1300);
 const r=await p.evaluate(s=>{const e=document.createElement('script');e.textContent=s;document.head.append(e);
  const sky=document.querySelector('#home .sky'),hill=document.querySelector('#home .hill'),bb=document.querySelector('#hbolt'),k=innerHeight<600?.62:innerHeight<760?.8:1;
  /* one drawing, hung from the crest. 0,0 = the crest, in the middle */
  const d=document.createElement('div');d.id='hs';d.style.cssText='position:absolute;left:50%;bottom:0;width:0;height:0;z-index:2';
  const X=CONCEPTS.hill(1),from=X.indexOf('<path d="M134 274'),door=X.slice(from,X.indexOf('<g style="--bShadow'));
  d.innerHTML=`<svg width="1" height="1" style="overflow:visible;position:absolute;left:0;top:0"><g transform="scale(${k}) translate(-195 -222)"><ellipse cx="262" cy="253" rx="92" ry="8" fill="#1f34a3"/><g transform="translate(274 252)">${CONCEPTS.building(1,false)}</g><g id="dr" transform="translate(0 -8)"><ellipse cx="160" cy="274" rx="44" ry="5" fill="#1f34a3"/>${door}</g></g></svg>`;
  sky.append(d);bb.style.transform=`translate(${-105*k}px,12px) scale(.82)`;bb.style.transformOrigin='50% 100%';
  const q=x=>x.getBoundingClientRect(),dr=q(document.querySelector('#dr')),pn=q(document.querySelector('#home h1')),cr=q(hill).top;
  return{crest:Math.round(cr),doorBottomBelowCrest:Math.round(dr.bottom-cr),numberTopBelowCrest:Math.round(pn.top-cr),gap:Math.round(pn.top-dr.bottom),houseRight:Math.round(innerWidth-q(d.firstChild.firstChild).right),doorW:Math.round(dr.width)}},src);
 console.log(n,w+'x'+h,pts,JSON.stringify(r));await p.screenshot({path:__dirname+'/door-'+n+'.png'});await c.close()}));
await b.close()})().catch(e=>{console.log(e.message);process.exit(1)})
