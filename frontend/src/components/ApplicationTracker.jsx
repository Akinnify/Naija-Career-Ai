
function ApplicationTracker({
  trackedApplications,
  totalTracked,
  totalApplied,
  totalInterviews,
  totalOffers,
  updateApplicationStatus,
  updateApplicationNotes,
  removeApplication,
}) {
  return (
    <section className="applications-section">
      <h2>My Applications</h2>

      <div className="application-dashboard">
        <div className="dashboard-stat-card">
          <h3>Total Tracked</h3>
          <p className="dashboard-stat-number">{totalTracked}</p>
        </div>

        <div className="dashboard-stat-card">
          <h3>Applications Progressed</h3>
          <p className="dashboard-stat-number">{totalApplied}</p>
        </div>

        <div className="dashboard-stat-card">
          <h3>Interviews</h3>
          <p className="dashboard-stat-number">{totalInterviews}</p>
        </div>

        <div className="dashboard-stat-card">
          <h3>Offers</h3>
          <p className="dashboard-stat-number">{totalOffers}</p>
        </div>
      </div>

      {trackedApplications.length === 0 ? (
        <p className="empty-applications">
          You haven't saved any jobs yet. Click "Save Job" on a job
          above to start tracking your applications.
        </p>
      ) : (
        <div className="applications-list">
          {trackedApplications.map((application) => (
            <article
              className="application-card"
              key={application.jobId}
            >
              <h3>{application.title}</h3>
              <p>{application.company}</p>
              <p>{application.location}</p>

              <div className="application-status">
                <label htmlFor={`status-${application.jobId}`}>
                  Application Status:
                </label>

                <select
                  className={`status-select status-${application.status.toLowerCase()}`}
                  id={`status-${application.jobId}`}
                  value={application.status}
                  onChange={(event) =>
                    updateApplicationStatus(
                      application.jobId,
                      event.target.value
                    )
                  }
                >
                  <option value="Saved">Saved</option>
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Offer">Offer</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <p>
                <strong>Date saved:</strong> {application.dateAdded}
              </p>

              <div className="application-notes">
                <label htmlFor={`notes-${application.jobId}`}>
                  Notes:
                </label>

                <textarea
                  id={`notes-${application.jobId}`}
                  value={application.notes || ""}
                  onChange={(event) =>
                    updateApplicationNotes(
                      application.jobId,
                      event.target.value
                    )
                  }
                  placeholder="Add application details, interview dates, or reminders..."
                  rows={3}
                />
              </div>

              <button
                type="button"
                className="remove-application-button"
                onClick={() =>
                  removeApplication(application.jobId)
                }
              >
                Remove from Tracker
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default ApplicationTracker;
