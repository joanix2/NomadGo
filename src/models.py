from sqlalchemy import Column, Integer, String, Text, Float, DateTime, Boolean
from sqlalchemy.sql import func

try:
    from .database import Base
except ImportError:
    from database import Base


class Van(Base):
    """Modèle pour les vans"""
    __tablename__ = "vans"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    description = Column(Text)
    price_per_day = Column(Float, nullable=False)
    capacity = Column(Integer, default=2)
    image_url = Column(String(255))
    available = Column(Boolean, default=True)
    created_at = Column(DateTime, server_default=func.now())


class Booking(Base):
    """Modèle pour les réservations"""
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)
    customer_name = Column(String(100), nullable=False)
    customer_email = Column(String(100), nullable=False)
    van_id = Column(Integer, nullable=False)
    start_date = Column(DateTime, nullable=False)
    end_date = Column(DateTime, nullable=False)
    total_price = Column(Float)
    status = Column(String(50), default="pending")
    created_at = Column(DateTime, server_default=func.now())


class Contact(Base):
    """Modèle pour les messages de contact"""
    __tablename__ = "contacts"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(100), nullable=False)
    subject = Column(String(200), nullable=False)
    message = Column(Text, nullable=False)
    read = Column(Boolean, default=False)
    created_at = Column(DateTime, server_default=func.now())
