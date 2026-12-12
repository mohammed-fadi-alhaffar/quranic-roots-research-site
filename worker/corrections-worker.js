// خادم تصحيحات الباحث الفورية — Cloudflare Worker مجاني.
// الباحث يكبس القلم، يصلح الكلمات، يكبس «احفظ التصحيح»،
// فيُحفظ النص هنا (KV) ويظهر على الموقع فوراً لكل زائر،
// بلا بريد وبلا انتظار. لا يحفظ إلا من معه مفتاح الباحث الخاص.
//
// الإعدادات المطلوبة في Cloudflare (انظر worker/README.md):
//   - ربط KV باسم CORRECTIONS
//   - سرّ باسم ADMIN_KEY قيمته مفتاح الباحث الخاص نفسه

const MAX_BODY_BYTES = 200 * 1024; // حدّ أقصى لحجم الطلب: 200KB
const ALLOWED_KINDS = new Set(["قصيدة", "مقال"]);
const ANCHOR_PATTERN = /^(poem|post)-\d+$/;

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
};

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...CORS_HEADERS,
      ...extraHeaders,
    },
  });
}

// مقارنة ثابتة الزمن حتى لا يُخمَّن المفتاح حرفاً حرفاً من زمن الرد.
function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const enc = new TextEncoder();
  const ba = enc.encode(a);
  const bb = enc.encode(b);
  if (ba.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ba.length; i++) diff |= ba[i] ^ bb[i];
  return diff === 0;
}

async function handleCorrect(request, env) {
  const declared = Number(request.headers.get("Content-Length") || 0);
  if (declared > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: "too_large" }, 413);
  }

  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: "too_large" }, 413);
  }

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return jsonResponse({ ok: false, error: "bad_json" }, 400);
  }

  if (!env.ADMIN_KEY || !safeEqual(body.key, env.ADMIN_KEY)) {
    return jsonResponse({ ok: false, error: "unauthorized" }, 401);
  }

  const { kind, title, anchor, text } = body;
  if (
    !ALLOWED_KINDS.has(kind) ||
    typeof title !== "string" || !title.trim() || title.length > 500 ||
    typeof anchor !== "string" || !ANCHOR_PATTERN.test(anchor) ||
    typeof text !== "string" || !text.trim()
  ) {
    return jsonResponse({ ok: false, error: "bad_fields" }, 400);
  }

  const value = {
    kind,
    title,
    text,
    updated: new Date().toISOString(),
  };
  await env.CORRECTIONS.put(anchor, JSON.stringify(value));
  return jsonResponse({ ok: true, anchor, updated: value.updated });
}

async function handleOverrides(env) {
  const overrides = {};
  let cursor;
  do {
    const page = await env.CORRECTIONS.list({ cursor });
    for (const key of page.keys) {
      const raw = await env.CORRECTIONS.get(key.name);
      if (!raw) continue;
      try {
        overrides[key.name] = JSON.parse(raw);
      } catch {
        // قيمة تالفة تُتخطى ولا تُسقط الباقي.
      }
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);

  // بلا ذاكرة مؤقتة: التصحيح يظهر فوراً بعد الحفظ.
  return jsonResponse(overrides, 200, { "Cache-Control": "no-store" });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (request.method === "POST" && url.pathname === "/correct") {
      return handleCorrect(request, env);
    }
    if (request.method === "GET" && url.pathname === "/overrides") {
      return handleOverrides(env);
    }
    return jsonResponse({ ok: false, error: "not_found" }, 404);
  },
};
