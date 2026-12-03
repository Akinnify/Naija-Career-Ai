# NaijaCareer AI 🇳🇬

### AI-Powered Job Matching and Skills Gap Analysis Platform

NaijaCareer AI is an AI-powered career platform designed to help Nigerian graduates, entry-level job seekers and professionals discover relevant employment opportunities, understand their skills, and identify areas for career development.

The platform analyses uploaded CVs, extracts candidate skills and qualifications, compares candidate profiles with available job opportunities, and provides insights into skills gaps.

Its goal is to make career opportunities more accessible while helping job seekers make informed decisions about their professional development.

---

## 🎯 Project Objectives

- Help Nigerian graduates discover relevant job opportunities.
- Analyse CVs and extract important candidate information.
- Identify technical, soft and transferable skills.
- Match candidates with suitable employment opportunities.
- Highlight missing skills required for specific jobs.
- Help candidates understand their career strengths.
- Provide a foundation for personalised learning roadmaps.
- Promote reliable job listings through an administrative verification system.

## ✨ Key Features

### 1. AI-Powered CV Analysis

Candidates can upload their CVs in PDF or DOCX format.

The system uses Google Gemini to analyse CV content and identify:

- Professional summary
- Technical skills
- Soft skills
- Educational qualifications
- Work experience
- Career strengths
- Transferable skills

The platform returns a structured analysis to help candidates understand their professional profiles.

### 2. CV-Based Job Matching

The platform extracts skills from uploaded CVs and compares them with the requirements of available jobs.

Candidates receive:
- Job recommendations
- Match percentages
- Matched skills
- Missing skills
- Job descriptions and application information

Only jobs marked as verified are included in CV-based job recommendations.

**Note:** The current matching service uses skills-based comparison. Further development will introduce more advanced semantic matching to understand related skills and job requirements.

### 3. Skills Gap Analysis

NaijaCareer AI identifies skills a candidate currently possesses and compares them with the skills required for a particular job.

This helps candidates understand what they need to improve to become more competitive.

### 4. Learning Roadmaps

The platform includes a learning roadmap feature designed to help candidates work towards acquiring missing skills.

### 5. Job Listings and Filtering

Candidates can explore available opportunities using job search and filtering features, including:

- Job title or keyword
- Location
- Employment type
- Verification status

### 6. Application Tracker

Candidates can keep track of their job applications.

Available application statuses include:
- Saved
- Applied
- Interview
- Offer
- Rejected

### 7. Administrative Dashboard

The platform includes a separate admin interface for managing job opportunities.

Administrative features include:
- Admin authentication
- Adding job listings
- Managing job opportunities
- Verifying job listings
- Deleting job listings

The verification system helps distinguish genuine opportunities from sample and unverified listings.

---

## 🛠️ Technologies Used

### Frontend
- React
- JavaScript (JSX)
- Vite
- CSS

### Backend
- Python
- FastAPI
- SQLAlchemy
- PostgreSQL

### Artificial Intelligence
- Google Gemini API
- Google GenAI Python SDK

### CV Processing
- PyPDF
- python-docx

### Authentication and Security
- JWT authentication
- OAuth2 password authentication
- Environment variables for sensitive configuration

---

## 🏗️ Project Structure

```text
naijacareer-ai/
│
├── backend/
│   ├── services/
│   │   ├── gemini_service.py
│   │   ├── ai_cv_analyzer.py
│   │   ├── cv_parser.py
│   │   ├── skill_extractor.py
│   │   └── matching.py
│   │
│   ├── main.py
│   ├── models.py
│   ├── database.py
│   ├── security.py
│   ├── .env
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
└── README.md
```

---

## 🤖 How the AI CV Analysis Works

The CV analysis process follows these steps:

1. A candidate uploads a PDF or DOCX CV.
2. The backend validates the uploaded file.
3. The CV parser extracts readable text.
4. The extracted text is sent to Google Gemini.
5. Gemini analyses the candidate's professional information.
6. The AI returns structured JSON containing the candidate's profile.
7. The system extracts relevant skills for job matching.
8. The matching service compares those skills against verified job requirements.
9. Results are returned to the frontend.

### Gemini Integration

Google Gemini is integrated through a dedicated service:

`backend/services/gemini_service.py`

