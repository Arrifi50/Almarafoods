import type { Metadata } from 'next';
import { ProductPage } from '@/components/pages/product-page';

export const metadata: Metadata = {
  title: 'ALMARAFOODS',
};

export default function Page() {
  return <ProductPage locale="fr" category="tapenades" />;
}
