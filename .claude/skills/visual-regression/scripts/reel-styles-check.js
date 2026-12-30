const { chromium } = require('playwright'); const path=require('path'),fs=require('fs');
// Uso: SCRATCH=<carpeta con node_modules y photos/p1..p6.jpg> node reel-styles-check.js  (servir el repo en http://127.0.0.1:8765). Estilos y selección de fotos del reel.
const S=process.env.SCRATCH||__dirname,OUT=path.join(S,'out-reel2');fs.mkdirSync(OUT,{recursive:true});
const MAP={'react/18.2.0/umd/react.production.min.js':'node_modules/react/umd/react.production.min.js','react-dom/18.2.0/umd/react-dom.production.min.js':'node_modules/react-dom/umd/react-dom.production.min.js','babel-standalone/7.23.5/babel.min.js':'node_modules/@babel/standalone/babel.min.js','html2canvas/1.4.1/html2canvas.min.js':'node_modules/html2canvas/dist/html2canvas.min.js'};
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1440,height:1100}});
await c.route('https://cdnjs.cloudflare.com/**',r=>{const k=Object.keys(MAP).find(k=>r.request().url().includes(k));if(!k)return r.abort();r.fulfill({path:path.join(S,MAP[k]),contentType:'application/javascript'});});
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
await p.goto('http://127.0.0.1:8765/index.html',{waitUntil:'networkidle'});await p.waitForSelector('#root > div');
await p.setInputFiles('input[type=file]',[1,2,3,4,5,6].map(i=>path.join(S,'photos',`p${i}.jpg`)));await p.waitForTimeout(1000);
await p.getByRole('button',{name:/Reel/}).first().click();await p.waitForTimeout(800);
const dur=async()=>parseFloat(((await p.locator('.preview-col').innerText()).match(/\/ ([\d.]+) s/)||[])[1]);
const seek=async v=>{await p.locator('input[type=range]').evaluate((el,v)=>{const set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));},String(v));await p.waitForTimeout(250);};
console.log('duración 6 fotos (Amarillo):',await dur());
await p.getByRole('button',{name:'Foto 2 incluida'}).click();await p.getByRole('button',{name:'Foto 4 incluida'}).click();await p.waitForTimeout(200);
console.log('tras sacar 2 fotos:',await dur(), '| botones excluidos:',await p.locator('button[aria-pressed=false]').count());
await p.locator('.preview-col > div').first().screenshot({path:path.join(OUT,'panel.png')});
await p.getByRole('button',{name:'Usar todas'}).click();await p.waitForTimeout(200);console.log('usar todas:',await dur());
for(const st of ['Amarillo','Con precio','Editorial']){await p.getByRole('button',{name:st,exact:true}).click();await p.waitForTimeout(300);const d=await dur();
 for(const tt of [0.35,1.6,d-3.3,d-0.6]){await seek(tt);await p.locator('canvas').screenshot({path:path.join(OUT,`${st.replace(' ','_')}-${tt.toFixed(1)}.png`)});}
 console.log(st,'dur',d);}
console.log('errores:',errs.join(' | ')||'ninguno');await b.close();})().catch(e=>{console.error('FALLÓ',e.message);process.exit(1)});
