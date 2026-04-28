/* components/ui/CTA.tsx */
'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function CTA() {
  return (
    <section className="relative py-28 overflow-hidden" style={{ background: '#3E2723' }}>
      <div className="absolute inset-0 pointer-events-none">
        <img src="https://images.pexels.com/photos/3560044/pexels-photo-3560044.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="" aria-hidden className="w-full h-full object-cover opacity-15"
          style={{ filter: 'sepia(30%) saturate(0.8)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(62,39,35,0.95), rgba(92,61,46,0.85))' }} />
      </div>
      <div className="absolute top-10 left-1/4 w-60 h-60 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(196,113,74,0.12), transparent)', filter: 'blur(50px)' }} />

      <div className="container mx-auto px-4 relative z-10 max-w-3xl text-center">
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.7 }}>
          <p className="text-xs font-body font-medium tracking-[0.18em] uppercase mb-6" style={{ color: '#E8A882' }}>
            Begin your journey
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-6" style={{ color: '#FDF8F0' }}>
            Ready to take the{' '}
            <em className="italic" style={{ color: '#E8A882' }}>first step?</em>
          </h2>
          <p className="font-body text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto" style={{ color: '#C9B89F' }}>
            You don't have to have it all figured out before reaching out.
            A free 15-minute consultation is a gentle, no-pressure way to begin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/intake">
              <button className="btn-primary animate-breathe">
                <span>Book a free consultation</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </Link>
            <Link href="/breathe">
              <button className="btn-soft"><span>Try a breathing exercise</span></button>
            </Link>
            <Link href="/echo">
              <button className="btn-soft"><span>Try voice journaling</span></button>
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-3">
            {['✦  No commitment required', '✦  Telehealth available', '✦  Sliding scale spots open'].map(t => (
              <span key={t} className="font-body text-xs" style={{ color: '#C9B89F' }}>{t}</span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full pointer-events-none">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 md:h-16 block">
          <path fill="#2A1A12" d="M0,20 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
}