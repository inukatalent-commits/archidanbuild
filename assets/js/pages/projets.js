/* =====================================================================
   FICHIER : assets/js/pages/projets.js
   RÔLE    : Page Réalisations : liste de tous les projets avec filtres (Tous, Rendus 3D, catégories).
   POUR MODIFIER : Filtres : la liste cats. Le filtre « Rendus 3D » peut être ouvert directement avec projets.html?filtre=3d. Cartes : components/project-card.js.
   DONNÉES : PROJECTS (data/projets.js)
   FONCTIONNEMENT : ce fichier enregistre une fonction dans AB.features ; main.js l'appelle
             au chargement. La fonction ne fait rien si l'élément visé n'existe pas dans la page.
   ===================================================================== */

(function (AB) {
  // Affiche les filtres et la grille de projets dans <div id="all-projects">.
  AB.features.projectsList = function projectsList() {
    const allProjects = document.getElementById("all-projects");
    if (!allProjects) return;

    const pf = document.getElementById("project-filters");
    const cats = ["Tous", "Rendus 3D", ...new Set(PROJECTS.map(p => p.category))];

    // Un projet correspond-il au filtre choisi ?
    const matches = (p, c) => c === "Tous" || (c === "Rendus 3D" ? p.status === "Rendu 3D" : p.category === c);

    // Filtre actif au départ (« Rendus 3D » si l'adresse contient ?filtre=3d).
    let cur = new URLSearchParams(location.search).get("filtre") === "3d" ? "Rendus 3D" : "Tous";

    // Redessine les boutons-filtres puis la liste de projets filtrée.
    const renderProjects = () => {
      pf.innerHTML = cats.map(c => `<button class="chip ${c === cur ? "active" : ""}" data-c="${c}">${c}</button>`).join("");
      pf.querySelectorAll("button").forEach(b => b.onclick = () => { cur = b.dataset.c; renderProjects(); });
      allProjects.innerHTML = PROJECTS.filter(p => matches(p, cur)).map(AB.projectCard).join("");
    };
    renderProjects();
  };
})(window.AB);
