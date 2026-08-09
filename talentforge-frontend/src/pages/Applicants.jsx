import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Applicants() {
  const [application, setApplication] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedApplication = localStorage.getItem("appliedJob");

    if (savedApplication) {
      setApplication(JSON.parse(savedApplication));
    }
  }, []);

  return (
    <div
      style={{
        padding: "40px",
        minHeight: "90vh",
        background: "#f5f7fb",
      }}
    >
      <h1 style={{ color: "#2563eb" }}>Applicants</h1>

      <p style={{ marginTop: "10px", color: "#555" }}>
        View students who applied for your jobs.
      </p>

      {!application ? (
        <div
          style={{
            marginTop: "30px",
            background: "white",
            padding: "25px",
            borderRadius: "12px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            maxWidth: "500px",
          }}
        >
          <h2>No Applicants Yet</h2>
          <p>No student has applied for a job yet.</p>
        </div>
      ) : (
        <div
          style={{
            marginTop: "30px",
            background: "white",
            padding: "30px",
            borderRadius: "12px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            maxWidth: "650px",
          }}
        >
          <h2>👨‍🎓 Student Application</h2>

          <hr />

          <p>
            <b>Job:</b> {application.title}
          </p>

          <p>
            <b>Description:</b> {application.description}
          </p>

          <p>
            <b>Location:</b> {application.location}
          </p>

          <p
            style={{
              color: "green",
              fontWeight: "bold",
            }}
          >
            Application Received ✅
          </p>

          <button
            onClick={() => navigate("/review-application")}
            style={{
              padding: "12px 20px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Review Application
          </button>
        </div>
      )}
    </div>
  );
}

export default Applicants;