import type { Locale, ProductCategory } from '@/types';

export function pick(locale: Locale, fr: string, nl: string) {
  return locale === 'nl' ? nl : fr;
}

const productTagNl: Record<string, string> = {
  'Format pro': 'Professioneel formaat',
  'Format horeca': 'Horecaformaat',
  'Usage polyvalent': 'Veelzijdig gebruik',
  'Sélection fine': 'Fijne selectie',
  'Cuisine & retail': 'Keuken & retail',
  'Référence sucrée': 'Zoete referentie',
  'Mix signature': 'Signature mix',
  Polyvalent: 'Veelzijdig',
  Saisonnier: 'Seizoensproduct',
  Fruité: 'Fruitig',
  Pâtisserie: 'Patisserie',
  Apéritif: 'Aperitief',
  'Best-seller': 'Bestseller',
  'Sélection olive': 'Olijfselectie',
  Délicatesse: 'Delicatesse',
  Traiteur: 'Traiteur',
  'Apéro premium': 'Premium aperitief',
  'Vrac & comptoir': 'Bulk & toonbank',
  Comptoir: 'Toonbank',
  'Spécialité marine': 'Zeespecialiteit',
  'Référence classique': 'Klassieke referentie',
  Caractère: 'Karakter',
  'Comptoir frais': 'Verse toonbank',
  Artisanal: 'Ambachtelijk',
  Signature: 'Signature',
  'Buffet & apéro': 'Buffet & aperitief',
  Fraîcheur: 'Frisheid',
  'Prêt à servir': 'Klaar om te serveren',
  'Buffet premium': 'Premium buffet',
  'Tendance foodservice': 'Foodservicetrend',
  'Originalité douce': 'Zachte originaliteit',
  'Visuel distinctif': 'Onderscheidende uitstraling',
};

export function pickProductTag(locale: Locale, tag: string) {
  return locale === 'nl' ? productTagNl[tag] ?? tag : tag;
}

export function pickProductValue(locale: Locale, value: string, fallbackNl: string) {
  return locale === 'nl' && value === 'à confirmer' ? fallbackNl : value;
}

export const navItems = [
  { key: 'home', path: '/' },
  { key: 'fruits', path: '/fruits-secs' },
  { key: 'olives', path: '/olives-antipasti' },
  { key: 'tapenades', path: '/tapenades-cremes' },
  { key: 'contact', path: '/contact' },
] as const;

export const pillars = [
  {
    icon: 'clock',
    titleFr: 'Produits premium',
    titleNl: 'Premium producten',
    textFr: 'Sélection rigoureuse',
    textNl: 'Zorgvuldige selectie',
  },
  {
    icon: 'briefcase',
    titleFr: 'Large gamme',
    titleNl: 'Breed assortiment',
    textFr: 'Plus de 100 références',
    textNl: 'Meer dan 100 referenties',
  },
  {
    icon: 'truck',
    titleFr: 'Livraison rapide',
    titleNl: 'Snelle levering',
    textFr: 'Dans toute la Belgique',
    textNl: 'In heel België',
  },
  {
    icon: 'users',
    titleFr: 'Commande 2 min',
    titleNl: 'Bestellen in 2 min',
    textFr: 'Simple et direct',
    textNl: 'Eenvoudig en direct',
  },
] as const;

export const heroContent = {
  eyebrowFr: 'Fournisseur B2B méditerranéen',
  eyebrowNl: 'Mediterrane B2B-leverancier',
  titleFr: 'Le meilleur de la Méditerranée pour les professionnels',
  titleNl: 'Het beste van de Middellandse Zee voor professionals',
  textFr:
    'Noix, fruits secs, olives, antipasti et spécialités sélectionnés avec soin pour les épiceries fines, restaurants, traiteurs et professionnels. Nous offrons les meilleurs prix ! Contactez-nous pour découvrir les prix et les formats.',
  textNl:
    'Noten, gedroogd fruit, olijven, antipasti en specialiteiten zorgvuldig geselecteerd voor delicatessenwinkels, restaurants, traiteurs en professionals. Wij bieden de beste prijzen! Contacteer ons om de prijzen en formaten te ontdekken.',
};

