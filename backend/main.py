from contextlib import asynccontextmanager

from fastapi import Depends, FastAPI, File, HTTPException, UploadFile
from pydantic import BaseModel, HttpUrl
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select, or_
from sqlalchemy.orm import Session
import os
import tempfile
from database import Base, SessionLocal, engine
from models import Job
from services.matching import analyze_job_match
from services.roadmap import generate_learning_roadmap
from services.cv_parser import extract_text_from_cv
from services.skill_extractor import extract_skills_from_text
from services.ai_cv_analyzer import analyze_cv_with_ai
from datetime import datetime, timedelta, timezone
from fastapi.security import OAuth2PasswordRequestForm
from security import verify_password, create_access_token, get_current_admin
from urllib.parse import urlparse


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="NaijaCareer AI API",
    lifespan=lifespan,
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",    
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class JobCreate(BaseModel):
    title: str
    company: str
    location: str
    description: str = ""
    required_skills: str = ""
    employment_type: str = "Full-time"
    salary_range: str | None = None
    application_url: HttpUrl | None = None
    job_source: str = "Manually added"
    job_source_url: HttpUrl | None = None

def get_db():
    with SessionLocal() as session:
        yield session


@app.get("/")
def home():
    return {"message": "Welcome to NaijaCareer AI"}


@app.post("/api/admin/login")
def admin_login(
    form_data: OAuth2PasswordRequestForm = Depends(),
):
    admin_username = os.getenv("ADMIN_USERNAME")
    admin_password_hash = os.getenv("ADMIN_PASSWORD_HASH")

    if not admin_username or not admin_password_hash:
        raise HTTPException(
            status_code=500,
            detail="Admin credentials are not configured.",
        )

    if (
        form_data.username != admin_username
        or not verify_password(
            form_data.password,
            admin_password_hash,
        )
    ):
        raise HTTPException(
            status_code=401,
            detail="Incorrect username or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    access_token = create_access_token(
        subject=admin_username,
        expires_delta=timedelta(minutes=30),
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
    }

@app.get("/api/jobs")
def get_jobs(
    search: str | None = None,
    location: str | None = None,
    employment_type: str | None = None,
    verification_status: str | None = None,
    db: Session = Depends(get_db),
):
    query = select(Job)

    # Search by job title or company name
    if search and search.strip():
        search_term = f"%{search.strip()}%"
        query = query.where(
            or_(
                Job.title.ilike(search_term),
                Job.company.ilike(search_term),
            )
        )

    # Filter by location
    if location and location.strip():
        query = query.where(
            Job.location.ilike(f"%{location.strip()}%")
        )

    # Filter by employment type
    if employment_type and employment_type.strip():
        query = query.where(
            Job.employment_type.ilike(
                employment_type.strip()
            )
        )

    # Filter by verification status
    if verification_status and verification_status.strip():
        query = query.where(
            Job.verification_status == verification_status.strip().lower()
        )

    # Retrieve jobs from the database
    jobs = db.scalars(query.order_by(Job.id)).all()

    return {
        "jobs": [
            {
                "id": job.id,
                "title": job.title,
                "company": job.company,
                "location": job.location,
                "description": job.description,
                "required_skills": job.required_skills,
                "employment_type": job.employment_type,
                "salary_range": job.salary_range,
                "application_url": job.application_url,
                "job_source": job.job_source,
                "job_source_url": job.job_source_url,
                "verification_status": job.verification_status,
                "verified_at": (
                    job.verified_at.isoformat()
                    if job.verified_at
                else None
            ),
                "created_at": (
                    job.created_at.isoformat()
                    if job.created_at
                    else None
                ),
            }
            for job in jobs
        ]
    }


@app.post("/api/jobs")
def create_job(
    job_data: JobCreate,
    db: Session = Depends(get_db),
    current_admin: str = Depends(get_current_admin)
):
    new_job = Job(
        title=job_data.title,
        company=job_data.company,
        location=job_data.location,
        description=job_data.description,
        required_skills=job_data.required_skills,
        employment_type=job_data.employment_type,
        salary_range=job_data.salary_range,
        application_url=(
            str(job_data.application_url)
            if job_data.application_url
            else None
        ),
        job_source=job_data.job_source,
        job_source_url=(
            str(job_data.job_source_url)
            if job_data.job_source_url
            else None
    ),
        verification_status="unverified",
        verified_at=None,
    )

    db.add(new_job)
    db.commit()
    db.refresh(new_job)

    
    return {
        "message": "Job created successfully.",
        "job": {
            "id": new_job.id,
            "title": new_job.title,
            "company": new_job.company,
            "application_url": new_job.application_url,
            "job_source": new_job.job_source,
            "job_source_url": new_job.job_source_url,
            "verification_status": new_job.verification_status,
            "verified_at": ( 
                new_job.verified_at.isoformat()
                if new_job.verified_at
                else None
            ),
        },
    }



