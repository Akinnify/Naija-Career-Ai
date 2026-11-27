
from pathlib import Path

import pytest
from docx import Document
from reportlab.pdfgen import canvas

from services.cv_parser import extract_text_from_cv


def test_extract_text_from_docx(tmp_path):
    file_path = tmp_path / "sample_cv.docx"

    document = Document()
    document.add_paragraph("Jane Doe")
    document.add_paragraph("Python, Excel, SQL")
    document.save(file_path)

    text = extract_text_from_cv(str(file_path))

    assert "Jane Doe" in text
    assert "Python, Excel, SQL" in text


def test_reject_unsupported_file(tmp_path):
    file_path = tmp_path / "sample_cv.txt"
    file_path.write_text("Sample CV", encoding="utf-8")

    with pytest.raises(ValueError, match="Unsupported file type"):
        extract_text_from_cv(str(file_path))

def test_extract_text_from_pdf(tmp_path):
    file_path = tmp_path / "sample_cv.pdf"

    pdf = canvas.Canvas(str(file_path))
    pdf.drawString(100, 750, "Jane Doe")
    pdf.drawString(100, 730, "Python, Excel, SQL")
    pdf.save()

    text = extract_text_from_cv(str(file_path))

    assert "Jane Doe" in text
    assert "Python, Excel, SQL" in text