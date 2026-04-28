/* app/api/quiz/analyze/route.ts
 * DEMO MODE: Returns a realistic mock AI response when ANTHROPIC_API_KEY
 * has no credits. Switch DEMO_MODE to false once you add billing credits.
 */
import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { QUIZ_SECTIONS } from '@/lib/quiz/questions';
import type { Answers } from '@/lib/quiz/scoring';

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true'; // set in .env.local

function buildAnswerSummary(answers: Answers): string {
  const LABELS = ['Not at all', 'Some days', 'More than half the time', 'Nearly every day'];
  return QUIZ_SECTIONS.flatMap(section =>
    section.questions.map(q => {
      const val = answers[q.id] ?? 0;
      return `[${section.title}] "${q.text}" → ${LABELS[val]} (${val}/3)`;
    })
  ).join('\n');
}

// Generates a realistic mock based on actual scores so it feels personalised
function buildMockResponse(answers: Answers) {
  const dep  = (answers['q1'] ?? 0) + (answers['q2'] ?? 0) + (answers['q3'] ?? 0);
  const anx  = (answers['q4'] ?? 0) + (answers['q5'] ?? 0) + (answers['q6'] ?? 0);
  const str  = (answers['q7'] ?? 0) + (answers['q8'] ?? 0) + (answers['q9'] ?? 0);
  const con  = (answers['q10'] ?? 0) + (answers['q11'] ?? 0) + (answers['q12'] ?? 0);
  const total = dep + anx + str + con;

  const headlines: Record<string, string> = {
    low:      'Quietly tending to yourself',
    medium:   'Carrying more than it shows',
    high:     'Holding a lot, all at once',
  };
  const tier = total <= 10 ? 'low' : total <= 22 ? 'medium' : 'high';

  return {
    headline: headlines[tier],
    narrative: `Your answers paint a picture of someone who is ${tier === 'low' ? 'navigating life with relative steadiness, though still aware of the undercurrents beneath' : tier === 'medium' ? 'managing on the surface while carrying a quieter weight underneath — the kind that rarely shows but is very real' : 'moving through a genuinely difficult stretch, where the emotional load has become hard to ignore'}. The way you responded across all four areas suggests ${anx > dep ? 'your mind tends to run ahead of the present moment, anticipating and worrying' : 'your energy and mood are the areas asking for the most attention right now'}. That kind of self-awareness — being honest in a moment like this — is itself a meaningful act of care.`,
    dimensionInsights: {
      mood:       dep <= 2 ? 'Your mood appears relatively stable — there are ripples, but no overwhelming waves.' : dep <= 5 ? 'There are signs of heaviness in your day-to-day experience that deserve gentle attention.' : 'Low mood is showing up persistently across your answers — this is something worth bringing to a professional.',
      anxiety:    anx <= 2 ? 'Your anxiety levels appear manageable right now, with worry not dominating your inner world.' : anx <= 5 ? 'A thread of ongoing worry and tension runs through your answers — your nervous system may be working harder than it needs to.' : 'Anxiety is showing up significantly across your responses. This level of inner noise is exhausting to live with.',
      stress:     str <= 2 ? 'Stress doesn\'t appear to be overwhelming your capacity to cope at this moment.' : str <= 5 ? 'Scattered focus and sleep disruption suggest your system is under more strain than usual.' : 'Your answers indicate a high stress load — the kind that makes even ordinary things feel effortful.',
      connection: con <= 2 ? 'Your sense of connection to others and to yourself seems reasonably intact.' : con <= 5 ? 'There are signs of pulling inward — some distance from others and perhaps from yourself too.' : 'Isolation and self-criticism are showing up strongly. You deserve support that meets you where you actually are.',
    },
    strengths: [
      'Taking this check-in is a genuine act of self-awareness',
      anx < 4 ? 'Your anxiety is not yet overwhelming your daily functioning' : 'Despite high anxiety, you are still showing up and seeking support',
      total < 20 ? 'Your overall wellbeing has meaningful protective factors' : 'Your willingness to be honest shows real courage',
    ],
    focusAreas: [
      dep >= 3  ? 'Mood and energy — small moments of pleasure may need to be actively re-introduced' : 'Maintaining the emotional stability you currently have',
      anx >= 3  ? 'The worry loop — learning to interrupt it rather than follow it' : 'Keeping anxiety from growing through regular check-ins',
      str >= 3  ? 'Sleep and recovery — your nervous system needs more restoration time' : 'Stress management before it accumulates further',
    ],
    affirmation: total <= 10
      ? 'You are doing better than you might give yourself credit for — and tending to yourself now keeps it that way.'
      : total <= 22
      ? 'What you\'re carrying is real, and it makes sense that it\'s weighing on you — you don\'t have to figure it all out alone.'
      : 'Even in the heaviness of where you are right now, reaching out — like you\'re doing — is the first and most important step.',
    nextStep: total <= 10
      ? 'Even from a place of relative stability, one conversation with Dr. Reynolds can help you build the inner resources to stay there.'
      : total <= 22
      ? 'What you\'ve shared today suggests you\'d benefit meaningfully from professional support — a single session can shift more than you\'d expect.'
      : 'Your responses suggest that support sooner rather than later would make a real difference. Dr. Reynolds offers a free 15-minute consultation — please consider using it this week.',
    urgencyLevel: total >= 28 || (answers['q11'] ?? 0) >= 2 ? 'high' : total >= 16 ? 'moderate' : 'low',
  };
}