The CV analysis logic is implemented in:

`backend/services/ai_cv_analyzer.py`

The application uses environment variables to configure the Gemini API key and model.

---

## 🔌 Main API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API root |
| GET | `/health` | Backend health check |
| GET | `/api/jobs` | Retrieve job listings |
| POST | `/api/jobs` | Create a job listing (admin) |
| GET | `/api/jobs/matches` | Match candidate skills with jobs |
| POST | `/api/cv/upload` | Upload and analyse CV |
| POST | `/api/cv/match` | Analyse CV and recommend matching jobs |
| POST | `/api/roadmap` | Generate a learning roadmap |
| POST | `/api/admin/login` | Admin authentication |
| POST | `/api/admin/jobs/{id}/verify` | Verify a job listing |
| DELETE | `/api/admin/jobs/{id}` | Delete a job listing |

Interactive API documentation is available through FastAPI Swagger UI.

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have the following installed:

- Python
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd naijacareer-ai
```

### 2. Backend setup

Navigate into the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it in Git Bash:

```bash
source .venv/Scripts/activate
```

Install the backend dependencies:

```bash
pip install -r requirements.txt
```

### 3. Environment variables

Create a `.env` file inside the backend directory.

Add the required configuration:

```env
DATABASE_URL=your_postgresql_database_url

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite

SECRET_KEY=your_secret_key

ADMIN_USERNAME=your_admin_username
ADMIN_PASSWORD_HASH=your_admin_password_hash
```

**Important:** Never upload your actual API keys, database credentials, secret keys or administrator credentials to GitHub.

### 4. Start the backend

From the backend directory, run:

```bash
uvicorn main:app --reload
```

Backend address:

```text
http://127.0.0.1:8000
```

Swagger API documentation:

```text
http://127.0.0.1:8000/docs
```

### 5. Frontend setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local frontend address provided by Vite in your browser.

---

## 🔐 Job Verification System

Job verification is an important part of NaijaCareer AI.

The platform distinguishes between:

- `sample` — demonstration listings.
- `unverified` — listings awaiting verification.
- `verified` — listings that have passed the verification process.

Sample listings cannot be verified.

The verification process requires credible vacancy information and a valid source URL. Only verified jobs are used by the CV-based recommendation endpoint.

---

## 🧪 Testing and Development Progress

The following components have been implemented and tested during development:

- FastAPI backend configuration.
- PostgreSQL database integration.
- Job listing and filtering endpoints.
- Skills-based job matching.
- Skills gap analysis.
- Learning roadmap functionality.
- PDF and DOCX CV text extraction.
- Google Gemini API integration.
- AI-powered CV analysis.
- Structured CV analysis responses.
- CV-based job matching endpoint.
- Admin authentication and job verification functionality.
- React frontend build and lint checks.

### Successful AI CV Analysis Test

A sample Junior Data Analyst CV was uploaded successfully.

Gemini identified:

- Python
- Microsoft Excel
- SQL
- Power BI
- Data Analysis
- Communication
- Problem Solving
- Teamwork
- Adaptability
- Attention to Detail

It also extracted the candidate's educational background, internship experience, professional summary and career strengths.

The CV analysis endpoint returned a successful response.

**Current development note:** The CV analysis works successfully, but the latest job matching test returned zero recommendations because the database contained no verified job listings at the time of testing.

---

## 🚀 Future Improvements

Planned improvements include:

- More advanced AI-powered semantic job matching.
- Improved understanding of related skills and transferable experience.
- Personalised learning recommendations.
- Integration with reliable Nigerian job vacancy sources.
- Automated job discovery and verification assistance.
- Improved candidate profiles.
- More comprehensive career guidance.
- Expanded job opportunities across multiple industries in Nigeria.
- Additional testing, security improvements and performance optimisation.

---

## 🌍 Vision

NaijaCareer AI aims to bridge the gap between education, skills and employment opportunities in Nigeria.

By combining artificial intelligence with practical career guidance, the platform seeks to help job seekers understand their capabilities, discover relevant opportunities and take meaningful steps towards their career goals.

**Built with a focus on creating practical technology that makes a difference in Nigeria.**

---

## 👩‍💻 Author

**Nifemi Akinyemi**

AI Engineering | Python | FastAPI | React | PostgreSQL

