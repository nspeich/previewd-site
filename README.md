# Previewd

Previewd donne à chaque pull request son propre environnement de prévisualisation,
construit à la demande et détruit à la fermeture. Tout reste sur l'infrastructure du
client : pas de cloud, pas de connexion sortante, aucun secret écrit sur disque.

Le logiciel se présente sous deux formes :

- **Open Source** — un binaire unique, gratuit, installé sur un hôte Linux.
- **Pro** — la même chose, hébergée et exploitée pour vous : 20 € par poste et par mois.

## Ce que contient ce dépôt

Le site public de Previewd et son tunnel de paiement. C'est un site statique :
HTML, CSS et JavaScript, sans framework et sans ressource externe.

- `index.html` — la page de vente : le problème, le fonctionnement, les preuves,
  le déploiement, les tarifs et les questions fréquentes.
- `pages/` — paiement, retour de paiement, abandon, confidentialité et conditions.
- `json/translate.json` — tous les textes, en français, anglais et espagnol.
- `css/` et `js/` — la mise en page, les animations et le moteur de traduction.
- `server/` — un petit serveur HTTP sans dépendance qui sert le site et crée les
  sessions de paiement Stripe.

## Langues

Le site existe en français, en anglais et en espagnol. L'anglais s'affiche par
défaut ; le choix du visiteur est mémorisé pour les visites suivantes.

## Lancer le site

Ouvrir `index.html` suffit pour lire les pages. Le paiement, lui, a besoin du
serveur, qui garde la clé secrète Stripe :

```bash
cd server
npm start          # http://localhost:8787
```

Node.js 20 ou plus est requis. Il n'y a aucune dépendance à installer.

## Contact

`previewd@previewd.dev`
