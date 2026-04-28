// app/api/journal/distortions/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { getEmptyScores } from '@/lib/journal/distortionDetector';
import { saveDistortionScores } from '@/lib/journal/supabaseJournal'; // ✅ Added import

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: NextRequest) {
  try {
    // ✅ Destructure sessionToken and entryId along with content
    const { content, sessionToken, entryId } = await req.json();

    const prompt = `
You are a CBT-trained analyst. Analyse the journal entry below for cognitive distortions.
Return ONLY valid JSON — no explanation, no markdown, no code fences.

The JSON must have exactly this shape:
{
  "scores": {
    "catastrophising": 0.0,
    "black_and_white": 0.0,
    "mind_reading": 0.0,
    "fortune_telling": 0.0,
    "emotional_reasoning": 0.0,
    "should_statements": 0.0,
    "personalisation": 0.0,
    "magnification": 0.0,
    "mental_filter": 0.0,
    "labelling": 0.0
  },
  "dominantDistortion": "name or none",
  "distressLevel": 5,
  "flaggedPhrase": "exact phrase from the text, or empty string",
  "reframeSuggestion": "one sentence alternative perspective"
}

Scores are 0.0 to 1.0. distressLevel is 1-10.

Journal entry:
"${content}"`.trim();

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    
    // Retry loop for transient 503 errors
    let result;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        result = await model.generateContent(prompt);
        break;
      } catch (e: any) {
        if (attempt === 3 || !e?.message?.includes('503')) throw e;
        await new Promise(r => setTimeout(r, attempt * 2000));
      }
    }
    let text = result!.response.text().trim();

    // Strip any accidental markdown fences Gemini adds
    text = text.replace(/```json|```/g, '').trim();

    const parsed = JSON.parse(text);

    // Safety net: fill any missing keys with 0
    const scores = { ...getEmptyScores(), ...parsed.scores };

    // ✅ Save distortion scores to Supabase (if both identifiers are provided)
    if (sessionToken && entryId) {
      await saveDistortionScores(entryId, sessionToken, parsed);
    }

    return NextResponse.json({ ...parsed, scores });
  } catch (err) {
    console.error('[journal/distortions] FULL ERROR:', err);
    return NextResponse.json(
      { error: String(err) },
      { status: 500 }
    );
  }
}