// ============================================================
//  VOS VOITURES — modifiez simplement cette liste.
//  Les textes existent en 3 langues : pt (portugais), fr (français), en (anglais).
//  photos : la liste des photos du diaporama, la première s'affiche d'abord.
//  video  : facultatif, ex. video: "videos/t1.mp4" (ajoutée à la fin du diaporama).
// ============================================================
const VOITURES = [
  {
    id: "coccinelle",
    nom: { pt: "Volkswagen Carocha", fr: "Volkswagen Coccinelle", en: "Volkswagen Beetle" },
    annee: "1962",
    places: 4,
    couleurTexte: { pt: "Azul", fr: "Bleue", en: "Blue" },
    description: {
      pt: "Redondo, alegre e cheio de charme: o Carocha de 1962 dá um toque retro inesquecível às suas fotografias.",
      fr: "Ronde, joyeuse et pleine de charme : la Coccinelle de 1962 apporte une touche rétro inoubliable à vos photos.",
      en: "Round, cheerful and full of charm: the 1962 Beetle adds an unforgettable retro touch to your photos.",
    },
    musique: false,
    photos: ["images/voiture1.jpg", "images/galerie/carocha-2.jpg", "images/galerie/carocha-3.jpg"],
    video: "",
    couleur: ["#7fa3c4", "#2f5b86"],
  },
  {
    id: "mercedes-220s",
    nom: { pt: "Mercedes-Benz 220 S", fr: "Mercedes-Benz 220 S", en: "Mercedes-Benz 220 S" },
    annee: "",
    places: 5,
    couleurTexte: { pt: "Preto", fr: "Noire", en: "Black" },
    description: {
      pt: "Uma elegância intemporal e muito conforto, com a música à sua escolha durante o trajeto.",
      fr: "Une élégance intemporelle et beaucoup de confort, avec la musique de votre choix pendant le trajet.",
      en: "Timeless elegance and plenty of comfort, with the music of your choice along the way.",
    },
    musique: true,
    photos: ["images/voiture2.jpg", "images/galerie/mercedes-2.jpg"],
    video: "",
    couleur: ["#1f1d1a", "#4a4640"],
  },
  {
    id: "combi-t1",
    nom: { pt: "Volkswagen Pão de Forma T1", fr: "Combi Volkswagen T1", en: "Volkswagen T1 Bus" },
    annee: "",
    places: 9,
    couleurTexte: { pt: "Preto e creme", fr: "Noir et crème", en: "Black and cream" },
    description: {
      pt: "O mítico Pão de Forma para levar padrinhos, família ou amigos, com música e boa disposição.",
      fr: "Le mythique Combi pour emmener témoins, famille ou amis, en musique et dans la bonne humeur.",
      en: "The legendary VW bus to carry the bridal party, family or friends, with music and good vibes.",
    },
    musique: true,
    photos: ["images/voiture3.jpg", "images/galerie/t1-2.jpg", "images/galerie/t1-3.jpg"],
    video: "",
    couleur: ["#2a2724", "#6b5e4f"],
  },
  {
    id: "iltis",
    nom: { pt: "Volkswagen Iltis", fr: "Volkswagen Iltis", en: "Volkswagen Iltis" },
    annee: "",
    places: 4,
    couleurTexte: { pt: "Verde", fr: "Verte", en: "Green" },
    description: {
      pt: "O jipe descapotável de carácter: original e aventureiro, perfeito para casamentos no campo e sessões fotográficas diferentes.",
      fr: "Le 4x4 décapotable plein de caractère : original et aventurier, parfait pour les mariages à la campagne et des séances photo hors du commun.",
      en: "The convertible off-roader with character: original and adventurous, perfect for country weddings and unusual photo shoots.",
    },
    musique: false,
    photos: [],
    video: "",
    couleur: ["#5b6146", "#2f3325"],
  },
];

// Texte d'une voiture dans la langue choisie
const tr = champ => (typeof champ === "object" ? champ[langue] || champ.pt : champ);

// ------------------------------------------------------------

const grille = document.getElementById("grille-voitures");
const selectVoiture = document.getElementById("voiture");

