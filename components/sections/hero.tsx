'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { heroContent, pick } from '@/data/site-content';
import { localizePath } from '@/lib/utils';
import type { Locale } from '@/types';

type HeroProps = {
  locale: Locale;
};

export function Hero({ locale }: HeroProps) {
  const t = useTranslations('common');

  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-eyebrow">
          {pick(locale, heroContent.eyebrowFr, heroContent.eyebrowNl)}
        </p>
        <h1>
          <HeroTitle locale={locale} />
        </h1>
        <p className="hero-sub">
          {pick(locale, heroContent.textFr, heroContent.textNl)}
        </p>
        <p className="hero-proof">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          {t('fastProof')}
        </p>
        <div className="hero-actions">
          <Link href={localizePath(locale, '/collections')} className="btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            {pick(locale, 'Découvrez nos produits', 'Ontdek onze producten')}
          </Link>
          <Link href={localizePath(locale, '/contact')} className="btn-outline">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            {t('orderTwoMin')}
          </Link>
        </div>
      </div>
    </section>
  );
}

function HeroTitle({ locale }: { locale: Locale }) {
  if (locale === 'nl') {
    return (
      <>
        Het beste van de Middellandse Zee voor <em>professionals</em>
      </>
    );
  }

  return (
    <>
      Le meilleur de la Méditerranée pour les <em>professionnels</em>
    </>
  );
}
