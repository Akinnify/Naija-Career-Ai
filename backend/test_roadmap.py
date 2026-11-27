from services.roadmap import generate_learning_roadmap


def test_known_missing_skills():
    result = generate_learning_roadmap(
        ["data analysis", "power bi"]
    )

    assert result["total_skills_to_learn"] == 2
    assert result["estimated_total_weeks"] == 4

    roadmap = result["roadmap"]

    assert len(roadmap) == 2
    assert roadmap[0]["skill"] == "data analysis"
    assert roadmap[1]["skill"] == "power bi"

    for item in roadmap:
        assert item["title"]
        assert item["description"]
        assert item["beginner_task"]
        assert item["project"]
        assert item["estimated_weeks"] > 0


def test_unknown_skill():
    result = generate_learning_roadmap(
        ["cybersecurity"]
    )

    assert result["total_skills_to_learn"] == 1
    assert result["roadmap"][0]["skill"] == "cybersecurity"
    assert result["roadmap"][0]["estimated_weeks"] == 2


def test_empty_skills():
    result = generate_learning_roadmap([])

    assert result["total_skills_to_learn"] == 0
    assert result["estimated_total_weeks"] == 0
    assert result["roadmap"] == []


def test_duplicate_skills():
    result = generate_learning_roadmap(
        ["Python", "python", "PYTHON"]
    )

    assert result["total_skills_to_learn"] == 1


if __name__ == "__main__":
    test_known_missing_skills()
    test_unknown_skill()
    test_empty_skills()
    test_duplicate_skills()

    print("All roadmap tests passed!")