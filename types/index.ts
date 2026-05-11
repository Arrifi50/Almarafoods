export type Locale = 'fr' | 'nl';

export type ProductCategory = 'fruits' | 'olives' | 'tapenades';

export type Product = {
  id: string;
  category: ProductCategory;
  nameFr: string;
  nameNl: string;
  descriptionFr: string;
  descriptionNl: string;
  image: string;
  tag: string;
  noteFr: string;
  noteNl: string;
  detailHref: string;
};

export type Range = {
  id: ProductCategory;
  titleFr: string;
  titleNl: string;
  path: string;
  introFr: string;
  introNl: string;
  image: string;
};
