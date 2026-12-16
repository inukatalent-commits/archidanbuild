# ARCHIDAN BUILD — Guide du développeur

Site vitrine d'Archidan Build (Goma, RD Congo) : construction, BIM, suivi de chantier, formations, boutique de matériaux.
Site **statique** : HTML + CSS + JavaScript, sans framework ni base de données. Il suffit de déposer les fichiers sur l'hébergement.

---

## 1. Architecture des dossiers

```
ARCHIDAN-BUILD/
├── index.html                  Page d'accueil
├── pages/                      Toutes les autres pages
│   ├── a-propos.html           Page À propos (présentation, mission, chiffres, valeurs)
│   ├── services.html
│   ├── formation.html
│   ├── boutique.html
│   ├── projets.html            Liste des réalisations
│   ├── projet.html             Fiche d'un projet (reçoit ?id=N)
│   ├── galerie.html
│   ├── workspace.html
│   ├── conception-bim.html
│   ├── suivi-chantier.html
│   └── contact.html
├── assets/
│   ├── css/
│   │   └── style.css           TOUS les styles, dans UN seul fichier (43 parties numérotées, sommaire en tête)
│   ├── js/                     TOUT le JavaScript
│   │   ├── main.js             chef d'orchestre (toujours le dernier script)
│   │   ├── core/               utils.js (outils communs), icons.js (icônes et images)
│   │   ├── components/         header, footer, lightbox, carte projet, infos du site, animations
│   │   ├── pages/              un fichier par page (boutique.js, formation.js…)
│   │   └── data/               VOS CONTENUS : coordonnées, projets, produits, formations, BIM, suivi
│   └── images/
│       ├── brand/              logo.png, logo-nav.png
│       ├── heroes/             grandes photos des bandeaux (hero.jpg = accueil)
│       ├── logos-logiciels/    logos AutoCAD, Revit, etc.
│       ├── formations/         visuels des formations
│       ├── projets/            photos des projets (+ thumbs/ = miniatures du même nom)
│       ├── produits/           photos de la boutique
│       ├── bim/                visuels de la page BIM
│       └── outils/
├── .htaccess                   Compression + cache (facultatif, Apache/LiteSpeed)
└── README.md                   Ce guide
```

### Comment les fichiers communiquent

1. Une page HTML charge `assets/css/style.css`, puis ses scripts en bas de page.
2. `style.css` contient tous les styles, rangés en **parties numérotées dans un ordre précis**.
3. Les scripts se chargent dans cet ordre : `data/*.js` (contenus) → `core/` → `components/` → `pages/<page>.js` → `main.js`.
4. `main.js` construit l'en-tête et le pied de page, lance la fonction propre à la page, puis les animations.
5. Tous les fichiers JS partagent un objet global nommé **`AB`** (`AB.wa()`, `AB.ic()`, `AB.lightbox`…) défini dans `core/utils.js`.

> **Pourquoi pas de `type="module"` ?** Les modules JavaScript ne fonctionnent pas si on ouvre le site en double-cliquant sur le fichier (protocole `file://`). Avec des scripts classiques, vous pouvez tester sur votre ordinateur comme sur Hostinger.

---

## 2. Le fichier CSS unique et sa règle d'or

Tous les styles sont dans **`assets/css/style.css`** (environ 1 100 lignes). Il commence par un **sommaire** de 43 parties numérotées ; chaque partie a un bandeau `PARTIE NN — NOM` avec son rôle et où la modifier. Pour y aller : **Ctrl+F** puis « PARTIE 25 » ou le nom.

**L'ordre est important.** Quand deux règles visent le même élément, **la dernière écrite gagne**. Le site a été construit par couches successives (première version, refonte, nouvelles sections) : certaines règles du haut sont volontairement écrasées par des règles plus bas. L'ordre actuel va du plus général au plus spécifique :

1. Variables (couleurs), puis fondations (reset, typographie, accessibilité, animations)
2. Structure et composants communs (en-tête, bandeaux, boutons, cartes, formulaires, pied de page)
3. Styles propres à chaque page (boutique, formation, contact, BIM…), en fin de fichier
4. Utilitaires

