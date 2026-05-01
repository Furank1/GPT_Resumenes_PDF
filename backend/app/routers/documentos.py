import os
import uuid
import shutil
import json
from pathlib import Path
from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Documento
from app.schemas import DocumentoResponse
from app.services.extractor import extraer_texto
from app.config import UPLOAD_DIR, MAX_FILE_SIZE_MB, ALLOWED_EXTENSIONS

router = APIRouter(prefix="/documentos", tags=["Documentos"])

os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/subir", response_model=DocumentoResponse)
async def subir_documento(archivo: UploadFile = File(...), db: Session = Depends(get_db)):
    extension = Path(archivo.filename).suffix.lower()

    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(status_code=400, detail=f"Tipo de archivo no permitido. Solo se aceptan: {ALLOWED_EXTENSIONS}")

    contenido = await archivo.read()
    if len(contenido) > MAX_FILE_SIZE_MB * 1024 * 1024:
        raise HTTPException(status_code=413, detail=f"El archivo supera el límite de {MAX_FILE_SIZE_MB} MB")

    nombre_unico = f"{uuid.uuid4().hex}{extension}"
    ruta = os.path.join(UPLOAD_DIR, nombre_unico)

    with open(ruta, "wb") as f:
        f.write(contenido)

    texto = extraer_texto(ruta)

    doc = Documento(
        nombre_archivo=nombre_unico,
        nombre_original=archivo.filename,
        tipo=extension.lstrip("."),
        ruta=ruta,
        texto_extraido=texto
    )
    db.add(doc)
    db.commit()
    db.refresh(doc)
    return doc


@router.get("/", response_model=list[DocumentoResponse])
def listar_documentos(db: Session = Depends(get_db)):
    return db.query(Documento).order_by(Documento.fecha_subida.desc()).all()


@router.get("/{doc_id}", response_model=DocumentoResponse)
def obtener_documento(doc_id: int, db: Session = Depends(get_db)):
    doc = db.query(Documento).filter(Documento.id == doc_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Documento no encontrado")
    return doc


@router.delete("/{doc_id}")
def eliminar_documento(doc_id: int, db: Session = Depends(get_db)):
    doc = db.query(Documento).filter(Documento.id == doc_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Documento no encontrado")

    if os.path.exists(doc.ruta):
        os.remove(doc.ruta)

    db.delete(doc)
    db.commit()
    return {"mensaje": "Documento eliminado correctamente"}
