import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & {
  name: 'mail' | 'search' | 'clock' | 'briefcase' | 'truck' | 'users' | 'check' | 'menu' | 'x' | 'chevronDown' | 'arrowUp' | 'phone' | 'whatsapp';
};

export function Icon({ name, ...props }: IconProps) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    viewBox: '0 0 24 24',
    'aria-hidden': true,
    ...props,
  };

  switch (name) {
    case 'mail':
      return (
        <svg {...common}>
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-10 6L2 7" />
        </svg>
      );
    case 'search':
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case 'briefcase':
      return (
        <svg {...common}>
          <path d="M10 6V5a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v1" />
          <rect width="18" height="14" x="3" y="7" rx="2" />
        </svg>
      );
    case 'truck':
      return (
        <svg {...common}>
          <path d="M10 17h4V5H2v12h3" />
          <path d="M14 9h4l4 4v4h-2" />
          <circle cx="7.5" cy="17.5" r="2.5" />
          <circle cx="17.5" cy="17.5" r="2.5" />
        </svg>
      );
    case 'users':
      return (
        <svg {...common}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
          <circle cx="9.5" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'check':
      return (
        <svg {...common}>
          <path d="m20 6-11 11-5-5" />
        </svg>
      );
    case 'menu':
      return (
        <svg {...common}>
          <path d="M4 6h16" />
          <path d="M4 12h16" />
          <path d="M4 18h16" />
        </svg>
      );
    case 'x':
      return (
        <svg {...common}>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      );
    case 'chevronDown':
      return (
        <svg {...common}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case 'arrowUp':
      return (
        <svg {...common}>
          <path d="m12 19 0-14" />
          <path d="m5 12 7-7 7 7" />
        </svg>
      );
    case 'phone':
      return (
        <svg {...common}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.32 1.77.6 2.6a2 2 0 0 1-.45 2.11L8 9.68a16 16 0 0 0 6.32 6.32l1.25-1.25a2 2 0 0 1 2.11-.45c.83.28 1.7.48 2.6.6A2 2 0 0 1 22 16.92Z" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden
          {...props}
        >
          <path d="M16.02 3.2C8.96 3.2 3.22 8.94 3.22 16c0 2.23.58 4.42 1.69 6.35L3.12 28.8l6.6-1.73a12.78 12.78 0 0 0 6.3 1.61c7.06 0 12.8-5.74 12.8-12.8S23.08 3.2 16.02 3.2Zm0 23.28c-1.87 0-3.7-.5-5.3-1.45l-.38-.22-3.92 1.03 1.05-3.82-.25-.4A10.45 10.45 0 0 1 5.62 16c0-5.74 4.66-10.4 10.4-10.4 2.78 0 5.4 1.08 7.36 3.05a10.33 10.33 0 0 1 3.05 7.35c0 5.74-4.67 10.48-10.41 10.48Z" />
          <path d="M21.74 18.67c-.31-.16-1.84-.9-2.12-1.01-.28-.1-.49-.16-.7.16-.2.31-.8 1.01-.98 1.22-.18.2-.36.23-.67.08-.31-.16-1.32-.49-2.51-1.55a9.43 9.43 0 0 1-1.74-2.16c-.18-.31-.02-.48.14-.63.14-.14.31-.36.47-.54.16-.18.2-.31.31-.52.1-.2.05-.39-.03-.54-.08-.16-.7-1.68-.95-2.3-.25-.6-.5-.52-.7-.53h-.59c-.2 0-.54.08-.82.39-.28.31-1.07 1.05-1.07 2.55 0 1.5 1.1 2.95 1.25 3.15.16.2 2.16 3.3 5.23 4.62.73.31 1.3.5 1.74.64.73.23 1.4.2 1.93.12.59-.09 1.84-.75 2.1-1.48.26-.73.26-1.36.18-1.49-.08-.13-.28-.2-.59-.36Z" />
        </svg>
      );
  }
}
