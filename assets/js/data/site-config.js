/* =====================================================================
   FICHIER : assets/js/data/site-config.js
   RÔLE    : Coordonnées de l'entreprise (SITE), lues depuis content/site.json.
             Définit aussi l'outil CMS_LOAD, utilisé par les autres fichiers de données.
   POUR MODIFIER : ne modifiez plus ce fichier. Connectez-vous à /admin/ → « Coordonnées ».
   ATTENTION : si content/site.json est introuvable, les valeurs de secours ci-dessous
               sont utilisées pour que le site continue de s'afficher.
   ===================================================================== */

// Lit un fichier JSON du dossier content/ (chemin relatif à la racine du site).
window.CMS_LOAD = function (file) {
  try {
    const root = new URL("../../../", document.currentScript ? document.currentScript.src : location.href);
    const xhr = new XMLHttpRequest();
    xhr.open("GET", new URL(file, root).href, false);
    xhr.send();
    if ((xhr.status >= 200 && xhr.status < 300) || (xhr.status === 0 && xhr.responseText)) return JSON.parse(xhr.responseText);
    console.error("CMS : fichier introuvable", file, xhr.status);
  } catch (e) { console.error("CMS : lecture impossible", file, e); }
  return null;
};
// Retire le « / » initial des chemins d'images enregistrés par le CMS.
window.CMS_PATH = (p) => (p ? String(p).replace(/^\/+/, "") : p);

const SITE = Object.assign({
  name: "Archidan Build",
  slogan: "Constructing the Future",
  city: "Goma, RD Congo",
  address: "Goma, Nord-Kivu, RD Congo",
  hours: "Lun – Sam : 8h – 17h",
  phone: "+243 974 984 508",
  whatsapp: "243974984508",
  email: "archidanbuildconstructingthefu@gmail.com",
  youtube: "", facebook: "", instagram: "", tiktok: "", linkedin: ""
}, CMS_LOAD("content/site.json") || {});
