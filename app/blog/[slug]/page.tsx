/* app/blog/[slug]/page.tsx
 * Individual blog post page.
 * In a production app, post data would come from a CMS (Contentful, Sanity).
 * Here it's static data — easy to swap out.
 */
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Footer from '@/components/ui/Footer';

const posts: Record<string, {
  title: string; date: string; readTime: string; category: string; accent: string;
  image: string; intro: string; sections: { heading: string; body: string }[];
}> = {
  'what-anxiety-actually-feels-like': {
    title: "What Anxiety Actually Feels Like (And Why It's Not 'Just Stress')",
    date: 'March 12, 2025', readTime: '5 min read', category: 'Anxiety', accent: '#C4714A',
    image: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=1200',
    intro: 'Anxiety is one of the most misunderstood experiences in mental health. It gets called overthinking, sensitivity, or neediness — as if it were a choice someone is making poorly. But inside the body, anxiety is a full-system alarm, and understanding that changes everything.',
    sections: [
      { heading: "It's not in your head", body: 'When your nervous system perceives a threat — real or imagined — it triggers a cascade of physiological changes. Your heart rate climbs. Muscles tense. Digestion slows. Your prefrontal cortex, the part responsible for rational thinking, loses its influence as the amygdala takes over. This is the fight-or-flight response, and it happens automatically, beneath the level of conscious thought.' },
      { heading: 'The difference between stress and anxiety', body: "Stress is typically a response to an external trigger — a deadline, a conflict, a loss. It resolves when the stressor passes. Anxiety, by contrast, can persist long after the trigger is gone, or appear in the absence of any identifiable cause. It is the nervous system running a threat-detection loop that won't switch off." },
      { heading: 'What it actually feels like', body: "For some people, anxiety is cognitive — a relentless stream of 'what if' thoughts. For others, it's physical: a tight chest, a stomach that won't settle, a constant sense of being on edge. Many people experience both. The point is: it is real, it is not weakness, and it has a biology." },
      { heading: 'What helps', body: "Evidence-based treatments like CBT, somatic therapy, and EMDR have strong track records with anxiety disorders. But so do simpler practices: regulated breathing, consistent sleep, movement, and the experience of feeling genuinely heard by another person." },
    ],
  },
  'emdr-explained': {
    title: 'EMDR Explained: What Happens in Your Brain During Trauma Therapy',
    date: 'February 28, 2025', readTime: '7 min read', category: 'Trauma', accent: '#8A9E80',
    image: 'https://images.pexels.com/photos/4101143/pexels-photo-4101143.jpeg?auto=compress&cs=tinysrgb&w=1200',
    intro: 'Eye Movement Desensitization and Reprocessing sounds clinical and strange. But the mechanism behind it is surprisingly elegant — and the evidence is some of the strongest we have for trauma treatment.',
    sections: [
      { heading: 'The basic idea', body: "When a traumatic event overwhelms our processing capacity, the memory can get stored in a 'raw' form — with all the original sensory detail, emotion, and body sensation intact. Decades later, a smell, a sound, a particular kind of quiet can bring it flooding back." },
      { heading: 'What bilateral stimulation does', body: "EMDR uses bilateral stimulation — typically eye movements following a therapist's finger, or taps, or sounds — to activate both hemispheres of the brain simultaneously. This appears to mimic what happens during REM sleep, when the brain naturally consolidates and integrates experiences." },
      { heading: 'The research', body: "EMDR is recognised by the WHO, the APA, and numerous national health organisations as a first-line treatment for PTSD. Studies show it can achieve results in fewer sessions than traditional talk therapy for trauma — not because it's a quick fix, but because it targets the mechanism directly." },
      { heading: 'What a session is actually like', body: "You won't be asked to relive your trauma in detail. You'll be guided to access a memory lightly, with bilateral stimulation running in the background. Often people describe the memory becoming less vivid, less charged — like watching something through frosted glass rather than a magnifying lens." },
    ],
  },
  'high-functioning-burnout': {
    title: 'The High-Functioning Burnout Nobody Talks About',
    date: 'February 10, 2025', readTime: '6 min read', category: 'Burnout', accent: '#D4907A',
    image: 'https://images.pexels.com/photos/6765942/pexels-photo-6765942.jpeg?auto=compress&cs=tinysrgb&w=1200',
    intro: "You're still meeting your deadlines. Still replying to emails. Still saying yes. But inside, the tank is empty — and has been for longer than you'd like to admit.",
    sections: [
      { heading: 'Why it goes undetected', body: "High-functioning burnout is almost invisible because the external markers of success remain intact. The person experiencing it often doesn't feel entitled to be struggling — after all, they're 'managing.' This is precisely what makes it dangerous." },
      { heading: 'The signs', body: "You complete tasks but feel no satisfaction from them. You withdraw emotionally from people and hobbies you used to love. You dread work on Sunday evenings — or all week. You feel like you're performing a version of yourself rather than actually being yourself. You can't remember the last time you felt genuinely rested." },
      { heading: 'How perfectionism feeds it', body: "Many people in high-functioning burnout have a strong inner critic that keeps them productive even when their resources are depleted. Perfectionism has convinced them that rest has to be earned — and since nothing is ever quite good enough, rest never comes." },
      { heading: 'The way out', body: "Recovery from burnout isn't about working smarter. It requires a genuine re-evaluation of the beliefs driving the overwork — about worthiness, about what you're trying to prove and to whom. Therapy, in this context, is not a luxury. It is often the only thing that gets to the root." },
    ],
  },
  'breathing-and-the-nervous-system': {
    title: 'Why Breathing Actually Works: The Science of Your Nervous System',
    date: 'January 22, 2025', readTime: '8 min read', category: 'Wellness', accent: '#C9943A',
    image: 'https://images.pexels.com/photos/3560044/pexels-photo-3560044.jpeg?auto=compress&cs=tinysrgb&w=1200',
    intro: 'The vagus nerve, heart rate variability, and the parasympathetic system — here\'s the real neuroscience behind why a few deep breaths can genuinely shift your state.',
    sections: [
      { heading: 'The vagus nerve', body: 'The vagus nerve is the longest cranial nerve in the body, running from your brainstem all the way to your abdomen. It acts as a two-way communication highway between your brain and your organs — and crucially, it is the primary driver of the parasympathetic nervous system, which governs the "rest and digest" state that counteracts stress.' },
      { heading: 'Why the exhale matters most', body: 'When you exhale slowly, you activate the parasympathetic branch of the nervous system via the vagus nerve. Your heart rate slows. Cortisol drops. The amygdala, which drives threat responses, quiets down. This is why techniques like 4-7-8 breathing, which emphasise a long exhale, are so effective — they are literally braking the stress response at a physiological level.' },
      { heading: 'Heart rate variability', body: 'Heart rate variability (HRV) — the tiny fluctuations in time between heartbeats — is one of the best markers of nervous system health. Slow, rhythmic breathing increases HRV, which is associated with reduced anxiety, better emotional regulation, and improved cognitive function.' },
      { heading: 'How to use this', body: 'You don\'t need to understand the neuroscience to benefit. But knowing that breathing is directly wired to your autonomic nervous system — not just "relaxing" but actually regulatory — can make the practice feel worth your time. Three minutes of slow, deliberate breathing is enough to shift your state measurably.' },
    ],
  },
  'first-therapy-session': {
    title: 'What to Expect in Your First Therapy Session',
    date: 'January 8, 2025', readTime: '4 min read', category: 'Getting Started', accent: '#C4714A',
    image: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=1200',
    intro: "The first session is often the scariest. Here's an honest, practical look at what usually happens — and why you don't need to have anything figured out before you walk in.",
    sections: [
      { heading: "It's mostly a conversation", body: "The first session is not about diving into your deepest wounds. It's an intake — a chance for us to get to know each other, for you to share what brought you in, and for me to ask questions that help me understand your situation. You set the pace. You don't have to share anything you're not ready for." },
      { heading: 'What I might ask', body: "I'll ask about what's been happening recently, a bit of your history, your relationships, your work, and what you're hoping therapy will help with. There are no right or wrong answers. Many people come in without a clear sense of what they want — that's completely okay." },
      { heading: "You'll probably feel relieved", body: "Most people leave the first session feeling lighter than they expected. Not because everything is fixed, but because they've taken a step that felt impossible. The act of saying something out loud, to someone who is genuinely listening, has its own kind of power." },
      { heading: 'Next steps', body: "At the end of the session, we'll talk about whether we're a good fit and what working together might look like. There's no pressure to commit on the spot. Take your time." },
    ],
  },
  'perfectionism-as-protection': {
    title: "Perfectionism as Protection: Why Your Inner Critic Isn't the Enemy",
    date: 'December 15, 2024', readTime: '6 min read', category: 'Burnout', accent: '#D4907A',
    image: 'https://images.pexels.com/photos/3771836/pexels-photo-3771836.jpeg?auto=compress&cs=tinysrgb&w=1200',
    intro: "The voice that says 'not good enough' didn't appear from nowhere. Understanding where perfectionism comes from is the first step toward changing your relationship with it.",
    sections: [
      { heading: 'Where perfectionism comes from', body: "Perfectionism often develops as a response to an environment where love, approval, or safety felt conditional. If getting things right meant avoiding criticism, or if achievement was the primary way to feel valued, the nervous system learns: being perfect keeps me safe. The inner critic is not your enemy. It was once your protector." },
      { heading: 'The cost of carrying it', body: "The problem is that the strategy is exhausting, and it doesn't actually work. Perfectionism doesn't protect us from failure — it just makes the fear of failure louder. It keeps us from finishing things, trying things, resting, and feeling good about what we've already done." },
      { heading: 'Meeting it with curiosity', body: "Instead of trying to silence your inner critic, try getting curious about it. What is it afraid of? What does it believe will happen if you stop striving? These questions can unlock the emotional logic underneath, which is always more vulnerable and human than the critic sounds." },
      { heading: 'What changes in therapy', body: "In therapy, we don't try to eliminate the inner critic. We try to update it — to help it understand that you are safe enough now, that your worth is not contingent on your output, and that rest is not failure. This takes time, and it is some of the most meaningful work I do." },
    ],
  },
};