function galerieHTML(v) {
  const slides = v.photos.map((src, i) =>
    `<div class="slide"><img src="${src}" alt="${tr(v.nom)} – ${t("car.photo")} ${i + 1}" loading="${i ? "lazy" : "eager"}"></div>`);
  if (v.video) {
    slides.push(`<div class="slide"><video src="${v.video}" poster="${v.photos[0]}" controls playsinline preload="none"></video></div>`);
  }
  const n = slides.length;
  if (!n) slides.push(`<div class="slide slide-vide"><span>${t("car.breve")}</span></div>`);
  return `
    <div class="galerie" style="--fond: linear-gradient(135deg, ${v.couleur[0]}, ${v.couleur[1]})">
      <div class="piste">${slides.join("")}</div>
      <span class="tag">${v.places} ${t("car.lugares")}</span>
      ${slides.length > 1 ? `
        <button class="fleche prec" aria-label="${t("car.prec")}">‹</button>
        <button class="fleche suiv" aria-label="${t("car.suiv")}">›</button>
        <div class="points">${slides.map((_, i) =>
          `<button class="point${i ? "" : " actif"}" aria-label="${v.video && i === n - 1 ? t("car.video") : t("car.photo") + " " + (i + 1)}"></button>`).join("")}</div>` : ""}
      ${v.video ? `<span class="badge-video">${t("car.video")}</span>` : ""}
    </div>`;
}

function activerGalerie(galerie) {
  const piste = galerie.querySelector(".piste");
  const points = [...galerie.querySelectorAll(".point")];
  if (!points.length) return;
  const aller = i => {
    i = (i + points.length) % points.length;
    piste.scrollTo({ left: i * piste.clientWidth, behavior: "smooth" });
  };
  const courant = () => Math.round(piste.scrollLeft / piste.clientWidth);
  galerie.querySelector(".prec").addEventListener("click", () => aller(courant() - 1));
  galerie.querySelector(".suiv").addEventListener("click", () => aller(courant() + 1));
  points.forEach((p, i) => p.addEventListener("click", () => aller(i)));
  piste.addEventListener("scroll", () => {
    const i = courant();
    points.forEach((p, j) => p.classList.toggle("actif", i === j));
    // met la vidéo en pause quand on passe à une autre photo
    galerie.querySelectorAll("video").forEach(vid => { if (!vid.closest(".slide").isSameNode(piste.children[i])) vid.pause(); });
  }, { passive: true });
}

function afficherVoitures() {
  grille.innerHTML = "";
  VOITURES.forEach(v => {
    const carte = document.createElement("article");
    carte.className = "carte";
    carte.innerHTML = `
      ${galerieHTML(v)}
      <div class="carte-corps">
        <h3>${tr(v.nom)}</h3>
        <p class="details">${[v.annee, tr(v.couleurTexte), v.places + " " + t("car.lugares")].filter(Boolean).join(" · ")}</p>
        <p class="desc">${tr(v.description)}</p>
        ${v.musique ? `<span class="atout">${t("car.som")}</span>` : ""}
        <div class="carte-pied">
          <span class="tarif"><strong>${t("car.prix")}</strong></span>
          <a href="#reserva" class="btn btn-small" data-voiture="${v.id}">${t("car.reserver")}</a>
        </div>
      </div>`;
    grille.appendChild(carte);
    activerGalerie(carte.querySelector(".galerie"));
  });
}

// Liste déroulante du formulaire (garde le choix quand on change de langue)
function remplirSelectVoitures() {
  const choix = selectVoiture.value;
  selectVoiture.innerHTML =
    `<option value="">${t("res.sanspref")}</option>` +
    VOITURES.map(v => `<option value="${v.id}">${tr(v.nom)}</option>`).join("");
  selectVoiture.value = choix;
}

// Options (música, DJ, decoração) : visibles dès qu'une voiture est choisie.
// "Com música" n'est proposé que pour les voitures avec sistema de som.
const blocOptions = document.getElementById("options");
function majOptions() {
  const v = VOITURES.find(x => x.id === selectVoiture.value);
  blocOptions.hidden = !v;
  const musique = blocOptions.querySelector('input[value="musique"]');
  const dispo = !v || v.musique;
  musique.disabled = !dispo;
  if (!dispo) musique.checked = false;
  musique.closest(".option").classList.toggle("indispo", !dispo);
  blocOptions.querySelector(".opt-musique-d").textContent = t(dispo ? "opt.musique.d" : "opt.musique.non");
}
selectVoiture.addEventListener("change", majOptions);

