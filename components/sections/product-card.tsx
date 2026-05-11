import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { pick, pickProductTag } from '@/data/site-content';
import { localizePath } from '@/lib/utils';
import type { Locale, Product } from '@/types';

type ProductCardProps = {
  locale: Locale;
  product: Product;
  isActive?: boolean;
  priority?: boolean;
  onViewProduct: (product: Product) => void;
};

export function ProductCard({ locale, product, isActive = false, priority = false, onViewProduct }: ProductCardProps) {
  const t = useTranslations('common');

  return (
    <article className="product-card">
      <div className="product-card-img">
        <Image
          src={product.image}
          alt={pick(locale, product.nameFr, product.nameNl)}
          fill
          priority={priority}
          unoptimized
          sizes="(min-width: 1024px) 31vw, (min-width: 640px) 45vw, 100vw"
        />
      </div>
      <div className="product-card-body">
        <h3 className="product-card-name">
          {pick(locale, product.nameFr, product.nameNl)}
        </h3>
        <p className="product-card-nl">
          {pick(locale, product.nameNl, product.nameFr)}
        </p>
        <p className="product-card-desc">
          {pick(locale, product.descriptionFr, product.descriptionNl)}
        </p>
        <div className="product-card-meta">
          <span className="product-card-unit">{pickProductTag(locale, product.tag)}</span>
          <span className="product-card-note">
            {pick(locale, product.noteFr, product.noteNl)}
          </span>
        </div>
        <div className="product-card-commerce">
          <div className="product-card-price-note">
            <strong>{t('bestPricesLead')}</strong>
            <span>{t('bestPricesText')}</span>
          </div>
        </div>
        <div className="product-card-actions">
          <button
            type="button"
            className={`btn-card-secondary${isActive ? ' is-active' : ''}`}
            onClick={() => onViewProduct(product)}
          >
            {t('viewProduct')}
          </button>
          <Link href={localizePath(locale, '/contact')} className="btn-card-primary">
            {t('orderTwoMin')}
          </Link>
        </div>
      </div>
    </article>
  );
}
