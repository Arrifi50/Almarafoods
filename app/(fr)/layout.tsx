import type { Metadata } from 'next';
import { SiteShell } from '@/components/layout/site-shell';
import messages from '@/messages/fr.json';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'ALMARAFOODS',
  description: 'Fournisseur B2B de noix, fruits secs, olives, antipasti et spécialités méditerranéennes en Belgique.',
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
};

type Props = {
  children: React.ReactNode;
};

export default function FrenchLayout({ children }: Props) {
  return (
    <SiteShell locale="fr" messages={messages}>
      {children}
    </SiteShell>
  );
}
