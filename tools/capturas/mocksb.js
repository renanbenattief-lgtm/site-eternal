// Supabase de mentira para abrir os sistemas com dados de exemplo (nada daqui fala com banco de verdade).
// uso: node mocksb.js <fixture.js> <porta>     | registra cada pedido em <fixture>.log
const http = require('http'); const fs = require('fs'); const path = require('path'); const crypto = require('crypto');
const fxPath = path.resolve(process.argv[2]); const port = +process.argv[3] || 54321;
const FX = require(fxPath); const logf = fxPath.replace(/\.js$/, '.log'); fs.writeFileSync(logf, '');
const log = (s) => fs.appendFileSync(logf, s + '\n');
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const user = Object.assign({ id: '11111111-1111-4111-8111-111111111111', aud: 'authenticated', role: 'authenticated', email: 'admin@exemplo.com.br', email_confirmed_at: '2026-01-10T12:00:00Z', app_metadata: { provider: 'email' }, user_metadata: {}, created_at: '2026-01-10T12:00:00Z' }, FX.user || {});
const jwt = () => { const h = b64({ alg: 'HS256', typ: 'JWT' }); const p = b64({ sub: user.id, aud: 'authenticated', role: 'authenticated', email: user.email, exp: Math.floor(Date.now() / 1000) + 86400, iat: Math.floor(Date.now() / 1000), session_id: 's1', app_metadata: user.app_metadata, user_metadata: user.user_metadata }); return h + '.' + p + '.' + crypto.createHmac('sha256', 'x').update(h + '.' + p).digest('base64url'); };
const session = () => ({ access_token: jwt(), token_type: 'bearer', expires_in: 86400, expires_at: Math.floor(Date.now() / 1000) + 86400, refresh_token: 'r1', user });
const num = (v) => (v !== '' && v != null && !isNaN(v) ? +v : null);
const cmp = (a, b) => { const x = num(a), y = num(b); if (x != null && y != null) return x - y; return String(a ?? '').localeCompare(String(b ?? '')); };
function test(row, col, expr) {
  let neg = false; if (expr.startsWith('not.')) { neg = true; expr = expr.slice(4); }
  const i = expr.indexOf('.'); const op = expr.slice(0, i); const val = expr.slice(i + 1); const v = col.split('->>').reduce((o, k) => (o == null ? o : o[k]), row); let r;
  if (op === 'eq') r = String(v) === val; else if (op === 'neq') r = String(v) !== val;
  else if (op === 'in') r = val.replace(/^\(|\)$/g, '').split(',').map((s) => s.replace(/^"|"$/g, '')).includes(String(v));
  else if (op === 'is') r = val === 'null' ? v == null : String(v) === val;
  else if (op === 'gte') r = v != null && cmp(v, val) >= 0; else if (op === 'lte') r = v != null && cmp(v, val) <= 0; else if (op === 'gt') r = v != null && cmp(v, val) > 0; else if (op === 'lt') r = v != null && cmp(v, val) < 0;
  else if (op === 'ilike' || op === 'like') r = new RegExp('^' + val.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/[*%]/g, '.*') + '$', 'i').test(String(v ?? ''));
  else if (op === 'cs') r = val.replace(/^\{|\}$/g, '').split(',').every((s) => (v || []).map(String).includes(s.replace(/^"|"$/g, '')));
  else r = true;
  return neg ? !r : r;
}
const send = (res, code, body, extra) => { const h = Object.assign({ 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'access-control-expose-headers': 'content-range, x-total-count', 'content-type': 'application/json' }, extra || {}); res.writeHead(code, h); res.end(body == null ? '' : typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body)); };
const PIX = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYGD4DwABBAEAwS2OUAAAAABJRU5ErkJggg==', 'base64');
http.createServer((req, res) => {
  let raw = ''; req.on('data', (c) => (raw += c)); req.on('end', () => {
    const u = new URL(req.url, 'http://x'); const p = u.pathname; let body = null; try { body = raw ? JSON.parse(raw) : null; } catch (e) {}
    if (req.method === 'OPTIONS') return send(res, 204, null);
    if (p.startsWith('/auth/v1/')) {
      log('AUTH ' + req.method + ' ' + p + u.search);
      if (p.endsWith('/user')) return send(res, 200, user);
      if (p.endsWith('/token')) return send(res, 200, session());
      if (p.includes('jwks')) return send(res, 200, { keys: [] });
      if (p.endsWith('/logout')) return send(res, 204, null);
      return send(res, 200, {});
    }
    if (p.startsWith('/rest/v1/rpc/')) { const fn = p.split('/').pop(); const f = (FX.rpc || {})[fn]; log('RPC ' + fn + ' ' + raw.slice(0, 200) + (f === undefined ? '  (sem exemplo)' : '')); return send(res, 200, typeof f === 'function' ? f(body || Object.fromEntries(u.searchParams)) : f === undefined ? null : f); }
    if (p.startsWith('/rest/v1/')) {
      const t = p.split('/').pop(); const known = Object.prototype.hasOwnProperty.call(FX.tables || {}, t); let rows = known ? [...FX.tables[t]] : [];
      const single = (req.headers.accept || '').includes('vnd.pgrst.object');
      if (req.method !== 'GET' && req.method !== 'HEAD') { log(req.method + ' ' + t + ' ' + raw.slice(0, 160)); const out = Array.isArray(body) ? body : body ? [body] : []; out.forEach((r) => { if (!r.id) r.id = crypto.randomUUID(); }); return send(res, req.method === 'POST' ? 201 : 200, single ? out[0] || {} : out); }
      for (const [k, v] of u.searchParams) { if (['select', 'order', 'limit', 'offset', 'on_conflict', 'columns', 'or', 'and'].includes(k) || k.includes('.')) continue; rows = rows.filter((r) => test(r, k, v)); }
      const ord = u.searchParams.get('order'); if (ord) { const ks = ord.split(',').map((s) => s.split('.')); rows.sort((a, b) => { for (const [c, dir] of ks) { const d = cmp(a[c], b[c]); if (d) return dir === 'desc' ? -d : d; } return 0; }); }
      const total = rows.length; let off = +(u.searchParams.get('offset') || 0); let lim = u.searchParams.get('limit'); const range = req.headers.range;
      if (range) { const m = range.match(/(\d+)-(\d*)/); if (m) { off = +m[1]; if (m[2] !== '') lim = +m[2] - off + 1; } }
      if (lim != null) rows = rows.slice(off, off + +lim); else if (off) rows = rows.slice(off);
      log((known ? 'GET ' : 'GET? ') + t + ' ' + decodeURIComponent(u.search).slice(0, 220) + ' -> ' + rows.length + (single ? ' (um)' : ''));
      const cr = { 'content-range': (rows.length ? off + '-' + (off + rows.length - 1) : '*') + '/' + total };
      if (req.method === 'HEAD') return send(res, 200, null, cr);
      if (single) return rows.length ? send(res, 200, rows[0], cr) : send(res, 406, { code: 'PGRST116', details: 'The result contains 0 rows', hint: null, message: 'JSON object requested, multiple (or no) rows returned' });
      return send(res, 200, rows, cr);
    }
    if (p.startsWith('/storage/v1/')) {
      log('STORAGE ' + req.method + ' ' + p.slice(0, 140));
      if (req.method === 'POST' && p.includes('/object/sign')) { if (Array.isArray(body && body.paths)) return send(res, 200, body.paths.map((x) => ({ path: x, signedURL: '/object/arquivo/' + encodeURIComponent(x), error: null }))); return send(res, 200, { signedURL: '/object/arquivo/' + encodeURIComponent(p.split('/object/sign/')[1] || 'x') }); }
      const key = decodeURIComponent(p).split('/').pop(); const f = FX.files && (FX.files[key] || FX.files['*']);
      if (f && fs.existsSync(f)) return send(res, 200, fs.readFileSync(f), { 'content-type': f.endsWith('.png') ? 'image/png' : f.endsWith('.webp') ? 'image/webp' : 'image/jpeg' });
      return send(res, 200, PIX, { 'content-type': 'image/png' });
    }
    if (p.startsWith('/functions/v1/')) { const fn = p.split('/').pop(); log('FN ' + fn + ' ' + raw.slice(0, 160)); const f = (FX.fn || {})[fn]; return send(res, 200, typeof f === 'function' ? f(body) : f || {}); }
    log('?? ' + req.method + ' ' + p); send(res, 404, { message: 'nada aqui' });
  });
}).listen(port, '127.0.0.1', () => console.log('supabase de exemplo na porta', port));
