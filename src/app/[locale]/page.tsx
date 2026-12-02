import Image from 'next/image';
import { getTranslations, getLocale } from 'next-intl/server';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronRight,
  Factory, Gauge, Settings2, Wrench, Cog, MoveUpRight, MessageCircle,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { ContactForm } from '@/components/public/contact-form';
import { getPublishedServices } from '@/lib/content';
import { Reveal, HeroMotion } from '@/components/motion/reveal';

type Service = { title: string; body: string; image: string };

export default async function HomePage() {
  const t = await getTranslations();
  const locale = await getLocale();
  const dynamicServices = await getPublishedServices(locale);
  const fallbackServices = t.raw('services.items') as Service[];
  const services: Service[] = dynamicServices.length
    ? dynamicServices.map((item, i) => ({
        title: item.translations[0]?.title || 'STIC',
        body: item.translations[0]?.description || '',
        image: item.cover_image || fallbackServices[i % fallbackServices.length].image,
      }))
    : fallbackServices;
  const topics = t.raw('learning.topics') as string[];
  const clients = t.raw('trust.clients') as string[];
  const steps = t.raw('process.steps') as string[];
  const serviceIcons = [<Settings2 key="a" />, <Factory key="b" />, <Wrench key="c" />, <Cog key="d" />, <Gauge key="e" />];

  return (
    <>
      <section className="hero-premium">
        <Image className="hero-premium-image" src="/images/services/conveyor-automation-line.jpg" alt="Sistema transportador industrial desarrollado por STIC" fill priority sizes="100vw" />
        <div className="hero-premium-overlay" />
        <div className="hero-grid-lines" />
        <div className="container hero-premium-content">
          <HeroMotion className="hero-premium-copy">
            <span className="hero-kicker"><i /> {t('hero.eyebrow')}</span>
            <h1>{t('hero.title').split(' ').slice(0, -2).join(' ')} <em>{t('hero.title').split(' ').slice(-2).join(' ')}</em></h1>
            <p>{t('hero.body')}</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/contacto">{t('hero.primary')} <ArrowUpRight size={17} /></Link>
              <Link className="hero-text-link" href="/servicios">{t('hero.secondary')} <ArrowRight size={16} /></Link>
            </div>
          </HeroMotion>
          <HeroMotion className="hero-side-note">
            <span className="hero-side-index">01 <i /> 05</span>
            <div className="hero-side-rule" />
            <span>{t('hero.since')}</span>
          </HeroMotion>
        </div>
        <div className="container hero-bottomline">
          <span>STIC / BOLIVIA</span>
          <span className="hero-bottom-scroll"><ArrowDown size={14} /> {locale === 'es' ? 'DESLIZA PARA EXPLORAR' : 'SCROLL TO EXPLORE'}</span>
          <span>17°23′ S · 66°02′ W</span>
        </div>
      </section>

      <section className="intro-premium section">
        <div className="container intro-premium-grid">
          <Reveal className="intro-label"><span className="eyebrow">{t('intro.eyebrow')}</span><span className="vertical-index">01 / STIC</span></Reveal>
          <Reveal className="intro-statement" delay={0.08}>
            <h2>{t('intro.title')}</h2>
            <p>{t('intro.body')}</p>
            <Link className="text-link" href="/nosotros">{t('nav.about')} <MoveUpRight size={16} /></Link>
          </Reveal>
          <Reveal className="intro-stat" delay={0.16}>
            <div className="stat-large"><strong>2010</strong><span>{t('intro.stat1')}</span></div>
            <div className="stat-divider" />
            <div className="stat-large"><strong>05</strong><span>{locale === 'es' ? 'Líneas de capacidad' : 'Capability areas'}</span></div>
          </Reveal>
        </div>
      </section>

      <section className="capabilities-section section">
        <div className="container">
          <Reveal className="section-heading-row">
            <div><span className="eyebrow eyebrow-light">{t('services.eyebrow')}</span><h2>{t('services.title')}</h2></div>
            <p>{t('services.body')}</p>
          </Reveal>
          <div className="capability-grid">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={i * 0.07} className={`capability-card capability-card-${i + 1}`}>
                <Link href="/servicios" className="capability-card-link" aria-label={`${t('services.more')}: ${service.title}`}>
                  <Image src={service.image} alt={service.title} unoptimized fill sizes="(max-width: 760px) 100vw, 33vw" />
                  <div className="capability-shade" />
                  <div className="capability-top"><span>0{i + 1}</span><span className="capability-icon">{serviceIcons[i % serviceIcons.length]}</span></div>
                  <div className="capability-info"><span>{locale === 'es' ? 'CAPACIDAD STIC' : 'STIC CAPABILITY'}</span><h3>{service.title}</h3><p>{service.body}</p><b>{t('services.more')} <ArrowUpRight size={16} /></b></div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="section-link-row"><Link className="btn btn-outline-light" href="/servicios">{t('services.all')} <ArrowUpRight size={16} /></Link></div>
        </div>
      </section>

      <section className="product-premium section">
        <div className="container product-premium-grid">
          <Reveal className="product-premium-copy">
            <span className="eyebrow">{t('products.eyebrow')}</span>
            <span className="product-index">{locale === 'es' ? 'STIC / COMPONENTES AUTOMOTRICES' : 'STIC / AUTOMOTIVE COMPONENTS'}</span>
            <h2>{t('products.title')}</h2>
            <p>{t('products.body')}</p>
            <ul className="product-feature-list">
              {[t('products.material'), t('products.custom'), t('products.shipping')].map((item) => <li key={item}><Check size={16} />{item}</li>)}
            </ul>
            <p className="product-disclaimer">{t('products.note')}</p>
            <Link className="btn btn-dark" href="/productos">{t('products.cta')} <ArrowUpRight size={16} /></Link>
          </Reveal>
          <Reveal className="product-premium-visual" delay={0.12}>
            <div className="product-photo-main"><Image src="/images/products/spacer-adapters-steel.webp" alt="Adaptadores automotrices mecanizados en acero" fill sizes="(max-width: 760px) 100vw, 48vw" /></div>
            <div className="product-photo-secondary"><Image src="/images/products/spacer-adapters-machined.jpg" alt="Detalle de separadores mecanizados" fill sizes="(max-width: 760px) 50vw, 22vw" /></div>
            <div className="product-photo-tertiary"><Image src="/images/products/spacer-black-jeep-installation.webp" alt="Separador instalado en vehículo" fill sizes="(max-width: 760px) 50vw, 22vw" /></div>
            <div className="product-spec-card"><span>STIC / 02</span><strong>{locale === 'es' ? <>INGENIERÍA<br />DE PRECISIÓN</> : <>PRECISION<br />ENGINEERED</>}</strong><i>{locale === 'es' ? 'ACERO · ALUMINIO' : 'STEEL · ALUMINUM'}</i></div>
          </Reveal>
        </div>
      </section>

      <section className="trust-premium">
        <div className="container trust-premium-inner">
          <Reveal><span className="eyebrow">{t('trust.eyebrow')}</span><h2>{t('trust.title')}</h2><p>{t('trust.body')}</p></Reveal>
          <Reveal className="client-marquee" delay={0.1}>{clients.map((client, i) => <span key={client}><i>0{i + 1}</i>{client}</span>)}</Reveal>
        </div>
      </section>

      <section className="learning-premium section">
        <div className="container learning-premium-grid">
          <Reveal className="learning-premium-image">
            <Image src="/images/workshop/industrial-installation-team.webp" alt="Participantes y equipo técnico en un entorno industrial" fill sizes="(max-width: 760px) 100vw, 50vw" />
            <div className="learning-image-caption"><span>{locale === 'es' ? 'STIC / PERSONAS Y CAPACIDADES' : 'STIC / PEOPLE & SKILLS'}</span><strong>{locale === 'es' ? <>COAPRENDIZAJE<br />TÉCNICO</> : <>TECHNICAL<br />CO-LEARNING</>}</strong></div>
          </Reveal>
          <Reveal className="learning-premium-copy" delay={0.12}>
            <span className="eyebrow">{t('learning.eyebrow')}</span>
            <h2>{t('learning.title')}</h2>
            <p>{t('learning.body')}</p>
            <div className="learning-topic-list">{topics.map((topic, i) => <div key={topic}><span>0{i + 1}</span>{topic}<ChevronRight size={15} /></div>)}</div>
            <p className="learning-note">{t('learning.note')}</p>
            <div className="hero-actions"><Link className="btn btn-primary" href="/coaprendizaje">{t('learning.cta')} <ArrowUpRight size={16} /></Link><Link className="text-link" href="/contacto">{t('learning.join')} <ArrowUpRight size={16} /></Link></div>
          </Reveal>
        </div>
      </section>

      <section className="recognition-section">
        <div className="recognition-grid-mark" />
        <div className="container recognition-inner">
          <Reveal className="recognition-copy"><span className="eyebrow eyebrow-light">{t('award.eyebrow')} / 2026</span><h2>{t('award.title')}</h2><p>{t('award.body')}</p></Reveal>
          <Reveal className="recognition-seal" delay={0.15}><span>SUPERSTAR</span><strong>2026</strong><i>TRIPLE IMPACTO</i></Reveal>
        </div>
      </section>

      <section className="process-premium section">
        <div className="container">
          <Reveal className="section-heading-row process-heading"><div><span className="eyebrow">{t('process.eyebrow')}</span><h2>{t('process.title')}</h2></div><span className="vertical-index">{locale === 'es' ? '04 / PROCESO' : '04 / PROCESS'}</span></Reveal>
          <div className="process-premium-grid">{steps.map((step, i) => <Reveal className="process-premium-item" key={step} delay={i * 0.07}><span>0{i + 1}</span><div className="process-dot" /><h3>{step}</h3></Reveal>)}</div>
        </div>
      </section>

      <section className="contact-premium section">
        <div className="container contact-premium-top"><Reveal><span className="eyebrow eyebrow-light">{t('contact.eyebrow')}</span><h2>{t('contact.title')}</h2><p>{t('contact.body')}</p></Reveal><Reveal className="contact-direct" delay={0.12}><a href="https://wa.me/59162642431" target="_blank" rel="noreferrer"><MessageCircle size={19} /> WhatsApp · 62642431 <ArrowUpRight size={17} /></a><span><Factory size={18} /> Sacaba, Cochabamba, Bolivia</span></Reveal></div>
        <div className="container contact-form-wrap"><ContactForm /></div>
      </section>
    </>
  );
}