// Clic sur "Réserver" d'une carte → pré-sélectionne la voiture
grille.addEventListener("click", e => {
  const lien = e.target.closest("[data-voiture]");
  if (lien) { selectVoiture.value = lien.dataset.voiture; majOptions(); }
});

// Menu mobile
const burger = document.querySelector(".burger");
const menu = document.querySelector(".menu");
burger.addEventListener("click", () => {
  const ouvert = menu.classList.toggle("ouvert");
  burger.setAttribute("aria-expanded", ouvert);
});
menu.addEventListener("click", e => { if (e.target.tagName === "A") menu.classList.remove("ouvert"); });

// Formulaire : date minimale = aujourd'hui
const champDate = document.getElementById("date");
champDate.min = new Date().toISOString().split("T")[0];

const form = document.getElementById("form-reservation");
const retour = document.getElementById("form-retour");

form.addEventListener("submit", e => {
  e.preventDefault();
  let valide = true;
  form.querySelectorAll("[required]").forEach(champ => {
    const ok = champ.value.trim() !== "" && champ.checkValidity();
    champ.classList.toggle("invalide", !ok);
    if (!ok) valide = false;
  });

  if (!valide) {
    retour.textContent = t("res.erreur");
    retour.className = "form-retour erreur";
    return;
  }

  const d = Object.fromEntries(new FormData(form));
  const voiture = VOITURES.find(v => v.id === d.voiture);
  const libelleOption = { musique: "opt.musique", dj: "opt.dj", deco: "opt.deco" };
  const options = new FormData(form).getAll("options").map(o => t(libelleOption[o]).replace(/^\S+\s/, ""));
  const evenement = t("res.ev." + d.evenement);
  const corps = [
    `${t("mail.nom")}: ${d.nom}`,
    `E-mail: ${d.email}`,
    `${t("mail.tel")}: ${d.tel}`,
    `${t("mail.date")}: ${new Date(d.date).toLocaleDateString({ pt: "pt-PT", fr: "fr-FR", en: "en-GB" }[langue])}`,
    `${t("mail.evenement")}: ${evenement}`,
    `${t("mail.pack")}: ${d.pack ? t("res.pack." + d.pack) : "-"}`,
    `${t("mail.voiture")}: ${voiture ? tr(voiture.nom) : t("res.sanspref")}`,
    `${t("mail.options")}: ${options.join(", ") || "-"}`,
    `${t("mail.lieu")}: ${d.lieu || "-"}`,
    `${t("mail.langue")}: ${langue.toUpperCase()}`,
    ``,
    d.message || "",
  ].join("\n");

  // Ouvre la messagerie du visiteur avec la demande pré-remplie.
  window.location.href =
    `mailto:${CONTACT.email}?subject=${encodeURIComponent(t("mail.sujet") + " – " + evenement)}&body=${encodeURIComponent(corps)}`;

  retour.textContent = t("res.ok");
  retour.className = "form-retour ok";
});

// À chaque changement de langue : on redessine les voitures et les textes dynamiques
document.addEventListener("langue", () => {
  afficherVoitures();
  remplirSelectVoitures();
  majOptions();
  if (retour.textContent) retour.textContent = t(retour.classList.contains("ok") ? "res.ok" : "res.erreur");
});
appliquerLangue();

// Bouton « Choisir ce pack » : préremplit le pack, le type d'événement (et le T1 pour l'EVG)
const selectPack = document.getElementById("pack");
document.querySelectorAll("[data-pack]").forEach(btn => btn.addEventListener("click", () => {
  const pack = btn.dataset.pack;
  selectPack.value = pack;
  document.getElementById("evenement").value = pack;
  if (pack === "despedida") selectVoiture.value = "combi-t1";
  majOptions();
}));

// Boutons « Bon cadeau » et « Professionnels » : préremplit le type de demande
document.querySelectorAll("[data-evenement]").forEach(btn => btn.addEventListener("click", () => {
  document.getElementById("evenement").value = btn.dataset.evenement;
}));
