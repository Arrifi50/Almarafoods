import type { Metadata } from 'next';
import { ContactPage } from '@/components/pages/contact-page';
import type { Locale } from '@/types';

export const metadata: Metadata = {
  title: 'ALMARAFOODS',
};

type PageProps = {
  params: { locale: Locale };
};

export default function Page({ params }: PageProps) {
  return <ContactPage locale={params.locale} />;
}
