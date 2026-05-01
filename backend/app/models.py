from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Float
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base


class Documento(Base):
    __tablename__ = "documentos"

    id = Column(Integer, primary_key=True, index=True)
    nombre_archivo = Column(String(255), nullable=False)
    nombre_original = Column(String(255), nullable=False)
    tipo = Column(String(10), nullable=False)  # pdf | docx
    ruta = Column(String(500), nullable=False)
    texto_extraido = Column(Text, nullable=True)
    fecha_subida = Column(DateTime, default=datetime.utcnow)

    resumenes = relationship("Resumen", back_populates="documento", cascade="all, delete-orphan")
    cuestionarios = relationship("Cuestionario", back_populates="documento", cascade="all, delete-orphan")


class Resumen(Base):
    __tablename__ = "resumenes"

    id = Column(Integer, primary_key=True, index=True)
    documento_id = Column(Integer, ForeignKey("documentos.id", ondelete="CASCADE"), nullable=False)
    contenido = Column(Text, nullable=False)
    fecha_generacion = Column(DateTime, default=datetime.utcnow)

    documento = relationship("Documento", back_populates="resumenes")


class Cuestionario(Base):
    __tablename__ = "cuestionarios"

    id = Column(Integer, primary_key=True, index=True)
    documento_id = Column(Integer, ForeignKey("documentos.id", ondelete="CASCADE"), nullable=False)
    preguntas_json = Column(Text, nullable=False)
    fecha_generacion = Column(DateTime, default=datetime.utcnow)

    documento = relationship("Documento", back_populates="cuestionarios")
    resultados = relationship("Resultado", back_populates="cuestionario", cascade="all, delete-orphan")


class Resultado(Base):
    __tablename__ = "resultados"

    id = Column(Integer, primary_key=True, index=True)
    cuestionario_id = Column(Integer, ForeignKey("cuestionarios.id", ondelete="CASCADE"), nullable=False)
    respuestas_json = Column(Text, nullable=False)
    puntaje = Column(Float, nullable=False)
    fecha_realizacion = Column(DateTime, default=datetime.utcnow)

    cuestionario = relationship("Cuestionario", back_populates="resultados")
