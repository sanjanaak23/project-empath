// store/journalStore.ts
'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { JournalEntry, LinguisticProfile, DistortionAnalysis } from '@/lib/journal/types';

interface JournalStore {
  sessionToken: string;
  entries: JournalEntry[];
  linguisticProfile: LinguisticProfile | null;
  weeklyDistortions: DistortionAnalysis[];
  isAnalysing: boolean;
  currentAiResponse: string;
  // Actions
  setSessionToken: (token: string) => void;
  addEntry: (entry: JournalEntry) => void;
  setLinguisticProfile: (profile: LinguisticProfile) => void;
  addDistortionAnalysis: (analysis: DistortionAnalysis) => void;
  setIsAnalysing: (val: boolean) => void;
  setCurrentAiResponse: (text: string) => void;
}

export const useJournalStore = create<JournalStore>()(
  persist(
    (set) => ({
      sessionToken: '',
      entries: [],
      linguisticProfile: null,
      weeklyDistortions: [],
      isAnalysing: false,
      currentAiResponse: '',

      setSessionToken: (token) => set({ sessionToken: token }),
      addEntry: (entry) => set((state) => ({ entries: [entry, ...state.entries].slice(0, 50) })),
      setLinguisticProfile: (profile) => set({ linguisticProfile: profile }),
      addDistortionAnalysis: (analysis) =>
        set((state) => ({
          weeklyDistortions: [analysis, ...state.weeklyDistortions].slice(0, 28), // keep 4 weeks
        })),
      setIsAnalysing: (val) => set({ isAnalysing: val }),
      setCurrentAiResponse: (text) => set({ currentAiResponse: text }),
    }),
    {
      name: 'journal-store',
      // Don't persist the transient UI state
      partialize: (state) => ({
        sessionToken: state.sessionToken,
        entries: state.entries,
        linguisticProfile: state.linguisticProfile,
        weeklyDistortions: state.weeklyDistortions,
      }),
    }
  )
);