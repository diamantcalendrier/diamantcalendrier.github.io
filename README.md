# DIAMANT · Calendrier de l'Avent 2026

Site statique hébergé sur GitHub Pages :
https://diamantcalendrier.github.io/diamant-calendrier/

## Fonctionnement

- `index.html`, `styles.css`, `app.js`, `gifts.js` et `assets/` composent le site.
- `state.json` contient les 24 minuits `Europe/Paris` et le nombre de cases ouvertes.
- `.github/workflows/update-state.yml` régénère `state.json` toutes les 30 minutes et le publie quand le jour change.
- Le code privé est `76000`. Il est vérifié dans `app.js` et mémorisé dans `localStorage`.

## Attention

GitHub Pages n'exécute pas de fonctions serveur. Le déblocage est piloté par un fichier généré automatiquement, et le code privé est visible dans le code source. Pour une vraie vérification serveur, il faut un hébergeur avec fonctions (Netlify, Vercel, Cloudflare Pages, etc.).
