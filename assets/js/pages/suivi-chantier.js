/* =====================================================================
   FICHIER : assets/js/pages/suivi-chantier.js
   RÔLE    : Page Suivi de chantier : frise des 5 étapes avec pourcentage de paiement, barre de progression cumulée et répartition en segments colorés.
   POUR MODIFIER : Contenu d'une étape : modèle ci-dessous. Étapes, textes et pourcentages : data/suivi-chantier.js (le total doit faire 100).
   DONNÉES : SUIVI_ETAPES (data/suivi-chantier.js)
   FONCTIONNEMENT : ce fichier enregistre une fonction dans AB.features ; main.js l'appelle
             au chargement. La fonction ne fait rien si l'élément visé n'existe pas dans la page.
   ===================================================================== */

(function (AB) {
  // Construit la liste des étapes (<ol id="suivi-steps">) et la barre de répartition (#suivi-split).
  AB.features.suivi = function suivi() {
    const steps = document.getElementById("suivi-steps");
    if (!steps) return;

    let total = 0;   // pourcentage cumulé payé, étape après étape
    steps.innerHTML = SUIVI_ETAPES.map((e, i) => {
      total += e.percent;
      return `
      <li class="step">
        <div class="step-num"><span>${i + 1}</span></div>
        <div class="step-body">
          <div class="step-head">
            <div class="icon">${AB.ic(e.icon)}</div>
            <h3>${e.title}</h3>
          </div>
          <p>${e.text}</p>
          <div class="step-pay">
            <div class="pay-now"><span>Paiement à cette étape</span><strong>${e.percent}&nbsp;%</strong></div>
            <div class="pay-bar" aria-hidden="true"><i style="width:${total}%"></i></div>
            <div class="pay-cum">${total} % payé au total</div>
          </div>
        </div>
      </li>`;
    }).join("");

    // Barre de répartition : un segment coloré par étape, de largeur proportionnelle au pourcentage.
    const split = document.getElementById("suivi-split");
    if (split) split.innerHTML = SUIVI_ETAPES.map((e, i) =>
      `<div class="split-seg s${i + 1}" style="flex:${e.percent}" title="${e.title}"><b>${e.percent}&nbsp;%</b><span>${e.title}</span></div>`).join("");
  };
})(window.AB);
