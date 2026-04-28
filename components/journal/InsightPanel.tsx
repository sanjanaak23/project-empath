// components/journal/InsightPanel.tsx
'use client';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  response: string;
  isLoading: boolean;
  flaggedPhrase?: string;
  reframeSuggestion?: string;
  dominantDistortion?: string;
  distressLevel?: number;
}

export default function InsightPanel({
  response, isLoading, flaggedPhrase,
  reframeSuggestion, dominantDistortion, distressLevel,
}: Props) {
  return (
    <div className="rounded-3xl p-6 h-full flex flex-col gap-5"
      style={{ background: '#FDFAF5', border: '1px solid #EDE0C8' }}>

      <div>
        <p className="text-xs font-body font-medium tracking-[0.15em] uppercase mb-1"
          style={{ color: '#C4714A' }}>Your reflection</p>
        <h3 className="font-display text-xl font-light" style={{ color: '#2A1A12' }}>
          What I noticed
        </h3>
      </div>

      {/* AI Response */}
      <div className="flex-1 min-h-[120px]">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div key="loading"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex items-center gap-3 pt-2">
              {[0, 1, 2].map(i => (
                <motion.span key={i}
                  className="w-2 h-2 rounded-full inline-block"
                  style={{ background: '#C4714A' }}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 0.8, delay: i * 0.15, repeat: Infinity }}
                />
              ))}
              <span className="text-sm font-body" style={{ color: '#C9B89F' }}>
                Reading your entry…
              </span>
            </motion.div>
          ) : response ? (
            <motion.div key="response"
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}>
              <p className="font-body text-sm leading-relaxed whitespace-pre-wrap"
                style={{ color: '#3E2723' }}>{response}</p>
            </motion.div>
          ) : (
            <motion.p key="empty"
              initial={{ opacity: 0 }} animate={{ opacity: 0.5 }}
              className="font-body text-sm italic"
              style={{ color: '#C9B89F' }}>
              Save an entry to receive your personalised reflection…
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Distortion insight chips — only show if something was detected */}
      <AnimatePresence>
        {dominantDistortion && dominantDistortion !== 'none' && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }} transition={{ duration: 0.4, delay: 0.2 }}
            className="flex flex-col gap-3 pt-4"
            style={{ borderTop: '1px solid #EDE0C8' }}>

            <div className="flex items-center justify-between">
              <p className="text-xs font-body font-medium tracking-[0.12em] uppercase"
                style={{ color: '#6B5040' }}>Pattern detected</p>
              {distressLevel && (
                <span className="text-xs font-body px-3 py-1 rounded-full"
                  style={{
                    background: distressLevel > 7 ? 'rgba(196,113,74,0.15)' : 'rgba(138,158,128,0.15)',
                    color: distressLevel > 7 ? '#C4714A' : '#8A9E80',
                  }}>
                  Distress {distressLevel}/10
                </span>
              )}
            </div>

            <span className="text-xs font-body font-medium px-3 py-1.5 rounded-full w-fit"
              style={{ background: 'rgba(196,113,74,0.1)', color: '#C4714A', border: '1px solid rgba(196,113,74,0.2)' }}>
              {dominantDistortion}
            </span>

            {flaggedPhrase && (
              <p className="text-xs font-body italic px-3 py-2 rounded-2xl"
                style={{ background: '#F7F0E3', color: '#6B5040', borderLeft: '2px solid #DFC9A5' }}>
                "{flaggedPhrase}"
              </p>
            )}

            {reframeSuggestion && (
              <div className="flex gap-2">
                <span className="mt-0.5 text-base">🌱</span>
                <p className="text-xs font-body leading-relaxed" style={{ color: '#5C3D2E' }}>
                  {reframeSuggestion}
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}