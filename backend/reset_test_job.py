
from sqlalchemy import update

from database import engine
from models import Job


def reset_test_job():
    statement = (
        update(Job)
        .where(Job.id == 3)
        .values(
            verification_status="unverified",
            verified_at=None,
        )
    )

    with engine.begin() as connection:
        result = connection.execute(statement)

    if result.rowcount:
        print("Test job reset to unverified.")
    else:
        print("Job ID 3 was not found.")


if __name__ == "__main__":
    reset_test_job()