export const introContent = {
  eyebrowFr: 'Notre histoire',
  eyebrowNl: 'Ons verhaal',
  titleFr: 'Un partenaire méditerranéen pensé pour les professionnels',
  titleNl: 'Een mediterrane partner voor professionals',
  textFr:
    'Almarafoods accompagne les épiceries fines, traiteurs et restaurateurs avec une sélection claire, fiable et prête pour le service. Nous offrons les meilleurs prix ! Contactez-nous pour découvrir les prix et les formats. Chaque référence est choisie pour sa régularité, son goût et sa capacité à valoriser vos comptoirs.',
  textNl:
    'Almarafoods ondersteunt delicatessenwinkels, traiteurs en restaurateurs met een helder, betrouwbaar assortiment dat klaar is voor service. Wij bieden de beste prijzen! Contacteer ons om de prijzen en formaten te ontdekken. Elke referentie wordt gekozen om regelmaat, smaak en presentatiekracht.',
};

export const proofStats = [
  { value: '100+', labelFr: 'Références', labelNl: 'Referenties' },
  { value: '3', labelFr: 'Gammes', labelNl: 'Assortimenten' },
  { value: 'B2B', labelFr: 'Exclusif', labelNl: 'Exclusief' },
] as const;

export const proofItems = [
  {
    icon: 'check',
    titleFr: 'Sélection contrôlée',
    titleNl: 'Gecontroleerde selectie',
    textFr: 'Des produits choisis pour une qualité régulière et une belle tenue en vitrine.',
    textNl: 'Producten gekozen voor constante kwaliteit en een mooie toonbankpresentatie.',
  },
  {
    icon: 'briefcase',
    titleFr: 'Formats professionnels',
    titleNl: 'Professionele formaten',
    textFr: 'Une gamme adaptée au vrac, aux comptoirs traiteur et aux besoins horeca.',
    textNl: 'Een assortiment voor bulk, traiteurtoonbanken en horeca-behoeften.',
  },
  {
    icon: 'truck',
    titleFr: 'Livraison rapide',
    titleNl: 'Snelle levering',
    textFr: 'Un service pensé pour garder vos rayons approvisionnés sans friction.',
    textNl: 'Service ontworpen om uw assortiment zonder gedoe aangevuld te houden.',
  },
] as const;

export const featureDetails: Record<
  ProductCategory,
  {
    id: string;
    image: string;
    kickerFr: string;
    kickerNl: string;
    titleFr: string;
    titleNl: string;
    textFr: string;
    textNl: string;
    cards: Array<{ labelFr: string; labelNl: string; textFr: string; textNl: string }>;
    bulletsFr: string[];
    bulletsNl: string[];
  }
