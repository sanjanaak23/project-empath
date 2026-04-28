/* app/blog/page.tsx */
'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Footer from '@/components/ui/Footer';

const posts = [
  { slug: 'what-anxiety-actually-feels-like', title: "What Anxiety Actually Feels Like (And Why It's Not 'Just Stress')", excerpt: 'Anxiety is often minimised as overthinking or sensitivity. But in the body, it\'s a full-system alarm — and understanding that changes everything.', image: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=800', date: 'March 12, 2025', readTime: '5 min read', category: 'Anxiety', accent: '#C4714A' },
  { slug: 'emdr-explained', title: 'EMDR Explained: What Happens in Your Brain During Trauma Therapy', excerpt: 'Eye movements and trauma processing might sound unrelated — but the science behind EMDR is surprisingly elegant.', image: 'https://images.pexels.com/photos/4101143/pexels-photo-4101143.jpeg?auto=compress&cs=tinysrgb&w=800', date: 'February 28, 2025', readTime: '7 min read', category: 'Trauma', accent: '#8A9E80' },
  { slug: 'high-functioning-burnout', title: 'The High-Functioning Burnout Nobody Talks About', excerpt: "You're still meeting your deadlines. Still showing up. But inside, you're running on fumes.", image: 'https://images.pexels.com/photos/6765942/pexels-photo-6765942.jpeg?auto=compress&cs=tinysrgb&w=800', date: 'February 10, 2025', readTime: '6 min read', category: 'Burnout', accent: '#D4907A' },
  { slug: 'breathing-and-the-nervous-system', title: 'Why Breathing Actually Works: The Science of Your Nervous System', excerpt: 'The vagus nerve, heart rate variability, and the parasympathetic system — here\'s the real neuroscience behind why deep breaths genuinely shift your state.', image: 'https://images.pexels.com/photos/3560044/pexels-photo-3560044.jpeg?auto=compress&cs=tinysrgb&w=800', date: 'January 22, 2025', readTime: '8 min read', category: 'Wellness', accent: '#C9943A' },
  { slug: 'first-therapy-session', title: 'What to Expect in Your First Therapy Session', excerpt: "The first session is often the scariest. Here's an honest, practical look at what usually happens.", image: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=800', date: 'January 8, 2025', readTime: '4 min read', category: 'Getting Started', accent: '#C4714A' },
  { slug: 'perfectionism-as-protection', title: "Perfectionism as Protection: Why Your Inner Critic Isn't the Enemy", excerpt: "The voice that says 'not good enough' didn't appear from nowhere. Understanding where perfectionism comes from is the first step.", image: 'https://images.pexels.com/photos/3771836/pexels-photo-3771836.jpeg?auto=compress&cs=tinysrgb&w=800', date: 'December 15, 2024', readTime: '6 min read', category: 'Burnout', accent: '#D4907A' },
];

export default function BlogPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: '#3E2723' }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(62,39,35,0.97), rgba(42,26,18,0.9))' }} />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-xs font-body font-medium tracking-[0.18em] uppercase mb-4" style={{ color: '#E8A882' }}>
            Thoughts & insights
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            className="font-display text-5xl md:text-6xl font-light leading-tight mb-6" style={{ color: '#FDF8F0' }}>
            The <em className="italic" style={{ color: '#E8A882' }}>Journal</em>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="font-body text-base leading-relaxed" style={{ color: '#C9B89F' }}>
            Evidence-based insights on anxiety, trauma, burnout, and the quiet work of healing.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 w-full pointer-events-none">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 block">
            <path fill="#F7F0E3" d="M0,20 C480,60 960,0 1440,30 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* Posts grid */}
      <section className="relative py-16 overflow-hidden" style={{ background: '#F7F0E3' }}>
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Featured post */}
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }} className="mb-8 group rounded-3xl overflow-hidden"
            style={{ background: '#FDFAF5', border: '1px solid #EDE0C8' }}>
            <div className="grid md:grid-cols-2">
              <div className="relative h-64 md:h-auto overflow-hidden">
                <img src={posts[0].image} alt={posts[0].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-body font-medium px-3 py-1 rounded-full"
                    style={{ background: posts[0].accent + '22', color: posts[0].accent }}>{posts[0].category}</span>
                  <span className="text-xs font-body" style={{ color: '#6B5040' }}>{posts[0].readTime}</span>
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-light mb-4 leading-snug" style={{ color: '#2A1A12' }}>{posts[0].title}</h2>
                <p className="font-body text-sm leading-relaxed mb-6" style={{ color: '#6B5040' }}>{posts[0].excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="font-body text-xs" style={{ color: '#6B5040' }}>{posts[0].date}</span>
                  <Link href={`/blog/${posts[0].slug}`}>
                    <button className="flex items-center gap-2 text-sm font-body font-medium" style={{ color: posts[0].accent, background: 'none', border: 'none', cursor: 'pointer' }}>
                      Read more <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Rest */}
          <div className="grid md:grid-cols-2 gap-6">
            {posts.slice(1).map((post, i) => (
              <motion.article key={post.slug}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }} transition={{ delay: i * 0.08 }}
                className="group rounded-3xl overflow-hidden"
                style={{ background: '#FDFAF5', border: '1px solid #EDE0C8' }}>
                <div className="relative h-48 overflow-hidden">
                  <img src={post.image} alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute top-4 left-4 text-xs font-body font-medium px-3 py-1 rounded-full"
                    style={{ background: '#FDFAF5', color: post.accent }}>{post.category}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-body" style={{ color: '#6B5040' }}>{post.date}</span>
                    <span className="w-1 h-1 rounded-full" style={{ background: '#DFC9A5' }} />
                    <span className="text-xs font-body" style={{ color: '#6B5040' }}>{post.readTime}</span>
                  </div>
                  <h3 className="font-display text-xl font-light mb-3 leading-snug" style={{ color: '#2A1A12' }}>{post.title}</h3>
                  <p className="font-body text-sm leading-relaxed mb-5" style={{ color: '#6B5040' }}>{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`}>
                    <button className="flex items-center gap-2 text-xs font-body font-medium" style={{ color: post.accent, background: 'none', border: 'none', cursor: 'pointer' }}>
                      Read more <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </button>
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 text-center" style={{ background: '#2A1A12' }}>
        <div className="container mx-auto px-4 max-w-2xl">
          <p className="text-xs font-body font-medium tracking-widest uppercase mb-4" style={{ color: '#E8A882' }}>Stay connected</p>
          <h2 className="font-display text-3xl md:text-4xl font-light mb-4" style={{ color: '#FDF8F0' }}>Thoughts on healing, monthly.</h2>
          <p className="font-body text-sm mb-8" style={{ color: '#C9B89F' }}>No newsletters that feel like marketing. Just quiet, useful reflections.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-xl font-body text-sm outline-none"
              style={{ background: 'rgba(253,250,245,0.08)', border: '1px solid rgba(237,192,155,0.2)', color: '#FDF8F0' }} />
            <button className="btn-primary whitespace-nowrap"><span>Subscribe</span></button>
          </div>
          <p className="text-xs font-body mt-4" style={{ color: '#6B5040' }}>No spam. Unsubscribe anytime.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}