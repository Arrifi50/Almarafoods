import type { Metadata } from 'next';
import { CollectionsPage } from '@/components/pages/collections-page';

export const metadata: Metadata = {
  title: 'ALMARAFOODS',
};

export default function Page() {
  return <CollectionsPage locale="fr" />;
}
