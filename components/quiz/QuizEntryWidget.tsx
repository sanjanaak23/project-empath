/* components/quiz/QuizEntryWidget.tsx */
'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

export function QuizEntryWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-md mx-auto"
    >
      {/* Outer glow halo — matches the dark sections on the page */}
      <div
        className="absolute -inset-px rounded-3xl pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(196,113,74,0.25) 0%, rgba(42,26,18,0) 60%)',
          filter: 'blur(1px)',
        }}
      />

      <div
        className="relative rounded-3xl overflow-hidden"
        style={{
          background: 'linear-gradient(145deg, #2A1A12 0%, #3E2723 55%, #4A2E20 100%)',
          border: '1px solid rgba(196,113,74,0.18)',
          boxShadow: '0 32px 72px rgba(42,26,18,0.45), inset 0 1px 0 rgba(232,168,130,0.08)',
        }}
      >
        {/* Ambient orb inside card */}
        <div
          className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(196,113,74,0.12), transparent)',
            filter: 'blur(40px)',
            transform: 'translate(30%, -30%)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-36 h-36 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(138,158,128,0.08), transparent)',
            filter: 'blur(35px)',
            transform: 'translate(-20%, 20%)',
          }}
        />

        <div className="relative z-10 px-8 pt-8 pb-7">

          {/* Top row — pulsing dot + label */}
          <div className="flex items-center gap-3 mb-6">
            <span className="relative flex h-2 w-2">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
                style={{ background: '#C4714A' }}
              />
              <span
                className="relative inline-flex rounded-full h-2 w-2"
                style={{ background: '#C4714A' }}
              />
            </span>
            <p
              className="text-xs font-medium tracking-[0.2em] uppercase"
              style={{ color: 'rgba(232,168,130,0.6)', fontFamily: 'Georgia, serif' }}
            >
              Wellness check-in
            </p>
          </div>

          {/* Headline */}
          <h3
            className="font-light leading-snug mb-3"
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 'clamp(1.45rem, 3vw, 1.75rem)',
              color: '#FDF8F0',
            }}
          >
            How are you,{' '}
            <em className="italic" style={{ color: '#E8A882' }}>really?</em>
          </h3>

          {/* Body */}
          <p
            className="text-sm leading-relaxed mb-2"
            style={{ color: '#C9B89F', fontFamily: 'Georgia, serif' }}
          >
            Not sure what you're feeling or where to start?
            A short, private check-in can help bring clarity.
          </p>

          {/* Meta pills */}
          <div className="flex flex-wrap gap-2 mt-5 mb-7">
            {['3 minutes', 'Completely private', 'No account needed'].map(tag => (
              <span
                key={tag}
                className="text-xs px-3 py-1 rounded-full"
                style={{
                  background: 'rgba(196,113,74,0.1)',
                  color: '#E8A882',
                  border: '1px solid rgba(196,113,74,0.2)',
                  fontFamily: 'Georgia, serif',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA button */}
          <Link href="/quiz" className="block">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 340, damping: 24 }}
              className="w-full flex items-center justify-between px-6 py-4 rounded-2xl group"
              style={{
                background: 'rgba(253,248,240,0.06)',
                border: '1px solid rgba(232,168,130,0.25)',
                cursor: 'pointer',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.background = 'rgba(253,248,240,0.1)';
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(232,168,130,0.45)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.background = 'rgba(253,248,240,0.06)';
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(232,168,130,0.25)';
              }}
            >
              <span
                className="text-sm font-medium"
                style={{ color: '#FDF8F0', fontFamily: 'Georgia, serif' }}
              >
                Begin the check-in
              </span>
              <motion.svg
                width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="#E8A882" strokeWidth="2"
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </motion.svg>
            </motion.div>
          </Link>

          {/* Disclaimer */}
          <p
            className="text-center text-[11px] mt-4"
            style={{ color: 'rgba(201,184,159,0.35)', fontFamily: 'Georgia, serif' }}
          >
            Based on PHQ-4 · for reflection only, not a diagnosis
          </p>
        </div>
      </div>
    </motion.div>
  );
}