/* node lab-check.js : every card in lab.html at every size, light, dark and reduced motion, side by side. Also swipes the shelf with a finger */
const {chromium}=require('playwright'),D=__dirname+'/',L=D+'../lk/';
(async()=>{const b=await chromium.launch();let bad=0,n=0;const seenMsg=new Set(),say=(...a)=>{bad++;const m=a.join(' ');if(!seenMsg.has(m)){seenMsg.add(m);console.log(m)}};
await Promise.all([[390,844],[360,640],[320,568],[1280,800],[390,844,1],[320,568,1],[360,640,0,1],[390,664]].map(async([w,h,dark,rm])=>{
 const c=await b.newContext({viewport:{width:w,height:h},colorScheme:dark?'dark':'light',reducedMotion:rm?'reduce':'no-preference',hasTouch:true}),p=await c.newPage(),name=`${w}x${h}${dark?' dark':''}${rm?' calm':''}`;p.on('pageerror',e=>say(name,'ERR',e.message));
 const audit=()=>p.evaluate(()=>{const o=[],W=innerWidth,H=innerHeight,home=document.body.classList.contains('athome'),root=document.querySelector(home?'body':'#in'),q=e=>e.getBoundingClientRect(),vis=e=>e.getClientRects().length;
  if(document.documentElement.scrollWidth>W)o.push('page scrolls sideways');if(document.documentElement.scrollHeight>H+1)o.push('page scrolls down '+(document.documentElement.scrollHeight-H));
  const els=[...root.querySelectorAll('h1,h2,p,b,em,small,.ko,.cost,.w,button,.have,.pn,.td')].filter(e=>vis(e)&&!e.closest('#shelf,#strip,#note'));
  for(const e of els){const r=q(e);if(r.left<-1||r.right>W+1||r.top<-1||r.bottom>H+1)o.push('off screen: '+e.className+' '+e.textContent.trim().slice(0,24));if(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline'&&!e.matches('.bb'))o.push('cut: '+e.className+' '+e.textContent.trim().slice(0,24));
   if(e.matches('.ko')&&parseFloat(getComputedStyle(e).fontSize)<14)o.push('small Korean '+e.textContent)}
  const hit=(A,B)=>Math.min(A.right,B.right)-Math.max(A.left,B.left)>1&&Math.min(A.bottom,B.bottom)-Math.max(A.top,B.top)>1;
  const bs=els.filter(e=>e.matches('button,.have,.now,.q,.need,.line'));bs.forEach((x,i)=>bs.slice(i+1).forEach(y=>{if(!x.contains(y)&&!y.contains(x)&&hit(q(x),q(y))&&!(x.matches('.q')&&y.matches('.x')))o.push('overlap: '+x.className+' / '+y.className)}));
  for(const x of root.querySelectorAll('.next>*'))for(const y of root.querySelectorAll('.next>*'))if(x!==y&&vis(x)&&vis(y)&&hit(q(x),q(y)))o.push('overlap in next room button');
  for(const e of els.filter(e=>e.matches('button'))){const r=q(e),m=e.matches('.main,.race')?64:e.matches('.menu')?44:48;if(r.height<m-.5||r.width<44)o.push('small button '+e.className+' '+r.width.toFixed()+'x'+r.height.toFixed())}
  if(home){const pn=q(document.querySelector('#hpts')),fs=parseFloat(getComputedStyle(document.querySelector('#hpts')).fontSize),ink=pn.top+fs*.14,all=q(document.querySelector('.hillhouse'));
   for(const a of document.querySelectorAll('[data-part]')){const r=q(a);if(r.bottom>ink)o.push('house touches the number '+a.dataset.part+' '+(r.bottom-ink).toFixed(1));if(r.right>W)o.push('house off screen')}
   for(const a of document.querySelectorAll('.hit')){const r=q(a);if(r.width<48||r.height<48)o.push('small house target '+r.width.toFixed()+'x'+r.height.toFixed())}
   const tp=document.querySelector('.tip');if(tp){const r=q(tp);if(r.right>W-4||r.left<4)o.push('tip off the side');if(r.top<60)o.push('tip in the top bar '+r.top.toFixed());if(hit(r,q(document.querySelector('#hbolt svg'))))o.push('tip on Bolt');if(r.height<44)o.push('tip small');for(const a of document.querySelectorAll('.hh:not(.halo) [data-part]:not([data-part=tower])'))if(hit(r,q(a)))o.push('tip on '+a.dataset.part);const tw=document.querySelector('[data-part=tower]');if(tw){const z=q(tw),kk=z.width/90;if(hit(r,{left:z.left+18*kk,right:z.right,top:z.top,bottom:z.bottom}))o.push('tip on tower')}}
   if(!document.querySelector('[data-halo=house]')||(document.querySelector('[data-part=lab]')&&!document.querySelector('[data-halo=lab]')))o.push('no glow');
   if(q(document.querySelector('[data-part=tower]')||document.body).top<0)o.push('tower off top');
   const hi=q(document.querySelector('.hi')),t=document.querySelector('[data-part=tower]'),mb=q(document.querySelector('.menu'));if(t&&(hit(q(t),mb)||hit(q(t),hi)))o.push('tower touches the top bar')}
  return o});
 const rep=async where=>{n++;for(const x of await audit())say(name,'|',where,'|',x)},wait=ms=>p.waitForTimeout(ms),shot=k=>p.screenshot({path:`${L}${k}-${name}.png`});
 await p.goto('file://'+D+'lab.html'+(h===664?'':'?clean'));await p.evaluate(()=>document.fonts.ready);
 const info=await p.evaluate(()=>({i:LAB.ITEMS,r:LAB.ROBOTS,m:LAB.ROOMS.filter(r=>r.price)}));
 const words={day1:'tip',lab:0,saved:0,robots:'tip news',all:'tip news'};for(const s of ['day1','lab','saved','robots','all']){await p.evaluate(s=>{MOCK.load(s);MOCK.go('home')},s);await wait(1200);await rep('home '+s);{const g=await p.evaluate(()=>(document.querySelector('.tip')||{className:0}).className);if(!String(g||0).startsWith(words[s]||0)||(s==='day1'&&g.includes('news')))say(name,'| words at the house',s,g)}if(s==='day1'||s==='all')await shot('h'+s)}
 for(const pts of [100,1750,99999]){await p.evaluate(pts=>{MOCK.load('day1');MOCK.S.pts=pts;MOCK.S.own=[];MOCK.go('home')},pts);await wait(1300);await rep('home, first time, points '+pts);if(pts!==1750)await shot(pts===100?'f1':'f9');
  await p.evaluate(()=>{MOCK.S.inside=true;MOCK.go('home')});await wait(1100);await rep('home, news, points '+pts)}
 for(const pts of [40,1750,99999]){await p.evaluate(pts=>{MOCK.load('all');MOCK.S.pts=pts;MOCK.go('home')},pts);await wait(1500);await rep('home, all rooms, points '+pts);if(pts===40)await shot('hlow')}
 const set=(v,rich,own)=>p.evaluate(([v,rich,own])=>{MOCK.load('day1');MOCK.S.own=own;MOCK.S.pts=0;MOCK.S.pts=rich-MOCK.left();MOCK.go(v)},[v,rich,own]);
 const sel=async k=>{await p.evaluate(k=>MOCK.select(k),k);await wait(rm?40:420)};
 const free=async(q,min,where)=>{for(const [id,W,H,f] of await p.evaluate(q=>[...document.querySelectorAll(q)].map(g=>{const r=(g.querySelector('rect')||g).getBoundingClientRect(),R=g.matches('.bay')?g.getBoundingClientRect():r;if(R.right>innerWidth||R.left<0)return null;let k=0;for(let i=1;i<12;i++)for(let j=1;j<12;j++){const e=document.elementFromPoint(R.left+R.width*i/12,R.top+R.height*j/12);if(e&&e.closest('[data-item],.bay')===g)k++}return[g.dataset.item||g.dataset.k,Math.round(R.width),Math.round(R.height),Math.round(k/1.21)]}).filter(Boolean),q))if(W<min||H<min||f<50)say(name,'|',where,'| target',id,W+'x'+H,f+'% free')};
 /* the room: hidden, too dear, opened */
 for(const rich of [9000,30]){await set('room',rich,[]);await wait(350);await rep('room '+rich);if(rich===9000){await free('#world [data-item]',47,'room');await shot('room')}
  for(const t of info.i){await sel(t.id);await rep((rich>99?'clue ':'too dear ')+t.id)}
  for(const m of info.m){await p.evaluate(()=>MOCK.select(null));await sel(m.id);await rep((rich>99?'clue ':'too dear ')+m.id);if(m.id==='tower')await shot('t'+rich)}}
 {await p.evaluate(()=>{MOCK.load('day1');MOCK.go('home')});await wait(1100);const r=await p.evaluate(()=>{const q=document.querySelector('.tip').getBoundingClientRect();return[q.x+q.width/2,q.y+q.height/2]});await p.touchscreen.tap(...r);await wait(500);const v=await p.evaluate(()=>MOCK.S.view);await p.evaluate(()=>MOCK.go('home'));if(v!=='room'||!(await p.$('.tip.news')))say(name,'| hello does not go away',v)}
 await set('room',9000,info.i.slice(1).map(i=>i.id));await sel(info.i[0].id);await p.click('[data-a=buy]');await wait(rm?80:2100);await rep('opened '+info.i[0].id);
 for(const t of info.i){await p.evaluate(()=>MOCK.select(null));await sel(t.id);await rep('owned '+t.id)}
 /* rooms row with 1 to 4 rooms, rich and poor */
 for(const o of [[],['lab'],['lab','tower'],['lab','tower','kitchen']])for(const rich of [30,3000]){await set('room',rich,o);await wait(100);await rep(`rooms row, ${o.length+1} rooms, ${rich}`)}
 /* the lab */
 await set('lab',220,['lab']);await wait(rm?200:1700);await rep('lab');await shot('lab');await free('.bay[data-k]',80,'lab');
 for(const rich of [9000,30]){await set('lab',rich,['lab']);await wait(200);for(const t of info.r){await sel(t.id);await rep((rich>99?'clue ':'too dear ')+t.id);if(['zuzu','finn'].includes(t.id))await shot(t.id+rich)}}
 await set('lab',9000,['lab',...info.r.map(r=>r.id)]);for(const t of info.r){await sel(t.id);await rep('built '+t.id)}
 /* finger: swipe the shelf, then tap what is there now */
 await set('lab',9000,['lab']);await wait(rm?100:1500);const box=await p.evaluate(()=>{const r=document.querySelector('#shelf').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height*.7]}),cdp=await c.newCDPSession(p),px=()=>p.evaluate(()=>[document.querySelector('#shelf').scrollLeft,scrollX,scrollY,MOCK.S.sel]);
 const a=await px();const t=(type,x)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y:box[1]}]});let tx=box[0]+130;await t('touchStart',tx);for(let i=0;i<17;i++){tx-=15;await t('touchMove',tx);await wait(16)}await t('touchEnd');await wait(700);const z=await px();
 if(!(z[0]>a[0]+100))say(name,'| shelf did not scroll',a,z);if(z[1]||z[2])say(name,'| page moved');if(z[3])say(name,'| swipe opened a card');
 const want=await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y).closest('.bay');return e&&e.dataset.k},box);await p.touchscreen.tap(...box);await wait(700);const got=await p.evaluate(()=>MOCK.S.sel);if((want||null)!==got)say(name,'| tap after swipe',want,got);
 if(got){await p.click('[data-a=buy]');await wait(rm?100:3000);await rep('built after swipe');const ok=await p.evaluate(k=>[MOCK.S.own.includes(k),!!document.querySelector(`[data-k="${k}"] .lit`),!!document.querySelector('[data-spot] [data-robot]'),document.querySelector('#shelf').scrollLeft>100],got);if(ok.includes(false))say(name,'| build',got,ok);await shot('built')}
 await p.evaluate(()=>{MOCK.select(null);const s=document.querySelector('#shelf');s.style.scrollSnapType='none';s.scrollLeft=99999});await wait(200);await shot('end');await p.click('[data-empty]:last-child');await rep('empty place');
 await c.close()}));
console.log(n,'screens checked,',bad,'problems');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
