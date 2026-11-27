
import re


KNOWN_SKILLS = [
    "Python",
    "Excel",
    "SQL",
    "Power BI",
    "Data Analysis",
    "Communication",
    "Problem Solving",
    "Teamwork",
    "Microsoft Office",
    "Adaptability",
]


def extract_skills_from_text(text: str) -> list[str]:
    """Identify known skills mentioned in CV text."""
    normalized_text = re.sub(r"\s+", " ", text).casefold()

    found_skills = []

    for skill in KNOWN_SKILLS:
        pattern = rf"(?<!\w){re.escape(skill.casefold())}(?!\w)"

        if re.search(pattern, normalized_text):
            found_skills.append(skill)

    return found_skills
