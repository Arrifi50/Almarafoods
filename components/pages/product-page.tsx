import { ProductCategorySection } from '@/components/sections/product-category-section';
import type { Locale, ProductCategory } from '@/types';

type ProductPageProps = {
  locale: Locale;
  category: ProductCategory;
};

export function ProductPage({ locale, category }: ProductPageProps) {
  return <ProductCategorySection locale={locale} category={category} />;
}
