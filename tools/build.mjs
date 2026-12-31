// Copies game/ into www/ and adds the few things only the iPhone app needs.
import {cpSync,rmSync,readFileSync,writeFileSync} from 'node:fs';
rmSync('www',{recursive:true,force:true});cpSync('game','www',{recursive:true});
let s=readFileSync('www/index.html','utf8');
const swap=(a,b)=>{if(!s.includes(a))throw Error('build: cannot find '+a.slice(0,60));s=s.replace(a,()=>b)};
swap('width=device-width,initial-scale=1,','width=device-width,initial-scale=1,viewport-fit=cover,');
swap('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jersey+20&display=swap">','');
s=s.replace(/<meta name="claude:search"[^>]*>\n?/,'').replace(/<title>.*?<\/title>/,'<title>Still Water</title>');
// Keep clear of the notch and the home bar.
swap('</style>',`
@font-face{font-family:"Jersey 20";src:url(jersey20.woff2) format("woff2")}
:root{--st:max(env(safe-area-inset-top),10px);--sb:env(safe-area-inset-bottom);--tab:calc(56px + var(--sb))}
#top{top:calc(var(--st) + 2px)}#sub{top:calc(var(--st) + 46px)}#dial{top:calc(var(--st) + 94px)}#dbtn,#eggbn{top:calc(var(--st) + 98px)}#od{top:calc(var(--st) + 106px)}#bf{top:calc(var(--st) + 162px)}.pane{padding-top:calc(var(--st) + 52px)}#tabs{padding-bottom:var(--sb)}
.dlg{padding-top:calc(var(--st) + 10px);padding-bottom:calc(var(--sb) + 10px)}
</style>`);
// iOS can clear web storage, so the save is also kept in the app's own storage. HX is the phone's tap feedback.
swap('<body>',`<body><script>
const NAT=window.Capacitor&&Capacitor.nativePromise,SK='still-water-story';
const HX=t=>{if(NAT)Capacitor.nativePromise('Haptics','impact',{style:t>.3?'HEAVY':t>.15?'MEDIUM':'LIGHT'}).catch(()=>{})};
const KEEP=v=>{if(NAT)Capacitor.nativePromise('Preferences','set',{key:SK,value:v}).catch(()=>{})};
const BACK=async()=>{try{if(NAT&&!localStorage.getItem(SK)){const r=await Capacitor.nativePromise('Preferences','get',{key:SK});if(r&&r.value)localStorage.setItem(SK,r.value)}}catch{}};
</script>`);
swap('const shake=(t=.25)=>{','const shake=(t=.25)=>{HX(t);');
swap("localStorage.setItem(KEYS[G.mode],JSON.stringify(G))}catch{}","localStorage.setItem(KEYS[G.mode],JSON.stringify(G))}catch{}KEEP(JSON.stringify(G))");
swap(':boot(hot?.data)',':BACK().then(()=>boot(hot?.data))');
s=s.replace(/^window\.__t=\{.*$\n?/m,'');
writeFileSync('www/index.html',s);console.log('www ready');
