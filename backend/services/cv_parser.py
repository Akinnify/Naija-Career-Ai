
from pathlib import Path

from docx import Document
from pypdf import PdfReader


def extract_text_from_cv(file_path: str) -> str:
    """Extract text from a PDF or DOCX CV."""
    path = Path(file_path)
    extension = path.suffix.lower()

    if extension == ".pdf":
        reader = PdfReader(str(path))
        text = "\n".join(
            page.extract_text() or ""
            for page in reader.pages
        )

    elif extension == ".docx":
        document = Document(str(path))
        text = "\n".join(
            paragraph.text
            for paragraph in document.paragraphs
        )

    else:
        raise ValueError(
            "Unsupported file type. Upload a PDF or DOCX file."
        )

    return text.strip()
