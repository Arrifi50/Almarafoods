'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { Icon } from '@/components/ui/icons';
import { cn, whatsappHref } from '@/lib/utils';
import type { Locale } from '@/types';

export function FloatingActions() {
  const [showBackTop, setShowBackTop] = useState(false);
  const locale = useLocale() as Locale;
  const t = useTranslations('common');

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 460);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-label={locale === 'nl' ? 'Terug naar boven' : 'Retour en haut'}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={cn('back-to-top', showBackTop && 'is-visible')}
      >
        <Icon name="arrowUp" />
      </button>
      <Link
        href={whatsappHref(locale === 'nl' ? 'Hallo, ik wil graag bestellen bij Almarafoods.' : 'Bonjour, je souhaite commander chez Almarafoods.')}
        className="whatsapp-float"
        aria-label={t('whatsapp')}
        target="_blank"
      >
        <Icon name="whatsapp" />
      </Link>
    </>
  );
}
