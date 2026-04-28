/* app/faqs/page.tsx */
'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Footer from '@/components/ui/Footer';

const faqGroups = [
  {
    group: 'Getting Started',
    items: [
      { q: 'How do I know if therapy is right for me?', a: "Therapy is helpful for anyone who wants to understand themselves better, process difficult emotions, improve relationships, or build coping skills. You don't need to be in crisis to benefit." },
      { q: 'What happens in a first session?', a: "The first session is a conversation. We talk about what brought you in, what you hope to gain, and I answer any questions. There's no pressure to share anything you're not ready for." },
      { q: 'Do you have openings right now?', a: "I currently have limited availability. I encourage you to reach out to schedule a free 15-minute consultation." },
    ],
  },
  {
    group: 'Fees & Insurance',
    items: [
      { q: 'Do you accept insurance?', a: "I am an out-of-network provider. I can provide a superbill you may submit to your insurance for possible reimbursement. Please contact your provider to verify out-of-network mental health benefits." },
      { q: 'What are your session rates?', a: "My rate is $250 per 50-minute session. I offer a limited number of sliding-scale spots for clients with financial need — please reach out to inquire." },
      { q: 'Do you offer a free consultation?', a: "Yes. I offer a complimentary 15-minute phone consultation so we can explore whether we're a good fit before committing to a session." },
    ],
  },
  {
    group: 'Format & Logistics',
    items: [
      { q: 'Do you offer in-person or online therapy?', a: "Both. My office is in Santa Monica, CA. I also offer secure telehealth sessions for clients anywhere in California." },
      { q: 'How long are sessions?', a: "Standard sessions are 50 minutes. Extended sessions may be available upon request." },
      { q: 'How often will we meet?', a: "Most clients meet weekly, especially at the start. As you make progress, we may shift to every other week or as needed." },
      { q: 'What is your cancellation policy?', a: "I ask for 24 hours notice for cancellations. Late cancellations or no-shows are charged the full session fee." },
    ],
  },
  {
    group: 'The Work Itself',
    items: [
      { q: 'What is EMDR and is it right for me?', a: "EMDR (Eye Movement Desensitization and Reprocessing) is an evidence-based therapy for trauma. It helps the brain reprocess distressing memories so they lose their emotional charge. I assess whether it's a good fit during our initial sessions." },
      { q: 'How long will therapy take?', a: "Every person is different. Some clients see meaningful change in 12–16 sessions. Others work with me for a year or more. We set goals together and track your progress." },
      { q: "What if I'm not sure what I want to work on?", a: "That's perfectly okay. Many people come in feeling stuck or overwhelmed without a clear goal. The process of exploring often reveals what matters most." },
    ],
  },
];

export default function FAQsPage() {
  const [open, setOpen] = useState<string | null>(null);
  const toggle = (key: string) => setOpen(prev => prev === key ? null : key);

  return (
    <main>
      {/* Hero */}
      <section className="relative py-32 overflow-hidden" style={{ background: '#3E2723' }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(62,39,35,0.97), rgba(42,26,18,0.9))' }} />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-xs font-body font-medium tracking-[0.18em] uppercase mb-4" style={{ color: '#E8A882' }}>
            Have questions?
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            className="font-display text-5xl md:text-6xl font-light leading-tight" style={{ color: '#FDF8F0' }}>
            Frequently Asked<br /><em className="italic" style={{ color: '#E8A882' }}>Questions</em>
          </motion.h1>
        </div>
        <div className="absolute bottom-0 left-0 w-full pointer-events-none">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 block">
            <path fill="#2A1A12" d="M0,30 C480,0 960,60 1440,20 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* FAQ groups */}
      <section className="relative py-24 overflow-hidden" style={{ background: '#2A1A12' }}>
        <div className="container mx-auto px-4 relative z-10 max-w-3xl">
          {faqGroups.map((group, gi) => (
            <motion.div key={group.group}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }} transition={{ delay: gi * 0.08 }}
              className="mb-12">
              <p className="text-xs font-body font-medium tracking-widest uppercase mb-5" style={{ color: '#E8A882' }}>
                {group.group}
              </p>
              <div className="space-y-3">
                {group.items.map((faq, fi) => {
                  const key = `${gi}-${fi}`;
                  return (
                    <div key={key} className="rounded-2xl overflow-hidden"
                      style={{ background: 'rgba(253,250,245,0.06)', border: '1px solid rgba(237,192,155,0.15)' }}>
                      <button onClick={() => toggle(key)}
                        className="w-full flex justify-between items-center p-5 text-left"
                        style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
                        <span className="font-body font-medium text-sm pr-4" style={{ color: '#FDF8F0' }}>{faq.q}</span>
                        <motion.span animate={{ rotate: open === key ? 45 : 0 }} transition={{ duration: 0.25 }}
                          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center"
                          style={{ background: open === key ? '#C4714A' : 'rgba(196,113,74,0.15)', color: open === key ? '#fff' : '#E8A882' }}>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M12 5v14M5 12h14"/>
                          </svg>
                        </motion.span>
                      </button>
                      <AnimatePresence>
                        {open === key && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                            <p className="px-5 pb-5 font-body text-sm leading-relaxed" style={{ color: '#C9B89F' }}>{faq.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }} className="text-center mt-6 py-10 rounded-3xl"
            style={{ background: 'rgba(253,250,245,0.05)', border: '1px solid rgba(237,192,155,0.12)' }}>
            <p className="font-body text-sm mb-4" style={{ color: '#C9B89F' }}>Still have questions? I'm happy to answer them.</p>
            <Link href="/contact"><button className="btn-soft"><span>Get in touch</span></button></Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}