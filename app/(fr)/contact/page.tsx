import type { Metadata } from 'next';
import { ContactPage } from '@/components/pages/contact-page';

export const metadata: Metadata = {
  title: 'ALMARAFOODS',
};

export default function Page() {
  return <ContactPage locale="fr" />;
}
