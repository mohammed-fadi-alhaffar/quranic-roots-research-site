// @ts-nocheck
// Permanent live channel for sahati invites + presence.
// Replaces PubNub demo keys / public MQTT brokers / ntfy.
// Protocol: WS /live/ws, POST /live/publish, GET|POST /live/presence,
// GET /live/replay?since=<ms>, GET /live/health. No demo keys: this is
// the site's own Deno Deploy app, origin-checked to the github.io site.
const ORIGIN = 'https://mohammed-fadi-alhaffar.github.io';
const CHANNEL = 'sahati-live-v1';
const TYPES = new Set(['invite', 'invite-ack', 'invite-accept', 'invite-decline', 'presence', 'probe']);
const kv = await Deno.openKv();
const sockets = new Set();
const seen = new Set();
const startedAt = Date.now();
const rate = new Map();

function originOk(req) {
  const o = req.headers.get('origin') || '';
  return !o || o === ORIGIN || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
}
function corsHeaders(req) {
  const o = req.headers.get('origin') || '';
  return {
    'Access-Control-Allow-Origin': o && originOk(req) ? o : ORIGIN,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'no-store',
  };
}
function json(req, obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...corsHeaders(req), 'Content-Type': 'application/json; charset=utf-8' },
  });
}
function clean(v, max) { return typeof v === 'string' ? v.slice(0, max) : ''; }
function payload(p) {
  if (!p || typeof p !== 'object' || !TYPES.has(p.t)) return null;
  const out = { t: p.t, ts: Date.now() };
  for (const k of ['id', 'from', 'fromId', 'to', 'toId', 'room', 'name', 'role']) {
    const v = clean(p[k], 120);
    if (v) out[k] = v;
  }
  if (!out.id) out.id = 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  return out;
}
async function presenceList() {
  const now = Date.now();
  const list = [];
  for await (const e of kv.list({ prefix: ['presence'] })) {
    if (e.value && now - e.value.ts < 45000) list.push(e.value);
  }
  return list;
}
function broadcast(obj, except) {
  const s = JSON.stringify(obj);
  let n = 0;
  for (const ws of sockets) {
    if (ws === except || ws.readyState !== 1) continue;
    try { ws.send(s); n++; } catch (_e) { /* closed */ }
  }
  return n;
}
async function broadcastPresence(except) {
  broadcast({ kind: 'presence', presence: await presenceList() }, except);
}
async function notePresence(p) {
  if (!p || !p.fromId) return;
  await kv.set(['presence', p.fromId], { ...p, online: true, ts: Date.now() }, { expireIn: 45000 });
  await kv.set(['presenceVersion'], Date.now());
}
function markSeen(id) {
  if (seen.size > 500) seen.clear();
  seen.add(id);
}
async function publish(p, except) {
  const delivered = broadcast({ kind: 'msg', payload: p }, except);
  markSeen(p.id);
  await kv.set(['msg'], p);
  if (p.t === 'invite') await kv.set(['recent', p.id], p, { expireIn: 10 * 60 * 1000 });
  return delivered;
}
function rateOk(req) {
  const ip = req.headers.get('x-forwarded-for') || 'unknown';
  const now = Date.now();
  const hits = (rate.get(ip) || []).filter((t) => now - t < 60000);
  hits.push(now);
  rate.set(ip, hits);
  return hits.length <= 120;
}

// Cross-isolate fan-out: another isolate's publish lands in KV.
(async () => {
  for await (const entries of kv.watch([['msg']])) {
    const p = entries[0].value;
    if (!p || seen.has(p.id)) continue;
    markSeen(p.id);
    if (p.ts >= startedAt - 2000) broadcast({ kind: 'msg', payload: p });
  }
})();
(async () => {
  for await (const _entries of kv.watch([['presenceVersion']])) {
    await broadcastPresence();
  }
})();

