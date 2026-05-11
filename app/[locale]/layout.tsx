import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteShell } from '@/components/layout/site-shell';
import messages from '@/messages/nl.json';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'ALMARAFOODS',
  description: 'B2B-leverancier van noten, gedroogd fruit, olijven, antipasti en mediterrane specialiteiten in België.',
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
};

export function generateStaticParams() {
  return [{ locale: 'nl' }];
}

type Props = {
  children: React.ReactNode;
  params: { locale: string };
};

export default async function LocaleLayout({ children, params }: Props) {
  const locale = params.locale;

  if (locale !== 'nl') {
    notFound();
  }

  return <SiteShell locale={locale as 'fr' | 'nl'} messages={messages}>{children}</SiteShell>;
}
