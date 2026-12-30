/* node check.js : every card, at every size, light, dark and reduced motion */
const {chromium}=require('playwright'),D=__dirname+'/',L=D+'../lk/';
(async()=>{const b=await chromium.launch();let bad=0,n=0;const say=(...a)=>{bad++;console.log(...a)};
for(const [w,h,dark,rm] of [[390,844],[360,640],[320,568],[390,844,1],[320,568,1],[360,640,0,1],[1280,800]]){
 const c=await b.newContext({viewport:{width:w,height:h},colorScheme:dark?'dark':'light',reducedMotion:rm?'reduce':'no-preference',hasTouch:true}),p=await c.newPage(),name=`${w}x${h}${dark?' dark':''}${rm?' calm':''}`;p.on('pageerror',e=>say(name,'ERR',e.message));
 const url='file://'+D+'mock.html';
 const audit=where=>p.evaluate(({where})=>{const o=[],W=innerWidth,Hh=innerHeight;if(document.documentElement.scrollWidth>W)o.push('sideways');const on=document.body.classList.contains('athome'),root=document.querySelector(on?'body':'#in');
  if(on&&document.documentElement.scrollHeight>Hh+1)o.push('home scrolls '+document.documentElement.scrollHeight);
  const els=[...root.querySelectorAll('h1,h2,p,b,.ko,.cost,button,.have,.pn,.td')].filter(e=>e.getClientRects().length);
  for(const e of els){const r=e.getBoundingClientRect();if(r.left<-1||r.right>W+1||r.top<-1||r.bottom>Hh+1)o.push('off screen '+e.className+' '+e.textContent.trim().slice(0,20));if(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline'&&!e.matches('.hs,.bb'))o.push('cut '+e.className+' '+e.textContent.trim().slice(0,20));
   if(e.matches('.ko')&&parseFloat(getComputedStyle(e).fontSize)<(e.closest('button')?16:14))o.push('small ko '+e.textContent)}
  const bs=els.filter(e=>e.matches('button,.have,.now,.q,.need'));for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){const A=bs[i].getBoundingClientRect(),B=bs[j].getBoundingClientRect();if(!bs[i].contains(bs[j])&&!bs[j].contains(bs[i])&&Math.min(A.right,B.right)-Math.max(A.left,B.left)>1&&Math.min(A.bottom,B.bottom)-Math.max(A.top,B.top)>1&&!(bs[i].matches('.q')&&bs[j].matches('.x')))o.push('overlap '+bs[i].className+' / '+bs[j].className)}
  for(const e of els.filter(e=>e.matches('button'))){const r=e.getBoundingClientRect();if(r.height<(e.matches('.main,.race')?64:44))o.push('short button '+e.className+' '+r.height)}
  const pn=document.querySelector('#panel').getBoundingClientRect(),sv=document.querySelector('#stage>svg');if(!on){const s=new DOMMatrix(getComputedStyle(sv).transform).a;o.scale=s;if(520*s<150)o.push('picture tiny '+s)}return o},{where});
 const rep=async where=>{n++;for(const x of await audit(where))say(name,where,x)};
 await p.goto(url);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);await rep('home');await p.screenshot({path:`${L}h-${name}.png`});
 const info=await p.evaluate(()=>({items:HOUSE.ITEMS,rooms:HOUSE.ROOMS}));
 /* all rooms open, everything still hidden, plenty or no points */
 for(const rich of [1,0]) for(const r of info.rooms){
  await p.evaluate(({r,rich})=>{MOCK.S.own.length=0;MOCK.S.met=false;MOCK.S.rooms=HOUSE.ROOMS.map(x=>x.id);MOCK.S.pts=4500+(rich?5000:30);history.replaceState(null,'','#'+r);dispatchEvent(new PopStateEvent('popstate'))},{r:r.id,rich});await p.waitForTimeout(350);await rep('room '+r.id);
  if(rich){const t=await p.evaluate(()=>[...document.querySelectorAll('#stage [data-item]')].map(g=>{const q=g.querySelector('rect').getBoundingClientRect();let hit=0,all=0;for(let i=1;i<20;i++)for(let j=1;j<20;j++){const x=q.left+q.width*i/20,y=q.top+q.height*j/20,e=document.elementFromPoint(x,y);all++;if(e&&e.closest('[data-item]')===g)hit++}return [g.dataset.item,Math.round(q.width),Math.round(q.height),Math.round(100*hit/all)]}));
   for(const [id,a,bb,f] of t)if(a<48||bb<44||f<55)say(name,'target',id,a+'x'+bb,f+'% free')}
  for(const i of info.items.filter(i=>i.room===r.id)){
   await p.evaluate(id=>document.querySelector(`#stage [data-item="${id}"]`).dispatchEvent(new MouseEvent('click',{bubbles:true})),i.id);await p.waitForTimeout(rm?30:400);await rep((rich?'mystery ':'not enough ')+i.id);
   const leak=await p.evaluate(i=>document.querySelector('#in').outerHTML.includes('>'+i.en+'<')||document.querySelector(`#stage [data-item="${i.id}"]`).getAttribute('aria-label')===i.en,i);if(leak)say(name,'name shown early',i.id);
   if(rich){await p.click('[data-a=open]');await p.waitForTimeout(rm?50:1900);await rep('opened '+i.id)}
   if(['dino','table','window'].includes(i.id))await p.screenshot({path:`${L}${rich?'o':'n'}-${i.id}-${name}.png`});
   if(await p.$('#panel [data-a=close]'))await p.click('#panel [data-a=close]');await p.waitForTimeout(50)}}
 await p.goto(url+'?a#house/'+info.rooms.find(r=>r.price).id);await p.waitForTimeout(400);await rep('house not enough');await p.screenshot({path:`${L}r-${name}.png`});
 await p.goto(url+'?b#later/house/'+info.rooms.find(r=>r.price).id+'/open');await p.waitForTimeout(400);await rep('house room open');
 await p.goto(url+'?c#living');await p.waitForTimeout(400);await p.screenshot({path:`${L}l-${name}.png`});
 await c.close()}
console.log(n,'screens checked,',bad,'problems');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
