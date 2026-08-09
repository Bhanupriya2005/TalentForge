import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AvailableJobs() {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/api/jobs")
      .then((response) => response.json())
      .then((data) => setJobs(data))
      .catch((error) => console.error("Error:", error));
  }, []);

  const handleApply = async (jobId) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/applications/apply/${jobId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Application failed");
      }

      alert("Application submitted successfully!");

      // After applying, go to Applied Jobs
      navigate("/applied-jobs");

    } catch (error) {
      console.error("Application error:", error);
      alert("Unable to submit application");
    }
  };

  return (
    <div
      style={{
        minHeight: "90vh",
        padding: "40px",
        background: "#f5f7fb",
      }}
    >
      <h1 style={{ color: "#2563eb" }}>Available Jobs</h1>

      {jobs.length === 0 ? (
        <p>No jobs available.</p>
      ) : (
        jobs.map((job) => (
          <div
            key={job.id}
            style={{
              background: "white",
              padding: "25px",
              marginTop: "20px",
              maxWidth: "600px",
              borderRadius: "12px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            }}
          >
            <h2>{job.title}</h2>

            <p>{job.description}</p>

            <p>
              <b>Location:</b> {job.location}
            </p>

            <button
              onClick={() => handleApply(job.id)}
              style={{
                padding: "10px 20px",
                background: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Apply Now
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default AvailableJobs;