/* =====================================================================
   FICHIER : assets/js/data/projets.js
   RÔLE    : Liste des réalisations (PROJECTS) et galerie photos (GALLERY), lues depuis content/projets.json.
   POUR MODIFIER : ne modifiez plus ce fichier. Connectez-vous à /admin/ → « Projets ».
   DONNÉES LUES PAR : pages/home.js, pages/projets.js, pages/projet.js, pages/galerie.js, pages/conception-bim.js.
   NOTES   : le numéro (id) d'un projet est sa position dans la liste (le 1er de la liste = n°1).
             Les 3 premiers projets de la liste sont ceux affichés sur l'accueil.
   ===================================================================== */

const PROJECTS = ((CMS_LOAD("content/projets.json") || {}).projets || []).map((p, i) => {
  const images = (p.images || []).map(CMS_PATH);
  return Object.assign({}, p, {
    id: i + 1,
    category: p.category || "Construction",
    type: p.type || "", status: p.status || "", location: p.location || "",
    short: p.short || "", description: p.description || "",
    images: images.length ? images : ["assets/images/brand/aucune-image.jpg"]
  });
});

// ===== GALERIE : chaque image de chaque projet (« Chantiers » si le projet est coché « photos de chantier », sinon « Rendus 3D ») =====
const GALLERY = PROJECTS.flatMap(p => p.images.map(src => ({ src, title: p.title, cat: p.chantier ? "Chantiers" : "Rendus 3D" })));
