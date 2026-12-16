/* =====================================================================
   FICHIER : assets/js/components/lightbox.js
   RÔLE    : visionneuse d'images plein écran (agrandir une photo, passer à la suivante
             avec les boutons ou les flèches du clavier, fermer avec Échap).
   UTILISATION : AB.lightbox.open(listeDeChemins, indexDeDépart)
   UTILISÉ PAR : pages/projet.js, pages/galerie.js, pages/conception-bim.js
   POUR MODIFIER : apparence → assets/css/style.css (PARTIE 14)
   ===================================================================== */

(function (AB) {
  AB.lightbox = (() => {
    let list = [], idx = 0, el = null;

    // Affiche l'image courante et met à jour le compteur « 2 / 8 ».
    const show = () => { el.querySelector("img").src = AB.url(list[idx]); el.querySelector(".lb-count").textContent = (idx + 1) + " / " + list.length; };

    // Passe à l'image suivante (n = 1) ou précédente (n = -1), en boucle.
    const step = (n) => { idx = (idx + n + list.length) % list.length; show(); };

    // Ferme la visionneuse.
    const close = () => el.classList.remove("open");

    // Construit la visionneuse une seule fois, à la première ouverture.
    const build = () => {
      el = document.createElement("div");
      el.className = "lb";
      el.innerHTML = '<button class="lb-close" aria-label="Fermer">×</button><button class="lb-nav lb-prev" aria-label="Précédent">‹</button><img alt=""><button class="lb-nav lb-next" aria-label="Suivant">›</button><span class="lb-count"></span>';
      document.body.appendChild(el);
      el.querySelector(".lb-close").onclick = close;
      el.querySelector(".lb-prev").onclick = (e) => { e.stopPropagation(); step(-1); };
      el.querySelector(".lb-next").onclick = (e) => { e.stopPropagation(); step(1); };
      el.onclick = (e) => { if (e.target === el) close(); };
      document.addEventListener("keydown", (e) => {
        if (!el.classList.contains("open")) return;
        if (e.key === "Escape") close();
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      });
    };

    return { open(l, i) { if (!el) build(); list = l; idx = i; show(); el.classList.add("open"); } };
  })();
})(window.AB);
