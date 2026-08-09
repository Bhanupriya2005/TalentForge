import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <nav
      style={{
        background: "#2563eb",
        padding: "18px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2 style={{ color: "white", margin: 0 }}>
        TalentForge
      </h2>

      <div
        style={{
          display: "flex",
          gap: "25px",
          alignItems: "center",
        }}
      >
        <Link to="/" style={linkStyle}>
          Home
        </Link>

        <Link to="/roles" style={linkStyle}>
          Roles
        </Link>

        {!user && (
          <>
            <Link to="/login" style={linkStyle}>
              Login
            </Link>

            <Link to="/register" style={linkStyle}>
              Register
            </Link>
          </>
        )}

        {user && (
          <>
            {user.role === "STUDENT" && (
              <Link
                to="/student-dashboard"
                style={linkStyle}
              >
                Dashboard
              </Link>
            )}

            {user.role === "COMPANY" && (
              <Link
                to="/company-dashboard"
                style={linkStyle}
              >
                Dashboard
              </Link>
            )}

            {user.role === "ADMIN" && (
              <Link
                to="/admin-dashboard"
                style={linkStyle}
              >
                Dashboard
              </Link>
            )}

            <button
              onClick={handleLogout}
              style={{
                background: "white",
                color: "#2563eb",
                border: "none",
                padding: "8px 16px",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
  fontSize: "16px",
};

export default Navbar;