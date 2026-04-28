/* app/page.tsx
 * Homepage — clean 8-section scroll journey:
 *  1. Hero              — tagline only, full screen
 *  2. Sanctuary         — "A moment for you" with fresh bg
 *  3. BreathingWidget   — "Take a breath" improved UI
 *  4. Empath            — new quote section
 *  5. Inner Landscape   — teaser (feature files TBD)
 *  6. Voice + Sanctuary — promo duo row
 *  7. AboutPreview + QuizEntryWidget
 *  8. Footer
 */
'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';
import Sanctuary   from '@/components/ui/Sanctuary';
import BreathingWidget from '@/components/breathing/BreathingWidget';
import AboutPreview from '@/components/sections/About/AboutPreview';
import ChatbotWidget from '@/components/chatbot/ChatbotWidget';
import MindfulGames  from '@/components/mindful/MindfulGames';
import { QuizEntryWidget } from '@/components/quiz';
import Footer from '@/components/ui/Footer';

/* ─── 1. HERO ─────────────────────────────────────────────────────────────── */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY    = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const fadeOp = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden">

      {/* Parallax bg */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <img
          src="https://images.pexels.com/photos/3560044/pexels-photo-3560044.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Warm therapy space"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom,rgba(42,26,18,0.52) 0%,rgba(42,26,18,0.38) 45%,rgba(42,26,18,0.78) 100%)' }} />
      </motion.div>

      {/* Ambient orbs */}
      <div className="absolute top-1/3 right-1/3 w-96 h-96 rounded-full pointer-events-none"
        style={{ background:'radial-gradient(circle,rgba(196,113,74,0.1),transparent)', filter:'blur(70px)' }} />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full pointer-events-none"
        style={{ background:'radial-gradient(circle,rgba(138,158,128,0.08),transparent)', filter:'blur(60px)' }} />

      {/* Content — ONLY the tagline */}
      <motion.div style={{ opacity: fadeOp }}
        className="relative z-20 flex flex-col items-center justify-center h-full text-center px-6">

        <motion.h1
          initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-light leading-[1.15] max-w-4xl mx-auto"
          style={{ fontSize: 'clamp(2.6rem, 6vw, 5.5rem)', color: '#FDF8F0' }}
        >
          A safe space to be{' '}
          <em className="italic" style={{ color: '#E8A882' }}>truly held,</em>
          <br />
          <em className="italic" style={{ color: '#C5D4BE' }}>heard,</em>{' '}
          and{' '}
          <em className="italic" style={{ color: '#E8A882' }}>healed.</em>
        </motion.h1>

        {/* Subtle scroll cue */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-body text-xs tracking-widest uppercase" style={{ color: 'rgba(232,168,130,0.5)' }}>scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-8 rounded-full" style={{ background: 'rgba(232,168,130,0.3)' }} />
        </motion.div>
      </motion.div>

      {/* Wave */}
      <div className="absolute bottom-0 left-0 w-full z-10 pointer-events-none">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="w-full h-14 md:h-20 block">
          <path fill="#3E2723" d="M0,55 C240,90 480,15 720,55 C960,90 1200,15 1440,55 L1440,90 L0,90 Z" />
        </svg>
      </div>
    </section>
  );
}

