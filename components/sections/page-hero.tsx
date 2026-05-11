import Link from 'next/link';
import { pick } from '@/data/site-content';
import { localizePath } from '@/lib/utils';
import type { Locale } from '@/types';

type PageHeroProps = {
  locale: Locale;
  titleFr: string;
  titleNl: string;
  textFr: string;
  textNl: string;
};

export function PageHero({ locale, titleFr, titleNl, textFr, textNl }: PageHeroProps) {
  return (
    <div className="page-hero">
      <div className="page-hero-inner">
        <div className="breadcrumb">
          <Link href={localizePath(locale, '/')} className="text-gold hover:text-green-dark">
            {locale === 'nl' ? 'Home' : 'Accueil'}
          </Link>
          <span>›</span>
          <span>{pick(locale, titleFr, titleNl)}</span>
        </div>
        <h2>
          {pick(locale, titleFr, titleNl)}
        </h2>
        <p>{pick(locale, textFr, textNl)}</p>
      </div>
    </div>
  );
}
