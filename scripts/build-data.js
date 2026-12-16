/* =====================================================================
   FICHIER : scripts/build-data.js
   RÔLE    : transforme les contenus saisis dans l'administration (dossier content/*.json)
             en fichiers lus par le site : assets/js/data/projets.js, boutique.js, formations.js.
             Prépare aussi les images : miniatures des projets + réduction des photos trop grandes
             (si le module « sharp » est installé — c'est le cas sur Netlify).
   QUAND   : automatiquement à chaque publication sur Netlify (voir netlify.toml).
             En local, vous n'avez rien à lancer : les fichiers .js sont déjà générés.
             Pour les régénérer à la main : node scripts/build-data.js
   ===================================================================== */

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, "content", f), "utf8"));
const norm = (p) => String(p || "").trim().replace(/^\/+/, "");           // "/assets/…" -> "assets/…"
const js = (v) => JSON.stringify(v);

const HEADER = (file, role, readers) => `/* =====================================================================
   FICHIER : assets/js/data/${file}
   ⚠ FICHIER GÉNÉRÉ AUTOMATIQUEMENT à partir de content/*.json (scripts/build-data.js).
   Ne le modifiez pas à la main : vos changements seraient écrasés à la prochaine publication.
   Pour changer un contenu : utilisez l'administration (adresse-du-site/admin).
   RÔLE    : ${role}
   DONNÉES LUES PAR : ${readers}.
   ===================================================================== */
`;

const slug = (t) => String(t).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "projet";

/* ----- 01. Projets ----- */
function buildProjects() {
  const list = read("projets.json").projets || [];
  const used = new Set(list.filter(p => p.id != null && p.id !== "").map(p => String(p.id)));
  const real = [];
  const projects = list.map((p) => {
    let id = p.id;
    if (id == null || id === "") {                       // nouveau projet : identifiant tiré du titre
      let base = slug(p.title), n = base, k = 2;
      while (used.has(n)) n = base + "-" + k++;
      used.add(n); id = n;
    }
    const images = (p.images || []).map(i => (typeof i === "string" ? { src: i, real: false } : i))
      .filter(i => i && i.src).map(i => ({ src: norm(i.src), real: !!i.real }));
    images.forEach(i => { if (i.real) real.push(i.src); });
    return {
      id: typeof id === "string" && /^\d+$/.test(id) ? Number(id) : id,
      category: p.category, type: p.type, status: p.status, location: p.location,
      title: p.title, short: p.short, description: p.description,
      images: images.map(i => i.src),
    };
  });
  const body = `
// ===== PROJETS =====
const PROJECTS = [
${projects.map(p => "  " + js(p)).join(",\n")}
];

// ===== GALERIE =====
// Photos réelles de chantier (le reste = rendus 3D)
const REAL_PHOTOS = ${js(real)};
const GALLERY = PROJECTS.flatMap(p => p.images.map(src => ({ src, title: p.title, cat: REAL_PHOTOS.includes(src) ? "Chantiers" : "Rendus 3D" })));
`;
  write("projets.js", HEADER("projets.js", "Liste des réalisations (page Réalisations, fiche projet, accueil) et galerie photos.", "pages/home.js, pages/projets.js, pages/projet.js, pages/galerie.js, pages/conception-bim.js") + body);
  return projects;
}

/* ----- 02. Boutique ----- */
function buildShop() {
  const d = read("produits.json");
  // Ordre d'affichage des filtres ; une catégorie nouvelle est ajoutée à la fin.
  const ORDER = ["Gros œuvre", "Maçonnerie", "Toiture", "Finition", "Menuiserie", "Plomberie", "Électricité", "Outillage", "Quincaillerie"];
  const used = new Set((d.produits || []).map(p => p.category).filter(Boolean));
  const cats = [...ORDER.filter(c => used.has(c)), ...[...used].filter(c => !ORDER.includes(c))];
  const products = (d.produits || []).map((p, i) => ({
    id: i + 1, name: p.name, category: p.category, unit: p.unit, price: p.price || "Sur demande",
    image: norm(p.image), fit: p.fit === "contain" ? "contain" : "cover",
  }));
  const body = `
// ===== BOUTIQUE : matériaux de construction =====
const CATEGORIES = ${js(["Tous", ...cats])};
const PRODUCTS = [
${products.map(p => "  " + js(p)).join(",\n")}
];
`;
  write("boutique.js", HEADER("boutique.js", "Catalogue de la boutique : catégories (filtres) et produits (nom, catégorie, unité, prix, photo).", "pages/boutique.js") + body);
  return products;
}

