import type { Product, ProductCategory, Range } from '@/types';

export const ranges: Range[] = [
  {
    id: 'fruits',
    titleFr: 'Noix & Fruits secs',
    titleNl: 'Noten & Gedroogd Fruit',
    path: '/fruits-secs',
    image: '/images/catalog-optimized/nuts/nuts-01.jpg',
    introFr:
      "Notre gamme de fruits secs est issue d'une sélection rigoureuse des meilleures origines méditerranéennes. Chaque produit est choisi pour sa qualité, sa fraîcheur et ses qualités gustatives.",
    introNl:
      'Ons assortiment noten en gedroogd fruit is zorgvuldig geselecteerd uit de beste mediterrane herkomsten. Elk product wordt gekozen voor kwaliteit, versheid en smaak.',
  },
  {
    id: 'olives',
    titleFr: 'Olives & Antipasti',
    titleNl: 'Olijven & Antipasti',
    path: '/olives-antipasti',
    image: '/images/catalog-optimized/olives/olives-13.jpg',
    introFr:
      "Une sélection d'olives marinées, de légumes à l'huile et d'antipasti méditerranéens pour enrichir vos buffets, plateaux de dégustation et offres traiteur.",
    introNl:
      'Een selectie gemarineerde olijven, groenten op olie en mediterrane antipasti voor buffetten, degustatieschotels en traiteurassortimenten.',
  },
  {
    id: 'tapenades',
    titleFr: 'Tapenades & Crèmes',
    titleNl: 'Tapenades & Crèmes',
    path: '/tapenades-cremes',
    image: '/images/catalog-optimized/spreads/spreads-07.jpg',
    introFr:
      'Nos tapenades et crèmes sont élaborées selon des recettes traditionnelles méditerranéennes, avec des ingrédients de première qualité.',
    introNl:
      'Onze tapenades en crèmes worden bereid volgens traditionele mediterrane recepten met ingrediënten van hoge kwaliteit.',
  },
];

const product = (
  category: ProductCategory,
  id: string,
  image: string,
  nameFr: string,
  nameNl: string,
  descriptionFr: string,
  descriptionNl: string,
  tag: string,
  noteFr: string,
  noteNl: string,
  detailHref: string,
): Product => ({
  id,
  category,
  image,
  nameFr,
  nameNl,
  descriptionFr,
  descriptionNl,
  tag,
  noteFr,
  noteNl,
  detailHref,
});

