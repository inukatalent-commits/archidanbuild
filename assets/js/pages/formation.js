/* =====================================================================
   FICHIER : assets/js/pages/formation.js
   RÔLE    : Page Formation : cartes des formations logicielles, boutons « S'inscrire » (message WhatsApp prérempli) et « Voir plus / Voir moins » (détails dépliables).
   POUR MODIFIER : Message d'inscription : appel à AB.wa() dans le modèle. Prix, durée, niveau, points du programme : data/formations.js.
   DONNÉES : COURSES (data/formations.js)
   FONCTIONNEMENT : ce fichier enregistre une fonction dans AB.features ; main.js l'appelle
             au chargement. La fonction ne fait rien si l'élément visé n'existe pas dans la page.
   ===================================================================== */

(function (AB) {
  // Construit les cartes de formation dans <div id="courses">.
  AB.features.courses = function courses() {
    const courses = document.getElementById("courses");
    if (!courses) return;

    // Normalise un prix mensuel : « 100 $ » ou « 100$ » deviennent « 100$<small>/mois</small> ».
    const price = (v) => String(v).replace(/\s*\$/, "").trim() + "$<small>/mois</small>";

    courses.innerHTML = COURSES.map((c, i) => `
      <article class="card fcard">
        <div class="fhead">
          <div class="flogo" style="background:${c.color}"><span>${c.name[0]}</span><img src="${AB.url(c.logo)}" alt="${c.name}" onerror="this.remove()"></div>
          <div class="fmeta">
            <small>${c.name}</small>
            <strong>PROGRAMME PRATIQUE</strong>
          </div>
        </div>
        <h3 class="ftitle">${c.title}</h3>
        <div class="fshot">${c.image ? AB.media(c.image, c.title, "monitor") : `<div class="media"><span>${AB.ic("monitor")}</span></div>`}</div>
        <div class="prices">
          <div class="price-box"><span>Étudiant</span><strong>${price(c.student)}</strong></div>
          <div class="price-box pro"><span>Pro</span><strong>${price(c.pro)}</strong><em>PRO</em></div>
        </div>
        <div class="fbtns">
          <a class="btn btn-sm" target="_blank" rel="noopener" href="${AB.wa("Bonjour Archidan Build,\n\nJe souhaite m'inscrire à la formation « " + c.name + " » (" + c.title + ").\n\nNom et prénom :\nStatut (Étudiant / Professionnel) :\nVille :\n\nMerci de me confirmer les dates de la prochaine session et les modalités de paiement.")}">S'inscrire</a>
          <button class="btn btn-sm btn-outline" type="button" data-more="${i}" aria-expanded="false" aria-controls="fd-${i}">Voir plus</button>
        </div>
        <div class="fdetails" id="fd-${i}" hidden>
          <div class="level">Niveau : ${c.level}</div>
          <ul>${c.points.map(x => `<li>${x}</li>`).join("")}</ul>
        </div>
      </article>`).join("");

    // Bouton « Voir plus » : déplie / replie les détails de la carte.
    courses.querySelectorAll("[data-more]").forEach(b => b.onclick = () => {
      const el = document.getElementById("fd-" + b.dataset.more);
      el.hidden = !el.hidden;
      b.textContent = el.hidden ? "Voir plus" : "Voir moins";
      b.setAttribute("aria-expanded", String(!el.hidden));
    });
  };
})(window.AB);
