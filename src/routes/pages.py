from fastapi import APIRouter, Request
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates

router = APIRouter(tags=["pages"])
templates = Jinja2Templates(directory="src/templates")


@router.get("/", response_class=HTMLResponse)
async def home(request: Request):
    """Page d'accueil"""
    return templates.TemplateResponse(
        "index.html",
        {
            "request": request,
            "title": "Accueil - NomadGo",
            "company_name": "NomadGo"
        }
    )


@router.get("/about", response_class=HTMLResponse)
async def about(request: Request):
    """Page À propos"""
    return templates.TemplateResponse(
        "about.html",
        {
            "request": request,
            "title": "À propos - NomadGo"
        }
    )


@router.get("/contact", response_class=HTMLResponse)
async def contact_page(request: Request):
    """Page de contact"""
    return templates.TemplateResponse(
        "contact.html",
        {
            "request": request,
            "title": "Contact - NomadGo"
        }
    )