export const fruitsProducts: Product[] = [
  product('fruits', 'amandes-entieres', '/images/catalog-optimized/nuts/nuts-01.jpg', 'Amandes Natures', 'Natuurlijke hele amandelen', "Belle amande brune au calibre régulier, idéale pour l'épicerie vrac, la pâtisserie et les assortiments premium.", 'Mooie bruine amandel met regelmatige maat, ideaal voor bulkverkoop, patisserie en premium assortiments.', 'Format pro', 'Texture croquante', 'Knapperige textuur', '#product-amandes'),
  product('fruits', 'noix-cajou', '/images/catalog-optimized/nuts/nuts-04.jpg', 'Noix De Cajou', 'Hele cashewnoten', 'Cajous généreuses à la teinte claire et uniforme, parfaites pour apéritifs haut de gamme et usages traiteur.', 'Royale cashewnoten met een lichte, uniforme kleur, perfect voor premium aperitief en cateringgebruik.', 'Format horeca', 'Aspect premium', 'Premium uitstraling', '#product-amandes'),
  product('fruits', 'noisettes', '/images/catalog-optimized/nuts/nuts-03.jpg', 'Noisettes', 'Hele hazelnoten', 'Noisettes rondes à la robe brune profonde, adaptées aux comptoirs gourmands et aux recettes de pâtisserie.', 'Ronde hazelnoten met een diepbruine kleur, geschikt voor delicatessencounters en patisserierecepten.', 'Usage polyvalent', 'Goût rond', 'Volle smaak', '#product-amandes'),
  product('fruits', 'pistaches-decoquillees', '/images/catalog-optimized/nuts/nuts-12.jpg', 'Pistaches', 'Gepelde pistachenoten', 'Pistaches ouvertes sur un vert vif, très visuelles pour le vrac premium, les toppings et les mélanges signature.', "Open pistachenoten met levendig groen, zeer visueel voor premium bulk, toppings en signature mixes.", 'Sélection fine', 'Couleur intense', 'Intense kleur', '#product-amandes'),
  product('fruits', 'cerneaux-noix', '/images/catalog-optimized/nuts/nuts-02.jpg', 'Noix Nature', 'Walnotenpitten', "Cerneaux charnus à l'aspect doré, parfaits pour salades, boulangerie artisanale et présentations rustiques raffinées.", 'Vlezige walnotenpitten met een goudbruine uitstraling, perfect voor salades, ambachtelijk bakwerk en verfijnde rustieke presentaties.', 'Cuisine & retail', 'Visuel généreux', 'Rijke uitstraling', '#product-amandes'),
  product('fruits', 'abricots-secs', '/images/catalog-optimized/nuts/nuts-07.jpg', 'Abricots Séchés', 'Zachte gedroogde abrikozen', 'Abricots lumineux et réguliers, avec une texture tendre qui convient aux assortiments sucrés et à la vente au détail.', 'Heldere, gelijkmatige abrikozen met een zachte textuur, geschikt voor zoete assortiments en detailverkoop.', 'Référence sucrée', 'Texture tendre', 'Zachte beet', '#product-amandes'),
  product('fruits', 'melange-premium', '/images/catalog-optimized/nuts/nuts-05.jpg', 'Mélange De Noix', 'Premium notenmix', 'Assemblage généreux de noix, amandes, cajous, noisettes, pécan et raisins pour rayons vrac et coffrets gourmets.', 'Royale mix van walnoten, amandelen, cashews, hazelnoten, pecannoten en rozijnen voor bulk en gourmetdozen.', 'Mix signature', 'Très visuel', 'Zeer visueel', '#product-amandes'),
  product('fruits', 'raisins-secs-noirs', '/images/catalog-optimized/nuts/nuts-06.jpg', 'Raisins Secs Noirs', 'Zwarte rozijnen', 'Raisins secs foncés et charnus, adaptés à la boulangerie, au snacking et aux recettes sucrées-salées.', 'Donkere, vlezige rozijnen, geschikt voor bakkerij, snacking en zoet-hartige recepten.', 'Polyvalent', 'Aspect gourmand', 'Gourmet uitstraling', '#product-amandes'),
  product('fruits', 'dattes-premium', '/images/catalog-optimized/nuts/nuts-08.jpg', 'Dattes Medjool', 'Premium dadels', 'Dattes longues à la chair brillante, idéales pour plateaux orientaux, paniers gourmands et vente de saison.', 'Lange dadels met glanzend vruchtvlees, ideaal voor oosterse schotels, gourmetpakketten en seizoensverkoop.', 'Saisonnier', 'Chair brillante', 'Glanzend vruchtvlees', '#product-amandes'),
  product('fruits', 'mangue-sechee', '/images/catalog-optimized/nuts/nuts-09.jpg', 'Mangue Séchée', 'Gedroogde mango', 'Lanières de mangue à la couleur solaire, parfaites pour les assortiments fruités et les pauses gourmandes premium.', 'Mango reepjes met een zonnige kleur, perfect voor fruitige assortimenten en premium verwenmomenten.', 'Fruité', 'Couleur solaire', 'Zonnige kleur', '#product-amandes'),
  product('fruits', 'noix-pecan', '/images/catalog-optimized/nuts/nuts-10.jpg', 'Noix De Pécan', 'Pecannoten', 'Pécans allongées et élégantes, recherchées pour la pâtisserie fine, les salades et les mélanges haut de gamme.', 'Langgerekte, elegante pecannoten, gegeerd voor fijne patisserie, salades en hoogwaardige mixes.', 'Pâtisserie', 'Sélection premium', 'Premium selectie', '#product-amandes'),
  product('fruits', 'pistaches-coque', '/images/catalog-optimized/nuts/nuts-11.jpg', 'Pistaches Décortiquées', 'Pistachenoten in dop', "Pistaches entières à l'ouverture régulière, idéales pour apéritifs premium et présentations généreuses.", 'Volle pistachenoten met regelmatige opening, ideaal voor premium aperitief en royale presentaties.', 'Apéritif', 'Format généreux', 'Royaal formaat', '#product-amandes'),
];

