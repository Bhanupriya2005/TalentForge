import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
        textAlign: "center",
        paddingTop: "100px",
      }}
    >
      <h1
        style={{
          color: "#2563eb",
          fontSize: "48px",
        }}
      >
        Welcome to TalentForge
      </h1>

      <p
        style={{
          fontSize: "20px",
          color: "#555",
          marginTop: "15px",
        }}
      >
        A simple placement management platform for students,
        companies and administrators.
      </p>

      <div
        style={{
          marginTop: "40px",
          display: "flex",
          justifyContent: "center",
          gap: "20px",
        }}
      >
        <button
          onClick={() => navigate("/login")}
          style={buttonStyle}
        >
          Login
        </button>

        <button
          onClick={() => navigate("/register")}
          style={buttonStyle}
        >
          Register
        </button>
      </div>
    </div>
  );
}

const buttonStyle = {
  padding: "12px 30px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
  fontSize: "16px",
  cursor: "pointer",
};

export default Home;