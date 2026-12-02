'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { LanguageSwitch } from './language-switch';
import { ThemeToggle } from './theme-toggle';

export function Header() {
  const t = useTranslations('nav');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  const items = [
    ['/', t('home')],
    ['/nosotros', t('about')],
    ['/servicios', t('services')],
    ['/productos', t('products')],
    ['/proyectos', t('projects')],
    ['/coaprendizaje', t('learning')],
    ['/contacto', t('contact')],
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="STIC home">
          <Image src="/images/brand/stic-mark.webp" alt="STIC" width={240} height={104} priority />
        </Link>
        <nav className={`nav ${open ? 'open' : ''}`} aria-label="Main navigation">
          {items.map(([href, label]) => (
            <Link key={href} href={href} className={path === href ? 'active' : ''} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link href="/contacto" className="mobile-quote">{t('quote')} <ArrowUpRight size={16} /></Link>
        </nav>
        <div className="header-actions">
          <LanguageSwitch />
          <ThemeToggle />
          <Link href="/contacto" className="header-quote">{t('quote')} <ArrowUpRight size={16} /></Link>
          <button className="icon-btn mobile-toggle" type="button" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
