/* backend/api/echo/analyze/route.ts
 * POST /api/echo/analyze
 * Receives: { transcript: string }
 * Returns:  { emotions, themes, moodScore, reflection }
 * Uses:     GROQ_API_KEY
 */

import Groq from 'groq-sdk';
import { NextResponse } from 'next/server';

const FALLBACK = {
  emotions: [{ label: 'present', intensity: 0.5 }],
  themes: ['inner life', 'reflection'],
  moodScore: 0,
  reflection: 'Whatever you are carrying today, you took a moment to be with it — and that is enough.',
};

const SYSTEM_PROMPT = `You are a compassionate emotional pattern analyst for a private voice journaling app called "The Echo."

Your role: analyze a journal transcript and return a structured emotional analysis plus a brief poetic reflection.

Rules:
- Be warm, non-clinical, non-judgmental. Never diagnose or prescribe.
- The reflection should feel like a compassionate witness — NOT advice. 1-2 sentences, poetic and gentle.
- Identify 2-4 primary emotions with intensity scores 0.0-1.0
- Identify 2-4 themes (abstract: e.g., "work pressure", "self-doubt", "relationship longing")
- moodScore: float from -1.0 (very distressed) to 1.0 (very positive), 0 = neutral
- If the transcript is unclear, still generate a warm generic reflection.

Return ONLY valid JSON — no markdown, no preamble, no trailing text:
{
  "emotions": [{ "label": "anxiety", "intensity": 0.8 }],
  "themes": ["work pressure", "isolation"],
  "moodScore": -0.4,
  "reflection": "There is so much you are carrying right now — and the fact that you spoke it aloud is already a kind of courage."
}`;

export async function POST(req: Request) {
  try {
    const { transcript } = await req.json();

    if (!transcript || typeof transcript !== 'string') {
      return NextResponse.json(FALLBACK);
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      console.error('Missing GROQ_API_KEY');
      return NextResponse.json(FALLBACK);
    }

    const groq = new Groq({ apiKey });

    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      max_tokens: 512,
      temperature: 0.7,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: `Transcript to analyze:\n"${transcript.slice(0, 1500)}"` },
      ],
    });

    const raw = completion.choices[0]?.message?.content?.trim().replace(/```json|```/g, '').trim() ?? '';

    let data: any;
    try {
      data = JSON.parse(raw);
    } catch {
      const reflectionMatch = raw.match(/"reflection"\s*:\s*"([^"]+)"/);
      const moodMatch = raw.match(/"moodScore"\s*:\s*([-\d.]+)/);
      data = {
        ...FALLBACK,
        reflection: reflectionMatch?.[1] || FALLBACK.reflection,
        moodScore: moodMatch ? parseFloat(moodMatch[1]) : 0,
      };
    }

    return NextResponse.json({
      emotions: Array.isArray(data.emotions) && data.emotions.length > 0 ? data.emotions : FALLBACK.emotions,
      themes: Array.isArray(data.themes) && data.themes.length > 0 ? data.themes : FALLBACK.themes,
      moodScore: typeof data.moodScore === 'number' ? Math.max(-1, Math.min(1, data.moodScore)) : 0,
      reflection: typeof data.reflection === 'string' && data.reflection.length > 0 ? data.reflection : FALLBACK.reflection,
    });

  } catch (err: any) {
    console.error('Echo analyze error:', err?.message || err);
    return NextResponse.json(FALLBACK);
  }
}