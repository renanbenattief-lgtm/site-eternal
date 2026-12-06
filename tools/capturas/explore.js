// uso: node explore.js <url> <pasta> <prefixo> [passo] [max]
const { launch } = require('./lib.js');
const [url, out, pre, stepArg, maxArg] = process.argv.slice(2);
(async () => {
  const { b, ctx } = await launch(); await require('./lib.js').fontShim(ctx); const pg = await ctx.newPage();
  const fails = new Set(); pg.on('requestfailed', (r) => fails.add(new URL(r.url()).host)); const errs = []; pg.on('pageerror', (e) => errs.push(e.message.slice(0, 120)));
  await pg.goto(url, { waitUntil: 'load', timeout: 90000 }); await pg.waitForTimeout(5000);
  const H = await pg.evaluate(() => document.documentElement.scrollHeight); const step = +stepArg || 900; const max = +maxArg || 12;
  console.log('altura', H, 'falhas de rede:', [...fails].join(' '), 'erros:', errs.slice(0, 3).join(' | '));
  console.log('fontes:', await pg.evaluate(() => [...new Set([...document.querySelectorAll('h1,h2,p,a,button')].slice(0, 80).map((e) => getComputedStyle(e).fontFamily.split(',')[0].trim()))].join(' ; ')));
  let n = 0;
  for (let y = 0; y < H && n < max; y += step, n++) {
    let cur = await pg.evaluate(() => window.scrollY); let d = y - cur;
    while (Math.abs(d) > 1) { const s = Math.sign(d) * Math.min(450, Math.abs(d)); await pg.mouse.wheel(0, s); await pg.waitForTimeout(140); d -= s; }
    await pg.waitForTimeout(1500);
    await pg.screenshot({ path: `${out}/${pre}_${String(n).padStart(2, '0')}_y${y}.jpg`, quality: 55, timeout: 120000 });
  }
  await b.close();
})();
