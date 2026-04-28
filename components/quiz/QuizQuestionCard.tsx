/* components/quiz/QuizQuestionCard.tsx */
'use client';
import { motion } from 'framer-motion';
import type { QuizQuestion } from '@/lib/quiz/types';

type Props = { question: QuizQuestion; questionIndex: number; selectedValue: number | undefined; onSelect: (v: number) => void; };
export function QuizQuestionCard({ question, questionIndex, selectedValue, onSelect }: Props) {
  return (
    <motion.div key={question.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4 }} className="w-full">
      <div className="mb-8">
        <p className="text-[11px] tracking-[0.18em] uppercase mb-3" style={{ color: '#6B5040' }}>Question {questionIndex}</p>
        <h2 className="text-xl md:text-2xl font-light leading-snug" style={{ color: '#2A1A12', fontFamily: 'Georgia, serif' }}>{question.text}</h2>
        {question.subtext && <p className="mt-3 text-sm italic leading-relaxed" style={{ color: '#6B5040' }}>{question.subtext}</p>}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {question.options.map(opt => {
          const selected = selectedValue === opt.value;
          return (
            <motion.button key={opt.value} onClick={() => onSelect(opt.value)} whileTap={{ scale: 0.97 }}
              className="w-full text-left px-5 py-4 rounded-2xl border transition-all duration-200 text-sm font-medium leading-snug"
              style={{
                background: selected ? '#3E2723' : '#FDFAF5',
                color: selected ? '#FDF8F0' : '#6B5040',
                borderColor: selected ? '#3E2723' : '#EDE0C8',
                cursor: 'pointer',
              }}>
              {opt.label}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}