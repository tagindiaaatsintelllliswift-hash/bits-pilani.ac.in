import { SEM2_SELECTED_ELECTIVES_STORAGE_KEY } from '../data/semester2CurriculumData';

const SYNC_META_STORAGE_KEY = 'bits_sem2_sync_meta_v2';

export function getLocalSyncTimestamp() {
  try {
    const raw = localStorage.getItem(SYNC_META_STORAGE_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    return Number(parsed?.updatedAt) || 0;
  } catch {
    return 0;
  }
}

export function saveLocalElectiveState(electives, updatedAt) {
  try {
    localStorage.setItem(SEM2_SELECTED_ELECTIVES_STORAGE_KEY, JSON.stringify(electives));
    localStorage.setItem(
      SYNC_META_STORAGE_KEY,
      JSON.stringify({ updatedAt: Number(updatedAt) || Date.now() })
    );
  } catch {
    // ignore storage quota errors
  }
}

export async function fetchSyncedElectives(roll = '2026ML005831') {
  const res = await fetch(`/api/sem2-sync?roll=${encodeURIComponent(roll)}`, {
    method: 'GET',
    cache: 'no-store'
  });
  if (!res.ok) throw new Error('Cloud sync fetch failed');
  const json = await res.json();
  const headerDateMs = Date.parse(res.headers.get('date') || '');
  const serverNowMs =
    Number(json?.serverNowMs) || (Number.isFinite(headerDateMs) ? headerDateMs : null);
  if (!json?.ok || !json?.data || !Array.isArray(json.data.electives)) {
    return serverNowMs ? { electives: null, updatedAt: 0, serverNowMs } : null;
  }
  return {
    electives: json.data.electives,
    updatedAt: Number(json.data.updatedAt) || 0,
    serverNowMs
  };
}

export async function pushSyncedElectives(roll = '2026ML005831', electives = []) {
  const updatedAt = Date.now();
  saveLocalElectiveState(electives, updatedAt);

  const res = await fetch('/api/sem2-sync', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ roll, electives, updatedAt }),
    keepalive: true
  });
  if (!res.ok) throw new Error('Cloud sync update failed');
  const json = await res.json();
  return json?.data || { electives, updatedAt };
}
