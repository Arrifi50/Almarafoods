import Image from 'next/image';
import Link from 'next/link';
import { pick } from '@/data/site-content';
import { ranges } from '@/data/products';
import { localizePath } from '@/lib/utils';
import type { Locale } from '@/types';

type CollectionsPageProps = {
  locale: Locale;
};

export function CollectionsPage({ locale }: CollectionsPageProps) {
  return (
    <main className="collections-page">
      <section className="collections-hero">
        <div className="collections-hero-inner">
          <p className="section-label">{pick(locale, 'Collections', 'Collecties')}</p>
          <h1>{pick(locale, 'Choisissez votre gamme', 'Kies uw assortiment')}</h1>
          <p>
            {pick(
              locale,
              'Retrouvez rapidement nos trois familles de produits. Chaque collection vous mène vers les produits, les meilleurs prix et les options de commande rapide.',
              'Bekijk snel onze drie productfamilies. Elke collectie leidt naar producten, de beste prijzen en snelle bestelopties.',
            )}
          </p>
        </div>
      </section>

      <section className="collections-section">
        <div className="collections-grid">
          {ranges.map((range) => (
            <Link key={range.id} href={localizePath(locale, range.path)} className="collection-card">
              <div className="collection-card-image">
                <Image
                  src={range.image}
                  alt={pick(locale, range.titleFr, range.titleNl)}
                  fill
                  sizes="(min-width: 1024px) 31vw, 100vw"
                />
              </div>
              <div className="collection-card-footer">
                <span>{pick(locale, range.titleFr, range.titleNl)}</span>
                <span aria-hidden="true">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