const fallbackPost = {
  title: 'Post Not Found', date: '', readTime: '', category: '', accent: '#C4714A',
  image: 'https://images.pexels.com/photos/3560044/pexels-photo-3560044.jpeg?auto=compress&cs=tinysrgb&w=1200',
  intro: "This article hasn't been written yet — or the link might be broken.", sections: [],
};

export default function BlogPostPage() {
  const params  = useParams();
  const slug    = params?.slug as string;
  const post    = posts[slug] || fallbackPost;

  return (
    <main>
      {/* Hero */}
      <section className="relative pt-32 pb-0 overflow-hidden" style={{ background: '#3E2723' }}>
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, rgba(42,26,18,0.9), rgba(42,26,18,0.7))' }} />
        <div className="absolute inset-0">
          <img src={post.image} alt="" aria-hidden className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="container mx-auto px-4 relative z-10 max-w-3xl pb-16">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <Link href="/blog"
              className="inline-flex items-center gap-2 text-xs font-body mb-8 transition-opacity hover:opacity-70"
              style={{ color: '#E8A882' }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              Back to Journal
            </Link>
            <span className="inline-block text-xs font-body font-medium px-3 py-1 rounded-full mb-4"
              style={{ background: post.accent + '33', color: post.accent }}>
              {post.category}
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-light leading-tight mb-4"
              style={{ color: '#FDF8F0' }}>
              {post.title}
            </h1>
            <div className="flex items-center gap-4 flex-wrap">
              <span className="font-body text-xs" style={{ color: '#C9B89F' }}>{post.date}</span>
              {post.readTime && <>
                <span style={{ color: '#6B5040' }}>·</span>
                <span className="font-body text-xs" style={{ color: '#C9B89F' }}>{post.readTime}</span>
              </>}
              <span style={{ color: '#6B5040' }}>·</span>
              <span className="font-body text-xs" style={{ color: '#C9B89F' }}>Dr. Maya Reynolds, PsyD</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article body */}
      <section className="py-16" style={{ background: '#F7F0E3' }}>
        <div className="container mx-auto px-4 max-w-3xl">
          {/* Lead image */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="rounded-3xl overflow-hidden mb-12 -mt-8 relative z-10"
            style={{ boxShadow: '0 20px 60px rgba(62,39,35,0.15)' }}>
            <img src={post.image} alt={post.title} className="w-full h-64 md:h-80 object-cover" />
          </motion.div>

          {/* Intro */}
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="font-display text-xl md:text-2xl font-light italic leading-relaxed mb-10"
            style={{ color: '#2A1A12', borderLeft: `3px solid ${post.accent}`, paddingLeft: '1.5rem' }}>
            {post.intro}
          </motion.p>

          {/* Sections */}
          <div className="space-y-10">
            {post.sections.map((section, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }} transition={{ delay: i * 0.07 }}>
                <h2 className="font-display text-2xl font-light mb-4" style={{ color: '#2A1A12' }}>
                  {section.heading}
                </h2>
                <p className="font-body text-base leading-relaxed" style={{ color: '#6B5040' }}>
                  {section.body}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Author bio */}
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="mt-16 rounded-3xl p-8 flex gap-6 items-start"
            style={{ background: '#FDFAF5', border: '1px solid #EDE0C8' }}>
            <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0"
              style={{ background: '#EDE0C8' }}>
              <div className="w-full h-full flex items-center justify-center font-display text-xl" style={{ color: '#C4714A' }}>
                M
              </div>
            </div>
            <div>
              <p className="font-body font-medium text-sm mb-1" style={{ color: '#2A1A12' }}>Dr. Maya Reynolds, PsyD</p>
              <p className="font-body text-xs leading-relaxed" style={{ color: '#6B5040' }}>
                Licensed clinical psychologist in Santa Monica, CA. Specialising in anxiety, trauma, and burnout.
                Writing for people who are curious about their minds and tired of being told to "just relax."
              </p>
              <Link href="/about">
                <span className="text-xs font-body font-medium mt-2 inline-block transition-opacity hover:opacity-70"
                  style={{ color: post.accent }}>
                  Read my full story →
                </span>
              </Link>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="mt-10 rounded-3xl p-8 text-center"
            style={{ background: '#3E2723', border: '1px solid rgba(237,192,155,0.15)' }}>
            <p className="font-display text-xl font-light italic mb-3" style={{ color: '#FDF8F0' }}>
              Ready to talk to someone?
            </p>
            <p className="font-body text-sm mb-6" style={{ color: '#C9B89F' }}>
              A free 15-minute consultation is a low-pressure way to see if we're a good fit.
            </p>
            <Link href="/intake">
              <button className="btn-primary"><span>Book a free consultation</span></button>
            </Link>
          </motion.div>

          {/* Back link */}
          <div className="mt-10 text-center">
            <Link href="/blog"
              className="inline-flex items-center gap-2 font-body text-sm transition-opacity hover:opacity-70"
              style={{ color: '#6B5040' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              Back to the Journal
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}