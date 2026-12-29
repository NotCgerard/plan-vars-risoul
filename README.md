# Plan Vars Risoul (personnel, non officiel)

- `site/` : l'application, utilisable sans réseau une fois ajoutée à l'écran d'accueil.
- `robot/` : lecture des bulletins publics de Vars et de Risoul, avec ses tests.
- `.github/workflows/site.yml` : toutes les 30 minutes en journée, lit les bulletins puis met le site en ligne.
- `source/` : fichiers de fabrication du plan.

Réglage nécessaire : Settings > Pages > Source : GitHub Actions.
Le balisage et les consignes des pisteurs priment toujours.
