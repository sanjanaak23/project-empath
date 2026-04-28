import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { analyseLinguistics, buildStyleInstruction } from '@/lib/journal/linguisticAnalysis';
import type { LinguisticProfile } from '@/lib/journal/types';
import { ensureSession, saveEntry, saveLinguisticProfile } from '@/lib/journal/supabaseJournal';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: NextRequest) {
  try {
    const { content, allEntries, existingProfile, distortionContext, sessionToken } = await req.json();

    // ── Feature 01: Build linguistic profile ──────────────────────────────
    const profile: LinguisticProfile = analyseLinguistics(
      allEntries ?? [content],
      existingProfile ?? null
    );
    const styleInstruction = buildStyleInstruction(profile);

    // ── Feature 03 + 01 combined: Build the dual-personalised prompt ──────
    const distortionSummary = distortionContext
      ? `The user has shown these cognitive patterns recently: ${distortionContext}. Gently address the dominant one — don't lecture, offer just one alternative perspective.`
      : '';

    const combinedPrompt = `
You are a compassionate, evidence-based therapeutic companion.

STYLE INSTRUCTION (mirror the user's communication style exactly):
${styleInstruction}

${distortionSummary}

RULES:
- Never diagnose. Never give medical advice.
- Be warm but not saccharine.
- One gentle reframe maximum — don't overload.
- If distress seems high, gently suggest speaking with a professional.
- End with an open question that invites reflection.

The user just wrote this journal entry:
"${content}"

Respond now.`.trim();

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    
    // Retry loop for transient 503 errors
    let result;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        result = await model.generateContent(combinedPrompt);
        break;
      } catch (e: any) {
        if (attempt === 3 || !e?.message?.includes('503')) throw e;
        await new Promise(r => setTimeout(r, attempt * 2000));
      }
    }
    const aiResponse = result!.response.text();

    // Save to Supabase
    await ensureSession(sessionToken);
    const wordCount = content.split(/\s+/).length;
    const entryId = await saveEntry(sessionToken, content, wordCount);
    await saveLinguisticProfile(sessionToken, profile);

    return NextResponse.json({ profile, aiResponse, entryId });
  } catch (err) {
    console.error('[journal/analyze] FULL ERROR:', err);
    return NextResponse.json(
      { error: String(err) },
      { status: 500 }
    );
  }
}