/* =====================================================================
   FICHIER : assets/js/components/header.js
   RÔLE    : construit l'en-tête (logo, menu, bouton burger) et gère le menu mobile.
   POURQUOI : l'en-tête est identique sur toutes les pages. Plutôt que de le recopier
             dans 12 fichiers HTML, chaque page contient seulement
             <div id="site-header"></div> et ce script le remplace par l'en-tête complet.
   POUR MODIFIER : le menu → AB.links dans core/utils.js ; le logo/nom → ci-dessous ;
             l'apparence → assets/css/style.css (PARTIE 16).
   ===================================================================== */

(function (AB) {
  // Insère l'en-tête à la place de <div id="site-header"> et active le bouton menu.
  AB.initHeader = function initHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;

    header.outerHTML = `
    <header class="site-header">
      <div class="nav">
        <a class="brand" href="${AB.root}index.html">
          <img class="brand-logo" src="${AB.url("assets/images/brand/logo-nav.png")}" alt="" onerror="this.style.display='none'">
          <span class="brand-words">
            <span class="brand-title">Archidan Build</span>
            <span class="brand-sub">Constructing the Future</span>
          </span>
        </a>
        <nav class="nav-links" id="navlinks">
          ${AB.links.map(l => `<a href="${l[0]}" class="${l[2] === AB.page ? "active" : ""}">${l[1]}</a>`).join("")}
          ${AB.socialRow("nav-social")}
        </nav>
        <button class="burger" aria-label="Menu" aria-expanded="false" id="burger"><span></span><span></span><span></span></button>
      </div>
    </header>`;

    const burger = document.getElementById("burger"), menu = document.getElementById("navlinks");

    // Ouvre / ferme le menu mobile au clic sur le bouton burger.
    burger.onclick = () => {
      const open = menu.classList.toggle("open");
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", open);
    };

    // Referme le menu quand on clique sur un de ses liens.
    menu.querySelectorAll("a").forEach(l => l.addEventListener("click", () => { menu.classList.remove("open"); burger.classList.remove("is-open"); }));
  };
})(window.AB);
