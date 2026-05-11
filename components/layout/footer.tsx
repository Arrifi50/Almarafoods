'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Icon } from '@/components/ui/icons';
import { navItems } from '@/data/site-content';
import { contactEmail, localizePath } from '@/lib/utils';
import type { Locale } from '@/types';

export function Footer() {
  const locale = useLocale() as Locale;
  const tNav = useTranslations('nav');
  const tCommon = useTranslations('common');
  const tFooter = useTranslations('footer');
  const email = contactEmail();

  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <p className="footer-brand-name">Almarafoods</p>
            <p className="footer-brand-sub">{tCommon('wholesale')}</p>
            <p className="footer-tagline">{tFooter('description')}</p>
          </div>
          <div className="footer-col">
            <h4>{tFooter('navigation')}</h4>
            <ul>
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link href={localizePath(locale, item.path)}>
                    {tNav(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>{tFooter('legal')}</h4>
            <ul>
              <li>{tFooter('privacy')}</li>
              <li>{tFooter('terms')}</li>
              <li>{tFooter('mentions')}</li>
              <li>{tFooter('cookies')}</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <div className="footer-contact-item">
              <Icon name="mail" />
              <a href={`mailto:${email}`}>{email}</a>
            </div>
            <div className="footer-contact-item">
              <Icon name="whatsapp" />
              <a href="https://wa.me/32493419043">+32 493 41 90 43</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copy">© {new Date().getFullYear()} Almarafoods. {tFooter('rights')}</p>
          <div className="footer-links">
            <a>{tFooter('privacy')}</a>
            <a>{tFooter('terms')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
