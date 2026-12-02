import type { ReactNode } from 'react';
import { Header } from './header';
import { Footer } from './footer';
import { WhatsAppFloat } from './whatsapp-float';
import { PageTransition } from '@/components/motion/page-transition';
import { ScrollProgress } from '@/components/motion/scroll-progress';

export function SiteShell({ children }: { children: ReactNode }) {
  return <><ScrollProgress /><Header /><PageTransition>{children}</PageTransition><Footer /><WhatsAppFloat /></>;
}