@app.post("/api/admin/jobs/{job_id}/verify")
def verify_job(
    job_id: int,
    db: Session = Depends(get_db),
    current_admin: str = Depends(get_current_admin),
):
    job = db.get(Job, job_id)

    if job is None:
        raise HTTPException(
            status_code=404,
            detail="Job not found.",
        )

    if job.verification_status == "sample":
        raise HTTPException(
            status_code=400,
            detail="Sample listings cannot be verified.",
        )

    if not job.job_source_url:
        raise HTTPException(
            status_code=400,
            detail=(
                "A job source URL is required before verification. "
                "Add the original vacancy or employer careers page."
            ),
        )

    # Prevent placeholder application links from being verified.
    if job.application_url:
        hostname = (
            urlparse(str(job.application_url)).hostname or ""
        ).lower()

        placeholder_domains = {
            "example.com",
            "example.org",
            "example.net",
        }

        if (
            hostname in placeholder_domains
            or hostname.endswith(".example.com")
            or hostname.endswith(".example.org")
            or hostname.endswith(".example.net")
        ):
            raise HTTPException(
                status_code=400,
                detail=(
                    "Placeholder application links cannot be verified. "
                    "Add a genuine employer or vacancy link first."
                ),
            )


    job.verification_status = "verified"
    job.verified_at = datetime.now(timezone.utc)

    db.commit()
    db.refresh(job)

    return {
        "message": "Job verified successfully.",
        "job": {
            "id": job.id,
            "title": job.title,
            "company": job.company,
            "verification_status": job.verification_status,
            "verified_at": (
                job.verified_at.isoformat()
                if job.verified_at
                else None
            ),
        },
    }



@app.delete("/api/admin/jobs/{job_id}")
def delete_job(
    job_id: int,
    db: Session = Depends(get_db),
    current_admin: str = Depends(get_current_admin),
):
    job = db.get(Job, job_id)

    if job is None:
        raise HTTPException(
            status_code=404,
            detail="Job not found.",
        )

    db.delete(job)
    db.commit()

    return {
        "message": "Job deleted successfully.",
        "deleted_job_id": job_id,
    }


@app.get("/api/jobs/matches")
def get_job_matches(
    candidate_skills: str,
    db: Session = Depends(get_db),
):
    # Retrieve all jobs from PostgreSQL.
    jobs = db.scalars(
        select(Job).order_by(Job.id)
    ).all()

    results = []

    for job in jobs:
        # Compare the candidate's skills with this job's requirements.
        match = analyze_job_match(
            candidate_skills=candidate_skills,
            required_skills=job.required_skills or "",
        )

        results.append({
            "id": job.id,
            "title": job.title,
            "company": job.company,
            "location": job.location,
            "description": job.description,
            "required_skills": job.required_skills,
            "employment_type": job.employment_type,
            "salary_range": job.salary_range,
            "application_url": job.application_url,
            "match_score": match["match_score"],
            "matched_skills": match["matched_skills"],
            "missing_skills": match["missing_skills"],
            "total_required_skills": match[
                "total_required_skills"
            ],
        })

    # Rank jobs from highest to lowest skills match.
    results.sort(
        key=lambda job: job["match_score"],
        reverse=True,
    )

    return {
        "candidate_skills": candidate_skills,
        "total_jobs_analyzed": len(results),
        "matches": results,
    }

@app.get("/api/roadmap")
def get_learning_roadmap(missing_skills: str):
    skills = [
        skill.strip()
        for skill in missing_skills.split(",")
        if skill.strip()
    ]

    result = generate_learning_roadmap(skills)

    return {
        "missing_skills": skills,
        **result,
    }


