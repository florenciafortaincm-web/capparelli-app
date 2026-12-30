// Visual/functional smoke test of capparelli-app without touching the repo.
// cdnjs requests are served from local npm copies (same versions).
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
// Usage: SCRATCH=/path/with/node_modules+photos node smoke.js  (serve repo at http://127.0.0.1:8765 first)
const S = process.env.SCRATCH || process.cwd(); const OUT = path.join(S, 'out'); fs.mkdirSync(OUT, { recursive: true });
const MAP = {
  'react/18.2.0/umd/react.production.min.js': 'node_modules/react/umd/react.production.min.js',
  'react-dom/18.2.0/umd/react-dom.production.min.js': 'node_modules/react-dom/umd/react-dom.production.min.js',
  'babel-standalone/7.23.5/babel.min.js': 'node_modules/@babel/standalone/babel.min.js',
  'html2canvas/1.4.1/html2canvas.min.js': 'node_modules/html2canvas/dist/html2canvas.min.js',
};
const log = [];
const L = (...a) => { const s = a.join(' '); log.push(s); console.log(s); };
function jpegSize(buf){ // read SOF dims
  let i=2; while(i<buf.length){ if(buf[i]!==0xFF){i++;continue;} const m=buf[i+1]; const len=buf.readUInt16BE(i+2);
    if(m>=0xC0&&m<=0xC3) return {h:buf.readUInt16BE(i+5),w:buf.readUInt16BE(i+7)}; i+=2+len; } return null; }

