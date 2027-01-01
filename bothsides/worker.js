// Both Sides: wedding planner. Cloudflare Worker + D1. No secrets in this file.
var SEC = { settings: 1, check: 1, appt: 1, list: 1, trad: 1, budget: 1, pay: 1, vendor: 1, shop: 1, guest: 1, table: 1, event: 1, program: 1, helper: 1, task: 1, mission: 1, gift: 1, mplayer: 1, photo: 1 };
var TOKSEC = { guest: 1, helper: 1, mplayer: 1 };
var AL = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
var ID_RE = /^[A-Za-z0-9_-]{1,40}$/;
var DAY = 86400000;
var PUB = ['p1', 'p2', 'date', 'time', 'venue', 'addr', 'map', 'rsvpBy', 'l2', 'msg', 'msg2', 'meals', 'dress', 'stay', 'travel', 'kids', 'reg', 'album', 'door', 'mis', 'cur', 'theme', 'nofoot'];
var CDN = 'https://cdn.jsdelivr.net/npm/';
var X = {
  'qr.js': [CDN + 'qrcode-generator@2.0.4/dist/qrcode.js', 'text/javascript; charset=utf-8'],
  'fig.woff2': [CDN + '@fontsource-variable/figtree@6.0.0/files/figtree-latin-wght-normal.woff2', 'font/woff2'],
  'figx.woff2': [CDN + '@fontsource-variable/figtree@6.0.0/files/figtree-latin-ext-wght-normal.woff2', 'font/woff2'],
  'bod.woff2': [CDN + '@fontsource-variable/bodoni-moda@6.0.0/files/bodoni-moda-latin-wght-normal.woff2', 'font/woff2'],
  'bodx.woff2': [CDN + '@fontsource-variable/bodoni-moda@6.0.0/files/bodoni-moda-latin-ext-wght-normal.woff2', 'font/woff2'],
  'bodi.woff2': [CDN + '@fontsource-variable/bodoni-moda@6.0.0/files/bodoni-moda-latin-wght-italic.woff2', 'font/woff2'],
  'pin.woff2': [CDN + '@fontsource/pinyon-script@6.0.1/files/pinyon-script-latin-400-normal.woff2', 'font/woff2'],
  'vazir.woff2': [CDN + 'vazirmatn@33.0.3/fonts/webfonts/Vazirmatn%5Bwght%5D.woff2', 'font/woff2']
};
var HTML = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#3b312a"><meta name="robots" content="noindex"><meta name="apple-mobile-web-app-title" content="Both Sides"><title>Both Sides \u00b7 Wedding Planner</title><link rel="manifest" href="/manifest.json"><link rel="icon" href="/img/icon-192.png"><link rel="apple-touch-icon" href="/img/icon-180.png"><link rel="stylesheet" href="/app.css?v=__V__"><style>a[href="/demo"]{display:none!important}</style></head><body><div id="app"><div class="boot"></div></div><div id="modal"></div><div id="toast"></div><div id="print"></div><script src="/x/qr.js"></script><script src="/app.js?v=__V__"></script></body></html>';
var MANIFEST = JSON.stringify({ name: 'Both Sides \u00b7 Wedding Planner', short_name: 'Both Sides', start_url: '/', display: 'standalone', background_color: '#fbf8f3', theme_color: '#3b312a', icons: [{ src: '/img/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/img/icon-512.png', sizes: '512x512', type: 'image/png' }] });
var CSP = "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self'; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'";