export const olivesProducts: Product[] = [
  product('olives', 'olives-farcies-fromage', '/images/catalog-optimized/olives/olives-08.jpg', 'Olives Provencales', 'Groene olijven gevuld met kaas', "Olives vertes charnues garnies d'un cœur blanc crémeux, parfaites pour les comptoirs apéritifs premium.", 'Vlezige groene olijven met een romige witte kern, perfect voor premium aperitiefcounters.', 'Best-seller', 'Prêt à servir', 'Klaar om te serveren', '#product-olives'),
  product('olives', 'olives-kalamata', '/images/catalog-optimized/olives/olives-09.jpg', 'Kalamata', 'Paarsbruine olijven type Kalamata', 'Olives à la robe prune brillante, idéales pour assiettes méditerranéennes et mises en avant gourmandes.', 'Olijven met een glanzende pruimkleur, ideaal voor mediterrane schotels en smaakvolle presentaties.', 'Sélection olive', 'Couleur intense', 'Intense kleur', '#product-olives'),
  product('olives', 'tomates-sechees', '/images/catalog-optimized/olives/olives-02.jpg', 'Tomates Séchées', 'Gemarineerde zongedroogde tomaten', "Tomates séchées à la texture fondante, relevées d'herbes et d'huile pour buffets et comptoirs traiteur.", 'Zongedroogde tomaten met een zachte textuur, op smaak gebracht met kruiden en olie voor buffetten en traiteurcounters.', 'Délicatesse', 'Texture fondante', 'Zachte textuur', '#product-olives'),
  product('olives', 'artichauts-marines', '/images/catalog-optimized/olives/olives-10.jpg', 'Olives Vertes Grecques', 'Griekse groene olijven', "Olives vertes grecques à la belle tenue, idéales pour buffets froids, bars à olives et épicerie fine.", 'Griekse groene olijven met mooie presentatie, ideaal voor koude buffetten, olijvenbars en delicatessen.', 'Traiteur', 'Marinade herbacée', 'Kruidige marinade', '#product-olives'),
  product('olives', 'poivrons-verts-farcis', '/images/catalog-optimized/olives/poivrons-verts-farcis-au-fromage.jpg', 'Poivrons Verts Farcis Au Fromage', "Groene paprika's gevuld met kaas", "Poivrons verts farcis d'un fromage doux pour une offre apéritive colorée et immédiatement attractive.", 'Groene paprika gevuld met zachte kaas voor een kleurrijk en direct aantrekkelijk aperitiefaanbod.', 'Apéro premium', 'Couleur vive', 'Levendige kleur', '#product-olives'),
  product('olives', 'poivrons-rouge-farcis', '/images/catalog-optimized/olives/poivrons-rouge-farcis-au-fromage.jpg', 'Poivrons Rouge Farcis Au Fromage', "Rode paprika's gevuld met kaas", "Poivrons rouges farcis d'un fromage doux pour une offre apéritive colorée et immédiatement attractive.", 'Rode paprika gevuld met zachte kaas voor een kleurrijk en direct aantrekkelijk aperitiefaanbod.', 'Apéro premium', 'Couleur vive', 'Levendige kleur', '#product-olives'),
  product('olives', 'melange-olives', '/images/catalog-optimized/olives/olives-12.jpg', "Mélange D'olives Mariné", 'Gemarineerde olijvenmix', "Association d'olives vertes et violettes relevées d'herbes et de poivre, parfaite pour la vente au poids.", 'Combinatie van groene en paarse olijven met kruiden en peper, perfect voor verkoop per gewicht.', 'Vrac & comptoir', 'Marinade herbacée', 'Kruidige marinade', '#product-olives'),
  product('olives', 'piments-doux', '/images/catalog-optimized/olives/olives-04.jpg', 'Olives Vertes Farcis Au Fromage', 'Groene olijven gevuld met kaas', "Olives vertes garnies d'un fromage frais pour plateaux apéritifs raffinés et comptoirs premium.", 'Groene olijven gevuld met verse kaas voor verfijnde aperitiefschotels en premium toonbanken.', 'Apéritif', 'Forme élégante', 'Elegante vorm', '#product-olives'),
  product('olives', 'olives-noires-farcies', '/images/catalog-optimized/olives/olives-05.jpg', 'Olives Noires Farcis Au Fromage', 'Zwarte olijven gevuld met kaas', 'Olives noires brillantes et charnues, contrastées par un cœur blanc crémeux très attractif en vitrine.', 'Glanzende, vlezige zwarte olijven met een romige witte kern die sterk opvalt in de toonbank.', 'Comptoir', 'Contraste premium', 'Premium contrast', '#product-olives'),
  product('olives', 'filets-marines', '/images/catalog-optimized/olives/olives-06.jpg', 'Anchois Mariné', 'Gemarineerde ansjovis', 'Anchois marinés en huile légère avec ail et herbes, adaptés aux plateaux de dégustation et antipasti de la mer.', 'Gemarineerde ansjovis in lichte olie met knoflook en kruiden, geschikt voor degustatieschotels en zee-antipasti.', 'Spécialité marine', 'Format dégustation', 'Degustatieformaat', '#product-olives'),
  product('olives', 'poulpe-marine', '/images/catalog-optimized/olives/olives-07.jpg', 'Poulpe Mariné', 'Gemarineerde stukjes octopus', 'Bouchées de poulpe assaisonnées aux herbes, parfaites pour buffets de la mer et tapas méditerranéens.', 'Stukjes octopus met kruiden, perfect voor zeevruchtenbuffetten en mediterrane tapas.', 'Spécialité marine', 'Tapas premium', 'Premium tapas', '#product-olives'),
  product('olives', 'olives-vertes-denoyautees', '/images/catalog-optimized/olives/olives-11.jpg', 'Artichauts', 'Artisjokken', "Artichauts tendres et réguliers, faciles à intégrer dans des bars à salades, focaccias et assortiments traiteur.", "Malse, gelijkmatige artisjokken, makkelijk inzetbaar in saladbars, focaccia's en traiteurassortimenten.", 'Référence classique', 'Usage polyvalent', 'Veelzijdig gebruik', '#product-olives'),
  product('olives', 'olives-vertes-entieres', '/images/catalog-optimized/olives/olives-13.jpg', 'Olives Bella Di Cerignola', 'Hele groene olijven', 'Olives vert foncé au beau volume, idéales pour épiceries fines et assiettes de dégustation sobres.', 'Donkergroene olijven met mooi volume, ideaal voor delicatessen en sobere degustatieschotels.', 'Sélection olive', 'Belle tenue', 'Mooie presentatie', '#product-olives'),
  product('olives', 'piments-verts', '/images/catalog-optimized/olives/olives-14.jpg', 'Poivrons Verts', 'Groene paprika’s', 'Poivrons verts en huile aux épices visibles, parfaits pour antipasti bars et rayons à caractère.', 'Groene paprika’s in olie met zichtbare kruiden, perfect voor antipastibars en karaktervolle toonbanken.', 'Caractère', 'Épices visibles', 'Zichtbare kruiden', '#product-olives'),
  product('olives', 'feta-marinee', '/images/catalog-optimized/olives/olives-15.jpg', 'Feta Grecque Nature Ou Epicée', 'Griekse feta natuur of gekruid', "Blocs de feta nature ou épicée, très adaptés aux comptoirs frais et aux assiettes méditerranéennes.", 'Blokken feta natuur of gekruid, zeer geschikt voor verse toonbanken en mediterrane schotels.', 'Comptoir frais', 'Aspect maison', 'Huiselijke uitstraling', '#product-olives'),
];

