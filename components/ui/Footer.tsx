/* components/ui/Footer.tsx */
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative py-16" style={{ background: '#2A1A12' }}>
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-3 gap-12 mb-12">

          <div>
            <h3 className="font-display text-2xl font-light mb-1" style={{ color: '#FDF8F0' }}>Dr. Maya Reynolds</h3>
            <span className="block text-sm font-body mb-4" style={{ color: '#E8A882' }}>PsyD · heal · held · heard</span>
            <p className="font-body text-sm leading-relaxed mb-2" style={{ color: '#C9B89F' }}>Licensed Clinical Psychologist</p>
            <p className="font-body text-sm" style={{ color: '#C9B89F' }}>123 Serenity Street<br />Santa Monica, CA 90401</p>
            <div className="mt-4 space-y-1">
              <p className="font-body text-sm">
                <a href="mailto:maya@drmayatherapy.com" className="hover:opacity-80 transition-opacity" style={{ color: '#C9B89F' }}>
                  maya@drmayatherapy.com
                </a>
              </p>
              <p className="font-body text-sm">
                <a href="tel:5551234567" className="hover:opacity-80 transition-opacity" style={{ color: '#C9B89F' }}>
                  (555) 123-4567
                </a>
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-body font-medium text-sm uppercase tracking-widest mb-4" style={{ color: '#E8A882' }}>Office Hours</h4>
            <p className="font-body text-sm mb-1" style={{ color: '#C9B89F' }}>Monday – Friday</p>
            <p className="font-body text-sm" style={{ color: '#C9B89F' }}>10am – 6pm</p>
            <p className="font-body text-xs mt-4" style={{ color: '#6B5040' }}>Telehealth sessions available across California</p>
          </div>

          <div>
            <h4 className="font-body font-medium text-sm uppercase tracking-widest mb-4" style={{ color: '#E8A882' }}>Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { href: '/', label: 'Home' },
                { href: '/how-it-works', label: 'How It Works' },
                { href: '/specialties/anxiety', label: 'Specialties' },
                { href: '/about', label: 'About Dr. Reynolds' },
                { href: '/faqs', label: 'FAQs' },
                { href: '/breathe', label: 'Breathing Tool' },
                { href: '/echo', label: 'Voice Journal' },
                { href: '/quiz', label: 'Wellness Quiz' },
                { href: '/sanctuary-room', label: 'Sanctuary Space' },
                { href: '/blog', label: 'Blog' },
                { href: '/intake', label: 'Book Consultation' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="font-body text-sm hover:opacity-80 transition-opacity" style={{ color: '#C9B89F' }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderTop: '1px solid rgba(201,184,159,0.15)' }}>
          <p className="font-body text-xs" style={{ color: '#6B5040' }}>
            © {new Date().getFullYear()} Dr. Maya Reynolds, PsyD. All rights reserved.
          </p>
          <div className="flex gap-6">
            {[
              { href: '/privacy', label: 'Privacy Policy' },
              { href: '/terms', label: 'Terms' },
              { href: '/disclaimer', label: 'Disclaimer' },
            ].map(l => (
              <Link key={l.href} href={l.href}
                className="font-body text-xs hover:opacity-80 transition-opacity" style={{ color: '#6B5040' }}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}