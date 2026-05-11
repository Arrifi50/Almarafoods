'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { ContactForm } from '@/components/sections/contact-form';
import { Icon } from '@/components/ui/icons';
import { contactEmail, whatsappHref } from '@/lib/utils';
import type { Locale } from '@/types';

type ContactSectionProps = {
  locale: Locale;
};

export function ContactSection({ locale }: ContactSectionProps) {
  const t = useTranslations('contact');
  const common = useTranslations('common');
  const email = contactEmail();

  return (
    <section id="contact">
      <div className="contact-inner">
        <div className="contact-form-side">
          <p className="section-label">{t('eyebrow')}</p>
          <h2>{t('title')}</h2>
          <p>{t('intro')}</p>
          <div className="order-speed-note">
            <Icon name="clock" />
            {common('fastProof')}
          </div>
          <ContactForm />
        </div>
        <aside className="contact-info-side">
          <h3>
            {locale === 'nl' ? 'Onze gegevens' : 'Nos coordonnées'}
          </h3>
          <div className="contact-info-list">
            <div className="contact-info-item">
              <span className="contact-info-icon">
                <Icon name="mail" />
              </span>
              <span>
                <span className="contact-info-label">{locale === 'nl' ? 'Email' : 'Email'}</span>
                <span className="contact-info-value">
                  <a href={`mailto:${email}`}>{email}</a>
                </span>
              </span>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-icon">
                <Icon name="whatsapp" />
              </span>
              <span>
                <span className="contact-info-label">WhatsApp</span>
                <span className="contact-info-value">
                  <a href={whatsappHref()}>+32 493 41 90 43</a>
                </span>
                <Link href={whatsappHref()} target="_blank" className="btn-whatsapp-contact">
                  <Icon name="whatsapp" />
                  {common('whatsapp')}
                </Link>
              </span>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-icon">
                <Icon name="clock" />
              </span>
              <span>
                <span className="contact-info-label">{locale === 'nl' ? 'Openingsuren' : 'Horaires'}</span>
                <span className="contact-info-value">
                  {locale === 'nl' ? 'Ma - Vr : 9u00 - 18u00' : 'Lun - Ven : 9h00 - 18h00'}
                </span>
              </span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
