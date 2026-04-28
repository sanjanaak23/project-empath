// app/journal/page.tsx
'use client';
import { motion } from 'framer-motion';
import JournalEditor from '@/components/journal/JournalEditor';
import Footer from '@/components/ui/Footer';

export default function JournalPage() {
  return (
    <main>
      {/* Header section */}
      <section className="relative pt-32 pb-16 overflow-hidden"
        style={{ background: 'linear-gradient(to bottom, #F7F0E3 0%, #FDFAF5 100%)' }}>

        {/* Ambient orbs */}
        <div className="absolute top-20 right-1/4 w-72 h-72 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(196,113,74,0.07), transparent)', filter: 'blur(60px)' }} />
        <div className="absolute bottom-0 left-1/3 w-48 h-48 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(138,158,128,0.08), transparent)', filter: 'blur(50px)' }} />

        <div className="container mx-auto px-4 max-w-6xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-xs font-body font-medium tracking-[0.2em] uppercase mb-4"
            style={{ color: '#C4714A' }}>
            Private · Personalised · Held
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-light text-5xl md:text-6xl leading-tight mb-6"
            style={{ color: '#2A1A12' }}>
            Your inner{' '}
            <em className="italic" style={{ color: '#C4714A' }}>landscape</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-body text-base max-w-2xl mx-auto leading-relaxed"
            style={{ color: '#6B5040' }}>
            Write freely. The AI reads your words, mirrors your communication style, and gently
            surfaces any thought patterns worth noticing — then reflects back in a voice that
            sounds like it knows you.
          </motion.p>

          {/* Feature pills */}
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-8 flex flex-wrap justify-center gap-3">
            {[
              { icon: '🪞', label: 'Language Mirror' },
              { icon: '🧠', label: 'Distortion Detector' },
              { icon: '📡', label: 'Weekly Pattern Radar' },
              { icon: '🔒', label: 'Anonymous & Private' },
            ].map(pill => (
              <span key={pill.label}
                className="flex items-center gap-2 text-xs font-body px-4 py-2 rounded-full"
                style={{ background: '#FDFAF5', border: '1px solid #EDE0C8', color: '#5C3D2E' }}>
                {pill.icon} {pill.label}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Wave */}
      <div className="w-full pointer-events-none" style={{ marginTop: '-1px' }}>
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 block"
          style={{ background: '#F7F0E3' }}>
          <path fill="#FDFAF5" d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </div>

      {/* Editor */}
      <section className="py-12 pb-24" style={{ background: '#FDFAF5' }}>
        <JournalEditor />
      </section>

      <Footer />
    </main>
  );
}