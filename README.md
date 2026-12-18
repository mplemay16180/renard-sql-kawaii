# 🦊 Kweri

Kweri (anciennement Renard SQL Kawaii) est un jeu d'aventure pour apprendre le SQL à la façon **SQL Server (T-SQL)**, pensé pour le travail d'analyse et de rapports. On aide Kweri, un petit renard apprenti analyste, à libérer les 15 régions du royaume de Datalune, une requête à la fois.

**Ouvrir l'application :** https://mplemay16180.github.io/renard-sql-kawaii/

- 111 missions, du premier `SELECT` jusqu'au tableau de bord trimestriel
- Une histoire en 5 actes, illustrée et peinte, avec des gardiens à convaincre et des objets qui habillent Kweri et le rendent plus fort
- Fonctionne dans le navigateur, sans compte ni serveur, même hors ligne
- Une illustration pour chaque mission, un Kweri qui change d'expression, une musique par région
- Un tutoriel guidé à la première mission
- Pour l'ordinateur comme pour le cell, thème sombre pour tout le monde, paysages derrière des panneaux translucides

## Sommaire

- [Installer l'application](#installer-lapplication)
- [Comment jouer](#comment-jouer)
- [L'histoire](#lhistoire)
- [Les trucs de pro](#les-trucs-de-pro)
- [La carte de Datalune](#la-carte-de-datalune)
- [Les objets et les statistiques](#les-objets-et-les-statistiques)
- [Les menus](#les-menus)
- [La base de données du jeu](#la-base-de-données-du-jeu)
- [Le T-SQL dans le jeu](#le-t-sql-dans-le-jeu)
- [Ma progression](#ma-progression)
- [Comment il est fait](#comment-il-est-fait)
- [Mettre le jeu à jour](#mettre-le-jeu-à-jour)

## Installer l'application

1. Ouvrir https://mplemay16180.github.io/renard-sql-kawaii/ dans **Chrome** ou **Edge**.
2. Cliquer l'icône **Installer** à droite de la barre d'adresse (ou menu **⋮** puis **Installer Kweri**).
3. Le jeu s'ouvre dans sa propre fenêtre et a son icône. Après la première visite, il marche sans Internet.

Sur un téléphone Android : menu **⋮** de Chrome, puis **Installer l'application**.

## Comment jouer

Chaque mission commence par une réplique du personnage qui la confie, liée à l'enquête, avec son illustration. La ligne **🎯 Ta mission** donne ensuite la consigne exacte, par exemple « Affiche les produits dont le prix est supérieur à 10 ». On compose la requête, puis on la valide. Le jeu compare le résultat à celui attendu : il n'y a pas une seule bonne façon d'écrire la requête, seul le résultat compte (et parfois un mot-clé exigé par la mission).

### Le tutoriel

À la toute première mission d'une nouvelle partie, six bulles guident pas à pas : la consigne, les morceaux à glisser, la ponctuation, le bouton Valider, le résultat, puis les cœurs et l'ampoule. Les bulles avancent quand on fait le geste demandé. Une erreur pendant le tutoriel ne coûte pas de cœur. On peut le passer à tout moment, et le revoir avec **🎓 Revoir le tutoriel** dans le menu Options.

### Les deux modes

| Mode | Principe | XP |
|---|---|---|
| 🔀 Réordonner | Les morceaux (un mot ou un signe chacun) sont mélangés dans la requête : on les glisse entre les autres pour les remettre en ordre, à la souris ou au doigt. On peut aussi toucher un morceau, puis celui devant lequel le placer. Les très longues requêtes sont coupées en 32 morceaux au plus. | 100 % |
| ⌨️ Écriture libre | Le mode défi : on écrit toute la requête, avec l'autocomplétion et des blocs à cliquer (`Ctrl+Entrée` pour valider) | 110 % |

### La ponctuation (mode Réordonner)

La ponctuation n'est pas fournie avec les morceaux. Sous la requête, quatre piles sans fond : `,` `( )` `;` `↵`. Le balai 🧹, qui apparaît à côté dès qu'un signe est posé, efface toute la ponctuation d'un coup sans déplacer les morceaux.

- On **glisse** un signe depuis sa pile jusqu'à sa place dans la requête, autant de fois qu'on veut.
- Toucher une pile n'ajoute rien : la ponctuation se place seulement en la glissant. (Au clavier, Entrée sur une pile ajoute le signe à la fin.)
- `( )` donne les deux parenthèses d'un coup. Elles restent deux morceaux séparés, à placer chacun.
- `↵` est un retour à la ligne, pour aérer la requête. Il ne change rien au résultat.
- Chaque signe ajouté a un ✕ pour l'enlever.
- **Remélanger** demande deux touches, pour ne pas l'accrocher par accident. Il retire la ponctuation ajoutée et défait les blocs fusionnés : on repart des morceaux d'origine.

### Fusionner des morceaux

Le bouton **🧩 Fusion**, à côté du choix du mode, active la fusion (éteint au départ, le choix est gardé). La première fois, une bulle explique le geste. Une fois allumé, quand on pense que des morceaux vont ensemble, on glisse l'un sur le **milieu** de l'autre : ils se collent en un seul bloc qui se lit comme du texte, par exemple `SUM(stock)` au lieu de quatre carrés. Le morceau glissé se place à gauche ou à droite, selon le côté où on le lâche. Des pointillés dorés apparaissent du côté où le morceau va se coller ; lâcher sur le bord d'un morceau l'insère à côté, comme avant. Le bloc se déplace d'un seul geste, et ses ciseaux ✂ le séparent. La ponctuation fusionne aussi : glissée directement depuis sa pile sur le milieu d'un morceau, elle s'y colle (`produits;`). C'est le joueur qui décide : le jeu ne dit pas si la fusion est bonne.

La zone de la requête est au-dessus du tableau de résultats. Quand une requête renvoie un tableau, la zone se réduit à une seule ligne pour laisser la place au résultat. Le bouton **Agrandir / Réduire** (ou un clic sur la ligne) la rouvre.

### Les boutons

- **✓ Valider la mission** : vérifie le résultat. En cas de réussite, le message explique la bonne pratique professionnelle cachée dans la solution, et le bouton doré **Mission suivante** mène à la suite.
- **💡 L'ampoule** (sous la requête) : un indice, qui réduit les XP de la mission (moins avec du Flair). Si on vient de se tromper, elle commence par dire ce qui cloche dans le dernier essai.
- **Voir la solution** : apparaît après 3 erreurs. Débloque la suite, mais sans XP et en remettant la série à zéro.
- **🔍 Comprendre la recette** (dans le message de réussite) : montre comment le moteur a exécuté la requête, voir plus bas.
- **Cœurs ❤️** : Kweri en a 5. Chaque erreur (non pardonnée par le Courage) en coûte un. Il en regagne un à chaque réussite du premier coup, et tous quand un gardien est vaincu. À zéro, il est sonné : la prochaine mission réussie rapporte la moitié des XP, puis il repart avec 3 cœurs. La tarte au miel de la boutique (30 noix) en redonne 2.
- **🔗 Partager** (en-tête) : copie l'adresse du jeu.
- **💾** (en-tête) : ouvre deux choix, **Sauvegarder** et **Charger une partie**, voir « Ma progression ».
- **🔊 Son** (en-tête, fermé au départ) : une musique par région, celle des gardiens pendant les défis, et des effets sonores. Deux réglages séparés, musique et effets. La musique d'une région se télécharge à la première visite, puis reste disponible hors ligne.
- **La flèche à côté de Kweri** : replie son panneau pour gagner de la largeur.

### Quand on se trompe

La première erreur ne donne que le message du moteur : on cherche seul. À partir de la deuxième, le jeu compare la requête à la solution et nomme l'écart sur une ligne 🔎 : un morceau en trop, un morceau qui manque, ou des morceaux dans le mauvais ordre. Le morceau fautif s'allume en rouge. La même ligne apparaît dans l'ampoule et sous « Voir la solution ». En écriture libre, elle ne s'affiche que si la requête est à trois morceaux ou moins de la solution, puisqu'il existe plusieurs bonnes façons d'écrire.

### Comme SQL Server, pas comme SQLite

Le jeu roule sur SQLite, plus permissif que SQL Server. Kweri refuse donc, comme le ferait SQL Server, quatre écritures que SQLite laisse passer : un alias du SELECT utilisé dans WHERE, dans GROUP BY ou dans HAVING, et une colonne du SELECT qui n'est ni dans le GROUP BY ni dans un agrégat. Le message explique la règle et montre la correction. Ce refus ne coûte pas de cœur. Dans le doute (CTE, sous-requête, fenêtrage), la requête passe. L'ordre logique (FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY) est dans le Grimoire.

### Comprendre la recette

Après une réussite, les requêtes sur une seule table peuvent être rejouées étape par étape, dans l'ordre où le moteur les exécute, ce qui n'est pas l'ordre où on les écrit :

1. `FROM` : la table s'ouvre.
2. `WHERE` : les lignes écartées pâlissent.
3. `GROUP BY` : les lignes sont rangées en paquets, un par valeur.
4. Agrégats : chaque paquet est résumé en une ligne (`COUNT`, `SUM`, `AVG`…).
5. `HAVING` : les paquets écartés pâlissent.
6. `SELECT` : seules les colonnes demandées restent.
7. `ORDER BY`, puis `TOP` ou `OFFSET … FETCH`.

Pour une jointure de deux tables (INNER ou LEFT) : les deux tables côte à côte, puis ON avec les clés de même couleur des deux côtés et les lignes sans partenaire pâlies, puis la table jointe (les NULL d'un LEFT JOIN bien visibles), et la suite comme d'habitude.

Les jointures à trois tables et plus, les sous-requêtes, les CTE et le fenêtrage n'ont pas encore leur recette.

### Aides

- **Nouveaux mots** : la première fois qu'un mot-clé apparaît, Kweri l'explique avec un exemple, en haut de la mission.
- **Aide à la saisie** (mode écriture libre) : tables, colonnes, mots-clés et symboles à cliquer, débloqués au fil des régions.
- **Trucs de pro** : voir plus bas.

### Récompenses

- **XP** : font monter de niveau, de « Renardeau en herbe » à « Légende de Datalune » (12 niveaux).
- **Noix 🌰** : la moitié des XP de base de la mission, doublées pour un défi de gardien. Elles servent à la boutique. Un bouton **Acheter** doré veut dire qu'on a assez de noix ; sinon le bouton dit combien il en manque.
- **Série 🔥** : nombre de missions réussies du premier coup d'affilée. Elle donne +5 XP par réussite du premier coup, plus un bonus qui grandit avec la série.

## L'histoire

Au-dessus de Datalune, une Lune veille sur la **Trame**, la mémoire que les villages se prêtent. Au grenier, Kweri retrouve le carnet de livraison de sa grand-maman : sur chaque page, deux cases, son nom à elle et une empreinte de renardeau. Au village, le registre dit que le chariot de miel de Boris n'est jamais parti. Faut-il en renvoyer un deuxième ? Kweri enquête, une requête à la fois, et découvre pourquoi les réponses ne reviennent plus et pourquoi deux signatures valent mieux qu'une. L'aventure suit 5 actes :

| Acte | Titre | Régions |
|---|---|---|
| I | Les Premières Traces | Champs SÉLECTs, Bois d'OÙ ?, Colline Tri-Couleur, Atelier des Potions, Moulin Agrégé |
| II | La Forêt des Liens oubliés | Bazar des Belles Chaînes, Pont des JOINtures, Horloge du Temps Libre |
| III | Les Archives de Pierre | Grotte aux Sous-Entendus, Bibliothèque des Nuages, Observatoire Fenêtre sur Cour, Tour Rapporteuse |
| IV | Le Cœur de la Trame | Jardin d'INSERTitude, Forge de l'Index Pointé |
| V | La Dernière Lumière | Palais du Tableau de Bord (défi final face à Noctis) |

- La première partie s'ouvre sur une seule fenêtre d'histoire, pour jouer vite. Le prologue complet se relit dans le Carnet.
- Chaque acte s'ouvre et se ferme sur une **scène illustrée** (Mamie Hérisson, Boris, Plume, Noctis…).
- Dans chaque région, un personnage confie les missions : Boris le castor, Plume le hibou, Mamie Hérisson, Lila, Gaspard, Mina, Sacha.
- Le **Carnet** (menu Grimoire) garde toutes les scènes déjà vues et les indices sur la Trame.
- À chaque première réussite, Kweri commente l'enquête en une phrase.
- Le décor change avec la région : chaque région a son grand paysage peint, en fond de page et derrière Kweri. Chaque paysage est gardé pour le hors ligne dès la première visite de sa région.
- Kweri est peint, et les objets équipés s'ajoutent sur lui en calques. Son visage change selon ce qui se passe : joie à la réussite, yeux en étoiles quand un gardien est vaincu, surprise à l'erreur, clin d'œil pour un indice, air malicieux quand on le touche pour une blague, yeux en spirale quand il est sonné. Au repos, il cligne des yeux. La petite tête de l'en-tête suit les mêmes humeurs. Avec **Réduire les animations** (menu Options), il reste immobile.

## Les trucs de pro

Une mission est réussie dès que le résultat est juste. Ensuite, Kweri relit la requête : s'il y voit une habitude à améliorer, il ajoute un « 🦊 Truc de pro » au message de réussite (un seul, deux au plus). Il repère `SELECT *`, `YEAR(date) = …` dans un WHERE, la division entière, la division sans `NULLIF`, `NOT IN (SELECT …)`, le tri sans départage, les sous-requêtes empilées et les jointures sans alias. Toutes les bonnes pratiques sont résumées en haut de l'**Aide-mémoire** (menu Grimoire).

## La carte de Datalune

Chaque région correspond à une compétence SQL. Une région s'ouvre quand celles dont elle dépend sont terminées.

À partir de la 3e région, certaines missions reprennent discrètement des mots appris plus tôt (un CASE ou un TOP au milieu des CTE, par exemple), pour ne rien oublier en chemin. Elles ne bloquent pas l'ouverture des régions suivantes.

Le **défi final** du Palais du Tableau de Bord se joue en 3 phases, comme un vrai mandat d'analyste. Le gardien du sommet, c'est Noctis, l'ancien gardien qui a déchiré la Trame. Chaque phase gagnée l'apaise un peu :
1. **Rassembler les preuves** : une variable `@annee` et une table temporaire `#ventes` (`SELECT … INTO`) ;
2. **Lire les tendances** : CTE, `LAG`, `CASE`, `ISNULL` et `RANK` sur `#ventes` ;
3. **La Trame partagée** : `TOP 3`, `AVG` par commande, `LEFT JOIN` vers les retours et `STRING_AGG`.

Une liste des 28 capacités les plus utilisées du jeu se coche en direct. Noctis ne se laisse convaincre que si les 3 phases, ensemble, les utilisent toutes. Sa dernière mission est le **défi du gardien** 👑 : il rapporte deux fois plus de noix et un objet rare.

| # | Région | Compétence SQL | Gardien | Missions | Débloquée après | Récompense du défi |
|---|---|---|---|---|---|---|
| 1 | 🌸 Les Champs SÉLECTs | SELECT de base : Lire une table, choisir ses colonnes, renommer. | 🐰 Lapin Pompon | 4 | Départ | 🎀 Bandeau Pom-Pom-SELECT |
| 2 | 🍄 Le Bois d'OÙ ? | Filtrer avec WHERE : AND, OR, IN, BETWEEN, LIKE, IS NULL. | 🦝 Raton Où-Où | 6 | Les Champs SÉLECTs | 🐣 Poussin Clé Primaire |
| 3 | 🌈 La Colline Tri-Couleur | Trier et paginer : ORDER BY, TOP, OFFSET… FETCH. | 🐧 Pingouin Rangé | 5 | Le Bois d'OÙ ? | 🎀 Nœud Papillon ASC-endant |
| 4 | ⚗️ L'Atelier des Potions Fonctionnelles | Fonctions et CASE : Texte, dates, ISNULL, CASE, IIF. | 🦎 Mage Salamandre | 7 | Le Bois d'OÙ ? | 👓 Lunettes Où-Est-WHERE |
| 5 | 🌾 Le Moulin Agrégé | Agrégats : COUNT, SUM, AVG, GROUP BY, HAVING. | 🐹 Professeure Hamster | 8 | La Colline Tri-Couleur, L'Atelier des Potions Fonctionnelles | 🧣 Foulard COUNT-re le Froid |
| 6 | 🧵 Le Bazar des Belles Chaînes | Texte et nettoyage : TRIM, CHARINDEX, SUBSTRING, REPLACE, STRING_AGG. | 🐛 Chenille Trim-Trim | 9 | Le Moulin Agrégé | 🌼 Couronne de Fleurs TRIM-ées |
| 7 | 🌉 Le Pont des JOINtures | Jointures : INNER, LEFT, auto-jointure. | 🐸 Les Grenouilles Jumelles | 8 | Le Moulin Agrégé | 🦸 Cape de Super-JOIN |
| 8 | ⏰ L'Horloge du Temps Libre | Dates et variables : DATEPART, EOMONTH, DATEFROMPARTS, DECLARE @var. | 🐢 Tortue Datelente | 9 | Le Pont des JOINtures | 🎒 Sac à DATEs |
| 9 | 🦇 La Grotte aux Sous-Entendus | Sous-requêtes : Scalaires, IN, EXISTS, corrélées. | 🦇 Chauve-souris Écho | 7 | Le Pont des JOINtures | 🧐 Monocle Sous-Entendu |
| 10 | 🌱 Le Jardin d'INSERTitude | Modifier les données : INSERT, UPDATE, DELETE, transactions. | 🐀 Taupe Jardinière | 4 | Le Pont des JOINtures | 🐇 Lapin INSERT-ain |
| 11 | ☁️ La Bibliothèque des Nuages | CTE : WITH, CTE chaînées et récursives. | 🐑 Mouton Cumulus | 6 | La Grotte aux Sous-Entendus | 🧙 Chapeau WITH-ch |
| 12 | 🔭 L'Observatoire Fenêtre sur Cour | Fonctions de fenêtrage : ROW_NUMBER, RANK, SUM OVER, LAG. | 🦉 Chouette Partition | 7 | La Bibliothèque des Nuages | 🧚 Ailes de Fée-nêtre |
| 13 | 📊 La Tour Rapporteuse | Rapports d'analyse : Pivots, % du total, croissance, cohortes, quartiles. | 🐦 Pie Rapporteuse | 10 | L'Observatoire Fenêtre sur Cour | 🐉 Mini-Dragon Rapporteur |
| 14 | ⚒️ La Forge de l'Index Pointé | Index et performance : CREATE INDEX, requêtes SARGables. | 🐻 Ours Index | 3 | L'Observatoire Fenêtre sur Cour, Le Jardin d'INSERTitude | 🔔 Grelot Index-pensable |
| 15 | 🏰 Le Palais du Tableau de Bord | Analyses avancées : Objectifs, Pareto, année sur année, médiane, cohortes, #tables. | 🐈‍⬛ Noctis | 18 | La Tour Rapporteuse, Le Bazar des Belles Chaînes, L'Horloge du Temps Libre | 👑 Couronne de la Lune |

## Les objets et les statistiques

Kweri a cinq emplacements : tête, yeux, cou, dos et compagnon. Un seul objet par emplacement ; les objets se voient sur Kweri. On les gère dans le menu **🦊 Personnage** ou en cliquant les cases sous Kweri.

| Statistique | Effet |
|---|---|
| 🧠 Sagesse | Pourcentage d'XP en plus à chaque mission réussie |
| 👃 Flair | Chaque point retire 10 points à la pénalité d'indice (30 % au départ). À 3, les indices sont gratuits |
| 🍀 Chance | Pourcentage de noix en plus |
| 🛡️ Courage | Nombre d'erreurs pardonnées par mission : elles ne cassent pas la série ni le bonus du premier coup |

| Emplacement | Objet | Effet | Comment l'obtenir |
|---|---|---|---|
| Tête | 🎀 Bandeau Pom-Pom-SELECT | +5 % XP | Défi de Lapin Pompon|
| Tête | 🎨 Béret Agrégé | +10 % XP | Boutique, 120 noix|
| Tête | 🌼 Couronne de Fleurs TRIM-ées | +15 % noix | Défi de Chenille Trim-Trim|
| Tête | 🌙 Bonnet de Nuit ROLLBACK | Courage +1 | Boutique, 110 noix|
| Tête | 🧙 Chapeau WITH-ch | +15 % XP, Flair +1 | Défi de Mouton Cumulus|
| Tête | 👑 Couronne de la Lune | +20 % XP, +20 % noix | Défi de Noctis|
| Yeux | 👓 Lunettes Où-Est-WHERE | Flair +1 | Défi de Mage Salamandre|
| Yeux | 💗 Lunettes Cœur-rélées | Flair +1, +10 % noix | Boutique, 150 noix|
| Yeux | 🧐 Monocle Sous-Entendu | Flair +2 | Défi de Chauve-souris Écho|
| Cou | 🧣 Foulard COUNT-re le Froid | Courage +1 | Défi de Professeure Hamster|
| Cou | 🎀 Nœud Papillon ASC-endant | +10 % noix | Défi de Pingouin Rangé|
| Cou | 📿 Collier de Perles de Données | +15 % noix, +5 % XP | Boutique, 130 noix|
| Cou | 🔔 Grelot Index-pensable | +25 % noix | Défi de Ours Index|
| Dos | 🎒 Sac à DATEs | +10 % noix, +5 % XP | Défi de Tortue Datelente|
| Dos | 🦸 Cape de Super-JOIN | Courage +1, +10 % XP | Défi de Les Grenouilles Jumelles|
| Dos | 🧚 Ailes de Fée-nêtre | +15 % XP, +15 % noix | Défi de Chouette Partition|
| Compagnon | 🐣 Poussin Clé Primaire | +10 % noix | Défi de Raton Où-Où|
| Compagnon | ⭐ Petite Étoile TOP 1 | +10 % XP | Boutique, 140 noix|
| Compagnon | 🐇 Lapin INSERT-ain | Flair +1, Courage +1 | Défi de Taupe Jardinière|
| Compagnon | 🐉 Mini-Dragon Rapporteur | +10 % XP, Courage +1 | Défi de Pie Rapporteuse|
| Compagnon | 🐱 Chat de Schrödin-NULL | Flair +2 | Boutique, 220 noix|

## Les menus

Sept menus en haut de l'écran :

- **📜 Aventure** : la mission en cours.
- **🗺️ Carte** : la carte illustrée de Datalune avec ses 15 pastilles (brume sur les régions fermées, étoile sur les régions terminées), et la liste des régions en dessous.
- **🦊 Personnage** : le **Sac et la boutique**, et les **Capacités**. Chaque mot SQL est une capacité de Kweri : elle gagne une étoile (jusqu'à 5) à 1, 3, 6, 10 et 15 utilisations dans des missions réussies. C'est de la révision espacée : plus une capacité a d'étoiles, plus Kweri s'en souvient longtemps (8, 16, 32, puis 64 missions). Passé ce délai, elle se met à briller (3 au maximum à la fois) : on la touche, et le bouton **🔁 Réviser avec…** rouvre une mission déjà réussie qui l'utilise. La rejouer redonne les étoiles, sans XP ni noix.
- **📖 Grimoire** : le **Carnet** de l'histoire, le **Schéma** des tables (avec un bouton Aperçu) et l'**Aide-mémoire** (bonnes pratiques, ce que le jeu traduit de SQL Server).
- **🧪 Atelier** : une copie de la base pour essayer n'importe quoi, même créer ou supprimer des tables. Option pour voir le plan d'exécution. Rien n'y compte pour les missions.
- **🏆 Collection** : les 14 trophées.
- **⚙️ Options** : réduire les animations, revoir le tutoriel, et tout ce qui touche à la sauvegarde de la partie.

## La base de données du jeu

La « Coopérative du Renard », une petite entreprise québécoise de produits de la forêt, sur 2024 à 2026. Les données sont fictives.

| Table | Colonnes |
|---|---|
| `employes` | `id`, `prenom`, `nom`, `poste`, `departement`, `salaire`, `date_embauche`, `gestionnaire_id` |
| `clients` | `id`, `nom`, `ville`, `province`, `date_inscription` |
| `produits` | `id`, `nom`, `categorie`, `prix`, `stock` |
| `commandes` | `id`, `client_id`, `employe_id`, `date_commande`, `statut` |
| `lignes_commande` | `commande_id`, `produit_id`, `quantite`, `prix_unitaire` |
| `objectifs` | `employe_id`, `annee`, `objectif` |
| `retours` | `id`, `commande_id`, `produit_id`, `quantite`, `date_retour`, `motif` |
| `avis` | `id`, `produit_id`, `client_id`, `note`, `date_avis`, `commentaire` |
| `infolettre` | `id`, `courriel`, `nom_complet`, `telephone`, `date_inscription` |

## Le T-SQL dans le jeu

Le jeu tourne avec SQLite dans le navigateur. Pour qu'on prenne les réflexes de SQL Server, il traduit au vol la syntaxe T-SQL la plus courante :

- `TOP n`, `OFFSET … FETCH NEXT … ROWS ONLY`
- `ISNULL`, `IIF`, `LEN`, `CHARINDEX`, `LEFT`, `RIGHT`, `TRANSLATE`, `+` pour coller du texte
- `GETDATE`, `YEAR`, `MONTH`, `DAY`, `DATEPART`, `DATENAME` (en français), `DATEDIFF`, `DATEADD`, `EOMONTH`, `DATEFROMPARTS`, `DATETRUNC`
- `STRING_AGG(…) WITHIN GROUP (ORDER BY …)`
- `DECLARE @variable TYPE = valeur;` et `SET @variable = valeur;`
- `SELECT … INTO #table_temporaire`
- `BEGIN TRAN`, `COMMIT`, `ROLLBACK`, `CREATE [NON]CLUSTERED INDEX`
- CTE (même récursives) et fonctions de fenêtrage, qui sont natives

Ce qui n'existe pas ici : `GROUP BY ROLLUP`/`CUBE`, `PIVOT`, `PERCENTILE_CONT`, `MERGE`, `TRY…CATCH`, les procédures stockées et `CONVERT`/`FORMAT`. Les missions montrent l'équivalent qui marche partout, et le message de réussite donne la version SQL Server. Autre différence : SQLite garde les décimales d'une moyenne d'entiers, alors que SQL Server les tronque (d'où l'habitude `AVG(colonne * 1.0)`).

## Ma progression

- Elle est gardée dans le navigateur de l'appareil (stockage local) et n'est envoyée nulle part.
- Elle disparaît si on efface les données du site dans le navigateur. Le jeu utilise donc la même sauvegarde que les apps Quotidien (le module `commun/sauvegarde.js` du dépôt quotidien), dans le menu **⚙️ Options** :
  - **À l'ordinateur** (Chrome, Edge) : **Lier un dossier de sauvegarde**. C'est le même dossier que Quotidien : s'il est déjà lié, le jeu l'utilise tout seul et y écrit `quotidien-kweri.json` à l'ouverture et en quittant.
  - **Au cell** : **Sauvegarder vers…** ouvre le partage (Drive, Fichiers).
  - **Exporter mes données** / **Importer** : un fichier JSON, pour changer d'appareil.
  - Un rappel apparaît après 7 jours sans sauvegarde.
  - Le bouton **💾** de l'en-tête offre deux choix. **Sauvegarder** copie la partie dans le dossier lié. Sans dossier, il produit un fichier `kweri-partie-AAAA-MM-JJ.json` : téléchargé à l'ordinateur, proposé par la feuille de partage au téléphone (Drive, courriel) pour l'envoyer vers un autre appareil. **Charger une partie** lit un fichier de sauvegarde, montre ce qu'il contient et demande de confirmer avant de remplacer la partie. Une pastille orange signale que la copie dans le dossier est en pause : **Réactiver la copie** la relance.
- Le code de progression (même menu, un code qui commence par `RENARDK1:`) reste disponible en dépannage. C'est aussi le seul moyen de passer de la version Claude du jeu à l'application.
- Si le dépôt quotidien change de nom ou d'adresse, les boutons de fichier disparaissent du menu, mais le jeu continue de fonctionner.
- Le code de l'ancien Renard SQL (`RENARD1:`) s'importe aussi : les missions réussies sont reprises et converties en noix.
- **Recommencer à zéro** (même menu) efface tout, après confirmation.

## Comment il est fait

| Fichier | Rôle |
|---|---|
| `index.html` | Tout le jeu : HTML, CSS et JavaScript, missions et données comprises |
| `sql-wasm.js`, `sql-wasm.wasm` | Le moteur SQLite compilé pour le navigateur ([sql.js](https://github.com/sql-js/sql.js) 1.13, licence MIT) |
| `sw.js` | Le service worker qui garde une copie des fichiers pour jouer hors ligne |
| `manifest.webmanifest` | Le nom, les couleurs et les icônes de l'application installée |
| `icon-192.png`, `icon-512.png` | Les icônes |
| `img/` | Les illustrations des scènes de l'histoire et la carte du monde (format WebP) |
| `img/roux/` | Kweri peint, ses 8 expressions, ses calques d'objets, les têtes de l'en-tête, les objets de la boutique, les portraits, les gardiens et les trophées |
| `img/quetes/` | Les 111 illustrations de mission, une par mission |
| `img/regions/` | Les vignettes des 15 régions (carte et introductions) |
| `img/fonds/` | Les 16 grands paysages de fond (15 régions et l'accueil) |
| `audio/musique/` | Les 16 musiques en boucle (Ogg), une par région et une pour les gardiens |
| `audio/sons/` | Les 22 effets sonores (WAV) |

Aucun serveur, aucune installation, aucune donnée personnelle. Les polices viennent de Google Fonts. Hébergé gratuitement par GitHub Pages.

Les solutions des 111 missions ont été vérifiées dans le vrai moteur sql.js, ainsi que le mode réordonner. Les nombres s'affichent comme dans SQL Server : une colonne décimale montre toujours deux décimales (9.50, 11.00).

## Mettre le jeu à jour

1. Remplacer `index.html` (et les autres fichiers modifiés) dans le dépôt.
2. Dans `sw.js`, changer la ligne `const VERSION = 'kweri-v…'` pour un nouveau numéro, sinon l'application installée garde l'ancienne copie.
   Les images et le moteur SQL sont gardés à part (`const FIXE = 'kweri-fixe-v1'`) pour ne pas être retéléchargés à chaque version : changer ce nom seulement si une image déjà publiée est remplacée sous le même nom de fichier.
3. Publier (dans PowerShell, depuis le dossier du dépôt : `publier "message"`). GitHub Pages se met à jour en 1 à 10 minutes ; l'application installée prend la nouvelle version à la réouverture suivante.
