/* app/how-it-works/page.tsx */
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Footer from '@/components/ui/Footer';

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.2 as const },
  transition: { duration: 0.7, delay },
});

const features = [
  { icon: '🌬️', title: 'Guided Breathing', subtitle: 'Your nervous system, recalibrated', desc: 'Three science-backed patterns — Box, 4-7-8, and Coherent breathing — help you shift out of fight-or-flight in under five minutes.', href: '/breathe', cta: 'Try breathing now', accent: '#C4714A' },
  { icon: '🎙️', title: 'Voice Journal (The Echo)', subtitle: 'Speak your truth privately', desc: 'Record a voice note, receive a gentle AI reflection. Audio is never stored — only anonymized emotional patterns are saved.', href: '/echo', cta: 'Open The Echo', accent: '#C9943A' },
  { icon: '✦', title: 'Mindful Games', subtitle: 'Tiny moments of presence', desc: 'Focus Dot, Gratitude Jar, and Calm Clouds — three interactive tools for when words feel like too much.', href: '/', cta: 'Open a game', accent: '#8A9E80' },
  { icon: '💬', title: 'AI Wellness Companion', subtitle: 'A listener, always available', desc: 'Our chatbot is not a therapist — but it is always here. It listens without judgment and surfaces crisis resources when needed.', href: '/', cta: 'Open the chat', accent: '#D4907A' },
  { icon: '🌿', title: 'Wellness Quiz', subtitle: 'Understand what you\'re feeling', desc: 'A gentle 12-question self-assessment based on the PHQ-4, adapted to feel human. No account needed, nothing is saved.', href: '/quiz', cta: 'Take the quiz', accent: '#C4714A' },
  { icon: '🕯️', title: 'Sanctuary Space', subtitle: 'Be heard anonymously', desc: 'An ephemeral 15-minute listening room. Anonymous, no advice, no transcripts. Just compassionate presence.', href: '/sanctuary-room', cta: 'Enter the Sanctuary', accent: '#8A9E80' },
  { icon: '📋', title: 'Secure Intake Form', subtitle: 'Begin at your own pace', desc: 'A three-step form to share your concerns and availability. Dr. Reynolds responds personally within 48 hours.', href: '/intake', cta: 'Start your intake', accent: '#C9943A' },
];

const steps = [
  { num: '01', title: 'Reach out', desc: 'Complete the intake form or send a message. No commitment, no pressure.' },
  { num: '02', title: 'Free consultation', desc: 'A 15-minute call to see if we\'re a good fit and answer your questions.' },
  { num: '03', title: 'First session', desc: 'We explore what brought you in. You set the pace — always.' },
  { num: '04', title: 'Ongoing work', desc: 'Weekly or bi-weekly sessions, adjusted as you grow and heal.' },
];

export default function HowItWorksPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden" style={{ background: '#3E2723' }}>
        <div className="absolute inset-0 pointer-events-none">
          <img src="https://images.pexels.com/photos/6480714/pexels-photo-6480714.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="" aria-hidden className="w-full h-full object-cover opacity-10" style={{ filter: 'sepia(30%)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(62,39,35,0.97), rgba(42,26,18,0.9))' }} />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <motion.p {...fade(0.2)} className="text-xs font-body font-medium tracking-[0.18em] uppercase mb-4" style={{ color: '#E8A882' }}>
            Everything in one place
          </motion.p>
          <motion.h1 {...fade(0.35)} className="font-display text-5xl md:text-6xl lg:text-7xl font-light leading-tight mb-6" style={{ color: '#FDF8F0' }}>
            How this space<br /><em className="italic" style={{ color: '#E8A882' }}>works for you</em>
          </motion.h1>
          <motion.p {...fade(0.5)} className="font-body text-base md:text-lg leading-relaxed" style={{ color: '#C9B89F' }}>
            This isn't just a therapist's website. It's a small ecosystem of tools built to support
            your wellbeing — whether you're ready to start therapy, or just need a moment of calm today.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 w-full pointer-events-none">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 block">
            <path fill="#F7F0E3" d="M0,20 C480,60 960,0 1440,30 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* Features grid */}
      <section className="relative py-24 overflow-hidden" style={{ background: '#F7F0E3' }}>
        <div className="container mx-auto px-4 relative z-10 max-w-6xl">
          <motion.div {...fade()} className="text-center mb-16">
            <p className="text-xs font-body font-medium tracking-[0.18em] uppercase mb-3" style={{ color: '#C4714A' }}>The tools</p>
            <h2 className="font-display text-4xl md:text-5xl font-light" style={{ color: '#2A1A12' }}>Built for right now</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div key={f.title} {...fade(i * 0.07)}
                whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
                className="rounded-3xl p-8 relative overflow-hidden group"
                style={{ background: '#FDFAF5', border: '1px solid #EDE0C8' }}>
                <div className="absolute top-0 left-8 right-8 h-0.5 rounded-full transition-all duration-500 group-hover:left-0 group-hover:right-0"
                  style={{ background: f.accent, opacity: 0.4 }} />
                <div className="text-4xl mb-4">{f.icon}</div>
                <p className="text-xs font-body font-medium tracking-widest uppercase mb-1" style={{ color: f.accent }}>{f.subtitle}</p>
                <h3 className="font-display text-xl font-light mb-3" style={{ color: '#2A1A12' }}>{f.title}</h3>
                <p className="font-body text-sm leading-relaxed mb-6" style={{ color: '#6B5040' }}>{f.desc}</p>
                <Link href={f.href}>
                  <button className="flex items-center gap-2 text-sm font-body font-medium px-4 py-2 rounded-full transition-all"
                    style={{ background: f.accent + '15', color: f.accent, border: `1px solid ${f.accent}30` }}>
                    <span>{f.cta}</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full pointer-events-none">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 block">
            <path fill="#2A1A12" d="M0,30 C360,60 1080,0 1440,40 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* Process steps */}
      <section className="relative py-24 overflow-hidden" style={{ background: '#2A1A12' }}>
        <div className="container mx-auto px-4 relative z-10 max-w-5xl">
          <motion.div {...fade()} className="text-center mb-16">
            <p className="text-xs font-body font-medium tracking-[0.18em] uppercase mb-3" style={{ color: '#E8A882' }}>The process</p>
            <h2 className="font-display text-4xl md:text-5xl font-light" style={{ color: '#FDF8F0' }}>Four gentle steps</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 mb-14">
            {steps.map((step, i) => (
              <motion.div key={step.num} {...fade(i * 0.1)} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-px -translate-x-4 z-0"
                    style={{ background: 'rgba(237,192,155,0.2)' }} />
                )}
                <div className="relative z-10 rounded-3xl p-6 text-center"
                  style={{ background: 'rgba(253,250,245,0.06)', border: '1px solid rgba(237,192,155,0.15)' }}>
                  <div className="font-display text-3xl font-light mb-3" style={{ color: '#C4714A' }}>{step.num}</div>
                  <h3 className="font-body font-medium text-sm mb-2" style={{ color: '#FDF8F0' }}>{step.title}</h3>
                  <p className="font-body text-xs leading-relaxed" style={{ color: '#C9B89F' }}>{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div {...fade()} className="text-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/intake">
                <button className="btn-primary">
                  <span>Begin your intake</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </Link>
              <Link href="/">
                <button className="btn-soft"><span>← Back to home</span></button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}