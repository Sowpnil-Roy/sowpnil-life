// 🌐 Browser side: nijer server (/api/translate) ke dake. API key browser e thake na.
export async function translate(text: string, target: 'en' | 'bn'): Promise<string> {
  const r = await fetch('/api/translate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, target }),
  });
  if (!r.ok) throw new Error('translate-failed');
  const data = (await r.json()) as { translated?: string };
  if (!data.translated) throw new Error('translate-failed');
  return data.translated;
}
