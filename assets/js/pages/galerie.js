/* =====================================================================
   FICHIER : assets/js/pages/galerie.js
   RÔLE    : Page Galerie : mosaïque de photos avec filtres (Tous, Rendus 3D, Chantiers) et agrandissement dans la visionneuse.
   POUR MODIFIER : Filtres : la liste gcats. Photos : toutes celles des projets (data/projets.js) ; REAL_PHOTOS = photos de chantier réelles, le reste = rendus 3D.
   DONNÉES : GALLERY (data/projets.js)
   FONCTIONNEMENT : ce fichier enregistre une fonction dans AB.features ; main.js l'appelle
             au chargement. La fonction ne fait rien si l'élément visé n'existe pas dans la page.
   ===================================================================== */

(function (AB) {
  // Construit la galerie dans <div id="gallery"> avec ses filtres.
  AB.features.gallery = function gallery() {
    const gallery = document.getElementById("gallery");
    if (!gallery) return;

    const gf = document.getElementById("gallery-filters");
    const gcats = ["Tous", "Rendus 3D", "Chantiers"];
    let gcur = "Tous";

    // Redessine les filtres et les vignettes ; un clic sur une vignette ouvre la visionneuse.
    const renderGallery = () => {
      const items = GALLERY.filter(g => gcur === "Tous" || g.cat === gcur);
      gf.innerHTML = gcats.map(c => `<button class="chip ${c === gcur ? "active" : ""}" data-c="${c}">${c}</button>`).join("");
      gf.querySelectorAll("button").forEach(b => b.onclick = () => { gcur = b.dataset.c; renderGallery(); });
      gallery.innerHTML = items.map((g, i) => `<figure class="gitem" data-index="${i}" title="${g.title}"><img src="${AB.url(AB.thumb(g.src))}" alt="${g.title}" loading="lazy" onerror="this.parentNode.remove()"></figure>`).join("");
      gallery.querySelectorAll(".gitem").forEach(f => f.onclick = () => AB.lightbox.open(items.map(x => x.src), Number(f.dataset.index)));
    };
    renderGallery();
  };
})(window.AB);
