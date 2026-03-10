# 🐳 Docker - Guide Complet NomadGo

## Vue d'ensemble

Ce guide explique comment utiliser Docker pour containeriser et déployer l'application NomadGo.

## 📋 Prérequis

- **Docker**: v20.10+
- **Docker Compose**: v1.29+
- **RAM**: 2GB minimum
- **Storage**: 1GB libre

### Installation Docker

**Linux**:

```bash
sudo apt-get install docker.io docker-compose
sudo usermod -aG docker $USER
newgrp docker
```

**Mac/Windows**:
Télécharger [Docker Desktop](https://www.docker.com/products/docker-desktop)

## 🚀 Démarrage Rapide

### 1. Build et Lancement

```bash
cd /home/joan/Documents/pacome

# Build l'image Docker
docker-compose build

# Lancer les services
docker-compose up -d

# Vérifier le status
docker-compose ps
```

### 2. Accéder à l'Application

```
HTTP:   http://localhost:8000     (FastAPI)
API:    http://localhost:8000/docs (Documentation interactive)
```

### 3. Arrêter les Services

```bash
docker-compose down
```

## 📦 Architecture Docker

### Services

#### App (FastAPI)

- **Image**: Python 3.11
- **Port**: 8000 (interne) → 8000 (hôte)
- **Volume**: `.:/app` (code en temps réel)
- **Healthcheck**: Vérification toutes les 30s
- **User**: `appuser` (non-root)

#### Nginx (Reverse Proxy)

- **Image**: nginx:alpine
- **Port**: 80 (hôte)
- **Port HTTPS**: 443 (futur)
- **Fonction**: Balance de charge, cache static, SSL

#### Database

- **Volume**: `nomadgo-db` (persistance)
- **Chemin**: `/app/data`

## 🔧 Configuration

### Fichiers de Configuration

```
pacome/
├── Dockerfile              # Image Python
├── docker-compose.yml      # Orchestration
├── .dockerignore          # Fichiers à ignorer
├── nginx.conf             # Configuration Nginx
└── .env                   # Variables d'env (optionnel)
```

### Variables d'Environnement

Créer `.env` au besoin:

```env
DEBUG=False
HOST=0.0.0.0
PORT=8000
DATABASE_URL=sqlite:///./nomadgo.db
SECRET_KEY=votre-secret-key-ici
```

## 🛠️ Commandes Utiles

### Build et Gestion

```bash
# Build l'image
docker-compose build

# Build sans cache
docker-compose build --no-cache

# Voir les images
docker images

# Supprimer les images
docker rmi nomadgo_app
```

### Exécution

```bash
# Lancer les services
docker-compose up

# Lancer en arrière-plan
docker-compose up -d

# Afficher les logs
docker-compose logs -f app

# Logs Nginx
docker-compose logs -f nginx

# Arrêter les services
docker-compose stop

# Arrêter et supprimer tout
docker-compose down

# Supprimer volumes aussi
docker-compose down -v
```

### Interaction avec Containers

```bash
# Exécuter une commande
docker-compose exec app python cli.py seed

# Accéder au shell
docker-compose exec app /bin/bash

# Accéder à Nginx
docker-compose exec nginx sh
```

### Debugging

```bash
# Status détaillé
docker-compose ps -a

# Inspect l'app
docker inspect nomadgo-app

# Vérifier les ressources
docker stats

# Afficher les logs complets
docker-compose logs app | tail -100
```

## 📊 Monitoring

### Vérifier la Santé

```bash
# Health check manuel
curl -f http://localhost:8000/docs

# Via Docker
docker-compose ps  # Vérifier STATUS
```

### Logs en Temps Réel

```bash
# Tous les logs
docker-compose logs -f

# Logs app seulement
docker-compose logs -f app

# Dernier 50 lignes
docker-compose logs --tail=50
```

## 🔒 Sécurité

### Best Practices Implémentées

✅ User non-root (`appuser`)
✅ Image slim (moins de vulnérabilités)
✅ No cache PIP
✅ Healthcheck
✅ Nginx headers de sécurité
✅ .dockerignore complet

### À Faire en Production

- [ ] Désactiver DEBUG=False
- [ ] Utiliser secrets (pas de .env)
- [ ] SSL/HTTPS (Let's Encrypt)
- [ ] Scanning des images (Trivy)
- [ ] Registry privé (Docker Hub)

## 🚀 Déploiement Production

### Préparation

```bash
# Modifier docker-compose.yml
- DEBUG=False
- Ajouter SECRET_KEY réel
- Configurer domaine
- SSL/TLS certificates

# Valider la configuration
docker-compose config
```

### Déployer

```bash
# Sur serveur prod
git clone <repo>
cd pacome
docker-compose -f docker-compose.yml up -d

# Avec SSL (nginx)
# Ajouter certificats dans nginx.conf
```

### Scaling (Multiple instances)

```bash
docker-compose up --scale app=3
```

## 🧤 Nettoyage

```bash
# Supprimer les containers arrêtés
docker container prune

# Supprimer les images non utilisées
docker image prune

# Supprimer les volumes non utilisés
docker volume prune

# Clean complet
docker system prune -a
```

## 📊 Performance

### Optimisations

- Image slim Python (200MB vs 1GB)
- Multi-stage builds possible
- Volume cache pour pip
- Nginx caching statique

### Ressources Recommandés

```
DEV:
  CPU: 1 core
  RAM: 512MB
  Storage: 1GB

PRODUCTION:
  CPU: 2+ cores
  RAM: 2GB
  Storage: 10GB
```

## ❓ Troubleshooting

### Port déjà utilisé

```bash
lsof -i :8000
kill -9 <PID>
```

### Container crash

```bash
docker-compose logs app
docker-compose up app  # Sans -d pour voir les logs
```

### Base de données problème

```bash
docker-compose down -v  # Supprimer le volume
docker-compose up       # Relancer
docker-compose exec app python cli.py seed  # Re-seed
```

### Permissions refusées

```bash
sudo chown -R $USER:$USER .
chmod -R 755 .
```

## 📚 Ressources

- [Docker Official Docs](https://docs.docker.com/)
- [Docker Compose Docs](https://docs.docker.com/compose/)
- [Dockerfile Best Practices](https://docs.docker.com/develop/develop-images/dockerfile_best-practices/)
- [Nginx Documentation](https://nginx.org/en/docs/)

## 🔗 Intégration CI/CD

### GitHub Actions Example

```yaml
name: Docker Build

on: [push]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Build Docker Image
        run: docker-compose build
      - name: Run Tests
        run: docker-compose run app pytest
```

## ✅ Checklist Deployment

- [ ] Dockerfile testé localement
- [ ] docker-compose.yml validé
- [ ] .dockerignore complet
- [ ] Variables d'env configurées
- [ ] Ports accessibles
- [ ] Volumes persistants OK
- [ ] Logs surveillés
- [ ] Security scan complété
- [ ] Documentation mise à jour

---

**Version**: 1.0
**Dernière mise à jour**: 9 mars 2026
**Status**: Production-Ready ✅
