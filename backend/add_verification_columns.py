
from sqlalchemy import text

from database import engine


def add_verification_columns():
    statements = [
        """
        ALTER TABLE jobs
        ADD COLUMN IF NOT EXISTS job_source
        VARCHAR(300) NOT NULL DEFAULT 'Manually added'
        """,
        """
        ALTER TABLE jobs
        ADD COLUMN IF NOT EXISTS verification_status
        VARCHAR(30) NOT NULL DEFAULT 'unverified'
        """,
        """
        ALTER TABLE jobs
        ADD COLUMN IF NOT EXISTS verified_at
        TIMESTAMP WITH TIME ZONE
        """,
    ]

    with engine.begin() as connection:
        for statement in statements:
            connection.execute(text(statement))

    print("Verification columns added successfully.")


if __name__ == "__main__":
    add_verification_columns()
