/* lib/quiz/types.ts */
export type QuizQuestion = {
  id: string;
  text: string;
  subtext?: string;
  options: { label: string; value: number }[];
};

export type QuizSection = {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
};

// AI-generated enrichment — returned from /api/quiz/analyze
export type AIQuizInsight = {
  headline: string;           // e.g. "Quietly carrying too much"
  narrative: string;          // 3–4 sentence personal reflection
  dimensionInsights: {
    mood: string;
    anxiety: string;
    stress: string;
    connection: string;
  };
  strengths: string[];        // 2–3 positive signals
  focusAreas: string[];       // 2–3 gentle areas to tend
  affirmation: string;        // one powerful personal sentence
  nextStep: string;           // warm CTA sentence
  urgencyLevel: 'low' | 'moderate' | 'high';
};

export type QuizResult = {
  // Rule-based scores (always computed, used as fallback + chart data)
  totalScore: number;
  anxietyScore: number;
  depressionScore: number;
  stressScore: number;
  connectionScore: number;
  level: 'minimal' | 'mild' | 'moderate' | 'significant';
  primaryTheme: string;
  specialties: SpecialtyMatch[];

  // Legacy fallback fields (used if AI call fails)
  affirmation: string;
  nextStep: string;

  // AI-powered enrichment (null while loading, populated after API call)
  aiInsight: AIQuizInsight | null;

  // Supabase log ID (populated after save)
  savedId?: string;
};

export type SpecialtyMatch = {
  slug: string;
  label: string;
  relevance: 'primary' | 'secondary';
  tagline: string;
};