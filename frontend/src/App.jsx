import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

import Header from "./components/Header";
import JobMatching from "./components/JobMatching";
import LearningRoadmap from "./components/LearningRoadmap";
import JobFilters from "./components/JobFilters";
import JobList from "./components/JobList";
import ApplicationTracker from "./components/ApplicationTracker";

import AdminLoginPage from "./pages/AdminLoginPage";
import AdminDashboard from "./pages/AdminDashboard";

const API_URL = "http://127.0.0.1:8000/api/jobs";

const MATCH_API_URL =
  "http://127.0.0.1:8000/api/jobs/matches";

const ROADMAP_API_URL =
  "http://127.0.0.1:8000/api/roadmap";

function App() {
  const [jobs, setJobs] = useState([]);
  const [allJobs, setAllJobs] = useState([]);
  // Admin authentication state
  const [adminUsername, setAdminUsername] = useState("admin");
  const [adminPassword, setAdminPassword] = useState("");
  const [adminToken, setAdminToken] = useState("");
  const [adminError, setAdminError] = useState("");
  const [adminMessage, setAdminMessage] = useState("");
  const [adminLoading, setAdminLoading] = useState(false);

  
  async function loginAdmin(event) {
    event.preventDefault();

    setAdminError("");
    setAdminMessage("");
    setAdminLoading(true);

    try {
      const formData = new URLSearchParams();
      formData.append("username", adminUsername);
      formData.append("password", adminPassword);

      const response = await fetch(
        "http://127.0.0.1:8000/api/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Admin login failed.");
      }

      setAdminToken(data.access_token);
      setAdminPassword("");
      setAdminMessage("Admin login successful.");
    } catch (error) {
      setAdminError(
        error.message || "Unable to connect to the server."
      );
    } finally {
      setAdminLoading(false);
    }
  }


  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [employmentType, setEmploymentType] = useState("");
  const [verificationStatus, setVerificationStatus] = useState("");

  const [candidateSkills, setCandidateSkills] = useState("");
  const [matches, setMatches] = useState([]);
  const [analyzedSkills, setAnalyzedSkills] = useState("");
  const [matchError, setMatchError] = useState("");
  const [matching, setMatching] = useState(false);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);

  // Load tracked applications from the browser.
  const [trackedApplications, setTrackedApplications] = useState(() => {
  try {
    const savedApplications = localStorage.getItem(
      "naijacareer-applications"
    );

    return savedApplications
      ? JSON.parse(savedApplications)
      : [];
  } catch {
    return [];
  }
});

  // Save a job to the application tracker.
function saveJob(job) {
  const alreadySaved = trackedApplications.some(
    (application) => application.jobId === job.id
  );

  if (alreadySaved) {
    return;
  }

  const newApplication = {
    jobId: job.id,
    title: job.title,
    company: job.company,
    location: job.location,
    status: "Saved",
    dateAdded: new Date().toISOString().split("T")[0],
    notes: "",
  };

  setTrackedApplications((previousApplications) => [
    ...previousApplications,
    newApplication,
  ]);
}

function updateApplicationStatus(jobId, newStatus) {
  setTrackedApplications((previousApplications) =>
    previousApplications.map((application) =>
      application.jobId === jobId
        ? { ...application, status: newStatus }
        : application
    )
  );
}



function removeApplication(jobId) {
  const application = trackedApplications.find(
    (item) => item.jobId === jobId
  );

  if (!application) {
    return;
  }

  const confirmed = window.confirm(
    `Are you sure you want to remove "${application.title}" from your tracker?`
  );

  if (!confirmed) {
    return;
  }

  setTrackedApplications((previousApplications) =>
    previousApplications.filter(
      (item) => item.jobId !== jobId
    )
  );
}




function updateApplicationNotes(jobId, newNotes) {
  setTrackedApplications((previousApplications) =>
    previousApplications.map((application) =>
      application.jobId === jobId
        ? { ...application, notes: newNotes }
        : application
    )
  );
}

// Calculate application dashboard statistics.
const totalTracked = trackedApplications.length;

const totalApplied = trackedApplications.filter(
  (application) =>
    ["Applied", "Interview", "Offer", "Rejected"].includes(
      application.status
    )
).length;

