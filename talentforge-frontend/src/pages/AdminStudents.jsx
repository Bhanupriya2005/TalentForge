function AdminStudents() {
  return (
    <div style={pageStyle}>
      <h1 style={{ color: "#2563eb" }}>🎓 Students</h1>

      <p style={{ color: "#555" }}>
        Manage registered students.
      </p>

      <div style={cardStyle}>
        <h2>Registered Students</h2>

        <p><b>Name:</b> Bhanu</p>
        <p><b>Email:</b> bhanu@test.com</p>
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

export default AdminStudents;