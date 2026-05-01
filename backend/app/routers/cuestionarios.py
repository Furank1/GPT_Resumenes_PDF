import json
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Documento, Cuestionario, Resultado
from app.schemas import CuestionarioResponse, ResultadoCreate, ResultadoResponse
from app.services.gemini import generar_cuestionario

router = APIRouter(prefix="/cuestionarios", tags=["Cuestionarios"])


@router.post("/{doc_id}/generar", response_model=CuestionarioResponse)
def generar(doc_id: int, cantidad: int = 5, db: Session = Depends(get_db)):
    doc = db.query(Documento).filter(Documento.id == doc_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Documento no encontrado")
    if not doc.texto_extraido:
        raise HTTPException(status_code=400, detail="El documento no tiene texto extraído")

    preguntas = generar_cuestionario(doc.texto_extraido, cantidad)

    cuestionario = Cuestionario(
        documento_id=doc_id,
        preguntas_json=json.dumps(preguntas, ensure_ascii=False)
    )
    db.add(cuestionario)
    db.commit()
    db.refresh(cuestionario)
    return cuestionario


@router.get("/{doc_id}", response_model=list[CuestionarioResponse])
def listar_cuestionarios(doc_id: int, db: Session = Depends(get_db)):
    return db.query(Cuestionario).filter(Cuestionario.documento_id == doc_id).order_by(Cuestionario.fecha_generacion.desc()).all()


@router.post("/resultados", response_model=ResultadoResponse)
def guardar_resultado(resultado: ResultadoCreate, db: Session = Depends(get_db)):
    cuestionario = db.query(Cuestionario).filter(Cuestionario.id == resultado.cuestionario_id).first()
    if not cuestionario:
        raise HTTPException(status_code=404, detail="Cuestionario no encontrado")

    nuevo = Resultado(**resultado.model_dump())
    db.add(nuevo)
    db.commit()
    db.refresh(nuevo)
    return nuevo


@router.get("/{cuestionario_id}/resultados", response_model=list[ResultadoResponse])
def listar_resultados(cuestionario_id: int, db: Session = Depends(get_db)):
    return db.query(Resultado).filter(Resultado.cuestionario_id == cuestionario_id).order_by(Resultado.fecha_realizacion.desc()).all()
