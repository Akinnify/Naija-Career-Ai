
function JobCard({
  job,
  saveJob,
  trackedApplications,
}) {
  const skills = job.required_skills
    ? job.required_skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean)
    : [];

  const isSaved = trackedApplications.some(
    (application) => application.jobId === job.id
  );

  return (
    <article className="job-card" key={job.id}>
      <div className="job-card-top">
        <div>
          <h3>{job.title}</h3>
          <p className="company">{job.company}</p>

          <div
            className={`verification-badge verification-${job.verification_status || "unverified"}`}
          >
            {job.verification_status === "verified"
              ? "✓ Verified"
              : job.verification_status === "sample"
                ? "Sample Listing"
                : "Unverified"}
          </div>
        </div>

        <span className="employment-badge">
          {job.employment_type}
        </span>
      </div>

      <p className="job-location">
        <span aria-hidden="true">📍</span>{" "}
        {job.location}
      </p>

      <p className="job-description">
        {job.description || "No job description available yet."}
      </p>

      <div className="skills-section">
        <h4>Required skills</h4>

        {skills.length > 0 ? (
          <div className="skills-list">
            {skills.map((skill) => (
              <span className="skill-tag" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p>Skills not specified.</p>
        )}
      </div>

      {job.salary_range && (
        <p className="salary">
          Salary: {job.salary_range}
        </p>
      )}

      {job.application_url && (
        <a
          className="apply-button"
          href={job.application_url}
          target="_blank"
          rel="noopener noreferrer"
        >
          View application
        </a>
      )}

      <button
        type="button"
        className="save-job-button"
        onClick={() => saveJob(job)}
        disabled={isSaved}
      >
        {isSaved ? "Job Saved" : "Save Job"}
      </button>
    </article>
  );
}

export default JobCard;
