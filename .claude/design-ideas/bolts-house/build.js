/* node build.js        makes mock.html from mock.src.html (the first flow test, old art)
   node build.js lab    makes lab.html from lab.src.html (the Secret Lab)
   Both take bolt.js, the art file and the real app's own home-screen CSS. Reads the repo, never writes to it */
const fs=require('fs'),D=__dirname+'/',lab=process.argv[2]==='lab',name=lab?'lab':'mock',app=fs.readFileSync('/home/user/echo-reading/index.html','utf8').split('\n');
const at=s=>{const i=app.findIndex(l=>l.startsWith(s));if(i<0)throw Error('not found: '+s);return i};
let css=[...app.slice(at(':root{color-scheme'),at('.bf{fill')),...app.slice(at('.bar{'),at('.name{font')),app[at('.menu{width')],app[at('main{flex')],...app.slice(at('/* home screen: the reader'),at('/* choosing a unit'))].join('\n');
if(lab)css=css.replaceAll('100svh','var(--vh)'); /* the mock-up controls take a strip off the bottom */
const js=f=>fs.readFileSync(D+f,'utf8').replace(/<\/script/g,'<\\/script');
let h=fs.readFileSync(D+name+'.src.html','utf8');
for(const [k,v] of [['/*APPCSS*/',css],['/*BOLT*/',js('bolt.js')],['/*ART*/',js(lab?'secret-lab.js':'house-art.js')]]){if(!h.includes(k))throw Error(k);h=h.replace(k,()=>v)}
fs.writeFileSync(D+name+'.html',h);console.log(name+'.html',(h.length/1024|0)+' KB');