const totalInterviews = trackedApplications.filter(
  (application) => application.status === "Interview"
).length;

const totalOffers = trackedApplications.filter(
  (application) => application.status === "Offer"
).length;


  // CV upload state
const [cvFile, setCvFile] = useState(null);
const [cvLoading, setCvLoading] = useState(false);
const [cvError, setCvError] = useState("");

  const [roadmap, setRoadmap] = useState([]);
  const [roadmapWeeks, setRoadmapWeeks] = useState(0);
  const [roadmapLoading, setRoadmapLoading] = useState(false);
  const [roadmapError, setRoadmapError] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Save tracked applications whenever they change.
useEffect(() => {
  try {
    localStorage.setItem(
      "naijacareer-applications",
      JSON.stringify(trackedApplications)
    );
  } catch {
    console.error(
      "Unable to save applications in browser storage."
    );
  }
}, [trackedApplications]);

  // Load all jobs for the filter dropdowns.
  useEffect(() => {
    async function fetchAllJobs() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch jobs.");
        }

        const data = await response.json();
        setAllJobs(data.jobs);
      } catch {
        setError(
          "Unable to load jobs. Please check that the backend is running."
        );
      }
    }

    fetchAllJobs();
  }, []);

  // Fetch filtered jobs whenever a filter changes.
  useEffect(() => {
    async function fetchJobs() {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams();

        if (search.trim()) {
          params.set("search", search.trim());
        }

        if (location) {
          params.set("location", location);
        }

        if (employmentType) {
          params.set("employment_type", employmentType);
        }

        if (verificationStatus) {
          params.set("verification_status", verificationStatus);
     }

        const queryString = params.toString();
        const url = queryString
          ? `${API_URL}?${queryString}`
          : API_URL;

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Failed to fetch jobs.");
        }

        const data = await response.json();
        setJobs(data.jobs);
      } catch {
        setError(
          "Unable to load jobs. Please check that the backend is running."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchJobs();
 }, [search, location, employmentType, verificationStatus]);

  // Build dropdown options from the available jobs.
  const locations = [
    ...new Set(
      allJobs.map((job) => job.location).filter(Boolean)
    ),
  ].sort();

  const employmentTypes = [
    ...new Set(
      allJobs
        .map((job) => job.employment_type)
        .filter(Boolean)
    ),
  ].sort();

  // Analyze candidate skills against the jobs in the database.
  async function analyzeSkills(event) {
    event.preventDefault();

    if (!candidateSkills.trim()) {
      setMatchError("Please enter at least one skill.");
      return;
    }

    setMatching(true);
    setMatchError("");
    setHasAnalyzed(false);

    try {
      const params = new URLSearchParams({
        candidate_skills: candidateSkills.trim(),
      });

      const response = await fetch(
        `${MATCH_API_URL}?${params.toString()}`
      );

      if (!response.ok) {
        throw new Error("The skills analysis request failed.");
      }

      const data = await response.json();

      setMatches(data.matches);
      setAnalyzedSkills(data.candidate_skills);

      const allMissingSkills = [
        ...new Set(
          data.matches.flatMap((job) => job.missing_skills)
        ),
      ];

      await fetchLearningRoadmap(allMissingSkills);

      setHasAnalyzed(true);

    } catch {
      setMatchError(
        "Unable to analyze your skills. Please check that the backend is running."
      );
    } finally {
      setMatching(false);
    }
  }

  
  // Upload a CV and find matching jobs.
  async function analyzeCV(event) {
    event.preventDefault();

    if (!cvFile) {
      setCvError("Please select a PDF or DOCX CV first.");
      return;
    }

    setCvLoading(true);
    setCvError("");
    setMatchError("");
    setHasAnalyzed(false);

    try {
      const formData = new FormData();
      formData.append("file", cvFile);

      const response = await fetch(
        "http://127.0.0.1:8000/api/cv/match",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to analyze this CV."
        );
      }

      setMatches(data.matches);
      setAnalyzedSkills(data.detected_skills.join(", "));
      setCandidateSkills(data.detected_skills.join(", "));

      const allMissingSkills = [
        ...new Set(
          data.matches.flatMap((job) => job.missing_skills)
        ),
      ];

      await fetchLearningRoadmap(allMissingSkills);

      setHasAnalyzed(true);
    } catch (error) {
      setCvError(
        error.message ||
          "Unable to process your CV. Please try again."
      );
    } finally {
      setCvLoading(false);
    }
  }

  async function fetchLearningRoadmap(missingSkills) {
  if (missingSkills.length === 0) {
    setRoadmap([]);
    setRoadmapWeeks(0);
    setRoadmapError("");
    return;
  }

  setRoadmapLoading(true);
  setRoadmapError("");

  try {
    const params = new URLSearchParams({
      missing_skills: missingSkills.join(","),
    });

    const response = await fetch(
      `${ROADMAP_API_URL}?${params.toString()}`
    );

    if (!response.ok) {
      throw new Error("Failed to generate the learning roadmap.");
    }

    const data = await response.json();

    setRoadmap(data.roadmap);
    setRoadmapWeeks(data.estimated_total_weeks);
  } catch {
    setRoadmap([]);
    setRoadmapWeeks(0);
    setRoadmapError(
      "Unable to load your learning roadmap. Please try again."
    );
  } finally {
    setRoadmapLoading(false);
  }
}

  function clearFilters() {
    setSearch("");
    setLocation("");
    setEmploymentType("");
    setVerificationStatus("");
  }

  // Calculate the skills the candidate should prioritize.
  const missingSkills = [
    ...new Set(
      matches.flatMap((job) => job.missing_skills)
    ),
  ].sort();

