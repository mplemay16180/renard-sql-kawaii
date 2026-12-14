# Renard SQL Kawaii

Un jeu d'aventure pour apprendre le SQL à la façon SQL Server (T-SQL), surtout pour les rapports et l'analyse. On aide Roux, un petit renard, à libérer les 15 régions du royaume de Datalune, une requête à la fois.

**Ouvrir l'application :** https://mplemay16180.github.io/renard-sql-kawaii/

## Ce qu'il fait

- **Aventure** : 89 missions réparties en 15 régions, de `SELECT` jusqu'aux tableaux de bord (Pareto, année contre année, médiane, cohortes). Chaque région se termine par le défi de son gardien.
- **Trois façons de jouer** : puzzle (cases à remplir), réordonner (morceaux à placer) ou écriture libre avec autocomplétion.
- **Objets** : les glands gagnés achètent des objets qui rendent Roux plus fort (plus d'XP, indices moins chers, erreurs pardonnées).
- **Bac à sable, schéma et aide-mémoire T-SQL** pour explorer librement.
- **Thème clair ou sombre**, au choix.

## Comment il est fait

`index.html` contient tout le jeu (HTML, CSS et JavaScript). Le moteur SQL est SQLite compilé pour le navigateur (`sql-wasm.js` et `sql-wasm.wasm`, projet sql.js) ; le jeu traduit au vol la syntaxe SQL Server la plus courante. `sw.js` et `manifest.webmanifest` permettent de l'installer comme application et de jouer sans Internet.

La progression est gardée dans le navigateur de l'appareil et n'est envoyée nulle part. Pour la déplacer : onglet Trophées, copier le code de progression, puis l'importer de l'autre côté.

Hébergé gratuitement par GitHub Pages.
