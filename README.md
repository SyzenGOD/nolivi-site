# Site de Nolivi

Pages publiques de l'app (GitHub Pages, branche `main`, dossier racine), en 12 langues
(français à la racine, les autres dans `/en/`, `/es/`, `/de/`…) :

- https://syzengod.github.io/nolivi-site/
- https://syzengod.github.io/nolivi-site/confidentialite.html (URL donnée à Apple et Google)
- https://syzengod.github.io/nolivi-site/assistance.html (URL d'assistance, suppression des données et mentions légales)

**Ne pas modifier ces pages à la main.** Elles sont fabriquées depuis le dépôt de l'app
(`outils/site/`, voir son LISEZMOI) :

```bash
cd nolivi
npm test
node outils/site/generer.mjs ../nolivi-site
```

Ne pas renommer ce dépôt : les adresses sont enregistrées chez Apple, chez Google et dans l'app.
