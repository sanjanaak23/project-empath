/* store/chatStore.ts
 * Zustand store for the AI chatbot.
 * Uses sessionStorage — messages are cleared when the tab closes (privacy by design).
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { StateStorage } from 'zustand/middleware';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatState {
  messages: Message[];
  isTyping: boolean;
  crisisDetected: boolean;
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  setIsTyping: (v: boolean) => void;
  setCrisisDetected: (v: boolean) => void;
  clearSession: () => void;
}

// Custom sessionStorage that properly revives Date objects on rehydration
const sessionStorageWithDates: StateStorage = {
  getItem: (name) => {
    if (typeof window === 'undefined') return null;
    const str = sessionStorage.getItem(name);
    if (!str) return null;
    try {
      const parsed = JSON.parse(str);
      // Revive timestamp strings as real Date objects
      if (parsed?.state?.messages) {
        parsed.state.messages = parsed.state.messages.map((m: any) => ({
          ...m,
          timestamp: new Date(m.timestamp),
        }));
      }
      // Never restore a stuck typing indicator
      if (parsed?.state) {
        parsed.state.isTyping = false;
      }
      return JSON.stringify(parsed);
    } catch {
      return null;
    }
  },
  setItem: (name, value) => {
    if (typeof window === 'undefined') return;
    sessionStorage.setItem(name, value);
  },
  removeItem: (name) => {
    if (typeof window === 'undefined') return;
    sessionStorage.removeItem(name);
  },
};

export const useChatStore = create<ChatState>()(
  persist(
    (set) => ({
      messages: [],
      isTyping: false,
      crisisDetected: false,

      addMessage: (message) =>
        set((state) => ({
          messages: [
            ...state.messages,
            {
              ...message,
              id: crypto.randomUUID(),
              timestamp: new Date(),
            },
          ],
        })),

      setIsTyping: (v) => set({ isTyping: v }),
      setCrisisDetected: (v) => set({ crisisDetected: v }),
      clearSession: () =>
        set({ messages: [], crisisDetected: false, isTyping: false }),
    }),
    {
      name: 'chat-storage',
      storage: createJSONStorage(() => sessionStorageWithDates),
      // Exclude isTyping from persistence — always start fresh on reload
      partialize: (state) => ({
        messages: state.messages,
        crisisDetected: state.crisisDetected,
      }),
    }
  )
);