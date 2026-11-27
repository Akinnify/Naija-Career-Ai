# backend/services/roadmap.py

SKILL_LEARNING_GUIDE = {
    "data analysis": {
        "title": "Learn Data Analysis",
        "description": (
            "Learn how to clean, explore, interpret, "
            "and communicate data to solve business problems."
        ),
        "beginner_task": (
            "Analyse a small sales dataset using Excel "
            "or Python. Calculate totals, identify trends, "
            "and write down three useful insights."
        ),
        "project": (
            "Create a sales analysis report for a "
            "fictional Nigerian retail business."
        ),
        "estimated_weeks": 2,
    },
    "power bi": {
        "title": "Learn Power BI",
        "description": (
            "Learn how to transform data and create "
            "interactive dashboards for business reporting."
        ),
        "beginner_task": (
            "Import a sales dataset, create charts, "
            "and add filters to an interactive dashboard."
        ),
        "project": (
            "Build a dashboard showing sales, revenue, "
            "and product performance for a Nigerian business."
        ),
        "estimated_weeks": 2,
    },
    "sql": {
        "title": "Improve Your SQL Skills",
        "description": (
            "Learn to retrieve, filter, group, and analyse "
            "data stored in relational databases."
        ),
        "beginner_task": (
            "Practise SELECT, WHERE, GROUP BY, "
            "ORDER BY, and JOIN queries."
        ),
        "project": (
            "Create a database for a small business "
            "and write queries to analyse its sales."
        ),
        "estimated_weeks": 2,
    },
    "python": {
        "title": "Improve Your Python Skills",
        "description": (
            "Learn how to use Python for data processing, "
            "automation, and problem-solving."
        ),
        "beginner_task": (
            "Practise variables, lists, loops, functions, "
            "and reading CSV files."
        ),
        "project": (
            "Build a Python program that calculates "
            "sales totals and summarises product performance."
        ),
        "estimated_weeks": 3,
    },
    "excel": {
        "title": "Improve Your Excel Skills",
        "description": (
            "Learn to organise data, perform calculations, "
            "and summarise information using spreadsheets."
        ),
        "beginner_task": (
            "Practise formulas, sorting, filtering, "
            "lookup functions, and pivot tables."
        ),
        "project": (
            "Create a spreadsheet report for a "
            "fictional Nigerian business."
        ),
        "estimated_weeks": 2,
    },
    "communication": {
        "title": "Develop Communication Skills",
        "description": (
            "Improve how you explain ideas, write "
            "professionally, and collaborate with others."
        ),
        "beginner_task": (
            "Practise explaining a project clearly "
            "in a short written report and presentation."
        ),
        "project": (
            "Prepare a short presentation explaining "
            "a problem, your solution, and the results."
        ),
        "estimated_weeks": 1,
    },
    "problem solving": {
        "title": "Develop Problem-Solving Skills",
        "description": (
            "Learn to break down problems, investigate "
            "causes, and evaluate possible solutions."
        ),
        "beginner_task": (
            "Choose a simple business problem, identify "
            "possible causes, and compare solutions."
        ),
        "project": (
            "Write a short case study showing how "
            "you investigated and solved a problem."
        ),
        "estimated_weeks": 1,
    },
    "teamwork": {
        "title": "Develop Teamwork Skills",
        "description": (
            "Practise collaborating, sharing responsibilities, "
            "and contributing to shared goals."
        ),
        "beginner_task": (
            "Complete a small group project or contribute "
            "to a collaborative open-source project."
        ),
        "project": (
            "Document your contribution to a collaborative "
            "project and describe the outcome."
        ),
        "estimated_weeks": 1,
    },
    "microsoft office": {
        "title": "Improve Microsoft Office Skills",
        "description": (
            "Practise using common office applications "
            "for documents, spreadsheets, and presentations."
        ),
        "beginner_task": (
            "Create a formatted Word document, an Excel "
            "spreadsheet, and a PowerPoint presentation."
        ),
        "project": (
            "Prepare a professional business report "
            "using Word, Excel, and PowerPoint."
        ),
        "estimated_weeks": 1,
    },
    "adaptability": {
        "title": "Develop Adaptability",
        "description": (
            "Practise learning unfamiliar tools, responding "
            "to feedback, and adjusting to changing needs."
        ),
        "beginner_task": (
            "Learn a new tool or workflow and use feedback "
            "to improve the result."
        ),
        "project": (
            "Document a project where you learned something "
            "new and adapted your approach."
        ),
        "estimated_weeks": 1,
    },
}


def generate_learning_roadmap(missing_skills: list[str]) -> dict:
    """
    Create learning recommendations for missing skills.
    """

    roadmap = []
    seen_skills = set()

    for skill in missing_skills:
        normalized_skill = skill.strip().casefold()

        if not normalized_skill or normalized_skill in seen_skills:
            continue

        seen_skills.add(normalized_skill)

        learning = SKILL_LEARNING_GUIDE.get(
            normalized_skill
        )

        if learning:
            roadmap.append({
                "skill": normalized_skill,
                **learning,
            })
        else:
            roadmap.append({
                "skill": normalized_skill,
                "title": f"Learn {normalized_skill.title()}",
                "description": (
                    f"Develop your knowledge and practical "
                    f"ability in {normalized_skill}."
                ),
                "beginner_task": (
                    f"Research the fundamentals of {normalized_skill}, "
                    "then complete a beginner exercise."
                ),
                "project": (
                    f"Create a small project demonstrating "
                    f"your understanding of {normalized_skill}."
                ),
                "estimated_weeks": 2,
            })

    total_weeks = sum(
        item["estimated_weeks"]
        for item in roadmap
    )

    return {
        "total_skills_to_learn": len(roadmap),
        "estimated_total_weeks": total_weeks,
        "roadmap": roadmap,
    }