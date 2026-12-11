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

## Recevoir les demandes automatiquement
Aujourd'hui, le formulaire ouvre la messagerie du visiteur avec la demande déjà remplie.
Pour recevoir les demandes directement, sans passer par la messagerie du visiteur, branchez un service
de formulaires gratuit comme Formspree ou Web3Forms.

## Mettre en ligne
Déposez le dossier sur un hébergeur de sites statiques gratuit : Netlify (glisser-déposer), GitHub Pages ou Cloudflare Pages.
Ensuite, rattachez-y votre nom de domaine.
