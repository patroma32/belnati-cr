# BèlNati CR — Installation sur portable (PWA)

## Contenu du dossier

```
belnati-cr/
├── index.html            → l'application
├── manifest.webmanifest  → identité de l'app (nom, icônes, couleurs)
├── sw.js                 → service worker (cache hors-ligne de l'interface)
├── LISEZMOI.md
└── icons/
    ├── icon-192.png
    ├── icon-512.png
    ├── icon-maskable-512.png
    └── apple-touch-icon.png
```

## 1. Déployer sur GitHub Pages (comme l'app de gestion de production)

1. Créer un dépôt (ex. `belnati-cr`) ou un sous-dossier d'un dépôt existant.
2. Y déposer **tout le contenu de ce dossier** (les 4 fichiers + le dossier `icons/`).
3. Settings → Pages → Deploy from branch → `main` / racine.
4. L'app est disponible sur `https://<compte>.github.io/belnati-cr/`.

> ⚠️ La PWA exige le HTTPS : ouvrir `index.html` directement depuis le
> téléphone (fichier local) fonctionne, mais sans installation ni cache.
> GitHub Pages fournit le HTTPS automatiquement.

## 2. Installer sur le téléphone

**Android (Chrome)** : ouvrir l'URL → un bouton « 📲 Installer l'application »
apparaît dans l'en-tête (ou menu ⋮ → *Ajouter à l'écran d'accueil*).
L'app s'ouvre ensuite en plein écran, avec son icône verte BèlNati.

**iPhone (Safari)** : ouvrir l'URL → bouton Partager → *Sur l'écran d'accueil*.

## 3. À savoir en usage mobile

- **Micro en direct** : garder l'app au premier plan pendant la réunion.
  L'écran reste allumé automatiquement pendant l'enregistrement (Wake Lock).
  La reconnaissance vocale nécessite une connexion internet.
- **Fichiers audio** : les enregistrements du dictaphone du téléphone
  (M4A, MP3) se transcrivent via ElevenLabs — connexion requise.
- **Hors-ligne** : l'interface s'ouvre sans réseau (cache), mais la
  transcription et la génération du CR nécessitent internet.
- **Mise à jour** : après avoir remplacé les fichiers sur GitHub Pages,
  fermer et rouvrir l'app deux fois (le service worker se met à jour
  en arrière-plan). En cas de doute, changer `belnati-cr-v1` en
  `belnati-cr-v2` dans `sw.js`.
