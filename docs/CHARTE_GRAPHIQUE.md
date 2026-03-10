# Charte Graphique — NomadGo

## Positionnement

NomadGo est une marque de vans aménagés haut de gamme. Le ton visuel doit évoquer
**le luxe sobre**, la liberté maîtrisée et l'excellence artisanale — à mi-chemin entre
une maison de couture parisienne (Hermès, Loro Piana) et une marque outdoor premium
(Aesop, Porsche Design). Rien d'ostentatoire : l'élégance est dans la retenue.

---

## Palette de couleurs

| Rôle              | Nom         | Hex       | Usage                                |
| ----------------- | ----------- | --------- | ------------------------------------ |
| Fond principal    | Blanc cassé | `#FAFAF8` | Fond de page, sections claires       |
| Fond secondaire   | Crème       | `#F5F0EA` | Sections alternées, cartes           |
| Accent principal  | Or chaud    | `#C9A96E` | CTA, titres accent, bordures, icônes |
| Accent secondaire | Or foncé    | `#8B6F47` | Hover, liens secondaires             |
| Texte principal   | Brun noir   | `#1C1410` | Corps de texte, titres               |
| Texte secondaire  | Brun clair  | `#6B5744` | Sous-titres, légendes                |
| Fond sombre       | Noir brun   | `#0F0B08` | Navbar, footer, sections contrastées |
| Surbrillance      | Or pâle     | `#F0E0C0` | Texte sur fond sombre                |

### Règles d'utilisation

- **Blanc cassé + Or** : combinaison principale, chaleureuse sans être clinquante
- **Noir brun + Or pâle** : pour les éléments forts (navbar, CTA principal, footer)
- **Jamais** de bleu ou de vert dans l'interface — ils cassent le registre luxe/terre
- Le fond n'est jamais un blanc pur `#FFF` : toujours légèrement teinté crème

---

## Typographie

### Titres — Famille serif élégante

- Police : `Georgia, 'Times New Roman', serif` (fallback system)
- Cible idéale : `Playfair Display` (Google Fonts) ou `Cormorant Garamond`
- Graisse : **300** (light) ou **400** (regular) — jamais bold sur les grands titres
- Letter-spacing : `0.5px` à `2px` selon la taille
- Couleur : `#1C1410` sur fond clair, `#F0E0C0` sur fond sombre

### Corps de texte — Sans-serif aéré

- Police : `'Gill Sans', 'Optima', Helvetica, Arial, sans-serif`
- Taille base : `1rem` (16px), line-height : `1.85`
- Couleur : `#3D2B1F` (légèrement plus chaud que noir pur)

### Eyebrows / Labels

- Police : sans-serif, **uppercase**, letter-spacing `4px`, taille `0.7rem`
- Couleur : `#C9A96E` (or chaud) systématiquement
- Séparateur possible avant un titre de section

---

## Espacement & Layout

- **Max-width** : `1200px` (container principal), `820px` (textes éditoriaux)
- **Padding sections** : `5rem 0` minimum, `8rem 0` pour les sections flagship
- **Grid** : préférer 3 colonnes pour les grilles produit (jamais 4 sur desktop)
- **Séparateurs** : `1px solid rgba(201, 169, 110, 0.25)` — fin et doré, jamais gris

---

## Composants UI

### Navbar

- Fond : `#0F0B08` (noir brun)
- Logo : typographie serif, couleur or `#C9A96E`, sans emoji
- Liens : `#F0E0C0` normaux, `#C9A96E` au hover — sans soulignement
- Hauteur : sobre, `1rem` de padding vertical

### Boutons

- **Primaire** : fond or `#C9A96E`, texte brun foncé `#1C1410`, sans border-radius agressif (`2px`)
- **Secondaire** : fond transparent, bordure or `1px solid #C9A96E`, texte or — effet "contour"
- **Hover** : translation légère `translateY(-2px)`, jamais d'effet trop brusque
- Pas de `border-radius` supérieur à `3px` — les angles arrondis = marque grand public

### Cards / Vans

- Fond blanc cassé `#FAFAF8`
- Bordure top `2px solid #C9A96E` (signature de la marque)
- Ombre très douce : `0 2px 20px rgba(0,0,0,0.06)`
- Prix en or, caractéristiques en brun clair

### Footer

- Fond `#0F0B08`, identique à la navbar (cohérence)
- Texte `#6B5744`, liens `#C9A96E`
- Séparateur horizontal en or 30% opacité

---

## Ton visuel général (inspiré Hermès)

- Beaucoup de **blanc/espace négatif** — le luxe n'est pas encombré
- Photographie et vidéo en pleine largeur, overlay semi-transparent brun (jamais noir pur)
- Texte éditorial centré, colonnes étroites — la lisibilité prime
- Animations : lentes et fluides (`0.4s ease`), jamais de bounce ou d'effet cartoon
- Pas d'icônes emoji dans l'interface finale (ils abaissent le registre du luxe)
