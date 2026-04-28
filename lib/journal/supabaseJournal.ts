// lib/journal/supabaseJournal.ts
import { createClient } from '@supabase/supabase-js';
import type { LinguisticProfile, DistortionAnalysis } from './types';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// Call this before any other write — ensures the session row exists
export async function ensureSession(sessionToken: string) {
  await supabase
    .from('user_sessions')
    .upsert({ session_token: sessionToken }, { onConflict: 'session_token' });
}

// Saves the entry and returns the new row's id
export async function saveEntry(
  sessionToken: string,
  content: string,
  wordCount: number
): Promise<string | null> {
  const now = new Date();
  const { data, error } = await supabase
    .from('journal_entries')
    .insert({
      session_id: sessionToken,
      content,
      word_count: wordCount,
      char_count: content.length,
      day_of_week: now.getDay(),
      hour_of_day: now.getHours(),
    })
    .select('id')
    .single();

  if (error) { console.error('[supabase] saveEntry', error); return null; }
  return data.id;
}

// Updates (or creates) the linguistic profile row for this session
export async function saveLinguisticProfile(
  sessionToken: string,
  profile: LinguisticProfile
) {
  const { error } = await supabase
    .from('linguistic_profiles')
    .upsert({
      session_id: sessionToken,
      avg_word_length: profile.avgWordLength,
      avg_sentence_length: profile.avgSentenceLength,
      emotion_word_ratio: profile.emotionWordRatio,
      metaphor_usage_rate: profile.metaphorUsageRate,
      vocabulary_richness: profile.vocabularyRichness,
      tone_label: profile.toneLabel,
      entries_analysed: profile.entriesAnalysed,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'session_id' });

  if (error) console.error('[supabase] saveLinguisticProfile', error);
}

// Saves the distortion scores for one entry
export async function saveDistortionScores(
  entryId: string,
  sessionToken: string,
  analysis: DistortionAnalysis
) {
  const { error } = await supabase
    .from('distortion_scores')
    .insert({
      entry_id: entryId,
      session_id: sessionToken,
      scores: analysis.scores,
      dominant_distortion: analysis.dominantDistortion,
      distress_level: analysis.distressLevel,
      flagged_phrase: analysis.flaggedPhrase,
      reframe_suggestion: analysis.reframeSuggestion,
    });

  if (error) console.error('[supabase] saveDistortionScores', error);
}