import type { Metadata } from 'next';
import { CollectionsPage } from '@/components/pages/collections-page';
import type { Locale } from '@/types';

export const metadata: Metadata = {
  title: 'ALMARAFOODS',
};

type PageProps = {
  params: { locale: Locale };
};

export default function Page({ params }: PageProps) {
  return <CollectionsPage locale={params.locale} />;
}
