/* =====================================================================
   FICHIER : assets/js/components/project-card.js
   RÔLE    : fabrique le HTML d'une carte de projet (photo, statut, titre, lien).
   UTILISÉ PAR : pages/home.js, pages/projets.js, pages/projet.js
   POUR MODIFIER : le contenu de la carte → le modèle HTML ci-dessous ;
             son apparence → assets/css/style.css (PARTIE 37)
   ===================================================================== */

(function (AB) {
  // Retourne le HTML de la carte du projet « p » (un élément de PROJECTS).
  AB.projectCard = (p) => `
    <a class="card project-card pc" href="${AB.root}pages/projet.html?id=${p.id}">
      <div class="pc-media">
        ${AB.media(AB.thumb(p.images[0]), p.title)}
        <span class="chip-status">${p.status}</span>
        <span class="chip-count">${AB.ic("image")} ${p.images.length}</span>
      </div>
      <div class="body">
        <span class="tag">${p.category}</span>
        <h3>${p.title}</h3>
        <p>${p.short}</p>
        <div class="pc-meta"><span class="pm-loc">${AB.ic("pin")} ${p.location} · ${p.type}</span><span class="link-arrow">Voir le projet →</span></div>
      </div>
    </a>`;
})(window.AB);
