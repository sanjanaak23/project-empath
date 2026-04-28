/* app/about/page.tsx */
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

const testimonials = [
  { quote: 'Dr. Reynolds helped me break free from anxiety that had held me back for years. For the first time, I feel like myself again.', author: 'Sarah M.', role: 'Tech Executive' },
  { quote: 'Her trauma-informed approach made me feel genuinely safe. I never felt judged — only deeply, truly heard.', author: 'James K.', role: 'Creative Director' },
  { quote: 'I finally found someone who truly understands burnout and knows how to help. She changed my relationship with rest itself.', author: 'Elena R.', role: 'Healthcare Professional' },
];

const approaches = [
  { icon: '🌿', title: 'Evidence-Based', desc: 'Proven therapeutic methods grounded in rigorous research and clinical practice.' },
  { icon: '🤝', title: 'Collaborative', desc: 'We work together as partners, always at your pace, with your goals at the centre.' },
  { icon: '🌸', title: 'Compassionate', desc: 'Meeting you exactly where you are — no judgment, no rush, no pressure.' },
  { icon: '🌱', title: 'Growth-Focused', desc: 'Practical tools for lasting, real change that extends beyond the therapy room.' },
];

const background = [
  { label: 'Education', values: ['Psy.D. in Clinical Psychology', 'Pepperdine University', 'B.A. in Psychology, UCLA'] },
  { label: 'Licensure', values: ['Licensed Clinical Psychologist', 'California Board of Psychology', 'License #PSY33572 · Active since 2012'] },
  { label: 'Certifications', values: ['EMDR Certified Therapist', 'CBT Certificate – Beck Institute', 'Mindfulness-Based Stress Reduction (MBSR)', 'Somatic Experiencing (Advanced)'] },
];

