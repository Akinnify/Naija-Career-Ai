from datetime import datetime

from sqlalchemy import DateTime, Integer, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column

from database import Base


class Job(Base):
    __tablename__ = "jobs"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True
    )

    title: Mapped[str] = mapped_column(
        String(200),
        nullable=False
    )

    company: Mapped[str] = mapped_column(
        String(200),
        nullable=False
    )

    location: Mapped[str] = mapped_column(
        String(200),
        nullable=False
    )

    description: Mapped[str] = mapped_column(
        Text,
        nullable=False,
        default=""
    )

    required_skills: Mapped[str] = mapped_column(
        Text,
        nullable=False,
        default=""
    )

    employment_type: Mapped[str] = mapped_column(
        String(50),
        nullable=False,
        default="Full-time"
    )

    salary_range: Mapped[str | None] = mapped_column(
        String(100),
        nullable=True
    )

    application_url: Mapped[str | None] = mapped_column(
        String(500),
        nullable=True
    )

    job_source: Mapped[str] = mapped_column(
        String(300),
        nullable=False,
        default="Manually added"
    )

    job_source_url: Mapped[str | None] = mapped_column(
    String(500),
    nullable=True
)

    verification_status: Mapped[str] = mapped_column(
        String(30),
        nullable=False,
        default="unverified"
    )

    verified_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )