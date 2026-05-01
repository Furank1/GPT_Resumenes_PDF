from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Documento, Resumen
from app.schemas import ResumenResponse
from app.services.gemini import generar_resumen

router = APIRouter(prefix="/resumenes", tags=["Resúmenes"])


@router.post("/{doc_id}/generar", response_model=ResumenResponse)
def generar(doc_id: int, db: Session = Depends(get_db)):
    doc = db.query(Documento).filter(Documento.id == doc_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Documento no encontrado")
    if not doc.texto_extraido:
        raise HTTPException(status_code=400, detail="El documento no tiene texto extraído")

    contenido = generar_resumen(doc.texto_extraido)

    resumen = Resumen(documento_id=doc_id, contenido=contenido)
    db.add(resumen)
    db.commit()
    db.refresh(resumen)
    return resumen


@router.get("/{doc_id}", response_model=list[ResumenResponse])
def listar_resumenes(doc_id: int, db: Session = Depends(get_db)):
    return db.query(Resumen).filter(Resumen.documento_id == doc_id).order_by(Resumen.fecha_generacion.desc()).all()


@router.delete("/{resumen_id}")
def eliminar_resumen(resumen_id: int, db: Session = Depends(get_db)):
    resumen = db.query(Resumen).filter(Resumen.id == resumen_id).first()
    if not resumen:
        raise HTTPException(status_code=404, detail="Resumen no encontrado")
    db.delete(resumen)
    db.commit()
    return {"mensaje": "Resumen eliminado"}
