# 🚀 GUIDE RAPIDE - Démarrage en 5 Minutes

## ✅ Étape 1 : Installation (FAIT ✓)

Les dépendances sont déjà installées.

## 📁 Étape 2 : Ajouter vos contenus

### Dossiers créés pour vous :
- `public/images/` - Mettez vos photos ici
- `public/videos/` - Mettez vos vidéos ici
- `public/music/` - Mettez votre musique ici

### Fichiers à ajouter :

**IMAGES (dans public/images/) :**
```
hero-background.jpg      ← Photo de fond principale
memory-1.jpg, memory-2.jpg, etc.
gallery-1.jpg à gallery-8.jpg
intimate-1.jpg à intimate-6.jpg
```

**VIDEOS (dans public/videos/) :**
```
memory-1.mp4, memory-2.mp4, etc.
```

**MUSIQUE (dans public/music/) :**
```
background-music.mp3
```

## ✏️ Étape 3 : Personnaliser le contenu

Ouvrez `src/data.js` et modifiez :

### Exemple rapide :

```javascript
export const memoriesData = [
  {
    type: 'image',
    src: '/images/memory-1.jpg',
    title: 'Notre première sortie',
    caption: 'Ce jour où tout a commencé',
    message: 'Je me rappelle encore de ton sourire...'
  },
  {
    type: 'video',
    src: '/videos/memory-1.mp4',
    title: 'Nos fous rires',
    caption: 'Impossible de ne pas sourire',
    message: 'Cette vidéo me fait rire à chaque fois'
  },
]
```

### Sections à personnaliser :

1. **heroData** - Image de fond
2. **memoriesData** - Vos souvenirs (photos/vidéos/messages)
3. **galleryPhotos** - Galerie de photos
4. **loveLetters** - Petits messages d'amour
5. **intimatePhotos** - Photos intimes en noir et blanc
6. **timelineEvents** - Dates importantes de votre histoire

## 🎨 Étape 4 : Lancer le projet

```bash
npm run dev
```

Ouvrez votre navigateur sur : `http://localhost:5173`

## 🎯 Étape 5 : Tester et ajuster

- Vérifiez que toutes vos images s'affichent
- Testez les vidéos
- Lancez la musique
- Testez sur mobile (responsive)

## 🚀 Étape 6 : Déployer

### Option 1 : Netlify (recommandé - gratuit)

1. Buildez le projet :
```bash
npm run build
```

2. Allez sur [netlify.com](https://netlify.com)
3. Créez un compte gratuit
4. Glissez-déposez le dossier `dist/` sur Netlify
5. Votre site est en ligne !

### Option 2 : Vercel (gratuit aussi)

```bash
npm install -g vercel
vercel
```

## 💡 Astuces

### Changer les couleurs
Modifiez `tailwind.config.js` :
```javascript
romantic: {
  pink: '#ffd6d6',    // Votre couleur
  beige: '#f5e6d3',
  cream: '#fff8f0',
}
```

### Changer le titre principal
Dans `src/components/Hero.jsx`, ligne 30 :
```javascript
const title = "Notre petite histoire"  // Changez ici
```

### Changer le message final
Dans `src/components/Footer.jsx`, ligne 50

## ⚠️ Problèmes courants

**Images ne s'affichent pas ?**
- Vérifiez les noms de fichiers (sensible à la casse)
- Vérifiez qu'ils sont dans `public/images/`

**Musique ne démarre pas ?**
- Cliquez sur le bouton play (les navigateurs bloquent l'autoplay)

**Vidéos lentes ?**
- Compressez-les (max 10MB)

## 📞 Commandes utiles

```bash
npm run dev      # Lancer en développement
npm run build    # Build pour production
npm run preview  # Prévisualiser le build
```

## 🎁 Bonus

Une fois le site déployé, vous aurez un lien unique à partager avec votre copine.

Exemple : `https://notre-histoire.netlify.app`

Profitez de ce moment spécial ! 💕
