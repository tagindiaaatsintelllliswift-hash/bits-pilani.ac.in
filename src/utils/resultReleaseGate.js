export const SEM1_RESULT_RELEASE_ISO = '2026-12-30T11:00:00+05:30';
export const SEM1_RESULT_RELEASE_MS = new Date(SEM1_RESULT_RELEASE_ISO).getTime();

export function isSem1ResultPublished(nowMs = Date.now()) {
  return Number(nowMs) >= SEM1_RESULT_RELEASE_MS;
}

export function getRemainingToResultMs(nowMs = Date.now()) {
  return Math.max(0, SEM1_RESULT_RELEASE_MS - Number(nowMs));
}

export function formatIstClock(ms = Date.now()) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  }).format(new Date(ms));
}

export function formatCountdownHms(diffMs) {
  const safe = Math.max(0, Math.floor(Number(diffMs) / 1000));
  const days = Math.floor(safe / 86400);
  const hrs = Math.floor((safe % 86400) / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const pad = (n) => String(n).padStart(2, '0');
  if (days > 0) {
    return `${days}d : ${pad(hrs)}h : ${pad(mins)}m : ${pad(secs)}s`;
  }
  return `${pad(hrs)}h : ${pad(mins)}m : ${pad(secs)}s`;
}
