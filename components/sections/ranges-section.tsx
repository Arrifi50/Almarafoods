'use client';

import Image from 'next/image';
import Link from 'next/link';
import { pick } from '@/data/site-content';
import { ranges } from '@/data/products';
import { localizePath } from '@/lib/utils';
import type { Locale } from '@/types';

type RangesSectionProps = {
  locale: Locale;
};

export function RangesSection({ locale }: RangesSectionProps) {
  return (
    <section className="section ranges-section">
      <div className="section-inner">
        <div className="section-header">
          <div>
            <p className="section-label">{pick(locale, 'Notre sélection', 'Onze selectie')}</p>
            <h2 className="section-title">
              {pick(locale, 'Nos gammes de produits', 'Onze productlijnen')}
            </h2>
          </div>
          <Link href={localizePath(locale, '/collections')} className="btn-ghost">
            {pick(locale, 'Voir tous les produits', 'Alle producten bekijken')}
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="category-grid">
          {ranges.map((range) => (
            <Link key={range.id} href={localizePath(locale, range.path)} className="cat-card">
              <div className="cat-card-img">
                <Image
                  src={range.image}
                  alt={pick(locale, range.titleFr, range.titleNl)}
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                />
              </div>
              <div className="cat-card-body">
                <h3>{pick(locale, range.titleFr, range.titleNl)}</h3>
                <p>{pick(locale, range.introFr, range.introNl)}</p>
                <span className="cat-link">
                  {pick(locale, 'Voir la gamme', 'Bekijk het assortiment')}
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
