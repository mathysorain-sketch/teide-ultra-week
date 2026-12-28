# Teide Ultra Week — version Next.js

Site de l'événement trail fictif **Teide Ultra Week** (26–28 mars 2027, Arona, Tenerife),
créé pour le projet REK de Mathys. C'est la migration en **Next.js** du site d'origine,
qui tenait dans un seul fichier HTML de plus de 6 Mo hébergé sur Netlify.

Le site contient : les cinq courses (10, 21, 50, 100 et Ultra 170 km) et la mini
course enfants 4–12 ans, les prix (enfants 5 €, 10 km 18 €, 21 km 32 €, 50 km 55 €,
100 km 120 €, Ultra 180 €), les parcours GPX téléchargeables, le programme des trois
jours, le village d'Arona, les t-shirts officiels, les inscriptions coureurs et
bénévoles, le Shop avec produits et packs, la page Live avec carte satellite et
classement de démonstration, le matériel obligatoire, comment venir, la FAQ et le
guide des tailles international. Le tout en 4 langues : espagnol, anglais, français
et allemand (sélecteur ES · EN · FR · DE en haut du site).

> ⚠️ **Paiement simulé** : les paiements carte / PayPal / Bizum sont une simulation
> pour le projet d'école. Aucun vrai argent ne bouge, et aucune donnée de carte ni
> numéro Bizum n'est transmis au serveur ni stocké.

---

## 1. Lancer le site sur ton ordinateur

