"""
Script pour peupler la base de données avec des données initiales.
À exécuter une fois pour initialiser les vans.
"""

from .database import SessionLocal, engine, Base
from .models import Van

# Créer les tables
Base.metadata.create_all(bind=engine)

def seed_vans():
    db = SessionLocal()
    
    # Vérifier si des vans existent déjà
    existing_vans = db.query(Van).count()
    if existing_vans > 0:
        print("⚠️  La base de données contient déjà des vans, abandon.")
        db.close()
        return
    
    # Créer des vans exemple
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
            description="Petit van confortable idéal pour les couples ou petit groupe. Équipement basique mais complet.",
            price_per_day=75,
            capacity=2,
            available=True
        ),
        Van(
            name="Explorer Max",
            description="Van haut de gamme avec tout le confort. Salle de bain en suite, cuisine moderne et salon spacieux.",
            price_per_day=180,
            capacity=5,
            available=True
        ),
        Van(
            name="Escapade Cosy",
            description="Van sympathique pour les petits budgets. Équipement essentiel, bonne autonomie énergétique.",
            price_per_day=60,
            capacity=2,
            available=False
        ),
        Van(
            name="Family Road",
            description="Van familial 6 places avec couchages confortables et cuisine équipée. Idéal pour les familles.",
            price_per_day=150,
            capacity=6,
            available=True
        ),
    ]
    
    # Ajouter les vans à la base de données
    for van in vans:
        db.add(van)
    
    db.commit()
    print(f"✅ {len(vans)} vans ont été ajoutés à la base de données!")
    db.close()


if __name__ == "__main__":
    seed_vans()
