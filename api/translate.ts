// 🔐 Vercel serverless function: POST /api/translate
// API key shudhu ekhane (server e) thake, browser e kokhono jay na.
// Local e test: `vercel dev` (npm run dev e api/ chole na).

// process.env globalThis theke pori, jate @types/node thakuk ba na thakuk, type error na hoy
const env = (globalThis as unknown as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {};

interface Req {
  method?: string;
  body?: { text?: unknown; target?: unknown } | string;
}
interface Res {
  status(code: number): Res;
  json(data: unknown): void;
  setHeader(name: string, value: string): void;
}

export default async function handler(req: Req, res: Res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });

  const key = env.GOOGLE_API_KEY;
  if (!key) return res.status(500).json({ error: 'GOOGLE_API_KEY set kora hoy ni' });

  let body = req.body ?? {};
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'bad json' });
    }
  }
  const { text, target } = body as { text?: unknown; target?: unknown };

  if (typeof text !== 'string' || !text.trim() || text.length > 1000)
    return res.status(400).json({ error: 'bad text' });
  if (target !== 'en' && target !== 'bn')
    return res.status(400).json({ error: 'bad target' });

  try {
    const r = await fetch(
      `https://translation.googleapis.com/language/translate/v2?key=${encodeURIComponent(key)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ q: text, source: 'ko', target, format: 'text' }),
      },
    );
    if (!r.ok) return res.status(502).json({ error: 'google error' });

    const data = (await r.json()) as {
      data?: { translations?: { translatedText?: string }[] };
    };
    const translated = data.data?.translations?.[0]?.translatedText;
    if (!translated) return res.status(502).json({ error: 'empty result' });

    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ translated });
  } catch {
    return res.status(502).json({ error: 'network error' });
  }
}
