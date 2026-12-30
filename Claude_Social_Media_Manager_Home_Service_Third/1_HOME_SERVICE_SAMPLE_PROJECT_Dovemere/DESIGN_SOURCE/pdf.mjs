import {createRequire} from 'module';const {chromium}=createRequire('C:/Users/Acer/Desktop/keybirdautomate.com/package.json')('playwright');
const b=await chromium.launch({channel:'chrome'}),p=await b.newPage({viewport:{width:816,height:3168}});await p.goto('file:///'+encodeURI(process.cwd().replace(/\\/g,'/'))+'/report.html');await p.evaluate(()=>document.fonts.ready);
console.log(await p.evaluate(()=>[...document.querySelectorAll('.g')].map(g=>{const e=g.querySelector(':scope>.e').getBoundingClientRect().top;return Math.round(e-g.children[g.children.length-2].getBoundingClientRect().bottom)})));
await p.pdf({path:'../DOVEMERE_LAUNCH_REPORT_SAMPLE_DATA.pdf',preferCSSPageSize:true,printBackground:true});if(process.argv[2])await p.screenshot({path:process.argv[2]});await b.close()
