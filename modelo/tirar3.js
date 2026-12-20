const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
await p.goto('file://'+__dirname+'/carrosseis2.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
for(const el of await p.$$('.post')){const c=await el.getAttribute('data-c'),n=await el.getAttribute('data-n');await el.screenshot({path:`saida/carrossel-${c}/${String(n).padStart(2,'0')}.png`});}await b.close()})();
