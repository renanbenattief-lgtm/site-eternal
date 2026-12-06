// Confere a prévia montada por tools/build_preview.py do jeito que ela é publicada:
// a inicial embrulhada num esqueleto simples e as outras páginas como arquivos .html.
// Uso: node tools/test/preview.js <pasta-da-previa> [pasta-para-fotos]
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');
const dir = path.resolve(process.argv[2] || '../previa-eternal');
const shots = process.argv[3];
const root = path.resolve(__dirname, '..', '..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.mp3': 'audio/mpeg', '.json': 'application/json', '.woff2': 'font/woff2' };
const skeleton = '<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>body{margin:0;padding:0;background:#fff;color:#000}img{max-width:100%}</style></head><body>\n';
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  let f = path.join(dir, p);
  if (!fs.existsSync(f)) f = path.join(root, p);            // imagens, vídeos e sons vêm do projeto
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  let body = fs.readFileSync(f);
  if (p === '/index.html') body = Buffer.concat([Buffer.from(skeleton), body, Buffer.from('</body></html>')]);
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
  res.end(body);
});
(async () => {
  await new Promise((r) => srv.listen(8791, r));
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  let bad = 0;
  for (const [label, vp] of [['computador', { width: 1440, height: 900 }], ['celular', { width: 393, height: 852 }]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: label === 'celular', isMobile: label === 'celular' });
    const pg = await ctx.newPage();
    const errs = [];
    pg.on('pageerror', (e) => errs.push('erro: ' + e.message));
    pg.on('console', (m) => { if (m.type() === 'error' && !/favicon|apple-touch|404/.test(m.text())) errs.push('console: ' + m.text()); });
    pg.on('requestfailed', (r) => { if (!/\.mp4|\.mp3/.test(r.url())) errs.push('falhou: ' + r.url()); });
    pg.on('response', (r) => { if (r.status() === 404 && !/apple-touch|og\.jpg/.test(r.url())) errs.push('404: ' + r.url()); });
    const ready = async () => { await pg.waitForFunction(() => !document.body.classList.contains('is-loading'), null, { timeout: 40000 }); await pg.waitForTimeout(1800); };
    const snap = async (n) => { if (shots) await pg.screenshot({ path: path.join(shots, 'previa_' + label + '_' + n + '.jpg'), quality: 80, timeout: 120000 }); };
    const go = async (sel, want) => {
      // o link do cabeçalho leva para a outra página (com a cortina do site no meio)
      await pg.evaluate((s) => { const a = [...document.querySelectorAll(s)].find((e) => e.getBoundingClientRect().width > 0) || document.querySelector(s); a.click(); }, sel);
      await pg.waitForURL('**/' + want, { timeout: 20000 });
      await ready();
    };
    await pg.goto('http://127.0.0.1:8791/', { waitUntil: 'domcontentloaded' });
    await ready(); await snap('1_inicio');
    const navHome = await pg.evaluate(() => [...document.querySelectorAll('.site-header .nav a')].map((a) => a.getAttribute('href')));
    await go('.site-header a[href="portfolio.html"]', 'portfolio.html');
    const pf = await pg.evaluate(() => ({ cases: document.querySelectorAll('.pf-case').length, arts: [...document.querySelectorAll('.pf-case .pf-frame__screen')].filter((e) => e.querySelector('svg, img')).length, list: document.querySelectorAll('#pfList li').length, fonts: document.fonts.check('600 20px "Manrope Variable"'), reduced: document.documentElement.classList.contains('reduced') }));
    await snap('2_portfolio');
    await pg.evaluate(() => document.querySelector('#pfList a').click()); await pg.waitForTimeout(2600); await snap('3_trabalho');
    await go('.site-header a[href="escritorio.html"]', 'escritorio.html'); await snap('4_escritorio');
    await go('.site-header a[href="portfolio.html"]', 'portfolio.html');
    await go('.site-header a.brand', 'index.html');
    const ok = pf.cases === 11 && pf.arts === 11 && pf.list === 11 && pf.fonts && !pf.reduced && !errs.length;
    if (!ok) bad++;
    console.log(label, JSON.stringify(pf), 'menu da inicial:', navHome.join(' '));
    console.log(errs.length ? errs.slice(0, 12).join('\n') : 'sem erros');
    await ctx.close();
  }
  await b.close(); srv.close();
  console.log(bad ? 'PRÉVIA COM PROBLEMA' : 'prévia: tudo certo');
  process.exit(bad ? 1 : 0);
})();
