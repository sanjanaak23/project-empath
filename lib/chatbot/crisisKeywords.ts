/* lib/chatbot/crisisKeywords.ts */

// Phrases that indicate a user may be in crisis.
// Matched case-insensitively against the full message.
export const crisisKeywords: string[] = [
  'suicide',
  'kill myself',
  'end my life',
  'take my life',
  'end it all',
  'self-harm',
  'self harm',
  'cutting myself',
  'hurt myself',
  'harm myself',
  'want to die',
  'i want to die',
  'no reason to live',
  'nothing to live for',
  "can't go on",
  'cannot go on',
  "don't want to be here",
  'rather be dead',
  'better off dead',
  'better off without me',
  'abuse',
  'being abused',
  'unsafe at home',
  'trapped',
  'assault',
  'feeling hopeless',
  'completely hopeless',
  'feel worthless',
  'i am worthless',
];

/**
 * Returns true if the message contains any crisis keyword.
 * Uses word-boundary-aware matching to reduce false positives.
 */
export function containsCrisisKeywords(text: string): boolean {
  if (!text || typeof text !== 'string') return false;
  const lower = text.toLowerCase();
  return crisisKeywords.some((kw) => {
    // For multi-word phrases, a simple includes() is accurate enough.
    // For single words, check word boundaries to avoid matching substrings.
    if (kw.includes(' ') || kw.includes('-')) {
      return lower.includes(kw);
    }
    // Word boundary check: character before and after must not be a letter/digit
    const idx = lower.indexOf(kw);
    if (idx === -1) return false;
    const before = idx === 0 ? ' ' : lower[idx - 1];
    const after = idx + kw.length >= lower.length ? ' ' : lower[idx + kw.length];
    return !/[a-z0-9]/.test(before) && !/[a-z0-9]/.test(after);
  });
}