/* lib/quiz/scoring.ts
 * computeResult() — synchronous, instant rule-based scoring.
 * Used immediately on quiz completion so results render without waiting.
 * AI insight is fetched separately and overlaid asynchronously.
 */
import type { QuizResult, SpecialtyMatch } from './types';

export type Answers = Record<string, number>;

export function computeResult(answers: Answers): QuizResult {
  const depressionScore  = (answers['q1']  ?? 0) + (answers['q2']  ?? 0) + (answers['q3']  ?? 0);
  const anxietyScore     = (answers['q4']  ?? 0) + (answers['q5']  ?? 0) + (answers['q6']  ?? 0);
  const stressScore      = (answers['q7']  ?? 0) + (answers['q8']  ?? 0) + (answers['q9']  ?? 0);
  const connectionScore  = (answers['q10'] ?? 0) + (answers['q11'] ?? 0) + (answers['q12'] ?? 0);
  const totalScore       = depressionScore + anxietyScore + stressScore + connectionScore;

  const level: QuizResult['level'] =
    totalScore <= 8  ? 'minimal'     :
    totalScore <= 16 ? 'mild'        :
    totalScore <= 24 ? 'moderate'    : 'significant';

  const scores: [string, number][] = [
    ['depression', depressionScore],
    ['anxiety',    anxietyScore],
    ['stress',     stressScore],
    ['connection', connectionScore],
  ];
  const [primaryTheme] = [...scores].sort((a, b) => b[1] - a[1])[0];

  return {
    totalScore,
    anxietyScore,
    depressionScore,
    stressScore,
    connectionScore,
    level,
    primaryTheme,
    specialties: matchSpecialties(depressionScore, anxietyScore, stressScore, connectionScore),
    affirmation: getFallbackAffirmation(level, primaryTheme),
    nextStep:    getFallbackNextStep(level),
    aiInsight:   null, // populated async in QuizShell after API call
  };
}

// ─── Specialty matching ────────────────────────────────────────────────────

function matchSpecialties(dep: number, anx: number, stress: number, connection: number): SpecialtyMatch[] {
  const results: SpecialtyMatch[] = [];
  if (anx >= 3)        results.push({ slug: 'anxiety', label: 'Anxiety & Worry',       relevance: 'primary',                                tagline: "Learning to quiet a mind that won't slow down." });
  if (dep >= 3)        results.push({ slug: 'trauma',  label: 'Trauma & Low Mood',      relevance: results.length === 0 ? 'primary' : 'secondary', tagline: 'Finding your way back when life feels grey.' });
  if (stress >= 3)     results.push({ slug: 'burnout', label: 'Stress & Burnout',       relevance: results.length === 0 ? 'primary' : 'secondary', tagline: 'Learning to rest without guilt.' });
  if (connection >= 3) results.push({ slug: 'anxiety', label: 'Connection & Isolation', relevance: results.length === 0 ? 'primary' : 'secondary', tagline: 'Building deeper, safer bonds.' });
  if (results.length === 0) results.push({ slug: 'anxiety', label: 'General Wellbeing', relevance: 'primary', tagline: 'A space to understand yourself more fully.' });
  return results.slice(0, 3);
}

// ─── Fallback text (used if AI call fails or while loading) ───────────────

function getFallbackAffirmation(level: QuizResult['level'], theme: string): string {
  const map: Record<string, Record<string, string>> = {
    minimal:     { depression: "You're doing better than it might feel some days — reaching out shows real self-awareness.", anxiety: 'Your mind is quieter than many. Still, tending to it proactively is one of the best things you can do.', default: "You're in a good place. Therapy can help you stay there." },
    mild:        { depression: "What you're carrying is real, even if others can't see it. You don't have to carry it alone.", anxiety: 'A busy, worrying mind is exhausting. You deserve space to exhale.', default: 'These feelings are more common than most people admit. Support can make a real difference.' },
    moderate:    { depression: "What you're experiencing deserves real attention and care — and it is very treatable.", anxiety: 'Sustained anxiety takes a toll. Support at this level can change things meaningfully.', default: "The weight you're carrying is significant. Reaching out is one of the most courageous things you can do." },
    significant: { depression: "Please know: what you're feeling is not permanent, even when it feels that way. Help works.", anxiety: 'This level of anxiety is overwhelming to live with. There is so much that can help.', default: "What you're carrying is heavy. You do not need to carry it alone. Please take the next step." },
  };
  return map[level]?.[theme] ?? map[level]?.default ?? map['mild'].default;
}

function getFallbackNextStep(level: QuizResult['level']): string {
  const steps: Record<QuizResult['level'], string> = {
    minimal:     'Even in a good season, therapy can deepen self-understanding and build resilience.',
    mild:        "Scheduling even one conversation can shift things more than you'd expect. Dr. Reynolds has open slots.",
    moderate:    'At this level, professional support makes a meaningful difference. Please consider reaching out this week.',
    significant: "Your results suggest you'd benefit from support soon. Dr. Reynolds offers a free 15-minute consultation — please use it.",
  };
  return steps[level];
}