/* backend/api/echo/report/route.ts
 * POST /api/echo/report
 * Receives: { entries: EchoEntry[], email?: string }
 * Returns:  { report: { title, opening, emotionalNarrative, patterns, closing } }
 * Uses:     GROQ_API_KEY, RESEND_API_KEY
 */

import Groq from 'groq-sdk';
import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

const SYSTEM_PROMPT = `You are a compassionate emotional poet and gentle witness for a private journaling app called "The Echo."

A user has recorded voice journal entries over the past week. You receive ONLY anonymized emotional metadata — no audio, no transcripts. Based on this data, create a gentle, poetic weekly Echo Report.

The report should:
1. Open with a warm, poetic paragraph acknowledging their week (2-3 sentences, literary quality)
2. Name the emotional themes that surfaced with gentleness (not clinical)
3. Notice any patterns (e.g., heavier at the start of the week, lighter toward the end)
4. Close with a brief affirmation or invitation (1-2 sentences)
5. Tone: like a letter from a wise, caring friend — not a therapist report

Return ONLY valid JSON — no markdown, no preamble:
{
  "title": "This Week's Echo",
  "opening": "...",
  "emotionalNarrative": "...",
  "patterns": "...",
  "closing": "..."
}`;

export async function POST(req: Request) {
  try {
    const { entries, email } = await req.json();

    if (!entries || !Array.isArray(entries) || entries.length === 0) {
      return NextResponse.json({ error: 'No entries provided' }, { status: 400 });
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
    }

    const summary = entries.map((e: any, i: number) => ({
      day: i + 1,
      emotions: e.emotions.map((em: any) => `${em.label} (intensity: ${em.intensity})`).join(', '),
      themes: e.themes.join(', '),
      moodScore: e.moodScore,
      durationSeconds: e.durationSeconds,
    }));

    const avgMood = entries.reduce((s: number, e: any) => s + e.moodScore, 0) / entries.length;
    const totalDuration = entries.reduce((s: number, e: any) => s + e.durationSeconds, 0);

    const groq = new Groq({ apiKey });

    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      max_tokens: 1024,
      temperature: 0.8,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        {
          role: 'user',
          content: `Weekly data (${entries.length} entries, avg mood: ${avgMood.toFixed(2)}, total speaking time: ${Math.floor(totalDuration / 60)} minutes):\n${JSON.stringify(summary, null, 2)}`,
        },
      ],
    });

    const raw = completion.choices[0]?.message?.content?.trim().replace(/```json|```/g, '').trim() ?? '';
    const report = JSON.parse(raw);

    if (email && process.env.RESEND_API_KEY) {
      const moodBar = Math.round(((avgMood + 1) / 2) * 100);
      const emailHtml = buildEmailHTML(report, entries.length, moodBar);

      await resend.emails.send({
        from: 'The Echo <onboarding@resend.dev>',
        to: email,
        subject: `Your Echo Report — ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}`,
        html: emailHtml,
      });
    }

    return NextResponse.json({ report });

  } catch (err: any) {
    console.error('Echo report error:', err?.message || err);
    return NextResponse.json({ error: 'Failed to generate report' }, { status: 500 });
  }
}

function buildEmailHTML(report: any, entryCount: number, moodBar: number): string {
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:0;background:#1A0F08;font-family:Georgia,serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#1A0F08;padding:40px 20px;">
  <tr><td align="center">
    <table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;">
      <tr><td style="padding:0 0 32px;text-align:center;">
        <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#6B5040;">heal held heard</p>
        <h1 style="margin:0;font-size:36px;font-weight:300;color:#FDF8F0;font-style:italic;">Your Echo Report</h1>
        <p style="margin:8px 0 0;font-size:13px;color:#6B5040;">${entryCount} echo${entryCount !== 1 ? 's' : ''} · ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
      </td></tr>
      <tr><td style="padding:0 0 24px;">
        <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.15em;text-transform:uppercase;color:#E8A882;">This week's energy</p>
        <div style="height:6px;background:rgba(253,250,245,0.08);border-radius:3px;overflow:hidden;">
          <div style="height:100%;width:${moodBar}%;background:linear-gradient(90deg,#8A9E80,#C9943A);border-radius:3px;"></div>
        </div>
      </td></tr>
      <tr><td style="padding:0 0 24px;">
        <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.15em;text-transform:uppercase;color:#E8A882;">Opening</p>
        <p style="margin:0;font-size:17px;line-height:1.7;color:#DFC9A5;font-style:italic;">${report.opening}</p>
      </td></tr>
      <tr><td style="padding:0 0 24px;border-left:2px solid rgba(196,113,74,0.3);">
        <div style="padding-left:20px;">
          <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.15em;text-transform:uppercase;color:#E8A882;">What surfaced</p>
          <p style="margin:0;font-size:15px;line-height:1.8;color:#C9B89F;">${report.emotionalNarrative}</p>
        </div>
      </td></tr>
      <tr><td style="padding:24px 0;">
        <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.15em;text-transform:uppercase;color:#E8A882;">Patterns noticed</p>
        <p style="margin:0;font-size:15px;line-height:1.8;color:#C9B89F;">${report.patterns}</p>
      </td></tr>
      <tr><td style="padding:0 0 40px;background:rgba(196,113,74,0.06);border-radius:16px;text-align:center;">
        <div style="padding:24px;">
          <p style="margin:0;font-size:18px;line-height:1.7;color:#FDF8F0;font-style:italic;">"${report.closing}"</p>
        </div>
      </td></tr>
      <tr><td style="padding:32px 0 0;text-align:center;border-top:1px solid rgba(201,184,159,0.1);">
        <p style="margin:0 0 4px;font-size:11px;color:#4A3020;">This report was generated from anonymized emotional patterns only.</p>
        <p style="margin:0;font-size:11px;color:#4A3020;">No audio was stored. No transcripts were sent. Your privacy is protected.</p>
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}