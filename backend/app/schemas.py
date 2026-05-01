from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List, Any


class DocumentoBase(BaseModel):
    nombre_original: str
    tipo: str


class DocumentoResponse(DocumentoBase):
    id: int
    nombre_archivo: str
    ruta: str
    fecha_subida: datetime
    texto_extraido: Optional[str] = None

    class Config:
        from_attributes = True


class ResumenResponse(BaseModel):
    id: int
    documento_id: int
    contenido: str
    fecha_generacion: datetime

    class Config:
        from_attributes = True


class CuestionarioResponse(BaseModel):
    id: int
    documento_id: int
    preguntas_json: str
    fecha_generacion: datetime

    class Config:
        from_attributes = True


class ResultadoCreate(BaseModel):
    cuestionario_id: int
    respuestas_json: str
    puntaje: float


class ResultadoResponse(ResultadoCreate):
    id: int
    fecha_realizacion: datetime

    class Config:
        from_attributes = True