export default function AboutPage() {
  return (
    <main>

      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden" style={{ background: '#3E2723' }}>
        <div className="absolute inset-0 pointer-events-none">
          <img src="https://images.pexels.com/photos/3771836/pexels-photo-3771836.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="" aria-hidden className="w-full h-full object-cover opacity-15" style={{ filter: 'sepia(20%)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(62,39,35,0.95), rgba(42,26,18,0.85))' }} />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <motion.p {...fade(0.2)} className="text-xs font-body font-medium tracking-[0.18em] uppercase mb-4"
            style={{ color: '#E8A882' }}>
            About Dr. Maya Reynolds
          </motion.p>
          <motion.h1 {...fade(0.35)} className="font-display text-5xl md:text-6xl font-light leading-tight"
            style={{ color: '#FDF8F0' }}>
            The person behind
            <br /><em className="italic" style={{ color: '#E8A882' }}>the practice</em>
          </motion.h1>
          <motion.p {...fade(0.5)} className="mt-6 font-body text-base leading-relaxed max-w-xl mx-auto"
            style={{ color: '#C9B89F' }}>
            A licensed clinical psychologist with over 12 years of experience helping people
            navigate anxiety, trauma, and burnout with warmth and scientific rigour.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 w-full pointer-events-none">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 block">
            <path fill="#F7F0E3" d="M0,20 C480,60 960,0 1440,30 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* Bio */}
      <section className="relative py-28 overflow-hidden" style={{ background: '#F7F0E3' }}>
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(201,148,58,0.1), transparent)', filter: 'blur(80px)' }} />

        <div className="container mx-auto px-4 relative z-10 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">

            {/* Photo */}
            <motion.div {...fade()} className="relative">
              <div className="relative rounded-3xl overflow-hidden"
                style={{ height: '580px', boxShadow: '0 20px 60px rgba(62,39,35,0.2)' }}>
                <img src="/images/Dr. Maya Reynolds.png" alt="Dr. Maya Reynolds, licensed clinical psychologist"
                  className="w-full h-full object-cover" style={{ filter: 'sepia(8%) saturate(0.95) brightness(0.96)' }} />
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(62,39,35,0.35), transparent 55%)' }} />
              </div>
              <motion.div {...fade(0.4)} className="absolute -bottom-6 -right-4 rounded-2xl p-5"
                style={{ background: '#FDFAF5', border: '1px solid #EDE0C8', boxShadow: '0 8px 32px rgba(62,39,35,0.15)' }}>
                <p className="font-body text-xs uppercase tracking-widest mb-1" style={{ color: '#C4714A' }}>Licensed</p>
                <p className="font-display text-sm font-light" style={{ color: '#2A1A12' }}>CA #PSY33572</p>
                <p className="font-body text-xs mt-1" style={{ color: '#6B5040' }}>Active since 2012</p>
              </motion.div>
            </motion.div>

            {/* Text */}
            <motion.div {...fade(0.1)} className="space-y-6">
              <p className="text-xs font-body font-medium tracking-[0.18em] uppercase" style={{ color: '#C4714A' }}>About me</p>
              <h2 className="font-display text-4xl md:text-5xl font-light leading-tight" style={{ color: '#2A1A12' }}>
                I'm Dr. Maya Reynolds.
              </h2>
              <p className="font-body text-base md:text-lg leading-relaxed" style={{ color: '#6B5040' }}>
                I'm a licensed clinical psychologist based in{' '}
                <strong className="font-medium" style={{ color: '#C4714A' }}>Santa Monica, California</strong>,
                specialising in anxiety, trauma, and burnout. My approach is warm, collaborative, and
                grounded — helping high-achieving adults reconnect with themselves and find lasting calm.
              </p>
              <p className="font-body text-base leading-relaxed" style={{ color: '#6B5040' }}>
                I came to this work because I believe that the most meaningful change happens not by
                fixing what's broken, but by uncovering what was always whole. Each session is a
                collaborative space where curiosity, compassion, and courage meet.
              </p>

              <div className="grid grid-cols-2 gap-4 py-2">
                {[
                  { label: 'Education', value: 'Psy.D., Pepperdine University\nB.A. Psychology, UCLA' },
                  { label: 'Licensure', value: 'CA Board of Psychology\nLicense #PSY33572' },
                  { label: 'Certifications', value: 'EMDR Certified\nCBT · MBSR · Somatic' },
                  { label: 'Experience', value: '12+ years\nIndividual & couples' },
                ].map(c => (
                  <div key={c.label} className="rounded-2xl p-4" style={{ background: '#FDFAF5', border: '1px solid #EDE0C8' }}>
                    <p className="text-xs font-body font-medium tracking-wide uppercase mb-1.5" style={{ color: '#C4714A' }}>{c.label}</p>
                    <p className="text-xs font-body leading-relaxed whitespace-pre-line" style={{ color: '#6B5040' }}>{c.value}</p>
                  </div>
                ))}
              </div>

              {/* Primary CTA — seek professional help */}
              <div className="flex gap-4 flex-wrap pt-2">
                <Link href="/intake">
                  <button className="btn-primary">
                    <span>Seek professional help</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>
                </Link>
                <Link href="/contact">
                  <button className="btn-ghost">
                    <span>Contact me</span>
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Approach */}
          <motion.div {...fade()} className="mb-24 max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h3 className="font-display text-3xl md:text-4xl font-light" style={{ color: '#2A1A12' }}>
                My Approach
              </h3>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              {approaches.map((a, i) => (
                <motion.div key={a.title} {...fade(i * 0.08)}
                  whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300 } }}
                  className="rounded-3xl p-6 text-center"
                  style={{ background: '#FDFAF5', border: '1px solid #EDE0C8' }}>
                  <div className="text-4xl mb-3">{a.icon}</div>
                  <p className="font-body font-medium text-sm mb-1.5" style={{ color: '#2A1A12' }}>{a.title}</p>
                  <p className="font-body text-xs leading-relaxed" style={{ color: '#6B5040' }}>{a.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Testimonials */}
          <div className="mb-24 max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h3 className="font-display text-3xl md:text-4xl font-light" style={{ color: '#2A1A12' }}>
                What Clients Say
              </h3>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <motion.div key={i} {...fade(i * 0.1)}
                  className="rounded-3xl p-6" style={{ background: '#FDFAF5', border: '1px solid #EDE0C8' }}>
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(5)].map((_, s) => <span key={s} style={{ color: '#C9943A', fontSize: '16px' }}>★</span>)}
                  </div>
                  <p className="font-display text-base italic font-light leading-relaxed mb-5"
                    style={{ color: '#2A1A12' }}>
                    "{t.quote}"
                  </p>
                  <div className="pt-4" style={{ borderTop: '1px solid #EDE0C8' }}>
                    <p className="font-body font-medium text-sm" style={{ color: '#2A1A12' }}>{t.author}</p>
                    <p className="font-body text-xs" style={{ color: '#6B5040' }}>{t.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Philosophy quote */}
          <motion.div {...fade()} className="rounded-3xl p-10 md:p-16 text-center max-w-4xl mx-auto"
            style={{ background: '#EDE0C8', border: '1px solid #DFC9A5' }}>
            <p className="font-display text-3xl md:text-4xl italic font-light leading-relaxed"
              style={{ color: '#2A1A12' }}>
              "Healing isn't about becoming someone new —<br />it's about coming home to yourself."
            </p>
            <p className="mt-4 font-body text-sm" style={{ color: '#6B5040' }}>— Dr. Maya Reynolds</p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 w-full pointer-events-none">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 block">
            <path fill="#2A1A12" d="M0,20 C240,80 720,0 1440,50 L1440,80 L0,80 Z" />
          </svg>
        </div>
      </section>

      {/* Professional background — dark section */}
      <section className="relative py-20 overflow-hidden" style={{ background: '#2A1A12' }}>
        <div className="container mx-auto px-4 relative z-10 max-w-5xl">
          <motion.div {...fade()} className="text-center mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-light" style={{ color: '#FDF8F0' }}>
              Professional Background
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6 mb-14">
            {background.map((item, i) => (
              <motion.div key={item.label} {...fade(i * 0.1)}
                className="rounded-2xl p-6 text-center"
                style={{ background: 'rgba(253,250,245,0.06)', border: '1px solid rgba(237,192,155,0.15)' }}>
                <p className="text-xs font-body font-medium tracking-widest uppercase mb-4" style={{ color: '#E8A882' }}>
                  {item.label}
                </p>
                <div className="space-y-2">
                  {item.values.map((v, j) => (
                    <p key={j} className="font-body text-sm" style={{ color: '#C9B89F' }}>{v}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA block */}
          <motion.div {...fade()} className="text-center rounded-3xl p-10"
            style={{ background: 'rgba(196,113,74,0.08)', border: '1px solid rgba(196,113,74,0.2)' }}>
            <p className="font-display text-2xl md:text-3xl italic font-light mb-4" style={{ color: '#FDF8F0' }}>
              Ready to take the first step?
            </p>
            <p className="font-body text-sm mb-8 max-w-lg mx-auto" style={{ color: '#C9B89F' }}>
              A free 15-minute consultation is a no-pressure way to see if we're a good fit.
              You don't need to have it figured out before you reach out.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/intake">
                <button className="btn-primary">
                  <span>Book a free consultation</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </Link>
              <Link href="/contact">
                <button className="btn-soft">
                  <span>Send a message</span>
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}