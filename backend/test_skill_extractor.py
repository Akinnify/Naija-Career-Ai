
from services.skill_extractor import extract_skills_from_text


def test_extract_known_skills():
    text = "I have experience with Python, Excel, SQL, and Power BI."

    skills = extract_skills_from_text(text)

    assert skills == ["Python", "Excel", "SQL", "Power BI"]


def test_skill_extraction_is_case_insensitive():
    text = "PYTHON, excel, and sql"

    skills = extract_skills_from_text(text)

    assert skills == ["Python", "Excel", "SQL"]


def test_unknown_skills_are_not_returned():
    text = "I know JavaScript and graphic design."

    skills = extract_skills_from_text(text)

    assert skills == []


def test_empty_text_returns_no_skills():
    skills = extract_skills_from_text("")

    assert skills == []
