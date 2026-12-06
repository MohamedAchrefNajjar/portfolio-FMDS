# ÉlectroLab — Portfolio collectif ENSIT (2026–2027)

**Portfolio entièrement statique pour GitHub Pages.** Il contient les pages de trois projets et des aperçus de la dashboard FMDS sous forme d’images. **Aucun compte Streamlit, aucun déploiement Python et aucune base de données ne sont nécessaires.**

## Les trois projets et les six auteurs

- **Projet 1 — Transformateurs :** Mohamed Achref Najjar et Nazih Tirellil. Estimation des indices FMDS et maintenance prédictive. Aperçus de la dashboard Streamlit sous forme de captures statiques.
- **Projet 2 — Batterie Li-ion :** Firas Jmii et Ahmed Sioud. Vieillissement des cellules NASA, analyse de fiabilité et estimation de la RUL.
- **Projet 3 — Onduleur triphasé :** Amen Allah Sfaxi et Mahdi Absi. Analyse FMDS, diagnostic et pronostic sur simulation.

Les pages correspondantes se trouvent dans `projets/fmds.html`, `projets/batterie.html` et `projets/onduleur.html`. L’accueil `index.html` et les répertoires `projets/`, `assets/` et `documents/` doivent se trouver directement à la racine du dépôt GitHub.

## Mettre à jour ton dépôt GitHub existant : `MohamedAchrefNajjar/portfolio-FMDS`

1. Décompresse le ZIP **Portfolio_FMDS_3_Projets_APERCUS_GITHUB.zip** sur ton ordinateur.
2. Ouvre https://github.com/MohamedAchrefNajjar/portfolio-FMDS et sélectionne la branche `main`.
3. Téléverse le contenu **à la racine** avec `Add file > Upload files`. L’interface GitHub peut signaler des fichiers existants : confirme leur remplacement si elle le permet.
4. Si GitHub refuse de remplacer certains fichiers, utilise la fonction d’édition en ligne pour les fichiers texte ou un outil Git local afin de remplacer le contenu du dépôt. Si tu choisis de repartir d’un dépôt vide, importe simplement le contenu décompressé.
5. **Supprime l’ancien fichier `assets/js/config.js`** s’il reste dans le dépôt : il n’est plus utilisé.
6. Dans `Settings > Pages`, sélectionne `Deploy from a branch`, `main`, `/(root)`, puis `Save`. Le lien publié doit suivre la forme `https://mohamedachrefnajjar.github.io/portfolio-FMDS/`.

**Important :** `index.html` doit être à la racine, et non à l’intérieur d’un dossier parent.

## Aperçus de la dashboard (Projet 1)

La page `projets/fmds.html` présente uniquement des images de l’interface, montrant l’accueil, la cohorte simulée, la fiabilité et Weibull, la maintenabilité et la prédiction expérimentale. Les images peuvent être agrandies. Les captures ne sont pas interactives et ne nécessitent aucun serveur Python.

## Confidentialité et droit de diffusion

Le **projet 1** fournit seulement une présentation publique ne contenant pas la base industrielle détaillée. Les **rapports complets des projets 2 et 3** sont inclus en PDF : obtenir l’accord de leurs auteurs avant publication dans un dépôt public. Les valeurs FMDS sur transformateurs virtuels et sur la flotte d’onduleurs sont issues de simulations. Les données simulées ne doivent pas être présentées comme des mesures industrielles.
