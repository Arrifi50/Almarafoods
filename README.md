# Almarafoods

Site vitrine B2B pour Almarafoods, fournisseur professionnel de noix, fruits secs, olives, antipasti, tapenades et cremes mediterraneennes.

Le site est developpe avec Next.js, Tailwind CSS, TypeScript, next-intl et Resend pour l'envoi des demandes depuis le formulaire de contact.

## Stack Technique

- Next.js 14 avec App Router
- React 18
- TypeScript
- Tailwind CSS
- next-intl pour le bilingue FR/NL
- Resend pour l'envoi email
- Vercel pour le deploiement

## Fonctionnalites

- Site bilingue francais / neerlandais.
- FR sans prefixe : `/`
- NL avec prefixe : `/nl`
- Pages separees :
  - Accueil : `/` et `/nl`
  - Collections : `/collections` et `/nl/collections`
  - Noix & Fruits secs : `/fruits-secs` et `/nl/fruits-secs`
  - Olives & Antipasti : `/olives-antipasti` et `/nl/olives-antipasti`
  - Tapenades & Cremes : `/tapenades-cremes` et `/nl/tapenades-cremes`
  - Contact : `/contact` et `/nl/contact`
- Catalogue produits structure en donnees TypeScript.
- Popups de fiches produit.
- Formulaire de commande rapide.
- Envoi email via `/api/contact`.
- Bouton WhatsApp flottant.
- Bouton retour en haut de page.
- Responsive mobile, tablette et desktop.
- Favicon et logo officiel.

## Installation Locale

Depuis la racine du repository :

```bash
npm install
```

Puis creer un fichier `.env.local` :

```bash
cp .env.local.example .env.local
```

Remplir les variables necessaires dans `.env.local`.

Lancer le serveur local :

```bash
npm run dev
```

Le site sera disponible sur :

```text
http://localhost:3000
```

Si le port 3000 est deja utilise, Next.js proposera automatiquement un autre port.

## Scripts Disponibles

```bash
npm run dev
```

Lance le serveur de developpement.

```bash
npm run build
```

Compile le site pour production.

```bash
npm run start
```

Lance le build production localement apres `npm run build`.

```bash
npm run lint
```

Lance ESLint.

```bash
npm run format
```

Formate les fichiers avec Prettier.

## Variables D'environnement

Exemple dans `.env.local.example` :

```env
RESEND_API_KEY=re_your_api_key_here
CONTACT_EMAIL=almarafoods@gmail.com
NEXT_PUBLIC_CONTACT_EMAIL=almarafoods@gmail.com
NEXT_PUBLIC_WHATSAPP_NUMBER=32493419043
```

### Description

`RESEND_API_KEY`

Cle API Resend utilisee cote serveur pour envoyer les emails. Elle ne doit jamais etre committee.

`CONTACT_EMAIL`

Adresse email qui recoit les demandes envoyees depuis le formulaire.

`NEXT_PUBLIC_CONTACT_EMAIL`

Adresse email affichee publiquement sur le site.

`NEXT_PUBLIC_WHATSAPP_NUMBER`

Numero WhatsApp public au format international sans `+`. Exemple : `32493419043`.

## Envoi Email

Le formulaire de contact appelle :

```text
/api/contact
```

Le code d'envoi est dans :

```text
lib/email/send-contact-email.ts
```

La validation du formulaire est dans :

```text
lib/validations/contact.ts
```

Pour que les emails arrivent correctement :

1. Ajouter `RESEND_API_KEY` dans Vercel.
2. Ajouter `CONTACT_EMAIL`.
3. Redeployer le site apres modification des variables.
4. Verifier les logs dans Resend si un email n'arrive pas.

Pour ameliorer la delivrabilite et eviter le spam, il est recommande de verifier un vrai domaine dans Resend et d'envoyer depuis une adresse du domaine du client.

## Structure Du Projet

```text
app/
  (fr)/
    page.tsx
    collections/
    contact/
    fruits-secs/
    olives-antipasti/
    tapenades-cremes/
  [locale]/
    page.tsx
    collections/
    contact/
    fruits-secs/
    olives-antipasti/
    tapenades-cremes/
  api/
    contact/

components/
  layout/
  pages/
  sections/
  ui/

data/
  products.ts
  site-content.ts

lib/
  email/
  validations/
  utils.ts

messages/
  fr.json
  nl.json

public/
  images/

styles/
  globals.css

types/
  index.ts
```

## Ou Modifier Les Produits

Les produits sont stockes dans :

```text
data/products.ts
```

Il n'y a pas de base de donnees type Supabase ou Firebase actuellement.

