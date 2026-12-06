// Apoio para capturar telas reais dos projetos com a marca do cliente escondida.
const { chromium } = require('playwright');
exports.launch = async (vp) => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: vp || { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'pt-BR', timezoneId: 'America/Sao_Paulo' });
  return { b, ctx };
};
// desfoca logos (seletores) e palavras (regex) dentro da página, do jeito que um borrão de privacidade ficaria
exports.blurBrand = async (page, { sel = [], words = [], hide = [] } = {}) => {
  await page.evaluate(({ sel, words, hide }) => {
    const st = document.createElement('style');
    st.textContent = (sel.length ? sel.join(',') + '{filter:blur(7px) !important;}' : '') + (hide.length ? hide.join(',') + '{visibility:hidden !important;}' : '') + '.__bl{filter:blur(.3em);}';
    document.head.appendChild(st);
    if (!words.length) return;
    const re = new RegExp(words.join('|'), 'gi');
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = []; let n;
    while ((n = walk.nextNode())) { if (re.test(n.nodeValue) && !/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(n.parentNode.nodeName) && !(n.parentNode.classList && n.parentNode.classList.contains('__bl'))) nodes.push(n); re.lastIndex = 0; }
    nodes.forEach((t) => {
      const frag = document.createDocumentFragment(); let last = 0; const s = t.nodeValue; re.lastIndex = 0; let m;
      while ((m = re.exec(s))) { frag.appendChild(document.createTextNode(s.slice(last, m.index))); const sp = document.createElement('span'); sp.className = '__bl'; sp.textContent = m[0]; frag.appendChild(sp); last = m.index + m[0].length; }
      frag.appendChild(document.createTextNode(s.slice(last))); t.parentNode.replaceChild(frag, t);
    });
  }, { sel, words, hide });
};
exports.shot = async (page, file) => { await page.screenshot({ path: file, type: 'png', timeout: 120000 }); console.log('ok', file.split('/').pop()); };

// Fontes: o Google Fonts não é alcançável daqui; as mesmas famílias são servidas de cópias locais.
const fs = require('fs'); const path = require('path');
const FS = path.join(__dirname, 'node_modules', '@fontsource');
exports.fontShim = async (ctx) => {
  await ctx.route(/fonts\.googleapis\.com\/css/, (route) => {
    const u = new URL(route.request().url()); let css = '';
    for (const fam of u.searchParams.getAll('family')) {
      const name = fam.split(':')[0]; const slug = name.toLowerCase().replace(/\s+/g, '-');
      if (slug === 'archivo') {
        for (const st of ['normal', 'italic']) css += `@font-face{font-family:'Archivo';font-style:${st};font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url(https://fonts.gstatic.com/__local/-variable/archivo/files/archivo-latin-wdth-${st}.woff2) format('woff2');}\n`;
        continue;
      }
      const dir = path.join(FS, slug, 'files'); if (!fs.existsSync(dir)) { console.log('fonte sem cópia local:', name); continue; }
      for (const f of fs.readdirSync(dir)) { const m = f.match(new RegExp('^' + slug + '-latin-(\\d+)-(normal|italic)\\.woff2$')); if (m) css += `@font-face{font-family:'${name}';font-style:${m[2]};font-weight:${m[1]};font-display:swap;src:url(https://fonts.gstatic.com/__local/${slug}/files/${f}) format('woff2');}\n`; }
    }
    route.fulfill({ status: 200, contentType: 'text/css', headers: { 'access-control-allow-origin': '*' }, body: css });
  });
  await ctx.route(/fonts\.gstatic\.com\/__local\//, (route) => {
    const rel = route.request().url().split('/__local/')[1].split('?')[0];
    const f = rel.startsWith('-variable/') ? path.join(__dirname, 'node_modules', '@fontsource-variable', rel.slice(10)) : path.join(FS, rel);
    route.fulfill({ status: 200, contentType: 'font/woff2', headers: { 'access-control-allow-origin': '*' }, body: fs.readFileSync(f) });
  });
};

// Qualquer chamada ao Supabase de verdade é desviada para o de exemplo (nunca sai daqui).
exports.sbProxy = async (ctx, port) => {
  await ctx.route(/^https:\/\/[a-z0-9]+\.supabase\.co\//, async (route) => {
    const rq = route.request(); const u = new URL(rq.url());
    if (u.pathname.startsWith('/realtime')) return route.abort();
    try {
      const h = Object.assign({}, rq.headers()); delete h.host; delete h['content-length'];
      const r = await fetch('http://127.0.0.1:' + port + u.pathname + u.search, { method: rq.method(), headers: h, body: ['GET', 'HEAD'].includes(rq.method()) ? undefined : rq.postData() });
      const buf = Buffer.from(await r.arrayBuffer()); const hh = {}; r.headers.forEach((v, k) => { hh[k] = v; });
      route.fulfill({ status: r.status, headers: hh, body: buf });
    } catch (e) { route.abort(); }
  });
};

// Mapas: as peças do mapa de fundo não são alcançáveis daqui; entra um fundo liso e os dados do sistema ficam por cima.
exports.tileShim = async (ctx) => { const t = fs.readFileSync(path.join(__dirname, 'tile.png')); await ctx.route(/tile\.openstreetmap\.org|basemaps\.cartocdn\.com|tiles\.stadiamaps\.com/, (r) => r.fulfill({ status: 200, contentType: 'image/png', body: t })); };

// Scripts de CDN que não são alcançáveis daqui: servidos de cópias locais idênticas.
exports.cdnShim = async (ctx, map) => { for (const [re, file] of map) await ctx.route(re, (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(file) })); };