> = {
  fruits: {
    id: 'product-amandes',
    image: '/images/catalog-optimized/nuts/nuts-01.jpg',
    kickerFr: 'Produit vedette',
    kickerNl: 'Uitgelicht product',
    titleFr: 'Amandes Natures',
    titleNl: 'Natuurlijke amandelen',
    textFr:
      "Belle amande brune au calibre régulier, idéale pour l'épicerie vrac, la pâtisserie et les assortiments premium.",
    textNl:
      'Mooie bruine amandel met regelmatige maat, ideaal voor bulkverkoop, patisserie en premium assortiments.',
    cards: [
      { labelFr: 'Prix', labelNl: 'Prijzen', textFr: 'Nous offrons les meilleurs prix ! Contactez-nous pour les découvrir.', textNl: 'Wij bieden de beste prijzen! Contacteer ons om ze te ontdekken.' },
      { labelFr: 'Usage client', labelNl: 'Klantgebruik', textFr: 'Snacking premium, pâtisserie, buffet, retail', textNl: 'Premium snacks, patisserie, buffet, retail' },
      { labelFr: 'Origine', labelNl: 'Herkomst', textFr: 'Origines méditerranéennes selon référence', textNl: 'Mediterrane herkomsten per referentie' },
      { labelFr: 'Positionnement', labelNl: 'Positionering', textFr: 'Sélection B2B haut de gamme', textNl: 'Hoogwaardige B2B-selectie' },
    ],
    bulletsFr: [
      'Palette large pour le vrac, les assortiments cadeaux, la pâtisserie et le snacking premium.',
      'Produits choisis pour leur régularité visuelle, leur couleur nette et leur compatibilité avec une présentation haut de gamme.',
      'Idéal pour construire une gamme gourmande cohérente avec un fort impact visuel.',
    ],
    bulletsNl: [
      'Breed aanbod voor bulk, geschenkassortimenten, patisserie en premium snacking.',
      'Producten gekozen om visuele regelmaat, heldere kleur en hoogwaardige presentatie.',
      'Ideaal om een coherent gourmetassortiment met sterke visuele impact op te bouwen.',
    ],
  },
  olives: {
    id: 'product-olives',
    image: '/images/catalog-optimized/olives/olives-13.jpg',
    kickerFr: 'Produit vedette',
    kickerNl: 'Uitgelicht product',
    titleFr: 'Olives Bella Di Cerignola',
    titleNl: 'Hele groene olijven',
    textFr:
      'Olives vert foncé au beau volume, idéales pour épiceries fines et assiettes de dégustation sobres.',
    textNl:
      'Donkergroene olijven met mooi volume, ideaal voor delicatessen en sobere degustatieschotels.',
    cards: [
      { labelFr: 'Prix', labelNl: 'Prijzen', textFr: 'Nous offrons les meilleurs prix ! Contactez-nous pour les découvrir.', textNl: 'Wij bieden de beste prijzen! Contacteer ons om ze te ontdekken.' },
      { labelFr: 'Usages', labelNl: 'Gebruik', textFr: 'Buffet, tapas, horeca, comptoir traiteur', textNl: 'Buffet, tapas, horeca, traiteurtoonbank' },
      { labelFr: 'Profil', labelNl: 'Profiel', textFr: 'Saveurs méditerranéennes intenses', textNl: 'Intense mediterrane smaken' },
      { labelFr: 'Service', labelNl: 'Service', textFr: 'Nous offrons les meilleurs prix et un accompagnement assortiment', textNl: 'Wij bieden de beste prijzen en assortimentadvies' },
    ],
    bulletsFr: [
      "Large variété d'olives farcies, marinées ou dénoyautées, complétée par des antipasti végétaux et marins.",
      "Présentation adaptée aux concepts d'épicerie fine, horeca, tapas bars et plateaux apéritifs premium.",
      "Une famille de produits conçue pour créer de la couleur, du contraste et de l'envie au premier regard.",
    ],
    bulletsNl: [
      'Brede variatie van gevulde, gemarineerde of ontpitte olijven, aangevuld met plantaardige en maritieme antipasti.',
      'Presentatie geschikt voor delicatessen, horeca, tapasbars en premium aperitiefschotels.',
      'Een productfamilie ontworpen voor kleur, contrast en directe aantrekkingskracht.',
    ],
  },
  tapenades: {
    id: 'product-tapenade',
    image: '/images/catalog-optimized/spreads/spreads-07.jpg',
    kickerFr: 'Produit vedette',
    kickerNl: 'Uitgelicht product',
    titleFr: 'Crème De Fromage Au Miel Moutarde',
    titleNl: 'Kaascrème met honing-mosterd',
    textFr:
      'Crème de fromage douce au miel et à la moutarde, idéale pour bruschettas, sandwiches signatures et comptoirs traiteur.',
    textNl:
      "Zachte kaascrème met honing en mosterd, ideaal voor bruschetta's, signature sandwiches en traiteurtoonbanken.",
    cards: [
      { labelFr: 'Prix', labelNl: 'Prijzen', textFr: 'Nous offrons les meilleurs prix ! Contactez-nous pour les découvrir.', textNl: 'Wij bieden de beste prijzen! Contacteer ons om ze te ontdekken.' },
      { labelFr: 'Moments de vente', labelNl: 'Verkoopmomenten', textFr: 'Apéritif, brunch, buffet, retail gourmand', textNl: 'Aperitief, brunch, buffet, gourmet retail' },
      { labelFr: 'Signature', labelNl: 'Signatuur', textFr: 'Recettes prêtes à servir avec forte valeur perçue', textNl: 'Serveerklare recepten met hoge waardeperceptie' },
      { labelFr: 'Cible', labelNl: 'Doelgroep', textFr: 'Épiceries fines, traiteurs, horeca, concepts food', textNl: 'Delicatessen, traiteurs, horeca, foodconcepten' },
    ],
    bulletsFr: [
      'Textures généreuses et recettes artisanales pour une offre conviviale et premium.',
      "Permet de projeter une gamme cohérente avant l'arrivée des visuels produits définitifs.",
      'Parfait pour valider l’expérience visuelle et la conversion commande avec le client.',
    ],
    bulletsNl: [
      'Royale texturen en ambachtelijke recepten voor een gezellig premium aanbod.',
      'Helpt een coherent assortiment neer te zetten voor de definitieve productvisuals komen.',
      'Ideaal om visuele ervaring en bestelconversie met de klant te valideren.',
    ],
  },
};
