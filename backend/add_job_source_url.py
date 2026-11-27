
from sqlalchemy import text

from database import engine


def add_job_source_url():
    statement = text("""
        ALTER TABLE jobs
        ADD COLUMN IF NOT EXISTS job_source_url VARCHAR(500);
    """)

    with engine.begin() as connection:
        connection.execute(statement)

    print("Database updated: job_source_url column is ready.")


if __name__ == "__main__":
    add_job_source_url()
