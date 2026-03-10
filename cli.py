#!/usr/bin/env python3
"""
CLI utilitaire pour gérer l'application NomadGo.
"""

import sys
import os

# Ajouter src au path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'src'))

def seed():
    """Peupler la base de données avec des données initiales"""
    from database import SessionLocal, engine, Base
    from models import Van
    
    # Créer les tables
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    
    # Vérifier s'il y a déjà des vans
    existing = db.query(Van).count()
    if existing > 0:
        print(f"ℹ️  {existing} van(s) déjà présent(s)")
        db.close()
        return
    
    # Créer des vans
    vans = [
        Van(
            name="Voyageur Pro",
            description="Van aménagé spacieux avec douche, toilettes et cuisine complète. Parfait pour 4 personnes.",
            price_per_day=120,
            capacity=4,
            available=True
        ),
        Van(
            name="Nomade Compact",
            description="Petit van confortable idéal pour les couples ou petit groupe.",
            price_per_day=75,
            capacity=2,
            available=True
        ),
        Van(
            name="Explorer Max",
            description="Van haut de gamme avec tout le confort. Salle de bain en suite, cuisine moderne.",
            price_per_day=180,
            capacity=5,
            available=True
        ),
    ]
    
    for van in vans:
        db.add(van)
    
    db.commit()
    print(f"✅ {len(vans)} vans ajoutés à la base de données!")
    db.close()


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "seed":
        seed()
    else:
        print("Usage: python cli.py [seed]")
        print("  seed  - Peupler la base de données")
