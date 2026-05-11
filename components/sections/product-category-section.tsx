import { PageHero } from '@/components/sections/page-hero';
import { ProductFeature } from '@/components/sections/product-feature';
import { ProductGrid } from '@/components/sections/product-grid';
import { QuoteCta } from '@/components/sections/quote-cta';
import { productsByCategory, ranges } from '@/data/products';
import type { Locale, ProductCategory } from '@/types';

type ProductCategorySectionProps = {
  locale: Locale;
  category: ProductCategory;
  withHero?: boolean;
};

const sectionIds: Record<ProductCategory, string> = {
  fruits: 'fruits-secs',
  olives: 'olives-antipasti',
  tapenades: 'tapenades-cremes',
};

export function ProductCategorySection({ locale, category, withHero = true }: ProductCategorySectionProps) {
  const range = ranges.find((item) => item.id === category);

  if (!range) {
    return null;
  }

  return (
    <>
      <section id={sectionIds[category]} className="page-section">
        {withHero ? (
          <PageHero
            locale={locale}
            titleFr={range.titleFr}
            titleNl={range.titleNl}
            textFr={range.introFr}
            textNl={range.introNl}
          />
        ) : null}
        <div className="product-section">
          <div className="product-section-inner">
            <ProductGrid products={productsByCategory[category]} locale={locale} />
            <QuoteCta locale={locale} category={category} />
          </div>
        </div>
      </section>
      <ProductFeature locale={locale} category={category} />
    </>
  );
}
