import { useNavigate } from "react-router-dom";

function ReviewApplication() {
  const navigate = useNavigate();

  const handleAccept = () => {
    localStorage.setItem("applicationStatus", "Accepted");
    alert("Application accepted successfully!");
    navigate("/applicants");
  };

  const handleReject = () => {
    localStorage.setItem("applicationStatus", "Rejected");
    alert("Application rejected.");
    navigate("/applicants");
  };

  return (
    <div
      style={{
        minHeight: "90vh",
        padding: "40px",
        background: "#f5f7fb",
      }}
    >
      <h1 style={{ color: "#2563eb" }}>Review Application</h1>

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
          <b>Job:</b> Software Developer
        </p>

        <p>
          <b>Location:</b> Hyderabad
        </p>

        <p>
          <b>Status:</b>{" "}
          <span style={{ color: "green" }}>
            Application Received
          </span>
        </p>

        <p>
          <b>Application Status:</b> Under Review
        </p>

        <div style={{ marginTop: "25px" }}>
          <button
            onClick={handleAccept}
            style={{
              padding: "12px 25px",
              marginRight: "12px",
              background: "#16a34a",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Accept
          </button>

          <button
            onClick={handleReject}
            style={{
              padding: "12px 25px",
              background: "#dc2626",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Reject
          </button>
        </div>

        <button
          onClick={() => navigate("/applicants")}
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
          ← Back to Applicants
        </button>
      </div>
    </div>
  );
}

export default ReviewApplication;