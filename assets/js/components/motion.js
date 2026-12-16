/* =====================================================================
   FICHIER : assets/js/components/motion.js
   RÔLE    : toutes les animations pilotées par JavaScript :
             1. barre de progression de lecture (en haut de l'écran) et ombre de l'en-tête
                quand on fait défiler la page ;
             2. apparition douce des blocs quand ils entrent dans l'écran ;
             3. compteurs animés des chiffres clés (accueil) ;
             4. fondu de sortie quand on change de page.
   RESPECT DE L'ACCESSIBILITÉ : si le visiteur a demandé « réduire les animations »
             dans son système, rien de tout cela n'est lancé.
   POUR MODIFIER : durées des compteurs (dur), délai entre blocs (80 ms), seuil
             d'apparition (threshold) → dans le code ci-dessous ; les effets visuels
             → assets/css/style.css (PARTIE 32). Liste des blocs animés : constante SEL.
   ===================================================================== */

(function (AB) {
  // Lance toutes les animations de la page (à appeler en dernier, une fois la page construite).
  AB.initMotion = function initMotion() {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    if (reduce) return;

    // Barre de progression + état de l'en-tête au défilement
    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    const hdr = document.querySelector(".site-header");
    let ticking = false;
    const onScroll = () => {
      ticking = false;
      const max = root.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
      if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();

    // Apparition douce des blocs quand ils entrent à l'écran
    const SEL = ".section-head, .org-head, .bim2, .step, .split-wrap, .svc-link, .org-approach, .org-card, .card, .product, a.pc, .gitem, .cta, .contact-form, .contact-info, .footer-grid > *";
    const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
      let n = 0;
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        io.unobserve(el);
        const d = Math.min(n++ * 80, 400);
        el.style.setProperty("--d", d + "ms");
        requestAnimationFrame(() => el.classList.add("in"));
        // Une fois affiché, on rend l'élément à ses transitions d'origine (survol, etc.)
        setTimeout(() => { el.removeAttribute("data-reveal"); el.classList.remove("in"); el.style.removeProperty("--d"); }, 1100 + d);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }) : null;

    const scan = () => {
      if (!io) return;
      const done = new Set();
      document.querySelectorAll(SEL).forEach((el) => {
        if (el._rv || el.closest(".hero, .page-hero, .site-header, .lb")) return;
        if (el.parentElement && el.parentElement.closest("[data-reveal]")) return;
        const box = el.closest("#shop, #gallery");
        if (box && box._rvDone) return;           // filtres / « Afficher plus » : pas de ré-animation
        el._rv = true;
        el.setAttribute("data-reveal", "");
        io.observe(el);
        if (box) done.add(box);
      });
      done.forEach((b) => { b._rvDone = true; });
    };
    scan();
    let queued = false;
    new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; scan(); }); } })
      .observe(document.body, { childList: true, subtree: true });

    // Compteurs animés (chiffres clés du hero)
    document.querySelectorAll(".hero .stat strong").forEach((el) => {
      const m = el.textContent.trim().match(/^(\d+)(.*)$/);
      if (!m) return;
      const end = parseInt(m[1], 10), suffix = m[2], t0 = performance.now() + 450, dur = 1400;
      el.textContent = "0" + suffix;
      const tick = (t) => {
        const p = Math.max(0, Math.min((t - t0) / dur, 1));
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });

    // Fondu de sortie lors du changement de page
    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if ((a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      let u; try { u = new URL(a.href, location.href); } catch (_) { return; }
      if (!/^(https?|file):$/.test(u.protocol) || u.origin !== location.origin) return;
      if (u.pathname === location.pathname && u.search === location.search) return;
      e.preventDefault();
      document.body.classList.add("leaving");
      setTimeout(() => { location.href = a.href; }, 220);
    });
    window.addEventListener("pageshow", (e) => { if (e.persisted) document.body.classList.remove("leaving"); });
  };
})(window.AB);
