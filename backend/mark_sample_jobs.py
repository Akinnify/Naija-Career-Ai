
from sqlalchemy import text

from database import engine


def mark_sample_jobs():
    statement = text("""
        UPDATE jobs
        SET verification_status = 'sample',
            job_source = 'Demo data',
            verified_at = NULL
        WHERE company IN (
            'Sample Company',
            'Sample Organisation'
        )
    """)

    with engine.begin() as connection:
        result = connection.execute(statement)

    print(f"Marked {result.rowcount} sample job(s).")


if __name__ == "__main__":
    mark_sample_jobs()
