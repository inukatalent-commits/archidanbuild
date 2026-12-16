/* =====================================================================
   FICHIER : assets/js/pages/conception-bim.js
   RÔLE    : Page Conception BIM : cartes des prestations (image, niveau, tarif estimatif), bouton de devis WhatsApp, ouverture de la galerie de rendus 3D
             et calculateur d'honoraires par standing (AB.features.bimTarifs).
   POUR MODIFIER : Contenu des cartes : modèle ci-dessous. Prestations et tarifs : data/conception-bim.js. Rendus 3D affichés : photos de GALLERY (catégorie « Rendus 3D »).
   DONNÉES : BIM_SERVICES (data/conception-bim.js) et GALLERY (data/projets.js)
   FONCTIONNEMENT : ce fichier enregistre une fonction dans AB.features ; main.js l'appelle
             au chargement. La fonction ne fait rien si l'élément visé n'existe pas dans la page.
   ===================================================================== */

(function (AB) {
  // Construit les cartes de prestations BIM dans <div id="bim-services">.
  AB.features.bimServices = function bimServices() {
    const bim = document.getElementById("bim-services");
    if (!bim) return;

    bim.innerHTML = BIM_SERVICES.map((s, i) => `
      <article class="bim2${s.gallery ? " has-gallery" : ""}">
        <div class="bim2-media"${s.gallery ? ` data-gallery="${i}" role="button" tabindex="0" aria-label="Voir les rendus 3D"` : ""}>
          ${AB.media(s.image, s.title, s.icon)}
          <span class="bim2-badge"><i></i>${s.level}</span>
          ${s.gallery ? `<span class="bim2-view">${AB.ic("image")} Voir les rendus 3D</span>` : ""}
          <h3>${s.title}</h3>
        </div>
        <div class="bim2-body">
          <p>${s.text}</p>
          <div class="bim2-tarif">
            <small>Tarif estimatif</small>
            <div><strong>${s.price}${s.unit ? " " + s.unit : ""}</strong>${s.unit ? `<span>(${s.level})</span>` : ""}</div>
          </div>
          <a class="btn bim2-btn" target="_blank" rel="noopener" href="${AB.wa("Bonjour Archidan Build, je souhaite un devis pour : " + s.title + " (Conception BIM).")}">Demander un devis ${AB.ic("arrow")}</a>
          ${s.gallery ? `<button class="btn btn-outline bim2-btn bim2-alt" type="button" data-gallery="${i}">${AB.ic("image")} Voir les rendus 3D</button>` : ""}
        </div>
      </article>`).join("");

    // Liste des rendus 3D à montrer dans la visionneuse.
    const renders = () => GALLERY.filter(g => g.cat === "Rendus 3D").map(g => g.src);

    // Ouvre la visionneuse au clic (ou Entrée / Espace au clavier) sur une carte à galerie.
    bim.querySelectorAll("[data-gallery]").forEach(el => {
      const open = () => AB.lightbox.open(renders(), 0);
      el.addEventListener("click", open);
      el.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); open(); } });
    });
  };

  // Calculateur d'honoraires : grille de standings, superficie en m², estimation automatique.
  AB.features.bimTarifs = function bimTarifs() {
    const wrap = document.getElementById("bim-standings");
    if (!wrap) return;

    const input = document.getElementById("bim-surface");
    const result = document.getElementById("bim-result");
    const quote = document.getElementById("bim-quote");
    const nf = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 });   // espaces entre les milliers
    let current = null;                                                         // standing choisi

    // Texte du prix au m² d'un standing : « 7 USD/m² » ou « 20 à 30 USD/m² ».
    const rate = (s) => (s.min === s.max ? s.min : s.min + " à " + s.max) + " USD/m²";

    // Affiche les 4 standings sous forme de cartes à choisir (boutons radio accessibles au clavier).
    wrap.innerHTML = BIM_STANDINGS.map(s => `
      <label class="tarif-card">
        <input type="radio" name="bim-standing" value="${s.id}">
        <span class="tarif-card-body">
          <span class="tarif-name">${s.name}</span>
          <span class="tarif-rate">${rate(s)}</span>
          <span class="tarif-desc">${s.desc}</span>
        </span>
      </label>`).join("");

    // Calcule et affiche l'estimation (appelée à chaque choix de standing ou saisie de surface).
    const update = () => {
      const surface = parseFloat(String(input.value).replace(",", "."));
      const valid = current && surface > 0 && surface <= 1000000;
      const strong = result.querySelector("strong"), note = result.querySelector("span");
      if (!valid) {
        strong.textContent = "—";
        note.textContent = !current ? "Choisissez un standing et saisissez la superficie."
                         : (input.value === "" ? "Saisissez la superficie du projet en m²." : "Saisissez une superficie valide (supérieure à 0).");
        quote.setAttribute("aria-disabled", "true");
        quote.removeAttribute("href");
        return;
      }
      const lo = Math.round(surface * current.min), hi = Math.round(surface * current.max);
      const total = lo === hi ? nf.format(lo) + " USD" : nf.format(lo) + " à " + nf.format(hi) + " USD";
      strong.textContent = total;
      note.textContent = nf.format(surface) + " m² × " + rate(current) + " (" + current.name.toLowerCase() + ")";
      quote.setAttribute("aria-disabled", "false");
      quote.href = AB.wa("Bonjour Archidan Build, je souhaite un devis de conception architecturale / BIM.\n\nStanding : " + current.name + " (" + rate(current) + ")\nSuperficie : " + nf.format(surface) + " m²\nEstimation des honoraires : " + total + "\n\nMerci de me confirmer le devis.");
    };

    // Choix d'un standing : mémorise le standing, met en évidence la carte, recalcule.
    wrap.addEventListener("change", (e) => {
      current = BIM_STANDINGS.find(s => s.id === e.target.value) || null;
      wrap.querySelectorAll(".tarif-card").forEach(c => c.classList.toggle("selected", c.contains(e.target)));
      update();
    });
    input.addEventListener("input", update);
    quote.addEventListener("click", (e) => { if (quote.getAttribute("aria-disabled") === "true") e.preventDefault(); });
    update();
  };
})(window.AB);
