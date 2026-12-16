/* =====================================================================
   FICHIER : assets/js/pages/projet.js
   RÔLE    : Fiche d'un projet (pages/projet.html?id=N) : grande image, miniatures, description, infos, bouton « projet similaire » et autres réalisations.
   POUR MODIFIER : Texte des infos : modèle HTML ci-dessous. Message WhatsApp : appel à AB.wa(). Contenus : data/projets.js.
   DONNÉES : PROJECTS (data/projets.js). Le projet affiché est choisi par ?id= dans l'adresse.
   FONCTIONNEMENT : ce fichier enregistre une fonction dans AB.features ; main.js l'appelle
             au chargement. La fonction ne fait rien si l'élément visé n'existe pas dans la page.
   ===================================================================== */

(function (AB) {
  // Construit la fiche du projet demandé dans <div id="project-detail">.
  AB.features.projectDetail = function projectDetail() {
    const detail = document.getElementById("project-detail");
    if (!detail) return;

    // Projet à afficher : celui de ?id=, sinon le premier.
    const id = new URLSearchParams(location.search).get("id");
    const p = PROJECTS.find(x => String(x.id) === id) || PROJECTS[0];
    let cur = 0;
    document.title = `${p.title} | ${SITE.name}`;

    detail.innerHTML = `
      <div>
        <div class="main-shot" id="main-shot" title="Agrandir"></div>
        ${p.images.length > 1 ? `<div class="thumbs-row">${p.images.map((src, i) => `<button class="thumb" data-index="${i}" aria-label="Image ${i + 1}">${AB.media(AB.thumb(src), p.title)}</button>`).join("")}</div>` : ""}
      </div>
      <div>
        <span class="tag">${p.category}</span>
        <h2>${p.title}</h2>
        <p class="lead">${p.description}</p>
        <ul class="info-list">
          <li><span>Type</span><span>${p.type}</span></li>
          <li><span>Statut</span><span>${p.status}</span></li>
          <li><span>Lieu</span><span>${p.location}</span></li>
          <li><span>Visuels</span><span>${p.images.length}</span></li>
        </ul>
        <a class="btn" href="${AB.wa("Bonjour, je souhaite un projet similaire à : " + p.title)}" target="_blank" rel="noopener">Demander un projet similaire</a>
        <a class="btn btn-outline btn-retour" href="projets.html">Retour</a>
      </div>`;

    const main = document.getElementById("main-shot");

    // Affiche la grande image numéro i et met en évidence sa miniature.
    const setMain = (i) => {
      cur = i;
      main.innerHTML = AB.media(p.images[i], p.title) + (p.images.length > 1 ? '<span class="zoom-hint">Cliquer pour agrandir</span>' : '<span class="zoom-hint">Cliquer pour agrandir</span>');
      detail.querySelectorAll(".thumb").forEach((t, k) => t.classList.toggle("active", k === i));
    };
    setMain(0);

    main.onclick = () => AB.lightbox.open(p.images, cur);
    detail.querySelectorAll(".thumb").forEach(t => t.onclick = () => setMain(Number(t.dataset.index)));

    // « Autres réalisations » : 3 autres projets.
    const others = document.getElementById("other-projects");
    if (others) others.innerHTML = PROJECTS.filter(x => x.id !== p.id).slice(0, 3).map(AB.projectCard).join("");
  };
})(window.AB);