/* ─── 4. EMPATH QUOTE ────────────────────────────────────────────────────── */
function EmpathQuote() {
  return (
    <section className="relative py-28 overflow-hidden" style={{ background: '#2A1A12' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full"
          style={{ background:'radial-gradient(circle,rgba(196,113,74,0.07),transparent)', filter:'blur(90px)' }} />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full"
          style={{ background:'radial-gradient(circle,rgba(138,158,128,0.06),transparent)', filter:'blur(80px)' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10 max-w-4xl text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }} transition={{ duration: 0.9 }}>

          {/* EMPATH label */}
          <p className="font-body font-medium tracking-[0.45em] uppercase mb-10"
            style={{ fontSize: '11px', color: 'rgba(232,168,130,0.55)', letterSpacing: '0.45em' }}>
            E M P A T H
          </p>

          <blockquote className="font-display font-light italic leading-snug"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.75rem)', color: '#FDF8F0' }}>
            "Where feeling is the first step
            <br />toward healing."
          </blockquote>

          {/* Decorative rule */}
          <motion.div
            initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
            viewport={{ once: false }} transition={{ duration: 0.8, delay: 0.4 }}
            className="mx-auto my-10 h-px max-w-xs origin-center"
            style={{ background: 'linear-gradient(to right, transparent, rgba(232,168,130,0.4), transparent)' }} />

          <p className="font-body text-base leading-relaxed max-w-xl mx-auto"
            style={{ color: '#C9B89F' }}>
            -Empath is a gentle reminder that every emotion you experience is valid and worthy of attention. In this space, you are invited to sit with your feelings, to explore them without judgment, and to find the wisdom they hold.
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

/* ─── 5. INNER LANDSCAPE TEASER ──────────────────────────────────────────── */
function InnerLandscapeTeaser() {
  return (
    <section className="relative py-24 overflow-hidden" style={{ background: '#F7F0E3' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full"
          style={{ background:'radial-gradient(circle,rgba(138,158,128,0.1),transparent)', filter:'blur(70px)' }} />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full"
          style={{ background:'radial-gradient(circle,rgba(196,113,74,0.07),transparent)', filter:'blur(60px)' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10 max-w-5xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: description */}
          <motion.div initial={{ opacity: 0, x: -28 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }} transition={{ duration: 0.8 }}
            className="space-y-6">

            <p className="font-body text-xs font-medium tracking-[0.2em] uppercase" style={{ color: '#8A9E80' }}>
              A new kind of journaling
            </p>

            <h2 className="font-display text-4xl md:text-5xl font-light leading-tight" style={{ color: '#2A1A12' }}>
              Inner{' '}
              <em className="italic" style={{ color: '#8A9E80' }}>Landscape</em>
            </h2>

            <p className="font-body text-base leading-relaxed" style={{ color: '#6B5040' }}>
              A private, reflective journaling space designed to help you map your emotional
              world — not just record events, but understand the terrain beneath them.
              Guided prompts, pattern recognition, and a space that holds everything without judgment.
            </p>

            <div className="flex flex-wrap gap-3">
              {['Guided reflection', 'Emotional mapping', 'Completely private', 'No account needed'].map(tag => (
                <span key={tag} className="font-body text-xs px-3 py-1.5 rounded-full"
                  style={{ background: 'rgba(138,158,128,0.12)', color: '#8A9E80', border: '1px solid rgba(138,158,128,0.25)' }}>
                  {tag}
                </span>
              ))}
            </div>

            <Link href="/journal">
              <button className="btn-primary mt-2"
                style={{ background: '#8A9E80', borderColor: '#8A9E80' }}>
                <span>Explore Inner Landscape</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </Link>
          </motion.div>

          {/* Right: visual preview card */}
          <motion.div initial={{ opacity: 0, x: 28 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }} transition={{ duration: 0.8, delay: 0.1 }}>

            <div className="relative rounded-3xl overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #2A1A12 0%, #3E2723 60%, #5C3D2E 100%)',
                        height: '420px', boxShadow: '0 24px 64px rgba(42,26,18,0.25)' }}>

              {/* Ambient glows inside card */}
              <div className="absolute top-8 left-8 w-40 h-40 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(138,158,128,0.2), transparent)', filter: 'blur(40px)' }} />
              <div className="absolute bottom-8 right-8 w-32 h-32 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(196,113,74,0.15), transparent)', filter: 'blur(35px)' }} />

              {/* Mock journal entry */}
              <div className="absolute inset-0 flex flex-col justify-between p-8">
                <div>
                  <p className="font-body text-xs uppercase tracking-[0.2em] mb-6" style={{ color: 'rgba(138,158,128,0.6)' }}>
                    Today's entry
                  </p>
                  <div className="space-y-3">
                    {[
                      { w: '85%', op: 0.7 },
                      { w: '70%', op: 0.5 },
                      { w: '90%', op: 0.7 },
                      { w: '60%', op: 0.4 },
                      { w: '78%', op: 0.6 },
                    ].map((line, i) => (
                      <motion.div key={i}
                        initial={{ scaleX: 0, opacity: 0 }}
                        whileInView={{ scaleX: 1, opacity: line.op }}
                        viewport={{ once: false }}
                        transition={{ delay: 0.3 + i * 0.08, duration: 0.5, ease: 'easeOut' }}
                        className="h-px rounded-full origin-left"
                        style={{ width: line.w, background: '#DFC9A5' }} />
                    ))}
                  </div>
                </div>

                {/* Emotion tags at bottom */}
                <div>
                  <p className="font-body text-xs mb-3" style={{ color: 'rgba(201,184,159,0.45)' }}>surfacing today</p>
                  <div className="flex flex-wrap gap-2">
                    {['stillness', 'uncertainty', 'curiosity'].map(e => (
                      <span key={e} className="font-body text-xs px-3 py-1 rounded-full"
                        style={{ background: 'rgba(138,158,128,0.15)', color: '#C5D4BE', border: '1px solid rgba(138,158,128,0.2)' }}>
                        {e}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full pointer-events-none">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 block">
          <path fill="#2A1A12" d="M0,20 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
}

/* ─── 6. VOICE JOURNAL + SANCTUARY ROW ───────────────────────────────────── */
function ToolsRow() {
  const tools = [
    {
      href: '/echo',
      icon: '🎙️',
      label: 'Voice Journal',
      sublabel: 'The Echo',
      desc: 'Speak your truth into the quiet. Receive a gentle AI reflection. Your audio is never stored — only emotional patterns are saved.',
      accent: '#C9943A',
      accentLight: 'rgba(201,148,58,0.08)',
      tags: ['Fully private', 'Audio discarded', 'AI reflection'],
      cta: 'Open The Echo',
    },
    {
      href: '/sanctuary-room',
      icon: '🕯️',
      label: 'Sanctuary Space',
      sublabel: 'Anonymous listening',
      desc: 'Step into an anonymous 15-minute listening room with people who care. No names, no advice, no transcripts. Just presence.',
      accent: '#D4907A',
      accentLight: 'rgba(212,144,122,0.08)',
      tags: ['Fully anonymous', '15 minutes', 'No transcripts'],
      cta: 'Enter the Sanctuary',
    },
  ];

  return (
    <section className="relative py-24 overflow-hidden" style={{ background: '#2A1A12' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle,rgba(201,148,58,0.06),transparent)', filter: 'blur(90px)' }} />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle,rgba(212,144,122,0.06),transparent)', filter: 'blur(80px)' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10 max-w-5xl">

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.7 }}
          className="text-center mb-14">
          <p className="font-body text-xs font-medium tracking-[0.2em] uppercase mb-4" style={{ color: '#E8A882' }}>
            More ways to be with yourself
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-light" style={{ color: '#FDF8F0' }}>
            Speak. Listen. <em className="italic" style={{ color: '#E8A882' }}>Heal.</em>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {tools.map((tool, i) => (
            <motion.div key={tool.label}
              initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }} transition={{ delay: i * 0.12, duration: 0.7 }}
              whileHover={{ y: -6, transition: { type: 'spring', stiffness: 280, damping: 22 } }}>
              <Link href={tool.href}>
                <div className="group rounded-3xl p-8 h-full relative overflow-hidden cursor-pointer"
                  style={{ background: tool.accentLight, border: `1px solid ${tool.accent}22`,
                    transition: 'border-color 0.3s, box-shadow 0.3s' }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = tool.accent + '55';
                    (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 50px ${tool.accent}18`;
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = tool.accent + '22';
                    (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                  }}>

                  <div className="text-4xl mb-5">{tool.icon}</div>

                  <p className="font-body text-xs uppercase tracking-widest mb-1" style={{ color: tool.accent }}>
                    {tool.sublabel}
                  </p>
                  <h3 className="font-display text-2xl font-light mb-4" style={{ color: '#FDF8F0' }}>
                    {tool.label}
                  </h3>
                  <p className="font-body text-sm leading-relaxed mb-6" style={{ color: '#C9B89F' }}>
                    {tool.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {tool.tags.map(tag => (
                      <span key={tag} className="font-body text-xs px-2.5 py-1 rounded-full"
                        style={{ background: `${tool.accent}15`, color: tool.accent, border: `1px solid ${tool.accent}25` }}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="font-body text-sm font-medium flex items-center gap-2 transition-gap"
                    style={{ color: tool.accent }}>
                    {tool.cta}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full pointer-events-none">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 block">
          <path fill="#EDE0C8" d="M0,20 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
}

/* ─── 7. ABOUT + QUIZ WIDGET ─────────────────────────────────────────────── */
function AboutAndQuiz() {
  return (
    <section className="relative overflow-hidden" style={{ background: '#EDE0C8' }}>
      <AboutPreview />

      {/* Quiz widget — sits flush below AboutPreview inside same bg band */}
      <div className="pb-20 px-4 -mt-2">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.6 }}
          className="flex justify-center">
          <QuizEntryWidget />
        </motion.div>
      </div>
    </section>
  );
}

/* ─── PAGE ───────────────────────────────────────────────────────────────── */
export default function Home() {
  return (
    <main>
      {/* 1 */}
      <Hero />
      {/* 2 */}
      <Sanctuary />
      {/* 3 */}
      <BreathingWidget />
      {/* 4 */}
      <EmpathQuote />
      {/* 5 */}
      <InnerLandscapeTeaser />
      {/* 6 */}
      <ToolsRow />
      {/* 7 */}
      <AboutAndQuiz />
      {/* 8 */}
      <Footer />

      {/* Floating widgets — always visible */}
      <ChatbotWidget />
      <MindfulGames />
    </main>
  );
}