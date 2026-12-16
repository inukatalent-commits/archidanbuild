/* =====================================================================
   FICHIER : assets/js/components/site-info.js
   RÔLE    : remplit les éléments de toutes les pages qui dépendent des données du site.
             Trois fonctions, appelées par main.js :
             1. AB.initSiteInfo()          → coordonnées dynamiques (data-site, data-tel…)
             2. AB.initWhatsappButtons()   → boutons « devis » avec message WhatsApp (data-wa)
             3. AB.initIcons()             → icônes à insérer (data-i="nom")
   POURQUOI : on écrit le téléphone/e-mail UNE fois (data/site-config.js) ; toutes les
             pages se mettent à jour toutes seules.
   ===================================================================== */

(function (AB) {
  // Coordonnées dynamiques : <strong data-site="phone-plain"> reçoit le téléphone, etc.
  AB.initSiteInfo = function initSiteInfo() {
    const plain = { "phone-plain": SITE.phone, "email-plain": SITE.email, "address-plain": SITE.address, "hours-plain": SITE.hours };
    document.querySelectorAll("[data-site]").forEach(el => { el.textContent = plain[el.dataset.site] || SITE[el.dataset.site] || ""; });
    document.querySelectorAll("[data-site-block]").forEach(el => { if (!SITE[el.dataset.siteBlock]) el.remove(); });
    document.querySelectorAll("[data-tel]").forEach(el => el.href = "tel:+" + SITE.whatsapp);
    document.querySelectorAll("[data-mailto]").forEach(el => el.href = "mailto:" + SITE.email);
    document.querySelectorAll("[data-count=courses]").forEach(el => el.textContent = COURSES.length);
    const cs = document.getElementById("contact-social");
    if (cs) cs.outerHTML = AB.socialRow("footer-social");
  };

  // Boutons « devis / contact » : <a data-wa="message"> devient un lien WhatsApp avec ce message.
  AB.initWhatsappButtons = function initWhatsappButtons() {
    document.querySelectorAll("[data-wa]").forEach(el => {
      el.href = AB.wa(el.dataset.wa);
      el.target = "_blank";
      el.rel = "noopener";
    });
  };

  // Icônes : <div data-i="users"> reçoit l'icône « users » (voir PATHS dans core/icons.js).
  AB.initIcons = function initIcons() {
    document.querySelectorAll("[data-i]").forEach(el => { el.innerHTML = AB.ic(el.dataset.i); });
  };
})(window.AB);
