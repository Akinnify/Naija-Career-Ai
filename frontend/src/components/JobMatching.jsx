
function JobMatching({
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
}) {
  return (
    <>
      {/* Skills matching section */}
      <section className="matching-section">
        <div className="section-heading">
          <h2>AI Job Matching</h2>
        </div>

        <p>
          Enter your skills, separated by commas, to discover
          jobs that match your current abilities.
        </p>

        <form onSubmit={analyzeSkills}>
          <label htmlFor="candidate-skills">
            Your current skills
          </label>

          <textarea
            id="candidate-skills"
            className="candidate-skills-input"
            rows={4}
            placeholder="For example: Python, Excel, SQL, Communication"
            value={candidateSkills}
            onChange={(event) =>
              setCandidateSkills(event.target.value)
            }
          />

          <button
            type="submit"
            className="analyze-button"
            disabled={matching}
          >
            {matching
              ? "Analyzing skills..."
              : "Analyze My Skills"}
          </button>
        </form>

        {/* CV upload section */}
        <div className="cv-upload-section">
          <h3>Or upload your CV</h3>

          <p>
            Upload your CV as a PDF or Word document to
            automatically identify your skills and find
            matching jobs.
          </p>

          <form onSubmit={analyzeCV}>
            <label htmlFor="cv-file">
              Choose your CV (PDF or DOCX, maximum 5 MB)
            </label>

            <input
              id="cv-file"
              type="file"
              accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={(event) => {
                setCvFile(event.target.files?.[0] || null);
                setCvError("");
              }}
            />

            <button
              type="submit"
              className="analyze-button"
              disabled={cvLoading}
            >
              {cvLoading
                ? "Analyzing your CV..."
                : "Upload CV & Find Jobs"}
            </button>
          </form>

          {cvError && (
            <p className="status-message error" role="alert">
              {cvError}
            </p>
          )}
        </div>

        {matchError && (
          <p className="status-message error" role="alert">
            {matchError}
          </p>
        )}

        {hasAnalyzed && (
          <div className="matching-results" aria-live="polite">
            <h3>Recommended jobs for you</h3>

            <p>
              Analysis based on: <strong>{analyzedSkills}</strong>
            </p>

            {matches.length === 0 ? (
              <p>
                No job listings are available to analyze yet.
              </p>
            ) : (
              <div className="jobs-grid">
                {matches.map((job) => (
                  <article className="job-card" key={job.id}>
                    <div className="job-card-top">
                      <div>
                        <h3>{job.title}</h3>
                        <p className="company">{job.company}</p>
                      </div>

                      <span className="employment-badge">
                        {job.employment_type}
                      </span>
                    </div>

                    <p className="job-location">
                      <span aria-hidden="true">📍</span>{" "}
                      {job.location}
                    </p>

                    <div className="match-score-section">
                      <div className="match-score-label">
                        <span>Skills match</span>
                        <strong>{job.match_score}%</strong>
                      </div>

                      <div
                        className="match-progress-track"
                        role="progressbar"
                        aria-label={`Skills match for ${job.title}`}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={job.match_score}
                      >
                        <div
                          className="match-progress-fill"
                          style={{
                            width: `${job.match_score}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div className="skills-section">
                      <h4>Skills you have</h4>

                      {job.matched_skills.length > 0 ? (
                        <div className="skills-list">
                          {job.matched_skills.map((skill) => (
                            <span
                              className="skill-tag matched-skill"
                              key={skill}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p>No matching skills identified.</p>
                      )}
                    </div>

                    <div className="skills-section">
                      <h4>Skills to develop</h4>

                      {job.missing_skills.length > 0 ? (
                        <div className="skills-list">
                          {job.missing_skills.map((skill) => (
                            <span
                              className="skill-tag missing-skill"
                              key={skill}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p>
                          All listed required skills matched!
                        </p>
                      )}
                    </div>

                    {job.description && (
                      <p className="job-description">
                        {job.description}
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
                  </article>
                ))}
              </div>
            )}

            {missingSkills.length > 0 && (
              <section className="skills-gap-summary">
                <h3>Your Skills-Gap Summary</h3>

                <p>
                  These skills are required by one or more of
                  the jobs analyzed but weren't included in
                  your submitted skills.
                </p>

                <div className="skills-list">
                  {missingSkills.map((skill) => (
                    <span
                      className="skill-tag missing-skill"
                      key={skill}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <p className="disclaimer">
                  These are learning suggestions based on
                  listed job requirements, not a guarantee
                  of employment. Check individual job
                  requirements before prioritizing a skill.
                </p>
              </section>
            )}
          </div>
        )}
      </section>
    </>
  );
}

export default JobMatching;
