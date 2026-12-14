const PREFIX = 'kl.';

const ownKeys = () => Object.keys(localStorage).filter(k => k.startsWith(PREFIX));

export function exportBackup() {
  const data: Record<string, string> = {};
  ownKeys().forEach(k => (data[k] = localStorage.getItem(k) ?? ''));
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `sowpnil-roy-life-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function importBackup(file: File) {
  const data = JSON.parse(await file.text()) as Record<string, unknown>;
  const entries = Object.entries(data).filter(([k, v]) => k.startsWith(PREFIX) && typeof v === 'string');
  if (!entries.length) throw new Error('empty-backup');
  entries.forEach(([k, v]) => localStorage.setItem(k, v as string));
  location.reload();
}

export function resetAll() {
  ownKeys().forEach(k => localStorage.removeItem(k));
  location.reload();
}
