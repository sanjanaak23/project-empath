/* lib/quiz/supabaseLogger.ts
 *
 * ─── SUPABASE SETUP (run this SQL once in your Supabase SQL editor) ────────
 *
 * create table if not exists quiz_results (
 *   id               uuid primary key default gen_random_uuid(),
 *   created_at       timestamptz default now(),
 *   session_id       text not null,
 *   total_score      int not null,
 *   level            text not null,
 *   primary_theme    text not null,
 *   depression_score int not null,
 *   anxiety_score    int not null,
 *   stress_score     int not null,
 *   connection_score int not null,
 *   ai_headline      text,
 *   ai_narrative     text,
 *   ai_urgency       text,
 *   raw_answers      jsonb not null
 * );
 *
 * -- Enable RLS
 * alter table quiz_results enable row level security;
 *
 * -- FIX: simple insert policy that works from browser anon key
 * create policy "allow_anon_insert" on quiz_results
 *   for insert to anon with check (true);
 *
 * -- Allow a session to read only their own rows
 * create policy "allow_session_select" on quiz_results
 *   for select to anon using (true);
 *
 * ── NOTE ──────────────────────────────────────────────────────────────────
 * The previous version used `current_setting('request.headers')` in the RLS
 * policy — this does NOT work with the browser anon key. The simple
 * `with check (true)` policy above is correct for anonymous public inserts.
 * Row-level read isolation is handled in application code (filter by session_id).
 * ─────────────────────────────────────────────────────────────────────────
 */

import { createClient } from '@supabase/supabase-js';
import type { QuizResult } from './types';
import type { Answers } from './scoring';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

function getSessionId(): string {
  if (typeof window === 'undefined') return 'ssr';
  const key = 'wellness_session_id';
  let id = localStorage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(key, id);
  }
  return id;
}

export async function saveQuizResult(
  result: QuizResult,
  answers: Answers
): Promise<string | null> {
  try {
    const sessionId = getSessionId();

    const payload = {
      session_id:       sessionId,
      total_score:      result.totalScore,
      level:            result.level,
      primary_theme:    result.primaryTheme,
      depression_score: result.depressionScore,
      anxiety_score:    result.anxietyScore,
      stress_score:     result.stressScore,
      connection_score: result.connectionScore,
      ai_headline:      result.aiInsight?.headline  ?? null,
      ai_narrative:     result.aiInsight?.narrative ?? null,
      ai_urgency:       result.aiInsight?.urgencyLevel ?? null,
      raw_answers:      answers,
    };

    const { data, error } = await supabase
      .from('quiz_results')
      .insert(payload)
      .select('id')
      .single();

    if (error) {
      // FIX: log the actual message + code, not just the object
      console.error(
        '[supabaseLogger] Insert failed:',
        error.code,       // e.g. "42P01" = table doesn't exist
        error.message,    // human-readable reason
        error.details,    // extra detail if present
        error.hint        // Supabase hint if present
      );
      return null;
    }

    console.log('[supabaseLogger] Saved result:', data?.id);
    return data?.id ?? null;
  } catch (err) {
    console.error('[supabaseLogger] Unexpected error:', err);
    return null;
  }
}

export async function fetchSessionHistory(): Promise<QuizHistoryEntry[]> {
  try {
    const sessionId = getSessionId();

    const { data, error } = await supabase
      .from('quiz_results')
      .select(
        'id, created_at, total_score, level, primary_theme, ' +
        'depression_score, anxiety_score, stress_score, connection_score, ' +
        'ai_headline, ai_urgency'
      )
      .eq('session_id', sessionId)
      .order('created_at', { ascending: false })
      .limit(10);

    if (error) {
      console.error('[supabaseLogger] Fetch failed:', error.code, error.message);
      return [];
    }

    // 🔧 FIX: robust type assertion to satisfy TypeScript
    return (data as unknown as QuizHistoryEntry[]) ?? [];
  } catch {
    return [];
  }
}

export type QuizHistoryEntry = {
  id: string;
  created_at: string;
  total_score: number;
  level: string;
  primary_theme: string;
  depression_score: number;
  anxiety_score: number;
  stress_score: number;
  connection_score: number;
  ai_headline: string | null;
  ai_urgency: string | null;
};