function rnd(n) { var b = crypto.getRandomValues(new Uint8Array(n)), s = ''; for (var i = 0; i < n; i++) s += AL[b[i] & 31]; return s; }
async function sha(s) { var d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return Array.from(new Uint8Array(d)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join(''); }
function J(o, st) { return new Response(JSON.stringify(o), { status: st || 200, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } }); }
async function body(req) { try { var t = await req.text(); if (t.length > 400000) return {}; return JSON.parse(t || '{}') || {}; } catch (e) { return {}; } }
function clip(s, n) { return String(s == null ? '' : s).slice(0, n); }
function int(v, lo, hi) { v = parseInt(v, 10); if (isNaN(v)) v = lo; return Math.max(lo, Math.min(hi, v)); }
function pub(d) { var o = {}; PUB.forEach(function (k) { if (d && d[k] != null && d[k] !== '') o[k] = d[k]; }); return o; }
function okItem(x, s) { return x && ID_RE.test(String(x.id)) && x.d && typeof x.d === 'object' && !Array.isArray(x.d) && JSON.stringify(x.d).length <= ((s || x.s) === 'photo' ? 260000 : 8000); }

// Online until 3 months after the wedding date (always at least 3 months, never more than 3 years after purchase).
// With no date set yet: 2 years.
function endOf(created, date) {
  var cap = created + 1096 * DAY, m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date || '');
  if (!m) return created + 731 * DAY;
  return Math.min(cap, Math.max(created + 92 * DAY, Date.UTC(+m[1], +m[2] - 1, +m[3]) + 93 * DAY));
}
async function settingsOf(env, w) { var r = await env.DB.prepare("SELECT d FROM items WHERE w = ? AND s = 'settings' AND id = 'main'").bind(w).first(); return r ? JSON.parse(r.d) : {}; }
async function endFor(env, w) { return endOf(w.created, (await settingsOf(env, w.id)).date); }

