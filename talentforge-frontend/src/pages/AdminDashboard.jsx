import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const card = {
    width: "260px",
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    cursor: "pointer",
  };

  return (
    <div
      style={{
        padding: "40px",
        minHeight: "90vh",
        background: "#f5f7fb",
      }}
    >
      <h1 style={{ color: "#2563eb" }}>Admin Dashboard 👨‍💼</h1>

      <p style={{ color: "#555" }}>
        Welcome Admin
      </p>

      <div
        style={{
          display: "flex",
          gap: "30px",
          flexWrap: "wrap",
          marginTop: "40px",
        }}
      >
        <div
          style={card}
          onClick={() => navigate("/admin-students")}
        >
          <h2>🎓 Students</h2>
          <p>Manage registered students.</p>
        </div>

        <div
          style={card}
          onClick={() => navigate("/admin-companies")}
        >
          <h2>🏢 Companies</h2>
          <p>Manage registered companies.</p>
        </div>

        <div
          style={card}
          onClick={() => navigate("/admin-jobs")}
        >
          <h2>💼 Jobs</h2>
          <p>Monitor posted jobs.</p>
        </div>

        <div
          style={card}
          onClick={() => navigate("/admin-reports")}
        >
          <h2>📊 Reports</h2>
          <p>View placement reports.</p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;