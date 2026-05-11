import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionContainerProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

export function SectionContainer({ children, className, id }: SectionContainerProps) {
  return (
    <section id={id} className={cn('px-6 py-20 sm:px-8 lg:px-16', className)}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}