export const tapenadesProducts: Product[] = [
  product('tapenades', 'tapenade-verte', '/images/catalog-optimized/spreads/spreads-07.jpg', 'Crème De Fromage Au Miel Moutarde', 'Kaascrème met honing-mosterd', 'Crème de fromage douce au miel et à la moutarde, idéale pour bruschettas, sandwiches signatures et comptoirs traiteur.', "Zachte kaascrème met honing en mosterd, ideaal voor bruschetta's, signature sandwiches en traiteurtoonbanken.", 'Artisanal', 'Texture généreuse', 'Rijke textuur', '#product-tapenade'),
  product('tapenades', 'tapenade-noire', '/images/catalog-optimized/spreads/spreads-09.jpg', 'Tapenade Noire', 'Intense zwarte tapenade', 'Tapenade sombre et dense, parfaite pour toasts apéritifs, focaccia et compositions au caractère affirmé.', 'Donkere, dichte tapenade, perfect voor aperitieftoasts, focaccia en karaktervolle composities.', 'Signature', 'Goût intense', 'Intense smaak', '#product-tapenade'),
  product('tapenades', 'creme-poivron-rouge', '/images/catalog-optimized/spreads/spreads-10.jpg', 'Tapenade Tomate Basilic', 'Tomaat-basilicum tapenade', 'Tapenade tomate basilic très lisse, parfaite pour sandwiches premium, tartines chaudes et buffets colorés.', 'Zeer gladde tomaat-basilicum tapenade, perfect voor premium sandwiches, warme toast en kleurrijke buffetten.', 'Apéro premium', 'Couleur vive', 'Levendige kleur', '#product-tapenade'),
  product('tapenades', 'houmous-classique', '/images/catalog-optimized/spreads/spreads-05.jpg', 'Houmous', 'Klassieke hummus', "Houmous beige onctueux, légèrement épicé et pensé pour l'apéritif, les dips et la restauration rapide qualitative.", 'Romige beige hummus, licht gekruid en geschikt voor aperitief, dips en kwalitatieve snelle horeca.', 'Buffet & apéro', 'Texture lisse', 'Gladde textuur', '#product-tapenade'),
  product('tapenades', 'tzatziki', '/images/catalog-optimized/spreads/spreads-01.jpg', 'Tzatziki Grecque', 'Tzatziki met komkommer', 'Crème blanche fraîchement parsemée d’aneth, idéale pour mezzés, grillades et comptoirs frais.', 'Frisse witte crème met dille, ideaal voor mezze, grillgerechten en verse toonbanken.', 'Fraîcheur', 'Note herbacée', 'Kruidige toets', '#product-tapenade'),
  product('tapenades', 'creme-piment-doux', '/images/catalog-optimized/spreads/spreads-03.jpg', 'Crème De Fromage Au Piment Doux', 'Kaascrème met milde peper', 'Crème de fromage au piment doux, parfaite pour dips, bagels salés et assiettes apéritives modernes.', 'Kaascrème met milde peper, perfect voor dips, hartige bagels en moderne aperitiefschotels.', 'Prêt à servir', 'Douce épice', 'Zachte kruiding', '#product-tapenade'),
  product('tapenades', 'creme-herbes', '/images/catalog-optimized/spreads/spreads-02.jpg', 'Crème De Fromage Aux Herbes Fines', 'Kaascrème met fijne kruiden', 'Crème de fromage claire parsemée de ciboulette, idéale pour canapés, sandwichs frais et accompagnements froids.', 'Lichte kaascrème met bieslook, ideaal voor canapés, verse sandwiches en koude bijgerechten.', 'Comptoir frais', 'Aspect maison', 'Huiselijke uitstraling', '#product-tapenade'),
  product('tapenades', 'houmous-garni', '/images/catalog-optimized/spreads/spreads-04.jpg', 'Crème De Fromage Au Paprika', 'Kaascrème met paprika', 'Crème de fromage au paprika pensée pour les buffets et les présentations premium prêtes à servir.', 'Kaascrème met paprika, bedoeld voor buffetten en premium presentaties die direct klaar zijn om te serveren.', 'Buffet premium', 'Présentation garnie', 'Gegarneerde presentatie', '#product-tapenade'),
  product('tapenades', 'creme-avocat', '/images/catalog-optimized/spreads/spreads-06.jpg', 'Crème De Fromage Avocat', 'Kaascrème met avocado', 'Crème de fromage à l’avocat, lisse et lumineuse, idéale pour wraps, dips modernes et cartes brunch premium.', 'Gladde, heldere kaascrème met avocado, ideaal voor wraps, moderne dips en premium brunchkaarten.', 'Tendance foodservice', 'Couleur fraîche', 'Frisse kleur', '#product-tapenade'),
  product('tapenades', 'creme-mais-citron', '/images/catalog-optimized/spreads/spreads-08.jpg', 'Tarama', 'Tarama', 'Tarama à la texture onctueuse, parfait pour sandwiches, mezzés et assiettes apéritives.', 'Tarama met romige textuur, perfect voor sandwiches, mezze en aperitiefschotels.', 'Originalité douce', 'Note citronnée', 'Citroentoets', '#product-tapenade'),
  product('tapenades', 'creme-rosee', '/images/catalog-optimized/spreads/spreads-11.jpg', 'Tapenade Verte', 'Groene tapenade', 'Tapenade verte au rendu contemporain, idéale pour buffets brunch et recettes froides différenciantes.', 'Groene tapenade met eigentijdse uitstraling, ideaal voor brunchbuffetten en onderscheidende koude recepten.', 'Visuel distinctif', 'Tendance premium', 'Premium trend', '#product-tapenade'),
];

export const allProducts = [...fruitsProducts, ...olivesProducts, ...tapenadesProducts];

export const productsByCategory: Record<ProductCategory, Product[]> = {
  fruits: fruitsProducts,
  olives: olivesProducts,
  tapenades: tapenadesProducts,
};
