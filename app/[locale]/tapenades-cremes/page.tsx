import type { Metadata } from 'next';
import { ProductPage } from '@/components/pages/product-page';
import type { Locale } from '@/types';

export const metadata: Metadata = {
  title: 'ALMARAFOODS',
};

type PageProps = {
  params: { locale: Locale };
};

export default function Page({ params }: PageProps) {
  return <ProductPage locale={params.locale} category="tapenades" />;
}
