/* =====================================================================
   FICHIER : assets/js/main.js      (TOUJOURS le dernier script chargé)
   RÔLE    : chef d'orchestre. Appelle, dans le bon ordre, les fonctions définies
             par les autres fichiers JavaScript.
   POURQUOI L'ORDRE EST IMPORTANT :
             1. l'en-tête et le pied de page sont construits en premier ;
             2. puis le contenu propre à la page (projets, boutique, formulaire…) ;
             3. puis les éléments qui dépendent du contenu déjà créé
                (coordonnées, boutons WhatsApp, icônes) ;
             4. enfin les animations, qui doivent voir la page terminée.
   AJOUTER UNE FONCTIONNALITÉ DE PAGE : créez assets/js/pages/ma-page.js (qui déclare
             AB.features.maFonction), chargez-le dans la page HTML, et ajoutez son nom
             dans la liste PAGE_FEATURES ci-dessous.
   ===================================================================== */

(function (AB) {
  /* ----- 01. Structure commune à toutes les pages ----- */
  AB.initHeader();
  AB.initFooter();

  /* ----- 02. Fonctionnalités propres à chaque page -----
     Chaque fonction se contente de ne rien faire si sa page n'est pas celle affichée. */
  const PAGE_FEATURES = [
    "homeProjects",   // accueil : projets récents
    "heroSlider",     // accueil : diaporama d'images du bandeau
    "projectsList",   // réalisations : liste + filtres
    "projectDetail",  // fiche projet
    "shop",           // boutique
    "courses",        // formations
    "bimServices",    // conception BIM : cartes de prestations
    "bimTarifs",      // conception BIM : calculateur d'honoraires par standing
    "suivi",          // suivi de chantier
    "gallery",        // galerie
    "contactForm"     // formulaire de contact
  ];
  PAGE_FEATURES.forEach((name) => { if (AB.features[name]) AB.features[name](); });

  /* ----- 03. Éléments qui dépendent des données du site ----- */
  AB.initSiteInfo();
  AB.initWhatsappButtons();
  AB.initIcons();

  /* ----- 04. Animations (toujours en dernier) ----- */
  AB.initMotion();
})(window.AB);
