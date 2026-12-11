// ============================================================
//  VOS VOITURES — modifiez simplement cette liste.
//  Mettez vos photos dans le dossier "images/" (ex. images/voiture1.jpg).
//  Tant qu'une photo manque, un dégradé de couleur s'affiche à la place.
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
    prix: 400,
    photo: "images/voiture1.jpg",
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
    prix: 400,
    photo: "images/voiture2.jpg",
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
    prix: 400,
    photo: "images/voiture3.jpg",
    couleur: ["#2a2724", "#6b5e4f"],
  },
];

// Adresse qui reçoit les demandes de réservation (voir README pour un envoi automatique).
const EMAIL_RESERVATION = "MartinsEvent@gmail.com";

// ------------------------------------------------------------

const grille = document.getElementById("grille-voitures");
const selectVoiture = document.getElementById("voiture");

function afficherVoitures() {
  grille.innerHTML = "";
  VOITURES.forEach(v => {
    const carte = document.createElement("article");
    carte.className = "carte";
    carte.innerHTML = `
      <div class="carte-image" style="background-image:url('${v.photo}'), linear-gradient(135deg, ${v.couleur[0]}, ${v.couleur[1]})">
        <span class="tag">${v.places} lugares</span>
      </div>
      <div class="carte-corps">
        <h3>${v.nom}</h3>
        <p class="details">${[v.annee, v.couleurTexte, v.places + " lugares"].filter(Boolean).join(" · ")}</p>
        <p class="desc">${v.description}</p>
        ${v.musique ? '<span class="atout">♪ Sistema de som integrado</span>' : ""}
        <div class="carte-pied">
          <span class="tarif">Preço <strong>sob consulta</strong></span>
          <a href="#reserva" class="btn btn-small" data-voiture="${v.id}">Reservar</a>
        </div>
      </div>`;
    grille.appendChild(carte);
  });
}

// Liste déroulante du formulaire
selectVoiture.innerHTML =
  `<option value="">Sem preferência</option>` +
  VOITURES.map(v => `<option value="${v.id}">${v.nom}</option>`).join("");

// Clic sur "Réserver" d'une carte → pré-sélectionne la voiture
grille.addEventListener("click", e => {
  const lien = e.target.closest("[data-voiture]");
  if (lien) selectVoiture.value = lien.dataset.voiture;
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
