/* components/quiz/QuizIntro.tsx */
'use client';
import { motion } from 'framer-motion';
type Props = { onStart: () => void };
export function QuizIntro({ onStart }: Props) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }} className="w-full max-w-xl mx-auto text-center">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-8" style={{ background: '#EDE0C8' }}>
        <span className="text-2xl">🌿</span>
      </div>
      <h1 className="text-3xl md:text-4xl font-light mb-4 leading-tight" style={{ color: '#2A1A12', fontFamily: 'Georgia, serif' }}>
        How are you, really?
      </h1>
      <p className="leading-relaxed mb-4 text-[15px]" style={{ color: '#6B5040' }}>
        This is a gentle, private check-in — not a diagnosis. Twelve simple questions about how you've been feeling lately. It takes about three minutes.
      </p>
      <p className="text-sm mb-10 italic" style={{ color: '#6B5040' }}>Based on the PHQ-4 / GAD-2 — adapted to feel a little more human.</p>
      <div className="flex flex-col gap-3 text-sm mb-10" style={{ color: '#6B5040' }}>
        {['No account needed. Nothing is saved.', 'Your answers are completely private.', 'Results map to specialties Dr. Reynolds works with.'].map((note, i) => (
          <div key={i} className="flex items-center gap-3 rounded-xl px-4 py-3" style={{ background: '#F7F0E3', border: '1px solid #EDE0C8' }}>
            <span style={{ color: '#C4714A' }}>◦</span>{note}
          </div>
        ))}
      </div>
      <button onClick={onStart} className="text-sm font-medium px-8 py-4 rounded-full shadow-sm transition-colors"
        style={{ background: '#3E2723', color: '#FDF8F0', border: 'none', cursor: 'pointer' }}>
        Begin the check-in
      </button>
    </motion.div>
  );
}