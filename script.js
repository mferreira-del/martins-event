// ============================================================
//  VOS VOITURES — modifiez simplement cette liste.
//  photos : la liste des photos du diaporama, la première s'affiche d'abord.
//  video  : facultatif, ex. video: "videos/t1.mp4" (ajoutée à la fin du diaporama).
// ============================================================
const VOITURES = [
  {
    id: "coccinelle",
    nom: "Volkswagen Carocha",
    annee: "1962",
    places: 4,
    couleurTexte: "Azul",
    description: "Redondo, alegre e cheio de charme: o Carocha de 1962 dá um toque retro inesquecível às suas fotografias.",
    musique: false,
    photos: ["images/voiture1.jpg", "images/galerie/carocha-2.jpg", "images/galerie/carocha-3.jpg"],
    video: "",
    couleur: ["#7fa3c4", "#2f5b86"],
  },
  {
    id: "mercedes-220s",
    nom: "Mercedes-Benz 220 S",
    annee: "",
    places: 5,
    couleurTexte: "Preto",
    description: "Uma elegância intemporal e muito conforto, com a música à sua escolha durante o trajeto.",
    musique: true,
    photos: ["images/voiture2.jpg", "images/galerie/mercedes-2.jpg"],
    video: "",
    couleur: ["#1f1d1a", "#4a4640"],
  },
  {
    id: "combi-t1",
    nom: "Volkswagen Pão de Forma T1",
    annee: "",
    places: 9,
    couleurTexte: "Preto e creme",
    description: "O mítico Pão de Forma para levar padrinhos, família ou amigos, com música e boa disposição.",
    musique: true,
    photos: ["images/voiture3.jpg", "images/galerie/t1-2.jpg", "images/galerie/t1-3.jpg"],
    video: "",
    couleur: ["#2a2724", "#6b5e4f"],
  },
  {
    id: "iltis",
    nom: "Volkswagen Iltis",
    annee: "",
    places: 4,
    couleurTexte: "Verde",
    description: "O jipe descapotável de carácter: original e aventureiro, perfeito para casamentos no campo e sessões fotográficas diferentes.",
    musique: false,
    photos: [],
    video: "",
    couleur: ["#5b6146", "#2f3325"],
  },
];

// Adresse qui reçoit les demandes de réservation (voir README pour un envoi automatique).
const EMAIL_RESERVATION = "MartinsEvent@gmail.com";

// ------------------------------------------------------------

const grille = document.getElementById("grille-voitures");
const selectVoiture = document.getElementById("voiture");

function galerieHTML(v) {
  const slides = v.photos.map((src, i) =>
    `<div class="slide"><img src="${src}" alt="${v.nom} – foto ${i + 1}" loading="${i ? "lazy" : "eager"}"></div>`);
  if (v.video) {
    slides.push(`<div class="slide"><video src="${v.video}" poster="${v.photos[0]}" controls playsinline preload="none"></video></div>`);
  }
  const n = slides.length;
  if (!n) slides.push('<div class="slide slide-vide"><span>Fotos em breve</span></div>');
  return `
    <div class="galerie" style="--fond: linear-gradient(135deg, ${v.couleur[0]}, ${v.couleur[1]})">
      <div class="piste">${slides.join("")}</div>
      <span class="tag">${v.places} lugares</span>
      ${slides.length > 1 ? `
        <button class="fleche prec" aria-label="Foto anterior">‹</button>
        <button class="fleche suiv" aria-label="Foto seguinte">›</button>
        <div class="points">${slides.map((_, i) =>
          `<button class="point${i ? "" : " actif"}" aria-label="Ver ${v.video && i === n - 1 ? "o vídeo" : "foto " + (i + 1)}"></button>`).join("")}</div>` : ""}
      ${v.video ? '<span class="badge-video">▶ Vídeo</span>' : ""}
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
        <h3>${v.nom}</h3>
        <p class="details">${[v.annee, v.couleurTexte, v.places + " lugares"].filter(Boolean).join(" · ")}</p>
        <p class="desc">${v.description}</p>
        ${v.musique ? '<span class="atout">♪ Sistema de som integrado</span>' : ""}
        <div class="carte-pied">
          <span class="tarif"><strong>Sob consulta</strong></span>
          <a href="#reserva" class="btn btn-small" data-voiture="${v.id}">Reservar</a>
        </div>
      </div>`;
    grille.appendChild(carte);
    activerGalerie(carte.querySelector(".galerie"));
  });
}

// Liste déroulante du formulaire
selectVoiture.innerHTML =
  `<option value="">Sem preferência</option>` +
  VOITURES.map(v => `<option value="${v.id}">${v.nom}</option>`).join("");

// Options (música, DJ, decoração) : visibles dès qu'une voiture est choisie.
// "Com música" n'est proposé que pour les voitures avec sistema de som.
const blocOptions = document.getElementById("options");
function majOptions() {
  const v = VOITURES.find(x => x.id === selectVoiture.value);
  blocOptions.hidden = !v;
  const musique = blocOptions.querySelector('input[value="Música"]');
  const dispo = !v || v.musique;
  musique.disabled = !dispo;
  if (!dispo) musique.checked = false;
  musique.closest(".option").classList.toggle("indispo", !dispo);
  musique.closest(".option").querySelector("small").textContent =
    dispo ? "Sistema de som a bordo, com a sua playlist" : "Indisponível neste carro";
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
    retour.textContent = "Por favor, preencha corretamente os campos assinalados com *.";
    retour.className = "form-retour erreur";
    return;
  }

  const d = Object.fromEntries(new FormData(form));
  const voiture = VOITURES.find(v => v.id === d.voiture);
  const corps = [
    `Nome: ${d.nom}`,
    `E-mail: ${d.email}`,
    `Telefone: ${d.tel}`,
    `Data: ${new Date(d.date).toLocaleDateString("pt-PT")}`,
    `Evento: ${d.evenement}`,
    `Carro: ${voiture ? voiture.nom : "Sem preferência"}`,
    `Opções: ${new FormData(form).getAll("options").join(", ") || "-"}`,
    `Local: ${d.lieu || "-"}`,
    ``,
    d.message || "",
  ].join("\n");

  // Ouvre la messagerie du visiteur avec la demande pré-remplie.
  window.location.href =
    `mailto:${EMAIL_RESERVATION}?subject=${encodeURIComponent("Pedido de reserva – " + d.evenement)}&body=${encodeURIComponent(corps)}`;

  retour.textContent = "Obrigado! O seu e-mail vai abrir com o pedido já preenchido. Responderemos com a maior brevidade.";
  retour.className = "form-retour ok";
});

document.getElementById("annee").textContent = new Date().getFullYear();
afficherVoitures();
