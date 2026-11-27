
from sqlalchemy import select

from database import SessionLocal
from models import Job


job_updates = [
    {
        "title": "Junior Data Analyst",
        "company": "Sample Company",
        "description": (
            "Analyse business data, prepare reports, "
            "identify trends, and support data-driven decisions."
        ),
        "required_skills": "Excel, SQL, Power BI, Python, Data Analysis",
        "employment_type": "Full-time",
        "salary_range": None,
        "application_url": None,
    },
    {
        "title": "Graduate Trainee",
        "company": "Sample Organisation",
        "description": (
            "Participate in structured training, collaborate with teams, "
            "and develop professional and technical skills."
        ),
        "required_skills": (
            "Communication, Problem Solving, Teamwork, "
            "Microsoft Office, Adaptability"
        ),
        "employment_type": "Graduate Programme",
        "salary_range": None,
        "application_url": None,
    },
]


with SessionLocal() as session:
    for data in job_updates:
        job = session.scalar(
            select(Job).where(
                Job.title == data["title"],
                Job.company == data["company"],
            )
        )

        if job is not None:
            for field, value in data.items():
                if field not in ("title", "company"):
                    setattr(job, field, value)
        else:
            print(
                f"Job not found: {data['title']} at {data['company']}"
            )

    session.commit()

print("Sample job details updated successfully!")
