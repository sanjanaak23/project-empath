/* lib/sanctuary/roomUtils.ts */

export const ROOM_SIZE       = 5;
export const SESSION_MINUTES = 15;
export const SESSION_MS      = SESSION_MINUTES * 60 * 1000;

const ADJECTIVES = ['Still', 'Gentle', 'Quiet', 'Soft', 'Calm', 'Tender', 'Warm', 'Hushed'];
const NOUNS      = ['River', 'Moss', 'Ember', 'Breeze', 'Cedar', 'Tide', 'Dawn', 'Fern'];

export function generateAlias(): string {
  const adj  = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
  const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
  return `${adj} ${noun}`;
}

export function generateSessionId(): string {
  return crypto.randomUUID();
}

export const REACTIONS = [
  { id: 'hear',    emoji: '🤍', label: 'I hear you'            },
  { id: 'heavy',   emoji: '🌊', label: 'That sounds heavy'     },
  { id: 'share',   emoji: '🙏', label: 'Thank you for sharing' },
  { id: 'alone',   emoji: '🕯️', label: 'You are not alone'     },
  { id: 'safe',    emoji: '🌿', label: 'You are safe here'     },
  { id: 'brave',   emoji: '💛', label: 'That took courage'     },
  { id: 'present', emoji: '✨', label: 'I am present with you' },
  { id: 'matter',  emoji: '🌸', label: 'Your feelings matter'  },
] as const;

export type ReactionId = typeof REACTIONS[number]['id'];

export interface SanctuaryMessage {
  type:      'share' | 'reaction' | 'system';
  alias:     string;
  content:   string;
  sessionId: string;
  ts:        number;
}