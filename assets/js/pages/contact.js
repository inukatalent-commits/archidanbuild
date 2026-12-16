/* =====================================================================
   FICHIER : assets/js/pages/contact.js
   RÔLE    : Page Contact : validation du formulaire puis envoi du message par WhatsApp ou par e-mail (sans serveur : le message s'ouvre dans l'application du visiteur).
   POUR MODIFIER : Textes d'erreur et de confirmation : ci-dessous. Format du message envoyé : constante msg. Champs du formulaire : pages/contact.html.
   DONNÉES : SITE (data/site-config.js) pour le numéro WhatsApp et l'e-mail de destination
   FONCTIONNEMENT : ce fichier enregistre une fonction dans AB.features ; main.js l'appelle
             au chargement. La fonction ne fait rien si l'élément visé n'existe pas dans la page.
   ===================================================================== */

(function (AB) {
  // Active le formulaire <form id="contact-form"> : vérification des champs puis envoi.
  AB.features.contactForm = function contactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const status = document.getElementById("form-status");
    const fields = [...form.querySelectorAll("input, select, textarea")];

    // Vérifie un champ (obligatoire ? e-mail valide ?) et affiche/retire l'erreur. Retourne true si correct.
    const check = (f) => {
      const v = f.value.trim();
      const bad = (f.required && !v) || (v && f.type === "email" && !f.checkValidity());
      f.setAttribute("aria-invalid", bad ? "true" : "false");
      f.closest(".field").classList.toggle("invalid", bad);
      return !bad;
    };

    // Vérifie un champ quand on le quitte, et re-vérifie pendant la saisie s'il était en erreur.
    fields.forEach(f => f.addEventListener("blur", () => check(f)));
    fields.forEach(f => f.addEventListener("input", () => f.closest(".field").classList.contains("invalid") && check(f)));

    // À l'envoi : si tout est correct, ouvre WhatsApp (par défaut) ou le mail (bouton data-channel="mail").
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const ok = fields.map(check).every(Boolean);
      status.className = "form-status " + (ok ? "ok" : "error");
      if (!ok) { status.textContent = "Merci de corriger les champs signalés."; form.querySelector(".invalid input, .invalid select, .invalid textarea").focus(); return; }
      const d = Object.fromEntries(new FormData(form));
      const msg = `Bonjour Archidan Build,\n\nSujet : ${d.subject}\n\n${d.message}\n\nNom : ${d.name}` + (d.phone ? `\nTéléphone : ${d.phone}` : "") + (d.email ? `\nEmail : ${d.email}` : "");
      const channel = e.submitter && e.submitter.dataset.channel;
      if (channel === "mail") window.location.href = AB.mail(`${d.subject} — ${d.name}`, msg);
      else window.open(AB.wa(msg), "_blank", "noopener");
      status.textContent = "Votre message est prêt : validez l'envoi dans l'application qui vient de s'ouvrir.";
    });
  };
})(window.AB);
