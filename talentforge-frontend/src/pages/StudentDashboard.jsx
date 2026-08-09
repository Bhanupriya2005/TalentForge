import { useNavigate } from "react-router-dom";

function StudentDashboard() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        padding: "40px",
        background: "#f5f7fb",
        minHeight: "90vh",
      }}
    >
      <h1 style={{ color: "#2563eb" }}>Student Dashboard</h1>

      <p style={{ marginTop: "10px", color: "#555" }}>
        Welcome Student 👋
      </p>

      <div
        style={{
          display: "flex",
          gap: "30px",
          marginTop: "40px",
          flexWrap: "wrap",
        }}
      >
        {/* My Profile */}
        <div
          style={card}
          onClick={() => alert("Profile feature coming soon!")}
        >
          <h2>📄 My Profile</h2>
          <p>View and update profile.</p>
        </div>

        {/* Available Jobs */}
        <div
          style={card}
          onClick={() => navigate("/available-jobs")}
        >
          <h2>💼 Available Jobs</h2>
          <p>Browse company jobs.</p>
        </div>

        {/* Applied Jobs */}
        <div
          style={card}
          onClick={() => navigate("/applied-jobs")}
        >
          <h2>✅ Applied Jobs</h2>
          <p>Track your applications.</p>
        </div>

        {/* Notifications */}
        <div
          style={card}
          onClick={() => navigate("/notifications")}
        >
          <h2>📢 Notifications</h2>
          <p>Latest placement updates.</p>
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

export default StudentDashboard;