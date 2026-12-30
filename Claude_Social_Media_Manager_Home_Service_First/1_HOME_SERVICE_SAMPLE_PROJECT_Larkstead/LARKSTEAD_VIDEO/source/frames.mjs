// node frames.mjs <outdir> [t1 t2 ...] : stills at the given seconds, or every frame with 5 parallel pages
import {createRequire} from 'module';import fs from 'fs';const {chromium}=createRequire('C:/Users/Acer/Desktop/keybirdautomate.com/package.json')('playwright');
const [,,out,...ts]=process.argv,FPS=30,T=24.1;fs.mkdirSync(out,{recursive:true});const b=await chromium.launch({channel:'chrome'});const N=Math.round(T*FPS);let i=0;
await Promise.all([0,1,2,3,4].map(async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log(e.message));p.on('requestfailed',r=>console.log('missing',r.url()));
 await p.goto('file:///'+encodeURI(process.cwd().replace(/\\/g,'/'))+'/v.html');await p.evaluate(async()=>{await document.fonts.ready;await Promise.all(X.map(x=>{const m=new Image();m.src=`../../DESIGN_SOURCE/photos/${x[0]}.jpg`;return m.decode()}))});
 const L=ts.length||N;while(i<L){const n=i++,t=ts.length?+ts[n]:n/FPS;await p.evaluate(t=>new Promise(r=>{render(t);requestAnimationFrame(()=>r())}),t);await p.screenshot({path:`${out}/${String(n).padStart(4,'0')}.jpg`,type:'jpeg',quality:92})}}));await b.close();
