import type { Locale } from '@/types';

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export function localizePath(locale: Locale, path: string) {
  const normalized = path.startsWith('/') ? path : `/${path}`;

  if (locale === 'nl') {
    return normalized === '/' ? '/nl' : `/nl${normalized}`;
  }

  return normalized;
}

export function withoutLocale(pathname: string) {
  return pathname.replace(/^\/nl(?=\/|$)/, '') || '/';
}

export function whatsappHref(message?: string) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '32493419043';
  const suffix = message ? `?text=${encodeURIComponent(message)}` : '';

  return `https://wa.me/${number}${suffix}`;
}

export function contactEmail() {
  return process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'almarafoods@gmail.com';
}
