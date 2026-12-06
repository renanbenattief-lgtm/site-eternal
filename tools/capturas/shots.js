// Captura telas de um site a partir de uma receita. uso: node shots.js '<json>'
// receita: {url, out, brand:{sel,words,hide}, vp, wait, shots:[{name, y, sel, js, wait}]}
const { launch, blurBrand, shot, fontShim } = require('./lib.js');
const R = JSON.parse(process.argv[2]);
(async () => {
  const { b, ctx } = await launch(R.vp); await fontShim(ctx); const pg = await ctx.newPage();
  const errs = []; pg.on('pageerror', (e) => errs.push(e.message.slice(0, 100)));
  await pg.goto(R.url, { waitUntil: 'load', timeout: 90000 }); await pg.waitForTimeout(R.wait || 5000);
  for (const s of R.shots) {
    if (s.goto) { await pg.goto(s.goto, { waitUntil: 'load', timeout: 90000 }); await pg.waitForTimeout(R.wait || 5000); }
    if (s.js) { await pg.evaluate(s.js); await pg.waitForTimeout(1200); }
    let y = s.y;
    if (s.sel) y = await pg.evaluate(([q, off]) => { const e = document.querySelector(q); return Math.max(0, Math.round(e.getBoundingClientRect().top + window.scrollY + (off || 0))); }, [s.sel, s.off]);
    if (y != null) { let d = y - await pg.evaluate(() => window.scrollY); while (Math.abs(d) > 1) { const st = Math.sign(d) * Math.min(450, Math.abs(d)); await pg.mouse.wheel(0, st); await pg.waitForTimeout(130); d -= st; } }
    await pg.waitForTimeout(s.wait || 1800);
    if (R.brand) await blurBrand(pg, R.brand);
    await pg.waitForTimeout(300); await shot(pg, R.out + '/' + s.name + '.png');
  }
  if (errs.length) console.log('erros:', errs.slice(0, 3).join(' | '));
  await b.close();
})();
