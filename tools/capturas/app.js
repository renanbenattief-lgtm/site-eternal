// Entra num sistema (login de exemplo) e captura telas. uso: node app.js '<json>'
// receita: {base, login:{path,email,pass,user,pw}, brand, vp, wait, shots:[{path,name,wait,js,y,click,noblur}]}
const { launch, blurBrand, shot, fontShim, sbProxy } = require('./lib.js');
const R = JSON.parse(process.argv[2]);
(async () => {
  const { b, ctx } = await launch(R.vp); await fontShim(ctx); if (R.sb) await sbProxy(ctx, R.sb); await require('./lib.js').tileShim(ctx); if (R.cdn) await require('./lib.js').cdnShim(ctx, R.cdn.map(([r, f]) => [new RegExp(r), f])); const pg = await ctx.newPage();
  const errs = []; pg.on('pageerror', (e) => errs.push(e.message.slice(0, 140)));
  pg.on('console', (m) => { if (m.type() === 'error' && !/favicon|WebSocket|websocket|ERR_/.test(m.text())) errs.push('console: ' + m.text().slice(0, 140)); });
  if (R.login) {
    await pg.goto(R.base + R.login.path, { waitUntil: 'load', timeout: 120000 }); await pg.waitForTimeout(R.wait || 4000);
    await pg.fill(R.login.email, R.login.user || 'equipe@exemplo.com.br'); await pg.fill(R.login.pass, R.login.pw || 'exemplo-123');
    await pg.keyboard.press('Enter'); await pg.waitForTimeout(6000); console.log('depois do login:', pg.url());
  }
  for (const s of R.shots) {
    if (s.path) { await pg.goto(R.base + s.path, { waitUntil: 'load', timeout: 120000 }); await pg.waitForTimeout(s.wait || R.wait || 5000); }
    if (s.click) { await pg.click(s.click, { timeout: 15000 }).catch((e) => console.log('clique falhou:', s.click)); await pg.waitForTimeout(2500); }
    if (s.js) { await pg.evaluate(s.js); await pg.waitForTimeout(1500); }
    if (s.y) { await pg.mouse.wheel(0, s.y); await pg.waitForTimeout(1200); }
    if (R.brand && !s.noblur) await blurBrand(pg, R.brand);
    await pg.waitForTimeout(300); await shot(pg, R.out + '/' + s.name + '.png');
    if (s.text) console.log('  texto:', (await pg.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 400))));
  }
  if (errs.length) console.log('erros:', [...new Set(errs)].slice(0, 6).join(' | '));
  await b.close();
})();
