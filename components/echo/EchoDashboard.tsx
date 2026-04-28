/* components/echo/EchoDashboard.tsx */
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEchoStore, type EchoEntry } from '@/store/echoStore';

const EMOTION_COLORS: Record<string, string> = {
  sadness: '#8A9E80', anxiety: '#C4714A', grief: '#5C3D2E',
  loneliness: '#7B6B8D', anger: '#C97050', fear: '#9E8B60',
  joy: '#C9943A', hope: '#A8C090', calm: '#8AACAE',
  love: '#D4907A', gratitude: '#CBB07E', confusion: '#9E9E80',
};

function getEmotionColor(emotion: string): string {
  const key = emotion.toLowerCase();
  for (const [k, v] of Object.entries(EMOTION_COLORS)) {
    if (key.includes(k)) return v;
  }
  return '#CBB07E';
}

function MoodBar({ score }: { score: number }) {
  const pct = ((score + 1) / 2) * 100;
  return (
    <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(253,250,245,0.08)' }}>
      <motion.div className="h-full rounded-full"
        style={{
          width: `${pct}%`,
          background: score > 0.2 ? 'linear-gradient(90deg, #8A9E80, #C9943A)' :
                      score < -0.2 ? 'linear-gradient(90deg, #7B6B8D, #C4714A)' :
                                     'linear-gradient(90deg, #CBB07E, #DFC9A5)',
        }}
        initial={{ width: 0 }} animate={{ width: `${pct}%` }}
        transition={{ duration: 0.8, ease: 'easeOut' }} />
    </div>
  );
}

function EntryCard({ entry, index }: { entry: EchoEntry; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const date  = new Date(entry.timestamp);
  const time  = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      className="rounded-2xl overflow-hidden"
      style={{ background: 'rgba(253,250,245,0.04)', border: '1px solid rgba(237,192,155,0.12)' }}>

      <button onClick={() => setExpanded(!expanded)}
        className="w-full p-5 text-left flex items-start gap-4"
        style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
        {/* Date */}
        <div className="flex-shrink-0 text-center w-12">
          <p className="font-body text-xs font-medium" style={{ color: '#E8A882' }}>
            {date.toLocaleDateString('en-US', { weekday: 'short' })}
          </p>
          <p className="font-display text-xl font-light" style={{ color: '#FDF8F0' }}>{date.getDate()}</p>
        </div>
        <div className="flex-1 min-w-0">
          <div className="mb-2"><MoodBar score={entry.moodScore} /></div>
          <div className="flex flex-wrap gap-1.5 mb-2">
            {entry.emotions.slice(0, 3).map(e => (
              <span key={e.label} className="font-body text-xs px-2.5 py-0.5 rounded-full"
                style={{ background: `${getEmotionColor(e.label)}22`, color: getEmotionColor(e.label), border: `1px solid ${getEmotionColor(e.label)}44` }}>
                {e.label}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="font-body text-xs" style={{ color: '#4A3020' }}>{time}</span>
            <span className="font-body text-xs" style={{ color: '#4A3020' }}>
              {Math.floor(entry.durationSeconds / 60)}m {entry.durationSeconds % 60}s
            </span>
          </div>
        </div>
        <motion.span animate={{ rotate: expanded ? 45 : 0 }} transition={{ duration: 0.2 }}
          className="flex-shrink-0 font-body text-lg leading-none mt-1" style={{ color: '#E8A882' }}>+</motion.span>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
            <div className="px-5 pb-5 space-y-4" style={{ borderTop: '1px solid rgba(237,192,155,0.08)' }}>
              <div className="pt-4">
                <p className="font-body text-xs uppercase tracking-widest mb-2" style={{ color: '#6B5040' }}>Your echo reflected</p>
                <p className="font-display text-base font-light italic leading-relaxed" style={{ color: '#DFC9A5' }}>
                  "{entry.reflection}"
                </p>
              </div>
              {entry.themes.length > 0 && (
                <div>
                  <p className="font-body text-xs uppercase tracking-widest mb-2" style={{ color: '#6B5040' }}>Themes</p>
                  <div className="flex flex-wrap gap-1.5">
                    {entry.themes.map(t => (
                      <span key={t} className="font-body text-xs px-2.5 py-0.5 rounded-full"
                        style={{ background: 'rgba(253,250,245,0.05)', border: '1px solid rgba(237,192,155,0.15)', color: '#C9B89F' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function EchoDashboard() {
  const { entries, clearEntries } = useEchoStore();
  const [showConfirmClear, setShowConfirmClear] = useState(false);

  const thisWeek = entries.filter(e => {
    const diff = (Date.now() - new Date(e.timestamp).getTime()) / (1000 * 60 * 60 * 24);
    return diff <= 7;
  });

  const avgMood = thisWeek.length > 0
    ? thisWeek.reduce((s, e) => s + e.moodScore, 0) / thisWeek.length
    : 0;
  const moodLabel = avgMood > 0.3 ? 'lifting' : avgMood < -0.3 ? 'heavy' : 'balanced';

  return (
    <div className="max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="font-body text-xs uppercase tracking-[0.18em] mb-1" style={{ color: '#E8A882' }}>Your journey</p>
          <h2 className="font-display text-2xl font-light" style={{ color: '#FDF8F0' }}>
            {entries.length} {entries.length === 1 ? 'Echo' : 'Echoes'} recorded
          </h2>
        </div>
        <button onClick={() => setShowConfirmClear(true)}
          className="font-body text-xs px-3 py-1.5 rounded-full transition-all"
          style={{ border: '1px solid rgba(107,80,64,0.4)', color: '#6B5040', background: 'transparent', cursor: 'pointer' }}>
          Clear all
        </button>
      </div>

      <AnimatePresence>
        {showConfirmClear && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }} className="mb-4 rounded-xl p-4 flex items-center justify-between overflow-hidden"
            style={{ background: 'rgba(196,113,74,0.08)', border: '1px solid rgba(196,113,74,0.2)' }}>
            <p className="font-body text-sm" style={{ color: '#DFC9A5' }}>Delete all echoes permanently?</p>
            <div className="flex gap-3">
              <button onClick={() => setShowConfirmClear(false)}
                className="font-body text-xs" style={{ color: '#6B5040', background: 'none', border: 'none', cursor: 'pointer' }}>Cancel</button>
              <button onClick={() => { clearEntries(); setShowConfirmClear(false); }}
                className="font-body text-xs px-3 py-1 rounded-full"
                style={{ background: 'rgba(196,113,74,0.2)', color: '#E8A882', border: 'none', cursor: 'pointer' }}>
                Yes, clear
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Weekly insight */}
      {thisWeek.length >= 2 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl p-7 mb-8 relative overflow-hidden"
          style={{ background: 'rgba(196,113,74,0.07)', border: '1px solid rgba(196,113,74,0.2)' }}>
          <p className="font-body text-xs uppercase tracking-[0.18em] mb-3" style={{ color: '#E8A882' }}>This week's pattern</p>
          <p className="font-display text-2xl font-light mb-4" style={{ color: '#FDF8F0' }}>
            Your energy has been <em className="italic" style={{ color: '#E8A882' }}>{moodLabel}</em>
          </p>
        </motion.div>
      )}

      <div className="space-y-3">
        {[...entries].reverse().map((entry, i) => (
          <EntryCard key={entry.timestamp} entry={entry} index={i} />
        ))}
      </div>
    </div>
  );
}