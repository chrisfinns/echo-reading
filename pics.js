// A small picture for every Beginner sentence, shown above the words once a teacher has approved it on pictures.html.
// Files are in pic/: 3D emoji by Microsoft (MIT, see pic/LICENSE.txt), named by code point, plus desk, box, bed and name tag drawn for this app.
// A row: items side by side. [text] is a small card, a leading - puts a red cross on the item.
// A scene: a list of [item, left %, top %, height %] on a 2:1 stage, back to front.
window.PICS={
'u1-1':'👋 🙂 ❓','u1-2':'😊 👍','u1-3':'👦 name-tag 👧','u1-4':'🧒 [Sam]','u1-5':'👦 🤝 👧',
'u1-6':'🎂 ❓','u1-7':'🎂 [8]','u1-8':'🌏 ❓','u1-9':'🧒 🇰🇷','u1-10':'😄 👋 🚌',
'u2-1':[['🎁',30,38,62],['👇',33,0,40],['❓',62,30,50]],'u2-2':'✏️','u2-3':'📕','u2-4':'🧒 🎒',
'u2-5':[['👉',2,30,62],['🎁',62,42,34],['❓',82,34,44]],'u2-6':'🍎','u2-7':'🐱 ❓','u2-8':'🐱 ✅','u2-9':'🐶 ❓','u2-10':'-🐶',
'u3-1':'😍 📺 ⚡','u3-2':'❤️ 🍕','u3-3':'❤️ 🐱 🐶','u3-4':'👎 🐛 🐜','u3-5':'❤️ 🎵',
'u3-6':'❤️ ❓','u3-7':'❤️ ⚽ ❓','u3-8':'❤️ ⚽ ✅','u3-9':'❤️ 🥕 ❓','u3-10':'👎 🥕',
'u4-1':'🎨 ❓','u4-2':'🔴','u4-3':'🚙','u4-4':'☀️ 🟡','u4-5':'❤️ 🟢',
'u4-6':'[1] [2] [3] 🏃','u4-7':'🐶 🐶 ❓','u4-8':'👀 🐶 🐶','u4-9':'🖊️ 🖊️ 🖊️','u4-10':'[1] [2] [3] [···] [10]',
'u5-1':'🧍 ⬆️','u5-2':'📖','u5-3':'😵‍💫 ❓','u5-4':'🙋 🚽 ❓','u5-5':'🤷',
'u5-6':'😟 🧩 👩‍🏫','u5-7':'🔁 ☝️','u5-8':'🙋 🎲','u5-9':'📝 ✅','u5-10':'👏 🌟',
'u6-1':'😄','u6-2':'😢','u6-3':'🥱 💤','u6-4':'🤤 🍽️ ❓','u6-5':'🙅 🍽️',
'u6-6':[['😣',22,18,64],['🧍',52,0,100],['💥',69,36,32]],'u6-7':'🤕 ❓','u6-8':'-😱 😊','u6-9':'🙇','u6-10':'😊 👌',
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
window.PICS_OK={"u1-1":"14fea17f","u1-2":"90b287a2","u1-4":"44bab66e","u1-5":"7357a1f9","u1-6":"938582f4","u1-7":"a058e779","u1-8":"93492f59","u1-9":"b2e8ce90","u1-10":"a4bf7a06","u2-1":"e842bc26","u2-2":"7bb39d65","u2-3":"b6ae8d0","u2-4":"98d16745","u2-5":"d481526f","u2-6":"b6b3a6b","u2-7":"919b3967","u2-8":"919b4371","u2-9":"918e6540","u2-10":"7c83531e","u3-2":"3f41781b","u3-3":"13f85b69","u3-4":"cfdfacc","u3-5":"3f41953b","u3-6":"3f4724dd","u3-7":"2d8f6260","u3-8":"2d8f6cf6","u3-9":"1aff6f88","u3-10":"914bf97e","u4-1":"93822d9e","u4-2":"b6afd91","u4-3":"b6ab09c","u4-4":"4a062f8b","u4-5":"3f41074c","u4-6":"8cba5050","u4-7":"e798b316","u4-8":"19d3fda5","u4-9":"e77952c0","u4-10":"91063e45","u5-1":"b4ca68c1","u5-2":"b6ae8f3","u5-3":"ef72b9a5","u5-4":"f0a7e9a0","u5-5":"b6c8972","u5-7":"d8508296","u5-8":"90534c5c","u5-9":"91c845dd","u5-10":"914dadd5","u6-1":"b6a9ce1","u6-2":"b6a98c7","u6-3":"98a3b670","u6-4":"67b44140","u6-5":"9b9c4bf2","u6-6":"d394a684","u6-7":"98c12883","u6-9":"b6a9402","u6-10":"90b28783","u7-1":"aa4ab053","u7-2":"90b426f4","u7-3":"90b2ed74","u7-4":"98881539","u7-5":"b6a9dce","u7-6":"ff8ec08e","u7-7":"97727046","u7-8":"98e5ae95","u7-9":"9dea3867","u7-10":"90598d43","u8-1":"916cfbd2","u8-2":"101ba39b","u8-3":"b5467005","u8-4":"b6ad203","u8-5":"b6ad222","u8-6":"dab66547","u8-7":"9162d068","u8-8":"58e28008","u8-9":"101229b6","u8-10":"18169aeb","u9-1":"98d0b5a1","u9-2":"8c9428c7","u9-3":"b6ae090","u9-4":"98a65883","u9-5":"7d0d448","u9-6":"fcf6103","u9-7":"91625235","u9-8":"6d6e3978","u9-9":"d0065cd","u9-10":"5aa901b4","u10-1":"b6b4a06","u10-2":"b6b4b6f","u10-3":"5ada3b16","u10-4":"93686a3c","u10-5":"93685f2a","u10-6":"90c56e02","u10-7":"7c8300dc","u10-8":"ec77254d","u10-9":"b6acc707","u10-10":"5132d9a0","u11-1":"bad6388a","u11-2":"58d52070","u11-3":"275440f2","u11-4":"5dd9d74c","u11-5":"9357347e","u11-6":"be063aca","u11-7":"98d175b7","u11-8":"b86eadc9","u11-9":"17191e99","u11-10":"98f856d1","u12-1":"931821f0","u12-2":"c4fe1dde","u12-3":"97573b57","u12-4":"93911d78","u12-5":"9088f8fc","u12-6":"91baa253","u12-7":"e95fca36","u12-8":"4a064c04","u12-9":"7d302c9d","u12-10":"9315fc08","u3-1":"none","u1-3":"63dca2dc","u5-6":"7e57899c","u6-8":"a97ea093"};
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
