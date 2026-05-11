'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Icon } from '@/components/ui/icons';
import { navItems } from '@/data/site-content';
import { cn, localizePath, withoutLocale } from '@/lib/utils';
import type { Locale } from '@/types';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const tNav = useTranslations('nav');
  const tCommon = useTranslations('common');
  const currentPath = withoutLocale(pathname);
  const languageBase = currentPath === '/' ? '' : currentPath;

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <button className="hamburger" type="button" aria-label="Menu" onClick={() => setIsOpen(true)}>
            <span />
            <span />
            <span />
          </button>

          <Link href={localizePath(locale, '/')} className="logo" aria-label={tCommon('brand')}>
            <Image
              src="/images/brand/almara-logo-official.png"
              alt={tCommon('brand')}
              width={44}
              height={58}
              className="logo-official"
              priority
            />
            <div>
              <div className="logo-text">Almarafoods</div>
              <span className="logo-sub">{tCommon('wholesale')}</span>
            </div>
          </Link>

          <nav>
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={localizePath(locale, item.path)}
                className={cn(currentPath === item.path && 'active')}
              >
                {tNav(item.key)}
              </Link>
            ))}
          </nav>

          <div className="header-right">
            <div className="lang-switch">
              <Link className={cn('lang-btn', locale === 'fr' && 'active')} href={languageBase || '/'}>
                FR
              </Link>
              <span className="lang-divider">|</span>
              <Link className={cn('lang-btn', locale === 'nl' && 'active')} href={languageBase ? `/nl${languageBase}` : '/nl'}>
                NL
              </Link>
            </div>
            <Link href={localizePath(locale, '/contact')} className="btn-cta">
              <Icon name="mail" className="h-[14px] w-[14px]" />
              {tCommon('orderTwoMin')}
            </Link>
          </div>
        </div>
      </header>

      <div className={cn('mobile-menu', isOpen && 'open')} id="mobile-menu">
        <div className="mobile-menu-header">
          <div className="logo">
            <Image
              src="/images/brand/almara-logo-official.png"
              alt={tCommon('brand')}
              width={44}
              height={58}
              className="logo-official"
            />
            <div>
              <div className="logo-text">Almarafoods</div>
              <span className="logo-sub">{tCommon('wholesale')}</span>
            </div>
          </div>
          <button className="mobile-close" type="button" onClick={() => setIsOpen(false)}>
            &times;
          </button>
        </div>
        <nav>
          {navItems.map((item) => (
            <Link key={item.key} href={localizePath(locale, item.path)} onClick={() => setIsOpen(false)}>
              {tNav(item.key)}
            </Link>
          ))}
        </nav>
        <div className="mt-8 flex gap-3">
          <Link href={localizePath(locale, '/contact')} className="btn-primary flex-1 justify-center" onClick={() => setIsOpen(false)}>
            {tCommon('orderTwoMin')}
          </Link>
        </div>
      </div>
    </>
  );
}
