/* =====================================================================
   FICHIER : assets/js/components/footer.js
   RÔLE    : construit le pied de page (logo, navigation, coordonnées, réseaux, copyright)
             ainsi que le bouton WhatsApp flottant.
   POURQUOI : même principe que l'en-tête : <div id="site-footer"></div> dans chaque page.
   POUR MODIFIER : coordonnées → data/site-config.js ; texte de présentation → ci-dessous ;
             apparence → assets/css/style.css (PARTIES 11, 24, 30 et 12).
   ===================================================================== */

(function (AB) {
  // Insère le pied de page à la place de <div id="site-footer"> + le bouton WhatsApp flottant.
  AB.initFooter = function initFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    footer.outerHTML = `
    <footer class="site-footer"><div class="container">
      <div class="footer-grid">
        <div>
          <a class="footer-brand" href="${AB.root}index.html">
            <img src="${AB.url("assets/images/brand/logo-nav.png")}" alt="Logo ${SITE.name}">
            <span><strong>${SITE.name}</strong><em>${SITE.slogan}</em></span>
          </a>
          <p>Nous construisons des ouvrages moderrégionnes, durables et solides pour le futur.</p>
        </div>
        <div>
          <h4>Navigation</h4>
          <ul>${AB.links.map(l => `<li><a href="${l[0]}">${l[1]}</a></li>`).join("")}</ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li class="fi">${AB.ic("pin")}<span>${SITE.address}</span></li>
            <li class="fi">${AB.ic("phone")}<a href="tel:+${SITE.whatsapp}">${SITE.phone}</a></li>
            <li class="fi">${AB.ic("mail")}<a href="mailto:${SITE.email}">${SITE.email}</a></li>
            <li>${AB.socialRow("footer-social")}</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom"><span>© ${new Date().getFullYear()} ${SITE.name} — Tous droits réservés</span><span>${SITE.city}</span></div>
    </div></footer>
    <a class="wa-float" href="${AB.wa("Bonjour Archidan Build, j'aimerais avoir des informations.")}" target="_blank" rel="noopener" aria-label="Discuter sur WhatsApp">${AB.ic("whatsapp")}</a>`;
  };
})(window.AB);
