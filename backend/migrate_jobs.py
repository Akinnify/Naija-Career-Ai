from sqlalchemy import inspect, text

from database import engine


new_columns = {
    "description": "TEXT NOT NULL DEFAULT ''",
    "required_skills": "TEXT NOT NULL DEFAULT ''",
    "employment_type": "VARCHAR(50) NOT NULL DEFAULT 'Full-time'",
    "salary_range": "VARCHAR(100)",
    "application_url": "VARCHAR(500)",
    "created_at": "TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP",
}


with engine.begin() as connection:
    inspector = inspect(connection)
    existing_columns = {
        column["name"]
        for column in inspector.get_columns("jobs")
    }

    for column_name, column_definition in new_columns.items():
        if column_name not in existing_columns:
            connection.execute(
                text(
                    f'ALTER TABLE jobs ADD COLUMN "{column_name}" '
                    f"{column_definition}"
                )
            )
            print(f"Added column: {column_name}")
        else:
            print(f"Column already exists: {column_name}")

print("Database migration completed successfully!")