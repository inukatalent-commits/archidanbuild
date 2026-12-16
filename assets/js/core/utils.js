/* =====================================================================
   FICHIER : assets/js/core/utils.js
   RÔLE    : base commune à tout le site. Crée l'objet global « AB » (Archidan Build)
             qui sert de boîte à outils partagée entre tous les fichiers JavaScript :
             page courante, chemins, liens WhatsApp / e-mail, liste du menu.
   POURQUOI : les fichiers JS sont chargés l'un après l'autre par les pages HTML.
             Au lieu d'utiliser des variables « globales » en vrac, chaque fichier
             range ses fonctions dans AB (ex. AB.wa, AB.ic, AB.lightbox).
   CHARGÉ APRÈS : data/site-config.js (pour SITE).   CHARGÉ AVANT : tous les autres.
   ===================================================================== */

window.AB = window.AB || {};
window.AB.features = {};   // fonctions propres à chaque page, enregistrées par assets/js/pages/*.js

(function (AB) {
  /* ----- 01. Page courante et chemins ----- */

  // Nom de la page (attribut data-page de <body>) : sert à surligner le lien actif du menu.
  AB.page = document.body.dataset.page || "";

  // Préfixe pour retrouver la racine du site : "" sur index.html, "../" dans le dossier pages/
  // (attribut data-root de <body>).
  AB.root = document.body.dataset.root || "";

  // Transforme un chemin écrit depuis la racine (ex. "assets/images/logo.png")
  // en chemin valide depuis la page courante.
  AB.url = (path) => AB.root + path;

  /* ----- 02. Liens de contact ----- */

  // Lien WhatsApp avec un message prérempli.
  AB.wa = (msg) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

  // Lien e-mail (mailto:) avec sujet et message préremplis.
  AB.mail = (subject, msg) => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;

  /* ----- 03. Menu du site -----
     Chaque ligne : [adresse de la page, texte affiché, valeur de data-page].
     Pour ajouter une page au menu : ajoutez une ligne ici. */
  AB.links = [
    [AB.root + "index.html", "Accueil", "accueil"],
    [AB.root + "pages/a-propos.html", "À propos", "a-propos"],
    [AB.root + "pages/services.html", "Services", "services"],
    [AB.root + "pages/formation.html", "Formation", "formation"],
    [AB.root + "pages/boutique.html", "Boutique", "boutique"],
    [AB.root + "pages/projets.html", "Réalisations", "projets"],
    [AB.root + "pages/galerie.html", "Galerie", "galerie"],
    [AB.root + "pages/workspace.html", "Workspace", "workspace"],
    [AB.root + "pages/contact.html", "Contact", "contact"]
  ];

  /* ----- 04. Miniatures ----- */

  // Donne l'adresse de la miniature d'une image de projet (même nom, dossier thumbs/).
  AB.thumb = (src) => src.replace("assets/images/projets/", "assets/images/projets/thumbs/");
})(window.AB);