**Conséquences pratiques**
- Pour modifier un élément, cherchez-le dans la **partie la plus basse** qui le mentionne (exemple : les boutons sont définis en PARTIE 03, puis recolorés en turquoise en PARTIE 25 → c'est la 25 qui compte).
- Dans le navigateur : clic droit → *Inspecter* → l'onglet Styles indique la ligne exacte de chaque règle.
- Pour un nouveau style propre à une page, ajoutez-le à la fin de la partie de cette page (section « PAGES »).
- Ne déplacez pas de parties entières : le rendu pourrait changer.

---

## 3. Rôle de chaque fichier

### HTML
| Fichier | Rôle |
|---|---|
| `index.html` | Accueil : bandeau, outils maîtrisés, atouts, projets récents, activités, contact |
| `pages/a-propos.html` | Présentation de l'entreprise, mission, chiffres clés, domaines, valeurs |
| `pages/services.html` | 8 services (cartes cliquables) |
| `pages/formation.html` | Organisation des sessions + catalogue de formations |
| `pages/boutique.html` | Recherche, filtres et grille de matériaux |
| `pages/projets.html` / `projet.html` | Liste des réalisations / fiche d'un projet |
| `pages/galerie.html` | Mosaïque de photos |
| `pages/conception-bim.html` | Prestations BIM et tarifs |
| `pages/suivi-chantier.html` | Étapes de réalisation et paiements |
| `pages/workspace.html` | Espace de travail |
| `pages/contact.html` | Coordonnées, formulaire, carte, FAQ |

Chaque page porte `<body data-page="…" data-root="…">` : `data-page` surligne le menu, `data-root` vaut `""` sur l'accueil et `"../"` dans `pages/` (il sert à retrouver la racine).
L'en-tête et le pied de page ne sont **pas** écrits dans chaque page : ils sont insérés par JavaScript à la place de `<div id="site-header">` et `<div id="site-footer">`.

### CSS
Un seul fichier, `assets/css/style.css`, découpé en 43 parties (voir son sommaire). Repères principaux :

| Parties | Contenu |
|---|---|
| 01 | Variables : couleurs, ombres, arrondis |
| 02, 13, 18, 31, 32 | Fondations : reset, adaptations tablette/mobile, typographie, accessibilité, animations |
| 03, 06–10, 14, 15, 20, 23, 25–27, 29, 33 | Composants : boutons, cartes, filtres, formulaires, visionneuse, icônes… |
| 04, 11, 16, 19, 21, 22, 24, 30 | Structure : en-tête, pied de page, bandeau des pages |
| 05, 17, 28, 44 | Bandeau d'accueil (hero) + diaporama d'images |
| 34–42 | Pages : boutique, formation, organisation, projets, projet, galerie, contact, conception BIM, suivi de chantier |
| 43 | Utilitaires (petites marges) |

### JavaScript
| Fichier | Rôle |
|---|---|
| `main.js` | Appelle tout dans le bon ordre |
| `core/utils.js` | Page courante, chemins, liens WhatsApp / e-mail, **liste du menu** |
| `core/icons.js` | Icônes SVG, fabrication des images avec repli, rangée de réseaux sociaux |
| `components/header.js` / `footer.js` | En-tête + menu mobile / pied de page + bouton WhatsApp flottant |
| `components/lightbox.js` | Visionneuse d'images plein écran |
| `components/project-card.js` | Carte de projet |
| `components/site-info.js` | Coordonnées dynamiques, boutons WhatsApp (`data-wa`), icônes (`data-i`) |
| `components/motion.js` | Animations (défilement, compteurs, fondu entre pages) |
| `pages/*.js` | Une fonction par page (voir l'en-tête de chaque fichier) |
| `data/*.js` | Vos contenus (voir §4) |

---

## 4. Comment faire… (recettes)

### Retrouver une page
Accueil = `index.html` ; toutes les autres sont dans `pages/`. Le nom du fichier reprend le nom de la page.

### Modifier un texte
- Texte écrit dans la page (titres, paragraphes) → ouvrez le fichier HTML et cherchez-le (Ctrl+F).
- Texte qui vient d'une liste (projets, produits, formations, BIM, étapes) → fichier de `assets/js/data/`.
- Texte de l'en-tête / pied de page → `components/header.js` / `footer.js`.

### Modifier les prix des formations
`assets/js/data/formations.js` : champs `student` et `pro`, toujours des montants **par mois** (la page ajoute « /mois »). La note sur le paiement par tranches est dans `pages/formation.html` (classe `pay-note`).

### Modifier les coordonnées (téléphone, e-mail, réseaux)
`assets/js/data/site-config.js`. Le numéro WhatsApp s'écrit sans `+` ni espaces. Tout le site se met à jour (menu, pied de page, contact, boutons).

### Changer une couleur
- Couleur de marque : `assets/css/style.css` (PARTIE 01) (`--teal`, `--ink`, `--navy`…).
- Couleur propre à un bloc : ouvrez le fichier CSS de ce bloc (voir §3) et cherchez `color` / `background`. Certains codes couleur (ex. `#2f55a4`) sont écrits directement dans certains fichiers de pages.

### Remplacer une image
Gardez le **même nom de fichier** et le même dossier : remplacez simplement le fichier dans `assets/images/…`. Pour un projet, remplacez aussi la miniature dans `projets/thumbs/`. Si vous changez de nom, modifiez aussi le chemin dans `data/*.js` ou dans le HTML/CSS.
Photo de fond d'une page : `assets/css/style.css` PARTIE 19 (accueil : PARTIE 17).

### Modifier une taille / un espacement
Ouvrez le fichier CSS du bloc (inspecteur du navigateur → fichier + ligne), changez `padding`, `margin`, `font-size`, `gap`, `width`…

### Ajouter une section à une page
1. Dans le HTML, copiez une section voisine (`<section>…</section>`) et changez son contenu.
2. Si elle a besoin d'un style nouveau, ajoutez-le à la fin de la partie de cette page dans `assets/css/style.css` (section « PAGES »).

### Ajouter une nouvelle page
1. Copiez une page simple (ex. `pages/workspace.html`) et renommez-la.
2. Changez `<title>`, les `<meta>`, `data-page="…"` et le contenu. Gardez `data-root="../"` et les balises `<script>`.
3. Ajoutez-la au menu : une ligne dans `AB.links` (`assets/js/core/utils.js`).
4. Pour un bandeau photo : ajoutez une ligne `body[data-page="…"]{--hero-img:url(…)}` dans `assets/css/style.css` (PARTIE 19).
5. Si la page a du JavaScript propre : créez `assets/js/pages/ma-page.js` (copiez-en un), chargez-le avant `main.js`, et ajoutez son nom dans `PAGE_FEATURES` de `main.js`.

### Modifier une animation
- Effets visuels (durées, courbes) : `assets/css/style.css` (PARTIE 32).
- Apparition au défilement, compteurs, fondu entre pages : `assets/js/components/motion.js` (commentaires en tête de fichier).
- Elles se désactivent automatiquement chez les visiteurs qui ont choisi « réduire les animations ».

### Intervenir sur une fonctionnalité JavaScript
Repérez la page, ouvrez `assets/js/pages/<page>.js` : chaque fonction est commentée. Les contenus qu'elle affiche viennent de `data/`.

### Modifier les services
Page Services : cartes écrites dans `pages/services.html`. Page BIM : `data/conception-bim.js`. Suivi de chantier : `data/suivi-chantier.js` (le total des pourcentages doit faire 100).

### Modifier les contenus BIM
`assets/js/data/conception-bim.js` : `title`, `text`, `price`, `unit` (ex. `"2$"` + `"/ m²"`), `image`. `gallery: true` ouvre les rendus 3D au clic.

### Modifier les matériaux de la boutique
`assets/js/data/boutique.js` : copiez une ligne `{ id: …, name: …, category: …, unit: …, price: …, image: …, fit: … }`, changez l'`id` (unique) et déposez la photo dans `assets/images/produits/`. La `category` doit être l'une des catégories de `CATEGORIES`.

### Ajouter un projet
`assets/js/data/projets.js` : copiez un bloc de `PROJECTS`, changez l'`id` et les textes. Déposez les photos dans `assets/images/projets/` **et** leurs miniatures (même nom, plus petites) dans `assets/images/projets/thumbs/`.

### Modifier le formulaire de contact
Champs : `pages/contact.html`. Comportement (validation, message WhatsApp ou e-mail) : `assets/js/pages/contact.js`. Il fonctionne **sans serveur** : à l'envoi, WhatsApp ou le client e-mail du visiteur s'ouvre avec le message prérempli.

---

## 5. Tester le site

- **Simple** : double-cliquez sur `index.html` (tout fonctionne en local, sauf la carte Google qui demande Internet).
- **Comme sur un vrai serveur** (recommandé) : dans le dossier du projet, lancez `python3 -m http.server 8000` puis ouvrez `http://localhost:8000`.
- Après chaque modification : rechargez avec **Ctrl+F5**, ouvrez la console (**F12 → Console**) et vérifiez qu'aucune ligne rouge n'apparaît.
- Testez aussi en mode téléphone : F12 → icône « appareil mobile ».

## 6. Déployer sur Hostinger

1. hPanel → **Sites web** → votre domaine → **Gestionnaire de fichiers** → dossier `public_html`.
2. Supprimez le fichier par défaut (`default.php`) s'il existe.
3. Envoyez **le contenu** du dossier `ARCHIDAN-BUILD` (pas le dossier lui-même) : `index.html`, `pages/`, `assets/`, `.htaccess`. (Astuce : envoyez un `.zip` puis utilisez *Extraire*.)
4. Vérifiez que `index.html` est directement dans `public_html`, puis ouvrez votre domaine.
5. Activez le certificat **SSL** (HTTPS) dans hPanel.
6. Si le site s'affiche mal après une mise à jour : videz le cache (Ctrl+F5). Si une erreur 500 apparaît, supprimez `.htaccess` (il est facultatif).

> Tous les chemins sont **relatifs** : le site fonctionne à la racine d'un domaine comme dans un sous-dossier.

---

## 7. À compléter / bon à savoir

- `data/site-config.js` : l'adresse exacte (`address`) et les horaires (`hours`) sont encore à renseigner.
- La carte Google Maps de la page Contact est chargée depuis Internet (service Google).
- Le site utilise les polices du système (Roboto si présente, sinon Segoe UI / Arial) : aucun fichier de police à héberger.
- Les icônes sont des SVG écrits dans `core/icons.js` : pas de dossier d'icônes séparé.

---

## 10. Administration des contenus (projets, boutique, formations)

Une page `admin/` permet à l'équipe d'Archidan Build d'ajouter, modifier ou supprimer des projets, des produits et des formations **sans toucher au code**. Elle fonctionne uniquement quand le site est hébergé (GitHub + Netlify), pas en double-cliquant sur un fichier.

**Comment ça marche**
- Les contenus sont stockés dans `content/projets.json`, `content/produits.json` et `content/formations.json`.
- À chaque publication, Netlify lance `scripts/build-data.js` (voir `netlify.toml`) : il régénère `assets/js/data/projets.js`, `boutique.js` et `formations.js` que le site lit, crée les miniatures des projets et réduit les photos trop grandes (1600 px max).
- Les fichiers `.js` générés restent dans le dépôt : le site continue donc de s'ouvrir par double-clic en local.
- ⚠ Ne modifiez plus à la main `projets.js`, `boutique.js` ni `formations.js` : ils sont écrasés à la publication. Modifiez les fichiers `content/*.json` (ou utilisez l'administration), puis lancez `node scripts/build-data.js` si vous voulez les régénérer en local.

**Mise en service (une seule fois)**
1. Mettre le site sur un dépôt GitHub et le relier à Netlify (build : `npm install && node scripts/build-data.js`, publication : `.`).
2. Dans `admin/config.yml`, remplacer `VOTRE-COMPTE-GITHUB/NOM-DU-DEPOT` par le vrai dépôt (et `main` si la branche porte un autre nom).
3. Donner un accès en écriture au dépôt GitHub aux personnes qui géreront les contenus (chaque personne se connecte avec son compte GitHub sur `adresse-du-site/admin`).

**Ajouter une catégorie de produits** : l'ajouter dans la liste `options` de `admin/config.yml` (collection boutique) et, pour choisir sa place dans les filtres, dans la liste `ORDER` de `scripts/build-data.js`.
