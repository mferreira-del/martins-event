# Site de location de voitures pour mariages et événements

Un site en une page, en HTML, CSS et JavaScript, sans installation ni serveur.

## Ouvrir le site
Double-cliquez sur `index.html` : il s'ouvre dans votre navigateur.

## Personnaliser
| Quoi | Où |
|---|---|
| Vos voitures (nom, description, prix, photo) | La liste `VOITURES` en haut de `script.js` |
| L'adresse e-mail qui reçoit les demandes | `EMAIL_RESERVATION` dans `script.js` |
| Le nom de l'entreprise, les formules, la FAQ, le téléphone | `index.html` |
| Les couleurs | Les variables `--or`, `--creme`… en haut de `style.css` |
| Les photos | Le dossier `images/` : `hero.jpg` (bannière), `voiture1.jpg` à `voiture4.jpg` |

Format photo conseillé : paysage, environ 1600 px de large pour la bannière et 1200 × 900 px pour les voitures.

## Fichiers
| Fichier | Contenu |
|---|---|
| `index.html` | La page d'accueil |
| `termos.html` | Conditions générales et politique de confidentialité (3 langues) |
| `i18n.js` | **Tous les textes du site en portugais, français et anglais** |
| `contact.js` | **Vos coordonnées** : téléphone, WhatsApp, e-mail, Instagram, Facebook |
| `script.js` | Les voitures (photos, descriptions en 3 langues) et le formulaire |
| `style.css` | Les couleurs et la mise en page |

## Langues (PT / FR / EN)
- Le visiteur voit le site dans la langue de son navigateur (portugais par défaut) et peut changer avec les boutons PT / FR / EN.
- Son choix est mémorisé. On peut aussi partager un lien dans une langue précise : `…/?lang=fr`.
- Pour modifier un texte, changez-le dans `i18n.js`, **dans les 3 langues**.
- Les conditions générales (`termos.html`) ont un bloc par langue.

## Packs
Deux packs (Mariage et EVG/EVJF) sont dans la section « Packs » de `index.html`. Leurs textes sont dans `i18n.js` (clés `pack.cas.*` et `pack.evg.*`).
Le bouton « Choisir ce pack » préremplit le formulaire ; le pack choisi apparaît dans l'e-mail de demande.
Prix : « Sur devis » pour l'instant (clé `packs.prix`).

## Autres sections
- **Bandeau « Réservez tôt »** en haut de page : texte dans `i18n.js` (clé `bandeau.t`). Pour l'enlever, supprimez la ligne `<div class="bandeau">` dans `index.html`.
- **Qui sommes-nous** : textes `quem.*` dans `i18n.js`. Après la séance photo, mettez votre photo dans `images/equipe.jpg` et remplacez le logo dans `<div class="quem-photo">` par `<img src="images/equipe.jpg" alt="">` (une note l'indique dans le code).
- **Bon cadeau** : textes `oferta.*`. Le bouton préremplit le formulaire avec « Bon cadeau ».
- **Professionnels** : Pack Séance Photo, tournages, partenariats (textes `pros.*`).

## Aperçu quand on partage le lien
L'image `images/apercu-partage.jpg` (1200×630) s'affiche quand on envoie le lien du site sur WhatsApp, Facebook, etc.
Les balises `og:` dans `index.html` contiennent l'adresse complète du site : **à changer si vous prenez un nom de domaine**.

## Coordonnées
Tout se change dans `contact.js` : le téléphone et le numéro WhatsApp (encore provisoires), l'e-mail, et les liens Instagram et Facebook.
Tant qu'un lien Instagram ou Facebook est vide, il n'apparaît pas sur le site.

## À compléter avant publication
- `contact.js` : le vrai numéro de téléphone et de WhatsApp.
- `termos.html`, plus tard : dénomination légale, NIF et adresse, dans les 3 blocs de langue (cherchez « À COMPLÉTER PLUS TARD »).

## Photos et vidéos des voitures (diaporama)
Chaque voiture a son diaporama. Dans `script.js`, en haut, chaque voiture a une ligne `photos` et une ligne `video` :

```js
photos: ["images/voiture1.jpg", "images/galerie/carocha-2.jpg", "images/galerie/carocha-3.jpg"],
video: "",
```

- **Photos** : déposez vos photos dans `images/galerie/` et listez-les dans `photos`. La première est celle qui s'affiche d'abord. Vous pouvez en mettre autant que vous voulez.
  Format idéal : paysage, au format 4:3, environ 1200 × 900 px, moins de 400 Ko par photo.
- **Vidéo** : déposez le fichier dans `videos/` (format .mp4, moins de 20 Mo, quelques dizaines de secondes), puis écrivez son chemin, par exemple `video: "videos/t1.mp4"`. Elle s'ajoute à la fin du diaporama, avec un badge « ▶ Vídeo ».

## Options du formulaire
Quand le client choisit une voiture, le formulaire propose trois options à cocher : Música, DJ et Decoração.
« Com música » n'est proposé que pour les voitures marquées `musique: true` (Mercedes et Pão de Forma).
Les options choisies apparaissent dans l'e-mail de demande.

## Recevoir les demandes automatiquement
Aujourd'hui, le formulaire ouvre la messagerie du visiteur avec la demande déjà remplie.
Pour recevoir les demandes directement, sans passer par la messagerie du visiteur, branchez un service
de formulaires gratuit comme Formspree ou Web3Forms.

## Mettre en ligne
Déposez le dossier sur un hébergeur de sites statiques gratuit : Netlify (glisser-déposer), GitHub Pages ou Cloudflare Pages.
Ensuite, rattachez-y votre nom de domaine.