async function owner(req, env) {
  var k = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  if (k.length < 20) return null;
  return await env.DB.prepare('SELECT id, code, created, team, door, mis FROM weddings WHERE kh = ?').bind(await sha(k)).first();
}
async function alive(env, w, t, st) { var r = await env.DB.prepare('SELECT created FROM weddings WHERE id = ?').bind(w).first(); return !!r && t <= endOf(r.created, st.date); }
async function list(env, w, s) { var r = await env.DB.prepare('SELECT id, d FROM items WHERE w = ? AND s = ? AND del = 0').bind(w, s).all(); return r.results.map(function (x) { var d = JSON.parse(x.d); d.id = x.id; return d; }); }
async function tableName(env, w, id) { if (!id) return null; var r = await env.DB.prepare("SELECT d FROM items WHERE w = ? AND s = 'table' AND id = ? AND del = 0").bind(w, String(id)).first(); return r ? (JSON.parse(r.d).name || null) : null; }
function many(env, w, s, rows, t, merge) {
  var arr = rows.map(function (x) { return { id: String(x.id), d: x.d, tok: TOKSEC[s] ? rnd(16) : null }; });
  var sql = "INSERT INTO items (w, s, id, d, u, del, tok) SELECT ?, ?, json_extract(value, '$.id'), json_extract(value, '$.d'), ?, 0, json_extract(value, '$.tok') FROM json_each(?) WHERE true";
  sql += merge ? ' ON CONFLICT (w, s, id) DO UPDATE SET d = json_patch(items.d, excluded.d), u = excluded.u, del = 0' : ' ON CONFLICT (w, s, id) DO NOTHING';
  return env.DB.prepare(sql).bind(w, s, t, JSON.stringify(arr));
}
// Guests for the Wedding Suite (signs and place cards). Read only: names, table, count and answer. No phone, allergies, notes or messages.
async function suiteData(env, w, set) {
  var tn = {}; (await list(env, w, 'table')).forEach(function (x) { tn[x.id] = x.name || ''; });
  var g = (await list(env, w, 'guest')).map(function (x) { return { n: x.name || '', t: tn[x.table] || '', r: x.rsvp || '', c: x.rsvp === 'y' && x.rc ? x.rc : (x.inv || 1), nm: x.nm || '', a: x.rt || 0 }; });
  return { set: { p1: set.p1 || '', p2: set.p2 || '', date: set.date || '', venue: set.venue || '' }, g: g };
}
async function board(env, w) {
  var r = await env.DB.prepare("SELECT s, id, d FROM items WHERE w = ? AND s IN ('guest', 'mplayer') AND del = 0 AND json_array_length(json_extract(d, '$.md')) > 0").bind(w).all();
  return r.results.map(function (x) { var d = JSON.parse(x.d); return { name: d.name || '', n: (d.md || []).length }; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 20);
}
function toggle(md, id, on) { md = Array.isArray(md) ? md.slice(0, 60) : []; var i = md.indexOf(id); if (on && i < 0) md.push(id); if (!on && i >= 0) md.splice(i, 1); return md; }

async function api(req, env, url, p, m) {
  var DB = env.DB, t = Date.now(), b, r, w, d;
  if (p === '/api/create' && m === 'POST') {
    b = await body(req);
    if (!env.PURCHASE_CODE || clip(b.pc, 60).replace(/\s+/g, '').toUpperCase() !== String(env.PURCHASE_CODE).replace(/\s+/g, '').toUpperCase()) return J({ e: 'pc' }, 403);
    r = await DB.prepare('SELECT COUNT(*) AS n FROM weddings WHERE created > ?').bind(t - 3600000).first();
    if (r && r.n > 80) return J({ e: 'busy' }, 429);
    var wid = rnd(12), code = 'BS-' + rnd(6), key = rnd(24);
    var st = [DB.prepare('INSERT INTO weddings (id, code, kh, created, team, door, mis) VALUES (?, ?, ?, ?, ?, ?, ?)').bind(wid, code, await sha(key), t, rnd(16), rnd(16), rnd(16))];
    var groups = {};
    (Array.isArray(b.seed) ? b.seed.slice(0, 400) : []).forEach(function (x) { if (x && SEC[x.s] && x.s !== 'photo' && okItem(x)) (groups[x.s] = groups[x.s] || []).push(x); });
    Object.keys(groups).forEach(function (s) { st.push(many(env, wid, s, groups[s], t, false)); });
    await DB.batch(st);
    return J({ code: code, key: key });
  }
  if (p === '/api/admin' && m === 'POST') {
    b = await body(req);
    if (!env.ADMIN_KEY || b.k !== env.ADMIN_KEY) return J({ e: 'auth' }, 401);
    if (b.exp) {
      w = await DB.prepare('SELECT id, code, created FROM weddings WHERE code = ?').bind(clip(b.exp, 20)).first();
      if (!w) return J({ e: 'nf' }, 404);
      r = await DB.prepare('SELECT s, id, d FROM items WHERE w = ? AND del = 0').bind(w.id).all();
      return J({ code: w.code, created: w.created, end: await endFor(env, w), items: r.results.map(function (x) { return { s: x.s, id: x.id, d: JSON.parse(x.d) }; }) });
    }
    if (b.code) { var nk = rnd(24); r = await DB.prepare('UPDATE weddings SET kh = ? WHERE code = ?').bind(await sha(nk), clip(b.code, 20)).run(); return J({ key: r.meta.changes ? nk : null }); }
    r = await DB.prepare('SELECT COUNT(*) AS n FROM weddings').first();
    return J({ weddings: r.n });
  }
  if (/^\/api\/(all|item|bulk|rotate|wipe|suite)$/.test(p)) {
    w = await owner(req, env);
    if (!w) return J({ e: 'auth' }, 401);
    var end = await endFor(env, w);
    if (t > end) return J({ e: 'expired', code: w.code, end: end }, 410);
    if (p === '/api/wipe' && m === 'POST') {
      await DB.batch([DB.prepare('DELETE FROM items WHERE w = ?').bind(w.id), DB.prepare('DELETE FROM weddings WHERE id = ?').bind(w.id)]);
      return J({ ok: 1 });
    }
    if (p === '/api/all') {
      var since = parseInt(url.searchParams.get('since') || '0', 10) || 0;
      r = await DB.prepare('SELECT s, id, d, u, del, tok FROM items WHERE w = ? AND u > ?' + (since ? '' : ' AND del = 0')).bind(w.id, since).all();
      return J({ w: { code: w.code, team: w.team, door: w.door, mis: w.mis, end: end }, items: r.results, now: t });
    }
    if (p === '/api/item' && m === 'PUT') {
      b = await body(req);
      if (!SEC[b.s] || !okItem(b)) return J({ e: 'bad' }, 400);
      await many(env, w.id, b.s, [b], t, true).run();
      r = await DB.prepare('SELECT s, id, d, u, del, tok FROM items WHERE w = ? AND s = ? AND id = ?').bind(w.id, b.s, String(b.id)).first();
      return J({ item: r });
    }
    if (p === '/api/item' && m === 'DELETE') {
      await DB.prepare('UPDATE items SET del = 1, u = ? WHERE w = ? AND s = ? AND id = ?').bind(t, w.id, clip(url.searchParams.get('s'), 20), clip(url.searchParams.get('id'), 40)).run();
      return J({ ok: 1 });
    }
    if (p === '/api/bulk' && m === 'POST') {
      b = await body(req);
      if (!SEC[b.s] || !Array.isArray(b.items)) return J({ e: 'bad' }, 400);
      var rows = b.items.slice(0, 600).filter(function (x) { return okItem(x, b.s); });
      if (rows.length) await many(env, w.id, b.s, rows, t, true).run();
      r = await DB.prepare('SELECT s, id, d, u, del, tok FROM items WHERE w = ? AND s = ? AND u = ?').bind(w.id, b.s, t).all();
      return J({ items: r.results });
    }
    if (p === '/api/suite' && m === 'POST') {
      b = await body(req);
      if (b.off) { await DB.prepare("DELETE FROM items WHERE w = ? AND s = 'suite'").bind(w.id).run(); return J({ ok: 1 }); }
      await DB.prepare("INSERT INTO items (w, s, id, d, u, del, tok) VALUES (?, 'suite', 'main', '{}', ?, 0, ?) ON CONFLICT (w, s, id) DO NOTHING").bind(w.id, t, rnd(16)).run();
      r = await DB.prepare("SELECT tok FROM items WHERE w = ? AND s = 'suite' AND id = 'main'").bind(w.id).first();
      return J({ tok: r.tok, url: env.SUITE_URL || 'https://weddingsuite.resetroutines.workers.dev/' });
    }
    if (p === '/api/rotate' && m === 'POST') {
      b = await body(req);
      var col = { team: 'team', door: 'door', mis: 'mis' }[b.which];
      if (!col) return J({ e: 'bad' }, 400);
      var nt = rnd(16);
      await DB.prepare('UPDATE weddings SET ' + col + ' = ? WHERE id = ?').bind(nt, w.id).run();
      return J({ tok: nt });
    }
    return J({ e: 'nf' }, 404);
  }

  r = p.match(/^\/api\/([ghtdms])\/([A-Z2-9]{16})$/);
  if (!r) return J({ e: 'nf' }, 404);
  var kind = r[1], tok = r[2], it, patch, set;

  if (kind === 's') {
    if (m !== 'GET') return J({ e: 'nf' }, 404);
    it = await DB.prepare("SELECT w FROM items WHERE tok = ? AND s = 'suite' AND del = 0").bind(tok).first();
    if (!it) return J({ e: 'nf' }, 404);
    set = await settingsOf(env, it.w);
    if (!(await alive(env, it.w, t, set))) return J({ e: 'expired' }, 410);
    return J(await suiteData(env, it.w, set));
  }

  if (kind === 'g') {
    it = await DB.prepare("SELECT w, id, d FROM items WHERE tok = ? AND s = 'guest' AND del = 0").bind(tok).first();
    if (!it) return J({ e: 'nf' }, 404);
    set = await settingsOf(env, it.w);
    if (!(await alive(env, it.w, t, set))) return J({ e: 'expired' }, 410);
    d = JSON.parse(it.d);
    var evs = (await list(env, it.w, 'event')).filter(function (x) { return !Array.isArray(d.ev) || d.ev.indexOf(x.id) >= 0; }).map(function (x) { return { id: x.id, t: x.t || '', t2: x.t2 || '', date: x.date || '', time: x.time || '', place: x.place || '' }; });
    if (m === 'POST') {
      b = await body(req); patch = {};
      if (b.rsvp === 'y' || b.rsvp === 'n' || b.rsvp === 'm') {
        patch.rsvp = b.rsvp; patch.rc = b.rsvp === 'n' ? 0 : int(b.rc, 1, Math.max(1, int(d.inv, 1, 50))); patch.rm = clip(b.rm, 500); patch.rt = t;
        patch.al = b.rsvp === 'n' ? null : clip(b.al, 300);
        patch.ml = b.rsvp !== 'n' && Array.isArray(b.ml) ? b.ml.slice(0, patch.rc).map(function (x) { return clip(x, 80); }) : null;
        patch.nm = b.rsvp !== 'n' && Array.isArray(b.nm) ? b.nm.slice(0, patch.rc).map(function (x) { return clip(x, 60).replace(/[\r\n,]+/g, ' ').trim(); }).join('\n').replace(/\n+$/, '') || null : null;
        if (b.er && typeof b.er === 'object') { patch.er = {}; evs.forEach(function (x) { patch.er[x.id] = b.er[x.id] === 0 ? 0 : 1; }); }
      }
      if (b.mis && ID_RE.test(String(b.mis))) patch.md = toggle(d.md, String(b.mis), !!b.done);
      if (Object.keys(patch).length) { await DB.prepare("UPDATE items SET d = json_patch(d, ?), u = ? WHERE w = ? AND s = 'guest' AND id = ?").bind(JSON.stringify(patch), t, it.w, it.id).run(); Object.assign(d, patch); }
    }
    var out = { set: pub(set), ev: evs, g: { name: d.name || '', inv: d.inv || 1, rsvp: d.rsvp || null, rc: d.rc || 0, rm: d.rm || '', al: d.al || '', ml: d.ml || [], nm: d.nm || '', er: d.er || {}, gl: d.gl || '', md: d.md || [], table: await tableName(env, it.w, d.table) } };
    r = await DB.prepare("SELECT d FROM items WHERE w = ? AND s = 'photo' AND id = 'main' AND del = 0").bind(it.w).first();
    if (r) out.photo = JSON.parse(r.d).src || '';
    if (set.mis) out.mis = await list(env, it.w, 'mission');
    return J(out);
  }

  if (kind === 'h') {
    it = await DB.prepare("SELECT w, id, d FROM items WHERE tok = ? AND s = 'helper' AND del = 0").bind(tok).first();
    if (!it) return J({ e: 'nf' }, 404);
    set = await settingsOf(env, it.w);
    if (!(await alive(env, it.w, t, set))) return J({ e: 'expired' }, 410);
    if (m === 'POST') {
      b = await body(req);
      var tid = String(b.task || '');
      if (ID_RE.test(tid)) {
        var tr = await DB.prepare("SELECT d FROM items WHERE w = ? AND s = 'task' AND id = ? AND del = 0").bind(it.w, tid).first();
        if (tr && JSON.parse(tr.d).helper === it.id) await DB.prepare("UPDATE items SET d = json_patch(d, ?), u = ? WHERE w = ? AND s = 'task' AND id = ?").bind(JSON.stringify({ done: b.done ? 1 : 0, dt: b.done ? t : null }), t, it.w, tid).run();
      }
    }
    var hd = JSON.parse(it.d);
    var tasks = (await list(env, it.w, 'task')).filter(function (x) { return x.helper === it.id; });
    return J({ set: pub(set), h: { name: hd.name || '', role: hd.role || '' }, tasks: tasks, prog: await list(env, it.w, 'program') });
  }

  var col2 = { t: 'team', d: 'door', m: 'mis' }[kind];
  var wr = await DB.prepare('SELECT id, created FROM weddings WHERE ' + col2 + ' = ?').bind(tok).first();
  if (!wr) return J({ e: 'nf' }, 404);
  set = await settingsOf(env, wr.id);
  if (t > endOf(wr.created, set.date)) return J({ e: 'expired' }, 410);

  if (kind === 't') {
    var hn = {}; (await list(env, wr.id, 'helper')).forEach(function (x) { hn[x.id] = x.name; });
    var tl = (await list(env, wr.id, 'task')).map(function (x) { return { t: x.t || '', time: x.time || '', who: hn[x.helper] || '', done: x.done ? 1 : 0 }; });
    return J({ set: pub(set), prog: await list(env, wr.id, 'program'), tasks: tl });
  }

  if (kind === 'd') {
    if (!set.door) return J({ e: 'off', set: pub(set) }, 403);
    if (m === 'POST') {
      b = await body(req);
      var g = b.gt ? await DB.prepare("SELECT id, d FROM items WHERE tok = ? AND w = ? AND s = 'guest' AND del = 0").bind(clip(b.gt, 20), wr.id).first()
        : await DB.prepare("SELECT id, d FROM items WHERE id = ? AND w = ? AND s = 'guest' AND del = 0").bind(clip(b.gid, 40), wr.id).first();
      if (!g) return J({ e: 'nf' }, 404);
      var gd = JSON.parse(g.d), already = !!gd.ci;
      var def = gd.rsvp === 'y' && gd.rc ? gd.rc : (gd.inv || 1);
      patch = b.undo ? { ci: null, cc: null } : { ci: gd.ci || t, cc: int(b.cc || gd.cc || def, 1, 50) };
      await DB.prepare("UPDATE items SET d = json_patch(d, ?), u = ? WHERE w = ? AND s = 'guest' AND id = ?").bind(JSON.stringify(patch), t, wr.id, g.id).run();
      return J({ g: { id: g.id, name: gd.name || '', cc: b.undo ? 0 : patch.cc, inv: gd.inv || 1, table: await tableName(env, wr.id, gd.table), already: already && !b.undo && !b.cc } });
    }
    var tn = {}; (await list(env, wr.id, 'table')).forEach(function (x) { tn[x.id] = x.name; });
    var gl = (await list(env, wr.id, 'guest')).map(function (x) { return { id: x.id, name: x.name || '', side: x.side || '', inv: x.inv || 1, rsvp: x.rsvp || '', rc: x.rc || 0, table: tn[x.table] || '', ci: x.ci || 0, cc: x.cc || 0 }; });
    return J({ set: pub(set), guests: gl });
  }

  if (!set.mis) return J({ e: 'off', set: pub(set) }, 403);
  if (m === 'POST') {
    b = await body(req);
    var mid = String(b.mis || ''), pt = clip(b.pt, 16).toUpperCase();
    var pl = /^[A-Z2-9]{16}$/.test(pt) ? await DB.prepare("SELECT s, id, d, tok FROM items WHERE tok = ? AND w = ? AND s IN ('mplayer', 'guest') AND del = 0").bind(pt, wr.id).first() : null;
    if (!pl) {
      var nm = clip(b.name, 40).trim();
      if (!nm) return J({ e: 'name' }, 400);
      pl = { s: 'mplayer', id: 'p' + rnd(10), d: JSON.stringify({ name: nm, md: [] }), tok: rnd(16) };
      await DB.prepare("INSERT INTO items (w, s, id, d, u, del, tok) VALUES (?, 'mplayer', ?, ?, ?, 0, ?)").bind(wr.id, pl.id, pl.d, t, pl.tok).run();
    }
    var pd = JSON.parse(pl.d), md = pd.md || [];
    if (ID_RE.test(mid)) {
      md = toggle(pd.md, mid, !!b.done);
      await DB.prepare('UPDATE items SET d = json_patch(d, ?), u = ? WHERE w = ? AND s = ? AND id = ?').bind(JSON.stringify({ md: md }), t, wr.id, pl.s, pl.id).run();
    }
    return J({ pt: pl.tok, name: pd.name || '', md: md, board: await board(env, wr.id) });
  }
  return J({ set: pub(set), mis: await list(env, wr.id, 'mission'), board: await board(env, wr.id) });
}

async function frontFile(env, ctx, name) {
  var h = { 'content-type': name.slice(-3) === '.js' ? 'text/javascript; charset=utf-8' : 'text/css; charset=utf-8', 'cache-control': 'public, max-age=300' };
  var key = (env.V || '1') + '/' + name, now = Date.now(), row = null, r = null;
  try { row = await env.DB.prepare('SELECT v, t FROM assets WHERE k = ?').bind(key).first(); } catch (e) {}
  if (row && now - row.t < 3600000) return new Response(row.v, { headers: h });
  try { r = await fetch(env.ASSET_BASE + name, { cf: { cacheTtl: 60, cacheEverything: true } }); } catch (e) {}
  if (r && r.ok) {
    var txt = await r.text();
    if (txt.length > 500) {
      ctx.waitUntil(env.DB.prepare('INSERT INTO assets (k, v, t) VALUES (?, ?, ?) ON CONFLICT (k) DO UPDATE SET v = excluded.v, t = excluded.t').bind(key, txt, now).run().catch(function () {}));
      return new Response(txt, { headers: h });
    }
  }
  if (row) return new Response(row.v, { headers: h });
  return new Response('missing', { status: 404 });
}
async function img(env, name) {
  if (!/^[a-z0-9-]{1,40}\.(png|jpg)$/.test(name)) return new Response('not found', { status: 404 });
  var r = await fetch(env.ASSET_BASE + 'img/' + name, { cf: { cacheTtl: 604800, cacheEverything: true } });
  return r.ok ? new Response(r.body, { headers: { 'content-type': /jpg$/.test(name) ? 'image/jpeg' : 'image/png', 'cache-control': 'public, max-age=604800' } }) : new Response('not found', { status: 404 });
}
async function asset(env, k) {
  var x = X[k]; if (!x) return new Response('not found', { status: 404 });
  var r = await fetch(env.LOCAL_X ? env.LOCAL_X + k : x[0], { cf: { cacheTtl: 2592000, cacheEverything: true } });
  if (!r.ok) return new Response('upstream ' + r.status, { status: 502 });
  return new Response(r.body, { headers: { 'content-type': x[1], 'cache-control': 'public, max-age=2592000, immutable' } });
}

export default {
  async fetch(req, env, ctx) {
    var url = new URL(req.url), p = url.pathname, m = req.method;
    try {
      if (p.indexOf('/api/') === 0) { var ar = await api(req, env, url, p, m); if (p.indexOf('/api/s/') === 0) ar.headers.set('access-control-allow-origin', '*'); return ar; }
      if (p.indexOf('/img/') === 0) return await img(env, p.slice(5));
      if (p.indexOf('/x/') === 0) return await asset(env, p.slice(3));
      if (p === '/app.js' || p === '/app.css') return await frontFile(env, ctx, p.slice(1));
      if (p === '/manifest.json') return new Response(MANIFEST, { headers: { 'content-type': 'application/manifest+json', 'cache-control': 'public, max-age=3600' } });
      if (p === '/demo' || /^\/[ihtdcm]\/DEMODEMO/.test(p)) return new Response(null, { status: 302, headers: { location: 'https://www.etsy.com/listing/4649806208', 'cache-control': 'no-store' } });
      if (p === '/' || /^\/[ihtdcm]\/[A-Z2-9]{16}$/.test(p)) return new Response(HTML.replace(/__V__/g, env.V || '1'), { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache', 'content-security-policy': CSP, 'referrer-policy': 'no-referrer', 'x-content-type-options': 'nosniff' } });
      return new Response('Not found', { status: 404 });
    } catch (e) {
      return J({ e: 'server' }, 500);
    }
  }
};