const SYSTEM_PROMPT = `You are a compassionate, clinically-informed mental wellness assistant for a therapy platform called "Heal · Held · Heard". Analyze the person's self-reported wellness check-in answers and produce a warm, insightful, personalized analysis.

IMPORTANT RULES:
- Never diagnose. Frame as reflection and self-awareness, not clinical fact.
- Be warm, empathetic, non-judgmental, and human.
- Ground your analysis in what the person actually said, not generic platitudes.
- Return ONLY valid JSON — no markdown, no preamble, no backticks.

Return ONLY this JSON structure:
{
  "headline": "2–5 word poetic summary of their emotional state",
  "narrative": "3–4 sentence warm, personal reflection. Speak directly as 'you'. Reference their specific patterns.",
  "dimensionInsights": {
    "mood": "1–2 sentences about their mood/depression answers",
    "anxiety": "1–2 sentences about their anxiety answers",
    "stress": "1–2 sentences about their stress answers",
    "connection": "1–2 sentences about their connection/isolation answers"
  },
  "strengths": ["2–3 short strings identifying positive signals in their answers"],
  "focusAreas": ["2–3 short strings identifying gentle areas to tend"],
  "affirmation": "One powerful, personal sentence that speaks directly to their experience",
  "nextStep": "One warm, specific sentence about why professional support could help them now",
  "urgencyLevel": "low | moderate | high"
}`;

const client = new Anthropic();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const answers: Answers = body.answers;

    if (!answers || typeof answers !== 'object') {
      return NextResponse.json({ error: 'Invalid answers payload' }, { status: 400 });
    }

    // ── DEMO MODE: return mock without hitting API ────────────────────────
    if (DEMO_MODE) {
      console.log('[quiz/analyze] DEMO_MODE active — returning mock response');
      await new Promise(r => setTimeout(r, 1800)); // realistic delay
      return NextResponse.json({ success: true, aiResult: buildMockResponse(answers) });
    }

    // ── LIVE MODE: call Claude API ────────────────────────────────────────
    const answerSummary = buildAnswerSummary(answers);

    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: `Here are my wellness check-in answers:\n\n${answerSummary}\n\nPlease analyze these and return the JSON object.`,
        },
      ],
    });

    const raw = message.content[0].type === 'text' ? message.content[0].text : '';
    const cleaned = raw.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
    const aiResult = JSON.parse(cleaned);

    return NextResponse.json({ success: true, aiResult });
  } catch (err: unknown) {
    // ── Billing / quota error: fall back to mock gracefully ──────────────
    const message = err instanceof Error ? err.message : String(err);
    const isBillingError = message.includes('credit balance') || message.includes('402') || message.includes('400');

    if (isBillingError) {
      console.warn('[quiz/analyze] Billing error — serving mock response as fallback');
      const body = await req.json().catch(() => ({}));
      const answers: Answers = body.answers ?? {};
      await new Promise(r => setTimeout(r, 1200));
      return NextResponse.json({ success: true, aiResult: buildMockResponse(answers) });
    }

    console.error('[quiz/analyze] Error:', err);
    return NextResponse.json({ error: 'Analysis failed', details: message }, { status: 500 });
  }
}