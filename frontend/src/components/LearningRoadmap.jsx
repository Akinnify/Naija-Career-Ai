
function LearningRoadmap({
  roadmap,
  roadmapWeeks,
  roadmapLoading,
  roadmapError,
}) {
  return (
    <section className="learning-roadmap">
      <div className="section-heading">
        <h3>Your Personalized Learning Roadmap</h3>
      </div>

      {roadmapLoading ? (
        <p>Preparing your learning roadmap...</p>
      ) : roadmapError ? (
        <p className="status-message error" role="alert">
          {roadmapError}
        </p>
      ) : roadmap.length === 0 ? (
        <p>
          No additional learning recommendations are available
          for your current results.
        </p>
      ) : (
        <>
          <p className="roadmap-summary">
            You have {roadmap.length} skills to work on.
            Estimated total learning time:{" "}
            <strong>
              {roadmapWeeks}{" "}
              {roadmapWeeks === 1 ? "week" : "weeks"}
            </strong>.
          </p>

          <div className="roadmap-list">
            {roadmap.map((item, index) => (
              <article
                className="roadmap-card"
                key={item.skill}
              >
                <p className="roadmap-stage">
                  STAGE {index + 1}
                </p>

                <h4>{item.title}</h4>

                <p>{item.description}</p>

                <p className="roadmap-duration">
                  Estimated duration: {item.estimated_weeks}{" "}
                  {item.estimated_weeks === 1 ? "week" : "weeks"}
                </p>

                <div className="roadmap-detail">
                  <h5>Beginner activity</h5>
                  <p>{item.beginner_task}</p>
                </div>

                <div className="roadmap-detail">
                  <h5>Practical project</h5>
                  <p>{item.project}</p>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default LearningRoadmap;
