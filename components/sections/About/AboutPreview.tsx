/* components/sections/About/AboutPreview.tsx */
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function AboutPreview() {
  return (
    <section className="relative py-28 overflow-hidden" style={{ background: '#EDE0C8' }}>

      {/* Orb */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(201,148,58,0.12), transparent)', filter: 'blur(80px)' }} />

      <div className="container mx-auto px-4 relative z-10 max-w-5xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -32 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }} transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden"
              style={{ height: '520px', boxShadow: '0 24px 64px rgba(62,39,35,0.2)' }}>
              <img src="/images/Dr. Maya Reynolds.png" alt="Dr. Maya Reynolds"
                className="w-full h-full object-cover"
                style={{ filter: 'sepia(8%) saturate(0.95) brightness(0.96)' }} />
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(62,39,35,0.4), transparent 55%)' }} />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }} transition={{ delay: 0.4 }}
              className="absolute -bottom-5 -right-4 rounded-2xl p-5"
              style={{ background: '#FDFAF5', border: '1px solid #EDE0C8', boxShadow: '0 8px 32px rgba(62,39,35,0.15)' }}>
              <p className="font-body text-xs uppercase tracking-widest mb-1" style={{ color: '#C4714A' }}>Licensed</p>
              <p className="font-display text-sm font-light" style={{ color: '#2A1A12' }}>CA #PSY33572</p>
              <p className="font-body text-xs mt-1" style={{ color: '#6B5040' }}>12+ Years</p>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 32 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }} transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-6"
          >
            <p className="text-xs font-body font-medium tracking-[0.18em] uppercase" style={{ color: '#C4714A' }}>
              Meet your therapist
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light leading-tight" style={{ color: '#2A1A12' }}>
              I'm Dr. Maya Reynolds.
            </h2>
            <p className="font-body text-base leading-relaxed" style={{ color: '#6B5040' }}>
              Licensed clinical psychologist in Santa Monica, CA. I specialise in anxiety, trauma, and
              burnout — working with high-achieving adults who are ready to stop just coping and start
              genuinely healing. My approach is warm, collaborative, and grounded in evidence.
            </p>

            {/* Credential badges */}
            <div className="flex flex-wrap gap-2">
              {['Psy.D. Pepperdine', 'CA #PSY33572', 'EMDR Certified', '12+ Years', 'CBT · MBSR · Somatic'].map(c => (
                <span key={c} className="text-xs px-3 py-1.5 rounded-full font-body"
                  style={{ background: '#FDFAF5', border: '1px solid #DFC9A5', color: '#6B5040' }}>
                  {c}
                </span>
              ))}
            </div>

            <div className="flex gap-4 flex-wrap">
              <Link href="/about">
                <button className="btn-primary">
                  <span>Read my full story</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </Link>
              <Link href="/intake">
                <button className="btn-ghost">
                  <span>Work with me</span>
                </button>
              </Link>
            </div>
          </motion.div>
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