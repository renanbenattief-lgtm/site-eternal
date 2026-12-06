// Teste da página de portfólio. Uso: node tools/test/portfolio.js <pasta-saida> desktop|iphone|android [reduzido]
const { chromium, devices } = require('playwright');
const out = process.argv[2] || '/tmp/pf';
const mode = process.argv[3] || 'desktop';
const reducedOS = process.argv[4] === 'reduzido';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const opt = mode === 'iphone' ? { ...devices['iPhone 13'], deviceScaleFactor: 1 }
    : mode === 'android' ? { ...devices['Pixel 7'], deviceScaleFactor: 1 }
    : { viewport: { width: 1440, height: 860 }, deviceScaleFactor: 1 };
  const ctx = await browser.newContext({ ...opt, reducedMotion: reducedOS ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push('ERRO ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console ' + m.text()); });
  page.on('requestfailed', (r) => errors.push('falhou ' + r.url()));
  await page.goto('http://127.0.0.1:8765/portfolio', { waitUntil: 'load' });
  await page.waitForFunction(() => !document.body.classList.contains('is-loading'), null, { timeout: 15000 });
  const shot = (n) => page.screenshot({ path: `${out}/${mode}_${n}.jpg`, quality: 78, timeout: 120000 });
  await wait(400); await shot('00_abertura_inicio');
  await wait(3200); await shot('01_abertura');
  const info = await page.evaluate(() => ({
    reduced: document.documentElement.classList.contains('reduced'),
    cases: document.querySelectorAll('.pf-case').length,
    list: document.querySelectorAll('#pfList li').length,
    arts: document.querySelectorAll('.pf-case .pf-frame__screen svg.pf-art').length,
    telasReais: document.querySelectorAll('.pf-case .pf-frame__screen.has-shots').length,
    emptyArts: Array.from(document.querySelectorAll('.pf-case .pf-frame__screen')).filter((e) => e.classList.contains('has-shots') ? !e.querySelector('.pf-shots img') : (!e.querySelector('svg') || e.querySelector('svg').childElementCount < 5)).length,
    overflowX: document.documentElement.scrollWidth - window.innerWidth,
    headerW: Array.from(document.querySelectorAll('#header > *')).map((e) => Math.round(e.getBoundingClientRect().right)),
    filtros: Array.from(document.querySelectorAll('.pf-filter button')).map((b) => b.textContent.trim().replace(/\s+/g, ' ')),
  }));
  console.log(mode, JSON.stringify(info));
  const scrollTo = async (sel, off = 0) => {
    await page.evaluate(([s, o]) => { const el = document.querySelector(s); const y = el.getBoundingClientRect().top + window.scrollY + o; if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y); }, [sel, off]);
    await wait(2600);
  };
  await scrollTo('#indice', -60); await shot('02_indice');
  if (mode === 'desktop') {
    const b = await page.locator('#pfList li:nth-child(3) a').boundingBox();
    await page.mouse.move(b.x + 300, b.y + b.height / 2, { steps: 10 }); await wait(1300); await shot('03_indice_hover');
    await page.mouse.move(5, 5);
  }
  const ids = await page.evaluate(() => Array.from(document.querySelectorAll('.pf-case')).map((e) => e.id));
  let i = 0;
  for (const id of ids) {
    await scrollTo('#' + id, mode === 'desktop' ? -40 : -70);
    await shot('1' + String(i++).padStart(2, '0') + '_' + id);
  }
  await scrollTo('#conversa', -80); await shot('20_chamada');
  await page.evaluate(() => { const y = document.documentElement.scrollHeight; if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y); });
  await wait(2500); await shot('21_rodape');
  // filtro
  await scrollTo('#indice', -60);
  await page.click('.pf-filter button[data-cat="sistema"]'); await wait(900); await shot('30_filtro_sistemas');
  const f = await page.evaluate(() => ({ visiveis: Array.from(document.querySelectorAll('.pf-case:not([hidden])')).map((e) => e.querySelector('.pf-case__meta b').textContent + ' ' + e.id), lista: document.querySelectorAll('#pfList li:not([hidden])').length }));
  console.log('filtro sistemas', JSON.stringify(f));
  await page.click('.pf-filter button[data-cat="all"]'); await wait(400);
  // clique no índice leva ao trabalho
  await page.click('#pfList li:nth-child(5) a'); await wait(2600);
  const land = await page.evaluate(() => { const el = document.querySelectorAll('.pf-case')[4]; return { id: el.id, top: Math.round(el.getBoundingClientRect().top), lit: el.classList.contains('is-lit') }; });
  console.log('pulo', JSON.stringify(land));
  console.log('erros:', errors.length ? errors.slice(0, 8) : 'nenhum');
  await browser.close();
})();
