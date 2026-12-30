// A small picture for every Beginner sentence, shown above the words once a teacher has approved it on pictures.html.
// Files are in pic/: 3D emoji by Microsoft (MIT, see pic/LICENSE.txt), named by code point, plus desk, box and bed drawn for this app.
// A row: items side by side. [text] is a small card, a leading - puts a red cross on the item.
// A scene: a list of [item, left %, top %, height %] on a 2:1 stage, back to front.
window.PICS={
'u1-1':'👋 🙂 ❓','u1-2':'😊 👍','u1-3':'📛 ❓','u1-4':'🧒 [Sam]','u1-5':'👦 🤝 👧',
'u1-6':'🎂 ❓','u1-7':'🎂 [8]','u1-8':'🌏 ❓','u1-9':'🧒 🇰🇷','u1-10':'😄 👋 🚌',
'u2-1':[['🎁',30,38,62],['👇',33,0,40],['❓',62,30,50]],'u2-2':'✏️','u2-3':'📕','u2-4':'🧒 🎒',
'u2-5':[['👉',2,30,62],['🎁',62,42,34],['❓',82,34,44]],'u2-6':'🍎','u2-7':'🐱 ❓','u2-8':'🐱 ✅','u2-9':'🐶 ❓','u2-10':'-🐶',
'u3-1':'❤️ 🐭 ⚡','u3-2':'❤️ 🍕','u3-3':'❤️ 🐱 🐶','u3-4':'👎 🐛 🐜','u3-5':'❤️ 🎵',
'u3-6':'❤️ ❓','u3-7':'❤️ ⚽ ❓','u3-8':'❤️ ⚽ ✅','u3-9':'❤️ 🥕 ❓','u3-10':'👎 🥕',
'u4-1':'🎨 ❓','u4-2':'🔴','u4-3':'🚙','u4-4':'☀️ 🟡','u4-5':'❤️ 🟢',
'u4-6':'[1] [2] [3] 🏃','u4-7':'🐶 🐶 ❓','u4-8':'👀 🐶 🐶','u4-9':'🖊️ 🖊️ 🖊️','u4-10':'[1] [2] [3] [···] [10]',
'u5-1':'🧍 ⬆️','u5-2':'📖','u5-3':'😵‍💫 ❓','u5-4':'🙋 🚽 ❓','u5-5':'🤷',
'u5-6':'🙋 🆘','u5-7':'🔁 ☝️','u5-8':'🙋 🎲','u5-9':'📝 ✅','u5-10':'👏 🌟',
'u6-1':'😄','u6-2':'😢','u6-3':'🥱 💤','u6-4':'🤤 🍽️ ❓','u6-5':'🙅 🍽️',
'u6-6':[['😣',22,18,64],['🧍',52,0,100],['💥',69,36,32]],'u6-7':'🤕 ❓','u6-8':'😎 👻','u6-9':'🙇','u6-10':'😊 👌',
'u7-1':'🤤 🍽️','u7-2':'😋 🍚','u7-3':'😊 🥛','u7-4':'🤩 🍕','u7-5':'😋',
'u7-6':'🙏 🫗 ❓','u7-7':'🫴 🫗','u7-8':'🧃 ❓','u7-9':'😄 🧃 ✅','u7-10':'🙅 🧃',
'u8-1':'👤 ❓','u8-2':'🧒 👋 👧','u8-3':'👨 👩 👧 👦','u8-4':'👦','u8-5':'👧',
'u8-6':[['🧍‍♂️',28,0,100],['🧍',56,50,50]],'u8-7':'👧 🤪','u8-8':'👨 👩 👧 ❤️','u8-9':'🧒 👦 🥇','u8-10':'👦 👧 🧒 ⚽',
'u9-1':'🧒 🐶','u9-2':[['🐕',26,0,100],['🧒',72,62,38]],'u9-3':'🐕','u9-4':'🥰 🐶','u9-5':'🐶 🐱 🐹 ❓',
'u9-6':'🧒 🐱 ✅','u9-7':'👦 🤖','u9-8':'👧 🚲 ✨','u9-9':'-🖊️','u9-10':'🖊️ 🫴',
'u10-1':'🏃','u10-2':'🏊','u10-3':'🖍️ 🐱','u10-4':'🏊 ❓','u10-5':'🏊 ✅',
'u10-6':'🚴 ❓','u10-7':'-🚴','u10-8':[['☁️',12,34,60],['☁️',64,8,44],['🐦',38,4,72]],'u10-9':'🧒 -🪽','u10-10':'🙋 ⚽ ❓',
'u11-1':'🔎 🎒 ❓','u11-2':[['desk',22,44,56],['🎒',38,0,48]],'u11-3':[['box-back',29,34,66],['🎒',36,14,56],['box-front',29,34,66]],'u11-4':[['bed',14,8,92],['🎒',40,62,37]],
'u11-5':'🎒 🎉','u11-6':'🔎 🧒 ❓','u11-7':'🧒 🏠','u11-8':'🔎 🐱 ❓','u11-9':[['🌳',44,0,100],['🐱',57,6,48],['👆',18,34,56]],'u11-10':'🤗 🏃',
'u12-1':'🌞 👋','u12-2':'⏰ [7:00]','u12-3':'🪥 🦷','u12-4':'🏫 🚶','u12-5':'🛝 😄',
'u12-6':'📅 ❓','u12-7':'📅 [Monday]','u12-8':'☀️ 😎','u12-9':'🛏️ 🕘','u12-10':'🌙 😴',
};
// Approved pictures: sentence id -> version (tools/publish.py writes this line). 'none' = the teacher wants no picture there.
window.PICS_OK={};
(()=>{
// the file for an item: 🐶 -> pic/1f436.webp, desk -> pic/desk.svg
const file=t=>/^[a-z-]+$/.test(t)?`pic/${t}.svg`:`pic/${[...t].map(c=>c.codePointAt(0).toString(16)).filter(c=>c!=='fe0f').join('-')}.webp`;
const img=(t,st)=>`<img src="${file(t)}" alt="" draggable="false"${st?` style="${st}"`:''}>`;
// changes whenever the picture changes, so an approval only counts for the picture that was seen
window.picVer=id=>{let n=5381;for(const c of JSON.stringify(window.PICS[id]))n=(n*33^c.codePointAt(0))>>>0;return n.toString(16)};
window.picOK=id=>!!window.PICS[id]&&window.PICS_OK[id]===window.picVer(id);
window.picHTML=id=>{const p=window.PICS[id];if(!p)return '';
 if(typeof p!=='string'){const x0=Math.min(...p.map(l=>l[1]));return `<span class="pic scene" aria-hidden="true">${p.map(([t,x,y,h])=>img(t,`left:${x-x0}%;top:${y}%;height:${h}%`)).join('')}</span>`}
 const l=p.split(' ');
 return `<span class="pic n${l.length}" aria-hidden="true">${l.map(t=>t[0]==='['?`<b>${t.slice(1,-1)}</b>`:t[0]==='-'?`<span class="not">${img(t.slice(1))}${img('❌')}</span>`:img(t)).join('')}</span>`};
const s=document.createElement('style');
s.textContent=`.pic{--h:var(--pic,120px);display:flex;align-items:center;gap:calc(var(--h)*.1);height:var(--h);max-width:100%;user-select:none;-webkit-user-select:none}
.pic img{display:block;height:100%;width:auto;flex:0 1 auto;min-width:0;object-fit:contain}
.pic.n3 img{height:86%}.pic.n4 img,.pic.n5 img{height:68%}
.pic b{font:600 calc(var(--h)*.3)/1 Lexend,system-ui,sans-serif;color:#211f1b;background:#fffdf8;border:2px solid #d9d2c3;border-radius:calc(var(--h)*.1);padding:calc(var(--h)*.13) calc(var(--h)*.14);white-space:nowrap}
.pic.n4 b{font-size:calc(var(--h)*.27)}.pic.n5{gap:calc(var(--h)*.06)}.pic.n5 b{font-size:calc(var(--h)*.22);padding:calc(var(--h)*.12) calc(var(--h)*.1)}
.pic .not{position:relative;display:block;height:100%}.pic .not img+img{position:absolute;right:-8%;bottom:-2%;height:48%}
.pic.scene{display:block;position:relative;width:calc(var(--h)*2)}.pic.scene img{position:absolute;max-width:none}`;
document.head.appendChild(s);
})();
