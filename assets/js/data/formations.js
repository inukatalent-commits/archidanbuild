/* =====================================================================
   FICHIER : assets/js/data/formations.js
   RÔLE    : Catalogue des formations logicielles (COURSES), lu depuis content/formations.json.
   POUR MODIFIER : ne modifiez plus ce fichier. Connectez-vous à /admin/ → « Formations ».
   DONNÉES LUES PAR : pages/formation.js et pages/home.js (compteur « Formations logicielles »).
   NOTES   : les prix (étudiant / pro) sont des montants PAR MOIS : la page ajoute « /mois ».
   ===================================================================== */

const COURSES = ((CMS_LOAD("content/formations.json") || {}).formations || []).map(c => Object.assign({}, c, {
  logo: CMS_PATH(c.logo),
  image: CMS_PATH(c.image),
  color: c.color || "#2b2b2b",
  points: c.points || []
}));
