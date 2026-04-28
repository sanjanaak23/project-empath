/* store/echoStore.ts
 * Zustand store for The Echo voice journal.
 * Stores ONLY anonymized emotional metadata — never audio, never transcripts.
 * Uses localStorage so entries persist across sessions.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface EmotionScore {
  label: string;
  intensity: number; // 0–1
}

export interface EchoEntry {
  timestamp: string;        // ISO string
  durationSeconds: number;
  emotions: EmotionScore[];
  themes: string[];
  moodScore: number;        // -1 to 1
  reflection: string;       // AI-generated reflection
  wordCount?: number;
}

interface EchoState {
  entries: EchoEntry[];
  emailForReport: string | null;
  addEntry: (entry: EchoEntry) => void;
  clearEntries: () => void;
  setEmailForReport: (email: string | null) => void;
}

export const useEchoStore = create<EchoState>()(
  persist(
    (set) => ({
      entries: [],
      emailForReport: null,
      addEntry: (entry) =>
        set((state) => ({ entries: [...state.entries, entry] })),
      clearEntries: () => set({ entries: [] }),
      setEmailForReport: (email) => set({ emailForReport: email }),
    }),
    {
      name: 'echo-storage',
      // localStorage — emotional metadata only, never audio or transcripts
    }
  )
);