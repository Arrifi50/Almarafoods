import { ContactSection } from '@/components/sections/contact-section';
import type { Locale } from '@/types';

type ContactPageProps = {
  locale: Locale;
};

export function ContactPage({ locale }: ContactPageProps) {
  return <ContactSection locale={locale} />;
}
