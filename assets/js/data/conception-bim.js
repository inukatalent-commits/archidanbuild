/* =====================================================================
   FICHIER : assets/js/data/conception-bim.js
   RÔLE    : Prestations de la page Conception BIM : titre, texte, tarif estimatif, image et option de galerie de rendus 3D.
   POUR MODIFIER : Grille par standing (calculateur d'honoraires) : liste BIM_STANDINGS en bas du fichier. Tarif : champs price et unit (ex. "2$" et "/ m²"). Mettez price: "Sur devis" et unit: "" si le tarif n'est pas fixe. Images dans assets/images/bim/.
   DONNÉES LUES PAR : pages/conception-bim.js.
   ATTENTION : respectez la syntaxe (guillemets "...", virgules entre les éléments,
   accolades { }). Les chemins d'images sont écrits depuis la RACINE du site
   (ex. "assets/images/projets/p1-1.jpg") : le code ajoute tout seul le « ../ »
   nécessaire dans les pages du dossier pages/.
   ===================================================================== */

// ===== CONCEPTION BIM : prestations et tarifs (page conception-bim.html) =====
// price = montant, unit = unité (ex. "/ m²"). Laissez unit vide et price "Sur devis" si le tarif n'est pas fixe.
// image : déposez vos photos dans le dossier assets/images/bim/ (plan-structure.jpg, reseau-distribution.jpg, rendu-interieur.jpg).
// gallery: true = au clic, ouvre les images de rendus 3D.
const BIM_SERVICES = [
  { icon: "cube", title: "Modélisation BIM", price: "Sur devis", unit: "", level: "Standard",
    image: "assets/images/formations/formation-revit.jpg",
    text: "La modélisation BIM crée une maquette numérique 3D du bâtiment qui regroupe les plans, les quantités et les informations techniques. Elle permet de détecter les erreurs avant le chantier et de mieux maîtriser les coûts et les délais." },
  { icon: "ruler", title: "Conception architecturale", price: "Sur devis", unit: "", level: "Standard", gallery: true,
    image: "assets/images/projets/p3-1.jpg",
    text: "La conception architecturale consiste à imaginer et dessiner votre projet : plans, volumes et façades adaptés à vos besoins, à votre terrain et à votre budget. Touchez la carte pour découvrir nos rendus 3D." },
  { icon: "layers", title: "Plan de structure", price: "2$", unit: "/ m²", level: "Standard",
    image: "assets/images/bim/plan-structure.jpg",
    text: "Le plan de structure définit l’ensemble des éléments porteurs d’un bâtiment, tels que les fondations, poutres, poteaux et dalles. Il garantit la stabilité, la résistance et la sécurité de l’ouvrage tout en assurant une exécution précise des travaux." },
  { icon: "wrench", title: "Réseau de distribution", price: "2$", unit: "/ m²", level: "Standard",
    image: "assets/images/bim/reseau-distribution.jpg",
    text: "Le réseau de distribution regroupe l’ensemble des installations qui assurent l’acheminement de l’eau, de l’électricité ou d’autres fluides vers les différents points d’utilisation d’un bâtiment. Il garantit une distribution efficace, sécurisée et adaptée aux besoins des occupants." },
  { icon: "building", title: "Rendu extérieur", price: "30$", unit: "/ image", level: "Standard",
    image: "assets/images/projets/p4-1.jpg",
    text: "Le rendu extérieur est une visualisation réaliste de l’apparence d’un bâtiment vu de l’extérieur. Il permet de présenter les façades, les matériaux, les volumes et l’intégration du projet dans son environnement avant sa construction." },
  { icon: "monitor", title: "Rendu intérieur", price: "20$", unit: "/ image", level: "Standard",
    image: "assets/images/bim/rendu-interieur.jpg",
    text: "Le rendu intérieur est une représentation visuelle réaliste d’un espace intérieur avant sa réalisation. Il permet de visualiser les matériaux, les couleurs, l’éclairage et l’aménagement, afin de mieux se projeter et de valider les choix de design." }
];

// ===== GRILLE TARIFAIRE PAR STANDING (honoraires de CONCEPTION architecturale / BIM, hors construction) =====
// min / max = prix en USD par m². Mettez la même valeur dans min et max pour un prix fixe ;
// des valeurs différentes (ex. luxe : 20 et 30) donnent une fourchette dans l'estimation.
// desc = courte description affichée sous le nom du standing.
const BIM_STANDINGS = [
  { id: "eco", name: "Standing économique", min: 7, max: 7,
    desc: "Conception simple et fonctionnelle, pensée pour maîtriser le budget : espaces essentiels et solutions courantes." },
  { id: "moyen", name: "Standing moyen", min: 10, max: 10,
    desc: "Bon équilibre entre confort et budget : plans soignés et finitions de qualité courante." },
  { id: "haut", name: "Haut standing", min: 15, max: 15,
    desc: "Conception plus élaborée : volumes travaillés, matériaux et finitions de qualité, détails architecturaux soignés." },
  { id: "luxe", name: "Standing luxe", min: 20, max: 30,
    desc: "Conception haut de gamme sur mesure : architecture exclusive, matériaux nobles et détails très poussés." }
];
