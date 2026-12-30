# Portfolio de montage vidéo

Site statique pour GitHub Pages, sans étape de compilation.

- `contenu.js` : tous les textes et toutes les vidéos. C'est le seul fichier à modifier pour remplir le site.
- `videos/` : les vidéos complètes avec le son. GitHub refuse les fichiers de plus de 100 Mo.
- Les vidéos ajoutées depuis décembre 2026 sont dans un 2e dépôt, `portfolio-anis-sekhriou`, parce que GitHub Pages est limité à 1 Go par site. Leur chemin dans `contenu.js` est `/portfolio-anis-sekhriou/nom.mp4`.
- `apercus/` : les extraits courts et sans son. Vise moins de 10 Mo par fichier.
- `images/` : une image fixe par aperçu, avec le même nom (`apercus/nom.mp4` donne `images/nom.jpg`). Elle reste affichée quand le téléphone bloque la lecture automatique.
- Une vidéo peut aussi venir de YouTube : renseigne alors son lien dans `contenu.js`.

Pour voir le site en local : `node .claude/serveur.js`, puis http://localhost:4173.
