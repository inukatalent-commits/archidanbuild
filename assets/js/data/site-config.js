/* =====================================================================
   FICHIER : assets/js/data/site-config.js
   RÔLE    : Coordonnées de l'entreprise (téléphone, WhatsApp, e-mail, adresse, réseaux sociaux), utilisées dans l'en-tête, le pied de page, la page Contact et les boutons WhatsApp.
   POUR MODIFIER : Changez les valeurs entre guillemets. Le numéro WhatsApp s'écrit SANS le « + » et sans espaces. Laissez un réseau vide ("") pour le masquer.
   DONNÉES LUES PAR : components/header.js, components/footer.js, components/site-info.js, pages/contact.js.
   ATTENTION : respectez la syntaxe (guillemets "...", virgules, accolades { }).
   ===================================================================== */

const SITE = {
  name: "Archidan Build",
  slogan: "Constructing the Future",
  city: "Goma, RD Congo",
  address: "Goma, Nord-Kivu, RD Congo", // TODO : adresse exacte (avenue, quartier)
  hours: "Lun – Sam : 8h – 17h",         // laisser vide ("") pour masquer
  phone: "+243 974 984 508",
  whatsapp: "243974984508",             // numéro WhatsApp sans le +
  email: "archidanbuildconstructingthefu@gmail.com",
  youtube: "https://youtube.com/@archidanbuildconstructingthefu",
  facebook: "https://www.facebook.com/profile.php?id=61585416454369",
  instagram: "https://www.instagram.com/archidan_build",
  tiktok: "https://www.tiktok.com/@archidan_build",
  linkedin: "https://www.linkedin.com/in/archidan-build-constructing-the-future-3559b738b"
};
