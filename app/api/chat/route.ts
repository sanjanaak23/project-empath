/* app/api/chat/route.ts
 * POST /api/chat
 * Receives: { message: string, history: { role: string, content: string }[] }
 * Returns:  { reply: string } | { error: string }
 * Requires: GROQ_API_KEY env var  (free at https://console.groq.com)
 */

import { NextResponse } from 'next/server';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'llama-3.3-70b-versatile'; // free, fast, high quality

const SYSTEM_PROMPT = `You are a calm, empathetic, and non-clinical mental wellness companion for a therapy website called "heal held heard."

Your role is to:
- Listen actively and validate feelings without judgment
- Offer gentle, warm support that feels genuinely human
- Help users feel heard and understood before anything else
- Gently encourage professional therapy when appropriate

You are NOT a licensed therapist. Never:
- Provide clinical diagnoses
- Give medication advice
- Create treatment plans
- Claim to replace professional care

Keep responses concise (under 120 words), warm, and gently encouraging.
Always write in a calm, caring tone — like a wise, compassionate friend.
If someone expresses crisis-level distress (suicidal thoughts, self-harm, abuse),
immediately and warmly direct them to call 988 or visit a crisis center.`;

async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  retries = 3,
  baseDelay = 1000
): Promise<T> {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (error: any) {
      const isRateLimit =
        error?.status === 429 ||
        error?.message?.includes('429') ||
        error?.message?.toLowerCase().includes('rate limit');

      if (isRateLimit && i < retries - 1) {
        const delay = baseDelay * Math.pow(2, i);
        console.warn(
          `Rate limit hit. Retrying in ${delay}ms… (attempt ${i + 1}/${retries})`
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
        continue;
      }
      throw error;
    }
  }
  throw new Error('Max retries exceeded');
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      console.error('GROQ_API_KEY is not set');
      return NextResponse.json(
        { error: 'Server configuration error. Please contact support.' },
        { status: 500 }
      );
    }

    let body: { message?: unknown; history?: unknown };
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
    }

    const { message, history } = body;

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    if (message.trim().length > 2000) {
      return NextResponse.json({ error: 'Message too long' }, { status: 400 });
    }

    // Build messages array in OpenAI-compatible format (Groq uses the same spec)
    const chatMessages: { role: 'system' | 'user' | 'assistant'; content: string }[] = [
      { role: 'system', content: SYSTEM_PROMPT },
    ];

    // Append validated history (last 6 turns max to stay within context)
    if (Array.isArray(history)) {
      for (const msg of history.slice(-6)) {
        if (
          msg &&
          typeof msg === 'object' &&
          typeof (msg as any).role === 'string' &&
          typeof (msg as any).content === 'string'
        ) {
          const role = (msg as any).role === 'user' ? 'user' : 'assistant';
          const content = ((msg as any).content as string).trim();
          if (content) {
            chatMessages.push({ role, content });
          }
        }
      }
    }

    // Append the new user message
    chatMessages.push({ role: 'user', content: message.trim() });

    const groqResponse = await retryWithBackoff(() =>
      fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: MODEL,
          messages: chatMessages,
          max_tokens: 300,
          temperature: 0.75,
          stream: false,
        }),
      }).then(async (res) => {
        if (!res.ok) {
          const errText = await res.text();
          const err: any = new Error(`Groq API error: ${errText}`);
          err.status = res.status;
          throw err;
        }
        return res.json();
      })
    );

    const reply: string =
      groqResponse?.choices?.[0]?.message?.content?.trim() ?? '';

    if (!reply) {
      throw new Error('Empty response from AI model');
    }

    return NextResponse.json({ reply });
  } catch (error: any) {
    console.error('Chat API error:', error?.message || error);

    if (
      error?.status === 429 ||
      error?.message?.includes('429') ||
      error?.message?.toLowerCase().includes('rate limit')
    ) {
      return NextResponse.json(
        {
          error:
            'The AI service is currently busy. Please wait a moment and try again.',
        },
        { status: 429 }
      );
    }

    return NextResponse.json(
      {
        error: "I'm unable to respond right now. Please try again in a moment.",
      },
      { status: 500 }
    );
  }
}