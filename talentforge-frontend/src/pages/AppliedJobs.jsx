import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AppliedJobs() {
  const [application, setApplication] = useState(null);
  const [status, setStatus] = useState("Under Review");

  const navigate = useNavigate();

  useEffect(() => {
    const savedApplication = localStorage.getItem("appliedJob");
    const savedStatus = localStorage.getItem("applicationStatus");

    if (savedApplication) {
      setApplication(JSON.parse(savedApplication));
    }

    if (savedStatus) {
      setStatus(savedStatus);
    }
  }, []);

  return (
    <div
      style={{
        minHeight: "90vh",
        padding: "40px",
        background: "#f5f7fb",
      }}
    >
      <h1 style={{ color: "#2563eb" }}>Applied Jobs</h1>

      <p style={{ color: "#555", marginTop: "10px" }}>
        Track your job applications and their status.
      </p>

      {!application ? (
        <div
          style={{
            marginTop: "30px",
            background: "white",
            padding: "30px",
            borderRadius: "12px",
            maxWidth: "600px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
          }}
        >
          <h2>No Applications Yet</h2>
          <p>You have not applied for any jobs.</p>

          <button
            onClick={() => navigate("/available-jobs")}
            style={{
              padding: "12px 20px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Browse Jobs
          </button>
        </div>
      ) : (
        <div
          style={{
            marginTop: "30px",
            background: "white",
            padding: "30px",
            borderRadius: "12px",
            maxWidth: "650px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
          }}
        >
          <h2>💼 {application.title}</h2>

          <p style={{ marginTop: "20px" }}>
            <b>Description:</b> {application.description}
          </p>

          <p>
            <b>Location:</b> {application.location}
          </p>

          <hr style={{ margin: "25px 0" }} />

          <p>
            <b>Application Status:</b>{" "}
            <span
              style={{
                color:
                  status === "Accepted"
                    ? "green"
                    : status === "Rejected"
                    ? "red"
                    : "#d97706",
                fontWeight: "bold",
              }}
            >
              {status}
            </span>
          </p>

          <button
            onClick={() => navigate("/student-dashboard")}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "25px",
              background: "#555",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            ← Back to Dashboard
          </button>
        </div>
      )}
    </div>
  );
}

export default AppliedJobs;