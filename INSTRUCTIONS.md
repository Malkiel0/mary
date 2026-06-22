# Guide Rapide - Ajouter Vos Contenus

## Étape 1 : Préparer vos fichiers

### Créer les dossiers dans `public/`

```
public/
├── images/
├── videos/
└── music/
```

### Renommer vos fichiers

**Images pour la section Hero :**
- `hero-background.jpg` - Votre plus belle photo ensemble (floue en arrière-plan)

**Images pour "Nos Moments" :**
- `memory-1.jpg`, `memory-2.jpg`, etc.

**Vidéos pour "Nos Moments" :**
- `memory-1.mp4`, `memory-2.mp4`, etc.

**Images pour la galerie :**
- `gallery-1.jpg` à `gallery-8.jpg` (ou plus)

**Images intimes (noir et blanc) :**
- `intimate-1.jpg` à `intimate-6.jpg` (ou plus)

**Musique :**
- `background-music.mp3` - Une musique douce et romantique

## Étape 2 : Modifier le fichier data.js

Ouvrez `src/data.js` et remplacez :

### Les souvenirs (section "Nos Moments")

```javascript
export const memoriesData = [
  {
    type: 'image',
    src: '/images/memory-1.jpg',
    title: 'Notre première sortie',
    caption: 'Ce jour où tout a commencé',
    message: 'Je me rappelle de ton sourire ce jour-là...'
  },
  {
    type: 'video',
    src: '/videos/memory-1.mp4',
    title: 'Nos fous rires',
    caption: 'Impossible de ne pas sourire',
    message: 'Cette vidéo me fait rire à chaque fois'
  },
  {
    type: 'message',
    title: 'Un mot pour toi',
    message: 'Tu es la plus belle chose qui me soit arrivée.'
  },
]
```

### Les photos de la galerie

```javascript
export const galleryPhotos = [
  {
    src: '/images/gallery-1.jpg',
    caption: 'Notre premier selfie'
  },
  {
    src: '/images/gallery-2.jpg',
    caption: 'Un dimanche parfait'
  },
]
```

### Les petits mots d'amour

```javascript
export const loveLetters = [
  { message: 'Merci d\'être toi.' },
  { message: 'Tu es mon endroit préféré.' },
  { message: 'Avec toi, je me sens chez moi.' },
]
```

### La timeline

```javascript
export const timelineEvents = [
  {
    title: 'Notre Rencontre',
    date: 'Janvier 2024',
    description: 'Le jour où nos chemins se sont croisés.'
  },
  {
    title: 'Premier rendez-vous',
    date: 'Février 2024',
    description: 'Ce café qui a duré 4 heures...'
  },
]
```

## Étape 3 : Tester

```bash
npm run dev
```

Ouvrez `http://localhost:5173` et admirez le résultat.

## Étape 4 : Ajuster les détails

### Changer les couleurs

Dans `tailwind.config.js`, modifiez :

```javascript
romantic: {
  pink: '#ffd6d6',    // Votre rose préféré
  beige: '#f5e6d3',   // Votre beige
  cream: '#fff8f0',   // Votre crème
}
```

### Changer le texte du Hero

Dans `src/components/Hero.jsx`, ligne 30 :

```javascript
const title = "Notre petite histoire"  // Changez ici
```

Et ligne 50 :

```javascript
Quelques souvenirs d'un amour qui continue de grandir  // Changez ici
```

### Changer le message final

Dans `src/components/Footer.jsx`, ligne 50 :

```javascript
Merci d'avoir rempli une partie de ma vie de tellement de beaux souvenirs.
```

## Conseils Pro

### Pour les photos
- Utilisez des photos de bonne qualité
- Variez les cadrages (portraits, paysages, détails)
- Mélangez photos spontanées et posées

### Pour les vidéos
- Gardez-les courtes (10-30 secondes)
- Privilégiez les moments authentiques
- Assurez-vous qu'elles soient bien éclairées

### Pour la musique
- Choisissez une musique qui vous rappelle quelque chose
- Volume doux (le lecteur est réglé à 30%)
- Minimum 2-3 minutes pour éviter les répétitions trop rapides

### Pour les messages
- Soyez authentique
- Variez entre humour et émotion
- Évitez les messages trop longs

## Problèmes courants

**Les images ne s'affichent pas ?**
- Vérifiez que les fichiers sont bien dans `public/images/`
- Vérifiez l'orthographe des noms de fichiers
- Les chemins doivent commencer par `/images/`

**La musique ne se lance pas ?**
- Certains navigateurs bloquent l'autoplay
- L'utilisateur doit cliquer sur le bouton play

**Les vidéos sont lentes ?**
- Compressez-les (max 10MB)
- Utilisez un format MP4 H.264

## Déploiement rapide

### Netlify (le plus simple)

1. Buildez le projet :
```bash
npm run build
```

2. Allez sur [netlify.com](https://netlify.com)
3. Glissez-déposez le dossier `dist/`
4. Votre site est en ligne

### Partager le lien

Une fois déployé, vous aurez un lien type :
`https://notre-histoire-damour.netlify.app`

Envoyez-le à votre copine et profitez de sa réaction.

## Bonus : Idées de personnalisation

- Ajoutez une section "Nos projets futurs"
- Créez une page secrète avec un code d'accès
- Ajoutez un compteur de jours ensemble
- Intégrez une carte avec vos lieux importants
- Ajoutez un quiz "Qui connaît le mieux l'autre"

Amusez-vous bien et profitez de ce moment spécial.
