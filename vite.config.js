import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const APP_KEY = '2rknrnaj';
const KV_BASE = 'https://keyvalue.immanuel.co/api/KeyVal';

function sanitizeRollKey(roll) {
  const safe = String(roll || '2026ML005831').replace(/[^a-zA-Z0-9_]/g, '');
  return `bits_wilp_sem2_${safe || '2026ML005831'}_v2`;
}

function decodePayload(raw) {
  if (!raw) return null;
  const trimmed = String(raw).trim().replace(/^"|"$/g, '');
  if (!trimmed || trimmed === 'null') return null;
  try {
    const parsed = JSON.parse(Buffer.from(trimmed, 'base64url').toString('utf8'));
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

function sem2SyncDevPlugin() {
  const attachMiddleware = (middlewares) => {
    middlewares.use('/api/sem2-sync', async (req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'POST') return next();
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
      res.setHeader('Content-Type', 'application/json; charset=utf-8');

      try {
        const urlObj = new URL(req.url, 'http://localhost');
        if (req.method === 'GET') {
          const kvKey = sanitizeRollKey(urlObj.searchParams.get('roll'));
          const upstream = await fetch(`${KV_BASE}/GetValue/${APP_KEY}/${kvKey}`);
          const text = upstream.ok ? await upstream.text() : '';
          const data = decodePayload(text);
          res.statusCode = 200;
          res.end(JSON.stringify({ ok: true, source: data ? 'cloud' : 'empty', serverNowMs: Date.now(), data }));
          return;
        }

        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
        const kvKey = sanitizeRollKey(body.roll);
        const electives = Array.isArray(body.electives)
          ? body.electives.map((c) => String(c).trim()).filter(Boolean).slice(0, 12)
          : null;
        if (!electives) {
          res.statusCode = 400;
          res.end(JSON.stringify({ ok: false, error: 'Invalid electives payload' }));
          return;
        }
        const data = { electives, updatedAt: Number(body.updatedAt) || Date.now() };
        const encoded = Buffer.from(JSON.stringify(data), 'utf8').toString('base64url');
        await fetch(`${KV_BASE}/UpdateValue/${APP_KEY}/${kvKey}/${encoded}`, { method: 'POST' });
        res.statusCode = 200;
        res.end(JSON.stringify({ ok: true, source: 'cloud', data }));
      } catch (err) {
        res.statusCode = 200;
        res.end(JSON.stringify({ ok: false, error: err?.message || 'Sync error', data: null }));
      }
    });
  };

  return {
    name: 'sem2-cloud-sync-dev',
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), sem2SyncDevPlugin()],
  server: {
    host: '0.0.0.0',
    port: process.env.PORT ? parseInt(process.env.PORT) : 5173,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: process.env.PORT ? parseInt(process.env.PORT) : 4173,
    allowedHosts: true,
  },
})
