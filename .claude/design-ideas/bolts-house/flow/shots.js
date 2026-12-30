/* node shots.js : walks through mock.html by real taps at 390x844 and saves 1-home.png ... 8-new-room.png */
const {chromium}=require('playwright'),D=__dirname+'/';
(async()=>{const b=await chromium.launch(),errs=[];
const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+D+'mock.html');await p.evaluate(()=>document.fonts.ready);
const w=ms=>p.waitForTimeout(ms),shot=async n=>{await w(700);await p.screenshot({path:D+n+'.png'})},st=()=>p.evaluate(()=>({pts:MOCK.S.pts,left:MOCK.left(),view:MOCK.S.view,room:MOCK.S.room,sel:MOCK.S.sel}));
/* a real tap on a spot where the thing itself is the top layer */
const tap=async s=>{const xy=await p.evaluate(s=>{const e=[...document.querySelectorAll(s)].find(e=>e.getClientRects().length);if(!e)return null;const r=e.getBoundingClientRect();for(const [x,y] of [[.5,.5],[.5,.3],[.3,.5],[.7,.5],[.5,.7],[.2,.3],[.8,.3],[.1,.5],[.9,.5]]){const X=r.left+r.width*x,Y=r.top+r.height*y,h=document.elementFromPoint(X,Y);if(h&&h.closest(s)===e)return [X,Y]}return null},s);if(!xy)throw Error('cannot tap '+s);await p.touchscreen.tap(...xy);await w(450)};
const log=async t=>console.log(t,JSON.stringify(await st()));
const info=await p.evaluate(()=>({items:HOUSE.ITEMS,rooms:HOUSE.ROOMS,own:MOCK.S.own}));
const [r1,r2]=info.rooms.filter(r=>!r.price),paid=info.rooms.filter(r=>r.price)[0],todo=info.items.filter(i=>i.room===r1.id&&!info.own.includes(i.id)).sort((a,b)=>a.price-b.price);
await shot('1-home');await log('home');
await tap('[data-a=house]');await shot('2-house');
await tap(`[data-room=${r1.id}]`);await shot('3-room');
await tap(`[data-item=${todo[0].id}]`);await shot('4-tap');await log('tapped '+todo[0].id);
await tap('[data-a=open]');await w(300);await p.screenshot({path:D+'4b-half-open.png'});await w(1500);await shot('5-opened');await log('opened');
await tap('[data-a=close]');await tap('[data-a=back]');await tap(`[data-room=${r2.id}]`);await shot('6-toys');
await tap('[data-a=back]');await tap(`[data-room=${r1.id}]`);const far=todo[todo.length-1];await tap(`[data-item=${far.id}]`);await shot('7-not-enough');await log('not enough '+far.id);
await tap('[data-a=race]');await shot('7b-race-note');await tap('[data-a=r2]');await w(1200);await log('a week later');
await tap('[data-a=house]');await tap(`[data-room=${paid.id}]`);await log('room price');await shot('8a-room-price');await tap('[data-a=open]');await w(1700);await shot('8b-room-open');
await tap('[data-a=enter]');await shot('8-new-room');await log('new room');
await tap('[data-a=back]');await tap('[data-a=back]');await log('home again');console.log('hill says',await p.textContent('#hpts'));
console.log(errs.length?'PAGE ERRORS '+errs.join(' | '):'no page errors');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
