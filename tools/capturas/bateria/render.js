const { chromium } = require('playwright'); const path = require('path'); const http = require('http'); const fs = require('fs');
const dir = __dirname; const out = path.resolve(process.argv[2] || path.join(__dirname, 'saida')); fs.mkdirSync(out, { recursive: true });
const V = [
  { brand: 'Voltrix', ah: '60', c1: '#0b63ce', c2: '#06a6e0', yaw: '-0.55', line: 'ALTA PERFORMANCE' },
  { brand: 'Amperium', ah: '70', c1: '#c2410c', c2: '#f59e0b', yaw: '0.5', line: 'PARTIDA FORTE', tech: 'EFB · START-STOP' },
  { brand: 'Nordika', ah: '45', c1: '#15803d', c2: '#65a30d', yaw: '-0.35', line: 'LINHA URBANA' },
  { brand: 'Forza', ah: '150', c1: '#b91c1c', c2: '#7f1d1d', yaw: '0.45', w: '3.1', h: '1.9', d: '1.45', line: 'LINHA PESADA', tech: 'CAMINHÕES E ÔNIBUS' },
  { brand: 'Tensão Max', ah: '8', c1: '#4c1d95', c2: '#7c3aed', yaw: '-0.6', w: '1.5', h: '1.25', d: '0.95', line: 'PARA MOTOS', tech: 'SELADA · AGM' },
  { brand: 'Voltrix', ah: '95', c1: '#0f172a', c2: '#334155', yaw: '0.4', w: '2.8', h: '1.8', d: '1.35', line: 'PREMIUM', tech: 'AGM · START-STOP' },
];
// Fotos de bateria genéricas (marcas inventadas) para os anúncios de exemplo do marketplace.
// uso: node bateria/render.js bateria/saida   (precisa do npm install na pasta capturas)
const T3 = path.join(dir, '..', 'node_modules', 'three');
const srv = http.createServer((q, s) => { const u = decodeURIComponent(q.url.split('?')[0]);
  const f = u === '/three.module.js' ? path.join(T3, 'build', 'three.module.js') : u.startsWith('/jsm/') ? path.join(T3, 'examples', 'jsm', u.slice(5)) : path.join(dir, u); if (!fs.existsSync(f)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': f.endsWith('.js') ? 'text/javascript' : 'text/html' }); s.end(fs.readFileSync(f)); });
(async () => { await new Promise((r) => srv.listen(8790, r));
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); const pg = await b.newPage({ viewport: { width: 900, height: 900 } });
  pg.on('pageerror', (e) => console.log('erro', e.message));
  for (let i = 0; i < V.length; i++) { await pg.goto('http://127.0.0.1:8790/index.html?' + new URLSearchParams(V[i])); await pg.waitForFunction(() => document.title === 'pronto', null, { timeout: 60000 }); await pg.waitForTimeout(300); await pg.screenshot({ path: `${out}/bateria-${i + 1}.jpg`, type: 'jpeg', quality: 88 }); console.log('bateria', i + 1); }
  await b.close(); srv.close(); })();