return (
  <Routes>
    {/* Public job-seeker homepage */}
    <Route
      path="/"
      element={
        <main className="app-container">
          <Header />

          {/* Skills matching section */}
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

          {/* Job search and filters */}
          <section className="jobs-section">
            <div className="section-heading">
              <h2>Available Jobs</h2>
              <span>
                {loading ? "Loading..." : `${jobs.length} listings`}
              </span>
            </div>

            <JobFilters
              search={search}
              setSearch={setSearch}
              location={location}
              setLocation={setLocation}
              employmentType={employmentType}
              setEmploymentType={setEmploymentType}
              verificationStatus={verificationStatus}
              setVerificationStatus={setVerificationStatus}
              locations={locations}
              employmentTypes={employmentTypes}
              clearFilters={clearFilters}
            />

            <JobList
              jobs={jobs}
              saveJob={saveJob}
              trackedApplications={trackedApplications}
              loading={loading}
              error={error}
            />
          </section>

          {/* Application tracker */}
          <ApplicationTracker
            trackedApplications={trackedApplications}
            totalTracked={totalTracked}
            totalApplied={totalApplied}
            totalInterviews={totalInterviews}
            totalOffers={totalOffers}
            updateApplicationStatus={updateApplicationStatus}
            updateApplicationNotes={updateApplicationNotes}
            removeApplication={removeApplication}
          />
        </main>
      }
    />

    {/* Admin login page */}
    <Route
      path="/admin/login"
      element={
        <AdminLoginPage
          adminToken={adminToken}
          adminUsername={adminUsername}
          setAdminUsername={setAdminUsername}
          adminPassword={adminPassword}
          setAdminPassword={setAdminPassword}
          adminLoading={adminLoading}
          adminError={adminError}
          adminMessage={adminMessage}
          loginAdmin={loginAdmin}
          setAdminToken={setAdminToken}
          setAdminMessage={setAdminMessage}
          setAdminError={setAdminError}
        />
      }
    />

    {/* Protected admin dashboard */}
    
<Route
  path="/admin/dashboard"
  element={
    adminToken ? (
      <AdminDashboard
        adminToken={adminToken}
        setAdminToken={setAdminToken}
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
        roadmap={roadmap}
        roadmapWeeks={roadmapWeeks}
        roadmapLoading={roadmapLoading}
        roadmapError={roadmapError}
      />
    ) : (
      <Navigate to="/admin/login" replace />
    )
  }
/>


    {/* Redirect unknown pages to homepage */}
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);
}

export default App;