Il te faut [Node.js](https://nodejs.org) (version 18.18 ou plus récente).

```bash
# 1. Installer les dépendances (une seule fois)
npm install

# 2. Lancer le site en développement
npm run dev
```

Puis ouvre [http://localhost:3000](http://localhost:3000) dans ton navigateur.
Quand tu modifies un fichier, la page se met à jour toute seule : c'est le
« hot reload », très pratique pour apprendre.

Pour vérifier que le site se construit comme en production :

```bash
npm run build   # construit le site optimisé
npm run start   # lance la version construite, toujours sur localhost:3000
```

---

## 2. Structure du projet

```
teide-ultra-week-nextjs/
├── app/                        ← App Router de Next.js : les pages et le serveur
│   ├── layout.js               ← coquille commune : <html>, polices, titre, description
│   ├── page.js                 ← page principale : assemble les composants de section
│   ├── globals.css             ← tous les styles du site
│   └── api/                    ← routes API : le « backend » des formulaires
│       ├── inscripciones/route.js   ← reçoit les inscriptions coureurs
│       ├── voluntarios/route.js     ← reçoit les inscriptions bénévoles
│       └── tienda/route.js          ← reçoit les commandes du Shop
├── components/
│   ├── HtmlBlock.js            ← affiche le HTML d'origine d'une section
│   └── sections/               ← un composant par grande section du site
│       ├── NavigationHero.js          navigation, hero, compte à rebours
│       ├── RacesRoutesProgramme.js    courses, GPX, programme
│       ├── VillageParticipateTshirts.js  village, participer, t-shirts
│       ├── RegistrationForm.js        formulaire coureurs + paiement simulé
│       ├── VolunteerForm.js           formulaire bénévoles
│       ├── InfoFaqFooter.js           matériel, accès, FAQ, pied de page
│       ├── ShopView.js                page Shop (#tienda)
│       ├── LiveView.js                page Live (#live)
│       └── SizeGuideDialog.js         guide des tailles international
├── lib/
│   ├── event-data.js           ← prix des courses, produits et packs du Shop
│   └── server/
│       └── handle-submission.js  ← validation + journalisation des formulaires
├── public/                     ← fichiers servis tels quels, à la racine du site
│   ├── images/                 ← les 23 images du site (extraites du fichier unique)
│   ├── gpx/                    ← les 5 parcours GPX téléchargeables
│   └── js/site.js              ← logique interactive : traductions ES/EN/FR/DE,
│                                 courses, Shop, Live, formulaires…
├── package.json                ← dépendances et commandes (dev / build / start)
├── next.config.mjs             ← configuration de Next.js
└── .env.example                ← modèle de variables d'environnement (aucune requise)
```

### Comment la migration a été faite (et pourquoi)

Le site d'origine était un seul fichier : HTML, CSS, JavaScript et images en
base64, tout mélangé. Le réécrire entièrement en React d'un coup aurait risqué de
casser le design. La migration a donc été faite en douceur :

1. Les **images et les GPX** ont été extraits du fichier et mis dans `public/`.
   Le navigateur ne les télécharge que quand il en a besoin, et Vercel les met
   en cache : c'est le plus gros gain de performance.
2. Le **HTML** a été découpé en composants de section (`components/sections/`).
   Chaque composant contient encore son HTML d'origine dans une constante,
   affichée par `HtmlBlock`. Le design est donc exactement le même.
3. Le **CSS** est dans `app/globals.css`, le **JavaScript** interactif
   (traductions, Shop, Live…) dans `public/js/site.js`, chargé par `app/page.js`.
4. Les **formulaires** n'utilisent plus Netlify Forms : ils envoient leurs
   données aux routes API Next.js de ce projet (voir section 4).

### Ce que Next.js apporte en performance

- **Avant** : un seul fichier de plus de 6 Mo à télécharger avant de voir
  quoi que ce soit, images comprises, même celles du bas de la page.
- **Maintenant** : le HTML arrive d'abord, léger ; les images sont des fichiers
  séparés, mis en cache par le CDN de Vercel et chargés au fur et à mesure ;
  le JavaScript est servi séparément et compressé. La page s'affiche donc
  beaucoup plus vite, surtout sur téléphone.
- Bonus : le HTML est généré côté serveur (SSR), donc Google et les partages
  sur les réseaux voient le contenu immédiatement, et chaque modification
  poussée sur GitHub redéploie le site automatiquement sur Vercel.

---

## 3. Pousser le projet sur GitHub

Ces étapes sont à faire par toi, avec ton compte GitHub.

1. Sur [github.com](https://github.com), clique sur **New repository**.
   - Nom : `teide-ultra-week` (par exemple)
   - Visibilité : **Public** ou **Private**, comme tu préfères
   - Ne coche **rien** d'autre (pas de README, pas de .gitignore : le projet les a déjà)
   - Clique sur **Create repository**.
2. Sur ton ordinateur, ouvre un terminal dans le dossier du projet
   (`teide-ultra-week-nextjs`) et lance :

```bash
git init
git add .
git commit -m "Teide Ultra Week : migration Next.js"
git branch -M main
git remote add origin https://github.com/TON-NOM-UTILISATEUR/teide-ultra-week.git
git push -u origin main
```

Remplace `TON-NOM-UTILISATEUR` par ton nom d'utilisateur GitHub.
Le fichier `.gitignore` empêche déjà `node_modules/`, `.next/` et les secrets
d'être poussés : ne les ajoute jamais à la main.

Ensuite, pour chaque modification :

```bash
git add .
git commit -m "Décris ta modification"
git push
```

---

## 4. Déployer sur Vercel

1. Va sur [vercel.com](https://vercel.com) et connecte-toi **avec GitHub**.
2. Clique sur **Add New… > Project**.
3. Choisis ton dépôt `teide-ultra-week` dans la liste, puis **Import**.
4. Vercel détecte Next.js tout seul : laisse les réglages par défaut
   (Framework Preset : **Next.js**, Root Directory : `./`, aucune variable
   d'environnement nécessaire).
5. Clique sur **Deploy**. Au bout d'une minute environ, ton site est en ligne
   à une adresse du type `https://teide-ultra-week.vercel.app`.

À partir de là, **chaque `git push` sur GitHub redéploie le site automatiquement**.
C'est le workflow que les développeurs utilisent tous les jours, et celui que tu
retrouveras en stage.

### Tester les formulaires après le déploiement

Fais une inscription test, une inscription bénévole et une commande Shop sur le
site en ligne. Les envois arrivent dans les **logs** de ton projet Vercel :
projet > onglet **Logs**, cherche `[teide-ultra-week] submission`.
Chaque envoi y apparaît avec son type, une référence, la date et les champs reçus.

---

## 5. Les formulaires, et la suite (base de données, emails)

Aujourd'hui, `lib/server/handle-submission.js` valide chaque envoi, retire tout
champ sensible éventuel, puis le **journalise** dans les logs du serveur.
C'est suffisant pour la démonstration en classe, mais les logs ne sont pas un
endroit où conserver des inscriptions pour de vrai.

Quand tu voudras aller plus loin, deux branchements classiques, à faire dans
`handle-submission.js` à la place du `console.info` :

- **Une base de données** pour conserver les inscriptions et commandes :
  par exemple [Supabase](https://supabase.com) ou [Neon](https://neon.tech)
  (Postgres gratuit pour commencer). Tu créeras une table `submissions`
  et tu y inséreras le `record` déjà construit par la fonction.
- **Un service d'email** pour envoyer une confirmation à l'inscrit :
  par exemple [Resend](https://resend.com). Tu enverras un email à
  `fields.email` avec la référence de l'inscription.

Dans les deux cas, les clés d'accès vont dans les **variables d'environnement** :
en local dans un fichier `.env.local` (voir `.env.example`), et sur Vercel dans
**Settings > Environment Variables**. Ne mets jamais une clé secrète dans le code
ni sur GitHub.

Et si un jour l'événement devenait réel, le paiement passerait par un vrai
prestataire (Stripe, PayPal, Bizum via une banque) : on ne manipule **jamais**
les numéros de carte soi-même.

---

## 6. Prochaines étapes pour apprendre (pendant ou avant ton stage)

Dans l'ordre, du plus simple au plus avancé :

1. **Changer un texte ou un prix** : les prix sont dans `lib/event-data.js`
   (et encore dans `public/js/site.js` pour l'affichage). Modifie, recharge,
   observe. Puis `git commit` + `git push` et regarde Vercel redéployer.
2. **Transformer une section en vrai JSX** : prends un petit composant,
   par exemple `SizeGuideDialog` ou le pied de page dans `InfoFaqFooter`,
   et réécris son HTML en JSX propre au lieu de la constante `html`.
3. **Extraire les traductions** de `public/js/site.js` vers des fichiers
   `lib/i18n/es.js`, `en.js`, `fr.js`, `de.js`, puis les utiliser dans les
   composants React avec un état de langue.
4. **Rendre le Shop et le Live en composants React** avec `useState`
   (panier, classement) au lieu du JavaScript impératif actuel.
5. **Utiliser `next/image`** pour les images : redimensionnement et formats
   modernes automatiques, encore un gain de performance.
6. **Brancher Supabase + Resend** pour de vraies inscriptions conservées
   et des emails de confirmation.

Bon stage, et bon trail 🏔️
