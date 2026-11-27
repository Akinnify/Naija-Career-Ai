
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import JobMatching from "../components/JobMatching";
import LearningRoadmap from "../components/LearningRoadmap";
import "./AdminDashboard.css";

const API_URL = "http://127.0.0.1:8000/api";

function AdminDashboard({
  adminToken,
  setAdminToken,
  candidateSkills,
  setCandidateSkills,
  analyzeSkills,
  matching,
  setCvFile,
  analyzeCV,
  cvLoading,
  cvError,
  setCvError,
  matchError,
  hasAnalyzed,
  analyzedSkills,
  matches,
  missingSkills,
  roadmap,
  roadmapWeeks,
  roadmapLoading,
  roadmapError,
}) {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    required_skills: "",
    employment_type: "",
    salary_range: "",
    application_url: "",
    job_source: "Manually added",
    job_source_url: "",
  });

  async function fetchJobs(showLoading = true) {
  if (showLoading) {
    setLoading(true);
  }

  setError("");

  try {
    const response = await fetch(`${API_URL}/jobs`);

    if (!response.ok) {
      throw new Error("Unable to load job listings.");
    }

    const data = await response.json();
    const jobList = data.jobs || [];

    setJobs(jobList);
    return jobList;
  } catch (fetchError) {
    setError(
      fetchError.message ||
        "Unable to connect to the backend."
    );
    return [];
  } finally {
    if (showLoading) {
      setLoading(false);
    }
  }
}

  useEffect(() => {
  let cancelled = false;

  async function loadInitialJobs() {
    try {
      const response = await fetch(`${API_URL}/jobs`);

      if (!response.ok) {
        throw new Error("Unable to load job listings.");
      }

      const data = await response.json();

      if (!cancelled) {
        setJobs(data.jobs || []);
      }
    } catch (fetchError) {
      if (!cancelled) {
        setError(
          fetchError.message ||
            "Unable to connect to the backend."
        );
      }
    } finally {
      if (!cancelled) {
        setLoading(false);
      }
    }
  }

  loadInitialJobs();

  return () => {
    cancelled = true;
  };
}, []);

  function handleInputChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  async function handleCreateJob(event) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/jobs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          ...formData,
          salary_range: formData.salary_range.trim() || null,
          application_url:
            formData.application_url.trim() || null,
          job_source: formData.job_source.trim() || null,
          job_source_url:
            formData.job_source_url.trim() || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to create this job."
        );
      }

      setMessage("Job listing created successfully.");

      setFormData({
        title: "",
        company: "",
        location: "",
        description: "",
        required_skills: "",
        employment_type: "",
        salary_range: "",
        application_url: "",
        job_source: "Manually added",
        job_source_url: "",
      });

      await fetchJobs();
    } catch (createError) {
      setError(
        createError.message || "Unable to create this job."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleVerifyJob(jobId) {
    setError("");
    setMessage("");

    try {
      const response = await fetch(
        `${API_URL}/admin/jobs/${jobId}/verify`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${adminToken}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to verify this job."
        );
      }

      setMessage("Job listing verified successfully.");
      await fetchJobs();
    } catch (verifyError) {
      setError(
        verifyError.message || "Unable to verify this job."
      );
    }
  }

  async function handleDeleteJob(jobId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this job listing?"
    );

    if (!confirmed) {
      return;
    }

    setError("");
    setMessage("");

    try {
      const response = await fetch(
        `${API_URL}/admin/jobs/${jobId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${adminToken}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to delete this job."
        );
      }

      setMessage("Job listing deleted successfully.");
      await fetchJobs();
    } catch (deleteError) {
      setError(
        deleteError.message || "Unable to delete this job."
      );
    }
  }

  function handleLogout() {
    setAdminToken("");
    navigate("/admin/login", { replace: true });
  }

  const totalJobs = jobs.length;

  const verifiedJobs = jobs.filter(
    (job) => job.verification_status === "verified"
  ).length;

  const pendingJobs = jobs.filter(
    (job) => job.verification_status === "unverified"
  ).length;

  const sampleJobs = jobs.filter(
    (job) => job.verification_status === "sample"
  ).length;

  return (
    <div className="admin-dashboard-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="admin-brand-mark">NC</span>
          <div>
            <h2>NaijaCareer AI</h2>
            <p>Administration</p>
          </div>
        </div>

        <div className="admin-sidebar-label">
          WORKSPACE
        </div>

        <nav className="admin-navigation">
          <a href="#overview" className="admin-nav-link active">
            <span>▦</span>
            Overview
          </a>

          <a href="#job-management" className="admin-nav-link">
            <span>▤</span>
            Job Management
          </a>

          <a href="#add-job" className="admin-nav-link">
            <span>＋</span>
            Add New Job
          </a>

          <a href="#candidate-tools" className="admin-nav-link">
            <span>✧</span>
            Candidate Tools
          </a>
        </nav>

        <div className="admin-sidebar-bottom">
          <Link to="/" className="admin-home-link">
            <span>↗</span>
            View Public Homepage
          </Link>

          <button
            type="button"
            className="admin-logout-button"
            onClick={handleLogout}
          >
            <span>⇥</span>
            Log out
          </button>
        </div>
      </aside>

      <main className="admin-main-content">
        <header className="admin-topbar">
          <div>
            <p className="admin-breadcrumb">
              Workspace / Administration
            </p>
            <h1>Admin Dashboard</h1>
          </div>

          <div className="admin-account">
            <div className="admin-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <span>System access</span>
            </div>
          </div>
        </header>

        <section
          id="overview"
          className="admin-welcome-section"
        >
          <div>
            <p className="admin-eyebrow">
              MANAGEMENT OVERVIEW
            </p>
            <h2>Welcome to your workspace</h2>
            <p>
              Manage job listings, review verification status,
              and use the candidate analysis tools.
            </p>
          </div>

          <button
            type="button"
            className="admin-refresh-button"
            onClick={fetchJobs}
            disabled={loading}
          >
            {loading ? "Refreshing..." : "↻ Refresh data"}
          </button>
        </section>

        <section className="admin-statistics">
          <article className="admin-stat-card">
            <span className="admin-stat-icon">▤</span>
            <p>Total job listings</p>
            <strong>{totalJobs}</strong>
            <span className="admin-stat-note">
              All available listings
            </span>
          </article>

          <article className="admin-stat-card">
            <span className="admin-stat-icon">✓</span>
            <p>Verified jobs</p>
            <strong>{verifiedJobs}</strong>
            <span className="admin-stat-note">
              Approved listings
            </span>
          </article>

          <article className="admin-stat-card">
            <span className="admin-stat-icon">◷</span>
            <p>Pending verification</p>
            <strong>{pendingJobs}</strong>
            <span className="admin-stat-note">
              Awaiting review
            </span>
          </article>

          <article className="admin-stat-card">
            <span className="admin-stat-icon">◇</span>
            <p>Sample listings</p>
            <strong>{sampleJobs}</strong>
            <span className="admin-stat-note">
              Demonstration data
            </span>
          </article>
        </section>

        {message && (
          <div className="admin-alert admin-alert-success" role="status">
            {message}
          </div>
        )}

        {error && (
          <div className="admin-alert admin-alert-error" role="alert">
            {error}
          </div>
        )}

        <section
          id="add-job"
          className="admin-panel admin-create-panel"
        >
          <div className="admin-panel-heading">
            <div>
              <p className="admin-eyebrow">JOB DATABASE</p>
              <h2>Add a new job listing</h2>
              <p>
                Enter the job details and source information
                before adding a listing.
              </p>
            </div>
          </div>

          <form
            className="admin-job-form"
            onSubmit={handleCreateJob}
          >
            <div className="admin-form-grid">
              <div className="admin-form-field">
                <label htmlFor="admin-job-title">
                  Job title
                </label>
                <input
                  id="admin-job-title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g. Junior Data Analyst"
                  required
                />
              </div>

              <div className="admin-form-field">
                <label htmlFor="admin-job-company">
                  Company
                </label>
                <input
                  id="admin-job-company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  placeholder="Company name"
                  required
                />
              </div>

              <div className="admin-form-field">
                <label htmlFor="admin-job-location">
                  Location
                </label>
                <input
                  id="admin-job-location"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="e.g. Lagos, Nigeria"
                  required
                />
              </div>

              <div className="admin-form-field">
                <label htmlFor="admin-employment-type">
                  Employment type
                </label>
                <select
                  id="admin-employment-type"
                  name="employment_type"
                  value={formData.employment_type}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select employment type</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                  <option value="Remote">Remote</option>
                </select>
              </div>

              <div className="admin-form-field">
                <label htmlFor="admin-salary">
                  Salary range (optional)
                </label>
                <input
                  id="admin-salary"
                  name="salary_range"
                  value={formData.salary_range}
                  onChange={handleInputChange}
                  placeholder="e.g. ₦150,000 - ₦250,000"
                />
              </div>

              <div className="admin-form-field">
                <label htmlFor="admin-application-url">
                  Application URL (optional)
                </label>
                <input
                  id="admin-application-url"
                  name="application_url"
                  type="url"
                  value={formData.application_url}
                  onChange={handleInputChange}
                  placeholder="https://..."
                />
              </div>

              <div className="admin-form-field">
                <label htmlFor="admin-job-source">
                  Job source
                </label>
                <input
                  id="admin-job-source"
                  name="job_source"
                  value={formData.job_source}
                  onChange={handleInputChange}
                  placeholder="e.g. Company careers page"
                />
              </div>

              <div className="admin-form-field">
                <label htmlFor="admin-job-source-url">
                  Job source URL
                </label>
                <input
                  id="admin-job-source-url"
                  name="job_source_url"
                  type="url"
                  value={formData.job_source_url}
                  onChange={handleInputChange}
                  placeholder="https://..."
                />
              </div>

              <div className="admin-form-field admin-form-full">
                <label htmlFor="admin-required-skills">
                  Required skills
                </label>
                <input
                  id="admin-required-skills"
                  name="required_skills"
                  value={formData.required_skills}
                  onChange={handleInputChange}
                  placeholder="Python, Excel, SQL"
                  required
                />
              </div>

              <div className="admin-form-field admin-form-full">
                <label htmlFor="admin-job-description">
                  Job description
                </label>
                <textarea
                  id="admin-job-description"
                  name="description"
                  rows={5}
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe the role and its responsibilities..."
                  required
                />
              </div>
            </div>

            <div className="admin-form-actions">
              <button
                type="submit"
                className="admin-primary-button"
                disabled={saving}
              >
                {saving ? "Adding job..." : "+ Add job listing"}
              </button>
            </div>
          </form>
        </section>

        <section
          id="job-management"
          className="admin-panel admin-management-panel"
        >
          <div className="admin-panel-heading admin-management-heading">
            <div>
              <p className="admin-eyebrow">LISTINGS</p>
              <h2>Job Management</h2>
              <p>
                Review, verify, and manage the jobs in your database.
              </p>
            </div>

            <span className="admin-listing-count">
              {jobs.length} listings
            </span>
          </div>

          {loading ? (
            <p className="admin-empty-state">
              Loading job listings...
            </p>
          ) : jobs.length === 0 ? (
            <p className="admin-empty-state">
              No job listings found.
            </p>
          ) : (
            <div className="admin-jobs-list">
              {jobs.map((job) => {
                const status =
                  job.verification_status || "unverified";

                return (
                  <article
                    className="admin-job-card"
                    key={job.id}
                  >
                    <div className="admin-job-details">
                      <div className="admin-job-title-row">
                        <h3>{job.title}</h3>
                        <span
                          className={`admin-status-badge ${status}`}
                        >
                          {status}
                        </span>
                      </div>

                      <p className="admin-job-company">
                        {job.company}
                      </p>

                      <div className="admin-job-meta">
                        <span>{job.location}</span>
                        <span>{job.employment_type}</span>
                        {job.salary_range && (
                          <span>{job.salary_range}</span>
                        )}
                      </div>

                      {job.required_skills && (
                        <p className="admin-job-skills">
                          <strong>Required skills:</strong>{" "}
                          {Array.isArray(job.required_skills)
                            ? job.required_skills.join(", ")
                            : job.required_skills}
                        </p>
                      )}

                      {job.job_source && (
                        <p className="admin-job-source">
                          Source: {job.job_source}
                        </p>
                      )}
                    </div>

                    <div className="admin-job-actions">
                      {status !== "verified" && (
                        <button
                          type="button"
                          className="admin-verify-button"
                          onClick={() => handleVerifyJob(job.id)}
                        >
                          Verify
                        </button>
                      )}

                      <button
                        type="button"
                        className="admin-delete-button"
                        onClick={() => handleDeleteJob(job.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section
          id="candidate-tools"
          className="admin-panel admin-candidate-panel"
        >
          <div className="admin-panel-heading">
            <div>
              <p className="admin-eyebrow">AI TOOLS</p>
              <h2>Candidate Skills & CV Analysis</h2>
              <p>
                Use the existing NaijaCareer AI analysis tools
                to evaluate skills, CVs, job matches, and learning gaps.
              </p>
            </div>
          </div>

          <JobMatching
            candidateSkills={candidateSkills}
            setCandidateSkills={setCandidateSkills}
            analyzeSkills={analyzeSkills}
            matching={matching}
            setCvFile={setCvFile}
            analyzeCV={analyzeCV}
            cvLoading={cvLoading}
            cvError={cvError}
            setCvError={setCvError}
            matchError={matchError}
            hasAnalyzed={hasAnalyzed}
            analyzedSkills={analyzedSkills}
            matches={matches}
            missingSkills={missingSkills}
          />

          {hasAnalyzed && (
            <LearningRoadmap
              roadmap={roadmap}
              roadmapWeeks={roadmapWeeks}
              roadmapLoading={roadmapLoading}
              roadmapError={roadmapError}
            />
          )}
        </section>

        <footer className="admin-footer">
          NaijaCareer AI Administration
        </footer>
      </main>
    </div>
  );
}

export default AdminDashboard;
