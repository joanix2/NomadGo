import os
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from uvicorn.middleware.proxy_headers import ProxyHeadersMiddleware

from .routes import pages, vans, contacts
from .database import engine, Base

# Charger les variables d'environnement
load_dotenv()

# Créer les tables de la base de données
Base.metadata.create_all(bind=engine)

# Initialiser FastAPI
app = FastAPI(title="NomadGo")

# Faire confiance aux headers du reverse proxy (X-Forwarded-Proto, X-Forwarded-For)
# Permet à url_for() de générer des URLs en https:// derrière un proxy SSL
app.add_middleware(ProxyHeadersMiddleware, trusted_hosts="*")

import time

# Monter les fichiers statiques
app.mount("/static", StaticFiles(directory="src/static"), name="static")

# Version pour cache-busting CSS/JS en développement
app.state.version = str(int(time.time()))

# Configurer les templates Jinja2
templates = Jinja2Templates(directory="src/templates")

# Inclure les routes
app.include_router(pages.router)
app.include_router(vans.router)
app.include_router(contacts.router)


@app.on_event("startup")
async def startup_event():
    print("✅ Application démarrée avec succès")


@app.on_event("shutdown")
async def shutdown_event():
    print("🛑 Application fermée")


if __name__ == "__main__":
    import uvicorn
    
    HOST = os.getenv("HOST", "0.0.0.0")
    PORT = int(os.getenv("PORT", 8000))
    DEBUG = os.getenv("DEBUG", "True") == "True"
    
    uvicorn.run(
        "src.main:app",
        host=HOST,
        port=PORT,
        reload=DEBUG
    )
