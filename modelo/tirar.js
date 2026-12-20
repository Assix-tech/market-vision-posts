const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
await p.goto('file://'+__dirname+'/posts.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
for(const id of ['p1','p2','p3'])await (await p.$('#'+id)).screenshot({path:`post-${id}.png`});await b.close()})();