@app.post("/api/cv/upload")
async def upload_cv(file: UploadFile = File(...)):
    allowed_types = {".pdf", ".docx"}
    filename = file.filename or ""
    extension = os.path.splitext(filename)[1].lower()

    if extension not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail="Unsupported file type. Upload a PDF or DOCX CV.",
        )

    content = await file.read()

    if not content:
        raise HTTPException(
            status_code=400,
            detail="The uploaded file is empty.",
        )

    if len(content) > 5 * 1024 * 1024:
        raise HTTPException(
            status_code=413,
            detail="File is too large. Maximum size is 5 MB.",
        )

    temporary_path = None

    try:
        with tempfile.NamedTemporaryFile(
            suffix=extension,
            delete=False,
        ) as temporary_file:
            temporary_file.write(content)
            temporary_path = temporary_file.name

        extracted_text = extract_text_from_cv(temporary_path)

        if not extracted_text:
            raise HTTPException(
                status_code=422,
                detail=(
                    "No readable text was found in this CV. "
                    "If it is a scanned PDF, OCR may be needed."
                ),
            )
        detected_skills = extract_skills_from_text(extracted_text)
        return {
            "filename": filename,
            "extracted_text": extracted_text,
            "character_count": len(extracted_text),
            "detected_skills": detected_skills,
            "total_skills_detected": len(detected_skills),
        }

    except HTTPException:
        raise

    except Exception as exc:
        raise HTTPException(
            status_code=422,
            detail="Could not read this CV. Check that the file is valid.",
        ) from exc

    finally:
        if temporary_path and os.path.exists(temporary_path):
            os.remove(temporary_path)



@app.post("/api/cv/match")
async def match_jobs_from_cv(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    allowed_types = {".pdf", ".docx"}
    filename = file.filename or ""
    extension = os.path.splitext(filename)[1].lower()

    if extension not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail="Upload a PDF or DOCX CV.",
        )

    content = await file.read()

    if not content:
        raise HTTPException(
            status_code=400,
            detail="The uploaded file is empty.",
        )

    if len(content) > 5 * 1024 * 1024:
        raise HTTPException(
            status_code=413,
            detail="File is too large. Maximum size is 5 MB.",
        )

    temporary_path = None

    try:
        with tempfile.NamedTemporaryFile(
            suffix=extension,
            delete=False,
        ) as temporary_file:
            temporary_file.write(content)
            temporary_path = temporary_file.name

        # Extract text from the uploaded CV.
        extracted_text = extract_text_from_cv(temporary_path)

        if not extracted_text:
            raise HTTPException(
                status_code=422,
                detail="No readable text was found in this CV.",
            )

        # Analyse the CV using Gemini.
        cv_analysis = analyze_cv_with_ai(extracted_text)

        # Combine AI-detected skills for job matching.
        detected_skills = list(dict.fromkeys(
            cv_analysis["technical_skills"]
            + cv_analysis["soft_skills"]
            + cv_analysis["transferable_skills"]
        ))

        if not detected_skills:
            raise HTTPException(
                status_code=422,
                detail="No skills were identified in this CV.",
            )

        candidate_skills = ", ".join(detected_skills)

        # Only retrieve verified jobs for recommendations.
        jobs = db.scalars(
            select(Job)
            .where(Job.verification_status == "verified")
            .order_by(Job.id)
        ).all()

        results = []

        for job in jobs:
            match = analyze_job_match(
                candidate_skills=candidate_skills,
                required_skills=job.required_skills or "",
            )

            results.append({
                "id": job.id,
                "title": job.title,
                "company": job.company,
                "location": job.location,
                "description": job.description,
                "required_skills": job.required_skills,
                "employment_type": job.employment_type,
                "salary_range": job.salary_range,
                "application_url": job.application_url,
                "match_score": match["match_score"],
                "matched_skills": match["matched_skills"],
                "missing_skills": match["missing_skills"],
                "total_required_skills": match[
                    "total_required_skills"
                ],
            })

        results.sort(
            key=lambda job: job["match_score"],
            reverse=True,
        )

        return {
            "filename": filename,
            "detected_skills": detected_skills,
            "total_skills_detected": len(detected_skills),
            "cv_analysis": cv_analysis,
            "total_jobs_analyzed": len(results),
            "matches": results,
        }

    except HTTPException:
        raise

    except Exception as exc:
        raise HTTPException(
            status_code=502,
            detail="AI CV analysis or job matching failed. Please try again.",
        ) from exc

    finally:
        if temporary_path and os.path.exists(temporary_path):
            os.remove(temporary_path)

