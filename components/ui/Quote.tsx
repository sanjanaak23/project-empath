/* components/ui/Quote.tsx */
'use client';
import { motion } from 'framer-motion';

export default function Quote() {
  return (
    <section className="relative py-24 overflow-hidden" style={{ background: '#2A1A12' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(196,113,74,0.06), transparent)', filter: 'blur(80px)' }} />
      </div>
      <div className="container mx-auto px-4 relative z-10 max-w-4xl text-center">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }} transition={{ duration: 0.8 }}>
          <p className="text-xs font-body font-medium tracking-[0.18em] uppercase mb-8" style={{ color: '#E8A882' }}>
            A truth worth holding
          </p>
          <blockquote className="font-display text-3xl md:text-4xl lg:text-5xl font-light italic leading-tight"
            style={{ color: '#FDF8F0' }}>
            "You don't need to be in crisis
            <br />to deserve care."
          </blockquote>
          <p className="mt-8 font-body text-base leading-relaxed max-w-2xl mx-auto" style={{ color: '#C9B89F' }}>
            Many of the people I work with are high-achieving, thoughtful, and self-aware —
            but internally exhausted, stuck in overthinking, or quietly on edge.
            That experience is valid. And it can change.
          </p>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full pointer-events-none">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 block">
          <path fill="#F7F0E3" d="M0,30 C480,0 960,60 1440,20 L1440,60 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
}