'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Icon } from '@/components/ui/icons';
import { pick } from '@/data/site-content';
import { localizePath, whatsappHref } from '@/lib/utils';
import type { Locale, ProductCategory } from '@/types';

const copy: Record<ProductCategory, { titleFr: string; titleNl: string; textFr: string; textNl: string }> = {
  fruits: {
    titleFr: 'Intéressé par notre gamme Noix & Fruits secs ?',
    titleNl: 'Interesse in ons notenassortiment?',
    textFr: 'Nous offrons les meilleurs prix ! Contactez-nous pour découvrir les prix et les formats.',
    textNl: 'Wij bieden de beste prijzen! Contacteer ons om de prijzen en formaten te ontdekken.',
  },
  olives: {
    titleFr: 'Intéressé par nos Olives & Antipasti ?',
    titleNl: 'Interesse in onze Olijven & Antipasti?',
    textFr: 'Nous offrons les meilleurs prix ! Contactez-nous pour découvrir les prix et les formats.',
    textNl: 'Wij bieden de beste prijzen! Contacteer ons om de prijzen en formaten te ontdekken.',
  },
  tapenades: {
    titleFr: 'Intéressé par nos Tapenades & Crèmes ?',
    titleNl: 'Interesse in onze Tapenades & Crèmes?',
    textFr: 'Nous offrons les meilleurs prix ! Contactez-nous pour découvrir les prix et les formats.',
    textNl: 'Wij bieden de beste prijzen! Contacteer ons om de prijzen en formaten te ontdekken.',
  },
};

type QuoteCtaProps = {
  locale: Locale;
  category: ProductCategory;
};

export function QuoteCta({ locale, category }: QuoteCtaProps) {
  const t = useTranslations('common');
  const item = copy[category];

  return (
    <div className="quote-cta">
      <div className="quote-cta-text">
        <h3>{pick(locale, item.titleFr, item.titleNl)}</h3>
        <p>{pick(locale, item.textFr, item.textNl)}</p>
        <p className="quote-cta-proof">
          <Icon name="clock" />
          {t('fastProof')}
        </p>
      </div>
      <div className="quote-cta-actions">
        <Link href={localizePath(locale, '/contact')} className="btn-primary">
          {t('orderTwoMin')}
        </Link>
        <Link
          href={whatsappHref(pick(locale, 'Bonjour, je souhaite commander chez Almarafoods.', 'Hallo, ik wil graag bestellen bij Almarafoods.'))}
          className="btn-outline"
          target="_blank"
        >
          <Icon name="whatsapp" />
          {t('whatsapp')}
        </Link>
      </div>
    </div>
  );
}
