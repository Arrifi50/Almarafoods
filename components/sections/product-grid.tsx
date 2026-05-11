'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { Icon } from '@/components/ui/icons';
import { ProductCard } from '@/components/sections/product-card';
import { pick, pickProductTag } from '@/data/site-content';
import { cn } from '@/lib/utils';
import { localizePath } from '@/lib/utils';
import type { Locale, Product } from '@/types';

type ProductGridProps = {
  products: Product[];
  locale: Locale;
  collapsedCount?: number;
};

export function ProductGrid({ products, locale, collapsedCount = 6 }: ProductGridProps) {
  const [expanded, setExpanded] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const t = useTranslations('common');

  function handleViewProduct(product: Product) {
    setSelectedProduct(product);
  }

  useEffect(() => {
    if (!selectedProduct) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSelectedProduct(null);
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProduct]);

  return (
    <>
      <div className={cn('product-grid', !expanded && 'is-collapsed')}>
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            locale={locale}
            priority={index < 3}
            isActive={selectedProduct?.id === product.id}
            onViewProduct={handleViewProduct}
          />
        ))}
      </div>
      {selectedProduct ? (
        <div
          className="product-modal-overlay"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProduct(null);
            }
          }}
        >
          <div
            className="product-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`product-modal-${selectedProduct.id}`}
          >
            <button
              type="button"
              className="product-modal-close"
              aria-label={t('closeSheet')}
              onClick={() => setSelectedProduct(null)}
            >
              <Icon name="x" />
            </button>
            <div className="product-modal-media">
              <Image
                src={selectedProduct.image}
                alt={pick(locale, selectedProduct.nameFr, selectedProduct.nameNl)}
                fill
                priority
                unoptimized
                sizes="(min-width: 1024px) 42vw, 100vw"
              />
              <span className="product-detail-badge">
                {t('productSheet')}
              </span>
            </div>
            <div className="product-modal-copy">
              <p className="section-label">{t('productSheet')}</p>
              <h3 id={`product-modal-${selectedProduct.id}`}>
                {pick(locale, selectedProduct.nameFr, selectedProduct.nameNl)}
              </h3>
              <p className="product-detail-subtitle">
                {pick(locale, selectedProduct.nameNl, selectedProduct.nameFr)}
              </p>
              <p className="product-detail-lead">
                {pick(locale, selectedProduct.descriptionFr, selectedProduct.descriptionNl)}
              </p>
              <div className="product-detail-panel">
                <div className="detail-stat">
                  <div className="detail-stat-label">{pick(locale, 'Prix', 'Prijzen')}</div>
                  <div className="detail-stat-value best-price-message">
                    <strong>{t('bestPricesLead')}</strong>
                    <span>{t('bestPricesText')}</span>
                  </div>
                </div>
                <div className="detail-stat">
                  <div className="detail-stat-label">{pick(locale, 'Type', 'Type')}</div>
                  <div className="detail-stat-value">{pickProductTag(locale, selectedProduct.tag)}</div>
                </div>
                <div className="detail-stat">
                  <div className="detail-stat-label">{pick(locale, 'Profil', 'Profiel')}</div>
                  <div className="detail-stat-value">
                    {pick(locale, selectedProduct.noteFr, selectedProduct.noteNl)}
                  </div>
                </div>
              </div>
              <div className="product-detail-actions">
                <Link href={localizePath(locale, '/contact')} className="btn-primary">
                  {t('orderTwoMin')}
                </Link>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setSelectedProduct(null)}
                >
                  <Icon name="x" />
                  {t('closeSheet')}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
      {products.length > collapsedCount ? (
        <div className="product-show-more">
          <button
            type="button"
            className={cn('product-toggle', expanded && 'is-expanded')}
            onClick={() => setExpanded((value) => !value)}
          >
            <span className="more-label">{t('showMore')}</span>
            <span className="less-label">{t('showLess')}</span>
            <Icon name="chevronDown" />
          </button>
        </div>
      ) : null}
    </>
  );
}
