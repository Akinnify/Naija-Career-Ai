
from services.matching import analyze_job_match


def test_job_match():
    result = analyze_job_match(
        candidate_skills="Python, Excel, SQL",
        required_skills="Excel, SQL, Power BI, Python",
    )

    assert result["match_score"] == 75
    assert len(result["matched_skills"]) == 3
    assert result["missing_skills"] == ["power bi"]


def test_no_required_skills():
    result = analyze_job_match(
        candidate_skills="Python, Excel",
        required_skills="",
    )

    assert result["match_score"] == 0
    assert result["missing_skills"] == []


if __name__ == "__main__":
    test_job_match()
    test_no_required_skills()
    print("All matching tests passed!")
