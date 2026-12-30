// node render.mjs [filter] : renders posts and carousel slides in parallel
import {createRequire} from 'module';import fs from 'fs';import path from 'path';const {chromium}=createRequire('C:/Users/Acer/Desktop/keybirdautomate.com/package.json')('playwright');
const flt=process.argv[2]||'';const b=await chromium.launch({channel:'chrome'});const url='file:///'+encodeURI(process.cwd().replace(/\\/g,'/'))+'/index.html';
const p0=await b.newPage();await p0.goto(url);const keys=(await p0.evaluate(()=>Object.keys(S))).filter(k=>k.includes(flt));let n=0,bad=0;
await Promise.all([0,1,2,3].map(async()=>{const p=await b.newPage({viewport:{width:1080,height:1350}});p.on('requestfailed',r=>console.log('missing',r.url()));await p.goto(url);
while(n<keys.length){const k=keys[n++];const r=await p.evaluate(async k=>{document.body.innerHTML=`<div class="p ${S[k][0]}">${S[k][1]}</div>`;await document.fonts.ready;
 await Promise.all([...document.querySelectorAll('.ph')].map(e=>{const i=new Image();i.src=getComputedStyle(e).backgroundImage.slice(5,-2);return i.decode()}));
 const out=[],fy=document.querySelector('.f').getBoundingClientRect().top;for(const e of document.querySelectorAll('h1,h2,p,span')){if(!e.innerText.trim()||e.closest('.f'))continue;const g=document.createRange();g.selectNodeContents(e);const s=g.getBoundingClientRect();if(s.right>1045||s.left<30||s.bottom>fy-8)out.push('edge '+e.innerText.slice(0,30));const x=e.closest('.a');if(x&&x.style.background&&!x.style.transform){const q=x.getBoundingClientRect();if(s.bottom>q.bottom+1||s.right>q.right+1)out.push('box '+e.innerText.slice(0,30))}}return out},k);
if(r.length){bad++;console.log(k,r)}const f=k.startsWith('P/')?'../LARKSTEAD_PHOTO_POSTS/'+k.slice(2)+'.png':'../LARKSTEAD_CAROUSELS/'+k.replace(/\/(\d)$/,'/slide_$1')+'.png';fs.mkdirSync(path.dirname(f),{recursive:true});await p.screenshot({path:f})}}));
console.log(keys.length,'rendered,',bad,'with layout warnings');await b.close()
