// quranic-arena Worker — private applications for the contributors' arena.
// Bindings (set in Cloudflare dashboard, never in this repo):
//   KV namespace binding: ARENA_KV  (separate namespace, NOT corrections KV)
//   Secrets: ARENA_ADMIN_MOHAMMED, ARENA_ADMIN_NOURA (independent, entered manually)
//   Optional secret: TURNSTILE_SECRET (if set, /apply requires a Turnstile token)
const ORIGIN = 'https://mohammed-fadi-alhaffar.github.io';
const DAY = 86400;
function headers(extra) {
  return Object.assign({
    'Access-Control-Allow-Origin': ORIGIN,
    'Access-Control-Allow-Methods': 'GET,POST,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
    'Access-Control-Max-Age': '86400',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'X-Frame-Options': 'DENY',
    'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; form-action 'none'",
  }, extra || {});
}
function json(obj, status) {
  return new Response(JSON.stringify(obj), { status: status || 200, headers: headers({ 'Content-Type': 'application/json; charset=utf-8' }) });
}
async function sha256(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
function safeEq(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
function isAdmin(req, env) {
  const h = req.headers.get('Authorization') || '';
  const tok = h.startsWith('Bearer ') ? h.slice(7) : '';
  if (!tok) return false;
  return safeEq(tok, env.ARENA_ADMIN_MOHAMMED || '') || safeEq(tok, env.ARENA_ADMIN_NOURA || '');
}
function clean(v, min, max) {
  if (typeof v !== 'string') return null;
  const s = v.trim();
  return (s.length >= min && s.length <= max) ? s : null;
}
async function rateLimit(req, env, bucket, max) {
  const ip = req.headers.get('CF-Connecting-IP') || 'unknown';
  const key = 'rl:' + bucket + ':' + (await sha256(ip)).slice(0, 32);
  const cur = parseInt(await env.ARENA_KV.get(key) || '0', 10);
  if (cur >= max) return false;
  await env.ARENA_KV.put(key, String(cur + 1), { expirationTtl: 3600 });
  return true;
}
async function putApp(env, app) {
  const opts = app.status === 'pending' ? { expirationTtl: 90 * DAY }
    : app.status === 'rejected' ? { expirationTtl: 30 * DAY } : {};
  await env.ARENA_KV.put('app:' + app.id, JSON.stringify(app), opts);
}
function publicApp(a) {
  const { tokenHash, ...rest } = a;
  return Object.assign(rest, { hasToken: !!tokenHash });
}
const ADMIN_HTML = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>مراجعة طلبات الساحة</title><style>body{font-family:system-ui,sans-serif;margin:1rem;background:#0b2e21;color:#f5f0dc}
.card{background:#123c2c;border:1px solid #c9a227;border-radius:12px;padding:1rem;margin:1rem 0}
button{background:#c9a227;border:0;border-radius:8px;padding:.5rem 1rem;margin:.2rem;cursor:pointer;font-weight:700}
input{width:100%;padding:.6rem;border-radius:8px;border:1px solid #c9a227;margin:.4rem 0;box-sizing:border-box}
pre{white-space:pre-wrap;word-break:break-word}</style></head><body>
<h1>مراجعة طلبات ساحة الحوار</h1><p>أدخل سر المراجعة الخاص بك. يُحفظ في sessionStorage لهذه الجلسة فقط.</p>
<input id="tok" type="password" autocomplete="off" placeholder="سر المراجعة">
<button onclick="save()">حفظ في الجلسة وتحميل الطلبات</button><button onclick="load()">تحديث</button>
<h2>رابط جلسة المقبولين</h2><p id="sessState"></p>
<input id="sess" dir="ltr" placeholder="https://meet.jit.si/... (يُحفظ خاصاً، لا يُنشر)">
<button onclick="setSession()">حفظ رابط الجلسة</button><button onclick="clearSession()">إلغاء رابط الجلسة</button>
<div id="msg"></div><div id="list"></div><script>
const $=id=>document.getElementById(id);
function tok(){return sessionStorage.getItem('arenaAdmin')||''}
function save(){sessionStorage.setItem('arenaAdmin',$('tok').value.trim());$('tok').value='';load()}
async function api(path,opts){opts=opts||{};opts.headers=Object.assign({'Authorization':'Bearer '+tok(),'Content-Type':'application/json'},opts.headers||{});
const r=await fetch(path,opts);const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||r.status);return d}
async function load(){try{const d=await api('/admin/api/applications');
$('sessState').textContent=d.sessionSet?'رابط الجلسة مضبوط حالياً.':'لا رابط جلسة مضبوطاً بعد.';
$('list').innerHTML=d.applications.map(a=>'<div class="card"><b>'+esc(a.name)+'</b> — '+esc(a.status)+'<br>'+esc(a.email)+'<br>الموضوع: '+esc(a.topic)+'<br>الاهتمام: '+esc(a.interest)+'<pre>'+esc(a.bio)+'</pre><small>'+esc(a.createdAt)+' · '+esc(a.id)+(a.hasToken?' · له رمز دخول':'')+'</small><br>'+
'<button onclick="act(\\''+a.id+'\\',\\'approved\\')">اعتماد وإصدار رمز دخول</button>'+
'<button onclick="act(\\''+a.id+'\\',\\'rejected\\')">رفض</button>'+
'<button onclick="act(\\''+a.id+'\\',\\'pending\\')">إعادة لقيد المراجعة</button>'+
'<button onclick="del(\\''+a.id+'\\')">حذف نهائي</button></div>').join('')||'<p>لا طلبات.</p>';
$('msg').textContent='عدد الطلبات: '+d.applications.length}catch(e){$('msg').textContent='خطأ: '+e.message}}
function esc(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function act(id,status){try{const d=await api('/admin/api/applications/'+id+'/status',{method:'POST',body:JSON.stringify({status})});
if(d.memberToken)alert('رمز دخول العضو (يُرسل له خاصاً مرة واحدة): '+d.memberToken);load()}catch(e){alert(e.message)}}
async function del(id){if(!confirm('حذف نهائي؟'))return;try{await api('/admin/api/applications/'+id,{method:'DELETE'});load()}catch(e){alert(e.message)}}
async function setSession(){try{await api('/admin/api/session',{method:'POST',body:JSON.stringify({url:$('sess').value.trim()})});$('sess').value='';load()}catch(e){alert(e.message)}}
async function clearSession(){try{await api('/admin/api/session',{method:'POST',body:JSON.stringify({url:''})});load()}catch(e){alert(e.message)}}
if(tok())load();
</script></body></html>`;
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const path = url.pathname;
    if (req.method === 'OPTIONS') {
      if (req.headers.get('Origin') !== ORIGIN) return json({ error: 'origin_not_allowed' }, 403);
      return new Response(null, { status: 204, headers: headers() });
    }
    if (path === '/' && req.method === 'GET') return json({ ok: true, service: 'quranic-arena' });
    if (path === '/admin' && req.method === 'GET') {
      return new Response(ADMIN_HTML, { headers: headers({ 'Content-Type': 'text/html; charset=utf-8' }) });
    }
    if (path === '/apply' && req.method === 'POST') {
      if (req.headers.get('Origin') !== ORIGIN) return json({ error: 'origin_not_allowed' }, 403);
      if (!(await rateLimit(req, env, 'apply', 5))) return json({ error: 'rate_limited' }, 429);
      let body; try { body = await req.json(); } catch { return json({ error: 'invalid_json' }, 400); }
      if (body.website) return json({ ok: true }); // honeypot: silently drop
      const name = clean(body.name, 2, 80);
      const email = clean(body.email, 5, 120);
      const bio = clean(body.bio, 20, 1000);
      const interest = clean(body.interest, 10, 500);
      const topic = clean(body.topic, 3, 200);
      if (!name || !email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !bio || !interest || !topic || body.consent !== true) {
        return json({ error: 'validation_failed' }, 400);
      }
      if (env.TURNSTILE_SECRET) {
        const tok = typeof body.turnstileToken === 'string' ? body.turnstileToken : '';
        const vr = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ secret: env.TURNSTILE_SECRET, response: tok }),
        });
        const vd = await vr.json().catch(() => ({}));
        if (!vd.success) return json({ error: 'turnstile_failed' }, 400);
      }
      const app = {
        id: crypto.randomUUID(), name, email: email.toLowerCase(), bio, interest, topic,
        consent: true, status: 'pending', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
      };
      await putApp(env, app);
      return json({ ok: true, id: app.id, status: 'pending' }, 201);
    }
    if (path === '/enter' && req.method === 'POST') {
      if (req.headers.get('Origin') !== ORIGIN) return json({ error: 'origin_not_allowed' }, 403);
      if (!(await rateLimit(req, env, 'enter', 10))) return json({ error: 'rate_limited' }, 429);
      let body; try { body = await req.json(); } catch { return json({ error: 'invalid_json' }, 400); }
      const email = clean(body.email, 5, 120);
      const token = clean(body.token, 10, 200);
      if (!email || !token) return json({ error: 'validation_failed' }, 400);
      const hash = await sha256(token);
      const list = await env.ARENA_KV.list({ prefix: 'app:' });
      for (const k of list.keys) {
        const raw = await env.ARENA_KV.get(k.name);
        if (!raw) continue;
        const a = JSON.parse(raw);
        if (a.email === email.toLowerCase() && a.status === 'approved' && a.tokenHash && safeEq(a.tokenHash, hash)) {
          const sessionUrl = await env.ARENA_KV.get('config:sessionUrl');
          return json({ ok: true, approved: true, sessionUrl: sessionUrl || null });
        }
      }
      return json({ error: 'not_approved_or_bad_token' }, 403);
    }
    if (path.startsWith('/admin/api/')) {
      if (!isAdmin(req, env)) return json({ error: 'unauthorized' }, 401);
      if (path === '/admin/api/applications' && req.method === 'GET') {
        const list = await env.ARENA_KV.list({ prefix: 'app:' });
        const apps = [];
        for (const k of list.keys) {
          const raw = await env.ARENA_KV.get(k.name);
          if (raw) apps.push(publicApp(JSON.parse(raw)));
        }
        apps.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        const sessionSet = !!(await env.ARENA_KV.get('config:sessionUrl'));
        return json({ ok: true, applications: apps, sessionSet });
      }
      if (path === '/admin/api/session' && req.method === 'POST') {
        let body; try { body = await req.json(); } catch { return json({ error: 'invalid_json' }, 400); }
        const u = typeof body.url === 'string' ? body.url.trim() : '';
        if (!u) { await env.ARENA_KV.delete('config:sessionUrl'); return json({ ok: true, sessionSet: false }); }
        let parsed; try { parsed = new URL(u); } catch { return json({ error: 'invalid_url' }, 400); }
        if (parsed.protocol !== 'https:') return json({ error: 'invalid_url' }, 400);
        await env.ARENA_KV.put('config:sessionUrl', u);
        return json({ ok: true, sessionSet: true });
      }
      const m = path.match(/^\/admin\/api\/applications\/([0-9a-f-]{36})(\/status)?$/i);
      if (m && req.method === 'DELETE' && !m[2]) {
        await env.ARENA_KV.delete('app:' + m[1]);
        return json({ ok: true, deleted: m[1] });
      }
      if (m && req.method === 'POST' && m[2]) {
        let body; try { body = await req.json(); } catch { return json({ error: 'invalid_json' }, 400); }
        if (!['pending', 'approved', 'rejected'].includes(body.status)) return json({ error: 'invalid_status' }, 400);
        const raw = await env.ARENA_KV.get('app:' + m[1]);
        if (!raw) return json({ error: 'not_found' }, 404);
        const a = JSON.parse(raw);
        a.status = body.status; a.updatedAt = new Date().toISOString();
        let memberToken = null;
        if (body.status === 'approved') {
          memberToken = [...crypto.getRandomValues(new Uint8Array(24))].map(x => x.toString(16).padStart(2, '0')).join('');
          a.tokenHash = await sha256(memberToken);
        }
        if (body.status === 'rejected') delete a.tokenHash;
        await putApp(env, a);
        return json({ ok: true, application: publicApp(a), memberToken });
      }
      return json({ error: 'not_found' }, 404);
    }
    return json({ error: 'not_found' }, 404);
  },
};
