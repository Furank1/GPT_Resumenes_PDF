import pdfplumber
import docx
from pathlib import Path


def extraer_texto(ruta_archivo: str) -> str:
    extension = Path(ruta_archivo).suffix.lower()

    if extension == ".pdf":
        return _extraer_pdf(ruta_archivo)
    elif extension == ".docx":
        return _extraer_docx(ruta_archivo)
    else:
        raise ValueError(f"Tipo de archivo no soportado: {extension}")


def _extraer_pdf(ruta: str) -> str:
    texto = []
    with pdfplumber.open(ruta) as pdf:
        for pagina in pdf.pages:
            contenido = pagina.extract_text()
            if contenido:
                texto.append(contenido)
    return "\n".join(texto)


def _extraer_docx(ruta: str) -> str:
    documento = docx.Document(ruta)
    parrafos = [p.text for p in documento.paragraphs if p.text.strip()]
    return "\n".join(parrafos)
