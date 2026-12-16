/* =====================================================================
   FICHIER : assets/js/pages/boutique.js
   RÔLE    : Page Boutique : recherche, filtres par catégorie, grille de produits, bouton « Afficher plus », bouton « Demander le prix » (WhatsApp).
   POUR MODIFIER : Nombre de produits par page : PAGE. Texte du bouton : modèle ci-dessous. Produits et catégories : data/boutique.js.
   DONNÉES : CATEGORIES et PRODUCTS (data/boutique.js)
   FONCTIONNEMENT : ce fichier enregistre une fonction dans AB.features ; main.js l'appelle
             au chargement. La fonction ne fait rien si l'élément visé n'existe pas dans la page.
   ===================================================================== */

(function (AB) {
  // Construit la boutique dans <div id="shop-grid"> (filtres, recherche, compteur, pagination).
  AB.features.shop = function shop() {
    const shop = document.getElementById("shop-grid");
    if (!shop) return;

    const filters = document.getElementById("shop-filters");
    const PAGE = 24;                       // nombre de produits affichés à chaque fois
    let current = "Tous", query = "", limit = PAGE;
    const more = document.getElementById("shop-more");
    const search = document.getElementById("shop-search");
    const count = document.getElementById("shop-count");

    // Met un texte en minuscules sans accents, pour une recherche tolérante (« électricité » = « electricite »).
    const norm = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

    // Redessine filtres, compteur, produits et bouton « Afficher plus ».
    const render = () => {
      filters.innerHTML = CATEGORIES.map(c => `<button class="chip ${c === current ? "active" : ""}" data-c="${c}">${c}</button>`).join("");
      filters.querySelectorAll("button").forEach(b => b.onclick = () => { current = b.dataset.c; limit = PAGE; render(); });
      const list = PRODUCTS.filter(p => (current === "Tous" || p.category === current) && norm(p.name + " " + p.category).includes(norm(query)));
      if (count) count.textContent = list.length ? list.length + " produit" + (list.length > 1 ? "s" : "") : "Aucun produit trouvé : demandez-nous un devis, nous pouvons le fournir.";
      shop.innerHTML = list.slice(0, limit).map(p => `
        <article class="card product">
          ${AB.media(p.image, p.name, "layers", p.fit === "contain" ? "contain" : "")}
          <div class="body">
            <span class="tag">${p.category}</span>
            <h3>${p.name}</h3>
            <div class="meta">${p.unit}</div>
            <div class="price">${p.price}</div>
            <a class="btn btn-sm" target="_blank" rel="noopener" href="${AB.wa("Bonjour, je souhaite commander / avoir le prix de : " + p.name)}">Demander le prix</a>
          </div>
        </article>`).join("");
      if (more) { const left = list.length - limit; more.hidden = left <= 0; more.textContent = "Afficher plus (" + left + " restants)"; }
    };

    if (search) search.addEventListener("input", () => { query = search.value.trim(); limit = PAGE; render(); });
    if (more) more.addEventListener("click", () => { limit += PAGE; render(); });
    render();
  };
})(window.AB);
