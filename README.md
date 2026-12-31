# Plan Vars – Risoul

Plan interactif des pistes de Vars et de Risoul (La Forêt Blanche), saison 2026-2027, utilisable sans réseau.

**Ouvrir l'application : https://notcgerard.github.io/plan-vars-risoul/**

> Application personnelle, non officielle. Le balisage sur place et les consignes des pisteurs priment toujours.

## Installer sur iPhone

Notice à imprimer ou à envoyer : **[installer-sur-iphone.pdf](installer-sur-iphone.pdf)** (une page, avec un code QR).

À faire **avec du réseau, avant d'aller skier** :

1. Ouvrir https://notcgerard.github.io/plan-vars-risoul/ dans Safari.
2. Toucher **Partager**, puis **Sur l'écran d'accueil**.
3. Laisser activé **Ouvrir comme app web**, puis toucher **Ajouter**.
4. Ouvrir l'application depuis sa nouvelle icône, toujours avec du réseau. C'est à ce moment qu'elle s'enregistre sur le téléphone.
5. Dans l'onglet **Infos**, tout en bas, attendre le message « Application enregistrée : le plan s'ouvre sans réseau ».

Ensuite, toujours passer par l'icône, pas par le lien.

- Selon le réglage de Safari, le bouton Partager se trouve parfois dans le menu de la page.
- Si « Sur l'écran d'accueil » n'apparaît pas : descendre en bas de la liste, toucher « Modifier les actions » et l'ajouter.

## Avec ou sans réseau

| Sans réseau | Avec réseau seulement |
| --- | --- |
| Plan, recherche, fiches des pistes et des remontées | Ouverture des webcams |
| Calcul d'itinéraire et mode étape par étape | Nouveau bulletin (fermetures, pistes damées) |
| « Où suis-je ? » (GPS, à découvert) | Nouvelle météo |
| Dernières fermetures, météo et pistes damées reçues, avec leur date ou leur heure | Nouvelle version de l'application |

Conseil : ouvrir l'application chaque matin avec du réseau, pour partir avec les informations du jour.

Les nouvelles versions s'installent seules. Le numéro de version est tout en bas de l'onglet Infos.

## Ce qu'il faut savoir

- Les fermetures viennent des bulletins publics des deux stations. Une station peut signaler un changement avec du retard.
- Les itinéraires ont été vérifiés par calcul et recoupés avec les tracés réels et le relief, mais pas essayés sur place.
- La météo est une prévision calculée, pas une mesure. Elle ne renseigne pas sur le risque d'avalanche.
- Le damage est affiché quand la station le communique. L'heure est celle du bulletin, pas celle du passage de la dameuse.
- La position GPS reste sur le téléphone.

## Contenu du dépôt

- `site/` : l'application mise en ligne.
- `source/` : fichiers de fabrication du plan.
- `robot/` : lecture des bulletins (`lire.mjs`), de la météo (`meteo.mjs`), relance automatique (`veille.mjs`) et tests.
- `.github/workflows/site.yml` : lit les bulletins et la météo, puis met le site en ligne.
- `.github/workflows/veille.yml` : lance cette lecture toutes les 30 minutes, de 8h07 à 17h37 (heure de Paris). S'arrête seule le 2 mai 2027.

Réglage nécessaire : Settings > Pages > Source : GitHub Actions.

## Sources

- Bulletins d'ouverture : stations de Vars et de Risoul.
- Tracés réels, pour la position GPS : © les contributeurs d'[OpenStreetMap](https://www.openstreetmap.org/copyright), licence ODbL.
- Relief : IGN, via Mapterhorn.
- Météo : [Open-Meteo.com](https://open-meteo.com/), licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr), valeurs arrondies.
- Webcams : simples liens vers les pages des fournisseurs, aucune image n'est copiée.
