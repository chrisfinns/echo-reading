/* node build.js : makes mock.html from mock.src.html + bolt.js + house-art.js + the real app's own home-screen CSS */
const fs=require('fs'),D=__dirname+'/',app=fs.readFileSync('/home/user/echo-reading/index.html','utf8').split('\n');
const at=s=>{const i=app.findIndex(l=>l.startsWith(s));if(i<0)throw Error('not found: '+s);return i};
const css=[...app.slice(at(':root{color-scheme'),at('.bf{fill')),...app.slice(at('.bar{'),at('.name{font')),app[at('.menu{width')],app[at('main{flex')],...app.slice(at('/* home screen: the reader'),at('/* choosing a unit'))].join('\n');
const js=f=>fs.readFileSync(D+f,'utf8').replace(/<\/script/g,'<\\/script');
let h=fs.readFileSync(D+'mock.src.html','utf8');
for(const [k,v] of [['/*APPCSS*/',css],['/*BOLT*/',js('bolt.js')],['/*ART*/',js('house-art.js')]]){if(!h.includes(k))throw Error(k);h=h.replace(k,()=>v)}
fs.writeFileSync(D+'mock.html',h);console.log('mock.html',(h.length/1024|0)+' KB');
