/* app/specialties/[slug]/page.tsx */
'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Footer from '@/components/ui/Footer';

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.2 as const },
  transition: { duration: 0.7, delay },
});

const specialties = [
  {
    slug: 'anxiety', title: 'Anxiety & Overthinking', icon: '🌿', accent: '#C4714A',
    accentLight: 'rgba(196,113,74,0.08)', tagline: 'Quiet the noise. Come home to yourself.',
    description: `Anxiety is not a character flaw — it's your nervous system doing its best to protect you. But when worry becomes the background noise of every day, it stops being useful and starts being exhausting.

Many of my clients describe anxiety as a constant hum: checking, re-checking, anticipating the worst. Others experience it as physical — tight chest, restless nights, a stomach that never quite settles. Both are real. Both deserve care.

Together, we work to understand what your anxiety is trying to tell you, and gradually build the capacity to meet life without bracing for it.`,
    approaches: [
      { name: 'Cognitive Behavioural Therapy (CBT)', desc: 'Gently challenge the thought patterns that feed anxiety.' },
      { name: 'Somatic Awareness', desc: 'Reconnect with how anxiety lives in your body — and how to release it.' },
      { name: 'Mindfulness-Based Stress Reduction', desc: 'Build a daily practice of presence that interrupts the worry cycle.' },
      { name: 'Exposure & Response Prevention', desc: 'Gradually expand your comfort zone with compassionate, paced support.' },
    ],
    quote: '"You are not your thoughts. You are the awareness that notices them."',
  },
  {
    slug: 'trauma', title: 'Trauma & EMDR', icon: '🕊️', accent: '#8A9E80',
    accentLight: 'rgba(138,158,128,0.08)', tagline: 'The past can be reprocessed. Safety can be restored.',
    description: `Trauma is anything that happened that was too much, too fast, or too soon — or anything that should have happened and didn't. It isn't defined by the size of the event. It's defined by the impact it left on your nervous system.

Trauma can look like hypervigilance, numbness, shame, difficulty trusting, or memories that surface without warning. It can be rooted in childhood, relationships, accidents, loss, or experiences that no one else might recognise as 'bad enough.'

Your experience is valid. And it can shift.`,
    approaches: [
      { name: 'EMDR', desc: 'Bilateral stimulation helps the brain reprocess stuck traumatic memories so they lose their charge.' },
      { name: 'Trauma-Informed Care', desc: 'Every session honours your pace, your boundaries, and your wisdom about yourself.' },
      { name: 'Parts Work (IFS-informed)', desc: 'We meet the parts of you that protected you — with curiosity, not judgement.' },
      { name: 'Somatic Experiencing', desc: 'Gently discharge trauma held in the body through awareness and movement.' },
    ],
    quote: '"You survived it then. Now you get to heal from it."',
  },
  {
    slug: 'burnout', title: 'Burnout & Perfectionism', icon: '🌸', accent: '#D4907A',
    accentLight: 'rgba(212,144,122,0.08)', tagline: "Rest is not a reward. It's a right.",
    description: `Burnout doesn't always look dramatic. Often it looks like someone who is still showing up — still productive, still capable — but internally running on fumes. It looks like the high achiever who has lost their spark. The perfectionist who can't finish anything because it won't be good enough.

Perfectionism is often a trauma response — a way of trying to feel safe through control, approval, or achievement. It is not a personality type to overcome. It is a strategy to understand.

Together, we'll slow down enough to hear what your burnout is asking for, rebuild a relationship with rest and imperfection, and reconnect with what actually matters to you.`,
    approaches: [
      { name: 'Values Clarification', desc: 'Rediscover what you genuinely want — not what you think you should want.' },
      { name: 'ACT (Acceptance & Commitment Therapy)', desc: 'Build psychological flexibility and reconnect with meaning.' },
      { name: 'Inner Critic Work', desc: 'Understand the voice that drives perfectionism — and find a kinder one.' },
      { name: 'Nervous System Regulation', desc: 'Learn to rest without guilt and to feel safe doing less.' },
    ],
    quote: '"You are enough. You have always been enough."',
  },
];

