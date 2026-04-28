/* components/layout/Header.tsx */
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/specialties/anxiety', label: 'Specialties' },
  { href: '/about', label: 'About' },
  { href: '/faqs', label: 'FAQs' },
  { href: '/blog', label: 'Blog' },
  { href: '/echo', label: 'The Echo' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <header
      className="fixed top-0 w-full z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(253,250,245,0.97)' : 'rgba(253,250,245,0.85)',
        backdropFilter: 'blur(16px)',
        borderBottom: scrolled ? '1px solid #EDE0C8' : '1px solid transparent',
        boxShadow: scrolled ? '0 2px 20px rgba(62,39,35,0.08)' : 'none',
      }}
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between max-w-7xl">

        {/* Logo */}
        <Link href="/" className="group flex flex-col leading-tight">
          <span className="font-display text-lg font-light tracking-tight" style={{ color: '#2A1A12' }}>
            Dr. Maya Reynolds
          </span>
          <span className="font-body text-[10px] tracking-[0.15em] uppercase" style={{ color: '#C4714A' }}>
            heal · held · heard
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map(link => {
            const isActive = pathname === link.href || pathname?.startsWith(link.href + '/');
            return (
              <Link key={link.href} href={link.href}
                className="relative font-body text-sm transition-colors duration-200 group py-1"
                style={{ color: isActive ? '#C4714A' : '#6B5040' }}>
                {link.label}
                <span className="absolute bottom-0 left-0 h-px bg-terracotta rounded-full transition-all duration-300"
                  style={{ width: isActive ? '100%' : '0%', background: '#C4714A' }} />
                <span className="absolute bottom-0 left-0 h-px rounded-full transition-all duration-300 group-hover:w-full"
                  style={{ width: '0%', background: '#C4714A' }} />
              </Link>
            );
          })}
          <Link href="/intake">
            <button className="btn-primary" style={{ padding: '10px 22px', fontSize: '13px' }}>
              <span>Book Consultation</span>
            </button>
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button onClick={() => setMobileOpen(o => !o)}
          className="md:hidden flex flex-col gap-1.5 p-2" aria-label="Toggle menu">
          <motion.span animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 8 : 0 }}
            className="block w-6 h-0.5" style={{ background: '#2A1A12', transition: 'background 0.2s' }} />
          <motion.span animate={{ opacity: mobileOpen ? 0 : 1 }}
            className="block w-6 h-0.5" style={{ background: '#2A1A12' }} />
          <motion.span animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -8 : 0 }}
            className="block w-6 h-0.5" style={{ background: '#2A1A12', transition: 'background 0.2s' }} />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }}
            className="overflow-hidden md:hidden"
            style={{ background: '#FDFAF5', borderTop: '1px solid #EDE0C8' }}>
            <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link, i) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div key={link.href}
                    initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}>
                    <Link href={link.href}
                      className="block py-3 px-4 rounded-xl font-body text-sm transition-all"
                      style={{ color: isActive ? '#C4714A' : '#6B5040', background: isActive ? 'rgba(196,113,74,0.08)' : 'transparent' }}>
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
              <div className="mt-2 pt-3" style={{ borderTop: '1px solid #EDE0C8' }}>
                <Link href="/intake">
                  <button className="btn-primary w-full justify-center">
                    <span>Book Consultation</span>
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}