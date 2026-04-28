/* components/chatbot/TypingIndicator.tsx */
'use client';
import { motion } from 'framer-motion';

export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3 rounded-2xl rounded-bl-sm"
      style={{ background: '#F7F0E3' }}>
      {[0, 0.2, 0.4].map((delay, i) => (
        <motion.span key={i}
          className="w-2 h-2 rounded-full"
          style={{ background: '#C4714A' }}
          animate={{ y: [0, -5, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 0.7, repeat: Infinity, delay }}
        />
      ))}
    </div>
  );
}