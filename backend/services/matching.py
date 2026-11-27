
def normalize_skills(skills_text: str) -> set[str]:
    """Convert a comma-separated skill list into normalized skills."""
    return {
        skill.strip().casefold()
        for skill in skills_text.split(",")
        if skill.strip()
    }


def analyze_job_match(
    candidate_skills: str,
    required_skills: str,
) -> dict:
    """Compare candidate skills with a job's required skills."""

    candidate = normalize_skills(candidate_skills)
    required = normalize_skills(required_skills)

    matched_skills = sorted(candidate & required)
    missing_skills = sorted(required - candidate)

    if not required:
        match_score = 0
    else:
        match_score = round(
            len(matched_skills) / len(required) * 100
        )

    return {
        "match_score": match_score,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
        "total_required_skills": len(required),
    }
