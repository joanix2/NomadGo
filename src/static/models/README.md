# 🚐 Modèles 3D - NomadGo

Ce dossier contient les modèles 3D GLB (glTF Binary) pour la visualisation 3D des vans.

## 📋 Configuration

### Placer votre modèle GLB

1. **Téléchargez ou créez un modèle GLB** :
   - [Sketchfab](https://sketchfab.com) - Cherchez "van 3d model GLB"
   - [TurboSquid](https://www.turbosquid.com)
   - [CGTrader](https://www.cgtrader.com)
   - Créez le vôtre avec [Blender](https://www.blender.org) (gratuit)

2. **Placez le fichier GLB** :

   ```
   Renommez votre fichier en: van.glb
   Placez-le dans: src/static/models/van.glb
   ```

3. **Redémarrez l'application**

## 🎨 Créer un modèle avec Blender (gratuit)

1. **Téléchargez Blender** : https://www.blender.org/download/
2. **Créez votre van aménagé**
3. **Exportez en GLB** :
   - File → Export As → glTF Binary (.glb)
   - Choisissez optimisations si nécessaire

## 🔧 Modèle par défaut

Si aucun modèle GLB n'est trouvé, l'application génère automatiquement un van luxe avec les couleurs NomadGo :

- 🟤 Carosserie : Or/Marron luxe (#d4a574)
- 🪟 Vitres : Bleu ciel
- 🛞 Roues : Noir

## 📝 Spécifications recommandées

Pour de meilleures performances :

- **Taille de fichier** : < 5 MB
- **Polygones** : < 100k triangles
- **Format** : GLB (format binaire compressé)
- **Résolution texture** : 2048x2048 max

## ✅ Modèles téléchargés gratuitement recommandés

Voici quelques liens rapides :

- [Campervan Free](https://sketchfab.com/search?q=campervan+free&type=models)
- [Van 3D Models](https://www.cgtrader.com/search?query=van+3d+model)

## 🐛 Troubleshooting

**Le modèle ne s'affiche pas ?**

1. Vérifiez le nom du fichier : doit être `van.glb`
2. Vérifiez le chemin : `/static/models/van.glb`
3. Vérifiez la console du navigateur pour les erreurs
4. Essayez un autre fichier GLB

**Performance lente ?**

1. Réduisez la taille du fichier
2. Optimisez les textures avec [Babylonjs Sandbox](https://www.babylonjs-playground.com/)
3. Utilisez un modèle avec moins de polygones
