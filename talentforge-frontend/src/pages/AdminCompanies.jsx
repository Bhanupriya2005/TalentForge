function AdminCompanies() {
  return (
    <div style={pageStyle}>
      <h1 style={{ color: "#2563eb" }}>🏢 Companies</h1>

      <p style={{ color: "#555" }}>
        Manage registered companies.
      </p>

      <div style={cardStyle}>
        <h2>Registered Companies</h2>

        <p><b>Company:</b> Talent Solutions</p>
        <p><b>Email:</b> company@test.com</p>
        <p><b>Status:</b> Active</p>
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
  maxWidth: "600px",
};

export default AdminCompanies;