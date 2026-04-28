/* components/ui/Specialties.tsx */
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const specialties = [
  {
    slug: 'anxiety', title: 'Anxiety & Overthinking', icon: '🌿', accent: '#C4714A',
    accentLight: 'rgba(196,113,74,0.12)',
    description: 'Find stillness in the noise. Calm your nervous system and quiet the endless what-ifs with evidence-based tools and a grounded, compassionate presence.',
  },
  {
    slug: 'trauma', title: 'Trauma & EMDR', icon: '🕊️', accent: '#8A9E80',
    accentLight: 'rgba(138,158,128,0.12)',
    description: "Your past does not have to define your future. Together we'll gently reprocess painful memories and restore your sense of safety, at your own pace.",
  },
  {
    slug: 'burnout', title: 'Burnout & Perfectionism', icon: '🌸', accent: '#D4907A',
    accentLight: 'rgba(212,144,122,0.12)',
    description: 'Reconnect with who you are beyond your accomplishments. Heal the exhaustion and self-criticism, and build a life that feels sustainable and meaningful.',
  },
];

export default function Specialties() {
  const [active, setActive] = useState(0);
  const ordered = [specialties[active], ...specialties.filter((_, i) => i !== active)];

  return (
    <section id="specialties" className="relative py-28 overflow-hidden" style={{ background: '#F7F0E3' }}>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(196,113,74,0.08), transparent)', filter: 'blur(60px)' }} />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(138,158,128,0.08), transparent)', filter: 'blur(60px)' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-body font-medium tracking-[0.18em] uppercase mb-4" style={{ color: '#C4714A' }}>
            How I can support you
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light" style={{ color: '#2A1A12' }}>
            You deserve to feel <em className="italic" style={{ color: '#C4714A' }}>held.</em>
          </h2>
        </motion.div>

        {/* Tab pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.6, delay: 0.15 }}
          className="flex justify-center gap-3 mb-10 flex-wrap"
        >
          {specialties.map((s, i) => (
            <button key={s.slug} onClick={() => setActive(i)}
              className="px-5 py-2 rounded-full text-sm font-body font-medium border transition-all duration-300"
              style={{
                background: active === i ? s.accent : 'transparent',
                borderColor: active === i ? s.accent : '#DFC9A5',
                color: active === i ? '#fff' : '#6B5040',
                transform: active === i ? 'scale(1.05)' : 'scale(1)',
              }}>
              {s.icon} {s.title}
            </button>
          ))}
        </motion.div>

        {/* Card deck */}
        <motion.div
          initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto" style={{ maxWidth: '520px', height: '380px' }}
        >
          {/* Peek cards */}
          {[2, 1].map(offset => {
            const idx = (active + offset) % specialties.length;
            const s = specialties[idx];
            return (
              <div key={`${s.slug}-peek-${offset}`}
                className="absolute left-0 right-0 rounded-3xl cursor-pointer"
                style={{
                  background: '#FDFAF5', border: '1px solid #EDE0C8',
                  top: `${offset * 18}px`, zIndex: offset === 2 ? 0 : 1,
                  transform: `scale(${1 - offset * 0.04}) translateY(${offset * 8}px)`,
                  opacity: 1 - offset * 0.18, height: '340px',
                  transition: 'all 0.4s ease',
                }}
                onClick={() => setActive(idx)}>
                <div className="p-8 flex items-start gap-4">
                  <span style={{ fontSize: '32px' }}>{s.icon}</span>
                  <div>
                    <p className="font-body text-xs uppercase tracking-wider mb-1" style={{ color: s.accent }}>Click to explore</p>
                    <h3 className="font-display text-lg font-light" style={{ color: '#2A1A12' }}>{s.title}</h3>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Active card */}
          <AnimatePresence mode="wait">
            <motion.div key={specialties[active].slug}
              initial={{ opacity: 0, y: -30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="absolute left-0 right-0 rounded-3xl overflow-hidden"
              style={{
                background: '#FDFAF5',
                border: `1.5px solid ${specialties[active].accent}`,
                zIndex: 10, top: 0,
                boxShadow: `0 20px 60px ${specialties[active].accentLight}, 0 4px 16px rgba(62,39,35,0.08)`,
              }}>
              <div className="h-1 w-full" style={{ background: specialties[active].accent }} />
              <div className="p-8">
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }} className="text-5xl mb-5">
                  {specialties[active].icon}
                </motion.div>
                <h3 className="font-display text-2xl font-light mb-3" style={{ color: '#2A1A12' }}>
                  {specialties[active].title}
                </h3>
                <p className="font-body text-sm leading-relaxed mb-6" style={{ color: '#6B5040' }}>
                  {specialties[active].description}
                </p>
                <Link href={`/specialties/${specialties[active].slug}`}>
                  <button className="flex items-center gap-2 text-sm font-medium font-body px-5 py-2.5 rounded-full transition-all duration-300"
                    style={{ background: specialties[active].accent, color: '#fff' }}>
                    <span>Learn more</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {specialties.map((s, i) => (
            <button key={s.slug} onClick={() => setActive(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: active === i ? '28px' : '8px', height: '8px',
                background: active === i ? specialties[active].accent : '#DFC9A5',
              }} />
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full pointer-events-none">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 md:h-20 block">
          <path fill="#2A1A12" d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,20 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}