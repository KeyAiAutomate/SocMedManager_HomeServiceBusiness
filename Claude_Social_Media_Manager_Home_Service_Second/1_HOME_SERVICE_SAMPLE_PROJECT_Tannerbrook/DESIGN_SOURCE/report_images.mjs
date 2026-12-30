// node report_images.mjs <outdir> : the three report pages as images for the portfolio website
import {createRequire} from 'module';const {chromium}=createRequire('C:/Users/Acer/Desktop/keybirdautomate.com/package.json')('playwright');
const b=await chromium.launch({channel:'chrome'}),p=await b.newPage({viewport:{width:816,height:3168},deviceScaleFactor:1.4706});await p.goto('file:///'+encodeURI(process.cwd().replace(/\\/g,'/'))+'/report.html');await p.evaluate(()=>document.fonts.ready);
const g=p.locator('.g');for(let i=0;i<await g.count();i++)await g.nth(i).screenshot({path:`${process.argv[2]}/tann-report-${i+1}.jpg`,type:'jpeg',quality:88});await b.close()
