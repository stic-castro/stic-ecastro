import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ArrowUpRight, Facebook, Instagram, Music2, MessageCircle } from 'lucide-react';

export function Footer() {
  const t = useTranslations('footer');
  const locale = useLocale();
  const n = useTranslations('nav');
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-topline"><span>STIC / INDUSTRIAL SOLUTIONS</span><span>{locale === 'es' ? 'INGENIERÍA · FABRICACIÓN · TECNOLOGÍA' : 'ENGINEERING · MANUFACTURING · TECHNOLOGY'}</span></div>
        <div className="footer-grid">
          <div className="footer-brand">
            <Image src="/images/brand/stic-mark.webp" alt="STIC" width={240} height={104} />
            <p>{t('tagline')}</p>
            <a className="footer-contact-link" href="https://wa.me/59162642431" target="_blank" rel="noreferrer">Hablemos de tu proyecto <ArrowUpRight size={16} /></a>
          </div>
          <div className="footer-col"><h4>{t('links')}</h4><Link href="/nosotros">{n('about')}</Link><Link href="/servicios">{n('services')}</Link><Link href="/productos">{n('products')}</Link><Link href="/proyectos">{n('projects')}</Link><Link href="/coaprendizaje">{n('learning')}</Link></div>
          <div className="footer-col"><h4>{t('contact')}</h4><span>{t('location')}</span><a href="https://wa.me/59162642431" target="_blank" rel="noreferrer">WhatsApp: 62642431</a><Link href="/contacto">Solicitar cotización</Link></div>
          <div className="footer-col"><h4>{t('social')}</h4><div className="social-row"><a href="https://www.facebook.com/people/STIC/100085433059639/" aria-label="Facebook" target="_blank" rel="noreferrer"><Facebook size={17} /></a><a href="https://www.instagram.com/stic.ecastro/" aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram size={17} /></a><a href="https://www.tiktok.com/@stic_industries" aria-label="TikTok" target="_blank" rel="noreferrer"><Music2 size={17} /></a><a href="https://wa.me/59162642431" aria-label="WhatsApp" target="_blank" rel="noreferrer"><MessageCircle size={17} /></a></div></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} STIC. {t('rights')}</span><span>{t('location')}</span><Link href="/contacto">Contactar STIC <ArrowUpRight size={13} /></Link></div>
      </div>
    </footer>
  );
}
