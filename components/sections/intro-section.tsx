'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Icon } from '@/components/ui/icons';
import { introContent, pick, proofItems, proofStats } from '@/data/site-content';
import { localizePath } from '@/lib/utils';
import type { Locale } from '@/types';

type IntroSectionProps = {
  locale: Locale;
};

export function IntroSection({ locale }: IntroSectionProps) {
  const t = useTranslations('common');

  return (
    <section className="intro-strip">
      <div className="intro-strip-inner">
        <div className="intro-copy">
          <p className="section-label">
            {pick(locale, introContent.eyebrowFr, introContent.eyebrowNl)}
          </p>
          <h2>
            {pick(locale, introContent.titleFr, introContent.titleNl)}
          </h2>
          <p className="intro-lead">{pick(locale, introContent.textFr, introContent.textNl)}</p>
          <div className="intro-actions">
            <Link href={localizePath(locale, '/collections')} className="btn-primary">
              {pick(locale, 'Explorer la gamme', 'Assortiment bekijken')}
            </Link>
            <Link href={localizePath(locale, '/contact')} className="btn-outline">
              {t('orderTwoMin')}
            </Link>
          </div>
        </div>
        <div className="intro-proof-panel">
          <div className="intro-panel-head">
            <span>{pick(locale, 'Approvisionnement pro', 'Professionele levering')}</span>
            <strong>
              {pick(locale, 'Une offre lisible, premium et rapide à commander.', 'Een helder, premium aanbod dat snel te bestellen is.')}
            </strong>
          </div>
          <div className="intro-stats">
            {proofStats.map((stat) => (
              <div key={stat.labelFr} className="stat-item">
                <div className="stat-number">{stat.value}</div>
                <div className="stat-label">{pick(locale, stat.labelFr, stat.labelNl)}</div>
              </div>
            ))}
          </div>
          <div className="intro-checklist">
            {proofItems.map((item) => (
              <div key={item.titleFr} className="intro-check">
                <div className="intro-check-icon">
                  <Icon name={item.icon} />
                </div>
                <div>
                  <h3>{pick(locale, item.titleFr, item.titleNl)}</h3>
                  <p>{pick(locale, item.textFr, item.textNl)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
