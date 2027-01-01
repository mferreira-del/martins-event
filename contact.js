// ============================================================
//  VOS COORDONNÉES — modifiez-les ici, elles se mettent à jour partout.
// ============================================================
const CONTACT = {
  telephone: "+32 xxx xx xx xx",   // affiché sur le site (provisoire)
  whatsapp: "32xxxxxxxxx",         // numéro WhatsApp : indicatif + numéro, sans "+" ni espaces
  email: "MartinsEvent@gmail.com",
  instagram: "",                   // ex. "https://www.instagram.com/martinsevent" (vide = masqué)
  facebook: "",                    // ex. "https://www.facebook.com/martinsevent" (vide = masqué)
};

// Coordonnées (téléphone, WhatsApp, e-mail, réseaux sociaux)
function majContacts() {
  document.querySelectorAll(".lien-tel").forEach(a => { a.href = "tel:" + CONTACT.telephone.replace(/[^+\dx]/g, ""); });
  document.querySelectorAll(".tel-affiche").forEach(el => { el.textContent = CONTACT.telephone; });
  document.querySelectorAll(".lien-mail").forEach(a => { a.href = "mailto:" + CONTACT.email; });
  document.querySelectorAll(".mail-affiche").forEach(el => { el.textContent = CONTACT.email; });
  document.querySelectorAll(".lien-wa").forEach(a => {
    a.href = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(t("wa.message"))}`;
  });
  const reseaux = document.querySelector(".reseaux");
  ["instagram", "facebook"].forEach(r => {
    const a = document.querySelector(".lien-" + r);
    if (!a) return;
    a.hidden = !CONTACT[r];
    if (CONTACT[r]) a.href = CONTACT[r];
  });
  if (reseaux) reseaux.hidden = !CONTACT.instagram && !CONTACT.facebook;
}

// Mise à jour à chaque changement de langue (le message WhatsApp est traduit)
document.addEventListener("langue", majContacts);
document.querySelectorAll("#annee").forEach(el => { el.textContent = new Date().getFullYear(); });
