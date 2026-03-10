# NomadGo - Template FastAPI + SQLite + Jinja

Template de projet complet pour une application FastAPI avec SQLite et templates Jinja2.

## 🚀 Démarrage rapide

### 1. Installation des dépendances

```bash
pip install -r requirements.txt
```

### 2. Configuration

Créer un fichier `.env` à partir de `.env.example`:

```bash
cp .env.example .env
```

### 3. Lancer l'application

```bash
python run.py
```

L'application sera disponible à `http://localhost:8000`

## 📁 Structure du projet

```
.
├── src/                      # Code source principal
│   ├── main.py              # Point d'entrée de l'application
│   ├── database.py          # Configuration de la base de données
│   ├── models.py            # Modèles SQLAlchemy
│   ├── seed.py              # Script de population BD
│   ├── routes/
│   │   ├── pages.py         # Routes des pages
│   │   ├── vans.py          # Routes des vans
│   │   └── contacts.py      # Routes API des contacts
│   ├── templates/           # Templates Jinja2
│   │   ├── base.html
│   │   ├── index.html
│   │   ├── about.html
│   │   ├── contact.html
│   │   └── vans/
│   └── static/              # Fichiers statiques
│       ├── css/
│       └── js/
├── requirements.txt         # Dépendances Python
├── .env.example            # Variables d'environnement (template)
├── .gitignore
├── run.py                   # Script pour lancer l'app
└── README.md
```

## 🗄️ Base de données

Le projet utilise SQLite avec les tables suivantes:

### Van

- `id`: Identifiant unique
- `name`: Nom du van
- `description`: Description
- `price_per_day`: Prix par jour
- `capacity`: Capacité en personnes
- `image_url`: URL de l'image
- `available`: Disponibilité (booléen)

### Booking

- `id`: Identifiant unique
- `customer_name`: Nom du client
- `customer_email`: Email du client
- `van_id`: Référence au van
- `start_date`: Date de début
- `end_date`: Date de fin
- `total_price`: Prix total
- `status`: Statut de la réservation

### Contact

- `id`: Identifiant unique
- `name`: Nom du visiteur
- `email`: Email du visiteur
- `subject`: Sujet du message
- `message`: Contenu du message
- `read`: Message lu (booléen)

## 🛣️ Routes disponibles

### Pages

- `GET /` - Page d'accueil
- `GET /about` - À propos
- `GET /contact` - Page de contact

### Vans

- `GET /vans` - Liste des vans
- `GET /vans/{van_id}` - Détail d'un van

### API

- `POST /api/contacts/` - Soumettre un message de contact

## 🎨 Personalisation

### Ajouter des vans à la base de données

La structure de la base est créée automatiquement au premier lancement. Vous pouvez ajouter des vans via :

1. Une interface d'administration (à créer)
2. Un script de population (`seed.py`)
3. Une API d'administration

### Modifier les styles

Tous les styles sont dans `src/static/css/style.css`. Vous pouvez modifier les variables CSS au début du fichier :

```css
:root {
  --primary-color: #ff6b6b;
  --secondary-color: #4ecdc4;
  /* ... */
}
```

### Ajouter des routes

Créer un nouveau fichier dans `src/routes/` et l'inclure dans `src/main.py` :

```python
from routes import ma_route
app.include_router(ma_route.router)
```

## 🔧 Outils utiles

### Accéder à la documentation API

`http://localhost:8000/docs` - Swagger UI
`http://localhost:8000/redoc` - ReDoc

### Créer une migration

```bash
# Les modèles sont créés automatiquement au lancement
```

## 📝 Notes

- La base de données est créée automatiquement au premier lancement
- Les fichiers statiques (CSS, JS) se mettent à jour en temps réel en développement
- Les templates Jinja2 sont reloaded en développement

## 🎨 Visualisation 3D (Nouvelle Feature!)

La page d'accueil inclut maintenant une **visualisation 3D interactive du van** utilisant **Three.js**.

### Fonctionnalités 3D:

- 🚐 Modèle 3D réaliste du van
- 🔄 Rotation interactive à la souris
- 🔍 Zoom avec la molette
- 💫 Animation continue
- ✨ Éclairage et ombres réalistes

### Interactions:

- **Clic + Déplacement**: Faire tourner le van
- **Molette Souris**: Zoom avant/arrière
- **Inactif**: Le van tourne automatiquement

Pour plus de détails, voir [IMPROVEMENTS.md](IMPROVEMENTS.md)

## 🚀 Production

Pour le déployer en production:

1. Définir `DEBUG=False` dans `.env`
2. Utiliser un serveur ASGI comme Gunicorn
3. Configurer une vraie base de données (PostgreSQL recommandé)

```bash
pip install gunicorn
gunicorn -w 4 -k uvicorn.workers.UvicornWorker src.main:app
```

## 📚 Documentation supplémentaire

- [FastAPI](https://fastapi.tiangolo.com/)
- [SQLAlchemy](https://www.sqlalchemy.org/)
- [Jinja2](https://jinja.palletsprojects.com/)
