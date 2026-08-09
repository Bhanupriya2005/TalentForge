function AdminReports() {
  return (
    <div style={pageStyle}>
      <h1 style={{ color: "#2563eb" }}>📊 Reports</h1>

      <p style={{ color: "#555" }}>
        View placement activity.
      </p>

      <div style={cardStyle}>
        <h2>Placement Summary</h2>

        <p><b>Total Students:</b> 1</p>
        <p><b>Total Companies:</b> 1</p>
        <p><b>Total Jobs:</b> 1</p>
        <p><b>Applications:</b> 1</p>
        <p><b>Interviews:</b> 1</p>

        <p
          style={{
            color: "green",
            fontWeight: "bold",
          }}
        >
          Placement activity is active.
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

export default AdminReports;