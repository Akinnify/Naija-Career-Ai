
import JobCard from "./JobCard";

function JobList({
  jobs,
  saveJob,
  trackedApplications,
  loading,
  error,
}) {
  if (loading) {
    return (
      <p className="loading-message">
        Loading job opportunities...
      </p>
    );
  }

  if (error) {
    return (
      <p className="status-message error" role="alert">
        {error}
      </p>
    );
  }

  if (jobs.length === 0) {
    return (
      <p className="empty-message">
        No jobs found. Try adjusting your filters.
      </p>
    );
  }

  return (
    <div className="jobs-grid">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          saveJob={saveJob}
          trackedApplications={trackedApplications}
        />
      ))}
    </div>
  );
}

export default JobList;
