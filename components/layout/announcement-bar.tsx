import { pick } from '@/data/site-content';
import type { Locale } from '@/types';

type AnnouncementBarProps = {
  locale: Locale;
};

export function AnnouncementBar({ locale }: AnnouncementBarProps) {
  const items = [
    {
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
      label: pick(
        locale,
        'Fournisseur professionnel de noix, fruits secs, olives et antipasti',
        'Professionele leverancier van noten, gedroogd fruit, olijven en antipasti',
      ),
    },
    {
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="1" y="3" width="15" height="13" />
          <path d="M16 8h4l3 5v3h-7V8z" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      ),
      label: pick(locale, 'Livraison rapide en Belgique', 'Snelle levering in België'),
    },
    {
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 12V22H4V12" />
          <path d="M22 7H2v5h20V7z" />
          <path d="M12 22V7" />
          <path d="M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7z" />
          <path d="M12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z" />
        </svg>
      ),
      label: pick(
        locale,
        'La majorité de nos clients commandent en moins de 2 minutes',
        'De meeste klanten bestellen in minder dan 2 minuten',
      ),
    },
    {
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2v20" />
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7H14a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
      label: pick(
        locale,
        'Nous offrons les meilleurs prix ! Contactez-nous pour découvrir les prix et les formats.',
        'Wij bieden de beste prijzen! Contacteer ons om de prijzen en formaten te ontdekken.',
      ),
    },
  ] as const;

  return (
    <div className="announce-bar">
      <div className="announce-track">
        <div className="announce-group">
          {items.map((item) => (
            <span key={item.label} className="announce-item">
              {item.icon}
              <span>{item.label}</span>
            </span>
          ))}
        </div>
        <div className="announce-group" aria-hidden="true">
          {items.map((item) => (
            <span key={`${item.label}-repeat`} className="announce-item">
              {item.icon}
              <span>{item.label}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
