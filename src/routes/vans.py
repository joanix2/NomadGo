from fastapi import APIRouter, Depends, Request, HTTPException
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates
from sqlalchemy.orm import Session

try:
    from ..database import get_db
    from ..models import Van
except ImportError:
    from database import get_db
    from models import Van

router = APIRouter(prefix="/vans", tags=["vans"])
templates = Jinja2Templates(directory="src/templates")


@router.get("/", response_class=HTMLResponse)
async def list_vans(request: Request, db: Session = Depends(get_db)):
    """Afficher la liste des vans"""
    vans = db.query(Van).all()
    return templates.TemplateResponse(
        "vans/list.html",
        {
            "request": request,
            "title": "Nos Vans - NomadGo",
            "vans": vans
        }
    )


@router.get("/{van_id}", response_class=HTMLResponse)
async def van_detail(van_id: int, request: Request, db: Session = Depends(get_db)):
    """Afficher les détails d'un van"""
    van = db.query(Van).filter(Van.id == van_id).first()
    
    if not van:
        raise HTTPException(status_code=404, detail="Van non trouvé")
    
    return templates.TemplateResponse(
        "vans/detail.html",
        {
            "request": request,
            "title": f"{van.name} - NomadGo",
            "van": van
        }
    )
