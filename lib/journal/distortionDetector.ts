// lib/journal/distortionDetector.ts
import type { DistortionScores } from './types';

// Returns a human-readable label for the radar chart
export const DISTORTION_LABELS: Record<keyof DistortionScores, string> = {
  catastrophising:     'Catastrophising',
  black_and_white:     'Black & White',
  mind_reading:        'Mind Reading',
  fortune_telling:     'Fortune Telling',
  emotional_reasoning: 'Emotional Reasoning',
  should_statements:   'Should Statements',
  personalisation:     'Personalisation',
  magnification:       'Magnification',
  mental_filter:       'Mental Filter',
  labelling:           'Labelling',
};

export function getEmptyScores(): DistortionScores {
  return {
    catastrophising: 0, black_and_white: 0, mind_reading: 0,
    fortune_telling: 0, emotional_reasoning: 0, should_statements: 0,
    personalisation: 0, magnification: 0, mental_filter: 0, labelling: 0,
  };
}

// Average multiple distortion score objects (for weekly view)
export function averageDistortionScores(scoresList: DistortionScores[]): DistortionScores {
  // Filter out any malformed entries where scores is undefined/null
  const valid = scoresList.filter(s => s != null && typeof s.catastrophising === 'number');
  if (valid.length === 0) return getEmptyScores();
  const keys = Object.keys(getEmptyScores()) as (keyof DistortionScores)[];
  const totals = getEmptyScores();
  for (const scores of valid) {
    for (const key of keys) totals[key] += (scores[key] ?? 0);
  }
  const result = getEmptyScores();
  for (const key of keys) result[key] = parseFloat((totals[key] / valid.length).toFixed(3));
  return result;
}

export function getDominantDistortion(scores: DistortionScores): string {
  let max = 0;
  let dominant: keyof DistortionScores = 'catastrophising';
  for (const [key, val] of Object.entries(scores)) {
    if (val > max) { max = val; dominant = key as keyof DistortionScores; }
  }
  return max > 0.25 ? DISTORTION_LABELS[dominant] : 'none';
}