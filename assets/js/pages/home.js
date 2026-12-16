/* =====================================================================
   FICHIER : assets/js/pages/home.js
   RÔLE    : Page d'accueil : affiche les 3 projets récents ET fait tourner le diaporama d'images du bandeau (toutes les 5 secondes).
   POUR MODIFIER : Nombre de projets : slice(0, 3). Durée d'une image : SLIDE_MS (en ms) — pensez à changer aussi 5s dans .hero-dots (PARTIE 44 du CSS). Images : index.html. Contenu des cartes : components/project-card.js. Projets : data/projets.js.
   DONNÉES : PROJECTS (data/projets.js)
   FONCTIONNEMENT : ce fichier enregistre une fonction dans AB.features ; main.js l'appelle
             au chargement. La fonction ne fait rien si l'élément visé n'existe pas dans la page.
   ===================================================================== */

(function (AB) {
  // Remplit <div id="home-projects"> avec les 3 premiers projets.
  AB.features.homeProjects = function homeProjects() {
    const homeProjects = document.getElementById("home-projects");
    if (homeProjects) homeProjects.innerHTML = PROJECTS.slice(0, 3).map(AB.projectCard).join("");
  };

  // Diaporama du bandeau d'accueil : une image de plus toutes les SLIDE_MS millisecondes.
  const SLIDE_MS = 5000;
  AB.features.heroSlider = function heroSlider() {
    const slides = Array.from(document.querySelectorAll(".hero-slide"));
    const dots = Array.from(document.querySelectorAll(".hero-dots button"));
    if (slides.length < 2) return;

    let index = 0, timer = null;

    // Affiche l'image n° i (et redémarre la barre de progression du point correspondant).
    function show(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle("is-active", k === index));
      dots.forEach((d, k) => {
        d.classList.remove("is-active");
        if (k === index) { void d.offsetWidth; d.classList.add("is-active"); }
      });
    }
    function start() { stop(); timer = setInterval(() => show(index + 1), SLIDE_MS); }
    function stop() { if (timer) clearInterval(timer); timer = null; }

    dots.forEach((d, k) => d.addEventListener("click", () => { show(k); start(); }));

    // Met le diaporama en pause quand l'onglet n'est pas visible.
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop(); else { show(index); start(); }
    });

    show(0);
    start();
  };
})(window.AB);
