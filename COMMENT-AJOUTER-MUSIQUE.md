# 🎵 Comment Ajouter de la Musique

## Étape 1 : Télécharger une musique romantique

### Sites gratuits recommandés :

**YouTube Audio Library** (le plus simple)
1. Va sur : https://studio.youtube.com/channel/UC.../music
2. Cherche "romantic piano" ou "love song"
3. Télécharge en MP3

**Pixabay Music** (gratuit, sans compte)
1. Va sur : https://pixabay.com/music/
2. Cherche "romantic", "piano", "love"
3. Télécharge en MP3

**Uppbeat** (gratuit avec attribution)
1. Va sur : https://uppbeat.io/
2. Crée un compte gratuit
3. Cherche "romantic"
4. Télécharge

### Suggestions de recherche :
- "romantic piano"
- "acoustic love song"
- "soft indie"
- "ambient romantic"
- "wedding music"

## Étape 2 : Préparer le fichier

1. **Renomme** ton fichier en : `background-music.mp3`
2. **Vérifie** que c'est bien un fichier MP3
3. **Taille recommandée** : moins de 5MB

## Étape 3 : Ajouter au projet

1. Ouvre le dossier : `C:/Users/Emmer/Herd/love-story/public/music/`
2. **Colle** ton fichier `background-music.mp3` dedans
3. **Supprime** le fichier `demo-music.mp3` (c'est juste un placeholder)

## Étape 4 : Tester

1. Rafraîchis ton navigateur (F5)
2. Clique sur le bouton play en bas à droite
3. La musique devrait démarrer !

## ⚙️ Réglages

Le volume est réglé à 30% par défaut.

Pour changer le volume, ouvre :
`src/components/MusicPlayer.jsx`

Ligne 14, change :
```javascript
audioRef.current.volume = 0.3  // 0.3 = 30%, change à 0.5 pour 50%
```

## ❌ Problèmes courants

**La musique ne démarre pas ?**
- Vérifie que le fichier s'appelle exactement `background-music.mp3`
- Vérifie qu'il est dans le bon dossier : `public/music/`
- Rafraîchis la page (F5)

**Le bouton est grisé ?**
- Ça veut dire qu'il n'y a pas de fichier audio
- Ajoute ton fichier `background-music.mp3`

**La musique s'arrête ?**
- Elle est en boucle automatique
- Vérifie la console du navigateur (F12) pour voir les erreurs

## 🎼 Recommandations musicales

Pour une ambiance romantique parfaite :
- **Durée** : 2-4 minutes (elle tournera en boucle)
- **Style** : Piano, guitare acoustique, instrumental doux
- **Tempo** : Lent à modéré
- **Volume** : Pas trop fort, juste une ambiance de fond

Exemples de titres qui fonctionnent bien :
- "A Thousand Years" (instrumental)
- "River Flows in You" (Yiruma)
- "Clair de Lune" (Debussy)
- Toute musique de piano romantique

Profite bien ! 💕
