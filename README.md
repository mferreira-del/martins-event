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
