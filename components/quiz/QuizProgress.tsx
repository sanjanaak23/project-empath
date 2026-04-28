/* components/quiz/QuizProgress.tsx */
'use client';
import { motion } from 'framer-motion';
type Props = { current: number; total: number; sectionTitle: string; };
export function QuizProgress({ current, total, sectionTitle }: Props) {
  const pct = Math.round((current / total) * 100);
  return (
    <div className="w-full mb-10">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs tracking-widest uppercase font-medium" style={{ color: '#6B5040' }}>{sectionTitle}</span>
        <span className="text-xs tabular-nums" style={{ color: '#6B5040' }}>{current} / {total}</span>
      </div>
      <div className="h-0.5 w-full rounded-full overflow-hidden" style={{ background: '#EDE0C8' }}>
        <motion.div className="h-full rounded-full origin-left"
          style={{ background: '#C4714A' }}
          initial={{ scaleX: 0 }} animate={{ scaleX: pct / 100 }}
          transition={{ duration: 0.6, ease: 'easeOut' }} />
      </div>
    </div>
  );
}