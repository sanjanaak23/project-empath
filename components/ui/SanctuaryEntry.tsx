/* components/ui/SanctuaryEntry.tsx */
'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function SanctuaryEntry() {
  return (
    <section className="relative py-20 overflow-hidden" style={{ background: '#2A1A12' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(196,113,74,0.08), transparent)', filter: 'blur(80px)' }} />
        <div className="absolute bottom-0 right-1/3 w-64 h-64 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(138,158,128,0.06), transparent)', filter: 'blur(70px)' }} />
      </div>

      <div className="container mx-auto px-4 max-w-2xl text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.7 }}>
          <div className="text-5xl mb-6 select-none">🕯️</div>
          <p className="text-xs font-body font-medium tracking-[0.2em] uppercase mb-3" style={{ color: '#E8A882' }}>
            New · The Sanctuary Space
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light mb-4" style={{ color: '#FDF8F0' }}>
            Be heard by{' '}
            <em className="italic" style={{ color: '#E8A882' }}>strangers</em>{' '}
            who care.
          </h2>
          <p className="font-body text-sm leading-relaxed mb-8" style={{ color: '#A08060' }}>
            An anonymous 15-minute listening room. No names. No advice. No judgment.
            Just 3–5 people holding space for one another — and then it's gone.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-10 text-xs font-body" style={{ color: '#6B5040' }}>
            {['🔒 Fully anonymous', '⏳ 15 minutes only', '🚫 No transcripts', '🤍 Compassion-only reactions'].map(t => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <Link href="/sanctuary-room">
            <button className="px-8 py-4 rounded-2xl font-body text-sm font-medium transition-all duration-300 hover:opacity-90"
              style={{ background: 'rgba(253,250,245,0.07)', color: '#FDF8F0', border: '1px solid rgba(232,168,130,0.2)' }}>
              Enter the Sanctuary →
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}