import { useNavigate } from "react-router-dom";

function CompanyDashboard() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        padding: "40px",
        minHeight: "90vh",
        background: "#f5f7fb",
      }}
    >
      <h1 style={{ color: "#2563eb" }}>Company Dashboard</h1>

      <p style={{ marginTop: "10px", color: "#555" }}>
        Welcome Company 🏢
      </p>

      <div
        style={{
          display: "flex",
          gap: "30px",
          flexWrap: "wrap",
          marginTop: "40px",
        }}
      >
        {/* Post Job */}
        <div
          style={card}
          onClick={() => navigate("/post-job")}
        >
          <h2>📝 Post Job</h2>
          <p>Create new job openings.</p>
        </div>

        {/* Applicants */}
        <div
          style={card}
          onClick={() => navigate("/applicants")}
        >
          <h2>👨‍🎓 Applicants</h2>
          <p>View applied students.</p>
        </div>

        {/* Interviews */}
        <div
          style={card}
          onClick={() => navigate("/interviews")}
        >
          <h2>📊 Interviews</h2>
          <p>Schedule interviews.</p>
        </div>

        {/* Announcements */}
        <div
          style={card}
          onClick={() => navigate("/announcements")}
        >
          <h2>📢 Announcements</h2>
          <p>Publish placement updates.</p>
        </div>
      </div>
    </div>
  );
}

const card = {
  width: "260px",
  background: "white",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  cursor: "pointer",
};

export default CompanyDashboard;