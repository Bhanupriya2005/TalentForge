function AdminJobs() {
  return (
    <div style={pageStyle}>
      <h1 style={{ color: "#2563eb" }}>💼 Jobs</h1>

      <p style={{ color: "#555" }}>
        Monitor posted jobs.
      </p>

      <div style={cardStyle}>
        <h2>Software Developer</h2>

        <p>
          <b>Description:</b> Looking for a software developer
          with good programming skills.
        </p>

        <p><b>Location:</b> Hyderabad</p>

        <p style={{ color: "green", fontWeight: "bold" }}>
          Active
        </p>
      </div>
    </div>
  );
}

const pageStyle = {
  padding: "40px",
  minHeight: "90vh",
  background: "#f5f7fb",
};

const cardStyle = {
  marginTop: "30px",
  background: "white",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  maxWidth: "650px",
};

export default AdminJobs;