/* ----- 03. Formations ----- */
function buildCourses() {
  const courses = (read("formations.json").formations || []).map(c => ({
    name: c.name, color: c.color, logo: norm(c.logo), image: norm(c.image), title: c.title,
    duration: c.duration, student: c.student, pro: c.pro, level: c.level, points: c.points || [],
  }));
  const body = `
// ===== FORMATIONS =====
const COURSES = [
${courses.map(c => "  " + js(c)).join(",\n")}
];
`;
  write("formations.js", HEADER("formations.js", "Catalogue des formations logicielles : nom, logo, image, durée, prix étudiant / pro, niveau et points du programme.", "pages/formation.js et pages/home.js") + body);
  return courses;
}

function write(file, text) {
  fs.writeFileSync(path.join(ROOT, "assets/js/data", file), text, "utf8");
  console.log("  écrit : assets/js/data/" + file);
}

/* ----- 04. Images : réduction + miniatures (si « sharp » est disponible) ----- */
async function prepareImages(projects, products, courses) {
  let sharp;
  try { sharp = require("sharp"); } catch (e) {
    console.log("  images : module « sharp » absent, étape ignorée (le site utilise les images telles quelles).");
    return;
  }
  const MAX = 1600, THUMB = 720;
  const exists = (p) => fs.existsSync(path.join(ROOT, p));
  const all = [...projects.flatMap(p => p.images), ...products.map(p => p.image), ...courses.map(c => c.image)]
    .filter(src => src && /\.(jpe?g|png|webp)$/i.test(src) && exists(src));
  let resized = 0, thumbs = 0;
  for (const src of new Set(all)) {
    const file = path.join(ROOT, src);
    const meta = await sharp(file).metadata();
    if (Math.max(meta.width || 0, meta.height || 0) > MAX) {
      const buf = await sharp(file).rotate().resize(MAX, MAX, { fit: "inside", withoutEnlargement: true }).toBuffer();
      fs.writeFileSync(file, buf); resized++;
    }
  }
  for (const src of new Set(projects.flatMap(p => p.images))) {
    if (!src.startsWith("assets/images/projets/") || !exists(src)) continue;
    const thumb = path.join(ROOT, src.replace("assets/images/projets/", "assets/images/projets/thumbs/"));
    if (fs.existsSync(thumb)) continue;
    fs.mkdirSync(path.dirname(thumb), { recursive: true });
    await sharp(path.join(ROOT, src)).rotate().resize(THUMB, THUMB, { fit: "inside", withoutEnlargement: true }).jpeg({ quality: 80, progressive: true }).toFile(thumb);
    thumbs++;
  }
  console.log(`  images : ${resized} réduite(s), ${thumbs} miniature(s) créée(s).`);
}

function checkFiles(projects, products, courses) {
  const missing = [...projects.flatMap(p => p.images), ...products.map(p => p.image), ...courses.flatMap(c => [c.image, c.logo])]
    .filter(src => src && !fs.existsSync(path.join(ROOT, src)));
  missing.forEach(m => console.warn("  ⚠ image introuvable : " + m));
}

(async () => {
  console.log("Archidan Build : génération des données du site");
  const projects = buildProjects(), products = buildShop(), courses = buildCourses();
  checkFiles(projects, products, courses);
  await prepareImages(projects, products, courses);
  console.log("Terminé.");
})().catch(e => { console.error("ERREUR :", e.message); process.exit(1); });