async function page(browser, opts){
  const ctx = await browser.newContext(opts);
  await ctx.route('https://cdnjs.cloudflare.com/**', r => {
    const u = r.request().url(); const k = Object.keys(MAP).find(k => u.includes(k));
    if (!k) return r.abort(); r.fulfill({ path: path.join(S, MAP[k]), contentType: 'application/javascript' });
  });
  const p = await ctx.newPage();
  p.on('console', m => { if (['error','warning'].includes(m.type())) L(`  [console.${m.type()}]`, m.text().slice(0,200)); });
  p.on('pageerror', e => L('  [pageerror]', e.message.slice(0,200)));
  p.on('requestfailed', r => L('  [reqfailed]', r.url().slice(0,100), r.failure()?.errorText));
  await p.goto('http://127.0.0.1:8765/index.html', { waitUntil: 'networkidle' });
  await p.waitForSelector('#root > div', { timeout: 20000 });
  return { ctx, p };
}
async function upload(p){
  const files = [1,2,3,4,5,6].map(i => path.join(S, 'photos', `p${i}.jpg`));
  await p.setInputFiles('input[type=file]', files);
  await p.waitForTimeout(800);
  // desde el 30/12/2026 las fotos subidas se seleccionan solas (no hacer click: las deseleccionaría)
  await p.waitForTimeout(500);
}
(async () => {
  const browser = await chromium.launch();
  // ---- Desktop
  L('== Desktop 1440x900');
  let { ctx, p } = await page(browser, { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, acceptDownloads: true });
  const fonts = await p.evaluate(async () => { await document.fonts.ready; return ['Proxima Nova','Nunito Sans','Lora','Inter'].map(f => f+':'+document.fonts.check(`700 12px "${f}"`)); });
  L('  fonts', fonts.join(' '));
  await p.screenshot({ path: path.join(OUT, 'desktop-initial.png') });
  await upload(p);
  const selCount = await p.$$eval('div[draggable=true]', e => e.length);
  L('  selected photos after upload+click:', selCount);
  // iterate story layouts
  const ids = ['P','K','M','H','L','G','B','D','I','N','R']; // set vigente desde el 30/12/2026
  for (const id of ids) {
    const thumb = p.locator(`div[title]`).filter({ has: p.locator(`span:text-is("${id}")`) }).first();
    await thumb.click(); await p.waitForTimeout(250);
    const prev = p.locator('.preview-col > div').first();
    await prev.screenshot({ path: path.join(OUT, `story-${id}.png`) });
  }
  // export story
  for (const id of ['P','L']) {
    await p.locator(`div[title]`).filter({ has: p.locator(`span:text-is("${id}")`) }).first().click();
    await p.waitForTimeout(300);
    const t0 = Date.now();
    const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 60000 }), p.getByText('Descargar imagen').click()]);
    const f = path.join(OUT, `export-story-${id}.jpg`); await dl.saveAs(f);
    L(`  export story ${id}:`, dl.suggestedFilename(), JSON.stringify(jpegSize(fs.readFileSync(f))), `${Date.now()-t0}ms`, `${(fs.statSync(f).size/1024)|0}KB`);
  }
  // variants
  const vb = p.getByText('Comparar variantes');
  if (await vb.count()) {
    await vb.click(); await p.waitForTimeout(6000);
    const imgs = await p.$$eval('.controls-col img', e => e.length);
    L('  variant thumbnails rendered:', imgs);
    await p.locator('.controls-col').screenshot({ path: path.join(OUT, 'variants.png') });
  }
  // suggestion
  await p.getByText('Sugerir layout').click().catch(()=>{}); await p.waitForTimeout(300);
  const sug = await p.$$eval('.controls-col button', bs => bs.filter(b => ['Aplicar','Activo'].includes(b.textContent)).length);
  L('  suggestion rows:', sug);
  // feed
  await p.getByRole('button', { name: /Feed/ }).click(); await p.waitForTimeout(400);
  const coverBox = await p.locator('.preview-col > div').nth(2).boundingBox();
  L('  feed cover preview box:', JSON.stringify(coverBox));
  await p.locator('.preview-col').screenshot({ path: path.join(OUT, 'feed-cover.png') });
  { const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 60000 }), p.getByText('Descargar imagen').click()]);
    const f = path.join(OUT, 'export-feed-cover.jpg'); await dl.saveAs(f); L('  export feed cover:', JSON.stringify(jpegSize(fs.readFileSync(f)))); }
  await p.getByText('›').first().click(); await p.waitForTimeout(300);
  { const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 60000 }), p.getByText('Descargar imagen').click()]);
    const f = path.join(OUT, 'export-feed-slide.jpg'); await dl.saveAs(f); L('  export feed slide:', JSON.stringify(jpegSize(fs.readFileSync(f)))); }
  // gallery
  if (await p.getByRole('button', { name: /Galería/ }).count()) { await p.getByRole('button', { name: /Galería/ }).click(); await p.waitForTimeout(400); } else { L('  galería desactivada: se omite'); }
  if (await p.getByRole('button', { name: /Galería/ }).count()) { const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 60000 }), p.getByText('Descargar imagen').click()]);
    const f = path.join(OUT, 'export-gal.jpg'); await dl.saveAs(f); L('  export gallery:', JSON.stringify(jpegSize(fs.readFileSync(f)))); }
  const mem = await p.evaluate(() => performance.memory ? Math.round(performance.memory.usedJSHeapSize/1048576)+'MB' : 'n/a');
  L('  JS heap after session:', mem);
  await ctx.close();

  // ---- Load timing (Babel transpile cost)
  L('== Load timing');
  ({ ctx, p } = await page(browser, { viewport: { width: 1440, height: 900 } }));
  const t = await p.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; return { domContentLoaded: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd) }; });
  L('  ', JSON.stringify(t));
  await ctx.close();

  // ---- Tablet / Mobile layouts
  for (const [name, vp] of [['ipad-portrait', { width: 820, height: 1180 }], ['ipad-landscape', { width: 1180, height: 820 }], ['iphone', { width: 390, height: 844 }]]) {
    L(`== ${name} ${vp.width}x${vp.height}`);
    ({ ctx, p } = await page(browser, { viewport: vp, deviceScaleFactor: 1, hasTouch: true, isMobile: name==='iphone' }));
    const ov = await p.evaluate(() => ({ docW: document.documentElement.scrollWidth, vw: innerWidth }));
    L('  horizontal overflow:', ov.docW > ov.vw ? `YES (${ov.docW}px > ${ov.vw}px)` : 'no');
    const pc = await p.locator('.preview-col').boundingBox(); L('  preview column box:', JSON.stringify(pc));
    await p.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: false });
    await ctx.close();
  }
  await browser.close();
  fs.writeFileSync(path.join(OUT, 'log.txt'), log.join('\n'));
})().catch(e => { console.error('FATAL', e); process.exit(1); });
