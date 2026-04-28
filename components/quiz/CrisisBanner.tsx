/* components/quiz/CrisisBanner.tsx */
'use client';
import { motion } from 'framer-motion';
export function CrisisBanner() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="w-full rounded-2xl px-6 py-5 mt-6" style={{ background: '#FFF5F5', border: '1px solid #FED7D7' }}>
      <p className="text-sm font-medium mb-1" style={{ color: '#C53030' }}>Thank you for trusting us with that.</p>
      <p className="text-sm leading-relaxed" style={{ color: '#9B2C2C' }}>
        If you ever feel like you might hurt yourself, please reach out immediately.{' '}
        <a href="tel:988" className="underline font-medium">988</a> is free, confidential, and available 24/7.
        You deserve support right now.
      </p>
    </motion.div>
  );
}