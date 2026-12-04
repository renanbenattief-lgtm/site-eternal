// Confere o cabeçalho em várias larguras: nada pode encostar na marca, quebrar linha ou vazar da tela.
// Uso: node tools/test/header.js [pasta-para-fotos]
const { chromium } = require('playwright');
const out = process.argv[2];
const widths = [320, 330, 331, 359, 360, 375, 389, 390, 393, 400, 401, 412, 430, 440, 441, 480, 520, 521, 600, 640, 641, 700, 760, 761, 768, 820, 900, 960, 961, 1000, 1024, 1079, 1080, 1100, 1180, 1200, 1280, 1339, 1340, 1366, 1440, 1535, 1536, 1680, 1920];
const pages = ['/', '/escritorio', '/portfolio'];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  let bad = 0;
  for (const p of pages) {
    const pg = await b.newPage({ viewport: { width: 1280, height: 800 } });
    await pg.goto('http://127.0.0.1:8765' + p, { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => !document.body.classList.contains('is-loading'), null, { timeout: 30000 }).catch(() => {});
    await pg.waitForTimeout(1500);
    for (const w of widths) {
      await pg.setViewportSize({ width: w, height: 800 });
      await pg.waitForTimeout(250);
      const r = await pg.evaluate(() => {
        const vis = (e) => { const s = getComputedStyle(e); const b = e.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && b.width > 0; };
        const brand = document.querySelector('.site-header .brand, .site-header a[class*="brand"], .site-header > a');
        const nav = document.querySelector('.site-header .nav');
        const kids = [...nav.children].filter(vis).map((e) => { const b = e.getBoundingClientRect(); return { t: (e.textContent || '').trim().slice(0, 14), l: Math.round(b.left), r: Math.round(b.right), h: Math.round(b.height), top: Math.round(b.top) }; });
        const bb = brand.getBoundingClientRect();
        const pad = parseFloat(getComputedStyle(document.querySelector('.site-header')).paddingRight);
        return { brandR: Math.round(bb.right), brandW: Math.round(bb.width), brandCss: Math.round(parseFloat(getComputedStyle(brand).width)), pad, kids, vw: document.documentElement.clientWidth, sw: document.documentElement.scrollWidth };
      });
      const first = r.kids[0], last = r.kids[r.kids.length - 1];
      const gap = first.l - r.brandR;
      let overlap = false;
      for (let i = 1; i < r.kids.length; i++) if (r.kids[i].l < r.kids[i - 1].r - 1) overlap = true;
      const tops = new Set(r.kids.map((k) => Math.round((k.top + k.h / 2) / 6)));
      const wrap = tops.size > 2 || r.kids.some((k) => k.h > 60);
      const off = last.r > r.vw - r.pad + 1.5 || r.sw > r.vw + 1;
      const flag = gap < 7.5 || overlap || wrap || off;
      if (flag) bad++;
      console.log((flag ? 'RUIM ' : 'ok   ') + p.padEnd(12) + String(w).padStart(5) + '  folga ' + String(gap).padStart(4) + '  marca ' + String(r.brandW).padStart(3) + '  itens ' + r.kids.length + '  fim ' + last.r + '/' + r.vw + (overlap ? ' SOBREPOE' : '') + (wrap ? ' QUEBRA' : '') + (off ? ' VAZA' : ''));
      if (out && (flag || [320, 360, 393, 430, 768, 1024, 1280, 1366, 1920].includes(w))) await pg.screenshot({ path: out + '/hdr_' + (p === '/' ? 'inicio' : p.slice(1)) + '_' + w + '.png', clip: { x: 0, y: 0, width: w, height: 90 } });
    }
    await pg.close();
  }
  await b.close();
  console.log(bad ? bad + ' problema(s)' : 'cabeçalho: tudo certo');
})();