export default function SpecialtyPage() {
  const params = useParams();
  const slug   = params?.slug as string;
  const refs   = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (slug && refs.current[slug]) {
      setTimeout(() => refs.current[slug]?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 400);
    }
  }, [slug]);

  return (
    <main>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden" style={{ background: '#3E2723' }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(62,39,35,0.97), rgba(42,26,18,0.9))' }} />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <motion.p {...fade(0.2)} className="text-xs font-body font-medium tracking-[0.18em] uppercase mb-4" style={{ color: '#E8A882' }}>
            Areas of focus
          </motion.p>
          <motion.h1 {...fade(0.35)} className="font-display text-5xl md:text-6xl font-light leading-tight" style={{ color: '#FDF8F0' }}>
            Specialties
          </motion.h1>
          <motion.div {...fade(0.5)} className="flex flex-wrap justify-center gap-3 mt-8">
            {specialties.map(s => (
              <a key={s.slug} href={`#${s.slug}`}
                className="px-4 py-2 rounded-full text-xs font-body font-medium border transition-all duration-200"
                style={{
                  borderColor: slug === s.slug ? s.accent : 'rgba(237,192,155,0.3)',
                  color: slug === s.slug ? s.accent : '#C9B89F',
                  background: slug === s.slug ? `${s.accent}22` : 'transparent',
                }}>
                {s.icon} {s.title}
              </a>
            ))}
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 w-full pointer-events-none">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 block">
            <path fill="#F7F0E3" d="M0,30 C480,0 960,60 1440,20 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* Each specialty */}
      {specialties.map((s, i) => (
        <section key={s.slug} id={s.slug}
          ref={el => { refs.current[s.slug] = el; }}
          className="relative py-24 overflow-hidden"
          style={{
            background: i % 2 === 0 ? '#F7F0E3' : '#FDFAF5',
            borderTop: slug === s.slug ? `3px solid ${s.accent}` : 'none',
          }}>
          {slug === s.slug && (
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: `radial-gradient(ellipse at center top, ${s.accent}15, transparent 60%)` }} />
          )}

          <div className="container mx-auto px-4 relative z-10 max-w-5xl">
            <div className="grid lg:grid-cols-2 gap-16 items-start">

              {/* Left: text */}
              <motion.div {...fade()}>
                <div className="text-5xl mb-5 inline-block">
                  <motion.span animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }}>
                    {s.icon}
                  </motion.span>
                </div>
                {slug === s.slug && (
                  <span className="inline-block text-xs font-body font-medium tracking-widest uppercase px-3 py-1 rounded-full mb-4"
                    style={{ background: s.accent + '22', color: s.accent, border: `1px solid ${s.accent}44` }}>
                    You're here
                  </span>
                )}
                <p className="text-xs font-body font-medium tracking-widest uppercase mb-2" style={{ color: s.accent }}>{s.tagline}</p>
                <h2 className="font-display text-3xl md:text-4xl font-light mb-6" style={{ color: '#2A1A12' }}>{s.title}</h2>
                {s.description.split('\n\n').map((para, pi) => (
                  <p key={pi} className="font-body text-sm leading-relaxed mb-4" style={{ color: '#6B5040' }}>{para}</p>
                ))}
                <blockquote className="mt-6 pl-4 italic font-display text-base font-light"
                  style={{ borderLeft: `3px solid ${s.accent}`, color: '#2A1A12' }}>
                  {s.quote}
                </blockquote>
              </motion.div>

              {/* Right: approaches + CTA */}
              <motion.div {...fade(0.1)}>
                <p className="text-xs font-body font-medium tracking-widest uppercase mb-5" style={{ color: s.accent }}>
                  How we work
                </p>
                <div className="space-y-4 mb-8">
                  {s.approaches.map((a, ai) => (
                    <motion.div key={a.name} {...fade(ai * 0.08)} className="rounded-2xl p-5"
                      style={{ background: slug === s.slug ? s.accentLight : 'rgba(253,250,245,0.8)', border: '1px solid #EDE0C8' }}>
                      <p className="font-body font-medium text-sm mb-1" style={{ color: '#2A1A12' }}>{a.name}</p>
                      <p className="font-body text-xs leading-relaxed" style={{ color: '#6B5040' }}>{a.desc}</p>
                    </motion.div>
                  ))}
                </div>
                <Link href="/intake">
                  <button className="btn-primary" style={{ background: s.accent, borderColor: s.accent }}>
                    <span>Begin with {s.title.split(' ')[0]}</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>
                </Link>
              </motion.div>
            </div>
          </div>

          {i < specialties.length - 1 && (
            <div className="absolute bottom-0 left-0 w-full pointer-events-none">
              <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="w-full h-8 block">
                <path fill={i % 2 === 0 ? '#FDFAF5' : '#F7F0E3'} d="M0,20 C480,40 960,0 1440,20 L1440,40 L0,40 Z" />
              </svg>
            </div>
          )}
        </section>
      ))}

      {/* Bottom CTA */}
      <section className="py-20 text-center" style={{ background: '#2A1A12' }}>
        <div className="container mx-auto px-4 max-w-2xl">
          <p className="text-xs font-body font-medium tracking-widest uppercase mb-4" style={{ color: '#E8A882' }}>Ready to begin?</p>
          <h2 className="font-display text-3xl md:text-4xl font-light mb-6" style={{ color: '#FDF8F0' }}>Take the first step</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/intake"><button className="btn-primary"><span>Book a free consultation</span></button></Link>
            <Link href="/"><button className="btn-soft"><span>← Back to home</span></button></Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}