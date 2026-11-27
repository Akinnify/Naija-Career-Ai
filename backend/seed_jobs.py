from sqlalchemy import select

from database import SessionLocal
from models import Job

#insert sample job listings into the database if they don't already exist. It defines a list of sample jobs and checks if each job already exists in the database based on its title and company. If a job doesn't exist, it adds it to the database and commits the changes.
sample_jobs = [
    {
        "title": "Junior Data Analyst",
        "company": "Sample Company",
        "location": "Lagos, Nigeria",
    },
    {
        "title": "Graduate Trainee",
        "company": "Sample Organisation",
        "location": "Abuja, Nigeria",
    },
]

with SessionLocal() as session:
    for job_data in sample_jobs:
        existing_job = session.scalar(
            select(Job).where(
                Job.title == job_data["title"],
                Job.company == job_data["company"],
            )
        )

        if existing_job is None:
            session.add(Job(**job_data))

    session.commit()

print("Sample jobs added successfully!")