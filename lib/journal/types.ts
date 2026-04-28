// lib/journal/types.ts

export interface LinguisticProfile {
  avgWordLength: number;
  avgSentenceLength: number;
  emotionWordRatio: number;
  metaphorUsageRate: number;
  vocabularyRichness: number;
  toneLabel: 'terse-direct' | 'expressive-metaphoric' | 'clinical-analytical' | 'neutral' | 'flowing-emotional';
  entriesAnalysed: number;
}

export interface DistortionScores {
  catastrophising: number;
  black_and_white: number;
  mind_reading: number;
  fortune_telling: number;
  emotional_reasoning: number;
  should_statements: number;
  personalisation: number;
  magnification: number;
  mental_filter: number;
  labelling: number;
}

export interface DistortionAnalysis {
  scores: DistortionScores;
  dominantDistortion: string;
  distressLevel: number;
  flaggedPhrase: string;
  reframeSuggestion: string;
}

export interface JournalEntry {
  id?: string;
  content: string;
  wordCount: number;
  charCount: number;
  createdAt: string;
  distortionAnalysis?: DistortionAnalysis;
  aiResponse?: string;
}

export interface JournalState {
  sessionToken: string;
  entries: JournalEntry[];
  linguisticProfile: LinguisticProfile | null;
  weeklyDistortions: DistortionAnalysis[];
  isAnalysing: boolean;
  currentAiResponse: string;
}