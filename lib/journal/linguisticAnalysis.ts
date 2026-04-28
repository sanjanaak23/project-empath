// lib/journal/linguisticAnalysis.ts
import type { LinguisticProfile } from './types';

// Emotional vocabulary bank — words that signal emotional intensity
const EMOTION_WORDS = new Set([
  'devastated','heartbroken','overwhelmed','anxious','terrified','hopeless',
  'worthless','ashamed','furious','disgusted','numb','hollow','trapped',
  'hopeful','grateful','peaceful','joyful','loved','safe','proud','excited',
  'nervous','scared','worried','lonely','sad','angry','hurt','confused',
  'exhausted','drained','empty','broken','lost','afraid','guilty','rejected',
]);

// Metaphor/simile signal phrases
const METAPHOR_SIGNALS = [
  'feel like', 'feels like', 'like a', 'like an', 'as if', 'as though',
  'drowning', 'suffocating', 'crushing', 'sinking', 'floating', 'walls closing',
  'falling apart', 'falling through', 'carrying weight', 'heavy heart',
];

export function analyseLinguistics(
  entries: string[],
  existingProfile: LinguisticProfile | null
): LinguisticProfile {
  if (entries.length === 0) {
    return existingProfile ?? getDefaultProfile();
  }

  const allText = entries.join(' ');
  const words = allText.toLowerCase().split(/\s+/).filter(Boolean);
  const sentences = allText.split(/[.!?]+/).filter(s => s.trim().length > 0);

  // Avg word length
  const avgWordLength = words.reduce((sum, w) => sum + w.replace(/[^a-z]/g, '').length, 0) / words.length;

  // Avg sentence length (in words)
  const avgSentenceLength = words.length / Math.max(sentences.length, 1);

  // Emotion word ratio
  const emotionCount = words.filter(w => EMOTION_WORDS.has(w.replace(/[^a-z]/g, ''))).length;
  const emotionWordRatio = emotionCount / Math.max(words.length, 1);

  // Metaphor usage rate (per sentence)
  const metaphorSentences = sentences.filter(s =>
    METAPHOR_SIGNALS.some(signal => s.toLowerCase().includes(signal))
  ).length;
  const metaphorUsageRate = metaphorSentences / Math.max(sentences.length, 1);

  // Vocabulary richness (type-token ratio)
  const uniqueWords = new Set(words.map(w => w.replace(/[^a-z]/g, ''))).size;
  const vocabularyRichness = uniqueWords / Math.max(words.length, 1);

  // Derive tone label from the metrics
  const toneLabel = deriveToneLabel(avgSentenceLength, emotionWordRatio, metaphorUsageRate);

  return {
    avgWordLength: parseFloat(avgWordLength.toFixed(2)),
    avgSentenceLength: parseFloat(avgSentenceLength.toFixed(2)),
    emotionWordRatio: parseFloat(emotionWordRatio.toFixed(3)),
    metaphorUsageRate: parseFloat(metaphorUsageRate.toFixed(3)),
    vocabularyRichness: parseFloat(vocabularyRichness.toFixed(3)),
    toneLabel,
    entriesAnalysed: entries.length,
  };
}

function deriveToneLabel(
  sentenceLength: number,
  emotionRatio: number,
  metaphorRate: number
): LinguisticProfile['toneLabel'] {
  if (sentenceLength < 8 && emotionRatio < 0.05) return 'terse-direct';
  if (metaphorRate > 0.15 && emotionRatio > 0.06) return 'expressive-metaphoric';
  if (sentenceLength > 18 && emotionRatio < 0.04) return 'clinical-analytical';
  if (emotionRatio > 0.08 && sentenceLength > 10) return 'flowing-emotional';
  return 'neutral';
}

function getDefaultProfile(): LinguisticProfile {
  return {
    avgWordLength: 0, avgSentenceLength: 0, emotionWordRatio: 0,
    metaphorUsageRate: 0, vocabularyRichness: 0,
    toneLabel: 'neutral', entriesAnalysed: 0,
  };
}

// Build the style instruction for Gemini based on the profile
export function buildStyleInstruction(profile: LinguisticProfile): string {
  const styleMap: Record<LinguisticProfile['toneLabel'], string> = {
    'terse-direct':         'Respond in short, direct sentences. No flowery language. Get to the point warmly.',
    'expressive-metaphoric':'Use vivid metaphors and imagery in your response. Mirror their poetic language.',
    'clinical-analytical':  'Use measured, thoughtful language. Acknowledge complexity. Avoid oversimplification.',
    'flowing-emotional':    'Write in warm, flowing prose. Acknowledge the emotional weight fully before offering perspective.',
    'neutral':              'Use a calm, balanced tone. Neither too brief nor too elaborate.',
  };
  return styleMap[profile.toneLabel];
}