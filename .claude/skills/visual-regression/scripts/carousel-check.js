// Prueba de los cambios del 30/12/2026: marca única, sin agentes, 9 layouts, 6 carruseles.
// Uso: SCRATCH=<carpeta con node_modules y photos/p1..p6.jpg> node carousel-check.js  (servir el repo en http://127.0.0.1:8765)
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const S = process.env.SCRATCH || process.cwd(); const OUT = path.join(S, 'out2'); fs.mkdirSync(OUT, { recursive: true });
const MAP = {
  'react/18.2.0/umd/react.production.min.js': 'node_modules/react/umd/react.production.min.js',
  'react-dom/18.2.0/umd/react-dom.production.min.js': 'node_modules/react-dom/umd/react-dom.production.min.js',
  'babel-standalone/7.23.5/babel.min.js': 'node_modules/@babel/standalone/babel.min.js',
  'html2canvas/1.4.1/html2canvas.min.js': 'node_modules/html2canvas/dist/html2canvas.min.js',
};
const errs = [];
function jpegSize(buf){ let i=2; while(i<buf.length){ if(buf[i]!==0xFF){i++;continue;} const m=buf[i+1]; const len=buf.readUInt16BE(i+2);
  if(m>=0xC0&&m<=0xC3) return {h:buf.readUInt16BE(i+5),w:buf.readUInt16BE(i+7)}; i+=2+len; } return null; }
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, acceptDownloads: true });
  await ctx.route('https://cdnjs.cloudflare.com/**', r => { const u=r.request().url(); const k=Object.keys(MAP).find(k=>u.includes(k)); if(!k) return r.abort(); r.fulfill({ path: path.join(S, MAP[k]), contentType: 'application/javascript' }); });
  const p = await ctx.newPage();
  p.on('pageerror', e => errs.push('pageerror: ' + e.message.slice(0,200)));
  p.on('console', m => { if (m.type()==='error') errs.push('console: ' + m.text().slice(0,200)); });
  await p.goto('http://127.0.0.1:8765/index.html', { waitUntil: 'networkidle' });
  await p.waitForSelector('#root > div', { timeout: 20000 });
  const body = await p.evaluate(() => document.body.innerText);
  console.log('Artigue en UI:', /artigue/i.test(body), '| Agentes en UI:', /agente/i.test(body), '| Galería tab:', /Galer[ií]a/.test(body));
  await p.setInputFiles('input[type=file]', [1,2,3,4,5,6].map(i => path.join(S,'photos',`p${i}.jpg`)));
  await p.waitForTimeout(1200);
  const sel = await p.$$eval('div[draggable=true]', e => e.length);
  console.log('fotos autoseleccionadas:', sel);
  // reordenar: mover la foto 2 antes
  const moved = await p.locator('button[aria-label="Mover antes"]').nth(1).click().then(()=>true).catch(()=>false);
  console.log('botón ordenar OK:', moved);
  await p.screenshot({ path: path.join(OUT, 'desktop.png') });
  // layouts de historia
  const ids = ['P','K','M','H','L','G','B','D','I','N','R'];
  for (const id of ids) {
    const th = p.locator('div[title]').filter({ has: p.locator(`span:text-is("${id}")`) }).first();
    if (!(await th.count())) { console.log('falta miniatura', id); continue; }
    await th.click(); await p.waitForTimeout(250);
    await p.locator('.preview-col > div').first().screenshot({ path: path.join(OUT, `story-${id}.png`) });
  }
  const gone = [];
  for (const id of ['A','C','E','F','J','O']) if (await p.locator('div[title]').filter({ has: p.locator(`span:text-is("${id}")`) }).count()) gone.push(id);
  console.log('layouts eliminados todavía visibles:', gone.join(',') || 'ninguno');
  // export historia
  let [dl] = await Promise.all([p.waitForEvent('download'), p.getByText(/Descargar/).first().click()]);
  let f = path.join(OUT, 'export-story.jpg'); await dl.saveAs(f); console.log('export historia', JSON.stringify(jpegSize(fs.readFileSync(f))), dl.suggestedFilename());
  // variantes
  const vb = p.getByText(/Comparar variantes/).first();
  if (await vb.count()) { await vb.click(); await p.waitForTimeout(3000); const n = await p.$$eval('img[alt*="ariante"], img[src^="data:image/jpeg"]', e=>e.length); console.log('imgs variantes (data jpeg):', n); }
  // feed
  await p.getByRole('button', { name: /Feed/ }).first().click(); await p.waitForTimeout(400);
  const types = ['Clásico','Tour por ambientes','Datos primero','Collage','Precio destacado','Minimal'];
  for (const t of types) {
    const btn = p.locator('button').filter({ has: p.locator(`div:text-is("${t}")`) }).first();
    const dis = await btn.isDisabled(); await btn.click({ force: true }); await p.waitForTimeout(300);
    const info = await p.locator('.preview-col').innerText();
    const m = info.match(/Slide \d+ \/ (\d+)/); const total = m ? +m[1] : 0;
    const names = [];
    for (let i = 0; i < total; i++) {
      const sub = await p.locator('.preview-col').innerText(); names.push((sub.match(/· ([^\n]+)/)||[])[1]);
      const pv = p.locator('.preview-col > div').nth(2);
      const bb = await pv.boundingBox();
      await pv.screenshot({ path: path.join(OUT, `car-${t.replace(/\s/g,'_')}-${String(i+1).padStart(2,'0')}.png`) });
      if (i===0) console.log(`  [${t}] preview ${Math.round(bb.width)}x${Math.round(bb.height)}`);
      if (i < total-1) { await p.locator('.preview-col button:has-text("›")').first().click(); await p.waitForTimeout(150); }
    }
    console.log(`${t}: deshabilitado=${dis} slides=${total} ->`, names.join(' | '));
    // export de la última slide y de la primera
    [dl] = await Promise.all([p.waitForEvent('download'), p.getByText(/Descargar/).first().click()]);
    f = path.join(OUT, `export-${t.replace(/\s/g,'_')}-last.jpg`); await dl.saveAs(f);
    console.log('   export cierre', JSON.stringify(jpegSize(fs.readFileSync(f))), dl.suggestedFilename());
    await p.locator('.preview-col > div').nth(1).locator('div').first().click(); await p.waitForTimeout(200);
    [dl] = await Promise.all([p.waitForEvent('download'), p.getByText(/Descargar/).first().click()]);
    f = path.join(OUT, `export-${t.replace(/\s/g,'_')}-cover.jpg`); await dl.saveAs(f);
    console.log('   export portada', JSON.stringify(jpegSize(fs.readFileSync(f))), dl.suggestedFilename());
  }
  // sin precio: "Precio destacado" se deshabilita
  await p.locator('input[placeholder="237.000"]').fill('');
  await p.waitForTimeout(200);
  console.log('Precio destacado deshabilitado sin precio:', await p.locator('button').filter({ has: p.locator('div:text-is("Precio destacado")') }).first().isDisabled());
  console.log('ERRORES:', errs.length ? errs.join('\n') : 'ninguno');
  await browser.close();
})().catch(e => { console.error('FALLÓ', e.message); console.log(errs.join('\n')); process.exit(1); });
