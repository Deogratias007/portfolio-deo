# Portfolio de Deo-Gratias AKOWANOU

Mon portfolio de développeur, en ligne sur
[deogratias-akowanou.netlify.app](https://deogratias-akowanou.netlify.app).

Je suis développeur web à Cotonou, au Bénin. Les projets présentés (Logozo,
MVD Manager, Mon Pass, le site SenseLab) sont décrits sur la page avec leur
statut réel, les choix techniques et ce qui reste à faire.

## Choix techniques

- **HTML, CSS et JavaScript sans framework ni étape de compilation.** Une page
  de présentation n'a pas besoin de plus, et elle s'ouvre vite sur un téléphone
  en connexion lente.
- **Une seule police, Archivo, auto-hébergée.** Version variable réduite aux
  caractères du français et aux plages de graisse et de largeur utilisées
  (52 Ko). Le nom s'élargit au chargement en animant l'axe de largeur.
- **Les captures sont de vraies pages en production**, prises avec Playwright,
  en WebP avec une version JPEG de secours, chargées seulement à l'approche.
- **Les animations respectent `prefers-reduced-motion`**, et tout le contenu
  reste lisible sans JavaScript.
- **Le pied de page affiche ce que le navigateur du visiteur a réellement
  chargé**, mesuré avec l'API Performance.

## Structure

```text
index.html        la page
css/style.css     la mise en forme
js/main.js        défilement des téléphones, apparitions, progression, poids
fonts/            Archivo, sous-ensemble variable
images/           captures, portrait, icône, image de partage
```

## Lancer en local

```bash
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000`.

## Mise en ligne

Netlify publie automatiquement chaque envoi sur la branche `main`.
