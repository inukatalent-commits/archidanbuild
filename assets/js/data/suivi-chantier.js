/* =====================================================================
   FICHIER : assets/js/data/suivi-chantier.js
   RÔLE    : Étapes du suivi de chantier et pourcentage de paiement à chaque étape (page Suivi de chantier).
   POUR MODIFIER : Changez title, text et percent. Le total des pourcentages doit faire 100. Icônes disponibles : voir PATHS dans core/icons.js.
   DONNÉES LUES PAR : pages/suivi-chantier.js.
   ATTENTION : respectez la syntaxe (guillemets "...", virgules entre les éléments,
   accolades { }). Les chemins d'images sont écrits depuis la RACINE du site
   (ex. "assets/images/projets/p1-1.jpg") : le code ajoute tout seul le « ../ »
   nécessaire dans les pages du dossier pages/.
   ===================================================================== */

// ===== SUIVI DE CHANTIER : étapes et paiements (page suivi-chantier.html) =====
// Les pourcentages sont une proposition : ajustez-les à vos conditions. Le total doit faire 100.
const SUIVI_ETAPES = [
  { icon: "clipboard", title: "Signature du contrat et lancement", percent: 30,
    text: "Validation des plans, du devis et du planning. Installation du chantier et démarrage des travaux." },
  { icon: "building", title: "Fondations et structure", percent: 25,
    text: "Terrassement, fondations, poteaux et dalles : la base solide de votre bâtiment." },
  { icon: "hammer", title: "Maçonnerie et toiture", percent: 20,
    text: "Élévation des murs et pose de la toiture pour mettre le bâtiment hors d'eau." },
  { icon: "wrench", title: "Second œuvre et finitions", percent: 15,
    text: "Électricité, plomberie, carrelage, peinture et menuiseries." },
  { icon: "key", title: "Réception et remise des clés", percent: 10,
    text: "Visite finale avec vous, correction des éventuelles réserves, puis remise des clés." }
];