Chaque produit contient :

```ts
{
  id: string;
  category: 'fruits' | 'olives' | 'tapenades';
  image: string;
  nameFr: string;
  nameNl: string;
  descriptionFr: string;
  descriptionNl: string;
  tag: string;
  noteFr: string;
  noteNl: string;
  detailHref: string;
}
```

Les trois collections principales sont aussi dans `data/products.ts` :

- `fruitsProducts`
- `olivesProducts`
- `tapenadesProducts`

Les regroupements sont exportes via :

```ts
productsByCategory
```

## Ou Modifier Les Textes Du Site

Les textes principaux du site sont dans :

```text
data/site-content.ts
```

On y trouve notamment :

- contenu du hero
- section histoire
- piliers
- statistiques
- sections produit vedette
- textes de reassurance
- CTA

Les traductions d'interface sont dans :

```text
messages/fr.json
messages/nl.json
```

## Images

Les images utilisees par le site sont dans :

```text
public/images/
```

Images principales :

```text
public/images/brand/almara-logo-official.png
public/images/hero-slideshow.png
public/images/catalog-optimized/
```

Images catalogue optimisees :

```text
public/images/catalog-optimized/nuts/
public/images/catalog-optimized/olives/
public/images/catalog-optimized/spreads/
```

Les images originales sont conservees dans :

```text
public/images/catalog/
```

Le projet utilise `images.unoptimized = true` dans `next.config.mjs` afin d'eviter la limitation Vercel Image Optimization sur certains plans.

## Internationalisation

La configuration i18n est dans :

```text
i18n.ts
routing.ts
```

Le routing est configure avec un prefixe de locale uniquement quand necessaire :

```text
/       -> francais
/nl     -> neerlandais
```

Les routes `/fr` et `/fr/...` redirigent vers la version francaise sans prefixe.

## Deploiement Vercel

Le projet est deploye depuis la racine du repository.

Configuration Vercel :

```text
vercel.json
```

Contenu :

```json
{
  "framework": "nextjs",
  "installCommand": "npm install",
  "buildCommand": "npm run build"
}
```

### Variables A Ajouter Dans Vercel

Dans Vercel :

```text
Project Settings -> Environment Variables
```

Ajouter :

```env
RESEND_API_KEY=...
CONTACT_EMAIL=almarafoods@gmail.com
NEXT_PUBLIC_CONTACT_EMAIL=almarafoods@gmail.com
NEXT_PUBLIC_WHATSAPP_NUMBER=32493419043
```

Appliquer au minimum a l'environnement `Production`.

Apres modification des variables, redeployer le site.

## Workflow De Mise A Jour

1. Modifier le code localement.
2. Tester :

```bash
npm run build
```

3. Commit :

```bash
git add .
git commit -m "Update Almarafoods site"
```

4. Push :

```bash
git push origin main
```

5. Vercel redeploie automatiquement depuis `main`.

## Ajouter Ou Modifier Un Produit

1. Ajouter l'image dans :

```text
public/images/catalog-optimized/
```

2. Modifier `data/products.ts`.
3. Ajouter ou modifier l'entree produit dans la bonne collection.
4. Verifier les champs FR et NL.
5. Lancer :

```bash
npm run build
```

6. Commit et push.

## Modifier Les Coordonnees

Email affiche :

```text
NEXT_PUBLIC_CONTACT_EMAIL
```

Email de reception :

```text
CONTACT_EMAIL
```

WhatsApp :

```text
NEXT_PUBLIC_WHATSAPP_NUMBER
```

Ces valeurs doivent etre mises a jour dans Vercel pour la production.

## Notes Importantes

- Ne jamais commit `.env.local`.
- Ne jamais mettre la cle Resend directement dans le code.
- Le dossier `project/` contient une ancienne copie de travail. Le deploiement actuel utilise la racine du repository.
- Le catalogue est statique et versionne dans Git. Si le client veut modifier lui-meme les produits plus tard, il faudra ajouter un CMS ou une base de donnees.
- Les prix ne sont pas affiches sur le site. Les visiteurs sont invites a contacter Almarafoods pour connaitre les prix et formats.

## Checklist Avant Livraison

- `npm run build` passe sans erreur.
- Les pages FR fonctionnent.
- Les pages NL fonctionnent.
- Le formulaire envoie bien les emails.
- Le bouton WhatsApp ouvre le bon numero.
- Les images produits s'affichent.
- Les textes FR/NL sont coherents.
- Le site est responsive sur mobile, tablette et desktop.
- Le deploiement Vercel est en statut `Ready`.
