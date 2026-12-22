// Mock genérico do Supabase (PostgREST + auth + storage) para testar o Studio construído, sem tocar em dados reais.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import zlib from 'node:zlib';
export const SUPA = 'https://cwdjpcebyhwcdwwwazev.supabase.co';
export const UID = '11111111-1111-4111-8111-111111111111';
const crcT = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (b) => { let c = 0xffffffff; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const chunk = (t, d) => { const len = Buffer.alloc(4); len.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
export const png = (w, h, rgb) => { const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2; const raw = Buffer.alloc((w * 3 + 1) * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const o = y * (w * 3 + 1) + 1 + x * 3; raw[o] = (rgb[0] + x) & 255; raw[o + 1] = (rgb[1] + y) & 255; raw[o + 2] = rgb[2]; } return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]); };

const parseVal = (v) => (v === 'null' ? null : v === 'true' ? true : v === 'false' ? false : v);
function match(row, key, cond) {
  const [op, ...rest] = cond.split('.'); const v = rest.join('.');
  const x = key.split(/->>?/).reduce((o, k) => o?.[k], row); // coluna ou campo de um JSON (data->>x)
  if (op === 'eq') return String(x) === v;
  if (op === 'neq') return String(x) !== v;
  if (op === 'is') return v === 'null' ? x == null : x === parseVal(v);
  if (op === 'in') { const list = v.replace(/^\(|\)$/g, '').split(',').map((s) => s.replace(/^"|"$/g, '')); return list.includes(String(x)); }
  if (op === 'not') { const [op2, ...r2] = rest; return !match(row, key, `${op2}.${r2.join('.')}`); }
  return true;
}
// pro: false = o mapa de luz como as pessoas o veem; por omissão os testes usam o modo completo (Lux e mapa de calor)
export async function launch(db, { rpc = {}, log = [], files = {}, args = [], pro = true } = {}) {
  const fs = await import('node:fs');
  const local = (p) => { const k = decodeURIComponent(p).replace(/^.*?\/object\/(sign\/|public\/|authenticated\/)?/, '').replace(/^studio-files\//, ''); return files[k] ? fs.readFileSync(files[k]) : null; };
  const b = await chromium.launch({ args });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const session = { access_token: 'x.' + Buffer.from(JSON.stringify({ sub: UID, exp: 4102444800 })).toString('base64url') + '.y', token_type: 'bearer', expires_in: 3600, expires_at: 4102444800, refresh_token: 'r', user: { id: UID, email: 'teste@exemplo.pt', aud: 'authenticated', role: 'authenticated' } };
  if (pro) await ctx.addInitScript(() => { try { localStorage.setItem('portal-lm-pro', '1'); } catch { /* nada */ } });
  await ctx.addInitScript((s) => { try { localStorage.setItem('portal-studio-auth', JSON.stringify(s)); } catch {} }, session);
  await ctx.route(/picsum\.photos|\/storage\/v1\/object\/(sign\/)?[^?]+\.(png|webp|jpg)\?token/, (r) => { const f = local(new URL(r.request().url()).pathname); return r.fulfill({ status: 200, contentType: f ? 'image/jpeg' : 'image/png', headers: { 'access-control-allow-origin': '*' }, body: f || png(64, 36, [200, 90, 140]) }); });
  await ctx.route((u) => u.href.startsWith(SUPA), async (route) => {
    const req = route.request(); const u = new URL(req.url()); const m = req.method();
    const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'access-control-expose-headers': '*' };
    if (m === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    const json = (body, status = 200, extra = {}) => route.fulfill({ status, headers: { ...cors, 'content-type': 'application/json', ...extra }, body: JSON.stringify(body) });
    const p = u.pathname;
    if (p.startsWith('/auth/v1/user')) return json(session.user);
    if (p.startsWith('/auth/v1/')) return json(session);
    if (p.startsWith('/functions/v1/')) return json({});
    if (p.startsWith('/storage/v1/object/sign/') && m === 'GET') { const f = local(p); return route.fulfill({ status: 200, headers: cors, contentType: f ? 'image/jpeg' : 'image/png', body: f || png(64, 36, [200, 90, 140]) }); }
    if (p.startsWith('/storage/v1/object/sign/')) {
      const body = req.postDataJSON?.() || {};
      if (body.paths) return json(body.paths.map((x) => ({ path: x, signedURL: `/object/sign/${x}?token=t`, error: null })));
      return json({ signedURL: `${p.replace('/storage/v1', '')}?token=t` });
    }
    if (p.startsWith('/storage/v1/object/')) { if (m === 'POST' || m === 'PUT') { log.push({ upload: p }); return json({ Key: p.replace('/storage/v1/object/', '') }); } { const f = local(p); return route.fulfill({ status: 200, headers: cors, contentType: f ? 'image/jpeg' : 'image/png', body: f || png(64, 36, [200, 90, 140]) }); } }
    if (p.startsWith('/storage/v1/')) return json([]);
    if (p.startsWith('/rest/v1/rpc/')) {
      const fn = p.split('/').pop(); const args = m === 'GET' ? Object.fromEntries(u.searchParams) : req.postDataJSON?.() || {};
      log.push({ rpc: fn });
      if (rpc[fn]) return json(await rpc[fn](args, db));
      return json(null);
    }
    if (p.startsWith('/rest/v1/')) {
      const table = p.split('/').pop(); const rows = (db[table] ||= []);
      const filters = [...u.searchParams.entries()].filter(([k]) => !['select', 'order', 'limit', 'offset', 'on_conflict', 'columns'].includes(k));
      const pick = () => rows.filter((r) => filters.every(([k, v]) => k === 'or' || k === 'and' || match(r, k, v)));
      const single = (req.headers()['accept'] || '').includes('vnd.pgrst.object');
      if (m === 'GET' || m === 'HEAD') {
        let out = pick(); const lim = +u.searchParams.get('limit') || 0; if (lim) out = out.slice(0, lim);
        const extra = { 'content-range': `0-${Math.max(0, out.length - 1)}/${out.length}` };
        if (single) return out[0] ? json(out[0], 200, extra) : json({ code: 'PGRST116', message: 'no rows' }, 406);
        return json(out, 200, extra);
      }
      if (m === 'PATCH') { const patch = req.postDataJSON(); const hit = pick(); hit.forEach((r) => Object.assign(r, patch)); log.push({ patch: table, body: patch, n: hit.length }); return single ? json(hit[0] || null) : json(hit); }
      if (m === 'POST') {
        let body = req.postDataJSON(); body = Array.isArray(body) ? body : [body];
        // upsert (Prefer: resolution=merge-duplicates / ignore-duplicates) pelas colunas de on_conflict
        const pref = req.headers()['prefer'] || ''; const oc = (u.searchParams.get('on_conflict') || 'id').split(',');
        if (/resolution=(merge|ignore)-duplicates/.test(pref)) {
          const same = (a, r) => oc.every((k) => a[k] !== undefined && String(a[k]) === String(r[k]));
          const out = [];
          for (const r of body) { const o = rows.find((x) => same(x, r)); if (o) { if (/merge/.test(pref)) Object.assign(o, r); out.push(o); } else { const n = { id: r.id || crypto.randomUUID(), ...r }; rows.push(n); out.push(n); } }
          log.push({ upsert: table, n: body.length }); return json(out, 201);
        }
        body = body.map((r) => ({ id: r.id || crypto.randomUUID(), ...r })); body.forEach((r) => rows.push(r)); log.push({ insert: table, body }); return single ? json(body[0]) : json(body, 201);
      }
      if (m === 'DELETE') { const hit = pick(); db[table] = rows.filter((r) => !hit.includes(r)); return json(hit); }
    }
    return json({});
  });
  const errs = [];
  const page = async (url) => { const pg = await ctx.newPage(); pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (c) => { if (c.type() === 'error' && !/WebSocket|realtime|Failed to load resource/.test(c.text())) errs.push(c.text()); }); await pg.goto(url); return pg; };
  return { b, ctx, page, errs };
}
