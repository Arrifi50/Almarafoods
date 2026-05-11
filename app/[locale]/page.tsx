import type { Metadata } from 'next';
import { HomePage } from '@/components/pages/home-page';
import type { Locale } from '@/types';

export const metadata: Metadata = {
  title: 'ALMARAFOODS',
};

type PageProps = {
  params: { locale: Locale };
};

export default function Page({ params }: PageProps) {
  return <HomePage locale={params.locale} />;
}