async function handler(req) {
  const url = new URL(req.url);
  const path = url.pathname;
  if (!originOk(req)) return json(req, { ok: false, error: 'origin_not_allowed' }, 403);
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders(req) });

  if ((path === '/' || path === '/live/health') && req.method === 'GET') {
    return json(req, {
      ok: true, service: 'quranic-arena-live', channel: CHANNEL,
      clients: sockets.size, presence: (await presenceList()).length,
    });
  }
  if (path === '/live/presence' && req.method === 'GET') {
    return json(req, { ok: true, presence: await presenceList() });
  }
  if (path === '/live/replay' && req.method === 'GET') {
    const since = Number(url.searchParams.get('since') || 0);
    const messages = [];
    for await (const e of kv.list({ prefix: ['recent'] })) {
      if (e.value && e.value.ts > since) messages.push(e.value);
    }
    messages.sort((a, b) => a.ts - b.ts);
    return json(req, { ok: true, messages });
  }
  if ((path === '/live/publish' || path === '/live/presence') && req.method === 'POST') {
    if (!rateOk(req)) return json(req, { ok: false, error: 'rate_limited' }, 429);
    let body;
    try { body = await req.json(); } catch (_e) { return json(req, { ok: false, error: 'bad_json' }, 400); }
    const p = payload(body && body.payload ? body.payload : body);
    if (!p) return json(req, { ok: false, error: 'bad_payload' }, 400);
    if (p.t === 'presence') {
      await notePresence(p);
      await broadcastPresence();
      return json(req, { ok: true, presence: await presenceList() });
    }
    const delivered = await publish(p);
    return json(req, { ok: true, id: p.id, delivered, channel: CHANNEL });
  }
  if (path === '/live/ws') {
    if (req.headers.get('upgrade') !== 'websocket') {
      return json(req, { ok: false, error: 'websocket_required' }, 426);
    }
    const { socket, response } = Deno.upgradeWebSocket(req);
    socket._fromId = clean(url.searchParams.get('u') || '', 80);
    socket.onopen = async () => {
      sockets.add(socket);
      const name = clean(url.searchParams.get('name') || '', 80);
      if (socket._fromId) await notePresence({ t: 'presence', from: name, fromId: socket._fromId });
      try {
        socket.send(JSON.stringify({ kind: 'welcome', channel: CHANNEL, presence: await presenceList() }));
      } catch (_e) { /* closed */ }
      await broadcastPresence(socket);
    };
    socket.onmessage = async (ev) => {
      let data;
      try { data = JSON.parse(ev.data); } catch (_e) { return; }
      if (data.kind === 'ping') {
        try { socket.send(JSON.stringify({ kind: 'pong', ts: Date.now() })); } catch (_e) { /* closed */ }
        return;
      }
      if (data.kind === 'hello' || data.kind === 'presence') {
        const p = payload({ ...(data.presence || data.payload || {}), t: 'presence' });
        if (p && p.fromId) socket._fromId = p.fromId;
        await notePresence(p);
        await broadcastPresence();
        return;
      }
      if (data.kind === 'msg') {
        const p = payload(data.payload);
        if (!p) {
          try { socket.send(JSON.stringify({ kind: 'error', error: 'bad_payload' })); } catch (_e) { /* closed */ }
          return;
        }
        if (p.t === 'presence') {
          if (p.fromId) socket._fromId = p.fromId;
          await notePresence(p);
          await broadcastPresence();
          try { socket.send(JSON.stringify({ kind: 'ack', id: p.id, delivered: 1 })); } catch (_e) { /* closed */ }
          return;
        }
        const delivered = await publish(p, socket);
        try { socket.send(JSON.stringify({ kind: 'ack', id: p.id, delivered })); } catch (_e) { /* closed */ }
      }
    };
    const drop = async () => {
      sockets.delete(socket);
      if (socket._fromId) {
        await kv.delete(['presence', socket._fromId]);
        await kv.set(['presenceVersion'], Date.now());
      }
      await broadcastPresence();
    };
    socket.onclose = drop;
    socket.onerror = drop;
    return response;
  }
  return json(req, { ok: false, error: 'not_found' }, 404);
}

Deno.serve(handler);
