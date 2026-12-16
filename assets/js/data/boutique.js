/* =====================================================================
   FICHIER : assets/js/data/boutique.js
   RÔLE    : Catalogue de la boutique (PRODUCTS) et filtres (CATEGORIES), lus depuis content/boutique.json.
   POUR MODIFIER : ne modifiez plus ce fichier. Connectez-vous à /admin/ → « Boutique ».
   DONNÉES LUES PAR : pages/boutique.js.
   NOTES   : l'ordre des filtres est celui de la liste ORDRE ci-dessous. Une catégorie absente de
             cette liste est ajoutée à la fin (ajoutez-la aussi dans admin/config.yml pour pouvoir la choisir).
   ===================================================================== */

const PRODUCTS = ((CMS_LOAD("content/boutique.json") || {}).produits || []).map((p, i) => Object.assign({}, p, {
  id: i + 1,
  image: CMS_PATH(p.image),
  fit: p.fit === "contain" ? "contain" : "cover",
  price: p.price || "Sur demande",
  unit: p.unit || ""
}));

const ORDRE = ["Gros œuvre", "Maçonnerie", "Toiture", "Finition", "Menuiserie", "Plomberie", "Électricité", "Outillage", "Quincaillerie"];
const presentes = [...new Set(PRODUCTS.map(p => p.category))];
const CATEGORIES = ["Tous", ...ORDRE.filter(c => presentes.includes(c)), ...presentes.filter(c => !ORDRE.includes(c))];
