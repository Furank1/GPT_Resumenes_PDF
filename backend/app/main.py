from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.routers import documentos, resumenes, cuestionarios

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="API Resúmenes PDF",
    description="Sistema de generación de resúmenes y cuestionarios a partir de documentos PDF/DOCX usando IA",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(documentos.router)
app.include_router(resumenes.router)
app.include_router(cuestionarios.router)


@app.get("/")
def raiz():
    return {"estado": "ok", "mensaje": "API Resúmenes PDF activa"}
