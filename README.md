# Notre Histoire d'Amour - Landing Page Romantique

Une landing page React émotionnelle et premium créée avec amour pour raconter votre histoire.

## Stack Technique

- **React 18** avec Vite
- **Tailwind CSS** pour le styling
- **Framer Motion** pour les animations
- **Lucide React** pour les icônes

## Installation

### 1. Installer les dépendances

```bash
cd love-story
npm install
```

### 2. Ajouter vos contenus

#### Structure des dossiers pour les médias

Créez ces dossiers dans le dossier `public/` :

```
public/
├── images/
│   ├── hero-background.jpg
│   ├── memory-1.jpg
│   ├── memory-2.jpg
│   ├── gallery-1.jpg à gallery-8.jpg
│   └── intimate-1.jpg à intimate-6.jpg
├── videos/
│   ├── memory-1.mp4
│   └── memory-2.mp4
└── music/
    └── background-music.mp3
```

#### Modifier le contenu

Ouvrez le fichier `src/data.js` et personnalisez :

**1. Image de fond du Hero**
```javascript
export const heroData = {
  backgroundImage: '/images/hero-background.jpg',
}
```

**2. Musique de fond**
```javascript
export const musicData = {
  src: '/music/background-music.mp3',
}
```

**3. Section "Nos Moments"**
```javascript
export const memoriesData = [
  {
    type: 'image',              // 'image', 'video' ou 'message'
    src: '/images/memory-1.jpg',
    title: 'Titre du souvenir',
    caption: 'Texte au survol',
    message: 'Message au dos de la carte'
  },
  // Ajoutez autant de souvenirs que vous voulez
]
```

**4. Galerie photos**
```javascript
export const galleryPhotos = [
  {
    src: '/images/gallery-1.jpg',
    caption: 'Légende de la photo'
  },
  // Ajoutez vos photos
]
```

**5. Petits mots d'amour**
```javascript
export const loveLetters = [
  {
    message: 'Votre message romantique ici'
  },
  // Ajoutez vos messages
]
```

**6. Galerie intime**
```javascript
export const intimatePhotos = [
  {
    src: '/images/intimate-1.jpg',
    caption: 'Légende'
  },
  // Vos photos en noir et blanc
]
```

**7. Timeline**
```javascript
export const timelineEvents = [
  {
    title: 'Notre Rencontre',
    date: 'Janvier 2024',
    description: 'Description de l\'événement'
  },
  // Vos événements importants
]
```

### 3. Lancer le projet

```bash
npm run dev
```

Le site sera accessible sur `http://localhost:5173`

### 4. Build pour production

```bash
npm run build
```

Les fichiers optimisés seront dans le dossier `dist/`

## Recommandations pour les médias

### Images
- **Format** : JPG ou PNG
- **Résolution** : Minimum 1920x1080 pour le hero, 1200x800 pour les autres
- **Poids** : Compressez vos images (max 500KB par image)
- **Outils** : TinyPNG, Squoosh

### Vidéos
- **Format** : MP4 (H.264)
- **Résolution** : 1080p maximum
- **Durée** : 10-30 secondes recommandé
- **Poids** : Max 10MB par vidéo

### Musique
- **Format** : MP3
- **Qualité** : 128-192 kbps
- **Durée** : 2-3 minutes minimum (en boucle)
- **Volume** : Normalisé, pas trop fort

### Suggestions de musiques romantiques

Recherchez sur des sites de musique libre de droits :
- Piano romantique
- Acoustic love songs
- Soft indie
- Ambient romantic

Sites recommandés :
- Epidemic Sound
- Artlist
- Uppbeat
- YouTube Audio Library

## Personnalisation avancée

### Modifier les couleurs

Dans `tailwind.config.js`, section `colors` :

```javascript
romantic: {
  pink: '#ffd6d6',    // Rose romantique
  beige: '#f5e6d3',   // Beige doux
  cream: '#fff8f0',   // Crème
}
```

### Modifier les polices

Dans `index.html`, changez les Google Fonts :

```html
<link href="https://fonts.googleapis.com/css2?family=VotrePolice&display=swap" rel="stylesheet">
```

Puis dans `tailwind.config.js` :

```javascript
fontFamily: {
  script: ['VotrePoliceScript', 'cursive'],
  elegant: ['VotrePoliceElegante', 'serif'],
  modern: ['VotrePoliceModerne', 'sans-serif'],
}
```

## Structure du projet

```
love-story/
├── public/              # Fichiers statiques (images, vidéos, musique)
├── src/
│   ├── components/      # Composants React
│   │   ├── Hero.jsx
│   │   ├── MusicPlayer.jsx
│   │   ├── MemoryCard.jsx
│   │   ├── VideoModal.jsx
│   │   ├── Gallery.jsx
│   │   ├── LoveLetter.jsx
│   │   ├── IntimateGallery.jsx
│   │   ├── Timeline.jsx
│   │   └── Footer.jsx
│   ├── data.js          # Données à personnaliser
│   ├── App.jsx          # Composant principal
│   ├── main.jsx         # Point d'entrée
│   └── index.css        # Styles globaux
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Fonctionnalités

- Hero section avec animation lettre par lettre
- Lecteur audio flottant avec contrôles
- Cards mémoires avec effet flip
- Modal plein écran pour images/vidéos
- Galerie masonry responsive
- Enveloppes interactives pour messages
- Galerie intime en noir et blanc
- Timeline animée au scroll
- Footer avec particules de coeurs
- Animations Framer Motion partout
- 100% responsive mobile/desktop

## Déploiement

### Netlify (recommandé)

1. Créez un compte sur [Netlify](https://netlify.com)
2. Glissez-déposez le dossier `dist/` après le build
3. Votre site est en ligne

### Vercel

```bash
npm install -g vercel
vercel
```

## Support

Pour toute question ou personnalisation, modifiez directement les fichiers :
- `src/data.js` pour le contenu
- `tailwind.config.js` pour les couleurs
- Les composants dans `src/components/` pour la structure

## Licence

Projet personnel - Créé avec amour
