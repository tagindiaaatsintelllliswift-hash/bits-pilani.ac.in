const APP_KEY = '2rknrnaj';
const KV_BASE = 'https://keyvalue.immanuel.co/api/KeyVal';

// Warm-instance fallback cache in case upstream briefly throttles
const memoryCache = new Map();

function sanitizeRollKey(roll) {
  const safe = String(roll || '2026ML005831').replace(/[^a-zA-Z0-9_]/g, '');
  return `bits_wilp_sem2_${safe || '2026ML005831'}_v2`;
}

function encodePayload(data) {
  return Buffer.from(JSON.stringify(data), 'utf8').toString('base64url');
}

function decodePayload(raw) {
  if (!raw) return null;
  const trimmed = String(raw).trim().replace(/^"|"$/g, '');
  if (!trimmed || trimmed === 'null') return null;
  try {
    const jsonStr = Buffer.from(trimmed, 'base64url').toString('utf8');
    const parsed = JSON.parse(jsonStr);
    if (parsed && Array.isArray(parsed.electives)) {
      return {
        electives: parsed.electives.map((c) => String(c)).slice(0, 12),
        updatedAt: Number(parsed.updatedAt) || 0
      };
    }
  } catch {
    return null;
  }
  return null;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  const roll = req.query?.roll || req.body?.roll || '2026ML005831';
  const kvKey = sanitizeRollKey(roll);

  if (req.method === 'GET') {
    try {
      const upstream = await fetch(`${KV_BASE}/GetValue/${APP_KEY}/${kvKey}`);
      if (upstream.ok) {
        const text = await upstream.text();
        const decoded = decodePayload(text);
        if (decoded) {
          memoryCache.set(kvKey, decoded);
          return res.status(200).json({ ok: true, source: 'cloud', serverNowMs: Date.now(), data: decoded });
        }
      }
    } catch {
      // fall through to warm cache
    }
    const cached = memoryCache.get(kvKey) || null;
    return res.status(200).json({ ok: true, source: cached ? 'cache' : 'empty', serverNowMs: Date.now(), data: cached });
  }

  if (req.method === 'POST') {
    try {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const electives = Array.isArray(body.electives)
        ? body.electives.map((c) => String(c).trim()).filter(Boolean).slice(0, 12)
        : null;
      if (!electives) {
        return res.status(400).json({ ok: false, error: 'Invalid electives payload' });
      }
      const data = {
        electives,
        updatedAt: Number(body.updatedAt) || Date.now()
      };
      memoryCache.set(kvKey, data);

      const encoded = encodePayload(data);
      const upstream = await fetch(`${KV_BASE}/UpdateValue/${APP_KEY}/${kvKey}/${encoded}`, {
        method: 'POST'
      });
      if (!upstream.ok) {
        return res.status(200).json({ ok: true, source: 'cache-only', data });
      }
      return res.status(200).json({ ok: true, source: 'cloud', data });
    } catch (err) {
      return res.status(500).json({ ok: false, error: err?.message || 'Sync error' });
    }
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
}
