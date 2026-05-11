import Link from 'next/link';
import { pick } from '@/data/site-content';
import { localizePath } from '@/lib/utils';
import type { Locale } from '@/types';

type CtaBannerProps = {
  locale: Locale;
};

export function CtaBanner({ locale }: CtaBannerProps) {
  return (
    <section className="cta-banner">
      <div className="cta-banner-inner">
        <h2>{pick(locale, 'Prêt à commander en 2 min ?', 'Klaar om in 2 min te bestellen?')}</h2>
        <p>
          {pick(
            locale,
            'La majorité de nos clients commandent en moins de 2 minutes. Sélectionnez vos produits, indiquez vos quantités. Nous offrons les meilleurs prix ! Contactez-nous pour découvrir les prix et les formats.',
            'De meeste klanten bestellen in minder dan 2 minuten. Kies uw producten en geef hoeveelheden door. Wij bieden de beste prijzen! Contacteer ons om de prijzen en formaten te ontdekken.',
          )}
        </p>
        <Link href={localizePath(locale, '/contact')} className="btn-cta-white">
          {pick(locale, 'Préparer ma commande', 'Mijn bestelling voorbereiden')}
        </Link>
      </div>
    </section>
  );
}
