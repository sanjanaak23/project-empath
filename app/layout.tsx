/* app/layout.tsx
 * Root layout — MUST be a server component in Next.js App Router.
 * Do NOT add 'use client' here. Page transition animation lives in
 * AnimationWrapper (a separate client component).
 */
import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import AnimationWrapper from '@/components/layout/AnimationWrapper';

export const metadata: Metadata = {
  title: 'Heal · Held · Heard | Dr. Maya Reynolds, PsyD',
  description:
    'A safe space to feel truly held, heard, and healed. Licensed clinical psychology in Santa Monica, CA — anxiety, trauma, burnout.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <AnimationWrapper>{children}</AnimationWrapper>
      </body>
    </html>
  );
}