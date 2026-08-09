import { Link } from "react-router-dom";

function RoleSelection() {
  return (
    <div
      style={{
        minHeight: "90vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f7fb",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h1 style={{ color: "#2563eb" }}>Choose Your Role</h1>

        <div
          style={{
            display: "flex",
            gap: "30px",
            marginTop: "40px",
          }}
        >
          <Link to="/student" style={{ textDecoration: "none" }}>
            <button style={cardStyle}>🎓 Student</button>
          </Link>

          <Link to="/company" style={{ textDecoration: "none" }}>
            <button style={cardStyle}>🏢 Company</button>
          </Link>

          <Link to="/admin" style={{ textDecoration: "none" }}>
            <button style={cardStyle}>👨‍💼 Admin</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  width: "180px",
  height: "150px",
  border: "none",
  borderRadius: "12px",
  background: "#2563eb",
  color: "white",
  fontSize: "22px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default RoleSelection;