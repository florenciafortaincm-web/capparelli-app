const { chromium } = require('playwright'); const path=require('path'),fs=require('fs');
// Uso: SCRATCH=<carpeta con node_modules y photos/p1..p6.jpg> node reel-check.js  (servir el repo en http://127.0.0.1:8765). Graba un reel real (~20 s).
const S=process.env.SCRATCH||__dirname,OUT=path.join(S,'out-reel');fs.mkdirSync(OUT,{recursive:true});
const MAP={'react/18.2.0/umd/react.production.min.js':'node_modules/react/umd/react.production.min.js','react-dom/18.2.0/umd/react-dom.production.min.js':'node_modules/react-dom/umd/react-dom.production.min.js','babel-standalone/7.23.5/babel.min.js':'node_modules/@babel/standalone/babel.min.js','html2canvas/1.4.1/html2canvas.min.js':'node_modules/html2canvas/dist/html2canvas.min.js'};
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1440,height:1000},acceptDownloads:true});
await c.route('https://cdnjs.cloudflare.com/**',r=>{const k=Object.keys(MAP).find(k=>r.request().url().includes(k));if(!k)return r.abort();r.fulfill({path:path.join(S,MAP[k]),contentType:'application/javascript'});});
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
await p.goto('http://127.0.0.1:8765/index.html',{waitUntil:'networkidle'});await p.waitForSelector('#root > div');
await p.setInputFiles('input[type=file]',[1,2,3,4,5,6].map(i=>path.join(S,'photos',`p${i}.jpg`)));await p.waitForTimeout(1000);
await p.getByRole('button',{name:/Reel/}).first().click();await p.waitForTimeout(800);
const labels=await p.locator('input[placeholder="Living"]').count();console.log('campos de texto por foto:',labels);
if(labels){await p.locator('input[placeholder="Living"]').nth(0).fill('Living comedor');await p.locator('input[placeholder="amplio"]').nth(0).fill('luminoso y amplio');}
const info=await p.locator('.preview-col').innerText();console.log('duración:',(info.match(/\/ ([\d.]+) s/)||[])[1]);
const dur=parseFloat((info.match(/\/ ([\d.]+) s/)||[])[1]);
const times=[0.2,1.6,3.6,6.5,dur-5.5,dur-1.2];
for(const tt of times){await p.locator('input[type=range]').evaluate((el,v)=>{const set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));},String(tt));
 await p.waitForTimeout(250);await p.locator('canvas').screenshot({path:path.join(OUT,`frame-${tt.toFixed(1)}.png`)});}
// fill mode + dark logo frame
await p.getByRole('button',{name:'Llenar pantalla'}).click();await p.waitForTimeout(250);await p.locator('canvas').screenshot({path:path.join(OUT,'frame-fill.png')});
await p.getByRole('button',{name:'Foto completa'}).click();
await p.getByRole('button',{name:'Zonas'}).click();await p.waitForTimeout(200);await p.locator('.preview-col > div').first().screenshot({path:path.join(OUT,'zonas.png')});
await p.getByRole('button',{name:'Zonas'}).click();
const mimes=await p.evaluate(()=>["video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9","video/webm"].map(m=>m+':'+MediaRecorder.isTypeSupported(m)).join(' '));console.log('soporte:',mimes);
const t0=Date.now();await p.getByRole('button',{name:/Generar reel/}).click();
await p.getByRole('link',{name:'Descargar'}).waitFor({timeout:(dur+30)*1000});
console.log('grabación tardó',((Date.now()-t0)/1000).toFixed(1),'s');
const [dl]=await Promise.all([p.waitForEvent('download'),p.getByRole('link',{name:'Descargar'}).click()]);
const f=path.join(OUT,dl.suggestedFilename());await dl.saveAs(f);console.log('archivo:',dl.suggestedFilename(),(fs.statSync(f).size/1048576).toFixed(2),'MB');
console.log('errores:',errs.join(' | ')||'ninguno');await b.close();})().catch(e=>{console.error('FALLÓ',e.message);process.exit(1)});
