'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Icon } from '@/components/ui/icons';
import { featureDetails, pick } from '@/data/site-content';
import { localizePath } from '@/lib/utils';
import type { Locale, ProductCategory } from '@/types';

type ProductFeatureProps = {
  locale: Locale;
  category: ProductCategory;
};

export function ProductFeature({ locale, category }: ProductFeatureProps) {
  const feature = featureDetails[category];
  const t = useTranslations('common');

  return (
    <section id={feature.id} className="product-detail-section product-detail-anchor">
      <div className="product-detail-shell">
        <div className="product-detail-media">
          <Image
            src={feature.image}
            alt={pick(locale, feature.titleFr, feature.titleNl)}
            width={860}
            height={760}
          />
          <span className="product-detail-badge">
            {pick(locale, category === 'fruits' ? 'Fiche produit' : feature.titleFr.split(' ')[0], category === 'fruits' ? 'Productfiche' : feature.titleNl.split(' ')[0])}
          </span>
        </div>
        <div className="product-detail-copy">
          <p className="section-label">{pick(locale, feature.kickerFr, feature.kickerNl)}</p>
          <h2>
            {pick(locale, feature.titleFr, feature.titleNl)}
          </h2>
          <p className="product-detail-lead">{pick(locale, feature.textFr, feature.textNl)}</p>
          <div className="product-detail-panel">
            {feature.cards.map((card) => (
              <div key={card.labelFr} className="detail-stat">
                <div className="detail-stat-label">
                  {pick(locale, card.labelFr, card.labelNl)}
                </div>
                <div className="detail-stat-value">{pick(locale, card.textFr, card.textNl)}</div>
              </div>
            ))}
          </div>
          <div className="product-detail-list">
            {(locale === 'nl' ? feature.bulletsNl : feature.bulletsFr).map((bullet) => (
              <div key={bullet}>{bullet}</div>
            ))}
          </div>
          <div className="product-detail-actions">
            <Link href={localizePath(locale, '/contact')} className="btn-primary">
              {t('orderTwoMin')}
            </Link>
            <Link href={`#${category === 'fruits' ? 'fruits-secs' : category === 'olives' ? 'olives-antipasti' : 'tapenades-cremes'}`} className="btn-outline">
              <Icon name="chevronDown" />
              {t('backToRange')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
