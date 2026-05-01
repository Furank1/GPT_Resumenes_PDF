import google.generativeai as genai
import json
from app.config import GEMINI_API_KEY

genai.configure(api_key=GEMINI_API_KEY)
modelo = genai.GenerativeModel("gemini-1.5-flash")


def generar_resumen(texto: str) -> str:
    prompt = f"""Genera un resumen claro y estructurado del siguiente documento.
El resumen debe incluir los puntos más importantes, estar redactado en español y tener entre 150 y 400 palabras.

DOCUMENTO:
{texto[:12000]}

RESUMEN:"""
    respuesta = modelo.generate_content(prompt)
    return respuesta.text.strip()


def generar_cuestionario(texto: str, cantidad: int = 5) -> list:
    prompt = f"""A partir del siguiente documento, genera {cantidad} preguntas de opción múltiple para evaluar la comprensión lectora.

Responde ÚNICAMENTE con un JSON válido con este formato exacto (sin texto adicional):
[
  {{
    "pregunta": "...",
    "opciones": ["A. ...", "B. ...", "C. ...", "D. ..."],
    "respuesta_correcta": "A"
  }}
]

DOCUMENTO:
{texto[:12000]}

JSON:"""
    respuesta = modelo.generate_content(prompt)
    texto_respuesta = respuesta.text.strip()

    # Limpiar delimitadores markdown si Gemini los incluye
    if texto_respuesta.startswith("```"):
        texto_respuesta = texto_respuesta.split("```")[1]
        if texto_respuesta.startswith("json"):
            texto_respuesta = texto_respuesta[4:]

    return json.loads(texto_respuesta)
