import { ContactSection } from '@/components/sections/contact-section';
import { CtaBanner } from '@/components/sections/cta-banner';
import { Hero } from '@/components/sections/hero';
import { IntroSection } from '@/components/sections/intro-section';
import { PillarsSection } from '@/components/sections/pillars-section';
import { ProductCategorySection } from '@/components/sections/product-category-section';
import { RangesSection } from '@/components/sections/ranges-section';
import type { Locale } from '@/types';

type HomePageProps = {
  locale: Locale;
};

export function HomePage({ locale }: HomePageProps) {
  return (
    <>
      <Hero locale={locale} />
      <PillarsSection locale={locale} />
      <IntroSection locale={locale} />
      <RangesSection locale={locale} />
      <CtaBanner locale={locale} />
      <ProductCategorySection locale={locale} category="fruits" />
      <ProductCategorySection locale={locale} category="olives" />
      <ProductCategorySection locale={locale} category="tapenades" />
      <ContactSection locale={locale} />
    </>
  );
}
