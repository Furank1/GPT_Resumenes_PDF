import os
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = "sqlite:///./data/resumenes.db"
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
UPLOAD_DIR = "uploads"
MAX_FILE_SIZE_MB = 20
ALLOWED_EXTENSIONS = {".pdf", ".docx"}
