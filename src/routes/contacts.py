from fastapi import APIRouter, Depends, Form, HTTPException
from sqlalchemy.orm import Session

try:
    from ..database import get_db
    from ..models import Contact
except ImportError:
    from database import get_db
    from models import Contact

router = APIRouter(prefix="/api/contacts", tags=["contacts"])


@router.post("/")
async def create_contact(
    name: str = Form(...),
    email: str = Form(...),
    subject: str = Form(...),
    message: str = Form(...),
    db: Session = Depends(get_db)
):
    """Créer un nouveau message de contact"""
    
    if not all([name, email, subject, message]):
        raise HTTPException(status_code=400, detail="Tous les champs sont requis")
    
    contact = Contact(
        name=name,
        email=email,
        subject=subject,
        message=message
    )
    
    db.add(contact)
    db.commit()
    db.refresh(contact)
    
    return {
        "id": contact.id,
        "message": "Votre message a été envoyé avec succès!",
        "success": True
    }
