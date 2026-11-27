
from sqlalchemy import delete

from database import engine
from models import Job


def delete_test_jobs():
    test_job_ids = [3, 4, 5]

    confirmation = input(
        "Delete test jobs with IDs 3, 4, and 5? Type YES to continue: "
    )

    if confirmation != "YES":
        print("Cancelled. No jobs were deleted.")
        return

    statement = delete(Job).where(Job.id.in_(test_job_ids))

    with engine.begin() as connection:
        result = connection.execute(statement)

    print(f"Deleted {result.rowcount} test job(s).")


if __name__ == "__main__":
    delete_test_jobs()
